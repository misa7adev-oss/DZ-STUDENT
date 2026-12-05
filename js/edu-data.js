// Education structure used by the library page and the admin panel (needs bac-data.js loaded first).
// Edit the subject lists here if the official programme changes. Ids are stored in the database: never rename an id.
const EDU=(()=>{
const ord={ar:["أولى","ثانية","ثالثة","رابعة","خامسة"]};
const yr=(stage,n)=>{
 const nm={p:["ابتدائي","primaire","primary"],m:["متوسط","moyenne","middle"],s:["ثانوي","secondaire","secondary"]}[stage];
 return{n,ar:`${ord.ar[n-1]} ${nm[0]}`,fr:`${n}${n===1?"re":"e"} année ${nm[1]}`,en:`Year ${n} (${nm[2]})`}};
const stages=[
 {id:"p",icon:"🎒",ar:"ابتدائي",fr:"Primaire",en:"Primary",years:[1,2,3,4,5].map(n=>yr("p",n))},
 {id:"m",icon:"🏫",ar:"متوسط",fr:"Moyen (CEM)",en:"Middle school",years:[1,2,3,4].map(n=>yr("m",n))},
 {id:"s",icon:"🎓",ar:"ثانوي",fr:"Secondaire (Lycée)",en:"High school",years:[1,2,3].map(n=>yr("s",n))}];
// First secondary year has two common-core tracks; years 2-3 use the Bac branches.
const branch1=[
 {id:"tcsci",icon:"🧪",ar:"جذع مشترك علوم وتكنولوجيا (علمي)",fr:"Tronc commun sciences et technologie",en:"Common core – Science & Technology"},
 {id:"tclit",icon:"📚",ar:"جذع مشترك آداب",fr:"Tronc commun lettres",en:"Common core – Literature"}];
const S=(id,icon,ar,fr,from)=>({id,icon,ar,fr,from:from||1});
const primary=[S("ar","📖","اللغة العربية","Langue arabe"),S("math","📐","الرياضيات","Mathématiques"),S("isl","🕌","التربية الإسلامية","Éducation islamique"),
 S("civic","🤝","التربية المدنية","Éducation civique"),S("sci","🔬","التربية العلمية والتكنولوجية","Éducation scientifique et technologique",3),
 S("hg","🗺️","التاريخ والجغرافيا","Histoire-Géographie",4),S("fr","🇫🇷","اللغة الفرنسية","Langue française",3),S("en","🇬🇧","اللغة الإنجليزية","Langue anglaise",3)];
const middle=[S("ar","📖","اللغة العربية","Langue arabe"),S("math","📐","الرياضيات","Mathématiques"),S("fr","🇫🇷","اللغة الفرنسية","Langue française"),S("en","🇬🇧","اللغة الإنجليزية","Langue anglaise"),
 S("phys","⚛️","العلوم الفيزيائية والتكنولوجيا","Sciences physiques et technologie"),S("svt","🧬","علوم الطبيعة والحياة","Sciences naturelles"),
 S("hg","🗺️","التاريخ والجغرافيا","Histoire-Géographie"),S("isl","🕌","التربية الإسلامية","Éducation islamique"),S("civic","🤝","التربية المدنية","Éducation civique"),
 S("info","💻","الإعلام الآلي","Informatique"),S("amz","ⵣ","اللغة الأمازيغية","Tamazight")];
const sec1=[...["ar","math","phys","svt","hist","geo","fr","en","isl"].map(id=>{const b=BAC.subjects.find(s=>s.id===id);return S(id,b.icon,b.ar,b.fr)}),S("info","💻","الإعلام الآلي","Informatique")];
const subjectsFor=(stage,year,branch)=>{
 if(stage==="p")return primary.filter(s=>s.from<=year);
 if(stage==="m")return middle;
 if(year===1)return sec1;
 return BAC.subjects.filter(s=>s.branches.includes(branch)).map(s=>S(s.id,s.icon,s.ar,s.fr))};
const branchesFor=year=>year===1?branch1:BAC.branches;
const terms=[{n:1,ar:"الفصل الأول",fr:"1er trimestre",en:"Term 1"},{n:2,ar:"الفصل الثاني",fr:"2e trimestre",en:"Term 2"},{n:3,ar:"الفصل الثالث",fr:"3e trimestre",en:"Term 3"}];
const kinds=[
 {id:"d1",icon:"📝",ar:"الفرض الأول",fr:"1er devoir",en:"Test 1"},{id:"d2",icon:"📝",ar:"الفرض الثاني",fr:"2e devoir",en:"Test 2"},
 {id:"exam",icon:"🧾",ar:"اختبار الفصل",fr:"Examen du trimestre",en:"Term exam"},{id:"ex",icon:"✏️",ar:"تمارين",fr:"Exercices",en:"Exercises"},
 {id:"topics",icon:"📂",ar:"مواضيع",fr:"Sujets",en:"Topics"},{id:"lessons",icon:"📖",ar:"دروس",fr:"Cours",en:"Lessons"},{id:"review",icon:"🔁",ar:"مراجعة",fr:"Révision",en:"Review"}];
// storage key for one class: p3, m2, s1-tcsci, s3-math …
const levelKey=(stage,year,branch)=>stage+year+(stage==="s"&&branch?"-"+branch:"");
const lname=(o)=>{const l=(typeof getLang==="function"?getLang():"ar");return o[l]||o.fr||o.ar};
return{stages,terms,kinds,subjectsFor,branchesFor,levelKey,lname};
})();
