(async()=>{
const f=document.getElementById("authForm"),m=document.getElementById("msg"),mode=f.dataset.mode;
const friendly=e=>({"auth/invalid-credential":"Invalid email or password.","auth/email-already-in-use":"Email already registered.",
 "auth/weak-password":"Password must be at least 6 characters.","auth/invalid-email":"Invalid email."}[e.code]||t("err"));
f.onsubmit=async ev=>{ev.preventDefault();const b=f.querySelector("button[type=submit]");b.disabled=true;m.hidden=true;
 const email=f.email.value.trim(),pass=f.password.value;
 try{
  if(mode==="register"){const n=f.name.value.trim();if(n.length<2)throw{code:"x"};
   const {user}=await createUserWithEmailAndPassword(auth,email,pass);await updateProfile(user,{displayName:n});
   // New accounts are always "student"; rules only let an admin change it (set "admin" from Firebase Console).
   await write("users/"+user.uid,{displayName:n,email,role:"student",lang:localStorage.getItem("lang")||"ar",createdAt:serverTimestamp()});
  }else await signInWithEmailAndPassword(auth,email,pass);
  location.href="index.html";
 }catch(e){toast(m,"err",friendly(e));b.disabled=false}};
const r=document.getElementById("reset");
if(r)r.onclick=async()=>{try{await sendPasswordResetEmail(auth,f.email.value.trim());toast(m,"ok",t("resetSent"))}catch(e){toast(m,"err",friendly(e))}};

})();
