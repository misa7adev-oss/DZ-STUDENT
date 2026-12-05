(async()=>{
const root=document.getElementById("root"),m=document.getElementById("msg"),$=i=>document.getElementById(i);
const TABS=[["home","🏠 نظرة عامة"],["docs","📚 الفروض والملفات"],["site","🎨 مظهر الموقع"],["users","👥 المستخدمون"],["live","📡 الحصص المباشرة"],["adv","🛠️ متقدم"]];
const ok=x=>toast(m,"ok",x),bad=x=>toast(m,"err",x.message||x);
const http=u=>/^https?:\/\//i.test(u||"");
const opts=(arr,f)=>arr.map(f).join("");

onAuthStateChanged(auth,async u=>{
 if(!u){location.href="login.html";return}
 const role=await read("users/"+u.uid+"/role").catch(()=>null);
 if(role!=="admin"){root.innerHTML=`<div class="empty">هذه الصفحة للمشرفين فقط.<br><br>لتفعيل حسابك: Firebase Console ← Realtime Database ← <code dir="ltr">users/${esc(u.uid)}/role</code> = <code>admin</code></div>`;return}
 root.innerHTML=`<div class="tabs" id="atabs">${TABS.map(([k,l])=>`<button class="tab" data-tab="${k}">${l}</button>`).join("")}</div><div id="panel"></div>`;
 $("atabs").onclick=e=>{const b=e.target.closest("[data-tab]");if(b)go(b.dataset.tab)};
 const go=k=>{document.querySelectorAll("#atabs .tab").forEach(b=>b.classList.toggle("on",b.dataset.tab===k));m.hidden=true;
  ({home:homePanel,docs:docsPanel,site:sitePanel,users:usersPanel,live:livePanel,adv:p=>advancedPanel(p,m)})[k]($("panel"))};
 go("home");

/* ================= overview ================= */
 async function homePanel(p){
  const s=(await read("publicStats").catch(()=>null))||{};
  const cards=[["universities","الجامعات"],["schools","المؤسسات التعليمية"],["docs","الفروض والملفات"],["specialties","التخصصات"],["resources","الموارد"],["users","المستخدمون"]];
  p.innerHTML=`<div class="stats" style="margin-top:0">${cards.map(([k,l])=>`<div class="stat"><strong>${+s[k]||0}</strong>${l}</div>`).join("")}</div>
  <div class="panel"><h3>اختصارات</h3><div class="row"><button class="btn" data-go="docs">➕ إضافة فروض</button><button class="btn ghost" data-go="site">🎨 تعديل المظهر</button><a class="btn ghost" href="library.html">فتح صفحة الفروض</a><a class="btn ghost" href="bac.html">فتح دروس الباك (لإضافة فيديوهات)</a></div></div>
  <div class="panel"><h3>الإحصائيات العامة</h3><p class="muted">الأرقام في الصفحة الرئيسية تُقرأ من هنا. اضغط للتحديث بعد كل إضافة كبيرة.</p><button class="btn" id="recalc">تحديث الإحصائيات</button></div>`;
  p.onclick=e=>{const b=e.target.closest("[data-go]");if(b)go(b.dataset.go)};
  $("recalc").onclick=async()=>{try{const n=async c=>Object.keys(await read(c)||{}).length;
   const sc=(await read("schoolCounts"))||{},docs=(await read("docs"))||{};
   let dn=0;Object.values(docs).forEach(l=>Object.values(l).forEach(sj=>dn+=Object.keys(sj).length));
   await write("publicStats",{universities:await n("universities"),specialties:await n("specialties"),resources:await n("resources"),users:await n("users"),
    schools:Object.values(sc).flatMap(o=>Object.values(o)).reduce((a,b)=>a+b,0),docs:dn,updatedAt:Date.now()});ok("تم التحديث");homePanel(p)}catch(x){bad(x)}}}

/* ================= documents ================= */
 async function upload(file){
  if(!/^(application\/pdf|image\/)/.test(file.type))throw new Error("مسموح PDF أو صور فقط: "+file.name);
  if(file.size>20*1024*1024)throw new Error("الحجم الأقصى 20MB: "+file.name);
  try{const r=ref(storage,`resources/${auth.currentUser.uid}/${Date.now()}-${file.name.replace(/[^\w.\-]+/g,"_")}`);await uploadBytes(r,file);return await getDownloadURL(r)}
  catch(e){throw new Error("تعذّر الرفع إلى Firebase Storage (قد لا يكون مفعّلاً في مشروعك). ضع رابطاً مباشراً (Drive / Telegram …) بدلاً من ذلك. "+(e.code||""))}}

 async function docsPanel(p){
  p.innerHTML=`<div class="panel"><h3>إضافة فروض / اختبارات / دروس</h3>
  <div class="fgrid"><label>المرحلة<select id="dStage"></select></label><label>السنة<select id="dYear"></select></label>
  <label id="dBrW">التخصص<select id="dBr"></select></label><label>المادة<select id="dSub"></select></label>
  <label>الفصل<select id="dTerm">${opts(EDU.terms,x=>`<option value="${x.n}">${esc(x.ar)}</option>`)}</select></label>
  <label>النوع<select id="dKind">${opts(EDU.kinds,x=>`<option value="${x.id}">${esc(x.ar)}</option>`)}</select></label>
  <label>الرقم (نموذج رقم)<input id="dNum" type="number" min="1" placeholder="تلقائي"></label><label>العنوان (اختياري)<input id="dTitle" placeholder="مثال: الفرض الأول نموذج 1"></label></div>
  <div class="fgrid" style="margin-top:12px"><label>ملفات PDF أو صور (يمكن اختيار عدة ملفات)<input type="file" id="dFile" multiple accept="application/pdf,image/*"></label>
  <label>أو رابط مباشر<input id="dUrl" dir="ltr" placeholder="https://drive.google.com/..."></label>
  <label>ملف الحل (اختياري)<input type="file" id="dSolFile" accept="application/pdf,image/*"></label><label>أو رابط الحل<input id="dSolUrl" dir="ltr" placeholder="https://"></label></div>
  <div class="row"><label><input type="checkbox" id="dPub" checked> منشور</label><button class="btn" id="dAdd">➕ إضافة</button><span class="muted" id="dLog"></span></div></div>
  <div class="panel"><h3>الملفات الحالية لهذه المادة</h3><div class="tbl" id="dList"></div></div>`;
  const stage=()=>EDU.stages.find(s=>s.id===$("dStage").value),year=()=>+$("dYear").value,branch=()=>stage().id==="s"?$("dBr").value:"";
  const lk=()=>EDU.levelKey(stage().id,year(),branch()),path=()=>`docs/${lk()}/${$("dSub").value}`;
  $("dStage").innerHTML=opts(EDU.stages,s=>`<option value="${s.id}">${esc(s.ar)}</option>`);
  const fillYear=()=>{$("dYear").innerHTML=opts(stage().years,y=>`<option value="${y.n}">${esc(y.ar)}</option>`);fillBr()};
  const fillBr=()=>{const sec=stage().id==="s";$("dBrW").hidden=!sec;if(sec)$("dBr").innerHTML=opts(EDU.branchesFor(year()),b=>`<option value="${b.id}">${esc(b.ar)}</option>`);fillSub()};
  const fillSub=()=>{$("dSub").innerHTML=opts(EDU.subjectsFor(stage().id,year(),branch()),s=>`<option value="${s.id}">${esc(s.ar)}</option>`);list()};
  $("dStage").onchange=fillYear;$("dYear").onchange=fillBr;$("dBr").onchange=fillSub;$("dSub").onchange=list;
  let cur={};
  async function list(){
   cur=(await read(path()).catch(()=>null))||{};
   const rows=Object.entries(cur).map(([id,v])=>({id,...v})).sort((a,b)=>a.term-b.term||EDU.kinds.findIndex(k=>k.id===a.kind)-EDU.kinds.findIndex(k=>k.id===b.kind)||(a.number||0)-(b.number||0));
   $("dList").innerHTML=rows.length?`<table><tr><th>الفصل</th><th>النوع</th><th>الرقم</th><th>العنوان</th><th>الحالة</th><th></th></tr>${rows.map(d=>`<tr><td>${d.term}</td><td>${esc(EDU.kinds.find(k=>k.id===d.kind)?.ar||d.kind)}</td><td>${esc(d.number||"")}</td>
    <td>${esc(d.title||"")} ${http(d.fileUrl)?`<a href="${esc(d.fileUrl)}" target="_blank" rel="noopener">↗</a>`:""}</td><td>${d.published===false?"مخفي":"منشور"}</td>
    <td><button class="btn ghost sm" data-a="pub" data-k="${d.id}">${d.published===false?"نشر":"إخفاء"}</button> <button class="btn ghost sm" data-a="edit" data-k="${d.id}">تعديل</button> <button class="btn ghost sm" data-a="del" data-k="${d.id}">حذف</button></td></tr>`).join("")}</table>`:`<div class="empty">لا توجد ملفات بعد.</div>`}
  $("dList").onclick=async e=>{const b=e.target.closest("[data-a]");if(!b)return;const k=b.dataset.k,d=cur[k],P=`${path()}/${k}`;
   try{if(b.dataset.a==="pub")await patch(P,{published:d.published===false});
    if(b.dataset.a==="edit"){const t=prompt("العنوان",d.title||"");if(t===null)return;const n=prompt("الرقم",d.number||"");if(n===null)return;await patch(P,{title:t.trim(),number:+n||null})}
    if(b.dataset.a==="del"){if(!confirm("حذف هذا الملف؟"))return;await del(P)}
    await list()}catch(x){bad(x)}};
  $("dAdd").onclick=async()=>{const btn=$("dAdd"),log=$("dLog");
   try{btn.disabled=true;const files=[...$("dFile").files],url=$("dUrl").value.trim(),solFile=$("dSolFile").files[0],solUrl=$("dSolUrl").value.trim();
    if(!files.length&&!url)throw new Error("اختر ملفاً أو ضع رابطاً");
    if(url&&!http(url))throw new Error("الرابط يجب أن يبدأ بـ https://");if(solUrl&&!http(solUrl))throw new Error("رابط الحل غير صالح");
    if(files.length>1&&(solFile||solUrl))throw new Error("الحل يُضاف لملف واحد فقط، أضف الملفات واحداً واحداً");
    const term=+$("dTerm").value,kind=$("dKind").value,fresh=(await read(path()).catch(()=>null))||{};
    let next=Math.max(0,...Object.values(fresh).filter(d=>+d.term===term&&d.kind===kind).map(d=>+d.number||0))+1;
    const items=files.length?files:[null];let n=0;
    for(const f of items){log.textContent=`جاري الرفع ${++n}/${items.length}…`;
     const fileUrl=f?await upload(f):url,sol=solFile?await upload(solFile):solUrl;
     const single=items.length===1,num=single&&$("dNum").value?+$("dNum").value:next++;
     const title=single&&$("dTitle").value.trim()?$("dTitle").value.trim():(f?f.name.replace(/\.[^.]+$/,""):"");
     await create(path(),{stage:stage().id,year:year(),branch:branch(),subject:$("dSub").value,term,kind,number:num,title,fileUrl,fileType:f?f.type:"link",...(sol&&{solutionUrl:sol}),published:$("dPub").checked})}
    log.textContent="";$("dFile").value="";$("dUrl").value="";$("dSolFile").value="";$("dSolUrl").value="";$("dTitle").value="";$("dNum").value="";
    ok(`تمت إضافة ${items.length} ملف`);await list()}catch(x){log.textContent="";bad(x)}finally{btn.disabled=false}};
  fillYear();
 }

/* ================= site appearance ================= */
 const PALETTES=[["#0E9F83","#2563EB","أخضر / أزرق"],["#7C3AED","#EC4899","بنفسجي / وردي"],["#F97316","#E11D48","برتقالي / أحمر"],["#0EA5E9","#F59E0B","سماوي / ذهبي"],["#00843D","#D21034","ألوان العلم"]];
 const imgToData=(file,maxW,q,mime)=>new Promise((res,rej)=>{const fr=new FileReader();fr.onerror=()=>rej(new Error("تعذّرت قراءة الملف"));
  fr.onload=()=>{const im=new Image();im.onerror=()=>rej(new Error("صورة غير صالحة"));
   im.onload=()=>{const k=Math.min(1,maxW/im.width),c=document.createElement("canvas");c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext("2d").drawImage(im,0,0,c.width,c.height);res(c.toDataURL(mime,q))};im.src=fr.result};fr.readAsDataURL(file)});
 async function sitePanel(p){
  const cfg=(await read("settings/site").catch(()=>null))||{};cfg.texts=cfg.texts||{ar:{},fr:{},en:{}};cfg.announce=cfg.announce||{};
  let logo=cfg.logo||"",heroNew="",heroRemove=false;
  const def=l=>k=>T[l][k]||"";
  p.innerHTML=`<div class="panel"><h3>الهوية</h3><div class="fgrid"><label>اسم الموقع<input id="sName" value="${esc(cfg.name||"DZ Student")}"></label>
  <label>الشعار (صورة)<input type="file" id="sLogo" accept="image/*"><img id="sLogoPrev" class="thumb" alt="" ${logo?`src="${esc(logo)}"`:"hidden"}></label></div><button class="btn ghost sm" id="sLogoDel">حذف الشعار</button></div>
  <div class="panel"><h3>الألوان</h3><div class="swatches">${PALETTES.map(([a,b,n])=>`<button class="sw" title="${n}" data-c1="${a}" data-c2="${b}" style="background:linear-gradient(135deg,${a},${b})"></button>`).join("")}</div>
  <div class="fgrid" style="margin-top:12px"><label>اللون الأول<input type="color" id="sC1" value="${cfg.c1||"#0E9F83"}"></label><label>اللون الثاني<input type="color" id="sC2" value="${cfg.c2||"#2563EB"}"></label><label>لون خلفية الواجهة<input type="color" id="sBg" value="${cfg.heroBg||"#0A1628"}"></label></div></div>
  <div class="panel"><h3>صورة الواجهة (الصفحة الرئيسية)</h3><div class="fgrid"><label>رفع صورة<input type="file" id="sHero" accept="image/*"></label><label>أو رابط صورة<input id="sHeroUrl" dir="ltr" placeholder="https://" value="${esc(cfg.heroUrl||"")}"></label></div>
  <img id="sHeroPrev" class="thumb" alt="" hidden><button class="btn ghost sm" id="sHeroDel" style="margin-top:8px">حذف الصورة</button></div>
  <div class="panel"><h3>شريط إعلان أعلى الموقع</h3><div class="fgrid"><label><span><input type="checkbox" id="aOn" ${cfg.announce.on?"checked":""}> تفعيل</span></label><label>النص<input id="aText" value="${esc(cfg.announce.text||"")}"></label><label>رابط (اختياري)<input id="aLink" dir="ltr" value="${esc(cfg.announce.link||"")}"></label></div></div>
  <div class="panel"><h3>نصوص الواجهة (اترك فارغاً لاستعمال الافتراضي)</h3>${["ar","fr","en"].map(l=>`<h4>${{ar:"العربية",fr:"Français",en:"English"}[l]}</h4><div class="fgrid" dir="${l==="ar"?"rtl":"ltr"}">
  ${[["sloganA","العنوان – الجزء الأول"],["sloganB","العنوان – الجزء الملوّن"],["heroP","الوصف"]].map(([k,n])=>`<label>${n}<input data-l="${l}" data-k="${k}" value="${esc(cfg.texts[l]?.[k]||"")}" placeholder="${esc(def(l)(k))}"></label>`).join("")}</div>`).join("")}
  <label style="display:grid;gap:4px;margin-top:12px;font-weight:600;color:var(--muted)">نص أسفل الصفحة<input id="sFoot" value="${esc(cfg.footer||"")}"></label></div>
  <div class="row"><button class="btn" id="sSave">💾 حفظ ونشر</button><button class="btn ghost" id="sReset">استرجاع الافتراضي</button></div>`;
  const collect=()=>{const c={name:$("sName").value.trim()||"DZ Student",logo,c1:$("sC1").value,c2:$("sC2").value,heroBg:$("sBg").value,
   heroUrl:$("sHeroUrl").value.trim(),hasHero:cfg.hasHero&&!heroRemove||!!heroNew,heroV:heroNew?Date.now():cfg.heroV||0,
   announce:{on:$("aOn").checked,text:$("aText").value.trim(),link:$("aLink").value.trim()},footer:$("sFoot").value.trim(),texts:{ar:{},fr:{},en:{}}};
   p.querySelectorAll("[data-l]").forEach(i=>{if(i.value.trim())c.texts[i.dataset.l][i.dataset.k]=i.value.trim()});
   if(!/^#[0-9a-f]{6}$/i.test(c.c1)||!/^#[0-9a-f]{6}$/i.test(c.c2))throw new Error("لون غير صالح");
   if(c.heroUrl&&!http(c.heroUrl))throw new Error("رابط الصورة غير صالح");if(c.announce.link&&!http(c.announce.link))throw new Error("رابط الإعلان غير صالح");return c};
  const preview=()=>{try{const c=collect();if(heroNew)c.heroUrl=heroNew;applyCfg(c);applyCfgDom(c)}catch(e){}};
  p.querySelectorAll(".sw").forEach(b=>b.onclick=()=>{$("sC1").value=b.dataset.c1;$("sC2").value=b.dataset.c2;preview()});
  ["sC1","sC2","sBg","sName","aOn","aText"].forEach(i=>$(i).oninput=preview);
  $("sLogo").onchange=async e=>{try{logo=await imgToData(e.target.files[0],160,1,"image/png");$("sLogoPrev").src=logo;$("sLogoPrev").hidden=false;preview()}catch(x){bad(x)}};
  $("sLogoDel").onclick=()=>{logo="";$("sLogoPrev").hidden=true};
  $("sHero").onchange=async e=>{try{let d=await imgToData(e.target.files[0],1600,.72,"image/jpeg");if(d.length>700000)d=await imgToData(e.target.files[0],1200,.55,"image/jpeg");
   if(d.length>900000)throw new Error("الصورة كبيرة جداً، اختر صورة أصغر");heroNew=d;heroRemove=false;$("sHeroPrev").src=d;$("sHeroPrev").hidden=false;preview()}catch(x){bad(x)}};
  $("sHeroDel").onclick=()=>{heroNew="";heroRemove=true;$("sHeroUrl").value="";$("sHeroPrev").hidden=true};
  $("sSave").onclick=async()=>{try{const c=collect();
   if(heroNew)await write("settings/media/hero",heroNew);else if(heroRemove||!c.hasHero)await del("settings/media/hero").catch(()=>{});
   await write("settings/site",c);try{localStorage.setItem("siteCfg",JSON.stringify(c))}catch(e){}ok("تم الحفظ. افتح الصفحة الرئيسية لرؤية النتيجة.")}catch(x){bad(x)}};
  $("sReset").onclick=async()=>{if(!confirm("استرجاع المظهر الافتراضي؟"))return;try{await del("settings/site");await del("settings/media/hero").catch(()=>{});localStorage.removeItem("siteCfg");ok("تم الاسترجاع، أعد تحميل الصفحة");}catch(x){bad(x)}};
 }

/* ================= live classes settings ================= */
 async function livePanel(p){
  const c=(await read("settings/rtc").catch(()=>null))||{};
  p.innerHTML=`<div class="panel"><h3>إعدادات الحصص المباشرة</h3>
  <p class="muted">الصوت والصورة يمر مباشرة بين المتصفحات. شبكات الهاتف في كثير من الأحيان تحتاج خادم TURN حتى يتصل التلاميذ. ضع هنا بيانات خدمة TURN (مثل Metered أو Cloudflare أو Twilio) بصيغة JSON.</p>
  <div class="fgrid"><label>الحد الأقصى للتلاميذ في الغرفة<input type="number" id="lMax" min="1" max="40" value="${+c.maxStudents||12}"></label></div>
  <label style="display:grid;gap:4px;margin-top:12px;font-weight:600;color:var(--muted)">خوادم ICE (JSON) — اترك فارغاً لاستعمال STUN المجاني فقط
  <textarea class="json" id="lIce" placeholder='[{"urls":"stun:stun.l.google.com:19302"},{"urls":"turn:YOUR_TURN_HOST:3478","username":"...","credential":"..."}]'>${esc(c.ice?JSON.stringify(c.ice,null,2):"")}</textarea></label>
  <div class="row"><button class="btn" id="lSave">💾 حفظ</button></div></div>
  <div class="panel"><h3>الأساتذة</h3><p class="muted">لمنح صلاحية أستاذ: تبويب «المستخدمون» ثم غيّر الدور إلى teacher. الأساتذة الذين طلبوا الصلاحية يظهرون في أعلى القائمة.</p></div>`;
  $("lSave").onclick=async()=>{try{const raw=$("lIce").value.trim();let ice=null;
   if(raw){ice=JSON.parse(raw);if(!Array.isArray(ice)||ice.some(x=>!x||!(typeof x.urls==="string"||Array.isArray(x.urls))))throw new Error("صيغة ICE غير صحيحة: يجب مصفوفة عناصرها تحتوي urls")}
   const max=Math.max(1,Math.min(40,+$("lMax").value||12));
   await write("settings/rtc",{maxStudents:max,...(ice&&{ice})});ok("تم الحفظ")}catch(x){bad(x)}};
 }

/* ================= users ================= */
 async function usersPanel(p){
  const us=(await read("users").catch(e=>(bad(e),null)))||{};let q="";
  const draw=()=>{const l=Object.entries(us).filter(([k,v])=>!q||(String(v.email||"")+String(v.displayName||"")).toLowerCase().includes(q)).sort((a,b)=>(b[1].wantsTeacher&&b[1].role!=="teacher"?1:0)-(a[1].wantsTeacher&&a[1].role!=="teacher"?1:0));
   $("uList").innerHTML=l.length?`<table><tr><th>الاسم</th><th>البريد</th><th>الدور</th></tr>${l.slice(0,300).map(([k,v])=>`<tr><td>${esc(v.displayName||"")}${v.wantsTeacher&&v.role!=="teacher"&&v.role!=="admin"?` <span class="pill" style="background:rgba(245,158,11,.2)">يطلب صلاحية أستاذ</span>`:""}</td><td dir="ltr">${esc(v.email||"")}</td>
   <td><select data-u="${esc(k)}" style="width:auto"><option value="student"${v.role!=="admin"&&v.role!=="teacher"?" selected":""}>student</option><option value="teacher"${v.role==="teacher"?" selected":""}>teacher (أستاذ)</option><option value="admin"${v.role==="admin"?" selected":""}>admin</option></select></td></tr>`).join("")}</table>`:`<div class="empty">لا يوجد مستخدمون.</div>`};
  p.innerHTML=`<div class="panel"><h3>المستخدمون (${Object.keys(us).length})</h3><input id="uq" placeholder="بحث بالبريد أو الاسم" style="margin-bottom:12px"><div class="tbl" id="uList"></div></div>`;
  draw();$("uq").oninput=e=>{q=e.target.value.trim().toLowerCase();draw()};
  $("uList").onchange=async e=>{const s=e.target.closest("[data-u]");if(!s)return;const id=s.dataset.u;
   if(id===u.uid&&s.value!=="admin"&&!confirm("ستفقد صلاحية المشرف عن حسابك. متأكد؟")){s.value="admin";return}
   try{await merge("users/"+id,{role:s.value});us[id].role=s.value;ok("تم تغيير الدور")}catch(x){bad(x)}};
 }
});
})();
