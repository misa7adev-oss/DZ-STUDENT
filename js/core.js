document.documentElement.dataset.theme=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");
// DZ Student core (classic script: works from file:// with no server). Firebase compat SDK is loaded in each page first.
firebase.initializeApp({apiKey:"AIzaSyCuoPDlAgCluTkmE7eP1jvJPCXgXPkRibQ",authDomain:"abdelgh-fab82.firebaseapp.com",databaseURL:"https://abdelgh-fab82-default-rtdb.firebaseio.com",projectId:"abdelgh-fab82",storageBucket:"abdelgh-fab82.firebasestorage.app",messagingSenderId:"809363464350",appId:"1:809363464350:web:8c3bcdba887f1144229b8f"});
const auth=firebase.auth(),db=firebase.database(),storage=firebase.storage();
// Thin wrappers so page code keeps a simple API
const ref=(i,p)=>i===storage?storage.ref(p):db.ref(p);
const get=r=>r.once("value"),set=(r,v)=>r.set(v),update=(r,v)=>r.update(v),remove=r=>r.remove(),push=r=>r.push();
const onValue=(r,cb)=>r.on("value",cb);
const query=(r,...c)=>c.reduce((q,f)=>f(q),r);
const orderByChild=f=>q=>q.orderByChild(f),equalTo=v=>q=>q.equalTo(v),limitToFirst=n=>q=>q.limitToFirst(n);
const serverTimestamp=()=>firebase.database.ServerValue.TIMESTAMP;
const onAuthStateChanged=(a,cb)=>a.onAuthStateChanged(cb),signOut=a=>a.signOut();
const createUserWithEmailAndPassword=(a,e,p)=>a.createUserWithEmailAndPassword(e,p),signInWithEmailAndPassword=(a,e,p)=>a.signInWithEmailAndPassword(e,p);
const sendPasswordResetEmail=(a,e)=>a.sendPasswordResetEmail(e),updateProfile=(u,d)=>u.updateProfile(d);
const uploadBytes=(r,f)=>r.put(f),getDownloadURL=r=>r.getDownloadURL();
// Reusable Realtime Database helpers.
const read=async p=>{const s=await get(ref(db,p));return s.exists()?s.val():null};
const write=(p,v)=>set(ref(db,p),v);
const patch=(p,v)=>update(ref(db,p),{...v,updatedAt:serverTimestamp()});
const del=p=>remove(ref(db,p));
const create=async(p,v)=>{const r=push(ref(db,p));await set(r,{...v,createdAt:serverTimestamp(),updatedAt:serverTimestamp()});return r.key};
const listen=(p,cb)=>onValue(ref(db,p),s=>cb(s.exists()?s.val():null));
// Published-only list (rules require this exact query); limit = simple pagination.
const listPublished=async(p,limit=60)=>{const s=await get(query(ref(db,p),orderByChild("published"),equalTo(true),limitToFirst(limit)));
 return s.exists()?Object.entries(s.val()).map(([id,v])=>({id,...v})):[]};

const merge=(p,v)=>update(ref(db,p),v);

