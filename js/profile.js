(async()=>{
const root=document.getElementById("root"),msg=document.getElementById("msg"),$=i=>document.getElementById(i);
const S={
ar:{title:"ملفي الشخصي",changePhoto:"تغيير الصورة",removePhoto:"حذف الصورة",photoSaved:"تم حفظ الصورة",photoBad:"اختر صورة صالحة",personal:"المعلومات الشخصية",name:"الاسم الكامل",bio:"نبذة عنك",bioPh:"مثال: تلميذ في 3 ثانوي أحب الرياضيات",wilaya:"الولاية",institution:"المؤسسة (مدرسة / جامعة)",study:"مستواي الدراسي",stage:"المرحلة",year:"السنة",branch:"التخصص",uni:"الجامعة",specialty:"التخصص الجامعي",acYear:"السنة الجامعية",semester:"السداسي",lang:"اللغة",save:"حفظ التغييرات",saved:"تم الحفظ",nameShort:"الاسم قصير جداً",none:"—",university:"جامعي",
 stats:"إحصائياتي",streak:"أيام متتالية",best:"أفضل سلسلة",quizzes:"اختبارات",avg:"المعدل",favs:"المفضلة",bacDone:"دروس باك مراجعة",badges:"الأوسمة",quick:"اختصارات",myLib:"فروض مستواي",myBac:"دروس الباك",live:"الحصص المباشرة",teacherArea:"إنشاء حصة",
 complete:"اكتمال الملف",tipAvatar:"أضف صورة",tipLevel:"حدّد مستواك",tipWilaya:"اختر ولايتك",tipBio:"اكتب نبذة",tipDone:"ملفك مكتمل ✔",
 notes:"الإشعارات",ann:"الإعلانات",markRead:"تمت القراءة",delete:"حذف",empty:"لا يوجد شيء بعد.",account:"الحساب والخصوصية",email:"البريد الإلكتروني",resetPw:"إرسال رابط تغيير كلمة السر",resetSent:"تم إرسال الرابط إلى بريدك",
 export:"تحميل نسخة من بياناتي",danger:"حذف الحساب نهائياً",dangerP:"سيتم حذف ملفك ومفضلتك ونتائجك. لا يمكن التراجع.",typeDel:"اكتب  حذف  للتأكيد",delWord:"حذف",relogin:"لأمانك، سجّل الخروج ثم الدخول من جديد ثم أعد المحاولة.",deleted:"تم حذف الحساب",
 member:"عضو منذ",admin:"مشرف",teacher:"أستاذ",student:"تلميذ",premium:"Premium",free:"مجاني",
 b_streak3:"3 أيام متتالية",b_streak7:"أسبوع متواصل",b_streak30:"شهر متواصل",b_bac5:"5 دروس باك",b_bac20:"20 درس باك",b_quiz5:"5 اختبارات",b_star:"معدل 80%+",b_fav5:"5 مفضلات",b_full:"ملف مكتمل",b_teacher:"أستاذ"},
fr:{title:"Mon profil",changePhoto:"Changer la photo",removePhoto:"Supprimer la photo",photoSaved:"Photo enregistrée",photoBad:"Choisissez une image valide",personal:"Informations personnelles",name:"Nom complet",bio:"À propos",bioPh:"Ex : élève en terminale, j'aime les maths",wilaya:"Wilaya",institution:"Établissement (école / université)",study:"Mon niveau d'études",stage:"Cycle",year:"Année",branch:"Filière",uni:"Université",specialty:"Spécialité",acYear:"Année universitaire",semester:"Semestre",lang:"Langue",save:"Enregistrer",saved:"Enregistré",nameShort:"Nom trop court",none:"—",university:"Université",
 stats:"Mes statistiques",streak:"jours d'affilée",best:"Meilleure série",quizzes:"quiz",avg:"Moyenne",favs:"Favoris",bacDone:"leçons bac révisées",badges:"Badges",quick:"Raccourcis",myLib:"Devoirs de mon niveau",myBac:"Cours du bac",live:"Cours en direct",teacherArea:"Créer un cours",
 complete:"Profil complété",tipAvatar:"Ajoutez une photo",tipLevel:"Indiquez votre niveau",tipWilaya:"Choisissez votre wilaya",tipBio:"Écrivez une présentation",tipDone:"Profil complet ✔",
 notes:"Notifications",ann:"Annonces",markRead:"Marquer lu",delete:"Supprimer",empty:"Rien pour l'instant.",account:"Compte et confidentialité",email:"E-mail",resetPw:"Envoyer un lien de changement de mot de passe",resetSent:"Lien envoyé à votre e-mail",
 export:"Télécharger mes données",danger:"Supprimer définitivement mon compte",dangerP:"Votre profil, favoris et résultats seront supprimés. Irréversible.",typeDel:"Tapez  supprimer  pour confirmer",delWord:"supprimer",relogin:"Par sécurité, déconnectez-vous puis reconnectez-vous, puis réessayez.",deleted:"Compte supprimé",
 member:"Membre depuis",admin:"Admin",teacher:"Enseignant",student:"Élève",premium:"Premium",free:"Gratuit",
 b_streak3:"3 jours d'affilée",b_streak7:"1 semaine d'affilée",b_streak30:"1 mois d'affilée",b_bac5:"5 leçons bac",b_bac20:"20 leçons bac",b_quiz5:"5 quiz",b_star:"Moyenne 80%+",b_fav5:"5 favoris",b_full:"Profil complet",b_teacher:"Enseignant"},
en:{title:"My profile",changePhoto:"Change photo",removePhoto:"Remove photo",photoSaved:"Photo saved",photoBad:"Choose a valid image",personal:"Personal information",name:"Full name",bio:"About you",bioPh:"e.g. Year 3 high-school student who loves maths",wilaya:"Wilaya",institution:"School / university",study:"My study level",stage:"Stage",year:"Year",branch:"Track",uni:"University",specialty:"Specialty",acYear:"Academic year",semester:"Semester",lang:"Language",save:"Save changes",saved:"Saved",nameShort:"Name too short",none:"—",university:"University",
 stats:"My stats",streak:"day streak",best:"Best streak",quizzes:"quizzes",avg:"Average",favs:"Favorites",bacDone:"Bac lessons reviewed",badges:"Badges",quick:"Shortcuts",myLib:"My level's tests",myBac:"Bac lessons",live:"Live classes",teacherArea:"Create a class",
 complete:"Profile completeness",tipAvatar:"Add a photo",tipLevel:"Set your level",tipWilaya:"Pick your wilaya",tipBio:"Write a short bio",tipDone:"Profile complete ✔",
 notes:"Notifications",ann:"Announcements",markRead:"Mark read",delete:"Delete",empty:"Nothing yet.",account:"Account & privacy",email:"Email",resetPw:"Send a password-reset link",resetSent:"Link sent to your email",
 export:"Download my data",danger:"Delete my account permanently",dangerP:"Your profile, favorites and results will be erased. This cannot be undone.",typeDel:"Type  delete  to confirm",delWord:"delete",relogin:"For your security, sign out and sign in again, then retry.",deleted:"Account deleted",
 member:"Member since",admin:"Admin",teacher:"Teacher",student:"Student",premium:"Premium",free:"Free",
 b_streak3:"3-day streak",b_streak7:"7-day streak",b_streak30:"30-day streak",b_bac5:"5 Bac lessons",b_bac20:"20 Bac lessons",b_quiz5:"5 quizzes",b_star:"80%+ average",b_fav5:"5 favorites",b_full:"Complete profile",b_teacher:"Teacher"}};
const s=k=>(S[getLang()]||S.ar)[k]||S.ar[k]||k,N=EDU.lname;
const toAvatar=file=>new Promise((res,rej)=>{if(!file||!/^image\//.test(file.type))return rej(new Error(s("photoBad")));const fr=new FileReader();fr.onerror=()=>rej(new Error(s("photoBad")));
 fr.onload=()=>{const im=new Image();im.onerror=()=>rej(new Error(s("photoBad")));
  im.onload=()=>{const k=Math.min(im.width,im.height),c=document.createElement("canvas");c.width=c.height=256;c.getContext("2d").drawImage(im,(im.width-k)/2,(im.height-k)/2,k,k,0,0,256,256);res(c.toDataURL("image/jpeg",.82))};im.src=fr.result};fr.readAsDataURL(file)});
const dl=(name,text,mime)=>{const a=document.createElement("a");a.href=`data:${mime};charset=utf-8,`+encodeURIComponent(text);a.download=name;document.body.append(a);a.click();a.remove()};
const countLeaves=o=>Object.values(o||{}).reduce((n,t)=>n+(t&&typeof t==='object'?Object.keys(t).length:0),0);

onAuthStateChanged(auth,async u=>{
 if(!u){location.href="login.html";return}
 let me=(await read("users/"+u.uid).catch(()=>null))||{};
 const name=()=>me.displayName||u.displayName||u.email||"";
 const [favs,quiz,notes0]=await Promise.all([read("favorites/"+u.uid).catch(()=>null),read("quizResults/"+u.uid).catch(()=>null),read("notifications/"+u.uid).catch(()=>null)]);
 const unis=await listPublished("universities",200).catch(()=>[]);
 let notes=notes0||{};
 const quizList=Object.values(quiz||{}).filter(x=>x&&x.total),avg=quizList.length?Math.round(100*quizList.reduce((a,x)=>a+x.score/x.total,0)/quizList.length):0;
 let bacDone=0;try{bacDone=Object.keys(JSON.parse(localStorage.getItem("bacDone")||"{}")).length}catch(e){}
 const favN=countLeaves(favs);
 const stageName=st=>st==="u"?s("university"):N(EDU.stages.find(x=>x.id===st)||{ar:""});
 const levelText=()=>{if(!me.stage)return"";let t=stageName(me.stage);const sg=EDU.stages.find(x=>x.id===me.stage);
  if(sg&&me.year){const y=sg.years.find(v=>v.n===+me.year);if(y)t=N(y)}
  if(me.stage==="s"&&me.branch){const b=EDU.branchesFor(+me.year||2).find(x=>x.id===me.branch);if(b)t+=" · "+N(b)}
  if(me.stage==="u"&&me.academicYear)t+=" · "+me.academicYear;return t};
 const completeness=()=>{const tips=[];let n=0;if(me.avatar)n++;else tips.push(s("tipAvatar"));if(me.stage)n++;else tips.push(s("tipLevel"));if(me.wilaya)n++;else tips.push(s("tipWilaya"));if(me.bio)n++;else tips.push(s("tipBio"));n++;return{p:Math.round(n/5*100),tips}};
 const BADGES=()=>{const st=+me.bestStreak||+me.streak||0,c=completeness().p===100;return[
  ["🔥",s("b_streak3"),st>=3],["🔥",s("b_streak7"),st>=7],["🏆",s("b_streak30"),st>=30],["🎓",s("b_bac5"),bacDone>=5],["📚",s("b_bac20"),bacDone>=20],
  ["📝",s("b_quiz5"),quizList.length>=5],["⭐",s("b_star"),quizList.length>=3&&avg>=80],["❤️",s("b_fav5"),favN>=5],["✅",s("b_full"),c],["👨‍🏫",s("b_teacher"),me.role==="teacher"||me.role==="admin"]]};
 const roleName=me.role==="admin"?s("admin"):me.role==="teacher"?s("teacher"):s("student");

 function hero(){const c=completeness();
  $("hero").innerHTML=`<div class="phero"><div class="pav"><button class="pavbtn" id="avBtn" title="${s("changePhoto")}" aria-label="${s("changePhoto")}">${avatarHTML(name(),me.avatar,104)}<span class="pcam">📷</span></button><input type="file" id="avFile" accept="image/*" hidden></div>
  <div class="pinfo"><h2 style="margin:0;color:#fff">${esc(name())}</h2><div class="pchips"><span class="pill pw">${esc(roleName)}</span>${me.plan==="premium"?`<span class="pill pw">★ ${s("premium")}</span>`:""}${levelText()?`<span class="pill pw">🎓 ${esc(levelText())}</span>`:""}${me.wilaya?`<span class="pill pw">📍 ${esc(wNameById(me.wilaya))}</span>`:""}${me.streak?`<span class="pill pw">🔥 ${+me.streak}</span>`:""}</div>
  ${me.bio?`<p style="margin:8px 0 0;opacity:.9">${esc(me.bio)}</p>`:""}<span style="opacity:.75;font-size:.85rem">${s("member")} ${u.metadata&&u.metadata.creationTime?esc(new Date(u.metadata.creationTime).toLocaleDateString()):""}</span></div>
  <div class="pmeter"><div class="muted" style="color:#cfe">${s("complete")} ${c.p}%</div><div class="bar"><i style="width:${c.p}%"></i></div><small style="opacity:.8">${c.tips.length?esc(c.tips.join(" · ")):s("tipDone")}</small></div></div>`;
  $("avBtn").onclick=()=>$("avFile").click();
  $("avFile").onchange=async e=>{try{const d=await toAvatar(e.target.files[0]);await merge("users/"+u.uid,{avatar:d});me.avatar=d;setNavAvatar(u.uid,d);hero();toast(msg,"ok",s("photoSaved"))}catch(x){toast(msg,"err",x.message)}e.target.value=""};}
 const wNameById=id=>{const w=WILAYAS.find(x=>x.id===id);return w?wName(w):id};
 const yearsFor=st=>st==="u"?["L1","L2","L3","M1","M2"].map(v=>({n:v,ar:v,fr:v,en:v})):(EDU.stages.find(x=>x.id===st)||{years:[]}).years;

 root.innerHTML=`<div id="hero"></div>
 <div class="panel"><h3>${s("quick")}</h3><div class="row" id="quick"></div></div>
 <form class="panel" id="pf"><h3>${s("personal")}</h3><div class="fgrid">
  <label>${s("name")}<input id="fName" required minlength="2" maxlength="80" value="${esc(name())}"></label>
  <label>${s("wilaya")}<select id="fWil"><option value="">${s("none")}</option>${WILAYAS.map(w=>`<option value="${w.id}"${me.wilaya===w.id?" selected":""}>${esc((w.num?w.num+" - ":"")+wName(w))}</option>`).join("")}</select></label>
  <label>${s("institution")}<input id="fInst" maxlength="80" value="${esc(me.institution||"")}"></label>
  <label>${s("lang")}<select id="fLang"><option value="ar">العربية</option><option value="fr">Français</option><option value="en">English</option></select></label></div>
  <label style="display:grid;gap:4px;margin-top:12px;font-weight:600;color:var(--muted);font-size:.9rem">${s("bio")}<textarea id="fBio" maxlength="160" rows="2" placeholder="${esc(s("bioPh"))}" style="resize:vertical">${esc(me.bio||"")}</textarea></label>
  <h3 style="margin-top:22px">${s("study")}</h3><div class="fgrid">
  <label>${s("stage")}<select id="fStage"><option value="">${s("none")}</option>${["p","m","s","u"].map(x=>`<option value="${x}">${esc(stageName(x))}</option>`).join("")}</select></label>
  <label id="wYear">${s("year")}<select id="fYear"></select></label><label id="wBranch">${s("branch")}<select id="fBranch"></select></label>
  <label id="wUni">${s("uni")}<select id="fUni"><option value="">${s("none")}</option>${unis.map(x=>`<option value="${esc(x.id)}">${esc(tr(x.name))}</option>`).join("")}</select></label>
  <label id="wSpec">${s("specialty")}<input id="fSpec" maxlength="80" value="${esc(me.specialtyId||"")}"></label>
  <label id="wSem">${s("semester")}<select id="fSem"><option value="">${s("none")}</option><option>S1</option><option>S2</option></select></label></div>
  <div class="row"><button class="btn">${s("save")}</button></div></form>
 <div class="panel"><h3>${s("stats")}</h3><div class="stats" style="margin:0 0 16px">
  <div class="stat"><strong>${+me.streak||0}</strong>${s("streak")}</div><div class="stat"><strong>${+me.bestStreak||0}</strong>${s("best")}</div>
  <div class="stat"><strong>${quizList.length}</strong>${s("quizzes")}${quizList.length?` · ${avg}%`:""}</div><div class="stat"><strong>${favN}</strong>${s("favs")}</div><div class="stat"><strong>${bacDone}</strong>${s("bacDone")}</div></div>
  <h3>${s("badges")}</h3><div class="bdgs" id="bdgs"></div></div>
 <div class="panel"><h3>${s("notes")}</h3><div class="grid" id="notes"></div><h3 style="margin-top:20px">${s("ann")}</h3><div class="grid" id="ann"></div></div>
 <div class="panel"><h3>${s("account")}</h3><p class="muted" dir="ltr" style="text-align:start">${s("email")}: ${esc(u.email||"")}</p>
  <div class="row"><button class="btn ghost" id="bPw">🔑 ${s("resetPw")}</button><button class="btn ghost" id="bExp">📥 ${s("export")}</button></div>
  <details style="margin-top:14px"><summary style="cursor:pointer;color:var(--red);font-weight:700">⚠ ${s("danger")}</summary><p class="muted">${s("dangerP")}</p>
  <div class="row"><input id="delIn" placeholder="${esc(s("typeDel"))}" style="max-width:240px"><button class="btn" id="bDel" style="background:var(--red)">${s("delete")}</button></div></details></div>`;
 hero();
 // shortcuts (rebuilt after every save)
 const quick=()=>{const q=[];const lib=me.stage&&me.stage!=="u"&&me.year?`library.html?stage=${me.stage}&year=${me.year}${me.stage==="s"&&me.branch?"&branch="+me.branch:""}`:"library.html";
 q.push(`<a class="btn" href="${lib}">📚 ${s("myLib")}</a>`);q.push(`<a class="btn ghost" href="bac.html${me.stage==="s"&&me.branch&&+me.year>1?"?branch="+me.branch:""}">🎓 ${s("myBac")}</a>`);q.push(`<a class="btn ghost" href="classroom.html">📡 ${s("live")}</a>`);
 if(me.role==="admin")q.push(`<a class="btn ghost" href="admin.html">⚙️ Admin</a>`);
 $("quick").innerHTML=q.join("");};quick();
 $("bdgs").innerHTML=BADGES().map(([i,t,on])=>`<div class="bdg${on?" on":""}"><span>${i}</span><small>${esc(t)}</small></div>`).join("");
 // level form
 const F=id=>$(id);F("fLang").value=me.lang||getLang();F("fStage").value=me.stage||"";F("fSem").value=me.semester||"";F("fUni").value=me.universityId||"";
 const fillLevel=(keep)=>{const st=F("fStage").value,uni=st==="u",sec=st==="s";
  F("wYear").hidden=!st;F("wBranch").hidden=!sec||!F("fYear").value&&false;F("wUni").hidden=F("wSpec").hidden=F("wSem").hidden=!uni;
  const ys=yearsFor(st);F("fYear").innerHTML=`<option value="">${s("none")}</option>`+ys.map(y=>`<option value="${y.n}">${esc(N(y))}</option>`).join("");
  F("fYear").value=keep?(uni?me.academicYear||"":String(me.year||"")):"";
  const yr=+F("fYear").value||2;F("wBranch").hidden=!sec;F("fBranch").innerHTML=`<option value="">${s("none")}</option>`+(sec?EDU.branchesFor(yr).map(b=>`<option value="${b.id}">${esc(N(b))}</option>`).join(""):"");F("fBranch").value=keep?me.branch||"":""};
 fillLevel(true);F("fStage").onchange=()=>fillLevel(false);F("fYear").onchange=()=>{if(F("fStage").value==="s"){const b=F("fBranch").value;fillBranchOnly(b)}};
 function fillBranchOnly(b){const yr=+F("fYear").value||2;F("fBranch").innerHTML=`<option value="">${s("none")}</option>`+EDU.branchesFor(yr).map(x=>`<option value="${x.id}">${esc(N(x))}</option>`).join("");F("fBranch").value=EDU.branchesFor(yr).some(x=>x.id===b)?b:""}
 $("pf").onsubmit=async e=>{e.preventDefault();
  try{const d=F("fName").value.trim();if(d.length<2)throw new Error(s("nameShort"));const st=F("fStage").value,uni=st==="u",yv=F("fYear").value;
   const data={displayName:d,bio:F("fBio").value.trim().slice(0,160),wilaya:F("fWil").value,institution:F("fInst").value.trim(),lang:F("fLang").value,stage:st,
    year:uni||!yv?"":+yv,branch:st==="s"?F("fBranch").value:"",academicYear:uni?yv:"",universityId:uni?F("fUni").value:"",specialtyId:uni?F("fSpec").value.trim():"",semester:uni?F("fSem").value:""};
   await merge("users/"+u.uid,data);await u.updateProfile({displayName:d});Object.assign(me,data);
   if(st&&st!=="u"&&data.year){try{localStorage.setItem("libSel",JSON.stringify({stage:st,year:data.year,branch:data.branch,subj:"",term:0,kind:""}))}catch(x){}}
   const nu=document.querySelector("#navUser span:last-child");if(nu)nu.textContent=d;
   if(data.lang!==getLang()){applyLang(data.lang);location.reload();return}
   hero();quick();toast(msg,"ok",s("saved"));window.scrollTo({top:0,behavior:"smooth"})}catch(x){toast(msg,"err",x.message||t("err"))}};
 // notifications + announcements
 const nb=$("notes"),rn=()=>nb.innerHTML=Object.entries(notes).map(([k,n])=>`<div class="card"><b>${esc(n.title||"")}</b><span>${esc(n.body||"")}</span><div class="row">${n.read?"":`<button class="btn ghost sm" data-r="${esc(k)}">${s("markRead")}</button>`}<button class="btn ghost sm" data-d="${esc(k)}">${s("delete")}</button></div></div>`).join("")||`<div class="empty">${s("empty")}</div>`;
 rn();nb.onclick=async e=>{const r=e.target.dataset.r,d=e.target.dataset.d;try{if(r){await merge(`notifications/${u.uid}/${r}`,{read:true});notes[r].read=true}if(d){await del(`notifications/${u.uid}/${d}`);delete notes[d]}}catch(x){toast(msg,"err",t("err"))}rn()};
 const an=Object.values(await read("announcements").catch(()=>null)||{});
 $("ann").innerHTML=an.map(a=>`<div class="card"><b>${esc(tr(a.title))}</b>${esc(tr(a.body))}</div>`).join("")||`<div class="empty">${s("empty")}</div>`;
 // account
 $("bPw").onclick=async()=>{try{await auth.sendPasswordResetEmail(u.email);toast(msg,"ok",s("resetSent"))}catch(x){toast(msg,"err",x.message)}};
 $("bExp").onclick=async()=>{const data={profile:{...me,avatar:me.avatar?"(image)":""},email:u.email,favorites:favs||null,quizResults:quiz||null,notifications:notes,exportedAt:new Date().toISOString()};dl("my-data.json",JSON.stringify(data,null,2),"application/json")};
 $("bDel").onclick=async()=>{if($("delIn").value.trim().toLowerCase()!==s("delWord"))return toast(msg,"err",s("typeDel"));
  const last=u.metadata&&u.metadata.lastSignInTime?Date.parse(u.metadata.lastSignInTime):Date.now();if(Date.now()-last>5*60e3)return toast(msg,"err",s("relogin"));
  try{for(const p of["users","favorites","notifications","quizResults"])await del(`${p}/${u.uid}`).catch(()=>{});
   try{localStorage.removeItem("av:"+u.uid)}catch(e){}await u.delete();toast(msg,"ok",s("deleted"));setTimeout(()=>location.href="index.html",800)}catch(x){toast(msg,"err",x.code==="auth/requires-recent-login"?s("relogin"):x.message)}};
});
})();
