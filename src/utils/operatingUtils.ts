import { OperatingConfig, Order } from '../types';

export function isRestaurantOpen(config: OperatingConfig): { isOpen: boolean; reason?: string } {
  if (config.isEmergencyClosed) {
    return {
      isOpen: false,
      reason: 'المطعم مغلق حالياً بقرار إغلاق طوارئ مؤقت. أهلاً بكم قريباً!'
    };
  }

  const daysArabic = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const now = new Date();
  const currentDayName = daysArabic[now.getDay()];
  const schedule = config.schedules[currentDayName];

  if (!schedule || !schedule.isOpen) {
    return {
      isOpen: false,
      reason: `المطعم مغلق اليوم (${currentDayName}). نتطلع لخدمتكم في أوقات العمل الرسمية.`
    };
  }

  // Parse time
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const [openH, openM] = schedule.openTime.split(':').map(Number);
  const openMinutes = openH * 60 + openM;

  const [closeH, closeM] = schedule.closeTime.split(':').map(Number);
  let closeMinutes = closeH * 60 + closeM;

  // Handle midnight wrap e.g. 01:00 or 02:00
  if (closeMinutes <= openMinutes) {
    closeMinutes += 24 * 60;
  }

  let effectiveCurrentMinutes = currentMinutes;
  if (currentMinutes < openMinutes && closeMinutes > 24 * 60) {
    // We might be past midnight before close time
    effectiveCurrentMinutes += 24 * 60;
  }

  if (effectiveCurrentMinutes >= openMinutes && effectiveCurrentMinutes <= closeMinutes) {
    return { isOpen: true };
  }

  return {
    isOpen: false,
    reason: `المطعم مغلق حالياً. أوقات عمل اليوم (${currentDayName}): من ${schedule.openTime} إلى ${schedule.closeTime}`
  };
}

/**
  * Checks if an order should be deleted because 1 hour has elapsed since the store closed.
  */
export function isOrderExpiredAfterStoreClose(order: Order, config: OperatingConfig, nowMs: number = Date.now()): boolean {
  if (!order.createdAt) return false;
  const orderTime = new Date(order.createdAt).getTime();
  if (isNaN(orderTime)) return false;

  const ONE_HOUR_MS = 60 * 60 * 1000;

  // Case 1: Emergency Closed is active
  if (config.isEmergencyClosed) {
    if (config.emergencyClosedAt) {
      const closedAtMs = new Date(config.emergencyClosedAt).getTime();
      if (!isNaN(closedAtMs)) {
        const threshold = closedAtMs + ONE_HOUR_MS;
        if (nowMs >= threshold && orderTime <= threshold) {
          return true;
        }
      }
    }
    // Fallback if emergency closed and order is over 1 hour old
    if (nowMs - orderTime >= ONE_HOUR_MS) {
      return true;
    }
  }

  // Case 2: Standard Daily Schedule
  const daysArabic = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const orderDate = new Date(order.createdAt);
  const dayName = daysArabic[orderDate.getDay()];
  const schedule = config.schedules[dayName];

  if (!schedule || !schedule.isOpen) {
    // Store was closed on this day, so orders older than 1 hour post creation are expired
    return nowMs - orderTime >= ONE_HOUR_MS;
  }

  const [openH, openM] = schedule.openTime.split(':').map(Number);
  const openMinutes = openH * 60 + openM;

  const [closeH, closeM] = schedule.closeTime.split(':').map(Number);
  let closeMinutes = closeH * 60 + closeM;

  const closeDate = new Date(orderDate);
  closeDate.setHours(closeH, closeM, 0, 0);

  if (closeMinutes <= openMinutes) {
    // Overnight shift (e.g. 18:00 to 02:00 AM next day)
    const orderMinutes = orderDate.getHours() * 60 + orderDate.getMinutes();
    if (orderMinutes >= openMinutes) {
      // Order placed in evening before midnight, close is next calendar morning
      closeDate.setDate(closeDate.getDate() + 1);
    }
  }

  // Delete threshold is 1 hour after store closing time
  const deleteThresholdMs = closeDate.getTime() + ONE_HOUR_MS;

  if (nowMs >= deleteThresholdMs) {
    return true;
  }

  return false;
}