const T={
ar:{home:"الرئيسية",unis:"الجامعات",resources:"الموارد",quizzes:"الاختبارات",ai:"المساعد الذكي",favs:"المفضلة",login:"دخول",register:"تسجيل",logout:"خروج",
slogan:"جامعتك، مواردك، نجاحك.",heroP:"مكتبة أكاديمية لطلبة الجزائر: الجامعات والثانويات والمتوسطات والمدارس، مع دروس وتمارين وامتحانات سابقة.",
search:"ابحث عن جامعة أو تخصص أو مادة",go:"بحث",statU:"جامعات",statS:"تخصصات",statR:"موارد",statUsers:"طلبة",popular:"الجامعات",
all:"كل المدن",email:"البريد الإلكتروني",pass:"كلمة المرور",name:"الاسم",forgot:"نسيت كلمة المرور؟",empty:"لا توجد نتائج. جرّب كلمات أخرى.",
noData:"لا توجد جامعات منشورة بعد. يضيفها المشرف.",saved:"تمت الإضافة إلى المفضلة",needLogin:"سجّل الدخول أولاً",
resetSent:"تم إرسال رابط إعادة التعيين",err:"حدث خطأ، حاول مرة أخرى",visit:"زيارة الموقع",rights:"جميع الحقوق محفوظة",schools:"المدارس",allW:"كل الولايات",noSchools:"لا توجد مؤسسات منشورة بعد في هذا القسم.",more:"عرض المزيد",statSch:"مؤسسات تعليمية",bac:"الباك",bacH:"دروس البكالوريا",bacP:"دروس وفيديوهات يوتيوب منظمة حسب الشعبة والمادة والدرس.",bacNote:"المحتوى مقترح حسب المنهاج العام، راجع دائماً المنهاج الرسمي لوزارة التربية الوطنية.",subjectsL:"المواد",chaptersL:"دروس",progress:"التقدّم",doneL:"تمت المراجعة",backL:"رجوع",searchLesson:"ابحث عن درس",watch:"شرح الدرس على يوتيوب",exams:"مواضيع وتمارين",videosL:"فيديوهات مضافة",noVideos:"لا توجد فيديوهات مضافة لهذا الدرس بعد. استعمل أزرار يوتيوب أعلاه.",qExplain:"شرح باك",qExams:"مواضيع باك مع الحل",ytLink:"رابط يوتيوب",vTitle:"عنوان الفيديو",addVideo:"إضافة",badLink:"رابط يوتيوب غير صالح",added:"تمت إضافة الفيديو",del:"حذف",theme:"الوضع الليلي",heroBadge:"جديد: دروس الباك بالفيديو",sloganA:"جامعتك، مواردك،",sloganB:"نجاحك.",catT:"ماذا تبحث عنه؟",cUnisP:"كليات وأقسام وتخصصات",cSchoolsP:"ثانويات ومتوسطات وابتدائيات حسب الولاية",cBacP:"كل الشعب والمواد مع الفيديوهات",cResP:"ملخصات وامتحانات سابقة",bannerT:"راجع الباك بالفيديو حسب شعبتك",bannerP:"اختر شعبتك، ثم المادة، ثم الدرس، وتابع تقدّمك درساً بدرس.",startBac:"ابدأ المراجعة",why:"لماذا DZ Student؟",w1:"كل شيء في مكان واحد",w1p:"جامعات ومدارس ودروس وامتحانات في موقع واحد.",w2:"بثلاث لغات",w2p:"العربية والفرنسية والإنجليزية بدعم كامل للاتجاهين.",w3:"سريع على الهاتف",w3p:"تصميم متجاوب ووضع ليلي مريح للعين.",lib:"الفروض",libH:"الفروض والاختبارات والدروس",libP:"حمّل الفروض والاختبارات والتمارين والمواضيع والدروس حسب المستوى والمادة والفصل.",chooseStage:"اختر المستوى الدراسي",chooseYear:"اختر السنة",chooseBranch:"اختر التخصص",years:"سنوات",num:"رقم",dl:"تحميل",sol:"الحل",noItems:"لا توجد ملفات بعد في هذا القسم.",hidden:"مخفي",bacLink:"دروس الباك بالفيديو",cLibP:"فروض واختبارات وتمارين لكل مستوى",live:"الحصص المباشرة",liveH:"الحصص المباشرة",liveP:"صوت وصورة مباشرة بين الأستاذ والتلاميذ داخل غرفة واحدة.",joinH:"الانضمام إلى حصة",joinBtn:"انضمام",roomCode:"رمز الغرفة"},
fr:{home:"Accueil",unis:"Universités",resources:"Ressources",quizzes:"Quiz",ai:"Assistant IA",favs:"Favoris",login:"Connexion",register:"Inscription",logout:"Déconnexion",
slogan:"Votre université, vos ressources, votre réussite.",heroP:"Bibliothèque académique pour les étudiants algériens : universités, lycées, CEM et écoles, cours, TD et anciens sujets.",
search:"Rechercher université, spécialité ou matière",go:"Rechercher",statU:"Universités",statS:"Spécialités",statR:"Ressources",statUsers:"Étudiants",popular:"Universités",
all:"Toutes les villes",email:"E-mail",pass:"Mot de passe",name:"Nom",forgot:"Mot de passe oublié ?",empty:"Aucun résultat. Essayez d'autres mots.",
noData:"Aucune université publiée pour l'instant.",saved:"Ajouté aux favoris",needLogin:"Connectez-vous d'abord",
resetSent:"Lien de réinitialisation envoyé",err:"Une erreur est survenue",visit:"Visiter le site",rights:"Tous droits réservés",schools:"Écoles",allW:"Toutes les wilayas",noSchools:"Aucun établissement publié pour l'instant.",more:"Voir plus",statSch:"Établissements",bac:"Bac",bacH:"Cours du Baccalauréat",bacP:"Cours et vidéos YouTube classés par filière, matière et leçon.",bacNote:"Contenu indicatif selon le programme général ; vérifiez toujours le programme officiel du ministère.",subjectsL:"Matières",chaptersL:"leçons",progress:"Progression",doneL:"Révisé",backL:"Retour",searchLesson:"Rechercher une leçon",watch:"Voir l'explication sur YouTube",exams:"Sujets et exercices",videosL:"Vidéos ajoutées",noVideos:"Aucune vidéo ajoutée pour cette leçon. Utilisez les boutons YouTube ci-dessus.",qExplain:"explication bac Algérie",qExams:"sujets bac corrigés",ytLink:"Lien YouTube",vTitle:"Titre de la vidéo",addVideo:"Ajouter",badLink:"Lien YouTube invalide",added:"Vidéo ajoutée",del:"Supprimer",theme:"Mode nuit",heroBadge:"Nouveau : cours du bac en vidéo",sloganA:"Votre université, vos ressources,",sloganB:"votre réussite.",catT:"Que cherchez-vous ?",cUnisP:"Facultés, départements, spécialités",cSchoolsP:"Lycées, CEM et écoles par wilaya",cBacP:"Toutes les filières avec vidéos",cResP:"Résumés et anciens sujets",bannerT:"Révisez le bac en vidéo selon votre filière",bannerP:"Choisissez filière, matière puis leçon et suivez votre progression.",startBac:"Commencer",why:"Pourquoi DZ Student ?",w1:"Tout au même endroit",w1p:"Universités, écoles, cours et examens sur un seul site.",w2:"Trois langues",w2p:"Arabe, français et anglais avec prise en charge RTL/LTR.",w3:"Rapide sur mobile",w3p:"Design adaptatif et mode nuit confortable.",lib:"Devoirs",libH:"Devoirs, examens et cours",libP:"Téléchargez devoirs, examens, exercices, sujets et cours par niveau, matière et trimestre.",chooseStage:"Choisissez le niveau",chooseYear:"Choisissez l'année",chooseBranch:"Choisissez la filière",years:"années",num:"n°",dl:"Télécharger",sol:"Corrigé",noItems:"Aucun fichier pour l'instant.",hidden:"masqué",bacLink:"Cours du bac en vidéo",cLibP:"Devoirs, examens et exercices par niveau",live:"Cours en direct",liveH:"Cours en direct",liveP:"Audio et vidéo en direct entre enseignant et élèves.",joinH:"Rejoindre un cours",joinBtn:"Rejoindre",roomCode:"Code de la salle"},
en:{home:"Home",unis:"Universities",resources:"Resources",quizzes:"Quizzes",ai:"AI Assistant",favs:"Favorites",login:"Log in",register:"Sign up",logout:"Log out",
slogan:"Your University, Your Resources, Your Success.",heroP:"An academic library for Algerian students: universities, high schools, middle schools and primary schools, with lessons, exercises and past exams.",
search:"Search a university, specialty or subject",go:"Search",statU:"Universities",statS:"Specialties",statR:"Resources",statUsers:"Students",popular:"Universities",
all:"All cities",email:"Email",pass:"Password",name:"Name",forgot:"Forgot password?",empty:"No results. Try other words.",
noData:"No published universities yet.",saved:"Added to favorites",needLogin:"Please log in first",
resetSent:"Reset link sent",err:"Something went wrong",visit:"Visit website",rights:"All rights reserved",schools:"Schools",allW:"All wilayas",noSchools:"No schools published yet in this section.",more:"Show more",statSch:"Schools",bac:"Bac",bacH:"Baccalauréat lessons",bacP:"Lessons and YouTube videos organised by branch, subject and chapter.",bacNote:"Indicative content based on the general curriculum; always check the official Ministry programme.",subjectsL:"Subjects",chaptersL:"lessons",progress:"Progress",doneL:"Reviewed",backL:"Back",searchLesson:"Search a lesson",watch:"Watch the lesson on YouTube",exams:"Past papers & exercises",videosL:"Added videos",noVideos:"No videos added for this lesson yet. Use the YouTube buttons above.",qExplain:"bac Algeria lesson",qExams:"bac past papers solved",ytLink:"YouTube link",vTitle:"Video title",addVideo:"Add",badLink:"Invalid YouTube link",added:"Video added",del:"Delete",theme:"Dark mode",heroBadge:"New: Bac video lessons",sloganA:"Your University, Your Resources,",sloganB:"Your Success.",catT:"What are you looking for?",cUnisP:"Faculties, departments, specialties",cSchoolsP:"High, middle and primary schools by wilaya",cBacP:"Every branch with videos",cResP:"Summaries and past exams",bannerT:"Revise the Bac with videos for your branch",bannerP:"Pick your branch, then the subject, then the lesson and track your progress.",startBac:"Start revising",why:"Why DZ Student?",w1:"Everything in one place",w1p:"Universities, schools, lessons and exams on one site.",w2:"Three languages",w2p:"Arabic, French and English with full RTL/LTR support.",w3:"Fast on mobile",w3p:"Responsive design and a comfortable dark mode.",lib:"Exams",libH:"Tests, exams and lessons",libP:"Download tests, exams, exercises, topics and lessons by level, subject and term.",chooseStage:"Choose your level",chooseYear:"Choose the year",chooseBranch:"Choose your track",years:"years",num:"No.",dl:"Download",sol:"Solution",noItems:"No files in this section yet.",hidden:"hidden",bacLink:"Bac video lessons",cLibP:"Tests, exams and exercises for every level",live:"Live classes",liveH:"Live classes",liveP:"Live voice and video between teacher and students in one room.",joinH:"Join a class",joinBtn:"Join",roomCode:"Room code"}};
let lang=localStorage.getItem("lang")||"ar";
const getLang=()=>lang;
const t=k=>T[lang][k]||T.en[k]||k;
const tr=o=>o&&(o[lang]||o.en||o.fr||o.ar||"");  // multilingual DB field
function applyLang(l){if(l)lang=l;localStorage.setItem("lang",lang);
 document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
 document.querySelectorAll("[data-tp]").forEach(e=>e.placeholder=t(e.dataset.tp));}

