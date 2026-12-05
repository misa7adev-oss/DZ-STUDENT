(async()=>{
const q=document.getElementById("q"),out=document.getElementById("out"),hist=document.getElementById("hist");
const C={universities:"faculties.html?universityId=",faculties:"departments.html?facultyId=",departments:"specialties.html?departmentId=",specialties:"subjects.html?specialtyId=",subjects:"subject.html?id=",resources:"resource.html?id=",quizzes:"quiz.html?id="};
out.innerHTML='<div class="skel"></div>';
const data=(await Promise.all(Object.keys(C).map(c=>listPublished(c,200).then(l=>l.map(x=>({...x,c})),()=>[])))).flat();
q.value=new URLSearchParams(location.search).get("q")||"";
const H=()=>JSON.parse(localStorage.getItem("sh")||"[]");
const showH=()=>hist.innerHTML=H().map(h=>`<button class="btn ghost" data-h="${esc(h)}">${esc(h)}</button>`).join(" ");
function run(){const s=q.value.trim().toLowerCase();
 const l=s?data.filter(x=>JSON.stringify([x.name,x.title,x.description]).toLowerCase().includes(s)).slice(0,60):[];
 out.innerHTML=l.length?`<div class="grid">${l.map(x=>`<a class="card" href="${C[x.c]}${x.id}"><h3>${esc(tr(x.name||x.title))}</h3><span class="muted">${x.c}</span></a>`).join("")}</div>`:`<div class="empty">${t("empty")}</div>`}
q.oninput=run;q.onchange=()=>{const s=q.value.trim();if(s){localStorage.setItem("sh",JSON.stringify([s,...H().filter(x=>x!==s)].slice(0,8)));showH()}};
hist.onclick=e=>{if(e.target.dataset.h){q.value=e.target.dataset.h;run()}};showH();run();

})();
