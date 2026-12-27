const T = {
  ar: { title: 'اطلب 4 مرات، والخامس علينا', scan: 'صوّر / ارفع الفاتورة', count: n => `طلباتك الحالية: ${n} من 4`, link: 'ربط البطاقة بجوال أو إيميل (اختياري)', linkNote: 'تبقى داخلاً من هذا المتصفح بدون كلمة سر.', save: 'حفظ', saved: 'تم الحفظ', mockTitle: 'الوضع التجريبي (رمز الكاشير 1234)', min: 'الحد الأدنى (ريال)', mOk: 'فاتورة صالحة', mLow: 'أقل من الحد', mDup: 'كرر آخر فاتورة', first: 'اقبل فاتورة صالحة أولاً', gNo: 'رقم الطلب', gDate: 'التاريخ والوقت', gTotal: 'المجموع النهائي', gallery: 'من المعرض', close: 'إغلاق', rTitle: 'طلبك الخامس علينا 🎁', rNote: 'اعرض الشاشة للكاشير، ويدخل رمزه بعد الصرف', redeem: 'تم الصرف', reading: 'جاري قراءة الفاتورة…',
    OK: 'تم قبول الفاتورة', DUPLICATE: 'هذه الفاتورة مستخدمة مسبقاً', MIN: m => `المبلغ أقل من الحد الأدنى (${m} ريال)`, UNREADABLE: 'تعذرت قراءة الفاتورة. صوّرها كاملة وبإضاءة أوضح', FULL: 'بطاقتك مكتملة، اصرف المكافأة أولاً', PIN: 'رمز الكاشير غير صحيح', ERR: 'حدث خطأ، تحقق من الاتصال وحاول مجدداً' },
  en: { title: 'Order 4 times, the 5th is on us', scan: 'Scan / upload receipt', count: n => `Your orders: ${n} of 4`, link: 'Link a phone or email (optional)', linkNote: 'This browser stays signed in without a password.', save: 'Save', saved: 'Saved', mockTitle: 'Test mode (cashier PIN 1234)', min: 'Minimum (SAR)', mOk: 'Valid receipt', mLow: 'Under minimum', mDup: 'Repeat last receipt', first: 'Accept a valid receipt first', gNo: 'Order number', gDate: 'Date and time', gTotal: 'Final total', gallery: 'Gallery', close: 'Close', rTitle: 'Your 5th order is free 🎁', rNote: 'Show this to the cashier, who enters their PIN', redeem: 'Redeemed', reading: 'Reading receipt…',
    OK: 'Receipt accepted', DUPLICATE: 'This receipt has already been used', MIN: m => `Below the minimum (${m} SAR)`, UNREADABLE: 'Could not read it. Capture the whole receipt in better light', FULL: 'Card is full. Redeem your reward first', PIN: 'Wrong cashier PIN', ERR: 'Something went wrong. Check your connection and retry' }
};
const $ = s => document.querySelector(s);
let lang = Store.get('lang') || 'ar', stamps = 0, last, stream, busy = false;
let id = Store.get('cid') || (crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2));
Store.set('cid', id);
if (CONFIG.MOCK) CONFIG.MIN_TOTAL = +(Store.get('min') ?? CONFIG.MIN_TOTAL);

function render() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t.title;
  $('#lang').textContent = lang === 'ar' ? 'EN' : 'AR';
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t[e.dataset.t]);
  $('#slots').innerHTML = [1, 2, 3, 4, 5].map(i => `<i class="${i <= stamps ? 'on' : ''}">${i === 5 ? '🎁' : i}</i>`).join('');
  $('#count').textContent = t.count(stamps);
}
function say(key, good) {
  const v = T[lang][key] || T[lang].ERR;
  $('#msg').textContent = typeof v === 'function' ? v(CONFIG.MIN_TOTAL) : v;
  $('#msg').className = good ? 'good' : 'bad';
}
function showReward() {
  $('#code').textContent = 'FREE-' + id.slice(0, 4).toUpperCase();
  $('#reward').hidden = false;
}

async function submit(getReceipt) {
  if (busy) return;
  busy = true;
  try {
    say('reading', true);
    const r = await getReceipt();
    if (r.total < CONFIG.MIN_TOTAL && !CONFIG.SUPABASE_URL) throw Error('MIN');
    stamps = await DB.addReceipt(id, r, CONFIG.MIN_TOTAL);
    last = r; Store.set('last', JSON.stringify(r));
    render(); say('OK', true);
    if (stamps >= 4) showReward();
  } catch (e) { say(e.message); }
  busy = false;
}

function closeCamera() {
  stream?.getTracks().forEach(t => t.stop());
  stream = null; $('#camera').hidden = true;
}
$('#scan').onclick = async () => {
  if (stamps >= 4) return showReward();
  $('#camera').hidden = false;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } } });
    if ($('#camera').hidden) return closeCamera();
    $('#video').srcObject = stream;
  } catch { closeCamera(); $('#file').click(); }
};
$('#shot').onclick = () => {
  const v = $('#video');
  if (!v.videoWidth) return;
  const b = v.getBoundingClientRect(), f = $('#frame').getBoundingClientRect();
  const k = Math.max(b.width / v.videoWidth, b.height / v.videoHeight);
  const x = (b.width - v.videoWidth * k) / 2, y = (b.height - v.videoHeight * k) / 2;
  const c = document.createElement('canvas');
  c.width = f.width / k; c.height = f.height / k;
  c.getContext('2d').drawImage(v, (f.left - b.left - x) / k, (f.top - b.top - y) / k, c.width, c.height, 0, 0, c.width, c.height);
  closeCamera(); submit(() => OCR.read(c));
};
$('#gallery').onclick = () => { closeCamera(); $('#file').click(); };
$('#close').onclick = closeCamera;
$('#file').onchange = e => {
  const f = e.target.files[0];
  if (f) submit(() => OCR.read(f));
  e.target.value = '';
};
$('#lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; Store.set('lang', lang); $('#msg').textContent = ''; render(); };
$('#later').onclick = () => $('#reward').hidden = true;
$('#redeem').onclick = async () => {
  try {
    await DB.redeem(id, $('#pin').value);
    stamps = 0; $('#reward').hidden = true; $('#msg').textContent = ''; render();
  } catch (e) { alert(T[lang][e.message] || T[lang].ERR); }
  $('#pin').value = '';
};
$('#save').onclick = async () => {
  const c = $('#contact').value.trim();
  if (!c) return;
  try { await DB.saveContact(id, c); say('saved', true); } catch (e) { say(e.message); }
};
document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
  const m = b.dataset.m;
  if (m === 'dup') {
    const r = last || JSON.parse(Store.get('last') || 'null');
    return r ? submit(async () => r) : say('first');
  }
  submit(async () => mockReceipt(m === 'low' ? Math.max(0, CONFIG.MIN_TOTAL - 5) : CONFIG.MIN_TOTAL + 25));
});
$('#mock').hidden = !CONFIG.MOCK;
$('#min').value = CONFIG.MIN_TOTAL;
$('#min').onchange = e => { CONFIG.MIN_TOTAL = +e.target.value; Store.set('min', e.target.value); };
$('#contact').value = Store.get('contact') || '';
setInterval(() => $('#clock').textContent = new Date().toLocaleString('en-GB'), 1000);
render();
DB.getCard(id).then(n => { stamps = n; render(); }).catch(() => say('ERR'));
