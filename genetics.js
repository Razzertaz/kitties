"use strict";

const genes = g => g.split(" ");
const bases = {
  Miso: genes("BB DD aa Ll ss oo Pp Cc"),
  Cinnamon: genes("bb DD AA Ll Ss oo Pp Cc"),
  Truffle: genes("bb DD aa Ll ss oo Pp Cc"),
  Mist: genes("BB Dd AA Ll Ss oo Pp Cc"),
  Saffron: genes("bb DD aa Ll ss OO Pp Cc")
};
const traits = [
  ["Black","Chocolate","Blue","Lilac","Red","Cream","Black & Red","Chocolate & Red","Blue & Cream","Lilac & Cream"],
  ["Solid","Tabby"], ["Striped","Marbled","Spotted"], ["Short hair","Long hair"], ["No white","Socks","Blaze"]
];
const loci = "BDALSOPC";
const geneNames = ["Coat Color","Dilution","Agouti","Coat Length","White Markings","Orange","Tabby Pattern","Colorpoint"];
const variants = [...loci].map(u=>[u+u,u+u.toLowerCase(),u.toLowerCase().repeat(2)]);
variants[5]=["OO","Oo","oo","O-","o-"];
const validGenes = (g,sex) => Array.isArray(g) && g.length===loci.length && g.every((pair,i)=>
  i===5 ? (sex==="male"?["O-","o-"].includes(pair):sex==="female"?["OO","Oo","oo"].includes(pair):["OO","Oo","oo","O-","o-"].includes(pair)) : variants[i].includes(pair));
