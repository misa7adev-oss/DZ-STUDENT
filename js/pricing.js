(async()=>{
auth.onAuthStateChanged(async u=>{const el=document.getElementById("plan");if(!u){el.textContent="Log in to see your plan.";return}
 const me=await read("users/"+u.uid).catch(()=>null);el.textContent="Your plan: "+(me?.plan==="premium"?"Premium ★":"Free")});

})();
