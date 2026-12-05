(async()=>{
const f=document.getElementById("uf"),m=document.getElementById("msg"),sel=f.subjectId;
const subs=await listPublished("subjects",300).catch(()=>[]);
sel.innerHTML=subs.map(s=>`<option value="${s.id}">${esc(tr(s.name))}</option>`).join("");
f.onsubmit=async e=>{e.preventDefault();const u=auth.currentUser;if(!u)return toast(m,"err",t("needLogin"));
 const b=f.querySelector("button");b.disabled=true;
 try{const file=f.file.files[0];let url=f.url.value.trim();
  if(!file&&!url)throw new Error("Choose a file or paste a link.");
  if(file){if(file.size>20*1024*1024)throw new Error("Max 20 MB.");
   const r=ref(storage,`resources/${u.uid}/${Date.now()}_${file.name.replace(/[^\w.-]/g,"_")}`);await uploadBytes(r,file);url=await getDownloadURL(r)}
  const s=await read("subjects/"+f.subjectId.value);
  await create("resources",{title:f.title.value.trim(),description:f.description.value.trim(),fileUrl:url,type:f.type.value,fileType:file?file.type:"link",
   subjectId:f.subjectId.value,universityId:s?.universityId||"",specialtyId:s?.specialtyId||"",academicYear:s?.academicYear||"",semester:s?.semester||"",
   language:f.language.value,authorId:u.uid,published:false,status:"pending",downloads:0});
  toast(m,"ok","Uploaded. It will appear after admin approval.");f.reset()}
 catch(err){toast(m,"err",err.message||t("err"))}b.disabled=false};

})();
