const communes=["الأغواط","قصر الحيران","بن ناصر بن شهرة","سيدي مخلوف","حاسي الدلاعة","حاسي الرمل","عين ماضي","تاجموت","الخنق","تاجرونة","العسافية","الحويطة"];
const specialties=["طبيب عام","طب الأطفال","جراحة الأطفال","أمراض القلب والشرايين","طب العيون","الأمراض الجلدية","أمراض النساء والتوليد","الأنف والأذن والحنجرة","جراحة العظام والمفاصل","أمراض الجهاز الهضمي","الغدد الصماء والسكري","أمراض الكلى","المسالك البولية","الروماتيزم والمفاصل","الأمراض الصدرية والتنفسية","طب الأعصاب","الجراحة العامة","جراحة المخ والأعصاب","جراحة التجميل","طب الأسنان","تقويم الأسنان","العلاج الطبيعي","التحاليل الطبية","الأشعة والتصوير الطبي","الطب الرياضي","الطب الداخلي"];
const starter=[


  // =========================
  // أطباء عامون
  // =========================

  {
    id: 1,
    name: "د. بوبكر قدودة",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "0542683017",
    availability: "تحقق بالاتصال"
  },

  {
    id: 2,
    name: "د. رشيد أحمد بوشريت",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "029934705",
    availability: "تحقق بالاتصال"
  },

  {
    id: 3,
    name: "د. جمال بن عثمان",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "029934999",
    availability: "تحقق بالاتصال"
  },

  {
    id: 4,
    name: "د. لمين محمدي",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "0299904130",
    availability: "تحقق بالاتصال"
  },

  {
    id: 5,
    name: "د. مفتاح لذهم",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "0794211636",
    availability: "تحقق بالاتصال"
  },

  {
    id: 6,
    name: "د. زعط عبد الكريم",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "0777822974",
    availability: "تحقق بالاتصال"
  },

  {
    id: 7,
    name: "د. محمد باعدج",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "0699652375",
    availability: "تحقق بالاتصال"
  },

  {
    id: 8,
    name: "د. طاهر لقبايشي",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "0666168951",
    availability: "تحقق بالاتصال"
  },

  {
    id: 9,
    name: "د. عبد الحميد معيـشة",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "0552854590",
    availability: "تحقق بالاتصال"
  },

  {
    id: 10,
    name: "د. نور الدين سباع",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "0664181808",
    availability: "تحقق بالاتصال"
  },

  {
    id: 11,
    name: "د. أمين نايت الحسين",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "0558536903",
    availability: "تحقق بالاتصال"
  },

  {
    id: 12,
    name: "د. بوبكر عدي",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "029932222",
    availability: "تحقق بالاتصال"
  },

  {
    id: 13,
    name: "د. فاطمة الزهراء بن مبارك بن عثمان",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "029928616",
    availability: "تحقق بالاتصال"
  },

  {
    id: 14,
    name: "د. محمد ساهي",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "0549791521",
    availability: "تحقق بالاتصال"
  },

  {
    id: 15,
    name: "د. مهدي الدين لشخم",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "029929049",
    availability: "تحقق بالاتصال"
  },

  {
    id: 16,
    name: "د. خديجة بن غية",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "0549462983",
    availability: "تحقق بالاتصال"
  },

  {
    id: 17,
    name: "د. أمينة حمدي",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "0559853067",
    availability: "تحقق بالاتصال"
  },

  {
    id: 18,
    name: "د. حشني حشاني",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "029929116",
    availability: "تحقق بالاتصال"
  },

  {
    id: 19,
    name: "د. محمد طاهر لخضاري",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "029928087",
    availability: "تحقق بالاتصال"
  },

  {
    id: 20,
    name: "د. لخضر طريري",
    specialty: "طب عام",
    city: "الأغواط",
    phone: "029901818",
    availability: "تحقق بالاتصال"
  },

  // =========================
  // أطباء الأسنان
  // =========================

  {
    id: 21,
    name: "د. إدريس إستاتيك بلعبي",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0662279191",
    availability: "تحقق بالاتصال"
  },

  {
    id: 22,
    name: "د. و. أولمهدي بوشريعة",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0656769557",
    availability: "تحقق بالاتصال"
  },

  {
    id: 23,
    name: "د. مخلوف بن دلالة",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0299335689",
    availability: "تحقق بالاتصال"
  },

  {
    id: 24,
    name: "د. مراد زيتوني",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0665070792",
    availability: "تحقق بالاتصال"
  },
  {
    id: 25,
    name: "د. مصطفى رحماني",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "029116220",
    availability: "تحقق بالاتصال"
  },

  {
    id: 26,
    name: "د. محمد أمين بلبول",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0773082275",
    availability: "تحقق بالاتصال"
  },

  {
    id: 27,
    name: "د. مبروك رابحي",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0772025025",
    availability: "تحقق بالاتصال"
  },

  {
    id: 28,
    name: "د. خليل دادا",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0774156281",
    availability: "تحقق بالاتصال"
  },

  {
    id: 29,
    name: "د. أحمد الدح",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0673283030",
    availability: "تحقق بالاتصال"
  },

  {
    id: 30,
    name: "د. صالح بن لبقة",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0770325105",
    availability: "تحقق بالاتصال"
  },

  {
    id: 31,
    name: "د. كريم روقاب",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0551602230",
    availability: "تحقق بالاتصال"
  },

  {
    id: 32,
    name: "د. عبد الحميد خليفي",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0790024000",
    availability: "تحقق بالاتصال"
  },

  {
    id: 33,
    name: "د. عبد اللطيف قوهيري",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "029149135",
    availability: "تحقق بالاتصال"
  },

  {
    id: 34,
    name: "د. عبد الحكيم حميدات",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0551311217",
    availability: "تحقق بالاتصال"
  },

  {
    id: 35,
    name: "د. بريتي غريب",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0659019318",
    availability: "تحقق بالاتصال"
  },

  {
    id: 36,
    name: "د. سليمان جوبار",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0657944231",
    availability: "تحقق بالاتصال"
  },

  {
    id: 37,
    name: "د. س. قراومي",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0542070593",
    availability: "تحقق بالاتصال"
  },

  {
    id: 38,
    name: "د. شريغين",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0667558790",
    availability: "تحقق بالاتصال"
  },

  {
    id: 39,
    name: "د. عبد اللطيف قاهيري",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "0663303261",
    availability: "تحقق بالاتصال"
  },

  {
    id: 40,
    name: "د. بن طيب محمد",
    specialty: "طب الأسنان",
    city: "الأغواط",
    phone: "028732323",
    availability: "تحقق بالاتصال"
  },

  // =========================
  // النساء والتوليد
  // =========================

  {
    id: 41,
    name: "د. محمد ريان",
    specialty: "أمراض النساء والتوليد",
    city: "الأغواط",
    phone: "029932501",
    availability: "تحقق بالاتصال"
  },

  {
    id: 42,
    name: "د. فلة طالب فلة",
    specialty: "أمراض النساء والتوليد",
    city: "الأغواط",
    phone: "0798780603",
    availability: "تحقق بالاتصال"
  },

  {
    id: 43,
    name: "د. نعيمة طالب",
    specialty: "أمراض النساء والتوليد",
    city: "الأغواط",
    phone: "029932008",
    availability: "تحقق بالاتصال"
  },

  {
    id: 44,
    name: "د. خديجة قنو",
    specialty: "أمراض النساء والتوليد",
    city: "الأغواط",
    phone: "029920240",
    availability: "تحقق بالاتصال"
  },

  {
    id: 45,
    name: "د. مبارك بن عجيلة",
    specialty: "أمراض النساء والتوليد",
    city: "الأغواط",
    phone: "029932501",
    availability: "تحقق بالاتصال"
  },

  {
    id: 46,
    name: "د. حواء مخلوفي",
    specialty: "أمراض النساء والتوليد",
    city: "الأغواط",
    phone: "0792130019",
    availability: "تحقق بالاتصال"
  },

  // =========================
  // تخصصات أخرى
  // =========================

  {
    id: 47,
    name: "د. رقية شتيح",
    specialty: "طب وجراحة العيون",
    city: "الأغواط",
    phone: "029929830",
    availability: "تحقق بالاتصال"
  },

  {
    id: 48,
    name: "د. يوسف درقيني",
    specialty: "طب وجراحة العيون",
    city: "الأغواط",
    phone: "029934333",
    availability: "تحقق بالاتصال"
  },
 
];

