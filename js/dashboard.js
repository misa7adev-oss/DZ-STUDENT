(async()=>{
const m=document.getElementById("msg"),f=document.getElementById("pf");
onAuthStateChanged(auth,async u=>{if(!u){location.href="login.html";return}
 const me=(await read("users/"+u.uid).catch(()=>null))||{};
 document.getElementById("hi").textContent=`${u.displayName||u.email} ${me.plan==="premium"?"★ Premium":"(Free)"}`;
 const unis=await listPublished("universities",200).catch(()=>[]);
 f.universityId.innerHTML='<option value=""></option>'+unis.map(x=>`<option value="${x.id}">${esc(tr(x.name))}</option>`).join("");
 for(const k of ["displayName","universityId","specialtyId","academicYear","semester","lang"])if(f[k])f[k].value=me[k]??(k==="displayName"?u.displayName||"":"");
 f.onsubmit=async e=>{e.preventDefault();try{const d=f.displayName.value.trim();if(d.length<2)throw 0;
  await patch("users/"+u.uid,{displayName:d,universityId:f.universityId.value,specialtyId:f.specialtyId.value.trim(),academicYear:f.academicYear.value,semester:f.semester.value,lang:f.lang.value});
  await updateProfile(u,{displayName:d});toast(m,"ok","Saved")}catch{toast(m,"err",t("err"))}};
 f.photo.onchange=async()=>{const file=f.photo.files[0];if(!file)return;if(file.size>2e6||!file.type.startsWith("image/"))return toast(m,"err","Image under 2 MB only");
  const r=ref(storage,`avatars/${u.uid}/avatar`);await uploadBytes(r,file);const url=await getDownloadURL(r);await updateProfile(u,{photoURL:url});await patch("users/"+u.uid,{photoURL:url});toast(m,"ok","Saved")};
 const nt=await read("notifications/"+u.uid).catch(()=>null)||{},nb=document.getElementById("notes");
 const rn=()=>nb.innerHTML=Object.entries(nt).map(([k,n])=>`<div class="card"><b>${esc(n.title||"")}</b><span>${esc(n.body||"")}</span><div class="row">
 ${n.read?"":`<button class="btn ghost" data-r="${k}">Mark read</button>`}<button class="btn ghost" data-d="${k}">Delete</button></div></div>`).join("")||`<div class="empty">${t("empty")}</div>`;
 rn();nb.onclick=async e=>{const r=e.target.dataset.r,d=e.target.dataset.d;
  if(r){await patch(`notifications/${u.uid}/${r}`,{read:true});nt[r].read=true}if(d){await del(`notifications/${u.uid}/${d}`);delete nt[d]}rn()};
 const rs=Object.values(await read("quizResults/"+u.uid).catch(()=>null)||{});
 document.getElementById("results").textContent=rs.length?`${rs.length} attempts, average ${Math.round(100*rs.reduce((a,x)=>a+x.score/x.total,0)/rs.length)}%`:"—";
 const an=Object.values(await read("announcements").catch(()=>null)||{});
 document.getElementById("ann").innerHTML=an.map(a=>`<div class="card"><b>${esc(tr(a.title))}</b>${esc(tr(a.body))}</div>`).join("")||`<div class="empty">${t("empty")}</div>`})

})();
