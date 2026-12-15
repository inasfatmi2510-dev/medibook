const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { URL } = require('node:url');

const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const DB_FILE = path.join(DATA_DIR, 'database.json');
const PORT = Number(process.env.PORT || 3000);
fs.mkdirSync(DATA_DIR, { recursive: true });

const communes = ['الأغواط','قصر الحيران','بن ناصر بن شهرة','سيدي مخلوف','حاسي الدلاعة','حاسي الرمل','عين ماضي','تاجموت','الخنق','تاجرونة','العسافية','الحويطة','الغيشة','قلتة سيدي سعد','وادي مرة','وادي مزي','الحاج المشري','سبقاق','أفلو','بريدة','تاويالة','سيدي بوزيد','البيضاء','عين سيدي علي'];
const specialties = ['طب عام','طب الأسنان','أمراض النساء والتوليد','طب وجراحة العيون','طب الأطفال','أمراض القلب والشرايين','طب العيون','الأمراض الجلدية','أمراض النساء والتوليد','الأنف والأذن والحنجرة','جراحة العظام والمفاصل','أمراض الجهاز الهضمي','الغدد الصماء والسكري','أمراض الكلى','المسالك البولية','الأمراض الصدرية والتنفسية','طب الأعصاب','الجراحة العامة','طب الأسنان','تقويم الأسنان','العلاج الطبيعي','التحاليل الطبية','الأشعة والتصوير الطبي','الطب الداخلي'];
function readDB(){
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); }
  catch { const seed = JSON.parse(fs.readFileSync(path.join(ROOT,'seed-doctors.json'),'utf8')); return {users:[],doctors:seed.map(d=>({...d,id:crypto.randomUUID(),ownerId:null,active:true})),appointments:[]}; }
}
let db = readDB();
function save(){ fs.writeFileSync(DB_FILE, JSON.stringify(db,null,2)); }
if (!fs.existsSync(DB_FILE)) save();
const sessions = new Map();
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml'};
function send(res,status,obj,headers={}){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...headers});res.end(JSON.stringify(obj));}
function cookieToken(req){const m=(req.headers.cookie||'').match(/(?:^|; )mb_session=([^;]+)/);return m?decodeURIComponent(m[1]):null;}
function currentUser(req){const token=cookieToken(req);const s=token&&sessions.get(token);return s||null;}
function requireRole(req,res,role){const u=currentUser(req);if(!u||u.role!==role){send(res,401,{error:'يجب تسجيل الدخول بالصلاحية المناسبة.'});return null;}return u;}
function body(req){return new Promise((resolve,reject)=>{let raw='';req.on('data',c=>{raw+=c;if(raw.length>1e6)req.destroy();});req.on('end',()=>{try{resolve(raw?JSON.parse(raw):{});}catch{reject(new Error('بيانات غير صالحة'));}});req.on('error',reject);});}
function clean(v,max=180){return String(v??'').trim().slice(0,max);}
function hashPassword(password,salt=crypto.randomBytes(16).toString('hex')){const hash=crypto.scryptSync(password,salt,64).toString('hex');return {salt,hash};}
function verifyPassword(password,user){const h=crypto.scryptSync(password,user.salt,64);return crypto.timingSafeEqual(h,Buffer.from(user.passwordHash,'hex'));}
function publicDoctor(d){return {id:d.id,name:d.name,specialty:d.specialty,commune:d.commune,address:d.address||'',phone:d.phone||'',clinic:d.clinic||''};}
function makeSession(res,user){const token=crypto.randomBytes(32).toString('hex');sessions.set(token,{id:user.id,role:user.role,name:user.name,doctorId:user.doctorId||null});res.setHeader('Set-Cookie',`mb_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800`);}
async function api(req,res,url){
 const method=req.method, p=url.pathname;
 if(method==='GET'&&p==='/api/public'){return send(res,200,{doctors:db.doctors.filter(d=>d.active!==false).map(publicDoctor),communes,specialties});}
 if(method==='GET'&&p==='/api/status'){return send(res,200,{hasDoctor:db.users.some(u=>u.role==='doctor')});}
 if(method==='POST'&&p==='/api/patient/register'){
  const b=await body(req),name=clean(b.name),phone=clean(b.phone,40),password=String(b.password||'');
  if(!name||!phone||password.length<8)return send(res,400,{error:'أدخل الاسم والهاتف وكلمة مرور من 8 أحرف على الأقل.'});
  if(db.users.some(u=>u.role==='patient'&&u.phone===phone))return send(res,409,{error:'هذا الرقم مسجل من قبل.'});
  const h=hashPassword(password),user={id:crypto.randomUUID(),role:'patient',name,phone,...{salt:h.salt,passwordHash:h.hash}};db.users.push(user);save();makeSession(res,user);return send(res,201,{user:{name:user.name,role:user.role}});
 }
 if(method==='POST'&&p==='/api/login'){
  const b=await body(req),phone=clean(b.phone,40),password=String(b.password||''),role=b.role;
  const user=db.users.find(u=>u.phone===phone&&u.role===role);
  if(!user||!verifyPassword(password,user))return send(res,401,{error:'رقم الهاتف أو كلمة المرور غير صحيحة.'});
  makeSession(res,user);return send(res,200,{user:{name:user.name,role:user.role}});
 }
 if(method==='POST'&&p==='/api/doctor/first-setup'){
  if(db.users.some(u=>u.role==='doctor'))return send(res,403,{error:'تم إنشاء حساب الطبيب الأول مسبقاً. اطلب دعوة من طبيب مسجل.'});
  const b=await body(req),name=clean(b.name),phone=clean(b.phone,40),specialty=clean(b.specialty),commune=clean(b.commune),password=String(b.password||'');
  if(!name||!phone||!specialty||!commune||password.length<10)return send(res,400,{error:'أكمل البيانات واستعمل كلمة مرور من 10 أحرف على الأقل.'});
  if(db.users.some(u=>u.phone===phone))return send(res,409,{error:'رقم الهاتف مستخدم.'});
  const h=hashPassword(password),user={id:crypto.randomUUID(),role:'doctor',name,phone,salt:h.salt,passwordHash:h.hash};db.users.push(user);
  const existing=db.doctors.find(d=>d.phone===phone&&d.ownerId==null);
  if(existing){existing.ownerId=user.id;existing.name=name;existing.specialty=specialty;existing.commune=commune;existing.address=clean(b.address)||existing.address||'';}
  else db.doctors.push({id:crypto.randomUUID(),name,specialty,commune,phone,address:clean(b.address),clinic:clean(b.clinic),ownerId:user.id,active:true});
  user.doctorId=existing?existing.id:db.doctors[db.doctors.length-1].id;save();makeSession(res,user);return send(res,201,{user:{name:user.name,role:user.role}});
 }
 if(method==='POST'&&p==='/api/logout'){const token=cookieToken(req);if(token)sessions.delete(token);res.setHeader('Set-Cookie','mb_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0');return send(res,200,{ok:true});}
 if(method==='GET'&&p==='/api/me'){const u=currentUser(req);if(!u)return send(res,401,{error:'غير مسجل الدخول.'});return send(res,200,{user:{name:u.name,role:u.role}});}
 if(method==='POST'&&p==='/api/appointments'){
  const u=requireRole(req,res,'patient');if(!u)return;const b=await body(req),d=db.doctors.find(x=>x.id===b.doctorId&&x.active!==false);
  const date=clean(b.date,10),time=clean(b.time,10);if(!d||!date||!time)return send(res,400,{error:'اختر طبيباً وتاريخاً ووقتاً صحيحاً.'});
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date<new Date().toISOString().slice(0,10))return send(res,400,{error:'اختر تاريخاً صحيحاً في المستقبل.'});
  const ap={id:crypto.randomUUID(),patientId:u.id,patientName:u.name,patientPhone:db.users.find(x=>x.id===u.id).phone,doctorId:d.id,doctorName:d.name,date,time,note:clean(b.note,500),status:'pending',createdAt:new Date().toISOString()};db.appointments.push(ap);save();return send(res,201,{message:'تم إرسال طلب الحجز إلى الطبيب.'});
 }
 if(method==='GET'&&p==='/api/patient/appointments'){
  const u=requireRole(req,res,'patient');if(!u)return;return send(res,200,{appointments:db.appointments.filter(a=>a.patientId===u.id).sort((a,b)=>b.createdAt.localeCompare(a.createdAt))});
 }
 if(method==='GET'&&p==='/api/doctor/appointments'){
  const u=requireRole(req,res,'doctor');if(!u)return;return send(res,200,{appointments:db.appointments.filter(a=>db.doctors.some(d=>d.ownerId===u.id&&d.id===a.doctorId)).sort((a,b)=>b.createdAt.localeCompare(a.createdAt))});
 }
 if(method==='PATCH'&&p.startsWith('/api/doctor/appointments/')){
  const u=requireRole(req,res,'doctor');if(!u)return;const id=p.split('/').pop(),b=await body(req),a=db.appointments.find(x=>x.id===id);const own=a&&db.doctors.some(d=>d.id===a.doctorId&&d.ownerId===u.id);
  if(!a||!own)return send(res,404,{error:'الحجز غير موجود ضمن حسابك.'});if(!['accepted','rejected','completed'].includes(b.status))return send(res,400,{error:'حالة غير صالحة.'});a.status=b.status;save();return send(res,200,{ok:true});
 }
 if(method==='POST'&&p==='/api/doctor/add'){
  const u=requireRole(req,res,'doctor');if(!u)return;const b=await body(req),name=clean(b.name),phone=clean(b.phone,40),specialty=clean(b.specialty),commune=clean(b.commune),password=String(b.password||'');
  if(!name||!phone||!specialty||!commune||password.length<10)return send(res,400,{error:'أكمل البيانات وكلمة المرور (10 أحرف على الأقل).'});
  if(db.users.some(x=>x.phone===phone))return send(res,409,{error:'رقم الهاتف مستخدم لحساب آخر.'});
  const h=hashPassword(password),newUser={id:crypto.randomUUID(),role:'doctor',name,phone,salt:h.salt,passwordHash:h.hash};db.users.push(newUser);db.doctors.push({id:crypto.randomUUID(),name,specialty,commune,phone,address:clean(b.address),clinic:clean(b.clinic),ownerId:newUser.id,active:true});save();return send(res,201,{message:'تم إنشاء حساب الطبيب وإضافته إلى الدليل.'});
 }
 send(res,404,{error:'المسار غير موجود.'});
}
const server=http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname.startsWith('/api/')){try{return await api(req,res,url);}catch(e){console.error(e);return send(res,500,{error:'حدث خطأ داخلي. حاول مرة أخرى.'});}}
 let requested=decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname);const allowed=new Set(['/index.html','/patient.html','/doctor.html','/style.css','/patient.js','/doctor.js']);if(!allowed.has(requested))return send(res,404,{error:'الصفحة غير موجودة.'});let file=path.join(ROOT,requested.slice(1));
 if(!fs.existsSync(file)||!fs.statSync(file).isFile())return send(res,404,{error:'الصفحة غير موجودة.'});
 res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin','Cache-Control':'no-store'});fs.createReadStream(file).pipe(res);
});
server.listen(PORT,()=>console.log(`MediBook running at http://localhost:${PORT}`));
