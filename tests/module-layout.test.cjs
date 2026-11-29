const t=require("node:test"),a=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8");
t("static landing identifies health as MVP and links secondary module",()=>{
 const html=read("index.html");a.match(html,/voyant de santé.*seul MVP/);a.ok(html.includes('http://127.0.0.1:8767/'));a.ok(html.includes('href="modules/stream-desk/"'));
});
t("secondary module references all four existing scripts and recovery controls",()=>{
 const dir="modules/stream-desk/",html=read(dir+"index.html"),app=read(dir+"src/app.js");
 for(const name of ["core","archive","analytics","app"]){a.ok(html.includes('src="src/'+name+'.js"'));a.ok(fs.existsSync(path.join(root,dir,"src",name+".js")));}
 for(const id of ["archive-recovery","archive-recovery-controls","archive-recovery-export","archive-recovery-reset","session-recovery","session-recovery-export"])a.ok(html.includes('id="'+id+'"'),id);
 a.ok(app.includes('if(archiveBlocked)throw new Error'));a.ok(app.includes('sessionRecovery=saved'));
});
