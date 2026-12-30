// Play-test bot: plays one stage with the game's real physics and prints how it went.
// Needs Playwright. Serve the project first (python3 -m http.server 8123), then:
//   node tools/playtest.js <stage 0-2> <players 1-2>
// "end":"done" means that the stage was finished. "log" lists hits (h) and kite rescues (k) by column.
const {chromium}=require('playwright');const [i,n]=process.argv.slice(2).map(Number);(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:844,height:340}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8123/');await p.waitForTimeout(300);
console.log(i,n,JSON.stringify(await p.evaluate(([i,n])=>{
 window.requestAnimationFrame=()=>0;game.start(i,n);const G=game.G,K=game.keys,T=40,sol=t=>t===1||t>2;const st={kites:0,hurt:0,log:[]};
 const support=(x,r0,r1)=>{for(let r=r0;r<=r1;r++)if(game.tile(Math.floor(x/T),r)%5)return r;return 0};
 let t=0,maxx=0,stuck=0,prev=G.p.map(()=>({}));
 while(t<400&&G.scene==='play'){
  for(const q of G.p){const k=K[q.k];k.L=0;k.R=0;const o=prev[q.k];if(q.st==='kite'&&o.st!=='kite'){st.kites++;st.log.push('k'+Math.round(o.x/T)+(o.y>400?'fall':'off'))}if(q.inv>1.7&&!(o.inv>1.7)&&q.st==='go'&&q.vy<-300){st.hurt++;st.log.push('h'+Math.round(q.x/T))}Object.assign(o,{st:q.st,x:q.x,y:q.y,inv:q.inv});
   if(q.st==='kite'){if(q.t>.6&&q.ready)game.tap(q.k);continue}if(q.st!=='go')continue;
   let go=1,jump=false;const r=Math.round(q.y/T);
   const g=G.L.gates.find(g=>!g.open&&g.pl.length&&Math.abs(g.x-q.x)<11*T&&q.x<g.x);
   const pl=g&&g.pl[n>1?q.k:0];let goal=pl&&q.x>pl.x-60?pl.x:null;
   const B=G.boss;if(B&&B.st!=='gone'){goal=B.st==='dizzy'?B.x:B.st==='aim'||B.st==='dive'?(q.x<B.x?B.x-190:B.x+190):q.x+(Math.abs(B.x-q.x)<90?(q.x<B.x?-60:60):0);if(B.st==='dizzy'&&q.gr&&Math.abs(q.x-B.x)<110&&Math.abs(q.x-B.x)>50)jump=true;if(goal>131*T-30)goal=B.x-190}
   if(goal!=null){go=Math.abs(q.x-goal)<8?0:Math.sign(goal-q.x)}
   if(q.gr&&go>0&&goal==null){
    const a=Math.floor((q.x+44)/T);if(sol(game.tile(a,r-1)))jump=true;
    for(const e of G.L.e)if(e.k==='snail'&&!e.dead&&e.x>q.x&&e.x-q.x<78&&Math.abs(e.y-q.y)<20)jump=true;
    const edge=q.m?q.x>q.m.x+q.m.w-26:!support(q.x+16,r,11);
    if(edge){let ok=false;for(let d=40;d<=(q.m?120:170);d+=20)if(support(q.x+d,r-2,11))ok=true;
     for(const m of G.L.e)if(m.k==='mv'&&m!==q.m&&m.x+30>q.x&&m.x-q.x<95&&m.y>q.y-90)ok=true;
     if(ok)jump=true;else go=q.m?0:(support(q.x+4,r,11)?0:-1)}
   }
   if(!q.gr&&q.vy>0&&goal==null){const m=G.L.e.find(m=>m.k==='mv'&&q.x>m.x+m.w*.4&&q.x<m.x+m.w&&m.y>q.y-4&&!support(q.x+10,r,11));if(m)go=0}
   if(go>0)k.R=1;if(go<0)k.L=1;if(jump)game.tap(q.k);k.J=q.gr?0:(q.vy<0?1:0);if(jump)k.J=1}
  game.step(1/120);t+=1/120;const m=Math.max(...G.p.map(q=>q.x));if(m>maxx+5){maxx=m;stuck=0}else stuck+=1/120;if(stuck>70)break}
 return{end:G.scene,t:Math.round(t),at:Math.round(maxx/T),w:G.L.w,kuih:G.p.map(q=>q.n),of:G.L.kn,fl:G.fl,boss:G.boss?.hp,...st,log:st.log.slice(0,25).join(' ')}},[i,n])));await b.close()})()
