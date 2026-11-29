const t=require("node:test"),a=require("node:assert/strict"),S=require("../modules/stream-desk/src/core.js");
t("session clock excludes pauses and survives JSON import",()=>{const c=S.controller(S.newSession("Streamer_1",1000));c.start(2000);c.record("follow","hello",3000);c.pause(5000);a.equal(c.snapshot(8000).elapsedMs,3000);c.start(10000);c.finish(12000);a.equal(c.snapshot(15000).elapsedMs,5000);a.equal(S.controller(c.exportJson()).snapshot(15000).counts.follow,1);});
t("invalid transitions do not mutate state",()=>{const c=S.controller(S.newSession("name001",1000));a.throws(()=>c.pause(2000));a.equal(c.snapshot().status,"idle");c.start(2000);a.throws(()=>c.start(3000));a.throws(()=>c.record("wrong","",3000));a.equal(c.snapshot().events.length,0);});
t("no backward time",()=>{const c=S.controller(S.newSession("streamer",1000));a.throws(()=>c.start(999));c.start(2000);a.throws(()=>c.pause(1999));c.pause(3000);a.throws(()=>c.start(2999));});
t("CSV escapes spreadsheet formulas and quotes",()=>{const c=S.controller(S.newSession("streamer",1000));c.start(2000);c.record("marker",'=SUM("A1")',3000);const csv=S.csv(c.exportJson());a.match(csv,/"'=SUM\(""A1""\)"/);});
t("invalid imported state or channel rejected",()=>{a.throws(()=>S.newSession("bad name"));const s=S.newSession("streamer",1000);s.status="live";a.throws(()=>S.controller(s));});
t("snapshot returns copies",()=>{const c=S.controller(S.newSession("streamer",1000));c.start(2000);c.record("clip","hello",3000);const s=c.snapshot();s.events[0].note="changed";a.equal(c.snapshot().events[0].note,"hello");});
t("duration formatting",()=>a.equal(S.duration(3661500),"01:01:01"));

function imported(status,segments,events=[]){return{version:1,channel:"streamer",created:0,status,segments,events};}
t("reject open interval followed by closed interval: four seconds must not become five",()=>{
 const bad=imported("live",[{start:1000,end:null},{start:2000,end:3000}]);
 a.throws(()=>S.validate(bad),/Invalid open session/);
 a.throws(()=>S.controller(JSON.stringify(bad)),/Invalid open session/);
});
t("closed intervals cannot overlap or be out of order",()=>{
 for(const segments of [
  [{start:1000,end:3000},{start:2000,end:4000}],
  [{start:3000,end:4000},{start:1000,end:2000}],
  [{start:1000,end:999}],
  [{start:1000,end:null},{start:2000,end:null}],
 ])a.throws(()=>S.validate(imported("ended",segments)),TypeError);
});
t("valid adjacent and paused intervals do not inflate duration",()=>{
 const adjacent=S.controller(imported("ended",[{start:1000,end:2000},{start:2000,end:5000}]));
 a.equal(adjacent.snapshot(6000).elapsedMs,4000);
 const live=S.controller(imported("live",[{start:1000,end:2000},{start:3000,end:null}]));
 a.equal(live.snapshot(6000).elapsedMs,4000);
});
t("impossible states and malformed entries are rejected",()=>{
 for(const state of [
  imported("idle",[{start:1000,end:2000}]),
  imported("idle",[],[{at:0,type:"follow",note:"x"}]),
  imported("paused",[]),imported("ended",[]),
  imported("live",[{start:1000,end:2000}]),
  imported("paused",[{start:1000,end:null}]),
  imported("ended",[null]),imported("ended",[{start:0,end:1}],[null]),
 ])a.throws(()=>S.validate(state),TypeError);
});
t("finish from paused state validates time and remains atomic",()=>{
 const c=S.controller(S.newSession("streamer",1000));c.start(2000);c.pause(3000);
 a.throws(()=>c.finish(2999),RangeError);a.throws(()=>c.finish(NaN),RangeError);
 a.equal(c.snapshot(4000).status,"paused");c.finish(3000);a.equal(c.snapshot(4000).elapsedMs,1000);
});
t("canonical channel identity on imported sessions",()=>{
 const s=imported("ended",[{start:0,end:1}]);s.channel=" Streamer ";
 a.equal(S.validate(s).channel,"streamer");
});
