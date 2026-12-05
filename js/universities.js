(async()=>{
const grid=document.getElementById("grid"),q=document.getElementById("q"),city=document.getElementById("city"),msg=document.getElementById("msg");
let all=[],favs={};
grid.innerHTML='<div class="skel"></div>'.repeat(6);
try{all=await listPublished("universities",200)}catch(e){toast(msg,"err",t("err"))}
const cities=[...new Set(all.map(u=>u.city).filter(Boolean))].sort();
city.innerHTML=`<option value="">${t("all")}</option>`+cities.map(c=>`<option>${esc(c)}</option>`).join("");
auth.onAuthStateChanged(async u=>{favs=u?(await read(`favorites/${u.uid}/universities`))||{}:{};render()});
function render(){const s=q.value.toLowerCase();
 const list=all.filter(u=>(!city.value||u.city===city.value)&&(!s||Object.values(u.name||{}).join(" ").toLowerCase().includes(s)));
 grid.innerHTML=list.length?list.map(u=>`<article class="card"><button class="fav" data-id="${u.id}" aria-label="favorite">${favs[u.id]?"★":"☆"}</button>
 <h3>${esc(tr(u.name))}</h3><span class="muted">${esc(u.city||"")}</span><p>${esc(tr(u.description))}</p>
 <a class="muted" href="faculties.html?universityId=${u.id}">Faculties</a>${u.website?`<a class="muted" href="${esc(u.website)}" rel="noopener" target="_blank">${t("visit")}</a>`:""}</article>`).join("")
 :`<div class="empty">${all.length?t("empty"):t("noData")}</div>`}
grid.onclick=async e=>{const b=e.target.closest(".fav");if(!b)return;const u=auth.currentUser;
 if(!u)return toast(msg,"err",t("needLogin"));const id=b.dataset.id,p=`favorites/${u.uid}/universities/${id}`;
 if(favs[id]){await del(p);delete favs[id]}else{await write(p,true);favs[id]=true;toast(msg,"ok",t("saved"))}render()};
q.oninput=city.onchange=render;render();

})();
