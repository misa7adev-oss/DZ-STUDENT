(async()=>{
const b=document.body.dataset,grid=document.getElementById("grid"),q=document.getElementById("q"),msg=document.getElementById("msg"),sels=document.getElementById("filters"),more=document.getElementById("more");
const P=new URLSearchParams(location.search);let all=[],n=24;
grid.innerHTML='<div class="skel"></div>'.repeat(6);
try{all=await listPublished(b.path,300)}catch(e){toast(msg,"err",t("err"))}
q.value=P.get("q")||"";
for(const f of (b.filters||"").split(",").filter(Boolean)){const v=[...new Set(all.map(x=>x[f]).filter(Boolean))].sort();
 if(!v.length)continue;const s=document.createElement("select");s.dataset.f=f;s.setAttribute("aria-label",f);
 s.innerHTML=`<option value="">${f}</option>`+v.map(x=>`<option>${esc(x)}</option>`).join("");s.onchange=()=>{n=24;render()};sels.append(s)}
function render(){const s=q.value.toLowerCase(),sf=[...sels.querySelectorAll("select")].filter(x=>x.value);
 const l=all.filter(x=>[...P].every(([k,v])=>k==="q"||String(x[k])===v)&&sf.every(e=>String(x[e.dataset.f])===e.value)&&(!s||JSON.stringify([x.name,x.title,x.description]).toLowerCase().includes(s)));
 grid.innerHTML=l.length?l.slice(0,n).map(x=>`<a class="card" href="${b.next}${x.id}"><h3>${esc(tr(x.name||x.title))}</h3>
 <span class="muted">${esc([x.type,x.academicYear,x.semester,x.language].filter(Boolean).join(" | "))}</span><p>${esc(tr(x.description)||x.description||"")}</p></a>`).join(""):`<div class="empty">${all.length?t("empty"):t("noData")}</div>`;
 more.hidden=l.length<=n}
more.onclick=()=>{n+=24;render()};q.oninput=()=>{n=24;render()};render();

})();
