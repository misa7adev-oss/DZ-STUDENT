(async()=>{
const root=document.getElementById("root"),msg=document.getElementById("msg"),N=EDU.lname;
const P=new URLSearchParams(location.search);
let st={stage:"",year:0,branch:"",subj:"",term:0,kind:""};
const saved=(()=>{try{return JSON.parse(localStorage.getItem("libSel")||"null")}catch(e){return null}})();
const fromURL=P.get("stage")?{stage:P.get("stage"),year:+P.get("year")||0,branch:P.get("branch")||"",subj:P.get("subj")||"",term:+P.get("term")||0,kind:P.get("kind")||""}:null;
Object.assign(st,fromURL||saved||{});
// validate restored state
const stg=()=>EDU.stages.find(s=>s.id===st.stage);
if(!stg())st={stage:"",year:0,branch:"",subj:"",term:0,kind:""};
if(stg()&&!stg().years.some(y=>y.n===st.year))st.year=0,st.branch="",st.subj="",st.term=0,st.kind="";
const needBranch=()=>st.stage==="s"&&st.year>0;
if(needBranch()&&!EDU.branchesFor(st.year).some(b=>b.id===st.branch))st.branch="",st.subj="",st.term=0,st.kind="";
const ready=()=>st.stage&&st.year&&(!needBranch()||st.branch);
const lk=()=>EDU.levelKey(st.stage,st.year,st.branch);
const cache={};let admin=false;
const sync=()=>{const q=new URLSearchParams();for(const[k,v]of Object.entries(st))if(v)q.set(k,v);
 history.replaceState(null,"","?"+q);try{localStorage.setItem("libSel",JSON.stringify(st))}catch(e){}};
const safe=u=>/^https?:\/\//i.test(u||"")?u:"";

async function loadDocs(){const key=lk()+"/"+st.subj;
 if(!cache[key]){try{const d=await read(`docs/${lk()}/${st.subj}`);cache[key]=d?Object.entries(d).map(([id,v])=>({id,...v})):[]}catch(e){cache[key]=[];toast(msg,"err",t("err"))}}
 return cache[key]}
const visible=l=>l.filter(d=>d.published!==false||admin);

function crumbs(){
 const parts=[];const s=stg();
 if(s)parts.push(`<button class="chip on" data-reset="0">${s.icon} ${esc(N(s))} ✕</button>`);
 if(s&&st.year)parts.push(`<button class="chip on" data-reset="1">${esc(N(s.years.find(y=>y.n===st.year)))} ✕</button>`);
 if(needBranch()&&st.branch)parts.push(`<button class="chip on" data-reset="2">${esc(N(EDU.branchesFor(st.year).find(b=>b.id===st.branch)))} ✕</button>`);
 return parts.length?`<div class="chips">${parts.join("")}</div>`:""}

function stepHTML(){
 if(!st.stage)return`<h3>${t("chooseStage")}</h3><div class="grid">${EDU.stages.map(s=>`<button class="card cat hov" data-stage="${s.id}"><div class="ico">${s.icon}</div><div><h3>${esc(N(s))}</h3><span class="muted">${s.years.length} ${t("years")}</span></div></button>`).join("")}</div>`;
 if(!st.year)return`<h3>${t("chooseYear")}</h3><div class="chips">${stg().years.map(y=>`<button class="chip" data-year="${y.n}">${esc(N(y))}</button>`).join("")}</div>`;
 if(needBranch()&&!st.branch)return`<h3>${t("chooseBranch")}</h3><div class="grid">${EDU.branchesFor(st.year).map(b=>`<button class="card cat hov" data-branch="${b.id}"><div class="ico">${b.icon}</div><div><h3>${esc(N(b))}</h3></div></button>`).join("")}</div>`;
 return`<h3>${t("subjectsL")}</h3><div class="pl" id="pl">${EDU.subjectsFor(st.stage,st.year,st.branch).map(sj=>{const open=st.subj===sj.id;
  return`<div class="pl-sub${open?" open":""}"><button class="pl-head" data-subj="${sj.id}"><span class="ico sm">${sj.icon}</span><span>${esc(N(sj))}</span><i></i></button>${open?`<div class="pl-body" id="body-${sj.id}"><div class="skel" style="height:60px"></div></div>`:""}</div>`}).join("")}</div>
  ${st.stage==="s"&&st.year===3?`<p style="margin-top:20px"><a class="btn ghost sm" href="bac.html?branch=${esc(st.branch)}">🎓 ${t("bacLink")}</a></p>`:""}`}

function itemHTML(d,i){
 const kind=EDU.kinds.find(k=>k.id===d.kind),label=`${kind?N(kind):""} ${t("num")} ${d.number||i+1}`;
 const f=safe(d.fileUrl),sol=safe(d.solutionUrl);
 return`<div class="pl-item${d.published===false?" off":""}"><span class="pl-n">${esc(d.number||i+1)}</span><div class="pl-t"><b>${esc(d.title||label)}</b><span class="muted">${esc(label)}${d.published===false?" · "+t("hidden"):""}</span></div>
 <div class="pl-a">${f?`<a class="btn sm" href="${esc(f)}" target="_blank" rel="noopener" download>⬇ ${t("dl")}</a>`:""}${sol?`<a class="btn ghost sm" href="${esc(sol)}" target="_blank" rel="noopener">✔ ${t("sol")}</a>`:""}</div></div>`}

async function fillSubject(){
 const body=document.getElementById("body-"+st.subj);if(!body)return;
 const all=visible(await loadDocs());
 body.innerHTML=`<div class="pl-terms">${EDU.terms.map(tm=>{const n=all.filter(d=>+d.term===tm.n).length,open=st.term===tm.n;
  return`<div class="pl-term${open?" open":""}"><button class="pl-head sm" data-term="${tm.n}"><span>📅 ${esc(N(tm))}</span><span class="pill">${n}</span><i></i></button>${open?`<div class="pl-kinds">${EDU.kinds.map(k=>{
   const items=all.filter(d=>+d.term===tm.n&&d.kind===k.id).sort((a,b)=>(a.number||999)-(b.number||999)||(a.createdAt||0)-(b.createdAt||0)),ko=st.kind===k.id;
   return`<div class="pl-kind${ko?" open":""}${items.length?"":" none"}"><button class="pl-head sm" data-kind="${k.id}"><span>${k.icon} ${esc(N(k))}</span><span class="pill">${items.length}</span><i></i></button>${ko?`<div class="pl-items">${items.length?items.map(itemHTML).join(""):`<div class="muted" style="padding:10px 4px">${t("noItems")}</div>`}</div>`:""}</div>`}).join("")}</div>`:""}</div>`}).join("")}</div>`}

async function draw(){
 root.innerHTML=`<div class="pagehead"><div class="ico">📚</div><div><h2 style="margin:0">${t("libH")}</h2><span class="muted">${t("libP")}</span></div></div>${crumbs()}<div id="step">${stepHTML()}</div>`;
 sync();if(ready()&&st.subj)await fillSubject()}

root.addEventListener("click",async e=>{
 const g=k=>e.target.closest(`[${k}]`);let el;
 if(el=g("data-reset")){const l=+el.dataset.reset;if(l<=0)st={stage:"",year:0,branch:"",subj:"",term:0,kind:""};
  else if(l===1)st={...st,year:0,branch:"",subj:"",term:0,kind:""};else st={...st,branch:"",subj:"",term:0,kind:""};return draw()}
 if(el=g("data-stage")){st.stage=el.dataset.stage;return draw()}
 if(el=g("data-year")){st.year=+el.dataset.year;return draw()}
 if(el=g("data-branch")){st.branch=el.dataset.branch;return draw()}
 if(el=g("data-subj")){const id=el.dataset.subj;st.subj=st.subj===id?"":id;st.term=0;st.kind="";return draw()}
 if(el=g("data-term")){const n=+el.dataset.term;st.term=st.term===n?0:n;st.kind="";sync();return fillSubject()}
 if(el=g("data-kind")){const k=el.dataset.kind;st.kind=st.kind===k?"":k;sync();return fillSubject()}
});
await draw();
auth.onAuthStateChanged(async u=>{let a=false;if(u){try{a=(await read("users/"+u.uid+"/role"))==="admin"}catch(e){}}
 if(a!==admin){admin=a;if(ready()&&st.subj)fillSubject()}});
})();