const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
let doctors=read("mb_doctors",starter), requests=read("mb_requests",[]);
doctors=doctors.map(d=>({...d,commune:d.commune||d.city||"الأغواط",surname:d.surname||""}));
const save=()=>{localStorage.setItem("mb_doctors",JSON.stringify(doctors));localStorage.setItem("mb_requests",JSON.stringify(requests))};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function toast(t){let x=$("#toast");x.textContent=t;x.classList.add("show");setTimeout(()=>x.classList.remove("show"),2500)}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function fullName(d){return [d.name,d.surname].filter(Boolean).join(" ")}
function fillSelect(id,items,first){$(id).innerHTML=`<option value="">${first}</option>`+items.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}
fillSelect("#commune",communes,"كل البلديات");fillSelect("#adminCommune",communes,"اختاري البلدية");
fillSelect("#specialty",specialties,"كل التخصصات");fillSelect("#adminSpecialty",specialties,"اختاري التخصص");
function page(name){$$(".page").forEach(p=>p.classList.toggle("hidden",p.id!==name));$$("nav button").forEach(b=>b.classList.toggle("active",b.dataset.page===name));if(name==="directory")renderDirectory();if(name==="patient")fillBooking();if(name==="doctor"){renderDoctorAccount();renderDoctorDashboard();renderDoctorAdmin()}window.scrollTo(0,0)}
$$("[data-page]").forEach(b=>b.addEventListener("click",()=>page(b.dataset.page)));
function renderDirectory(){
 const c=$("#commune").value,s=$("#specialty").value,q=$("#search").value.trim().toLowerCase();
 const list=doctors.filter(d=>(!c||d.commune===c)&&(!s||d.specialty===s)&&(!q||[fullName(d),d.specialty,d.address,d.commune,d.clinic].join(" ").toLowerCase().includes(q)));
 $("#count").textContent=list.length;
 $("#doctorCards").innerHTML=list.length?list.map(d=>`<article class="doctor"><h3>${esc(fullName(d))}</h3><p class="specialty">${esc(d.specialty)}</p><p>📍 ${esc(d.commune||"غير محددة")} — ${esc(d.address||"العنوان غير متوفر")}</p><p>🏥 ${esc(d.clinic||"العيادة غير محددة")}</p><p>☎ ${esc(d.phone||"الهاتف غير منشور")}</p><small>بيانات أولية — يرجى التحقق</small><br><button data-book="${d.id}">طلب موعد</button>${d.phone?` <a href="tel:${esc(d.phone)}">اتصال</a>`:""}</article>`).join(""):'<div class="panel">لا توجد نتائج مطابقة.</div>';
 $$("[data-book]").forEach(b=>b.addEventListener("click",()=>{page("patient");$("#bookingDoctor").value=b.dataset.book}));
}
["#commune","#specialty","#search"].forEach(s=>$(s).addEventListener("input",renderDirectory));
$("#clear").addEventListener("click",()=>{$("#commune").value="";$("#specialty").value="";$("#search").value="";renderDirectory()});
function fillBooking(){$("#bookingDoctor").innerHTML='<option value="">اختاري الطبيب</option>'+doctors.map(d=>`<option value="${d.id}">${esc(fullName(d))} — ${esc(d.specialty)}</option>`).join("")}
function statusText(s){return s==="pending"?"قيد الانتظار":s==="accepted"?"مقبول":"مرفوض"}
$("#bookingForm").addEventListener("submit",e=>{
 e.preventDefault();const f=new FormData(e.target),d=doctors.find(x=>x.id===Number(f.get("doctor")));
 if(!d)return toast("اختاري الطبيب");
 const phone=String(f.get("phone")).trim();
 requests.unshift({id:Date.now(),patient:f.get("patient"),surname:f.get("surname"),age:Number(f.get("age")),phone,doctorId:d.id,doctor:fullName(d),date:f.get("date"),time:f.get("time"),note:f.get("note"),status:"pending"});
 save();e.target.reset();fillBooking();$("#patientLookupPhone").value=phone;renderPatientRequests(phone);toast("تم تسجيل طلبك محلياً");
});
function renderPatientRequests(phone){
 const list=requests.filter(r=>String(r.phone).trim()===String(phone).trim());
 $("#patientRequests").innerHTML=list.length?list.map(r=>`<div class="request"><b>${esc(r.doctor)}</b> — ${esc(r.date)} ${esc(r.time)} — الحالة: <b>${statusText(r.status)}</b></div>`).join(""):"<p>لا توجد طلبات لهذا الرقم في هذا المتصفح.</p>";
}
$("#lookupPatient").addEventListener("click",()=>{const p=$("#patientLookupPhone").value.trim();if(!p)return toast("أدخلي رقم الهاتف");renderPatientRequests(p)});
function renderDoctorAccount(){const old=$("#doctorAccount").value;$("#doctorAccount").innerHTML='<option value="">اختَر الطبيب</option>'+doctors.map(d=>`<option value="${d.id}">${esc(fullName(d))} — ${esc(d.specialty)}</option>`).join("");if(old&&doctors.some(d=>String(d.id)===old))$("#doctorAccount").value=old}
function renderDoctorDashboard(){
 const id=Number($("#doctorAccount").value),mine=requests.filter(r=>r.doctorId===id);
 $("#doctorTotal").textContent=mine.length;$("#doctorPending").textContent=mine.filter(r=>r.status==="pending").length;$("#doctorAccepted").textContent=mine.filter(r=>r.status==="accepted").length;$("#doctorRejected").textContent=mine.filter(r=>r.status==="rejected").length;
 $("#doctorRequests").innerHTML=!id?"<p>اختَر الطبيب لعرض طلباته.</p>":mine.length?mine.map(r=>`<div class="request"><span><b>${esc(r.patient)} ${esc(r.surname||"")}</b> — العمر: ${esc(r.age||"غير مسجل")} — الهاتف: ${esc(r.phone)}<br>الموعد: ${esc(r.date)} ${esc(r.time)} — ${statusText(r.status)}</span>${r.status==="pending"?`<span><button class="accept" data-status="accepted" data-id="${r.id}">قبول</button> <button class="reject" data-status="rejected" data-id="${r.id}">رفض</button></span>`:""}</div>`).join(""):"<p>لا توجد طلبات لهذا الطبيب.</p>";
 $$("[data-status]").forEach(b=>b.addEventListener("click",()=>{const r=requests.find(x=>x.id===Number(b.dataset.id));if(r){r.status=b.dataset.status;save();renderDoctorDashboard();toast("تم تحديث الطلب")}}));
}
$("#doctorAccount").addEventListener("change",renderDoctorDashboard);
function renderDoctorAdmin(){
 $("#doctorAdmin").innerHTML=doctors.map(d=>`<div class="admin-doctor"><span><b>${esc(fullName(d))}</b> — ${esc(d.specialty)} — ${esc(d.commune)} — ${esc(d.phone||"لا يوجد هاتف")}</span><button data-del="${d.id}">حذف</button></div>`).join("");
 $$("[data-del]").forEach(b=>b.addEventListener("click",()=>{if(!confirm("تأكيد حذف الطبيب؟"))return;doctors=doctors.filter(d=>d.id!==Number(b.dataset.del));save();renderDoctorAccount();renderDoctorDashboard();renderDoctorAdmin();renderDirectory();fillBooking()}));
}
$("#doctorForm").addEventListener("submit",e=>{
 e.preventDefault();const f=new FormData(e.target);
 doctors.push({id:Date.now(),name:f.get("name").trim(),surname:f.get("surname").trim(),specialty:f.get("specialty"),commune:f.get("commune"),address:f.get("address").trim(),phone:f.get("phone").trim(),clinic:f.get("clinic").trim(),source:"أضيف بواسطة المستخدم — يلزم التحقق"});
 save();e.target.reset();renderDoctorAccount();renderDoctorAdmin();renderDirectory();fillBooking();toast("تمت إضافة الطبيب");
});
function csvRow(line){let a=[],v="",q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'&&line[i+1]==='"'&&q){v+='"';i++}else if(c==='"')q=!q;else if(c===","&&!q){a.push(v.trim());v=""}else v+=c}a.push(v.trim());return a}
$("#importDoctors").addEventListener("click",async()=>{
 const file=$("#doctorCsv").files[0];if(!file)return toast("اختاري ملف CSV");
 const lines=(await file.text()).replace(/^\uFEFF/,"").split(/\r?\n/).filter(x=>x.trim());if(lines.length<2)return toast("الملف فارغ");
 const h=csvRow(lines.shift()).map(x=>x.toLowerCase()),ix=k=>h.indexOf(k),required=["name","specialty","commune","phone"];
 if(required.some(k=>ix(k)<0))return toast("الأعمدة المطلوبة: name,specialty,commune,phone");
 let added=0;for(const line of lines){const a=csvRow(line),g=k=>ix(k)<0?"":(a[ix(k)]||"");if(required.some(k=>!g(k)))continue;doctors.push({id:Date.now()+added,name:g("name"),surname:g("surname"),specialty:g("specialty"),commune:g("commune"),address:g("address"),phone:g("phone"),clinic:g("clinic"),source:"استيراد CSV — يلزم التحقق"});added++}
 save();renderDoctorAccount();renderDoctorAdmin();renderDirectory();fillBooking();$("#importStatus").textContent=`تم استيراد ${added} طبيب.`;toast(`تمت إضافة ${added} طبيب`)
});
renderDirectory();fillBooking();renderDoctorAccount();renderDoctorDashboard();renderDoctorAdmin();
