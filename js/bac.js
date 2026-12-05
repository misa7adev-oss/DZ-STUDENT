(async()=>{
const root=document.getElementById("root"),msg=document.getElementById("msg"),L=getLang();
const nm=o=>o[L]||o.fr||o.en||o.ar;
const P=new URLSearchParams(location.search);
let branch=BAC.branches.some(b=>b.id===P.get("branch"))?P.get("branch"):"sciences",subj=BAC.subjects.some(s=>s.id===P.get("s"))?P.get("s"):"",filter="";
let admin=false,done={};try{done=JSON.parse(localStorage.getItem("bacDone")||"{}")}catch(e){}
const vids={};                                   // cache: chapterId -> {key:video}
const cid=(s,i)=>`${s.id}-${i+1}`;
const chaptersOf=(s,b)=>s.chapters.map((c,i)=>({...c,i,id:cid(s,i)})).filter(c=>!c.br||c.br.includes(b));
const subjectsOf=b=>BAC.subjects.filter(s=>s.branches.includes(b));
const prog=(s,b)=>{const l=chaptersOf(s,b),d=l.filter(c=>done[c.id]).length;return{n:l.length,d,p:l.length?Math.round(d/l.length*100):0}};
const ytSearch=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
const ytId=v=>{v=(v||"").trim();if(/^[\w-]{11}$/.test(v))return v;
 try{const u=new URL(v);if(u.hostname.endsWith("youtu.be"))v=u.pathname.slice(1);else if(u.searchParams.get("v"))v=u.searchParams.get("v");
  else{const m=u.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{11})/);v=m?m[1]:""}}catch(e){v=""}
 return/^[\w-]{11}$/.test(v)?v:""};
const url=()=>history.replaceState(null,"",`?branch=${branch}${subj?"&s="+subj:""}`);
const saveDone=()=>{try{localStorage.setItem("bacDone",JSON.stringify(done))}catch(e){}};
const B=()=>BAC.branches.find(b=>b.id===branch);

function shell(inner){
 root.innerHTML=`<div class="pagehead"><div class="ico">🎓</div><div><h2 style="margin:0">${t("bacH")}</h2><span class="muted">${t("bacP")}</span></div></div>
 <div class="note">${t("bacNote")}</div>
 <div class="chips" id="chips">${BAC.branches.map(b=>`<button class="chip${b.id===branch?" on":""}" data-branch="${b.id}">${b.icon} ${esc(nm(b))}</button>`).join("")}</div>${inner}`}

function viewSubjects(){
 shell(`<h3>${t("subjectsL")} — ${esc(nm(B()))}</h3><div class="grid">${subjectsOf(branch).map(s=>{const p=prog(s,branch);
  return`<button class="card subj hov" data-s="${s.id}"><div class="top"><div class="ico">${s.icon}</div><div><h3>${esc(nm(s))}</h3><span class="muted">${p.n} ${t("chaptersL")}</span></div></div>
  <div class="bar"><i style="width:${p.p}%"></i></div><span class="muted">${t("progress")}: ${p.d}/${p.n}</span></button>`}).join("")}</div>`)}

function chapterHTML(s,c){
 const q=`${nm(s)} ${c.t} ${nm(B())}`;
 return`<div class="chap" data-id="${c.id}"><button class="tick${done[c.id]?" on":""}" data-tick="${c.id}" aria-label="${t("doneL")}" title="${t("doneL")}">✓</button>
 <details data-c="${c.id}"><summary><span>${esc(c.t)}</span>${c.br?`<span class="pill">${c.br.map(x=>esc(nm(BAC.branches.find(b=>b.id===x)))).join(" / ")}</span>`:""}</summary>
 <div class="cbody"><p class="muted" style="margin:0">${esc(c.d||"")}</p>
 <div class="row" style="margin:0"><a class="btn yt sm" target="_blank" rel="noopener" href="${ytSearch(q+" "+t("qExplain"))}">▶ ${t("watch")}</a>
 <a class="btn ghost sm" target="_blank" rel="noopener" href="${ytSearch(q+" "+t("qExams"))}">📝 ${t("exams")}</a></div>
 <h4 style="margin:6px 0 0">${t("videosL")}</h4><div class="vgrid" data-v="${c.id}"><span class="muted">…</span></div>
 <div data-admin="${c.id}"></div></div></details></div>`}

