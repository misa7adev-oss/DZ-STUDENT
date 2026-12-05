(async()=>{
const id=new URLSearchParams(location.search).get("id"),box=document.getElementById("box"),msg=document.getElementById("msg");
const quiz=await read("quizzes/"+id).catch(()=>null);
if(!quiz||quiz.published!==true){box.innerHTML=`<div class="empty">${t("empty")}</div>`;throw new Error("nf")}
const sh=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const qs=sh(Object.values(quiz.questions||{})).map(q=>{let o=q.options||[];
 if(q.type==="tf")o=[{text:{ar:"صح",fr:"Vrai",en:"True"},correct:q.answer===true},{text:{ar:"خطأ",fr:"Faux",en:"False"},correct:q.answer===false}];
 return {...q,options:q.type==="tf"?o:sh(o)}});
let left=(quiz.duration||10)*60,done=false;
box.innerHTML=`<h2>${esc(tr(quiz.title))}</h2><p class="muted">⏱ <span id="tm"></span></p><form id="qf">${qs.map((q,i)=>`<fieldset class="q" id="q${i}"><legend>${i+1}. ${esc(tr(q.text))}</legend>
${q.options.map((o,j)=>`<label><input type="${q.type==="multi"?"checkbox":"radio"}" name="q${i}" value="${j}">${esc(tr(o.text))}</label>`).join("")}<div class="muted" id="ex${i}"></div></fieldset>`).join("")}
<button class="btn" id="sb">Submit</button></form><div id="res"></div><h3>Previous attempts</h3><div id="hist" class="muted"></div>`;
const tm=document.getElementById("tm"),tick=()=>{tm.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}`};tick();
const iv=setInterval(()=>{if(--left<=0){submit()}tick()},1000);
async function submit(){if(done)return;done=true;clearInterval(iv);let s=0;
 qs.forEach((q,i)=>{const f=document.getElementById("q"+i),sel=[...f.querySelectorAll("input:checked")].map(x=>+x.value);
  const cor=q.options.map((o,j)=>o.correct?j:-1).filter(j=>j>=0);const ok=sel.length===cor.length&&sel.every(j=>cor.includes(j));
  if(ok)s++;f.classList.add(ok?"ok":"bad");f.querySelectorAll("input").forEach(x=>x.disabled=true);
  document.getElementById("ex"+i).textContent=(ok?"✓ ":"✗ ")+(tr(q.explanation)||"")});
 document.getElementById("sb").hidden=true;
 document.getElementById("res").innerHTML=`<div class="msg ok">${s} / ${qs.length} (${Math.round(100*s/qs.length)}%)</div>`;
 if(auth.currentUser)await create("quizResults/"+auth.currentUser.uid,{quizId:id,score:s,total:qs.length}).catch(()=>toast(msg,"err",t("err")));
 else toast(msg,"err",t("needLogin")+" (result not saved)")}
document.getElementById("qf").onsubmit=e=>{e.preventDefault();submit()};
auth.onAuthStateChanged(async u=>{if(!u)return;const r=await read("quizResults/"+u.uid).catch(()=>null);
 document.getElementById("hist").innerHTML=Object.values(r||{}).filter(x=>x.quizId===id).map(x=>`${x.score}/${x.total}`).join("<br>")||"—"});

})();
