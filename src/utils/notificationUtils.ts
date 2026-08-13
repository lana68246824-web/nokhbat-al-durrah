import { Order } from '../types';

/**
 * Formats a phone number for WhatsApp wa.me links (e.g. 0551565085 -> 966551565085)
 */
export function formatPhoneForWhatsApp(phone: string): string {
  let cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('05')) {
    cleaned = '966' + cleaned.substring(1);
  } else if (cleaned.startsWith('5') && cleaned.length === 9) {
    cleaned = '966' + cleaned;
  }
  return cleaned;
}

/**
 * Generates an encoded WhatsApp notification message for the administration
 */
export function generateAdminWhatsAppMessage(order: Order): string {
  const itemsList = order.items.map(it => `• ${it.meal.title} (العدد: ${it.quantity}) - ${it.meal.price * it.quantity} ر.س`).join('\n');
  const typeText = order.fulfillmentType === 'delivery' 
    ? `🚚 *توصيل للحي:* ${order.neighborhood || 'غير محدد'}` 
    : `🛍️ *استلام من الفرع* (المستلم: ${order.recipientName || order.customerName})`;

  const text = 
`🚨 *إشعار طلب جديد - مطعم نخبة الدرة* 🚨
━━━━━━━━━━━━━━━━
🆔 *رقم الطلب:* #${order.id}
👤 *اسم العميل:* ${order.customerName}
📱 *جوال العميل:* ${order.phone}
📍 *طريقة التسليم:* ${typeText}
⏰ *وقت الطلب:* ${new Date(order.createdAt).toLocaleTimeString('ar-SA')}

📋 *تفاصيل الوجبات:*
${itemsList}

💰 *الإجمالي النهائي:* *${order.total} ر.س*
${order.notes ? `📝 *ملاحظات:* ${order.notes}` : ''}
━━━━━━━━━━━━━━━━
يرجى فتح لوحة التحكم لتأكيد الطلب وبدء التجهيز.`;

  return encodeURIComponent(text);
}

/**
 * Returns WhatsApp wa.me URL for administration notification
 */
export function getAdminWhatsAppUrl(order: Order, adminPhone: string): string {
  const formattedPhone = formatPhoneForWhatsApp(adminPhone);
  const message = generateAdminWhatsAppMessage(order);
  return `https://wa.me/${formattedPhone}?text=${message}`;
}

/**
 * Synthesizes an audio chime sound to alert the admin on their phone/device when a new order arrives
 */
export function playOrderAlertSound(): void {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const now = ctx.currentTime;

    // Tone 1 (High bell)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(880, now); // A5
    gain1.gain.setValueAtTime(0.4, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.6);

    // Tone 2 (Higher chime)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1174.66, now + 0.2); // D6
    gain2.gain.setValueAtTime(0.5, now + 0.2);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.2);
    osc2.stop(now + 0.9);
  } catch (err) {
    console.warn('Audio alert could not be played:', err);
  }
}

/**
 * Triggers a browser push notification for new orders
 */
export function sendBrowserOrderNotification(order: Order): void {
  if (!('Notification' in window)) return;

  if (Notification.permission === 'granted') {
    try {
      new Notification('🚨 طلب جديد - مطعم نخبة الدرة', {
        body: `وصل طلب جديد #${order.id} بقيمة ${order.total} ر.س من العميل ${order.customerName}`,
        icon: '/favicon.ico',
        tag: order.id
      });
    } catch (e) {
      console.warn('Notification failed:', e);
    }
  } else if (Notification.permission !== 'denied') {
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') {
        sendBrowserOrderNotification(order);
      }
    });
  }
}
