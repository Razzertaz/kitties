"use strict";
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

function simulate(options) {
  const {seed, pace, strategy, goal, maxSteps, priceScale, timeScale} = options;
  let rng = seed >>> 0;
  const random = () => { rng = (Math.imul(rng,1664525)+1013904223)>>>0; return rng/4294967296; };
  const s = newGame(0,seed);
  for (const item of Object.values(items)) item[1] = Math.round(item[1]*priceScale);
  const interval=()=>Math.max(1,Math.round(cafeVisitMs(s)*timeScale));
  let now=0, nextVisit=interval(), litters=0, albumAt=null, awardsAt=null, earned=0, spent=0;
  const purchases={}, milestones={}, cache=new Map();
  let activeMs=0, decisions=0, albumWork=null, awardsWork=null;
  const work=()=>({activeSeconds:activeMs/1000,decisions});
  function tick(ms) {
    now+=ms;
    while(nextVisit<=now) { act(s,{type:"visit"},nextVisit,random,random); nextVisit+=interval(); }
  }
  function perform(action, ms=pace) {
    const before=s.coins;
    const result=act(s,action,now,random,random);
    if(result) {
      earned+=Math.max(0,s.coins-before); spent+=Math.max(0,before-s.coins);
      activeMs+=ms;
      if(['breed','adopt','buy','buyAlbum'].includes(action.type)) decisions++;
      tick(ms);
    }
    return result;
  }
  function buyItem(key,room) {
    if(purchase(s,key,room).reason) return false;
    if(!perform({type:"buy",key,room})) return false;
    if(["regulars","coffee1","coffee2"].includes(key)) nextVisit=now+interval();
    purchases[key==="room"?"room"+room:key]=now/1000;
    return true;
  }
  const diversity=c=>c.g.filter((g,i)=>g===variants[i][1]).length;
  function distribution(a,b) {
    const key=[a.g.join(""),b.g.join("")].sort().join("/");
    if(!cache.has(key)) {
      if(cache.size>=4096) cache.delete(cache.keys().next().value);
      cache.set(key,odds(a.g,b.g));
    }
    return cache.get(key);
  }
  const priority=strategy==="basket-first"
    ? ["brush","tray","basket","regulars","bench","regulars2","regulars3","kit"]
    : ["brush","regulars","tray","bench","basket","regulars2","regulars3","kit"];
  for(let step=0;step<maxSteps;step++) {
    if(total(s)===fields.length && albumAt===null) { albumAt=now/1000; albumWork=work(); }
    if(allAchievementsEarned(s) && awardsAt===null) { awardsAt=now/1000; awardsWork=work(); }
    if(goal==="all" && awardsAt!==null && albumAt!==null) break;
    if(goal==="album" && albumAt!==null) break;
    for(const key of [...priority,"coffee1","coffee2"]) {
      if(["regulars2","regulars3","kit"].includes(key)&&!s.owned.includes("basket")) continue;
      buyItem(key);
    }
    for(const key of Object.keys(bases)) if(!s.purchases[key]&&!purchase(s,key).reason)
      perform({type:"buy",key,sex:key==="Mist"?"female":"male"});
    const fullGoal=goal==="all"&&albumAt!==null;
    const maxRooms=fullGoal?10:3;
    if(s.roomCount<maxRooms&&s.cats.length>=capacity(s)-4) buyItem("room",s.roomCount+1);
    if(fullGoal) {
      for(const key of [...projects,"bow","scarf","rug","plant","ball"]) buyItem(key);
      if(s.owned.includes("bow")&&!s.cats.some(c=>c.wear==="bow")) perform({type:"wear",id:s.cats[0].id,key:"bow"});
      if(s.owned.includes("scarf")&&!s.cats.some(c=>c.wear==="scarf")&&s.cats.length>1) perform({type:"wear",id:s.cats[1].id,key:"scarf"});
      if(!s.cats.some(c=>c.locked)) perform({type:"lockCat",id:s.cats[0].id});
      if(s.owned.includes("rail")) for(const card of s.cards) if(s.rail.length<3&&!s.rail.includes(card.id)) perform({type:"rail",id:card.id});
      if(s.owned.includes("journal")&&s.journal.length<3) {
        const grown=adults(s,now);
        outer: for(const a of grown.filter(c=>c.sex==="male")) for(const b of grown.filter(c=>c.sex==="female"))
          if(perform({type:"journal",a:a.id,b:b.id})) break outer;
      }
      if(!s.albumPurchases&&free(s)) {
        const id=fields.find(id=>!albumOffer(s,id).reason);
        if(id!==undefined) perform({type:"buyAlbum",id,sex:"female"});
      }
    }
    const limit=fullGoal&&!earnedAward(s,29)?capacity(s):Math.min(capacity(s)-3,26);
    while(s.cats.length>limit || !free(s)) {
      if(fullGoal&&s.cats.length===150) finish(s,now);
      const counts=new Map();
      for(const c of s.cats) { const k=c.sex+c.g.join(""); counts.set(k,(counts.get(k)||0)+1); }
      const candidates=s.cats.filter(c=>!adoptionError(s,c,now)).map(c=>({
        c,score:(counts.get(c.sex+c.g.join(""))>1?-10:0)+diversity(c)*2+(c.origin==="born"?0:5)-(offers(s,c).length?2:0)
      })).sort((a,b)=>a.score-b.score);
      if(!candidates.length) break;
      const c=candidates[0].c, o=offers(s,c)[0];
      if(!perform({type:"adopt",id:c.id,guest:o?.guest??null,step:o?.step})) break;
    }
    const grown=adults(s,now), missing=fields.filter(id=>!s.album[id]);
    let best=null;
    for(const a of grown.filter(c=>c.sex==="male")) for(const b of grown.filter(c=>c.sex==="female"&&c.restUntil<=now)) {
      const n=s.owned.includes("basket")?3:1;
      const counts=distribution(a,b);
      let value=0;
      for(const id of missing) value+=1-(1-counts[id]/ways)**n;
      value+=.015*(diversity(a)+diversity(b))-.025*(missingCare(a)+missingCare(b));
      if(fullGoal) {
        const wishes=activeGuests(s).map(id=>s.guests[id].requests[steps(s,id)]);
        for(const id of fields) if(wishes.some(w=>wishMatches(id,w))) value+=counts[id]/ways;
        if(!earnedAward(s,5)) {
          let p=1;
          for(let i=0;i<loci.length;i++) p*=rolls(a.g,b.g,i).filter(g=>g===variants[i][1]).length/4;
          value+=p*4;
        }
      }
      if(!best||value>best.value) best={a,b,n,value};
    }
    if(!best||!free(s)) { tick(5000*timeScale); continue; }
    const {a,b,n}=best;
    if(missingCare(a)||missingCare(b)) {
      if(s.owned.includes("kit")) perform({type:"kit"},Math.max(pace,4000*timeScale));
      else if(s.owned.includes("tray")) perform({type:"pairCare",a:a.id,b:b.id},Math.max(pace,4000*timeScale));
      else for(const c of [a,b]) for(const key of ["food","love"]) if(!c[key])
        perform({type:"care",id:c.id,key},Math.max(pace,(key==="food"?2000:1250)*timeScale));
    }
    const result=perform({type:"breed",a:a.id,b:b.id,n},pace*2);
    if(!result) { tick(1000*timeScale); continue; }
    litters++;
    for(const {cat:c} of result.babies) if((diversity(c)>=4||!earnedAward(s,36))&&canBoost(c,now))
      perform({type:"care",id:c.id,key:"food"},Math.max(pace,2000*timeScale));
    for(const m of [12,24,40,60,90,120,180,fields.length]) if(total(s)>=m&&milestones[m]===undefined) milestones[m]=now/1000;
  }
  if(total(s)===fields.length&&albumAt===null) { albumAt=now/1000; albumWork=work(); }
  if(allAchievementsEarned(s)&&awardsAt===null) { awardsAt=now/1000; awardsWork=work(); }
  return {seed,strategy,seconds:now/1000,albumAt,awardsAt,albumWork,awardsWork,photos:total(s),achievements:awardCount(s),
    missingAchievements:achievements.filter((_,i)=>!earnedAward(s,i)).map(a=>a[0]),
    litters,born:s.born,adopted:s.adopted,coins:s.coins,earned,spent,purchases,milestones};
}

