const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const read = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

// توحيد رقم الهاتف (حذف المسافات) لتجنب أخطاء المطابقة
const cleanPhone = p => String(p ?? '').replace(/\s+/g, '').trim();

let doctors = [];
let requests = [];
let accounts = [];
let current = null;

function refreshData() {
  const defaultDocs = typeof starterDoctors !== 'undefined' ? starterDoctors : [];
  doctors = read('mb_doctors', defaultDocs);
  if (!localStorage.getItem('mb_doctors') && defaultDocs.length) {
    save('mb_doctors', doctors);
  }
  requests = read('mb_requests', []);
  accounts = read('mb_doctor_accounts', []);
}

// التبديل بين تبويب الدخول وتبويب إنشاء حساب
function switchTab(mode) {
  $('#loginError').textContent = '';
  if (mode === 'login') {
    $('#loginForm').classList.remove('hidden');
    $('#registerForm').classList.add('hidden');
    $('#tabLogin').className = 'primary';
    $('#tabRegister').className = 'secondary';
  } else {
    $('#loginForm').classList.add('hidden');
    $('#registerForm').classList.remove('hidden');
    $('#tabLogin').className = 'secondary';
    $('#tabRegister').className = 'primary';
  }
}

$('#tabLogin').addEventListener('click', () => switchTab('login'));
$('#tabRegister').addEventListener('click', () => switchTab('register'));

// تسجيل الدخول (يدعم الحسابات المسجلة أو المضافة من لوحة المسؤول)
function signIn(phone, code) {
  refreshData();
  const p = cleanPhone(phone);
  const c = String(code).trim();

  // 1. البحث في حسابات الأطباء
  let acc = accounts.find(x => cleanPhone(x.phone) === p && String(x.code) === c);

  // 2. إذا أُضيف الطبيب من لوحة المسؤول (admin.html) برمز دخول، ننشئ له حساباً تلقائياً
  if (!acc) {
    const adminDoc = doctors.find(d => cleanPhone(d.phone) === p && String(d.accessCode) === c);
    if (adminDoc) {
      acc = {
        id: Date.now(),
        doctorId: adminDoc.id,
        name: adminDoc.name,
        phone: p,
        code: c
      };
      accounts.push(acc);
      save('mb_doctor_accounts', accounts);
    }
  }

  if (!acc) return false;

  current = acc;
  sessionStorage.setItem('mb_current_doctor', JSON.stringify(acc));
  $('#doctorAccess').classList.add('hidden');
  $('#doctorDashboard').classList.remove('hidden');
  renderDashboard();
  return true;
}

// إرسال نموذج تسجيل الدخول
$('#loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const ok = signIn(f.get('phone'), f.get('code'));
  $('#loginError').textContent = ok ? '' : 'رقم الهاتف أو رمز الدخول غير صحيح. إذا لم يكن لديك حساب، اضغط على "إنشاء حساب جديد".';
});

// إرسال نموذج إنشاء حساب جديد
$('#registerForm').addEventListener('submit', e => {
  e.preventDefault();
  refreshData();
  const f = new FormData(e.target);
  const name = String(f.get('name')).trim();
  const specialty = String(f.get('specialty')).trim();
  const commune = String(f.get('commune')).trim();
  const address = String(f.get('address')).trim();
  const phone = cleanPhone(f.get('phone'));
  const code = String(f.get('code')).trim();

  if (accounts.some(a => cleanPhone(a.phone) === phone)) {
    $('#loginError').textContent = 'رقم الهاتف هذا مسجل بالفعل. انتقل إلى تبويب "تسجيل الدخول".';
    return;
  }

  // التحقق مما إذا كان الطبيب موجوداً مسبقاً في الدليل بنفس الرقم لربط حجوزاته
  let existingDoc = doctors.find(d => cleanPhone(d.phone) === phone);
  let doctorId;

  if (existingDoc) {
    doctorId = existingDoc.id;
    existingDoc.name = name || existingDoc.name;
    existingDoc.specialty = specialty || existingDoc.specialty;
    existingDoc.commune = commune || existingDoc.commune;
    if (address) existingDoc.address = address;
  } else {
    doctorId = Date.now();
    doctors.push({
      id: doctorId,
      name,
      specialty,
      commune,
      address,
      phone,
      source: 'حساب طبيب مسجل'
    });
  }

  const newAccount = {
    id: Date.now() + 1,
    doctorId,
    name,
    phone,
    code
  };

  accounts.push(newAccount);
  save('mb_doctors', doctors);
  save('mb_doctor_accounts', accounts);

  e.target.reset();
  signIn(phone, code);
});

