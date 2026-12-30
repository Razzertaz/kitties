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
const maleGenes=g=>g[5][1]==="-";
const validGenes=(g,sex)=>Array.isArray(g) && g.length===loci.length &&
  g.every((pair,i)=>variants[i].includes(pair)) && (!sex || maleGenes(g)===(sex==="male"));
function genesForSex(g,sex) {
  const copy=[...g];
  if(sex==="male") copy[5]=g[5][0]+"-";
  else if(maleGenes(g)) copy[5]=g[5][0].repeat(2);
  return copy;
}
const ways = 4**loci.length;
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
// Album IDs describe visible coats. Carrier information belongs to an individual.
function hiddenTraits(g) {
  const carried=[],hidden=[];
  if(g[0]==="Bb") carried.push("chocolate");
  if(g[1]==="Dd") carried.push("dilution");
  if(g[2]==="Aa") carried.push("solid");
  if(g[3]==="Ll") carried.push("long hair");
  if(g[7]==="Cc") carried.push("colorpoint");
  if(["OO","O-"].includes(g[5])) hidden.push(g[0]==="bb"?"chocolate base":"black base");
  if(g[2]==="aa") hidden.push(traits[2][variants[6].indexOf(g[6])].toLowerCase()+" pattern");
  return {carried,hidden};
}
function geneDetails(g) {
  const pattern=traits[2][variants[6].indexOf(g[6])];
  const orange={
    OO:"Red or cream. Passes O to every kitten.",
    Oo:"Tortoiseshell mix. Can pass O or o to any kitten.",
    oo:"No orange. Passes o to every kitten.",
    "O-":"Red or cream. Passes O to daughters only.",
    "o-":"No orange. Passes o to daughters only."
  };
  return [
    {BB:"Black base",Bb:"Black base, carries chocolate",bb:"Chocolate base"}[g[0]]+
      (["O-","OO"].includes(g[5])?" (hidden by orange)":""),
    {DD:"Full color",Dd:"Full color, carries dilution",dd:"Diluted color"}[g[1]],
    {AA:"Tabby",Aa:"Tabby, carries solid",aa:"Solid, hides the tabby pattern"}[g[2]],
    {LL:"Short hair",Ll:"Short hair, carries long hair",ll:"Long hair"}[g[3]],
    {SS:"White blaze, chest and paws",Ss:"White socks",ss:"No white markings"}[g[4]],
    orange[g[5]],
    pattern+(g[2]==="aa"?" pattern, hidden by solid":" tabby")+(g[6]==="Pp"?". Can pass P or p.":""),
    {CC:"No colorpoint",Cc:"No visible points, carries colorpoint",cc:"Blue eyes and colored mask, ears, paws and tail"}[g[7]]
  ];
}
const baseFields = Object.values(bases).map(field);
// Shop offers rotate through all D, P and C genotypes. D/P keeps its
// four-step cycle while C changes on every purchase.
const shopPairs=Array.from({length:12},(_,i)=>[
  [["DD","PP"],["Dd","PP"],["Dd","Pp"],["DD","Pp"]][i%4][0],
  [["DD","PP"],["Dd","PP"],["Dd","Pp"],["DD","Pp"]][i%4][1],
  ["CC","Cc","cc"][i%3]
]);
const shopOffset={Miso:0,Cinnamon:1,Truffle:0,Mist:3,Saffron:2};
const shopLines=Object.fromEntries(Object.entries(bases).map(([name,g])=>[
  name,shopPairs.map(([d,p,c])=>[g[0],d,g[2],g[3],g[4],g[5],p,c])
]));
const shopGenotypes=Object.values(shopLines).flat();
const baseCoats=Object.values(shopLines).map(line=>[...new Set(line.map(field))]);
const combine = (a,b)=>a<=b?a+b:b+a;
// A father's two possibilities are his X (daughter) and Y (son).
// Keep the two maternal copies separate even when their alleles match.
function orangeRolls(a,b) {
  const [mom,dad]=maleGenes(a)?[b,a]:[a,b];
  return [...mom[5]].flatMap(x=>[x+"-",combine(x,dad[5][0])]);
}
function inherit(a,b,childSex,random=Math.random) {
  const orange=orangeRolls(a,b);
  return a.map((pair,i)=>i===5
    ? orange[2*Number(random()>=.5)+Number(childSex==="female")]
    : combine(pair[Number(random()>=.5)],b[i][Number(random()>=.5)]));
}
function rolls(a,b,i) {
  return i===5?orangeRolls(a,b):[...a[i]].flatMap(x=>[...b[i]].map(y=>combine(x,y)));
}
const oddsCache=new Map();
function odds(a,b) {
  const key=[a.join(""),b.join("")].sort().join("/");
  if(!oddsCache.has(key)) {
    const outcomes=a.map((_,i)=>rolls(a,b,i));
    const counts=targets.map(row=>{
      let count=1;
      for(let i=0;i<row.length && count;i++)
        count*=row[i]?outcomes[i].filter(pair=>row[i].includes(pair)).length:4;
      return count;
    });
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
    orange?["OO","O-"]:color>=6?["Oo"]:["oo","o-"],agouti?[variants[6][pattern]]:null,
    colorpoint?[variants[7][2]]:variants[7].slice(0,2)];
}
const targets=fields.map(requirements);
function targetCount(a,b,id) {
  let count=1,score=0;
  const checks=targets[id].map((allowed,i)=>{
    if(!allowed) { count*=4; return null; }
    let votes=0;
    if(i===5) votes=orangeRolls(a,b).filter(pair=>allowed.includes(pair)).length;
    else for(const x of a[i]) for(const y of b[i]) if(allowed.includes(combine(x,y))) votes++;
    count*=votes;
    if(votes) score++;
    return votes>0;
  });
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
    const {count,checks,score}=targetCount(a.g,b.g,id);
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