// Shared nav, footer, language and auth state for every page.
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(el,type,text){el.className="msg "+type;el.textContent=text;el.hidden=false}

// ---- Site configuration edited from the admin panel (settings/site). Cached locally so it applies instantly.
function applyCfg(c){if(!c)return;const r=document.documentElement.style;
 if(/^#[0-9a-f]{6}$/i.test(c.c1||""))r.setProperty("--teal",c.c1);if(/^#[0-9a-f]{6}$/i.test(c.c2||""))r.setProperty("--blue",c.c2);
 if(/^#[0-9a-f]{6}$/i.test(c.c1||"")&&/^#[0-9a-f]{6}$/i.test(c.c2||""))r.setProperty("--grad",`linear-gradient(135deg,${c.c1} 0%,${c.c2} 100%)`);
 if(/^#[0-9a-f]{6}$/i.test(c.heroBg||""))r.setProperty("--hero-bg",c.heroBg);
 for(const l of["ar","fr","en"])if(c.texts&&c.texts[l])Object.assign(T[l],c.texts[l])}
function applyCfgDom(c){if(!c)return;const isImg=u=>/^(https?:\/\/|data:image\/)/i.test(u||"");
 const lg=document.querySelector(".logo i");if(lg)lg.innerHTML=isImg(c.logo)?`<img src="${esc(c.logo)}" alt="">`:"🎓";
 const ln=document.querySelector(".logo span");if(ln&&c.name){const w=c.name.trim().split(/\s+/),last=w.pop();ln.innerHTML=(w.length?esc(w.join(" "))+" ":"")+`<b>${esc(last)}</b>`}
 let an=document.querySelector(".announce");const a=c.announce||{};
 if(a.on&&a.text){if(!an){an=document.createElement("div");an.className="announce";document.body.prepend(an)}
  an.innerHTML=/^https?:\/\//i.test(a.link||"")?`<a href="${esc(a.link)}" target="_blank" rel="noopener">${esc(a.text)}</a>`:esc(a.text)}else if(an)an.remove();
 const ft=document.getElementById("ftName");if(ft)ft.textContent=c.footer||("© "+(c.name||"DZ Student"));
 const hero=document.querySelector(".hero");if(hero){
  const setH=u=>{hero.style.backgroundImage=u?`linear-gradient(rgba(8,18,34,.72),rgba(8,18,34,.72)),url(${JSON.stringify(u)})`:"";hero.style.backgroundSize="cover";hero.style.backgroundPosition="center"};
  if(isImg(c.heroUrl))setH(c.heroUrl);
  else if(c.hasHero){const k="heroImg:"+c.heroV;let v=null;try{v=localStorage.getItem(k)}catch(e){}
   if(v)setH(v);else read("settings/media/hero").then(d=>{if(isImg(d)){setH(d);try{Object.keys(localStorage).filter(x=>x.startsWith("heroImg:")).forEach(x=>localStorage.removeItem(x));localStorage.setItem(k,d)}catch(e){}}}).catch(()=>{})}
  else setH("")}}
let cfg0=null;try{cfg0=JSON.parse(localStorage.getItem("siteCfg")||"null")}catch(e){}
applyCfg(cfg0);
const links=[["index.html","home"],["universities.html","unis"],["schools.html","schools"],["library.html","lib"],["classroom.html","live"],["bac.html","bac"],["resources.html","resources"],["quizzes.html","quizzes"],["ai-assistant.html","ai"],["favorites.html","favs"]];
const cur=location.pathname.split("/").pop()||"index.html";
document.body.insertAdjacentHTML("afterbegin",`<header class="nav"><div class="container">
<a class="logo" href="index.html"><i>🎓</i><span>DZ <b>Student</b></span></a>
<button class="icon-btn" id="burger" aria-label="Menu" aria-expanded="false">☰</button>
<nav aria-label="Main">${links.map(([h,k])=>`<a href="${h}"${h===cur?' class="on"':''} data-t="${k}"></a>`).join("")}
<span class="tools"><button class="icon-btn" id="themeBtn" data-tt="theme" aria-label="Theme"></button><select id="langSel" aria-label="Language"><option value="ar">العربية</option><option value="fr">Français</option><option value="en">English</option></select></span>
<span id="authLinks"></span></nav></div></header>`);
const hd=document.querySelector("header.nav"),tb=document.getElementById("themeBtn"),bg=document.getElementById("burger");
const paintTheme=()=>{tb.textContent=document.documentElement.dataset.theme==="dark"?"☀️":"🌙"};paintTheme();
tb.onclick=()=>{const d=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=d;localStorage.setItem("theme",d);paintTheme()};
bg.onclick=()=>{const o=hd.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
// Scroll-reveal for static sections
if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll(".reveal").forEach(x=>io.observe(x))}else document.querySelectorAll(".reveal").forEach(x=>x.classList.add("in"));
document.body.insertAdjacentHTML("beforeend",`<footer><div class="container"><span id="ftName">© DZ Student</span> — <span data-t="rights"></span></div></footer>`);
const sel=document.getElementById("langSel");sel.value=getLang();
sel.onchange=()=>{applyLang(sel.value);location.reload()};
onAuthStateChanged(auth,u=>{const a=document.getElementById("authLinks");
 a.innerHTML=u?`<a href="dashboard.html">${esc(u.displayName||u.email)}</a> <button class="btn ghost" id="out" data-t="logout"></button>`
 :`<a class="btn ghost" href="login.html" data-t="login"></a> <a class="btn" href="register.html" data-t="register"></a>`;
 applyLang();const o=document.getElementById("out");if(o)o.onclick=()=>signOut(auth);});
applyLang();
applyCfgDom(cfg0);
read("settings/site").then(c=>{const j=JSON.stringify(c||null);
 if(j!==JSON.stringify(cfg0)){try{c?localStorage.setItem("siteCfg",j):localStorage.removeItem("siteCfg")}catch(e){}
  if(c){applyCfg(c);applyCfgDom(c);applyLang()}}}).catch(()=>{});
// Back-to-top button
const up=document.createElement("button");up.id="top";up.className="btn";up.textContent="↑";up.setAttribute("aria-label","Back to top");
up.onclick=()=>scrollTo({top:0});document.body.append(up);addEventListener("scroll",()=>up.style.display=scrollY>400?"block":"none");

