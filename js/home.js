(async()=>{
const st=document.getElementById("stats"),top=document.getElementById("popular");
// Bac branch chips (static data, no network)
document.getElementById("bacChips").innerHTML=BAC.branches.map(b=>`<a class="chip" href="bac.html?branch=${b.id}" style="background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.25)">${b.icon} ${esc(b[getLang()]||b.fr)}</a>`).join("");
const s=(await read("publicStats").catch(()=>null))||{};   // maintained by admin; counts are public-safe
const keys=[["statU","universities"],["statSch","schools"],["statS","specialties"],["statR","resources"],["statUsers","users"]];
st.innerHTML=keys.map(([k,f])=>`<div class="stat"><strong data-n="${+s[f]||0}">0</strong>${t(k)}</div>`).join("");
// animated counters
const run=el=>{const n=+el.dataset.n,t0=performance.now(),d=1100;
 const f=now=>{const p=Math.min(1,(now-t0)/d);el.textContent=Math.round(n*(1-Math.pow(1-p,3))).toLocaleString();if(p<1)requestAnimationFrame(f)};
 matchMedia("(prefers-reduced-motion:reduce)").matches?el.textContent=n.toLocaleString():requestAnimationFrame(f)};
st.querySelectorAll("[data-n]").forEach(run);
const l=await listPublished("universities",6).catch(()=>[]);
top.innerHTML=l.length?l.map(u=>`<a class="card" href="faculties.html?universityId=${u.id}"><h3>${esc(tr(u.name))}</h3><span class="muted">${esc(u.city||"")}</span></a>`).join(""):`<div class="empty">${t("noData")}</div>`;
})();
