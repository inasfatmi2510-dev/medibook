const communes=["الأغواط","أفلو","قصر الحيران","بن ناصر بن شهرة","سيدي مخلوف","حاسي الدلاعة","حاسي الرمل","عين ماضي","تاجموت","الخنق","تاجرونة","العسافية","الحويطة"];
const specialties=["طب عام","طب الأسنان","أمراض النساء والتوليد","طب وجراحة العيون","طب الأطفال","أمراض القلب","الأمراض الجلدية","الأنف والأذن والحنجرة","جراحة العظام","الجراحة العامة","أمراض الكلى","أمراض الجهاز الهضمي","طب الأعصاب","أمراض الصدر","الغدد والسكري","الروماتيزم"];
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
const extraDoctors=[
 {id:101,name:"د. أمين نايت الحسين",specialty:"طب عام",commune:"الأغواط",address:"17 شارع الأمير خالد",phone:"0558536903",source:"دليل Celidoc — تحقق قبل الزيارة"},
 {id:102,name:"د. نور الدين سباع",specialty:"طب عام",commune:"الأغواط",address:"شارع تونسي داود",phone:"0664181808",source:"دليل Celidoc — تحقق قبل الزيارة"},
 {id:103,name:"د. أحمد بن حواش",specialty:"طب عام",commune:"الأغواط",address:"شتاتة الغربي",phone:"029927937",source:"دليل Celidoc — تحقق قبل الزيارة"},
 {id:104,name:"د. دجميلة بدج",specialty:"طب عام",commune:"الأغواط",address:"شارع الاستقلال",phone:"0655174888",source:"دليل Celidoc — تحقق قبل الزيارة"},
 {id:105,name:"د. مصطفى ڨوهيري",specialty:"طب عام",commune:"الأغواط",address:"حي ساسي بولفعاء، واحة الشمال",phone:"0676433815",source:"دليل Daaem — تحقق قبل الزيارة"},
 {id:106,name:"د. حساني محمد",specialty:"الأمراض الجلدية",commune:"الأغواط",address:"شارع الغربية",phone:"029010101",source:"دليل Daaem — تحقق قبل الزيارة"},
 {id:107,name:"د. نعيمة طالب",specialty:"أمراض النساء والتوليد",commune:"الأغواط",address:"شارع الغربية",phone:"029101641",source:"دليل Daaem — تحقق قبل الزيارة"},
 {id:108,name:"د. بلقاسم بلعلي",specialty:"الأنف والأذن والحنجرة",commune:"الأغواط",address:"حي الغربية قرب السوق المغطى",phone:"0668462090",source:"دليل Daaem — تحقق قبل الزيارة"},
 {id:109,name:"د. منال زرن",specialty:"طب عام",commune:"أفلو",address:"طريق تيارت",phone:"",source:"دليل AnnuMed — الهاتف غير منشور"},
 {id:110,name:"د. فاطمة الزهراء زرم العربي",specialty:"طب عام",commune:"أفلو",address:"شارع العقيد لطفي",phone:"",source:"دليل AnnuMed — الهاتف غير منشور"},
 {id:111,name:"د. رابح زتيرو",specialty:"طب عام",commune:"أفلو",address:"شارع تيارت، ص.ب 29",phone:"",source:"دليل AnnuMed — الهاتف غير منشور"},
 {id:112,name:"د. مرّيم معيدي",specialty:"طب الأسنان",commune:"عين ماضي",address:"عين ماضي",phone:"0551301008",source:"دليل Daaem — تحقق قبل الزيارة"},
 {id:113,name:"د. محمد العربي بن طيب",specialty:"طب الأسنان",commune:"قصر الحيران",address:"قصر الحيران",phone:"0562303877",source:"دليل Daaem — تحقق قبل الزيارة"}
];
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
let savedDoctors=read("mb_doctors",null);
let doctors=(savedDoctors||[...starter,...extraDoctors]).map(d=>({...d,commune:d.commune||d.city||"الأغواط"}));
for(const extra of extraDoctors){if(!doctors.some(d=>Number(d.id)===Number(extra.id)))doctors.push(extra);}
let requests=read("mb_requests",[]);
const save=()=>{localStorage.setItem("mb_doctors",JSON.stringify(doctors));localStorage.setItem("mb_requests",JSON.stringify(requests))};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showPage(id){["home","patientApp"].forEach(x=>$("#"+x)?.classList.toggle("hidden",x!==id));window.scrollTo(0,0);if(id==="patientApp"){renderDirectory();fillBooking()}}
$("#openPatient")?.addEventListener("click",()=>showPage("patientApp"));
$("#backHome")?.addEventListener("click",()=>showPage("home"));
function fillSelect(el,items,first){el.innerHTML=`<option value="">${first}</option>`+items.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}
fillSelect($("#commune"),communes,"كل البلديات");fillSelect($("#specialty"),specialties,"كل التخصصات");
function renderDirectory(){
 const c=$("#commune").value,s=$("#specialty").value,q=$("#search").value.trim().toLowerCase();
 const list=doctors.filter(d=>(!c||d.commune===c)&&(!s||d.specialty===s)&&(!q||[d.name,d.specialty,d.address,d.commune,d.clinic].join(" ").toLowerCase().includes(q)));
 $("#count").textContent=list.length;
 $("#doctorCards").innerHTML=list.length?list.map(d=>`<article class="doctor"><h3>${esc(d.name)}</h3><p class="specialty">${esc(d.specialty)}</p><p>📍 ${esc(d.commune||"البلدية غير محددة")} — ${esc(d.address||"العنوان غير منشور")}</p><p>☎ ${d.phone?esc(d.phone):"الهاتف غير منشور"}</p><small>${esc(d.source||"بيانات تحتاج إلى التحقق")}</small><br><button type="button" data-book="${d.id}">طلب موعد</button>${d.phone?` <a href="tel:${esc(d.phone)}">اتصال</a>`:""}</article>`).join(""):'<div class="panel">لا توجد نتائج مطابقة. جرّب تغيير البحث أو البلدية.</div>';
 $$('[data-book]').forEach(b=>b.addEventListener("click",()=>{$("#bookingDoctor").value=b.dataset.book;$("#bookingPanel").scrollIntoView({behavior:"smooth"})}));
}
["#commune","#specialty","#search"].forEach(sel=>$(sel).addEventListener("input",renderDirectory));
$("#clear").addEventListener("click",()=>{$("#commune").value="";$("#specialty").value="";$("#search").value="";renderDirectory()});
function fillBooking(){$("#bookingDoctor").innerHTML='<option value="">اختيار الطبيب</option>'+doctors.map(d=>`<option value="${d.id}">${esc(d.name)} — ${esc(d.specialty)} (${esc(d.commune||"")})</option>`).join("")}
$("#bookingForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target),d=doctors.find(x=>x.id===Number(f.get("doctor")));if(!d)return;requests.unshift({id:Date.now(),patient:f.get("patient"),phone:f.get("phone"),doctor:d.name,doctorId:d.id,date:f.get("date"),time:f.get("time"),note:f.get("note"),status:"pending"});save();e.target.reset();alert("تم إرسال طلب الحجز. انتظر تأكيد الطبيب.");});
showPage("home");
