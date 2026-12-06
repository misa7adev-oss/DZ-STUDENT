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
resetSent:"تم إرسال رابط إعادة التعيين",err:"حدث خطأ، حاول مرة أخرى",visit:"زيارة الموقع",rights:"جميع الحقوق محفوظة",schools:"المدارس",allW:"كل الولايات",noSchools:"لا توجد مؤسسات منشورة بعد في هذا القسم.",more:"عرض المزيد",statSch:"مؤسسات تعليمية",bac:"الباك",bacH:"دروس البكالوريا",bacP:"دروس وفيديوهات يوتيوب منظمة حسب الشعبة والمادة والدرس.",bacNote:"المحتوى مقترح حسب المنهاج العام، راجع دائماً المنهاج الرسمي لوزارة التربية الوطنية.",subjectsL:"المواد",chaptersL:"دروس",progress:"التقدّم",doneL:"تمت المراجعة",backL:"رجوع",searchLesson:"ابحث عن درس",watch:"شرح الدرس على يوتيوب",exams:"مواضيع وتمارين",videosL:"فيديوهات مضافة",noVideos:"لا توجد فيديوهات مضافة لهذا الدرس بعد. استعمل أزرار يوتيوب أعلاه.",qExplain:"شرح باك",qExams:"مواضيع باك مع الحل",ytLink:"رابط يوتيوب",vTitle:"عنوان الفيديو",addVideo:"إضافة",badLink:"رابط يوتيوب غير صالح",added:"تمت إضافة الفيديو",del:"حذف",theme:"الوضع الليلي",heroBadge:"جديد: دروس الباك بالفيديو",sloganA:"جامعتك، مواردك،",sloganB:"نجاحك.",catT:"ماذا تبحث عنه؟",cUnisP:"كليات وأقسام وتخصصات",cSchoolsP:"ثانويات ومتوسطات وابتدائيات حسب الولاية",cBacP:"كل الشعب والمواد مع الفيديوهات",cResP:"ملخصات وامتحانات سابقة",bannerT:"راجع الباك بالفيديو حسب شعبتك",bannerP:"اختر شعبتك، ثم المادة، ثم الدرس، وتابع تقدّمك درساً بدرس.",startBac:"ابدأ المراجعة",why:"لماذا DZ Student؟",w1:"كل شيء في مكان واحد",w1p:"جامعات ومدارس ودروس وامتحانات في موقع واحد.",w2:"بثلاث لغات",w2p:"العربية والفرنسية والإنجليزية بدعم كامل للاتجاهين.",w3:"سريع على الهاتف",w3p:"تصميم متجاوب ووضع ليلي مريح للعين.",lib:"الفروض",libH:"الفروض والاختبارات والدروس",libP:"حمّل الفروض والاختبارات والتمارين والمواضيع والدروس حسب المستوى والمادة والفصل.",chooseStage:"اختر المستوى الدراسي",chooseYear:"اختر السنة",chooseBranch:"اختر التخصص",years:"سنوات",num:"رقم",dl:"تحميل",sol:"الحل",noItems:"لا توجد ملفات بعد في هذا القسم.",hidden:"مخفي",bacLink:"دروس الباك بالفيديو",cLibP:"فروض واختبارات وتمارين لكل مستوى",live:"الحصص المباشرة",liveH:"الحصص المباشرة",liveP:"صوت وصورة مباشرة بين الأستاذ والتلاميذ داخل غرفة واحدة.",joinH:"الانضمام إلى حصة",joinBtn:"انضمام",roomCode:"رمز الغرفة",menuMore:"المزيد",profileL:"ملفي"},
fr:{home:"Accueil",unis:"Universités",resources:"Ressources",quizzes:"Quiz",ai:"Assistant IA",favs:"Favoris",login:"Connexion",register:"Inscription",logout:"Déconnexion",
slogan:"Votre université, vos ressources, votre réussite.",heroP:"Bibliothèque académique pour les étudiants algériens : universités, lycées, CEM et écoles, cours, TD et anciens sujets.",
search:"Rechercher université, spécialité ou matière",go:"Rechercher",statU:"Universités",statS:"Spécialités",statR:"Ressources",statUsers:"Étudiants",popular:"Universités",
all:"Toutes les villes",email:"E-mail",pass:"Mot de passe",name:"Nom",forgot:"Mot de passe oublié ?",empty:"Aucun résultat. Essayez d'autres mots.",
noData:"Aucune université publiée pour l'instant.",saved:"Ajouté aux favoris",needLogin:"Connectez-vous d'abord",
resetSent:"Lien de réinitialisation envoyé",err:"Une erreur est survenue",visit:"Visiter le site",rights:"Tous droits réservés",schools:"Écoles",allW:"Toutes les wilayas",noSchools:"Aucun établissement publié pour l'instant.",more:"Voir plus",statSch:"Établissements",bac:"Bac",bacH:"Cours du Baccalauréat",bacP:"Cours et vidéos YouTube classés par filière, matière et leçon.",bacNote:"Contenu indicatif selon le programme général ; vérifiez toujours le programme officiel du ministère.",subjectsL:"Matières",chaptersL:"leçons",progress:"Progression",doneL:"Révisé",backL:"Retour",searchLesson:"Rechercher une leçon",watch:"Voir l'explication sur YouTube",exams:"Sujets et exercices",videosL:"Vidéos ajoutées",noVideos:"Aucune vidéo ajoutée pour cette leçon. Utilisez les boutons YouTube ci-dessus.",qExplain:"explication bac Algérie",qExams:"sujets bac corrigés",ytLink:"Lien YouTube",vTitle:"Titre de la vidéo",addVideo:"Ajouter",badLink:"Lien YouTube invalide",added:"Vidéo ajoutée",del:"Supprimer",theme:"Mode nuit",heroBadge:"Nouveau : cours du bac en vidéo",sloganA:"Votre université, vos ressources,",sloganB:"votre réussite.",catT:"Que cherchez-vous ?",cUnisP:"Facultés, départements, spécialités",cSchoolsP:"Lycées, CEM et écoles par wilaya",cBacP:"Toutes les filières avec vidéos",cResP:"Résumés et anciens sujets",bannerT:"Révisez le bac en vidéo selon votre filière",bannerP:"Choisissez filière, matière puis leçon et suivez votre progression.",startBac:"Commencer",why:"Pourquoi DZ Student ?",w1:"Tout au même endroit",w1p:"Universités, écoles, cours et examens sur un seul site.",w2:"Trois langues",w2p:"Arabe, français et anglais avec prise en charge RTL/LTR.",w3:"Rapide sur mobile",w3p:"Design adaptatif et mode nuit confortable.",lib:"Devoirs",libH:"Devoirs, examens et cours",libP:"Téléchargez devoirs, examens, exercices, sujets et cours par niveau, matière et trimestre.",chooseStage:"Choisissez le niveau",chooseYear:"Choisissez l'année",chooseBranch:"Choisissez la filière",years:"années",num:"n°",dl:"Télécharger",sol:"Corrigé",noItems:"Aucun fichier pour l'instant.",hidden:"masqué",bacLink:"Cours du bac en vidéo",cLibP:"Devoirs, examens et exercices par niveau",live:"Cours en direct",liveH:"Cours en direct",liveP:"Audio et vidéo en direct entre enseignant et élèves.",joinH:"Rejoindre un cours",joinBtn:"Rejoindre",roomCode:"Code de la salle",menuMore:"Plus",profileL:"Profil"},
en:{home:"Home",unis:"Universities",resources:"Resources",quizzes:"Quizzes",ai:"AI Assistant",favs:"Favorites",login:"Log in",register:"Sign up",logout:"Log out",
slogan:"Your University, Your Resources, Your Success.",heroP:"An academic library for Algerian students: universities, high schools, middle schools and primary schools, with lessons, exercises and past exams.",
search:"Search a university, specialty or subject",go:"Search",statU:"Universities",statS:"Specialties",statR:"Resources",statUsers:"Students",popular:"Universities",
all:"All cities",email:"Email",pass:"Password",name:"Name",forgot:"Forgot password?",empty:"No results. Try other words.",
noData:"No published universities yet.",saved:"Added to favorites",needLogin:"Please log in first",
resetSent:"Reset link sent",err:"Something went wrong",visit:"Visit website",rights:"All rights reserved",schools:"Schools",allW:"All wilayas",noSchools:"No schools published yet in this section.",more:"Show more",statSch:"Schools",bac:"Bac",bacH:"Baccalauréat lessons",bacP:"Lessons and YouTube videos organised by branch, subject and chapter.",bacNote:"Indicative content based on the general curriculum; always check the official Ministry programme.",subjectsL:"Subjects",chaptersL:"lessons",progress:"Progress",doneL:"Reviewed",backL:"Back",searchLesson:"Search a lesson",watch:"Watch the lesson on YouTube",exams:"Past papers & exercises",videosL:"Added videos",noVideos:"No videos added for this lesson yet. Use the YouTube buttons above.",qExplain:"bac Algeria lesson",qExams:"bac past papers solved",ytLink:"YouTube link",vTitle:"Video title",addVideo:"Add",badLink:"Invalid YouTube link",added:"Video added",del:"Delete",theme:"Dark mode",heroBadge:"New: Bac video lessons",sloganA:"Your University, Your Resources,",sloganB:"Your Success.",catT:"What are you looking for?",cUnisP:"Faculties, departments, specialties",cSchoolsP:"High, middle and primary schools by wilaya",cBacP:"Every branch with videos",cResP:"Summaries and past exams",bannerT:"Revise the Bac with videos for your branch",bannerP:"Pick your branch, then the subject, then the lesson and track your progress.",startBac:"Start revising",why:"Why DZ Student?",w1:"Everything in one place",w1p:"Universities, schools, lessons and exams on one site.",w2:"Three languages",w2p:"Arabic, French and English with full RTL/LTR support.",w3:"Fast on mobile",w3p:"Responsive design and a comfortable dark mode.",lib:"Exams",libH:"Tests, exams and lessons",libP:"Download tests, exams, exercises, topics and lessons by level, subject and term.",chooseStage:"Choose your level",chooseYear:"Choose the year",chooseBranch:"Choose your track",years:"years",num:"No.",dl:"Download",sol:"Solution",noItems:"No files in this section yet.",hidden:"hidden",bacLink:"Bac video lessons",cLibP:"Tests, exams and exercises for every level",live:"Live classes",liveH:"Live classes",liveP:"Live voice and video between teacher and students in one room.",joinH:"Join a class",joinBtn:"Join",roomCode:"Room code",menuMore:"More",profileL:"Profile"}};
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
 const lg=document.querySelector(".logo i");if(lg)lg.innerHTML=isImg(c.logo)?`<img src="${esc(c.logo)}" alt="">`:ic("cap","20px");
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
// ---- icon set (inline SVG, Lucide-style strokes) + automatic upgrade of emoji icons to SVG so they look the same on every device
const ICP={
cap:'<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
landmark:'<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l9 5H3z"/>',
school:'<path d="m4 6 8-4 8 4"/><path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2"/><path d="M14 22v-4a2 2 0 0 0-4 0v4M18 5v17M6 5v17"/><circle cx="12" cy="9" r="2"/>',
book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
file:'<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
video:'<path d="m22 8-6 4 6 4z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
backpack:'<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5M8 10h8"/>',
flask:'<path d="M10 2v7.5L4 20a1 1 0 0 0 .9 1.5h14.2A1 1 0 0 0 20 20l-6-10.5V2M8.5 2h7M7 16h10"/>',
calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M16 14v4M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
chart:'<path d="M12 20V10M18 20V4M6 20v-4"/>',
globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
atom:'<circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5z"/>',
leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
coins:'<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18M7 6h1v4M16.71 13.88l.7.71-2.82 2.82"/>',
scale:'<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1zM2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1zM7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
bulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4"/>',
map:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',
moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
lang:'<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
micro:'<path d="M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2zM12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
laptop:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
clip:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 13h6M9 17h4"/>',
pencil:'<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',
refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M8 16H3v5"/>',
pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.3-6.2 3.3L7 14.2 2 9.3l6.9-1z"/>',
heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/>',
trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0z"/>',
check:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
sparkle:'<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
chev:'<path d="m6 9 6 6 6-6"/>',
up:'<path d="m18 15-6-6-6 6"/>'};
function ic(n,sz){return`<svg class="ic" viewBox="0 0 24 24" width="${sz||"1.1em"}" height="${sz||"1.1em"}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICP[n]||""}</svg>`}
const EM={"🎓":"cap","🏛":"landmark","🏫":"school","📚":"book","📖":"book","📄":"file","📡":"video","🎒":"backpack","🧪":"flask","📐":"calc","⚙":"gear","📊":"chart","🌍":"globe","⚛":"atom","🧬":"leaf","🛠":"wrench","🧾":"file","💹":"coins","⚖":"scale","🧠":"bulb","🗺":"map","🕌":"moon","🇫🇷":"lang","🇬🇧":"lang","🤝":"users","👥":"users","🔬":"micro","💻":"laptop","📝":"clip","✏":"pencil","📂":"folder","🔁":"refresh","📍":"pin","🔥":"flame","📷":"camera","📅":"cal","🔗":"link","⭐":"star","❤":"heart","🏆":"trophy","✅":"check","🔑":"user"};
const EMO_RE=new RegExp("("+Object.keys(EM).sort((a,b)=>b.length-a.length).join("|")+")\\uFE0F?","gu");
const UP_SEL=".ico,.chip,.tab,.pl-head,.quick a,.pill,.btn,.logo i,.cat h3,.pagehead h2";
function upgradeIcons(root){if(!root||!root.querySelectorAll)return;const els=(root.matches&&root.matches(UP_SEL)?[root]:[]).concat([...root.querySelectorAll(UP_SEL)]);
 for(const el of els){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];let n;while(n=w.nextNode())nodes.push(n);
  for(const t of nodes){const tx=t.nodeValue;EMO_RE.lastIndex=0;if(!EMO_RE.test(tx))continue;EMO_RE.lastIndex=0;
   const fr=document.createDocumentFragment();let last=0,m;while(m=EMO_RE.exec(tx)){if(m.index>last)fr.append(tx.slice(last,m.index));const b=document.createElement("span");b.innerHTML=ic(EM[m[1]]);fr.append(b.firstChild);last=m.index+m[0].length}
   if(last<tx.length)fr.append(tx.slice(last));t.replaceWith(fr)}}}
