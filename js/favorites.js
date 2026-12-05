(async()=>{
const box=document.getElementById("box"),L={universities:"faculties.html?universityId=",subjects:"subject.html?id=",resources:"resource.html?id=",quizzes:"quiz.html?id="};
onAuthStateChanged(auth,async u=>{if(!u){location.href="login.html";return}
 const fv=await read("favorites/"+u.uid).catch(()=>null)||{},rows=[];
 for(const [type,ids] of Object.entries(fv))for(const id of Object.keys(ids)){const it=await read(`${type}/${id}`).catch(()=>null);if(it)rows.push({type,id,it})}
 box.innerHTML=rows.map(r=>`<div class="card"><a href="${L[r.type]||"#"}${r.id}"><h3>${esc(tr(r.it.name||r.it.title))}</h3></a><span class="muted">${r.type}</span>
 <button class="btn ghost" data-t="${r.type}" data-i="${r.id}">Remove</button></div>`).join("")||`<div class="empty">${t("empty")}</div>`;
 box.onclick=async e=>{const b=e.target.closest("button");if(!b)return;await del(`favorites/${u.uid}/${b.dataset.t}/${b.dataset.i}`);b.closest(".card").remove()}});

})();
