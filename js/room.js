/* Live class room. Topology: star around the teacher's browser (no media server).
   - Teacher -> each student: one video track + one audio track (a per-student "mix-minus" of everybody else).
   - Student -> teacher: mic only. The teacher mixes all mics (WebAudio) and sends each student everyone except themselves.
   - Signalling (offer/answer/ICE) travels through Firebase Realtime Database: rooms/{code}/signals/{uid}. */
(async()=>{
const $=i=>document.getElementById(i),root=$("root"),msg=$("msg");
const S={
ar:{loginFirst:"سجّل الدخول للدخول إلى الغرفة.",login:"تسجيل الدخول",notFound:"الغرفة غير موجودة.",ended:"انتهت هذه الحصة.",locked:"الغرفة مغلقة حالياً ولا تقبل طلبات جديدة.",full:"الغرفة ممتلئة.",waiting:"تم إرسال طلبك، في انتظار موافقة الأستاذ…",cancel:"إلغاء الطلب",rejected:"تم رفض طلب الانضمام.",kicked:"تم إخراجك من الغرفة من طرف الأستاذ.",unsupported:"متصفحك لا يدعم المكالمات أو الصفحة ليست عبر https. استعمل Chrome أو Safari حديثاً.",startClass:"▶ ابدأ الحصة",teacherOff:"الأستاذ غير متصل حالياً…",camOff:"الكاميرا مغلقة",waitVideo:"جاري الاتصال بالأستاذ…",tapPlay:"اضغط لتشغيل الصوت والصورة",cam:"الكاميرا",mic:"الميكروفون",share:"مشاركة الشاشة",lock:"قفل الغرفة",unlock:"فتح الغرفة",endClass:"إنهاء الحصة",endConfirm:"إنهاء الحصة للجميع؟",allow:"السماح للتلاميذ بالتحدث",copy:"نسخ الرابط",copied:"تم نسخ الرابط",people:"المشاركون",chat:"الدردشة",requests:"طلبات الانضمام",noReq:"لا توجد طلبات.",accept:"قبول",reject:"رفض",mute:"كتم",unmute:"السماح",kick:"طرد",kickConfirm:"طرد هذا التلميذ؟",hand:"رفع اليد",send:"إرسال",type:"اكتب رسالة…",micBlocked:"الأستاذ لا يسمح بالتحدث الآن.",micDenied:"لا يمكن الوصول إلى الميكروفون. تحقق من الصلاحيات.",camDenied:"لا يمكن الوصول إلى الكاميرا.",teacher:"الأستاذ",leave:"مغادرة",code:"الرمز",mutedByT:"تم كتمك من طرف الأستاذ.",screenOn:"الأستاذ يشارك الشاشة",fullscreen:"ملء الشاشة",chatMute:"منع من الكتابة",chatAllow:"السماح بالكتابة",chatLock:"قفل الدردشة للجميع",chatLocked:"الأستاذ أوقف الدردشة.",chatMutedYou:"الأستاذ منعك من الكتابة.",delMsg:"حذف الرسالة",lowerHand:"إنزال اليد",speaker:"صوت الأستاذ",reconnect:"إعادة الاتصال",attendance:"تحميل قائمة الحضور",colName:"الاسم",colJoined:"وقت الدخول",colStatus:"الحالة",present:"متصل",away:"غير متصل"},
fr:{loginFirst:"Connectez-vous pour entrer dans la salle.",login:"Connexion",notFound:"Salle introuvable.",ended:"Ce cours est terminé.",locked:"La salle est verrouillée.",full:"La salle est pleine.",waiting:"Demande envoyée, en attente de l'accord de l'enseignant…",cancel:"Annuler",rejected:"Votre demande a été refusée.",kicked:"Vous avez été exclu de la salle.",unsupported:"Navigateur non compatible ou page hors https. Utilisez Chrome ou Safari récent.",startClass:"▶ Démarrer le cours",teacherOff:"L'enseignant n'est pas connecté…",camOff:"Caméra éteinte",waitVideo:"Connexion à l'enseignant…",tapPlay:"Touchez pour activer le son et l'image",cam:"Caméra",mic:"Micro",share:"Partager l'écran",lock:"Verrouiller",unlock:"Déverrouiller",endClass:"Terminer le cours",endConfirm:"Terminer le cours pour tous ?",allow:"Autoriser les élèves à parler",copy:"Copier le lien",copied:"Lien copié",people:"Participants",chat:"Discussion",requests:"Demandes",noReq:"Aucune demande.",accept:"Accepter",reject:"Refuser",mute:"Couper",unmute:"Autoriser",kick:"Exclure",kickConfirm:"Exclure cet élève ?",hand:"Lever la main",send:"Envoyer",type:"Écrire un message…",micBlocked:"L'enseignant n'autorise pas la parole.",micDenied:"Micro inaccessible. Vérifiez les permissions.",camDenied:"Caméra inaccessible.",teacher:"Enseignant",leave:"Quitter",code:"Code",mutedByT:"L'enseignant a coupé votre micro.",screenOn:"L'enseignant partage son écran",fullscreen:"Plein écran",chatMute:"Interdire d'écrire",chatAllow:"Autoriser à écrire",chatLock:"Verrouiller la discussion",chatLocked:"L'enseignant a désactivé la discussion.",chatMutedYou:"L'enseignant vous a interdit d'écrire.",delMsg:"Supprimer le message",lowerHand:"Baisser la main",speaker:"Son de l'enseignant",reconnect:"Reconnecter",attendance:"Télécharger la liste de présence",colName:"Nom",colJoined:"Heure d'entrée",colStatus:"Statut",present:"connecté",away:"hors ligne"},
en:{loginFirst:"Sign in to enter the room.",login:"Sign in",notFound:"Room not found.",ended:"This class has ended.",locked:"The room is locked.",full:"The room is full.",waiting:"Request sent, waiting for the teacher to approve…",cancel:"Cancel",rejected:"Your request was declined.",kicked:"You were removed from the room.",unsupported:"Unsupported browser, or the page is not on https. Use a recent Chrome or Safari.",startClass:"▶ Start class",teacherOff:"The teacher is offline…",camOff:"Camera off",waitVideo:"Connecting to the teacher…",tapPlay:"Tap to enable sound and video",cam:"Camera",mic:"Mic",share:"Share screen",lock:"Lock room",unlock:"Unlock room",endClass:"End class",endConfirm:"End the class for everyone?",allow:"Let students speak",copy:"Copy link",copied:"Link copied",people:"People",chat:"Chat",requests:"Join requests",noReq:"No requests.",accept:"Accept",reject:"Decline",mute:"Mute",unmute:"Allow",kick:"Remove",kickConfirm:"Remove this student?",hand:"Raise hand",send:"Send",type:"Type a message…",micBlocked:"The teacher is not allowing mics right now.",micDenied:"Cannot access the microphone. Check permissions.",camDenied:"Cannot access the camera.",teacher:"Teacher",leave:"Leave",code:"Code",mutedByT:"The teacher muted you.",screenOn:"The teacher is sharing the screen",fullscreen:"Fullscreen",chatMute:"Block from chat",chatAllow:"Allow chat",chatLock:"Lock chat for everyone",chatLocked:"The teacher turned chat off.",chatMutedYou:"The teacher blocked you from chatting.",delMsg:"Delete message",lowerHand:"Lower hand",speaker:"Teacher audio",reconnect:"Reconnect",attendance:"Download attendance list",colName:"Name",colJoined:"Joined at",colStatus:"Status",present:"online",away:"offline"}};
const s=k=>(S[getLang()]||S.ar)[k]||S.ar[k]||k;
const rid=(new URLSearchParams(location.search).get("r")||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
const RP=p=>`rooms/${rid}/${p}`,R=p=>ref(db,RP(p));
const DEFAULT_ICE=[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]}];
let ICE=DEFAULT_ICE,MAX=12,chatBlocked="",startedAt=0;
const applyChat=()=>{const i=$("chIn");if(!i)return;i.disabled=!!chatBlocked;i.placeholder=chatBlocked||s("type")};
const show=h=>{root.innerHTML=`<div class="empty">${h}</div>`};
const uid8=()=>Math.random().toString(36).slice(2,10);
const sigSend=(to,m)=>R("signals/"+to).push().set({...m,ts:Date.now()});
const capBitrate=async(sender,kbps)=>{try{const p=sender.getParameters();if(!p.encodings||!p.encodings.length)p.encodings=[{}];p.encodings[0].maxBitrate=kbps*1000;await sender.setParameters(p)}catch(e){}};
const micConstraints={echoCancellation:true,noiseSuppression:true,autoGainControl:true};

if(!rid)return show(s("notFound"));
if(!(window.RTCPeerConnection&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.isSecureContext))return show(s("unsupported"));
let booted=false;
auth.onAuthStateChanged(u=>{if(booted)return;if(!u)return show(`${s("loginFirst")}<br><br><a class="btn" href="login.html">${s("login")}</a>`);booted=true;init(u)});

async function init(u){
 const meta=await read(RP("meta")).catch(()=>null);if(!meta)return show(s("notFound"));
 const rtc=(await read("settings/rtc").catch(()=>null))||{};
 if(Array.isArray(rtc.ice)&&rtc.ice.length)ICE=rtc.ice;MAX=+rtc.maxStudents||12;
 const name=u.displayName||u.email||"—";
 return meta.teacherUid===u.uid?teacher(u,meta,name):student(u,meta,name)}

/* ---------- shared layout / roster / chat ---------- */
function layout(isT,meta){
 root.innerHTML=`<div class="room"><div class="room-main" id="rMain"><div class="room-head"><h2 id="rTitle"></h2><span class="pill">${s("code")}: <b dir="ltr">${esc(rid)}</b></span><span class="pill" id="rTime">⏱ 00:00</span><button class="btn ghost sm" id="rCopy">🔗 ${s("copy")}</button><span class="pill" id="rCount"></span></div>
 <div class="stage"><video id="vid" autoplay playsinline ${isT?"muted":""}></video><div class="stage-note" id="stNote"></div><button class="btn" id="tapPlay" hidden>${s("tapPlay")}</button><button class="fsbtn" id="fsBtn" title="${s("fullscreen")}" aria-label="${s("fullscreen")}">⛶</button></div><div class="ctrls" id="ctrls"></div></div>
 <aside class="room-side"><div class="tabs"><button class="tab on" data-p="people">👥 ${s("people")}</button><button class="tab" data-p="chat">💬 ${s("chat")}</button></div>
 <div id="pPeople">${isT?`<div id="reqBox"></div><div class="row" style="margin:4px 0"><button class="btn ghost sm" id="bCsv">📥 ${s("attendance")}</button></div>`:""}<div id="roster"></div></div>
 <div id="pChat" hidden><div id="chatBox" class="chatbox"></div><div class="row" style="flex-wrap:nowrap"><input id="chIn" placeholder="${s("type")}" maxlength="300"><button class="btn sm" id="chSend">${s("send")}</button></div></div></aside></div>`;
 $("rTitle").textContent=meta.title||"";
 $("rCopy").onclick=async()=>{const l=location.origin+location.pathname+"?r="+rid;try{await navigator.clipboard.writeText(l);toast(msg,"ok",s("copied"))}catch(e){prompt(s("copy"),l)}};
 document.querySelector(".room-side .tabs").onclick=e=>{const b=e.target.closest("[data-p]");if(!b)return;
  document.querySelectorAll(".room-side .tab").forEach(x=>x.classList.toggle("on",x===b));$("pPeople").hidden=b.dataset.p!=="people";$("pChat").hidden=b.dataset.p!=="chat"};
 $("tapPlay").onclick=()=>{$("vid").play().then(()=>$("tapPlay").hidden=true).catch(()=>{})};
 // fullscreen: the whole main column goes fullscreen so the controls stay available; iPhone falls back to the native video player
 const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
 const toggleFs=()=>{const m=$("rMain");if(fsEl()){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
  const f=m.requestFullscreen||m.webkitRequestFullscreen;if(f){const r=f.call(m);r&&r.catch&&r.catch(()=>{});return}
  const v=$("vid");if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()};
 $("fsBtn").onclick=e=>{e.stopPropagation();toggleFs()};$("vid").ondblclick=toggleFs;
 const fsSync=()=>{const b=$("fsBtn");if(b)b.textContent=fsEl()?"🗗":"⛶"};
 document.addEventListener("fullscreenchange",fsSync);document.addEventListener("webkitfullscreenchange",fsSync);
 // class timer
 const tick=()=>{const el=$("rTime");if(!el)return clearInterval(tm);if(!startedAt){el.textContent="⏱ 00:00";return}
  const sec=Math.max(0,Math.floor((Date.now()-startedAt)/1000)),h=Math.floor(sec/3600),m=String(Math.floor(sec%3600/60)).padStart(2,"0"),x=String(sec%60).padStart(2,"0");el.textContent="⏱ "+(h?h+":":"")+m+":"+x};
 const tm=setInterval(tick,1000);tick();
 if(isT)$("bCsv").onclick=()=>{const mm=window.__members||{};const rows=[[s("colName"),s("colJoined"),s("colStatus")]].concat(Object.values(mm).filter(x=>x&&x.name).map(x=>[x.name,x.joinedAt?new Date(x.joinedAt).toLocaleString():"",x.online?s("present"):s("away")]));
  const csv="\uFEFF"+rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\n"),a=document.createElement("a");
  a.href="data:text/csv;charset=utf-8,"+encodeURIComponent(csv);a.download="attendance-"+rid+".csv";document.body.append(a);a.click();a.remove()};
 const send=async()=>{const t=$("chIn").value.trim();if(!t)return;if(chatBlocked){toast(msg,"err",chatBlocked);return}$("chIn").value="";try{await R("chat").push().set({uid:auth.currentUser.uid,name:auth.currentUser.displayName||auth.currentUser.email||"",text:t.slice(0,300),ts:Date.now()})}catch(e){}};
 $("chSend").onclick=send;$("chIn").onkeydown=e=>{if(e.key==="Enter")send()};
 db.ref(RP("chat")).limitToLast(100).on("child_added",sn=>{const m=sn.val()||{},b=$("chatBox");if(!b)return;
  const d=document.createElement("div");d.className="cmsg";d.dataset.k=sn.key;const n=document.createElement("b");n.textContent=(m.name||"")+": ";d.append(n,document.createTextNode(m.text||""));
  if(isT){const x=document.createElement("button");x.className="xdel";x.dataset.delmsg=sn.key;x.title=s("delMsg");x.textContent="✕";d.append(x)}
  b.append(d);b.scrollTop=b.scrollHeight});
 db.ref(RP("chat")).on("child_removed",sn=>{const b=$("chatBox");if(!b)return;[...b.children].filter(e=>e.dataset.k===sn.key).forEach(e=>e.remove())})}
function rosterHTML(members,tName,isT){
 window.__members=members;
 const l=Object.entries(members).filter(([k,m])=>m&&m.name).sort((a,b)=>(b[1].hand?1:0)-(a[1].hand?1:0));
 $("rCount").textContent=`${l.filter(([k,m])=>m.online).length}/${l.length} 👥`;
 return`<div class="rrow"><span>👨‍🏫 <b>${esc(tName||s("teacher"))}</b></span></div>`+l.map(([k,m])=>`<div class="rrow" data-row="${esc(k)}"><span>${m.online?"🟢":"⚪"} ${esc(m.name)}</span><span class="rstate">${m.hand?"✋":""}${m.muted?"🔇":""}${m.chatMuted?"🚫":""}</span>
 ${isT?`<span class="ract">${m.hand?`<button class="btn ghost sm" data-lower="${esc(k)}" title="${s("lowerHand")}">👇</button>`:""}<button class="btn ghost sm" data-mute="${esc(k)}" title="${m.muted?s("unmute"):s("mute")}">${m.muted?"🔊":"🔇"}</button><button class="btn ghost sm" data-cmute="${esc(k)}" title="${m.chatMuted?s("chatAllow"):s("chatMute")}">${m.chatMuted?"💬":"🚫"}</button><button class="btn ghost sm" data-kick="${esc(k)}" title="${s("kick")}">🚪</button></span>`:""}</div>`).join("")}

/* ================= STUDENT ================= */
async function student(u,meta,name){
 const me=u.uid;
 if(meta.status==="ended")return show(s("ended"));
 if(await read(RP("kicked/"+me)).catch(()=>null))return show(s("kicked"));
 let mem=await read(RP("members/"+me)).catch(()=>null);
 if(!mem){
  if(meta.locked)return show(s("locked"));
  try{await write(RP("requests/"+me),{name,ts:Date.now()})}catch(e){return show(s("locked"))}
  show(`⏳ ${s("waiting")}<br><br><button class="btn ghost" id="cancelReq">${s("cancel")}</button>`);
  $("cancelReq").onclick=async()=>{await del(RP("requests/"+me)).catch(()=>{});location.href="classroom.html"};
  const r=await new Promise(res=>{let done=false;const fin=v=>{if(done)return;done=true;mr.off();qr.off();kr.off();res(v)};
   const mr=R("members/"+me),qr=R("requests/"+me),kr=R("kicked/"+me);
   mr.on("value",x=>{if(x.exists())fin("ok")});kr.on("value",x=>{if(x.exists())fin("kicked")});
   qr.on("value",x=>{if(!x.exists())setTimeout(async()=>{if(!(await read(RP("members/"+me)).catch(()=>null)))fin("rejected")},700)})});
  if(r!=="ok")return show(s(r))}
 enter();
 function enter(){
  layout(false,meta);let tName=meta.teacherName,members={},teacherUid=meta.teacherUid,m0={muted:false},allowMics=meta.allowMics!==false;
  let pc=null,rs=null,sid="",pending=[],remoteSet=false,aTr=null,micTrack=null,gone=false;
  const vid=$("vid"),note=t=>{$("stNote").textContent=t||"";$("stNote").hidden=!t};
  note(s("waitVideo"));
  let wl=null;const lockScreen=async()=>{try{wl=await navigator.wakeLock.request("screen")}catch(e){}};
  if(navigator.wakeLock){lockScreen();document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&!gone)lockScreen()})}
  const chatState=()=>{chatBlocked=m0.chatMuted?s("chatMutedYou"):(meta2.chatOff?s("chatLocked"):"");applyChat()};let meta2=meta;
  // presence
  const online=R("members/"+me+"/online"),hand=R("members/"+me+"/hand");
  online.set(true);online.onDisconnect().set(false);hand.onDisconnect().set(false);
  const leaveAll=txt=>{gone=true;try{wl&&wl.release()}catch(e){}chatBlocked="";closePc();micStop();[R("members"),R("meta"),R("signals/"+me)].forEach(r=>r.off());try{online.onDisconnect().cancel();hand.onDisconnect().cancel()}catch(e){}show(txt)};
  // controls
  const ctrl=()=>{const blocked=m0.muted||!allowMics;$("ctrls").innerHTML=`<button class="cbtn${micTrack?" on":""}${blocked?" dis":""}" id="bMic" title="${s("mic")}">${micTrack?"🎤":"🔇"}</button>
   <button class="cbtn${m0.hand?" on":""}" id="bHand" title="${s("hand")}">✋</button><button class="cbtn${vid.muted?"":" on"}" id="bSpk" title="${s("speaker")}">${vid.muted?"🔈":"🔊"}</button><button class="cbtn" id="bRe" title="${s("reconnect")}">🔄</button><a class="btn ghost sm" href="classroom.html" id="bLeave">${s("leave")}</a>`;
   $("bMic").onclick=micToggle;$("bHand").onclick=()=>hand.set(!m0.hand);$("bSpk").onclick=()=>{vid.muted=!vid.muted;ctrl()};$("bRe").onclick=async()=>{closePc();note(s("waitVideo"));await online.set(false);setTimeout(()=>online.set(true),700)};$("bLeave").onclick=()=>{online.set(false)}};
  async function micToggle(){
   if(micTrack){micStop();return}
   if(m0.muted||!allowMics)return toast(msg,"err",s("micBlocked"));
   try{const st=await navigator.mediaDevices.getUserMedia({audio:micConstraints});micTrack=st.getAudioTracks()[0];if(aTr)await aTr.sender.replaceTrack(micTrack);ctrl()}catch(e){toast(msg,"err",s("micDenied"))}}
  function micStop(){if(micTrack){micTrack.stop();micTrack=null;if(aTr)aTr.sender.replaceTrack(null).catch(()=>{});ctrl&&ctrl()}}
  function closePc(){if(pc){try{pc.close()}catch(e){}pc=null}remoteSet=false;pending=[];aTr=null}
  async function onOffer(sg){
   closePc();sid=sg.sid;const my=pc=new RTCPeerConnection({iceServers:ICE});rs=new MediaStream();pending=[];
   my.ontrack=e=>{rs.addTrack(e.track);vid.srcObject=rs;vid.play().catch(()=>{$("tapPlay").hidden=false})};
   my.onicecandidate=e=>{if(e.candidate)sigSend(teacherUid,{type:"ice",sid,from:me,data:e.candidate.toJSON()})};
   my.onconnectionstatechange=()=>{if(pc===my&&my.connectionState==="connected")note("")};
   await my.setRemoteDescription(sg.data);
   my.getTransceivers().forEach(tr=>{if(tr.receiver&&tr.receiver.track&&tr.receiver.track.kind==="audio"){tr.direction="sendrecv";aTr=tr}});
   const a=await my.createAnswer();await my.setLocalDescription(a);
   await sigSend(teacherUid,{type:"answer",sid,from:me,data:{type:a.type,sdp:a.sdp}});
   remoteSet=true;pending.splice(0).forEach(c=>my.addIceCandidate(c).catch(()=>{}));
   if(micTrack&&aTr)aTr.sender.replaceTrack(micTrack).catch(()=>{});note("")}
  R("signals/"+me).on("child_added",async sn=>{const sg=sn.val();del(RP("signals/"+me+"/"+sn.key)).catch(()=>{});if(gone||!sg||sg.from!==teacherUid)return;
   try{if(sg.type==="offer")await onOffer(sg);else if(sg.type==="ice"&&sg.sid===sid){remoteSet&&pc?pc.addIceCandidate(sg.data).catch(()=>{}):pending.push(sg.data)}}catch(e){console.warn(e)}});
  // room state
  R("meta").on("value",x=>{const m=x.val();if(!m||gone)return;if(m.status==="ended")return leaveAll(s("ended"));
   tName=m.teacherName;meta2=m;startedAt=m.startedAt||0;chatState();allowMics=m.allowMics!==false;if(!allowMics&&micTrack)micStop();ctrl();
   if(!m.teacherOnline)note(s("teacherOff"));else if(!rs||!rs.getTracks().length)note(s("waitVideo"));else if(m.screen)note(""); 
   else if(m.cam===false)note(s("camOff"));else note("")});
  R("members").on("value",x=>{members=x.val()||{};if(gone)return;
   if(!members[me]||!members[me].name){read(RP("kicked/"+me)).then(k=>{if(!gone)leaveAll(k?s("kicked"):s("rejected"))}).catch(()=>{});return}
   m0=members[me];chatState();if(m0.muted&&micTrack){micStop();toast(msg,"err",s("mutedByT"))}ctrl();
   $("roster").innerHTML=rosterHTML(members,tName,false)});
  ctrl();
 }
}

