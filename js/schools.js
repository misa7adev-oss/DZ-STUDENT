(async()=>{
const $=i=>document.getElementById(i),grid=$("grid"),q=$("q"),wsel=$("wsel"),tabs=$("tabs"),crumb=$("crumb"),more=$("more"),msg=$("msg");
const P=new URLSearchParams(location.search);
let type=findType(P.get("type"))?.id||"secondary",wil=WILAYAS.some(w=>w.id===P.get("wilaya"))?P.get("wilaya"):"",counts={},list=[],n=30;
try{counts=(await read("schoolCounts"))||{}}catch(e){}
const cnt=(ty,w)=>w?(counts[ty]?.[w]||0):Object.values(counts[ty]||{}).reduce((a,b)=>a+b,0);
const url=()=>history.replaceState(null,"",`?type=${type}${wil?"&wilaya="+wil:""}`);
function drawChrome(){
 tabs.innerHTML=SCHOOL_TYPES.map(x=>`<button class="tab${x.id===type?" on":""}" role="tab" aria-selected="${x.id===type}" data-ty="${x.id}">${esc(tName(x))} <span class="muted">${cnt(x.id)}</span></button>`).join("");
 wsel.innerHTML=`<option value="">${t("allW")}</option>`+WILAYAS.map(w=>`<option value="${w.id}"${w.id===wil?" selected":""}>${esc((w.num?w.num+" - ":"")+wName(w))} (${cnt(type,w.id)})</option>`).join("");
 const w=WILAYAS.find(x=>x.id===wil);
 crumb.innerHTML=w?`<button class="btn ghost" id="back" style="color:var(--navy)">← ${t("allW")}</button><strong>${esc(wName(w))}</strong>`:"";
 const b=$("back");if(b)b.onclick=()=>pick("")}
async function load(){
 list=[];n=30;
 if(wil){grid.innerHTML='<div class="skel"></div>'.repeat(6);
  try{const d=await read(`schools/${type}/${wil}`);list=d?Object.entries(d).map(([id,v])=>({id,...v})):[]}catch(e){toast(msg,"err",t("err"))}}
 render()}
function render(){
 const s=q.value.trim().toLowerCase();
 if(!wil){ // national view: wilaya cards with counts
  const l=WILAYAS.filter(w=>cnt(type,w.id)>0&&(!s||(w.ar+" "+w.fr).toLowerCase().includes(s)));
  grid.innerHTML=l.length?l.map(w=>`<button class="card wcard" data-w="${w.id}"><h3>${esc(wName(w))}</h3><span class="muted">${cnt(type,w.id)}</span></button>`).join(""):`<div class="empty">${cnt(type)?t("empty"):t("noSchools")}</div>`;
  more.hidden=true;return}
 const l=list.filter(x=>!s||JSON.stringify([x.name,x.commune,x.address]).toLowerCase().includes(s));
 grid.innerHTML=l.length?l.slice(0,n).map(x=>`<article class="card"><h3>${esc(tr(x.name))}</h3>
  <span class="muted">${esc([x.commune,x.address].filter(Boolean).join(" — "))}</span>
  ${x.phone?`<a class="muted" href="tel:${esc(String(x.phone).replace(/[^+\d]/g,""))}" dir="ltr">${esc(x.phone)}</a>`:""}
  ${x.website?`<a class="muted" href="${esc(x.website)}" rel="noopener" target="_blank">${t("visit")}</a>`:""}</article>`).join(""):`<div class="empty">${list.length?t("empty"):t("noSchools")}</div>`;
 more.hidden=l.length<=n}
function pick(w){wil=w;q.value="";url();drawChrome();load()}
tabs.onclick=e=>{const b=e.target.closest("[data-ty]");if(!b)return;type=b.dataset.ty;url();drawChrome();load()};
wsel.onchange=()=>pick(wsel.value);
grid.onclick=e=>{const c=e.target.closest("[data-w]");if(c)pick(c.dataset.w)};
more.onclick=()=>{n+=30;render()};q.oninput=()=>{n=30;render()};
drawChrome();load();
})();
