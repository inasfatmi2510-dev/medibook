const communes=["الأغواط","قصر الحيران","بن ناصر بن شهرة","سيدي مخلوف","حاسي الدلاعة","حاسي الرمل","عين ماضي","تاجموت","الخنق","تاجرونة","العسافية","الحويطة"];
const specialties=["طبيب عام","طب الأطفال","جراحة الأطفال","أمراض القلب والشرايين","طب العيون","الأمراض الجلدية","أمراض النساء والتوليد","الأنف والأذن والحنجرة","جراحة العظام والمفاصل","أمراض الجهاز الهضمي","الغدد الصماء والسكري","أمراض الكلى","المسالك البولية","الروماتيزم والمفاصل","الأمراض الصدرية والتنفسية","طب الأعصاب","الجراحة العامة","جراحة المخ والأعصاب","جراحة التجميل","طب الأسنان","تقويم الأسنان","العلاج الطبيعي","التحاليل الطبية","الأشعة والتصوير الطبي","الطب الرياضي","الطب الداخلي"];
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
let doctors=read("mb_doctors",starterDoctors).map(d=>({...d,commune:d.commune||d.city||"الأغواط"}));
let requests=read("mb_requests",[]);
const save=()=>{localStorage.setItem("mb_doctors",JSON.stringify(doctors));localStorage.setItem("mb_requests",JSON.stringify(requests))};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(t){const x=$("#toast");x.textContent=t;x.classList.add("show");setTimeout(()=>x.classList.remove("show"),2300)}
function fill(id,items,first){$(id).innerHTML=`<option value="">${first}</option>`+items.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}
fill("#commune",communes,"كل البلديات");fill("#specialty",specialties,"كل التخصصات");
function render(){
 const c=$("#commune").value,s=$("#specialty").value,q=$("#search").value.trim().toLowerCase();
 const list=doctors.filter(d=>(!c||d.commune===c)&&(!s||d.specialty===s)&&(!q||[d.name,d.specialty,d.address,d.commune,d.clinic].join(" ").toLowerCase().includes(q)));
 $("#count").textContent=list.length;
 $("#doctorCards").innerHTML=list.length?list.map(d=>`<article class="doctor-card"><div class="doctor-avatar">✚</div><div class="doctor-info"><h3>${esc(d.name)}</h3><span class="specialty">${esc(d.specialty||"تخصص غير محدد")}</span><p>📍 ${esc(d.commune||"البلدية غير محددة")} · ${esc(d.address||"العنوان غير متوفر")}</p><p>☎ ${d.phone?esc(d.phone):"الهاتف غير منشور"}</p>${d.hours?`<p>◷ ${esc(d.hours)}</p>`:""}<div class="card-actions"><button class="btn btn-primary" data-book="${d.id}">طلب موعد</button>${d.phone?`<a class="btn btn-light" href="tel:${esc(d.phone)}">اتصال</a>`:""}</div></div></article>`).join(""):'<div class="empty-state">لا توجد نتائج مطابقة. غيّر الفلاتر وحاول مجدداً.</div>';
 $$("[data-book]").forEach(b=>b.addEventListener("click",()=>{showPage("booking");$("#bookingDoctor").value=b.dataset.book;window.scrollTo({top:0,behavior:"smooth"})}));
}
function showPage(id){$$(".page").forEach(p=>p.classList.toggle("hidden",p.id!==id));$$(".patient-nav button").forEach(b=>b.classList.toggle("active",b.dataset.page===id));if(id==="booking")fillBooking()}
$$(".patient-nav button").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
["#commune","#specialty","#search"].forEach(s=>$(s).addEventListener("input",render));
$("#clear").addEventListener("click",()=>{$("#commune").value="";$("#specialty").value="";$("#search").value="";render()});
function fillBooking(){const selected=$("#bookingDoctor").value;$("#bookingDoctor").innerHTML='<option value="">اختر الطبيب</option>'+doctors.map(d=>`<option value="${d.id}">${esc(d.name)} — ${esc(d.specialty)}</option>`).join("");if(selected)$("#bookingDoctor").value=selected}
$("#bookingForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target),doc=doctors.find(d=>d.id===Number(f.get("doctor")));if(!doc)return toast("يرجى اختيار الطبيب");const appointment={id:Date.now(),doctorId:doc.id,doctor:doc.name,patient:f.get("patient"),phone:f.get("phone"),email:f.get("email"),date:f.get("date"),time:f.get("time"),note:f.get("note"),status:"pending"};requests.unshift(appointment);localStorage.setItem("mb_requests",JSON.stringify(requests));e.target.reset();$("#bookingMessage").textContent="تم إرسال طلبك في النسخة التجريبية. سيتابع الطبيب الطلب من بوابته.";$("#bookingMessage").classList.remove("hidden");toast("تم تسجيل طلب الحجز")});
render();fillBooking();