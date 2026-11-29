(function(){
"use strict";
const $=id=>document.getElementById(id),KEY="stream-desk-v1";
let ctrl=null,channel="",sessionRecovery=null;
const ARCHIVE_KEY="stream-desk-archive-v1";
let archive;
let archiveSelection=null;
let archiveRecovery=null,archiveBlocked=false;
try{
 const raw=localStorage.getItem(ARCHIVE_KEY);
 try{archive=StreamArchive.create(raw===null?undefined:raw);}
 catch(e){archiveRecovery=raw;archiveBlocked=true;archive=StreamArchive.create();}
}catch(e){archiveBlocked=true;archive=StreamArchive.create();}
function archiveSave(){if(archiveBlocked)throw new Error("Archive protégée : récupère les données originales avant de poursuivre.");try{localStorage.setItem(ARCHIVE_KEY,archive.exportJson());}catch(e){status("Impossible d’enregistrer l’archive localement. Exporte-la.");}}
function drawTimeBars(id,report){
 const container=$(id);container.replaceChildren();
 const largest=Math.max(1,...report.buckets.map(b=>b.total));
 for(const bucket of report.buckets){
  const bar=document.createElement("div");
  bar.className="timelinebar";bar.tabIndex=0;
  bar.style.height=(bucket.total===0?4:Math.max(8,100*bucket.total/largest))+"%";
  const label=StreamDesk.duration(bucket.fromMs)+" - "+StreamDesk.duration(bucket.toMs)+
    " : "+bucket.total+" événement(s) noté(s)";
  bar.title=label;bar.setAttribute("role","img");bar.setAttribute("aria-label",label);
  container.appendChild(bar);
 }
}
function renderArchivedDetails(){
 const panel=$("archive-detail");
 const raw=archiveSelection&&JSON.parse(archive.exportJson()).sessions.find(
   s=>s.channel+":"+s.created===archiveSelection);
 if(!raw){panel.hidden=true;archiveSelection=null;return}
 panel.hidden=false;
 const report=StreamAnalytics.analyze(raw,raw.segments.at(-1)?.end??raw.created);
 $("archive-detail-summary").textContent=
   raw.channel+" · "+StreamDesk.duration(report.activeMs)+" diffusé · "+
   report.eventsRecorded+" événement(s) noté(s) · "+report.eventsPerHour+
   " événement(s)/h. "+(report.skipped?"Hors direct ignorés : "+report.skipped+".":"");
 drawTimeBars("archive-bars",report);
}
function archiveRender(){
 const s=archive.summary();
 $("archive-summary").textContent=s.sessions+" sessions · "+StreamDesk.duration(s.duration)+
   " · "+s.counts.follow+" follows notés · "+s.counts.subscription+" abonnements notés";
 $("archive-current").disabled=archiveBlocked||!ctrl||ctrl.snapshot().status!=="ended";
 $("archive-export").disabled=archiveBlocked;
 $("archive-import").disabled=archiveBlocked;
 $("archive-recovery").hidden=!archiveBlocked;
 $("archive-recovery-controls").hidden=archiveRecovery===null;
 if(archiveBlocked&&archiveRecovery===null)$("archive-recovery").textContent="Stockage local inaccessible : modifications de l’archive bloquées.";
 const list=$("archive-list");list.replaceChildren();
 for(const row of archive.list()){
  const li=document.createElement("li"),label=document.createElement("span");
  label.textContent=new Date(row.created).toLocaleDateString("fr-FR")+" · "+row.channel+
    " · "+StreamDesk.duration(row.duration)+" · "+row.counts.follow+" follows";
  const inspect=document.createElement("button");
  inspect.textContent=archiveSelection===row.id?"Analyse affichée":"Analyser";
  inspect.addEventListener("click",()=>{archiveSelection=row.id;archiveRender()});
  const remove=document.createElement("button");
  remove.textContent="Supprimer";
  remove.addEventListener("click",()=>{
   if(window.confirm("Supprimer définitivement cette session de l’archive locale ?")){
    archive.remove(row.id);if(archiveSelection===row.id)archiveSelection=null;
    archiveSave();archiveRender();
   }
  });
  li.append(label," ",inspect," ",remove);list.appendChild(li);
 }
 renderArchivedDetails();
}

function status(m){$("message").textContent=m;}
function save(){if(sessionRecovery!==null)throw new Error("Sauvegarde locale protégée : télécharge-la puis crée une nouvelle session.");try{localStorage.setItem(KEY,ctrl.exportJson());}catch(e){status("Stockage inaccessible. Exporter la session pour conserver ses données.");}}
function download(contents,name,type){const url=URL.createObjectURL(new Blob([contents],{type}));const a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function embeds(){const host=location.hostname;if(!host||!/^https?:$/.test(location.protocol)){status("Twitch nécessite localhost ou HTTPS, pas file://.");return;}
 $("video").src="https://player.twitch.tv/?channel="+encodeURIComponent(channel)+"&parent="+encodeURIComponent(host)+"&muted=true";
 $("chat").src="https://www.twitch.tv/embed/"+encodeURIComponent(channel)+"/chat?parent="+encodeURIComponent(host);
}
function render(){archiveRender();if(!ctrl){$("controls").hidden=true;return;}const s=ctrl.snapshot();
 $("controls").hidden=false;$("timer").textContent=StreamDesk.duration(s.elapsedMs);$("state").textContent=s.status;
 for(const t of StreamDesk.TYPES)$("count-"+t).textContent=s.counts[t];
 $("start").disabled=!["idle","paused"].includes(s.status);$("pause").disabled=s.status!=="live";$("finish").disabled=!["live","paused"].includes(s.status);
 document.querySelectorAll("[data-event]").forEach(b=>b.disabled=s.status!=="live");
 const list=$("events");list.replaceChildren();
 for(const e of s.events.slice(-60).reverse()){const li=document.createElement("li");li.textContent=new Date(e.at).toLocaleTimeString("fr-FR")+" · "+e.type+" · "+e.note;list.appendChild(li);}
 const report=StreamAnalytics.analyze(ctrl.exportJson());
 $("timeline-summary").textContent=StreamDesk.duration(report.activeMs)+" réellement diffusé · "+
   report.eventsRecorded+" événement(s) noté(s) · "+report.eventsPerHour+
   " événement(s)/h. Les pauses sont exclues.";
 drawTimeBars("timeline-bars",report);
}
function act(fn){try{fn();save();render();status("Action enregistrée.");}catch(e){status(e.message);}}
function load(){try{if(sessionRecovery!==null)throw new Error("Récupère d’abord la sauvegarde locale invalide.");const name=$("channel").value;const state=ctrl?.snapshot();if(state&&["live","paused"].includes(state.status)&&state.channel!==name.trim().toLowerCase())throw new Error("Termine la session avant de changer de chaîne.");
 if(!state||state.channel!==name.trim().toLowerCase()||state.status==="ended")ctrl=StreamDesk.controller(StreamDesk.newSession(name));
 channel=ctrl.snapshot().channel;$("channel").value=channel;embeds();save();render();status("Chaîne chargée.");}catch(e){status(e.message);}}
$("load").onclick=load;$("channel").addEventListener("keydown",e=>{if(e.key==="Enter")load();});
$("start").onclick=()=>act(()=>ctrl.start());$("pause").onclick=()=>act(()=>ctrl.pause());$("finish").onclick=()=>act(()=>ctrl.finish());
document.querySelectorAll("[data-event]").forEach(b=>b.onclick=()=>act(()=>{ctrl.record(b.dataset.event,$("note").value);$("note").value="";}));
$("json").onclick=()=>ctrl&&download(ctrl.exportJson(),"stream-"+channel+".json","application/json");
$("csv").onclick=()=>ctrl&&download(StreamDesk.csv(ctrl.exportJson()),"stream-"+channel+".csv","text/csv");
$("import").onchange=async e=>{const file=e.target.files?.[0];e.target.value="";if(!file)return;try{if(sessionRecovery!==null)throw new Error("Récupère d’abord la sauvegarde locale invalide.");if(file.size>1000000)throw new Error("Fichier trop volumineux");
 const imported=StreamDesk.controller(await file.text());if(imported.snapshot().status==="live")throw new Error("Une session active ne peut pas être réimportée");
 ctrl=imported;channel=ctrl.snapshot().channel;$("channel").value=channel;embeds();save();render();status("Sauvegarde importée.");}catch(err){status("Import refusé : "+err.message);}};
$("archive-recovery-export").onclick=()=>{if(archiveRecovery!==null)download(archiveRecovery,"stream-desk-archive-original.json","application/json");};
$("archive-recovery-reset").onclick=()=>{
 if(archiveRecovery===null||!window.confirm("As-tu sauvegardé l’archive originale ? Confirmer sa réinitialisation ?"))return;
 try{localStorage.removeItem(ARCHIVE_KEY);archiveRecovery=null;archiveBlocked=false;archive=StreamArchive.create();archiveRender();status("Archive réinitialisée.");}
 catch(e){status("Réinitialisation impossible : les données originales restent protégées.");}
};
$("archive-current").onclick=()=>{if(!ctrl||archiveBlocked)return;try{const changed=archive.add(ctrl.exportJson());archiveSave();archiveRender();status(changed?"Session archivée.":"Cette session existe déjà dans l’archive.");}catch(e){status(e.message);}};
$("archive-export").onclick=()=>download(archive.exportJson(),"stream-desk-historique.json","application/json");
$("archive-import").onchange=async e=>{const file=e.target.files?.[0];e.target.value="";if(!file||archiveBlocked)return;try{if(file.size>5000000)throw new Error("Fichier trop volumineux");const merged=StreamArchive.create(archive.exportJson());merged.merge(await file.text());archive=merged;archiveSave();archiveRender();status("Historique fusionné sans doublons.");}catch(err){status("Historique non importé : "+err.message);}};
$("session-recovery-export").onclick=()=>{if(sessionRecovery!==null)download(sessionRecovery,"stream-desk-session-original.json","application/json");};
$("new").onclick=()=>{if(sessionRecovery!==null){if(!window.confirm("As-tu téléchargé la sauvegarde originale ? Confirmer sa réinitialisation ?"))return;try{localStorage.removeItem(KEY);sessionRecovery=null;$("session-recovery").hidden=true;}catch(e){status("Réinitialisation impossible.");return;}}if(ctrl&&["live","paused"].includes(ctrl.snapshot().status)){status("Termine d'abord la session en cours.");return;}ctrl=null;channel="";$("controls").hidden=true;try{localStorage.removeItem(KEY);}catch(e){}status("Entre une chaîne pour créer une session.");};
try{const saved=localStorage.getItem(KEY);if(saved!==null){try{ctrl=StreamDesk.controller(saved);}catch(e){sessionRecovery=saved;$("session-recovery").hidden=false;throw e;}channel=ctrl.snapshot().channel;$("channel").value=channel;embeds();render();if(ctrl.snapshot().status==="live")status("La session était encore active : pense à la terminer.");}}catch(e){status("Sauvegarde locale illisible : aucune donnée originale écrasée.");}
archiveRender();
setInterval(()=>{if(ctrl&&ctrl.snapshot().status==="live")render();},1000);
})();