function viewSubject(){
 const s=BAC.subjects.find(x=>x.id===subj),p=prog(s,branch);
 shell(`<div class="row"><button class="btn ghost sm" data-back>← ${t("backL")}</button></div>
 <div class="pagehead"><div class="ico">${s.icon}</div><div><h2 style="margin:0">${esc(nm(s))}</h2><span class="muted">${esc(nm(B()))}</span></div></div>
 <div class="bar" style="margin:10px 0 4px"><i id="pbar" style="width:${p.p}%"></i></div><p class="muted" id="ptxt">${t("progress")}: ${p.d}/${p.n}</p>
 <input id="flt" placeholder="${t("searchLesson")}" aria-label="${t("searchLesson")}" value="${esc(filter)}" style="margin-bottom:16px">
 <div id="chs"></div>`);
 drawChapters(s)}

function drawChapters(s){
 const f=filter.trim().toLowerCase(),l=chaptersOf(s,branch).filter(c=>!f||(c.t+" "+(c.d||"")).toLowerCase().includes(f));
 document.getElementById("chs").innerHTML=l.length?l.map(c=>chapterHTML(s,c)).join(""):`<div class="empty">${t("empty")}</div>`}

function drawAdmin(id,s){const box=document.querySelector(`[data-admin="${id}"]`);if(!box)return;
 box.innerHTML=admin?`<div class="vform"><input data-vu placeholder="${t("ytLink")}" dir="ltr"><input data-vt placeholder="${t("vTitle")}"><button class="btn sm" data-addv="${id}">${t("addVideo")}</button></div>`:""}

async function loadVideos(id){
 const s=BAC.subjects.find(x=>x.id===subj),box=document.querySelector(`[data-v="${id}"]`);if(!box)return;
 if(!vids[id]){try{vids[id]=(await read(`bacVideos/${s.id}/${id}`))||{}}catch(e){vids[id]={}}}
 const l=Object.entries(vids[id]).sort((a,b)=>(a[1].createdAt||0)-(b[1].createdAt||0));
 box.innerHTML=l.length?l.map(([k,v])=>`<div class="vcard"><button class="vthumb" data-play="${esc(v.id)}" style="background-image:url(https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg)" aria-label="play"><span>▶</span></button>
  <b>${esc(v.title||"")}</b>${admin?`<button class="btn ghost sm" data-delv="${id}|${k}">${t("del")}</button>`:""}</div>`).join(""):`<span class="muted">${t("noVideos")}</span>`;
 drawAdmin(id,s)}

root.addEventListener("toggle",e=>{const d=e.target;if(d.tagName==="DETAILS"&&d.open)loadVideos(d.dataset.c)},true);
root.addEventListener("input",e=>{if(e.target.id==="flt"){filter=e.target.value;drawChapters(BAC.subjects.find(x=>x.id===subj))}});
root.addEventListener("click",async e=>{
 const g=k=>e.target.closest(`[${k}]`);let el;
 if(el=g("data-branch")){branch=el.dataset.branch;subj="";filter="";url();viewSubjects();return}
 if(el=g("data-s")){subj=el.dataset.s;filter="";url();viewSubject();scrollTo({top:0});return}
 if(g("data-back")){subj="";url();viewSubjects();return}
 if(el=g("data-tick")){const id=el.dataset.tick;done[id]=!done[id];if(!done[id])delete done[id];saveDone();el.classList.toggle("on",!!done[id]);
  const p=prog(BAC.subjects.find(x=>x.id===subj),branch);document.getElementById("pbar").style.width=p.p+"%";document.getElementById("ptxt").textContent=`${t("progress")}: ${p.d}/${p.n}`;return}
 if(el=g("data-play")){const id=el.dataset.play;el.outerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="YouTube" allow="accelerometer;autoplay;encrypted-media;picture-in-picture;fullscreen" allowfullscreen loading="lazy"></iframe>`;return}
 if(el=g("data-addv")&&e.target.closest("[data-addv]")){const id=el.dataset.addv,w=el.parentElement,vid=ytId(w.querySelector("[data-vu]").value);
  if(!vid)return toast(msg,"err",t("badLink"));
  try{await create(`bacVideos/${subj}/${id}`,{id:vid,title:w.querySelector("[data-vt]").value.trim().slice(0,150)});delete vids[id];await loadVideos(id);toast(msg,"ok",t("added"))}catch(x){toast(msg,"err",t("err"))}return}
 if(el=g("data-delv")){const[id,k]=el.dataset.delv.split("|");if(!confirm(t("del")+"?"))return;
  try{await del(`bacVideos/${subj}/${id}/${k}`);delete vids[id];await loadVideos(id)}catch(x){toast(msg,"err",t("err"))}}
});
(subj?viewSubject:viewSubjects)();
auth.onAuthStateChanged(async u=>{admin=false;
 if(u){try{admin=(await read("users/"+u.uid+"/role"))==="admin"}catch(e){}}
 document.querySelectorAll("details[open]").forEach(d=>loadVideos(d.dataset.c))});
})();
