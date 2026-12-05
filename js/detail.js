(async()=>{
const b=document.body.dataset,id=new URLSearchParams(location.search).get("id"),box=document.getElementById("box"),msg=document.getElementById("msg");
const it=await read(`${b.path}/${id}`).catch(()=>null);
if(!it||it.published!==true){box.innerHTML=`<div class="empty">${t("empty")}</div>`;throw new Error("not found")}
const meta=["academicYear","semester","coefficient","credits","teacher","language","type"].filter(k=>it[k]!=null).map(k=>`<li>${k}: ${esc(it[k])}</li>`).join("");
let h=`<h2>${esc(tr(it.name||it.title))}</h2><p>${esc(tr(it.description)||it.description||"")}</p><ul>${meta}</ul><div class="row">
<button class="btn ghost" id="fav">☆ ${t("favs")}</button>${it.fileUrl?`<a class="btn" id="dl" href="${esc(it.fileUrl)}" target="_blank" rel="noopener" download>Download</a>`:""}</div>`;
if(it.fileUrl&&/pdf/i.test(it.fileType||it.fileUrl))h+=`<iframe class="pdf" title="PDF preview" src="${esc(it.fileUrl)}"></iframe>`;
if(b.path==="resources")h+=`<div class="row"><select id="rate" style="width:auto"><option value="">★</option>${[1,2,3,4,5].map(i=>`<option>${i}</option>`).join("")}</select><button class="btn ghost" id="rep">Report</button><span class="muted" id="avg"></span></div>`;
for(const c of (b.children||"").split(",").filter(Boolean)){const [p,f]=c.split(":");
 const l=(await listPublished(p,300).catch(()=>[])).filter(x=>x[f]===id);
 const key=p==="resources"?"type":null;const g={};l.forEach(x=>(g[key?x[key]||"other":p]??=[]).push(x));
 h+=Object.entries(g).map(([k,v])=>`<h3>${esc(k)}</h3><div class="grid">${v.map(x=>`<a class="card" href="${p==="quizzes"?"quiz":"resource"}.html?id=${x.id}"><h3>${esc(tr(x.title||x.name))}</h3></a>`).join("")}</div>`).join("")}
box.innerHTML=h;
const u=()=>auth.currentUser,need=()=>{if(!u()){toast(msg,"err",t("needLogin"));return false}return true};
const fp=()=>`favorites/${u().uid}/${b.path}/${id}`;
document.getElementById("fav").onclick=async()=>{if(!need())return;await write(fp(),true);toast(msg,"ok",t("saved"))};
const dl=document.getElementById("dl");if(dl)dl.onclick=()=>{if(u())write(`resources/${id}/downloads`,(it.downloads||0)+1).catch(()=>{})};
if(b.path==="resources"){const r=await read("ratings/"+id).catch(()=>null);const v=Object.values(r||{});
 document.getElementById("avg").textContent=v.length?`${(v.reduce((a,x)=>a+x,0)/v.length).toFixed(1)} / 5 (${v.length})`:"";
 document.getElementById("rate").onchange=async e=>{if(!need())return;await write(`ratings/${id}/${u().uid}`,+e.target.value);toast(msg,"ok","OK")};
 document.getElementById("rep").onclick=async()=>{if(!need())return;const reason=prompt("Reason?");if(!reason)return;
  await create("reports",{resourceId:id,reporterId:u().uid,reason:reason.slice(0,500),status:"pending"});toast(msg,"ok","Report sent")}}

})();
