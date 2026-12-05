(async()=>{
const $=i=>document.getElementById(i),area=$("teacherArea"),msg=$("msg");
const S={
ar:{newRoom:"إنشاء غرفة جديدة",title:"عنوان الحصة",titleEx:"مثال: مراجعة الدوال الأسية - 3 ثانوي",create:"إنشاء الغرفة",myRooms:"غرفي",open:"فتح",link:"نسخ الرابط",del:"حذف",delConfirm:"حذف هذه الغرفة؟",none:"لا توجد غرف بعد.",ended:"منتهية",live:"مفتوحة",copied:"تم نسخ الرابط",notTeacher:"إنشاء الغرف مخصص للأساتذة. يمكنك طلب الصلاحية وسيراجعها المشرف.",reqT:"طلب صلاحية أستاذ",reqSent:"تم إرسال طلبك، بانتظار موافقة المشرف.",badCode:"أدخل رمز الغرفة (6 رموز).",loginFirst:"سجّل الدخول لإنشاء غرفة أو الانضمام.",login:"تسجيل الدخول",needTitle:"اكتب عنواناً للحصة"},
fr:{newRoom:"Créer une salle",title:"Titre du cours",titleEx:"Ex : Révision des fonctions exponentielles - 3AS",create:"Créer la salle",myRooms:"Mes salles",open:"Ouvrir",link:"Copier le lien",del:"Supprimer",delConfirm:"Supprimer cette salle ?",none:"Aucune salle.",ended:"terminée",live:"ouverte",copied:"Lien copié",notTeacher:"La création de salles est réservée aux enseignants. Vous pouvez demander l'accès.",reqT:"Demander le statut d'enseignant",reqSent:"Demande envoyée, en attente de l'administrateur.",badCode:"Entrez le code de la salle (6 caractères).",loginFirst:"Connectez-vous pour créer une salle ou rejoindre.",login:"Connexion",needTitle:"Saisissez un titre"},
en:{newRoom:"Create a room",title:"Class title",titleEx:"e.g. Exponential functions review - Year 3",create:"Create room",myRooms:"My rooms",open:"Open",link:"Copy link",del:"Delete",delConfirm:"Delete this room?",none:"No rooms yet.",ended:"ended",live:"open",copied:"Link copied",notTeacher:"Creating rooms is for teachers. You can request access.",reqT:"Request teacher access",reqSent:"Request sent, waiting for an admin.",badCode:"Enter the 6-character room code.",loginFirst:"Sign in to create or join a room.",login:"Sign in",needTitle:"Enter a title"}};
const s=k=>(S[getLang()]||S.ar)[k]||S.ar[k]||k;
const ALPHA="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const gen=()=>Array.from({length:6},()=>ALPHA[Math.floor(Math.random()*ALPHA.length)]).join("");
$("joinBtn").onclick=()=>{const c=$("code").value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(c.length!==6)return toast(msg,"err",s("badCode"));location.href="room.html?r="+c};
$("code").onkeydown=e=>{if(e.key==="Enter")$("joinBtn").click()};
const rc=new URLSearchParams(location.search).get("r");if(rc)location.replace("room.html?r="+encodeURIComponent(rc));

onAuthStateChanged(auth,async u=>{
 if(!u){area.innerHTML=`<div class="empty">${s("loginFirst")}<br><br><a class="btn" href="login.html">${s("login")}</a></div>`;return}
 const me=await read("users/"+u.uid).catch(()=>null)||{};
 if(me.role!=="teacher"&&me.role!=="admin"){
  area.innerHTML=`<div class="panel"><p>${s("notTeacher")}</p>${me.wantsTeacher?`<p class="muted">✔ ${s("reqSent")}</p>`:`<button class="btn" id="reqT">${s("reqT")}</button>`}</div>`;
  const b=$("reqT");if(b)b.onclick=async()=>{try{await merge("users/"+u.uid,{wantsTeacher:true,email:u.email||"",displayName:u.displayName||""});area.querySelector(".panel").innerHTML=`<p class="muted">✔ ${s("reqSent")}</p>`}catch(e){toast(msg,"err",e.message)}};
  return}
 area.innerHTML=`<div class="panel"><h3>${s("newRoom")}</h3><div class="row" style="flex-wrap:nowrap"><input id="rTitle" maxlength="100" placeholder="${s("titleEx")}" aria-label="${s("title")}"><button class="btn" id="mk">${s("create")}</button></div></div>
 <div class="panel"><h3>${s("myRooms")}</h3><div id="rooms"></div></div>`;
 const name=u.displayName||u.email||"";
 $("mk").onclick=async()=>{const title=$("rTitle").value.trim();if(!title)return toast(msg,"err",s("needTitle"));$("mk").disabled=true;
  try{let code="";for(let i=0;i<6;i++){const c=gen();if(!(await read(`rooms/${c}/meta`).catch(()=>null))){code=c;break}}
   if(!code)throw new Error("try again");
   await write(`rooms/${code}/meta`,{title,teacherUid:u.uid,teacherName:name,status:"open",locked:false,allowMics:true,teacherOnline:false,cam:false,mic:true,screen:false,createdAt:Date.now()});
   await write(`teacherRooms/${u.uid}/${code}`,{title,createdAt:Date.now()});location.href="room.html?r="+code}
  catch(e){toast(msg,"err",e.message);$("mk").disabled=false}};
 async function list(){const rs=await read("teacherRooms/"+u.uid).catch(()=>null)||{};
  const rows=await Promise.all(Object.entries(rs).sort((a,b)=>b[1].createdAt-a[1].createdAt).map(async([c,v])=>{const m=await read(`rooms/${c}/meta`).catch(()=>null);return{c,v,st:m?m.status:"ended"}}));
  $("rooms").innerHTML=rows.length?rows.map(({c,v,st})=>`<div class="rrow"><span><b>${esc(v.title)}</b> <span class="pill" dir="ltr">${esc(c)}</span> <span class="pill">${st==="ended"?s("ended"):s("live")}</span></span>
   <span class="ract">${st==="ended"?"":`<a class="btn sm" href="room.html?r=${esc(c)}">${s("open")}</a>`}<button class="btn ghost sm" data-cp="${esc(c)}">${s("link")}</button><button class="btn ghost sm" data-dl="${esc(c)}">${s("del")}</button></span></div>`).join(""):`<p class="muted">${s("none")}</p>`}
 $("rooms").onclick=async e=>{const cp=e.target.closest("[data-cp]"),dl=e.target.closest("[data-dl]");
  if(cp){const l=location.origin+location.pathname.replace(/[^/]*$/,"")+"room.html?r="+cp.dataset.cp;try{await navigator.clipboard.writeText(l);toast(msg,"ok",s("copied"))}catch(x){prompt(s("link"),l)}}
  if(dl&&confirm(s("delConfirm"))){try{await del("rooms/"+dl.dataset.dl);await del(`teacherRooms/${u.uid}/${dl.dataset.dl}`);await list()}catch(x){toast(msg,"err",x.message)}}};
 await list()});
})();
