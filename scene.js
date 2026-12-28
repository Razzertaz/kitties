"use strict";

const slots=[[33,68],[65,68],[49,79],[21,79],[79,79],[48,55],[11,61],[89,61],[34,45],[65,45]];
const home=c=>slots[c.seat%10];
const lerp=(a,b,t)=>a+(b-a)*t;
const clamp=t=>Math.max(0,Math.min(1,t));
const ease=t=>1-(1-clamp(t))**2;
const widthFor=(c,now)=>adult(c,now)?17:11.9;
const ballHome=[54,92];
class RoomActivity {
  constructor(random=Math.random) {
    this.random=random;
    this.time=0;
    this.lastPlay=-Infinity;
    this.startled=new Map();
    this.clear();
  }
  interval(min,max) { return 1000*(min+(max-min)*this.random()); }
  clear() {
    this.actions=new Map();
    this.litter=null;
    this.run=null;
    this.ball=[...ballHome];
    this.angle=0;
    this.nextQuiet=this.time+this.interval(15,30);
    this.nextSleep=this.time+this.interval(25,45);
    this.nextPlay=this.time+this.interval(75,120);
  }
  schedule(cats) {
    this.litter={ids:cats.map(c=>c.id),at:this.time+this.interval(3,7)};
  }
  release(id) {
    this.actions.delete(id);
    if(this.run?.id===id) {
      this.run=null;
      this.ball=[...ballHome];
    }
  }
  sit(c,room,seat,asleep=false,instant=false) {
    this.room=room;
    if([...this.actions.values()].some(a=>a.seat===seat) || this.actions.has(c.id)) return false;
    const target=seat===3?{x:475,y:260}:roomSeats(room)[seat];
    if(!target) return false;
    this.actions.set(c.id,{type:asleep?"sleep":"sit",seat,start:this.time,until:this.time+this.interval(asleep?30:20,asleep?80:60),instant});
    return true;
  }
  wake(c) {
    this.release(c.id);
  }
  play(cats,now,withBall,spontaneous=false,chosen=null,reduced=false) {
    if(this.run || spontaneous && this.time-this.lastPlay<20000) return false;
    const ready=cats.filter(c=>!["sleep","love","food","startled"].includes(this.actions.get(c.id)?.type));
    const cat=chosen||ready.find(c=>!adult(c,now))||ready[0];
    const start=cat?this.position(cat,now):null;
    if(cat) this.actions.delete(cat.id);
    const fast=cat && !adult(cat,now);
    const duration=reduced?650:fast?2600:2200;
    const dir=withBall?(this.ball[0]>50?-1:1):(start?.[0]>50?-1:1);
    const distance=fast?30:cat?17:24;
    this.run={id:cat?.id,start,at:this.time,duration,withBall,origin:[...this.ball],dir,distance,reduced,contact:cat?650:0};
    this.lastPlay=this.time;
    if(fast && !reduced && this.random()<.2) {
      const nearby=ready.find(p=>adult(p,now) && !this.actions.has(p.id) &&
        this.time-(this.startled.get(p.id)??-Infinity)>=60000 && Math.abs(home(p)[0]-start[0])<35);
      if(nearby) {
        this.startled.set(nearby.id,this.time);
        this.actions.set(nearby.id,{type:"startled",start:this.time,until:this.time+760});
      }
    }
    return true;
  }
  position(c,now) {
    const [x,y]=home(c),a=this.actions.get(c.id);
    const run=this.run;
    if(run?.id===c.id && !run.reduced) {
      const elapsed=this.time-run.at;
      const [sx,sy]=run.start;
      const [bx,by]=run.origin;
      const contactX=run.withBall?bx-run.dir*7:Math.max(23,Math.min(77,sx));
      const endX=Math.max(16,Math.min(84,contactX+run.dir*run.distance));
      if(elapsed<650) {
        const t=elapsed/650;
        return [lerp(sx,contactX,t),lerp(sy,by-9,t)-Math.sin(t*Math.PI)*9];
      }
      if(elapsed<1650) return [lerp(contactX,endX,ease((elapsed-650)/1000)),by-9];
      const t=clamp((elapsed-1650)/(run.duration-1650));
      return [lerp(endX,x,t),lerp(by-9,y,t)-Math.sin(t*Math.PI)*5];
    }
    if(!a) return [x,y];
    const elapsed=this.time-a.start;
    if(a.type==="food" && !a.instant) {
      const t=Math.min(1,elapsed/620,(a.until-this.time)/620);
      return [lerp(x,15,t),lerp(y,73,t)];
    }
    if(a.type==="startled") return [x,y-Math.sin(elapsed/760*Math.PI)*4];
    if(a.seat===undefined) return [x,y];
    const target=a.seat===2?{x:475,y:324}:a.seat===3?{x:475,y:260}:roomSeats(this.room)[a.seat];
    const px=target.x/9.6,py=target.y/5.7-widthFor(c,now)*.45*960/570;
    if(a.instant) return [px,py];
    const t=clamp(Math.min(elapsed,a.until-this.time)/900);
    return [lerp(x,px,t),lerp(y,py,t)-Math.sin(t*Math.PI)*9];
  }
  frame(state,now,delta) {
    this.time+=delta;
    this.room=state.currentRoom;
    const cats=roomCats(state);
    const visible=new Set(cats.map(c=>c.id));
    for(const [id,a] of this.actions) if(!visible.has(id) || this.time>=a.until) this.release(id);
    if(this.run) {
      const r=this.run,elapsed=this.time-r.at;
      if(r.id && !visible.has(r.id) || !state.ballOut && r.withBall) {
        this.run=null;
        this.ball=[...ballHome];
      } else {
        if(r.withBall && !r.reduced && elapsed>=r.contact) {
          const t=ease((elapsed-r.contact)/1300);
          this.ball[0]=r.origin[0]+r.dir*Math.min(r.distance,r.dir>0?80-r.origin[0]:r.origin[0]-20)*t;
          this.angle=(this.ball[0]-ballHome[0])*32;
        }
        if(elapsed>=r.duration) this.run=null;
      }
    }
    if(this.litter && this.time>=this.litter.at) {
      const {ids}=this.litter;
      this.litter=null;
      const candidates=cats.filter(c=>ids.includes(c.id) && c.adultAt>now+2600 &&
        (!this.actions.has(c.id) || this.actions.get(c.id).type==="sit"));
      if(candidates.length && !state.reduced && this.random()<.75) {
        this.play(cats,now,state.ballOut && this.random()<.8,true,candidates[Math.floor(this.random()*candidates.length)]);
      }
    }
    const available=cats.filter(c=>!this.actions.has(c.id));
    const awake=available.filter(c=>adult(c,now));
    if(this.time>=this.nextPlay) {
      this.nextPlay=this.time+this.interval(75,120);
      if(!this.run && !state.reduced && state.ballOut && awake.length && this.random()<.25) this.play(cats,now,true,true,awake[0]);
    }
    if(this.time>=this.nextQuiet) {
      this.nextQuiet=this.time+this.interval(15,30);
      if(!this.run && available.length && this.random()<.5) {
        const c=available[Math.floor(this.random()*available.length)];
        const first=this.random()<.5?0:1;
        const bench=this.room===1 && state.owned.includes("bench") && this.random()<.25 && this.sit(c,this.room,3,false,state.reduced);
        if(!bench && !this.sit(c,this.room,first,false,state.reduced) && !this.sit(c,this.room,1-first,false,state.reduced)) {
          this.actions.set(c.id,{type:"habit",start:this.time,until:this.time+8000});
        }
      }
    }
    if(this.time>=this.nextSleep) {
      this.nextSleep=this.time+this.interval(25,45);
      const sleeping=[...this.actions.values()].filter(a=>a.type==="sleep").length;
      const candidates=cats.filter(c=>adult(c,now) && (!this.actions.has(c.id) || this.actions.get(c.id).type==="sit"));
      if(!this.run && sleeping<Math.floor(cats.length/2) && candidates.length) {
        const c=candidates[Math.floor(this.random()*candidates.length)];
        const a=this.actions.get(c.id);
        if(a) {
          a.type="sleep";
          a.until=this.time+this.interval(30,80);
        } else if(state.active.includes("cozy") && ![...this.actions.values()].some(a=>a.seat===2)) {
          this.actions.set(c.id,{type:"sleep",seat:2,instant:state.reduced,start:this.time,until:this.time+this.interval(30,80)});
        } else if(!this.sit(c,this.room,0,true,state.reduced) && !this.sit(c,this.room,1,true,state.reduced)) {
          this.actions.set(c.id,{type:"sleep",start:this.time,until:this.time+this.interval(30,80)});
        }
      }
    }
  }
}
const activity=new RoomActivity();
let viewKey="",sceneRoom=0,lastFrame=null,frameId=null;
function stopScene() {
  activity.clear();
  lastFrame=null;
  if(frameId!==null) cancelAnimationFrame(frameId);
  frameId=null;
  paintScene();
  if(!document.hidden) startScene();
}
function scheduleLitter(cats) { activity.schedule(cats); }
function rollBall() {
  if(s.ballOut) activity.play(roomCats(s),Date.now(),true,false,null,s.reduced);
}
function react(id,type) {
  activity.wake(byId(s,id));
  activity.actions.set(id,{type,start:activity.time,until:type==="love"?Infinity:activity.time+2000,instant:s.reduced});
  paintScene();
}
function finishPet() {
  for(const a of activity.actions.values()) if(a.type==="love") a.until=activity.time+500;
}
function renderScene() {
  const change=sceneRoom!==s.currentRoom;
  if(change) {
    activity.clear();
    sceneRoom=s.currentRoom;
    activity.room=sceneRoom;
    $("scene").classList.remove("arrive");
    void $("scene").offsetWidth;
    $("scene").classList.add("arrive");
  }
  const key=[s.currentRoom,total(s),s.owned.join(),s.active.join(),s.sky,s.rail.join()].join("/");
  if(viewKey!==key) {
    $("view").innerHTML=cafe(s);
    viewKey=key;
  }
  const cats=roomCats(s);
  for(const el of [...$("animals").children]) if(!cats.some(c=>el.id==="pet"+c.id)) {
    activity.release(Number(el.id.slice(3)));
    el.remove();
  }
  for(const c of cats) {
    let pet=$("pet"+c.id);
    if(!pet) {
      pet=document.createElement("button");
      pet.id="pet"+c.id;
      pet.dataset.action="cat "+c.id;
      pet.style.setProperty("--delay",-(c.id%12)+"s");
      $("animals").append(pet);
    }
    pet.setAttribute("aria-label",c.name+" · "+sex(c)+" · "+age(c));
  }
  if(change && cats.length) activity.sit(cats[0],s.currentRoom,0,false,true);
  const toy=$("toy");
  if(!s.ballOut) toy.replaceChildren();
  else if(!toy.firstChild || toy.dataset.color!==String(s.ballColor)) {
    toy.dataset.color=s.ballColor;
    toy.innerHTML=btn("roll",yarn(s.ballColor),"yarn",false,'aria-label="Roll Yarn Ball"');
  }
  paintScene();
}
function paintScene() {
  const now=Date.now();
  for(const c of roomCats(s)) {
    const pet=$("pet"+c.id);
    if(!pet) continue;
    const a=activity.actions.get(c.id), type=a?.type||"";
    const run=activity.run?.id===c.id?activity.run:null;
    const sleep=type==="sleep";
    const [x,y]=activity.position(c,now);
    const width=widthFor(c,now);
    const art=[field(c.g),c.wear,c.name,sleep,type==="food"].join("/");
    if(pet.dataset.art!==art) {
      pet.dataset.art=art;
      pet.innerHTML=`<span class="actor">${sleep?sleepingCat(field(c.g),c.wear):portrait(c,true)}<span class="prop"></span>
        <span class="reaction">${icon(type==="food"?"mad":"love")}</span></span><span class="nameTag">${label(c)}</span>`;
    }
    const pose=run?(run.reduced||Math.abs(activity.time-run.at-run.contact)<130?"pawing":"running"):type;
    const cls="pet habit"+c.id%3+" "+pose+(selected===c.id?" chosen":"");
    if(pet.className!==cls) pet.className=cls;
    if(pet.style.left!==x+"%") pet.style.left=x+"%";
    if(pet.style.top!==y+"%") pet.style.top=y+"%";
    if(pet.style.zIndex!==String(Math.round(y))) pet.style.zIndex=Math.round(y);
    if(pet.style.getPropertyValue("--width")!==width+"%") {
      pet.style.setProperty("--width",width+"%");
    }
    if(pet.firstChild.style.width!==width+"cqw") pet.firstChild.style.width=width+"cqw";
    const direction=run && !run.reduced && activity.time-run.at<1650?run.dir:1;
    if(pet.firstChild.style.scale!==direction+" 1") pet.firstChild.style.scale=direction+" 1";
  }
  const ball=$("toy").firstElementChild;
  if(ball) {
    ball.style.left=activity.ball[0]+"%";
    ball.style.top=activity.ball[1]+"%";
    ball.firstChild.style.rotate=activity.angle+"deg";
  }
}
function animateScene(time) {
  frameId=null;
  if(!document.hidden && !panel.open && !detail.open && !confirmBox.open) {
    activity.frame(s,Date.now(),lastFrame===null?0:Math.min(100,time-lastFrame));
    paintScene();
    lastFrame=time;
  } else lastFrame=null;
  frameId=requestAnimationFrame(animateScene);
}
function startScene() {
  if(frameId===null) frameId=requestAnimationFrame(animateScene);
}
