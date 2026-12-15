const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const read = (k, d) => {
  try {
    const raw = localStorage.getItem(k);
    if (!raw) return d;
    const parsed = JSON.parse(raw);
    return Array.isArray(d) && !Array.isArray(parsed) ? d : (parsed ?? d);
  } catch {
    return d;
  }
};

const save = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
    return true;
  } catch (err) {
    $('#loginError').textContent = 'تعذر الحفظ في المتصفح: ' + err.message;
    return false;
  }
};

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

const cleanPhone = p => String(p ?? '')
  .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
  .replace(/\s+/g, '')
  .trim();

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

function signIn(phone, code) {
  refreshData();
  const p = cleanPhone(phone);
  const c = String(code ?? '').trim();

  let acc = accounts.find(x => cleanPhone(x.phone) === p && String(x.code).trim() === c);

  if (!acc) {
    const adminDoc = doctors.find(d => cleanPhone(d.phone) === p && String(d.accessCode ?? '').trim() === c);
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
  try {
    sessionStorage.setItem('mb_current_doctor', JSON.stringify(acc));
  } catch {}
  $('#doctorAccess').classList.add('hidden');
  $('#doctorDashboard').classList.remove('hidden');
  renderDashboard();
  return true;
}

$('#loginForm').addEventListener('submit', e => {
  e.preventDefault();
  try {
    const f = new FormData(e.target);
    const p = cleanPhone(f.get('phone'));
    const c = String(f.get('code') ?? '').trim();

    if (signIn(p, c)) {
      $('#loginError').textContent = '';
      return;
    }

    refreshData();
    const phoneExists = accounts.some(x => cleanPhone(x.phone) === p);
    $('#loginError').textContent = phoneExists
      ? 'رمز الدخول غير صحيح لهذا الرقم.'
      : 'هذا الرقم غير مسجل بعد. اضغط على زر "إنشاء حساب جديد" في الأعلى للتسجيل.';
  } catch (err) {
    $('#loginError').textContent = 'حدث خطأ أثناء الدخول: ' + err.message;
  }
});

$('#registerForm').addEventListener('submit', e => {
  e.preventDefault();
  try {
    refreshData();
    const f = new FormData(e.target);
    const name = String(f.get('name') ?? '').trim();
    const specialty = String(f.get('specialty') ?? '').trim();
    const commune = String(f.get('commune') ?? '').trim();
    const address = String(f.get('address') ?? '').trim();
    const phone = cleanPhone(f.get('phone'));
    const code = String(f.get('code') ?? '').trim();

    if (accounts.some(a => cleanPhone(a.phone) === phone)) {
      $('#loginError').textContent = 'رقم الهاتف هذا مسجل بالفعل. انتقل إلى "تسجيل الدخول" وأدخل رمزك.';
      return;
    }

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
    if (!save('mb_doctors', doctors) || !save('mb_doctor_accounts', accounts)) return;

    e.target.reset();
    $('#loginError').textContent = '';
    signIn(phone, code);
  } catch (err) {
    $('#loginError').textContent = 'حدث خطأ أثناء إنشاء الحساب: ' + err.message;
  }
});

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
    name: String(f.get('name') ?? '').trim(),
    specialty: String(f.get('specialty') ?? '').trim(),
    commune: String(f.get('commune') ?? '').trim(),
    address: String(f.get('address') ?? '').trim(),
    phone,
    source: 'أضيف بواسطة طبيب من داخل التطبيق'
  };

  doctors.push(d);
  accounts.push({
    id: id + 1,
    doctorId: id,
    name: d.name,
    phone,
    code: String(f.get('code') ?? '').trim()
  });

  save('mb_doctors', doctors);
  save('mb_doctor_accounts', accounts);
  e.target.reset();
  alert('تمت إضافة الطبيب إلى الدليل وإنشاء حساب دخول له.');
  renderDashboard();
});

$('#logout').addEventListener('click', () => {
  current = null;
  try {
    sessionStorage.removeItem('mb_current_doctor');
  } catch {}
  $('#doctorDashboard').classList.add('hidden');
  $('#doctorAccess').classList.remove('hidden');
  $('#loginForm').reset();
  $('#registerForm').reset();
  switchTab('login');
});

refreshData();
try {
  const savedSession = sessionStorage.getItem('mb_current_doctor');
  if (savedSession) {
    const parsed = JSON.parse(savedSession);
    signIn(parsed.phone, parsed.code);
  }
} catch {}