// عرض لوحة تحكم الطبيب
function renderDashboard() {
  refreshData();
  const docInfo = doctors.find(d => Number(d.id) === Number(current.doctorId));
  $('#doctorWelcome').textContent = 'مرحباً، ' + current.name;
  $('#doctorMeta').textContent = docInfo
    ? `${docInfo.specialty} — ${docInfo.commune} (${current.phone})`
    : current.phone;

  const mine = requests.filter(r =>
    Number(r.doctorId) === Number(current.doctorId) ||
    (r.doctor && r.doctor.trim() === current.name.trim())
  );

  $('#dTotal').textContent = mine.length;
  $('#dPending').textContent = mine.filter(r => r.status === 'pending').length;
  $('#dAccepted').textContent = mine.filter(r => r.status === 'accepted').length;
  $('#dRejected').textContent = mine.filter(r => r.status === 'rejected').length;

  $('#myRequests').innerHTML = mine.length
    ? mine.map(r => `
      <article class="request">
        <div>
          <b>${esc(r.patient)}</b>
          <p>الهاتف: ${esc(r.phone)} | ${esc(r.date)} — ${esc(r.time)}</p>
          <p>ملاحظة: ${esc(r.note || 'لا توجد')}</p>
          <small>الحالة: ${r.status === 'pending' ? 'قيد الانتظار' : r.status === 'accepted' ? 'مقبول' : 'مرفوض'}</small>
        </div>
        ${r.status === 'pending' ? `
          <div>
            <button class="accept" data-status="accepted" data-id="${r.id}">قبول</button>
            <button class="reject" data-status="rejected" data-id="${r.id}">رفض</button>
          </div>` : ''}
      </article>`).join('')
    : '<p>لا توجد حجوزات لهذا الطبيب حالياً.</p>';

  $$('[data-status]').forEach(b => b.addEventListener('click', () => {
    const r = requests.find(x => Number(x.id) === Number(b.dataset.id));
    if (r) {
      r.status = b.dataset.status;
      save('mb_requests', requests);
      renderDashboard();
    }
  }));

  const myAdded = doctors.filter(d =>
    accounts.some(a => Number(a.doctorId) === Number(d.id)) &&
    Number(d.id) !== Number(current.doctorId)
  );
  $('#addedDoctors').innerHTML = myAdded.length
    ? myAdded.map(d => `<span class="admin-doctor">${esc(d.name)} — ${esc(d.commune)}</span>`).join('')
    : '<p class="muted">لم تضف أطباء آخرين بعد.</p>';
}

// إضافة طبيب جديد من داخل لوحة التحكم
$('#addDoctorForm').addEventListener('submit', e => {
  e.preventDefault();
  refreshData();
  const f = new FormData(e.target);
  const phone = cleanPhone(f.get('phone'));

  if (accounts.some(a => cleanPhone(a.phone) === phone)) {
    alert('هذا الرقم مسجل بالفعل.');
    return;
  }

  const id = Date.now();
  const d = {
    id,
    name: String(f.get('name')).trim(),
    specialty: String(f.get('specialty')).trim(),
    commune: String(f.get('commune')).trim(),
    address: String(f.get('address')).trim(),
    phone,
    source: 'أضيف بواسطة طبيب من داخل التطبيق'
  };

  doctors.push(d);
  accounts.push({
    id: id + 1,
    doctorId: id,
    name: d.name,
    phone,
    code: String(f.get('code')).trim()
  });

  save('mb_doctors', doctors);
  save('mb_doctor_accounts', accounts);
  e.target.reset();
  alert('تمت إضافة الطبيب إلى الدليل وإنشاء حساب دخول له.');
  renderDashboard();
});

// تسجيل الخروج
$('#logout').addEventListener('click', () => {
  current = null;
  sessionStorage.removeItem('mb_current_doctor');
  $('#doctorDashboard').classList.add('hidden');
  $('#doctorAccess').classList.remove('hidden');
  $('#loginForm').reset();
  $('#registerForm').reset();
  switchTab('login');
});

// استعادة الجلسة إذا كان الطبيب مسجلاً للدخول مسبقاً
refreshData();
const savedSession = sessionStorage.getItem('mb_current_doctor');
if (savedSession) {
  try {
    const parsed = JSON.parse(savedSession);
    signIn(parsed.phone, parsed.code);
  } catch {}
}