const NAVI={home:'home',unis:'landmark',schools:'school',lib:'file',live:'video',bac:'cap',resources:'folder',quizzes:'help',ai:'sparkle',favs:'heart'};
const links=[["index.html","home"],["universities.html","unis"],["schools.html","schools"],["library.html","lib"],["classroom.html","live"],["bac.html","bac"],["resources.html","resources"],["quizzes.html","quizzes"],["ai-assistant.html","ai"],["favorites.html","favs"]];
const cur=location.pathname.split("/").pop()||"index.html";
const PRIMARY=["home","lib","bac","live","unis","schools"],lk=([h,k])=>`<a href="${h}"${h===cur?' class="on"':''}>${ic(NAVI[k],"18px")}<span data-t="${k}"></span></a>`;
const mainL=links.filter(l=>PRIMARY.includes(l[1])),moreL=links.filter(l=>!PRIMARY.includes(l[1]));
document.body.insertAdjacentHTML("afterbegin",`<header class="nav"><div class="container">
<a class="logo" href="index.html"><i>${ic("cap","20px")}</i><span>DZ <b>Student</b></span></a>
<button class="icon-btn" id="burger" aria-label="Menu" aria-expanded="false">${ic("menu","20px")}</button>
<nav aria-label="Main">${mainL.map(lk).join("")}
<div class="more"><button class="moreBtn${moreL.some(l=>l[0]===cur)?" on":""}" id="moreBtn" aria-expanded="false" aria-haspopup="true"><span data-t="menuMore"></span>${ic("chev","16px")}</button><div class="more-panel" id="morePanel">${moreL.map(lk).join("")}</div></div>
<span class="tools"><button class="icon-btn" id="themeBtn" aria-label="Theme"></button><select id="langSel" aria-label="Language"><option value="ar">العربية</option><option value="fr">Français</option><option value="en">English</option></select></span>
<span id="authLinks"></span></nav></div></header>`);
{const mb=document.getElementById("moreBtn"),mm=mb.parentElement;mb.onclick=e=>{e.stopPropagation();const o=mm.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
 document.addEventListener("click",()=>{mm.classList.remove("open");mb.setAttribute("aria-expanded","false")});document.addEventListener("keydown",e=>{if(e.key==="Escape")mm.classList.remove("open")})}
// mobile bottom navigation (hidden inside the live room, where the controls need the space)
if(cur!=="room.html"){const bi=[["index.html","home","home"],["library.html","lib","file"],["bac.html","bac","cap"],["classroom.html","live","video"],["profile.html","profileL","user"]];
 document.body.insertAdjacentHTML("beforeend",`<nav class="bnav" aria-label="Quick">${bi.map(([h,k,i])=>`<a href="${h}"${h===cur?' class="on"':''}>${ic(i,"22px")}<span data-t="${k}"></span></a>`).join("")}</nav>`);document.body.classList.add("has-bnav")}
const hd=document.querySelector("header.nav"),tb=document.getElementById("themeBtn"),bg=document.getElementById("burger");
const paintTheme=()=>{tb.innerHTML=ic(document.documentElement.dataset.theme==="dark"?"sun":"moon","18px")};paintTheme();
tb.onclick=()=>{const d=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=d;localStorage.setItem("theme",d);paintTheme()};
bg.onclick=()=>{const o=hd.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
// Scroll-reveal for static sections
if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll(".reveal").forEach(x=>io.observe(x))}else document.querySelectorAll(".reveal").forEach(x=>x.classList.add("in"));
document.body.insertAdjacentHTML("beforeend",`<footer><div class="container"><div class="fcols"><div><a class="logo" href="index.html"><i>${ic("cap","20px")}</i><span>DZ <b>Student</b></span></a><p data-t="heroP"></p></div>
<div class="flinks">${links.map(([h,k])=>`<a href="${h}" data-t="${k}"></a>`).join("")}</div></div><div class="fcopy"><span id="ftName">© DZ Student</span> — <span data-t="rights"></span></div></div></footer>`);
const sel=document.getElementById("langSel");sel.value=getLang();
sel.onchange=()=>{applyLang(sel.value);location.reload()};
// ---- avatars (stored as a small square JPEG data-URL in users/<uid>/avatar, cached in localStorage) + daily streak
const safeAvatar=u=>/^(data:image\/(jpeg|png|webp);base64,|https:\/\/)/i.test(u||"")?u:"";
function avatarHTML(name,src,size){size=size||40;const n=String(name||"?").trim(),h=[...n].reduce((a,c)=>(a*31+c.codePointAt(0))>>>0,7)%360;
 const st=`width:${size}px;height:${size}px;font-size:${Math.round(size*.42)}px`;src=safeAvatar(src);
 return src?`<span class="av" style="${st}"><img src="${esc(src)}" alt=""></span>`:`<span class="av" style="${st};background:hsl(${h} 55% 42%)">${esc([...n][0]||"?").toUpperCase()}</span>`}
function setNavAvatar(uid,src){try{localStorage.setItem("av:"+uid,src||"")}catch(e){}const el=document.querySelector("#navUser .av");if(el&&auth.currentUser){const nm=auth.currentUser.displayName||auth.currentUser.email;el.outerHTML=avatarHTML(nm,src,28)}}
async function loadAvatar(u){let v=null;try{v=localStorage.getItem("av:"+u.uid)}catch(e){}if(v!==null)return;
 try{setNavAvatar(u.uid,(await read("users/"+u.uid+"/avatar"))||"")}catch(e){}}
async function touchStreak(u){try{const day=new Date().toISOString().slice(0,10),k="day:"+u.uid;if(localStorage.getItem(k)===day)return;
 const me=await read("users/"+u.uid);if(!me||!me.displayName)return;const y=new Date(Date.now()-864e5).toISOString().slice(0,10);
 const streak=me.lastDay===day?(me.streak||1):me.lastDay===y?(me.streak||0)+1:1;
 await merge("users/"+u.uid,{lastDay:day,streak,bestStreak:Math.max(me.bestStreak||0,streak)});localStorage.setItem(k,day)}catch(e){}}
onAuthStateChanged(auth,u=>{const a=document.getElementById("authLinks");
 let av="";try{av=u?(localStorage.getItem("av:"+u.uid)||""):""}catch(e){}
 a.innerHTML=u?`<a href="profile.html" class="navuser" id="navUser">${avatarHTML(u.displayName||u.email,av,28)}<span>${esc(u.displayName||u.email)}</span></a> <button class="btn ghost" id="out" data-t="logout"></button>`
 :`<a class="btn ghost" href="login.html" data-t="login"></a> <a class="btn" href="register.html" data-t="register"></a>`;
 applyLang();const o=document.getElementById("out");if(o)o.onclick=()=>signOut(auth);
 if(u){loadAvatar(u);touchStreak(u)}});
applyLang();
upgradeIcons(document.body);
new MutationObserver(ms=>{for(const m of ms){if(m.type==='childList'){upgradeIcons(m.target.nodeType===1?m.target:m.target.parentElement);m.addedNodes.forEach(n=>upgradeIcons(n.nodeType===1?n:n.parentElement))}}}).observe(document.body,{childList:true,subtree:true});
applyCfgDom(cfg0);
read("settings/site").then(c=>{const j=JSON.stringify(c||null);
 if(j!==JSON.stringify(cfg0)){try{c?localStorage.setItem("siteCfg",j):localStorage.removeItem("siteCfg")}catch(e){}
  if(c){applyCfg(c);applyCfgDom(c);applyLang()}}}).catch(()=>{});
// Back-to-top button
const up=document.createElement("button");up.id="top";up.className="btn";up.innerHTML=ic("up","20px");up.setAttribute("aria-label","Back to top");
up.onclick=()=>scrollTo({top:0});document.body.append(up);addEventListener("scroll",()=>up.style.display=scrollY>400?"block":"none");

