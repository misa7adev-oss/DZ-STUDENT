// Advanced tools: raw JSON editor for every collection + schools CSV import (used by the admin panel)
window.advancedPanel=(root,m)=>{
const C=["universities","faculties","departments","specialties","subjects","resources","quizzes","announcements","reports","users","settings"];
 root.innerHTML=`<div class="row"><select id="col" style="width:auto">${C.map(c=>`<option>${c}</option>`).join("")}</select>
 <button class="btn" id="new">New</button><label class="btn ghost">Import JSON<input type="file" id="imp" accept=".json" hidden></label><button class="btn ghost" id="stats">Recompute public stats</button></div>
 <div id="list"></div><h3>Editor</h3><input id="rid" placeholder="id (empty = auto)"><textarea class="json" id="ed" aria-label="JSON">{}</textarea><button class="btn" id="save">Save</button>`;
 const $=i=>document.getElementById(i);let data={};
 async function load(){data=await read($("col").value).catch(e=>(toast(m,"err",e.message),null))||{};
  $("list").innerHTML=`<table><tr><th>ID</th><th>Title</th><th>Status</th><th></th></tr>${Object.entries(data).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${esc(tr(v.name||v.title)||v.reason||v.displayName||"")}</td>
  <td>${v.published===true?"published":esc(v.status||"draft")}</td><td><button data-a="e" data-k="${esc(k)}">Edit</button> <button data-a="p" data-k="${esc(k)}">${v.published===true?"Unpublish":"Publish"}</button> <button data-a="d" data-k="${esc(k)}">Delete</button></td></tr>`).join("")}</table>`}
 $("col").onchange=load;
 $("list").onclick=async e=>{const a=e.target.dataset.a,k=e.target.dataset.k;if(!a)return;const p=`${$("col").value}/${k}`;
  if(a==="e"){$("rid").value=k;$("ed").value=JSON.stringify(data[k],null,2)}
  if(a==="p"){const pub=data[k].published!==true;await patch(p,{published:pub,status:pub?"approved":"draft"});await load()}
  if(a==="d"&&confirm("Delete "+k+"?")){await del(p);await load()}};
 $("new").onclick=()=>{$("rid").value="";$("ed").value=JSON.stringify({name:{ar:"",fr:"",en:""},published:false},null,2)};
 $("save").onclick=async()=>{try{const v=JSON.parse($("ed").value),id=$("rid").value.trim(),c=$("col").value;
  if(id)await write(`${c}/${id}`,{...v,updatedAt:Date.now()});else await create(c,v);toast(m,"ok","Saved");await load()}catch(e){toast(m,"err",e.message)}};
 $("imp").onchange=async e=>{try{const v=JSON.parse(await e.target.files[0].text());await merge($("col").value,v);toast(m,"ok","Imported");await load()}catch(x){toast(m,"err",x.message)}};
 $("stats").onclick=async()=>{const n=async c=>Object.keys(await read(c)||{}).length;
  const sc=(await read("schoolCounts"))||{};await write("publicStats",{schools:Object.values(sc).flatMap(o=>Object.values(o)).reduce((a,b)=>a+b,0),universities:await n("universities"),specialties:await n("specialties"),resources:await n("resources"),users:await n("users")});toast(m,"ok","Updated")};

 // ---- Schools CSV import (type,wilaya,commune,name_ar,name_fr,address,phone,website)
 root.insertAdjacentHTML("beforeend",`<hr><h3>Schools import (CSV)</h3><p class="muted">Columns: <code dir="ltr">type,wilaya,commune,name_ar,name_fr,address,phone,website</code> — <a href="data/schools_template.csv" download>template</a>. Re-importing the same school (same name + commune) updates it, it does not duplicate it.</p>
 <div class="row"><label class="btn ghost" style="color:var(--navy)">Choose CSV<input type="file" id="schCsv" accept=".csv,text/csv,text/plain" hidden></label></div><pre id="schLog" class="muted" style="white-space:pre-wrap"></pre>`);
 const parseCSV=t=>{t=t.replace(/^\uFEFF/,"");const d=(t.split(/\r?\n/,1)[0].match(/;/g)||[]).length>(t.split(/\r?\n/,1)[0].match(/,/g)||[]).length?";":",";
  const rows=[];let r=[],f="",q=false;
  for(let i=0;i<t.length;i++){const c=t[i];
   if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
   else if(c==='"')q=true;else if(c===d){r.push(f);f=""}
   else if(c==="\n"||c==="\r"){if(c==="\r"&&t[i+1]==="\n")i++;r.push(f);f="";if(r.some(x=>x.trim()))rows.push(r);r=[]}
   else f+=c}
  r.push(f);if(r.some(x=>x.trim()))rows.push(r);return rows};
 const hid=s=>{let h=5381;for(const c of s)h=((h<<5)+h+c.charCodeAt(0))>>>0;return h.toString(36)+s.length.toString(36)};
 $("schCsv").onchange=async e=>{const log=$("schLog");const f=e.target.files[0];if(!f)return;
  try{const rows=parseCSV(await f.text());const H=rows.shift().map(x=>x.trim().toLowerCase());
   const col=k=>H.indexOf(k);if(["type","wilaya"].some(k=>col(k)<0)||(col("name_ar")<0&&col("name_fr")<0))throw new Error("Header must contain type, wilaya and name_ar and/or name_fr");
   const g=(r,k)=>col(k)<0?"":(r[col(k)]||"").trim();
   const buckets={},bad=[];let ok=0;
   rows.forEach((r,i)=>{const ty=findType(g(r,"type")),w=findWilaya(g(r,"wilaya")),ar=g(r,"name_ar"),fr=g(r,"name_fr");
    if(!ty||!w||!(ar||fr)){bad.push(`line ${i+2}: ${!ty?"unknown type":!w?"unknown wilaya":"missing name"}`);return}
    const site=g(r,"website"),rec={type:ty.id,wilaya:w.id,name:{...(ar&&{ar}),...(fr&&{fr})},updatedAt:Date.now()};
    for(const k of["commune","address","phone"])if(g(r,k))rec[k]=g(r,k);
    if(/^https?:\/\//i.test(site))rec.website=site;
    (buckets[`${ty.id}/${w.id}`]??={})[hid(normKey(fr||ar)+"|"+normKey(g(r,"commune")))]=rec;ok++});
   log.textContent=`Parsed ${ok} valid, ${bad.length} skipped. Importing…`;
   for(const[b,v]of Object.entries(buckets)){const ids=Object.keys(v);
    for(let i=0;i<ids.length;i+=500)await merge(`schools/${b}`,Object.fromEntries(ids.slice(i,i+500).map(k=>[k,v[k]])));
    await write(`schoolCounts/${b}`,Object.keys(await read(`schools/${b}`)||{}).length)}
   const sc=(await read("schoolCounts"))||{};await merge("publicStats",{schools:Object.values(sc).flatMap(o=>Object.values(o)).reduce((a,b)=>a+b,0)});
   log.textContent=`Done: ${ok} imported/updated in ${Object.keys(buckets).length} groups.`+(bad.length?`\nSkipped:\n`+bad.slice(0,50).join("\n")+(bad.length>50?`\n…and ${bad.length-50} more`:""):"");
   toast(m,"ok","Schools imported")}catch(x){log.textContent="";toast(m,"err",x.message)}e.target.value=""};
 load();
};
