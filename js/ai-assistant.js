(async()=>{
// Set AI_ENDPOINT to YOUR server/Cloud Function URL. Provider keys live ONLY on that server.
const AI_ENDPOINT="";
const chat=document.getElementById("chat"),f=document.getElementById("cf"),note=document.getElementById("note");
let hist=JSON.parse(localStorage.getItem("aiHist")||"[]");
const draw=()=>{chat.innerHTML=hist.map((h,i)=>`<div class="bubble ${h.r}">${esc(h.c)}${h.r==="ai"?`<br><button class="btn ghost" data-c="${i}">Copy</button>`:""}</div>`).join("");chat.scrollTop=1e9;localStorage.setItem("aiHist",JSON.stringify(hist))};
if(!AI_ENDPOINT)note.hidden=false;
f.onsubmit=async e=>{e.preventDefault();const text=f.msg.value.trim();if(!text)return;
 if(!AI_ENDPOINT)return;hist.push({r:"me",c:text});f.msg.value="";hist.push({r:"ai",c:"…"});draw();
 try{const fd=new FormData();fd.append("messages",JSON.stringify(hist.slice(0,-1).map(h=>({role:h.r==="me"?"user":"assistant",content:h.c}))));
  if(f.file.files[0])fd.append("file",f.file.files[0]);
  const tk=auth.currentUser?await auth.currentUser.getIdToken():"";
  const r=await fetch(AI_ENDPOINT,{method:"POST",headers:{Authorization:"Bearer "+tk},body:fd});
  if(!r.ok)throw new Error(r.status===429?"Usage limit reached.":"Server error");hist[hist.length-1].c=(await r.json()).reply}
 catch(x){hist[hist.length-1].c="Error: "+x.message}draw()};
document.getElementById("new").onclick=document.getElementById("clr").onclick=()=>{hist=[];draw()};
chat.onclick=e=>{const i=e.target.dataset.c;if(i)navigator.clipboard.writeText(hist[i].c)};draw();

})();