function run(options) {
  const code=["genetics.js","game.js"].map(file=>fs.readFileSync(path.join(__dirname,file),"utf8")).join("\n");
  // Change only timing constants in the isolated simulation, never production files.
  const scaled=code.replace(/(restMs|growthMs|feedBoostMs)=(\d+)/g,(_,name,n)=>name+"="+Math.round(Number(n)*options.timeScale));
  return vm.runInNewContext(scaled+"\n("+simulate.toString()+")(options)",{options,console});
}
function stats(values) {
  const a=values.filter(v=>v!==null&&Number.isFinite(v)).sort((x,y)=>x-y);
  if(!a.length) return null;
  const q=p=>a[Math.ceil(p*a.length)-1];
  return {count:a.length,min:a[0],median:a.length%2?q(.5):(a[a.length/2-1]+a[a.length/2])/2,
    mean:a.reduce((x,y)=>x+y,0)/a.length,p90:q(.9),max:a[a.length-1]};
}
// Scenario assumptions, not measured player telemetry. Extra time is added
// only to active interactions and strategic decisions, not passive waits.
function humanEstimates(results, decisionScale=1) {
  const profiles=[
    {name:"Focused experienced",actionMultiplier:1.5,decisionSeconds:3},
    {name:"Typical",actionMultiplier:2,decisionSeconds:8},
    {name:"Relaxed",actionMultiplier:3,decisionSeconds:15}
  ];
  return profiles.map(profile=>{
    const estimate=(r,timeKey,workKey)=>{
      const w=r[workKey];
      if(r[timeKey]===null||!w) return null;
      return r[timeKey]+w.activeSeconds*(profile.actionMultiplier-1)+w.decisions*profile.decisionSeconds*decisionScale;
    };
    return {...profile,decisionScale,album:stats(results.map(r=>estimate(r,"albumAt","albumWork"))),
      allAchievements:stats(results.map(r=>estimate(r,"awardsAt","awardsWork")))};
  });
}
function main(args) {
  const defaults={runs:100,seed:123,pace:2500,strategy:"balanced",goal:"all",maxSteps:3500,priceScale:1,timeScale:1,decisionScale:1};
  const names={"runs":"runs","seed":"seed","pace":"pace","strategy":"strategy","goal":"goal","max-steps":"maxSteps","price-scale":"priceScale","time-scale":"timeScale","decision-scale":"decisionScale"};
  let json=false;
  for(let i=0;i<args.length;i++) {
    if(args[i]==="--json") { json=true; continue; }
    const key=names[args[i].slice(2)];
    if(!args[i].startsWith("--")||!key||i+1>=args.length) throw Error("Unknown or incomplete option: "+args[i]);
    defaults[key]=typeof defaults[key]==="number"?Number(args[++i]):args[++i];
  }
  for(const key of ["runs","seed","maxSteps"]) if(!Number.isSafeInteger(defaults[key])||defaults[key]<(key==="seed"?0:1)) throw Error("Invalid "+key);
  for(const key of ["pace","priceScale","timeScale","decisionScale"]) if(!Number.isFinite(defaults[key])||defaults[key]<=0) throw Error("Invalid "+key);
  if(!["balanced","basket-first","both"].includes(defaults.strategy)||!["album","all"].includes(defaults.goal)) throw Error("Invalid strategy or goal");
  const groups=[];
  for(const strategy of defaults.strategy==="both"?["balanced","basket-first"]:[defaults.strategy]) {
    const results=Array.from({length:defaults.runs},(_,i)=>run({...defaults,strategy,seed:(defaults.seed+i)>>>0}));
    const summarize=key=>stats(results.map(r=>r[key]));
    const keys=[...new Set(results.flatMap(r=>Object.keys(r.purchases)))];
    groups.push({strategy,runs:results.length,humanEstimates:humanEstimates(results,defaults.decisionScale),album:summarize("albumAt"),allAchievements:summarize("awardsAt"),
      achievementCounts:summarize("achievements"), missingAchievements:Object.fromEntries([...new Set(results.flatMap(r=>r.missingAchievements))].map(name=>[name,results.filter(r=>r.missingAchievements.includes(name)).length])), births:summarize("born"),adoptions:summarize("adopted"),litters:summarize("litters"),earned:summarize("earned"),spent:summarize("spent"),
      purchases:Object.fromEntries(keys.map(k=>[k,stats(results.map(r=>r.purchases[k]))])),results});
  }
  if(json) console.log(JSON.stringify({options:defaults,groups},null,2));
  else for(const {results,...summary} of groups) {
    console.log(JSON.stringify(summary,null,2));
    console.log("Album completions:",results.filter(r=>r.albumAt!==null).length+"/"+results.length,
      "| All achievements:",results.filter(r=>r.awardsAt!==null).length+"/"+results.length);
    console.log("Times in seconds; incomplete runs excluded from completion-time statistics.");
  }
}
module.exports={run,stats,humanEstimates};
if(require.main===module) main(process.argv.slice(2));