const ways = 8*4**(loci.length-1);
// Each color has four visible coats: solid, striped, marbled and spotted.
const coatSize=traits[3].length*traits[4].length;
const pageSize=(1+traits[2].length)*coatSize;
const baseFieldCount=traits[0].length*pageSize;
const fields=Array.from({length:baseFieldCount*2},(_,id)=>id);
function parts(id) {
  const colorpoint=Number(id>=baseFieldCount);
  const baseId=id%baseFieldCount;
  const coat=Math.floor(baseId%pageSize/coatSize);
  return [Math.floor(baseId/pageSize),Number(coat>0),coat-1,Math.floor(baseId/3)%2,baseId%3,colorpoint];
}
function description(id) {
  const [col,agouti,pattern,length,white,colorpoint]=parts(id);
  const coat=col<6 ? traits[1][agouti] : white===2 ? (agouti?"Patched Tabby & White":"Calico") : agouti?"Torbie":"Tortoiseshell";
  return [traits[0][col],agouti?traits[2][pattern]+" "+coat:coat,traits[3][length],traits[4][white],colorpoint?"Colorpoint":""].filter(Boolean).join(" · ");
}
function field(g,sex) {
  const dilute=Number(g[1]==="dd");
  const base=Number(g[0]==="bb")+2*dilute;
  const orange=sex==="male"?g[5][0]==="O":g[5]==="O-" || g[5]==="OO";
  const tortie=sex!=="male" && g[5]==="Oo";
  const color=orange?4+dilute:tortie?6+base:base;
  const coat=g[2]==="aa"?0:1+variants[6].indexOf(g[6]);
  return color*pageSize+coatSize*coat+3*Number(g[3]==="ll")+2-variants[4].indexOf(g[4])+baseFieldCount*Number(g[7]==="cc");
}
const baseFields = Object.values(bases).map(field);
// Opposite entries complement each other at both D and P. Buying Saffron
// followed by Mist can therefore produce a carrier at every locus in any phase.
const shopPairs=[["DD","PP"],["Dd","PP"],["Dd","Pp"],["DD","Pp"]];
const shopOffset={Miso:0,Cinnamon:1,Truffle:0,Mist:3,Saffron:2};
const shopLines=Object.fromEntries(Object.entries(bases).map(([name,g])=>[
  name,shopPairs.map(([d,p])=>[g[0],d,g[2],g[3],g[4],g[5],p,g[7]])
]));
const shopGenotypes=Object.values(shopLines).flat();
const baseCoats=Object.values(shopLines).map(line=>[...new Set(line.map(field))]);
const combine = (a,b)=>a<=b?a+b:b+a;
function inherit(a,b,sexA="female",sexB="female",childSex="female",random=Math.random) {
  if(typeof sexA==="function") { random=sexA; sexA=sexB=childSex="female"; }
  const motherGenes=sexA==="female"?a:b, fatherGenes=sexA==="male"?a:b;
  return a.map((pair,i)=>{
    if(i===5) {
      const maternal=motherGenes[i][Number(random()>=.5)];
      if(childSex==="male") return maternal+"-";
      const paternal=fatherGenes[i][0];
      return combine(maternal,paternal);
    }
    return combine(pair[Number(random()>=.5)],b[i][Number(random()>=.5)]);
  });
}
function paths(a,b,visit) {
  const result=[];
  function walk(i) {
    if(i===loci.length) return visit(result);
    for(const x of a[i]) for(const y of b[i]) {
      result[i]=combine(x,y);
      walk(i+1);
    }
  }
  walk(0);
}
const orangeClass=id=>{const color=parts(id)[0];return color===4||color===5?"orange":color>=6?"tortie":"normal";};
function oAlleles(g,sex) {
  return sex==="male"?[g[5][0]]:[...g[5]];
}
function oMatches(genotype,sex,wanted) {
  const orange=sex==="male"?genotype==="O-":genotype==="OO";
  const tortie=sex==="female" && genotype==="Oo";
  return wanted==="orange"?orange:wanted==="tortie"?tortie:!orange&&!tortie;
}
const oddsCache=new Map();
function odds(a,b,sexA="female",sexB="male") {
  const key=[a.join(""),sexA,b.join(""),sexB].join("/");
  if(!oddsCache.has(key)) {
    const counts=fields.map(()=>0);
    const mother=sexA==="female"?a:b, father=sexA==="male"?a:b;
    const maleO=oAlleles(mother,"female").map(x=>x+"-");
    const femaleO=oAlleles(mother,"female").flatMap(x=>oAlleles(father,"male").map(y=>combine(x,y)));
    const other=a.map((pair,i)=>i===5?null:[...pair].flatMap(x=>[...b[i]].map(y=>combine(x,y))));
    for(const id of fields) {
      let count=1;
      for(let i=0;i<loci.length;i++) if(i!==5) {
        const allowed=targets[id][i];
        count*=allowed?other[i].filter(pair=>allowed.includes(pair)).length:4;
      }
      const wanted=orangeClass(id);
      const m=maleO.filter(g=>oMatches(g,"male",wanted)).length;
      const f=femaleO.filter(g=>oMatches(g,"female",wanted)).length;
      counts[id]=count*(2*m+f);
    }
    if(oddsCache.size>=256) oddsCache.delete(oddsCache.keys().next().value);
    oddsCache.set(key,counts);
  }
  return oddsCache.get(key);
}
function requirements(id) {
  const [color,agouti,pattern,length,white,colorpoint]=parts(id);
  const orange=color===4 || color===5;
  const base=color>=6?color-6:color;
  const dominant=(i,yes)=>yes?variants[i].slice(0,2):[variants[i][2]];
  return [orange?null:dominant(0,base%2===0),dominant(1,orange?color===4:base<2),
    dominant(2,agouti),dominant(3,!length),[variants[4][2-white]],
    null,agouti?[variants[6][pattern]]:null,
    colorpoint?[variants[7][2]]:variants[7].slice(0,2)];
}
const targets=fields.map(requirements);
function targetCount(a,b,id,sexA="female",sexB="male") {
  let count=1,score=0;
  const checks=targets[id].map((allowed,i)=>{
    if(i===5) return null;
    if(!allowed) { count*=4; return null; }
    let votes=0;
    for(const x of a[i]) for(const y of b[i]) if(allowed.includes(combine(x,y))) votes++;
    count*=votes;
    if(votes) score++;
    return votes>0;
  });
  const mother=sexA==="female"?a:b, father=sexA==="male"?a:b;
  const wanted=orangeClass(id);
  const male=oAlleles(mother,"female").filter(x=>oMatches(x+"-","male",wanted)).length;
  const female=oAlleles(mother,"female").flatMap(x=>oAlleles(father,"male").map(y=>combine(x,y))).filter(x=>oMatches(x,"female",wanted)).length;
  const oVotes=2*male+female;
  count*=oVotes;
  checks[5]=oVotes>0;
  if(oVotes) score++;
  return {count,checks,score};
}
const missingCare = c=>Number(!c.food)+Number(!c.love);
const adult = (c,now)=>c.adultAt<=now;
function pairReason(a,b,now,kitten=null) {
  if(!a || !b) return "Choose two cats in the café.";
  if(a.id===b.id) return "Choose two different cats.";
  if([a,b].some(c=>c!==kitten && !adult(c,now))) return "Both cats must be adults.";
  if(a.sex===b.sex) return "Choose one male and one female.";
  return "";
}
function bestPair(cats,id,kitten=null,now=Date.now()) {
  let best=null;
  const ordered=[...cats].sort((a,b)=>a.id-b.id);
  for(const a of ordered) for(const b of kitten?[kitten]:ordered) {
    if(!kitten && a.id>=b.id || pairReason(a,b,now,kitten)) continue;
    const {count,checks,score}=targetCount(a.g,b.g,id,a.sex,b.sex);
    const care=missingCare(a)+missingCare(b);
    if(!best || count>best.count || count===best.count &&
       (score>best.score || score===best.score && care<best.care)) best={a,b,count,checks,score,care};
  }
  return best;
}
const number=n=>n.toLocaleString("en-US");
function percent(count,n=1) {
  const value=100*(1-(1-count/ways)**n);
  return value.toLocaleString("en-US",{maximumFractionDigits:value>0 && value<.01?4:2})+"%";
}