/* ================= TEACHER ================= */
async function teacher(u,meta,name){
 const me=u.uid;layout(true,meta);
 let chatOff=!!meta.chatOff,started=false,ctx=null,gainT=null,micOn=true,camTrack=null,screenTrack=null,curVideo=null,members={},reqs={},allow=meta.allowMics!==false,locked=!!meta.locked,ended=false;
 const pcs={},mix={gain:{},src:{},dest:{},el:{},an:{}};
 const upd=o=>merge(RP("meta"),o),vid=$("vid"),note=t=>{$("stNote").innerHTML=t||"";$("stNote").hidden=!t};
 if(meta.status==="ended")return show(s("ended"));
 note(`<button class="btn" id="go">${s("startClass")}</button>`);$("go").onclick=start;

 /* --- mixer: every student hears the teacher + all other students (never themselves) --- */
 function addDest(uid){const d=ctx.createMediaStreamDestination();mix.dest[uid]=d;gainT.connect(d);for(const o in mix.gain)if(o!==uid)mix.gain[o].connect(d);return d}
 function addSource(uid,stream){dropSource(uid);
  const el=new Audio();el.muted=true;el.srcObject=stream;el.play&&el.play().catch(()=>{});mix.el[uid]=el;   // Chrome needs the stream attached to a media element for WebAudio to receive data
  const src=ctx.createMediaStreamSource(stream),g=ctx.createGain();g.gain.value=mutedNow(uid)?0:1;src.connect(g);mix.src[uid]=src;mix.gain[uid]=g;try{const an=ctx.createAnalyser();an.fftSize=256;src.connect(an);mix.an[uid]=an}catch(e){}
  for(const o in mix.dest)if(o!==uid)g.connect(mix.dest[o]);g.connect(ctx.destination)}
 function dropSource(uid){try{mix.gain[uid]&&mix.gain[uid].disconnect();mix.src[uid]&&mix.src[uid].disconnect()}catch(e){}if(mix.el[uid]){mix.el[uid].srcObject=null}delete mix.gain[uid];delete mix.src[uid];delete mix.el[uid];delete mix.an[uid]}
 const mutedNow=uid=>!allow||(members[uid]&&members[uid].muted);
 const applyMutes=()=>{for(const uid in mix.gain)mix.gain[uid].gain.value=mutedNow(uid)?0:1};

 /* --- per-student connection --- */
 async function connect(uid){
  closeP(uid);const sid=uid8(),pc=new RTCPeerConnection({iceServers:ICE}),stream=new MediaStream();
  const rec=pcs[uid]={pc,sid,pending:[],remoteSet:false,vs:null};
  const vt=pc.addTransceiver("video",{direction:"sendonly",streams:[stream]});rec.vs=vt.sender;
  const at=pc.addTransceiver("audio",{direction:"sendrecv",streams:[stream]});
  if(curVideo)vt.sender.replaceTrack(curVideo).catch(()=>{});
  at.sender.replaceTrack(addDest(uid).stream.getAudioTracks()[0]).catch(()=>{});
  pc.ontrack=e=>{if(e.track.kind==="audio")addSource(uid,new MediaStream([e.track]))};
  pc.onicecandidate=e=>{if(e.candidate)sigSend(uid,{type:"ice",sid,from:me,data:e.candidate.toJSON()})};
  pc.onconnectionstatechange=()=>{if(pcs[uid]!==rec)return;const st=pc.connectionState;
   if(st==="connected")capBitrate(vt.sender,500);
   if(st==="failed"||st==="disconnected"){setTimeout(()=>{if(pcs[uid]===rec&&pc.connectionState!=="connected"&&members[uid]&&members[uid].online)connect(uid)},2500)}};
  await del(RP("signals/"+uid)).catch(()=>{});
  const o=await pc.createOffer();await pc.setLocalDescription(o);
  await sigSend(uid,{type:"offer",sid,from:me,data:{type:o.type,sdp:o.sdp}})}
 function closeP(uid){const r=pcs[uid];if(r){try{r.pc.close()}catch(e){}delete pcs[uid]}dropSource(uid);try{mix.dest[uid]&&gainT.disconnect(mix.dest[uid])}catch(e){}delete mix.dest[uid]}
 R("signals/"+me).on("child_added",async sn=>{const sg=sn.val();del(RP("signals/"+me+"/"+sn.key)).catch(()=>{});if(!sg||!pcs[sg.from]||sg.sid!==pcs[sg.from].sid)return;const r=pcs[sg.from];
  try{if(sg.type==="answer"){await r.pc.setRemoteDescription(sg.data);r.remoteSet=true;r.pending.splice(0).forEach(c=>r.pc.addIceCandidate(c).catch(()=>{}))}
   else if(sg.type==="ice"){r.remoteSet?r.pc.addIceCandidate(sg.data).catch(()=>{}):r.pending.push(sg.data)}}catch(e){console.warn(e)}});

 /* --- media --- */
 function setVideo(tr){curVideo=tr;vid.srcObject=tr?new MediaStream([tr]):null;Object.values(pcs).forEach(r=>r.vs&&r.vs.replaceTrack(tr).catch(()=>{}))}
 async function camOn(){try{const st=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:360},frameRate:{ideal:24,max:30}}});camTrack=st.getVideoTracks()[0];if(!screenTrack)setVideo(camTrack);await upd({cam:true})}catch(e){toast(msg,"err",s("camDenied"))}ctrl()}
 async function camOff(){if(camTrack){camTrack.stop();camTrack=null}if(!screenTrack)setVideo(null);await upd({cam:false});ctrl()}
 async function shareOn(){try{const st=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:15}}});screenTrack=st.getVideoTracks()[0];screenTrack.onended=shareOff;setVideo(screenTrack);await upd({screen:true})}catch(e){}ctrl()}
 async function shareOff(){if(screenTrack){screenTrack.onended=null;screenTrack.stop();screenTrack=null}setVideo(camTrack);await upd({screen:false});ctrl()}
 function ctrl(){if(!started)return;const sh=!!(navigator.mediaDevices.getDisplayMedia);
  $("ctrls").innerHTML=`<button class="cbtn${camTrack?" on":""}" id="bCam" title="${s("cam")}">${camTrack?"🎥":"📷"}</button><button class="cbtn${micOn?" on":""}" id="bMic" title="${s("mic")}">${micOn?"🎤":"🔇"}</button>
  ${sh?`<button class="cbtn${screenTrack?" on":""}" id="bShare" title="${s("share")}">🖥️</button>`:""}<button class="cbtn${allow?" on":""}" id="bAllow" title="${s("allow")}">🗣️</button>
  <button class="cbtn${chatOff?"":" on"}" id="bChat" title="${s("chatLock")}">${chatOff?"🚫":"💬"}</button><button class="cbtn${locked?" on":""}" id="bLock" title="${locked?s("unlock"):s("lock")}">${locked?"🔒":"🔓"}</button><button class="btn sm" id="bEnd" style="background:var(--red)">${s("endClass")}</button>`;
  $("bCam").onclick=()=>camTrack?camOff():camOn();$("bMic").onclick=()=>{micOn=!micOn;gainT.gain.value=micOn?1:0;upd({mic:micOn});ctrl()};
  if(sh)$("bShare").onclick=()=>screenTrack?shareOff():shareOn();
  $("bAllow").onclick=()=>{allow=!allow;applyMutes();upd({allowMics:allow});ctrl()};
  $("bLock").onclick=()=>{locked=!locked;upd({locked});ctrl()};
  $("bChat").onclick=()=>{chatOff=!chatOff;upd({chatOff});ctrl()};
  $("bEnd").onclick=endClass}
 async function endClass(){if(!confirm(s("endConfirm")))return;ended=true;await upd({status:"ended",teacherOnline:false});
  Object.keys(pcs).forEach(closeP);[camTrack,screenTrack].forEach(t=>t&&t.stop());try{ctx.close()}catch(e){}
  [R("members"),R("requests"),R("signals/"+me)].forEach(r=>r.off());show(s("ended"))}

 async function start(){
  note("");started=true;
  ctx=new(window.AudioContext||window.webkitAudioContext)();try{await ctx.resume()}catch(e){}
  gainT=ctx.createGain();
  try{const ms=await navigator.mediaDevices.getUserMedia({audio:micConstraints});ctx.createMediaStreamSource(ms).connect(gainT)}catch(e){micOn=false;toast(msg,"err",s("micDenied"))}
  await camOn();
  await del(RP("signals/"+me)).catch(()=>{});
  startedAt=meta.startedAt||Date.now();
  await upd({status:"open",startedAt,chatOff,teacherOnline:true,teacherName:name,cam:!!camTrack,mic:micOn,screen:false,allowMics:allow,locked});
  R("meta/teacherOnline").onDisconnect().set(false);
  ctrl();
  // speaking indicator (teacher side only) + hard chat moderation
  setInterval(()=>{const buf=new Uint8Array(256);for(const uid in mix.an){try{mix.an[uid].getByteTimeDomainData(buf)}catch(e){continue}let mx=0;for(let i=0;i<buf.length;i++){const v=Math.abs(buf[i]-128);if(v>mx)mx=v}
   const el=[...document.querySelectorAll("[data-row]")].find(e=>e.dataset.row===uid);if(el)el.classList.toggle("speaking",mx>8&&!mutedNow(uid))}},250);
  db.ref(RP("chat")).limitToLast(100).on("child_added",sn=>{const m=sn.val();if(m&&m.uid!==me&&(chatOff||(members[m.uid]&&members[m.uid].chatMuted)))del(RP("chat/"+sn.key)).catch(()=>{})});
  R("requests").on("value",x=>{reqs=x.val()||{};drawReqs()});
  R("members").on("value",x=>{members=x.val()||{};drawRoster();applyMutes();
   Object.entries(members).forEach(([uid,m])=>{if(!m||!m.name)return;if(m.online&&!pcs[uid])connect(uid).catch(e=>console.warn(e));if(!m.online&&pcs[uid])closeP(uid)});
   Object.keys(pcs).forEach(uid=>{if(!members[uid]||!members[uid].name)closeP(uid)})})}
 const drawRoster=()=>{const r=$("roster");if(r)r.innerHTML=rosterHTML(members,name,true)};
 const drawReqs=()=>{const l=Object.entries(reqs).filter(([k,v])=>v&&v.name);$("reqBox").innerHTML=`<h4 style="margin:6px 0">${s("requests")} (${l.length})</h4>`+(l.length?l.map(([k,v])=>`<div class="rrow"><span>🙋 ${esc(v.name)}</span><span class="ract"><button class="btn sm" data-acc="${esc(k)}">${s("accept")}</button><button class="btn ghost sm" data-rej="${esc(k)}">${s("reject")}</button></span></div>`).join(""):`<p class="muted" style="margin:0 0 8px">${s("noReq")}</p>`)};
 drawReqs();
 root.addEventListener("click",async e=>{const g=k=>e.target.closest(`[${k}]`);let el;
  try{
   if(el=g("data-acc")){const k=el.dataset.acc;if(Object.values(members).filter(m=>m&&m.name).length>=MAX)return toast(msg,"err",s("full"));
    await write(RP("members/"+k),{name:reqs[k].name,muted:false,hand:false,online:false,joinedAt:Date.now()});await del(RP("requests/"+k))}
   else if(el=g("data-lower")){await merge(RP("members/"+el.dataset.lower),{hand:false})}
   else if(el=g("data-cmute")){const k=el.dataset.cmute;await merge(RP("members/"+k),{chatMuted:!members[k].chatMuted})}
   else if(el=g("data-delmsg")){await del(RP("chat/"+el.dataset.delmsg))}
   else if(el=g("data-rej")){await del(RP("requests/"+el.dataset.rej))}
   else if(el=g("data-mute")){const k=el.dataset.mute;await merge(RP("members/"+k),{muted:!members[k].muted})}
   else if(el=g("data-kick")){if(!confirm(s("kickConfirm")))return;const k=el.dataset.kick;await write(RP("kicked/"+k),true);await del(RP("members/"+k));closeP(k)}
  }catch(x){toast(msg,"err",x.message)}});
}
})();
