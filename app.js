{
const $=i=>document.getElementById(i),KEY='ala-demo-1',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let sv={ends:[],voice:true,sound:true,at:null,auto:false,speed:1,reach:0,lp:{}};try{Object.assign(sv,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(sv))}catch{}};
let tts=null,cur=null,beats=[],i=0,tok=0,timer=0,done=false,shownAt=0,path={},drawn=-1,quiet=false,pend=[],moodNow=null,root=null,speaking=false,shown=-1,last=null;
// ---- sound, all synthesised
let ac,master,bed;
const audio=()=>{if(ac){ac.resume();return}try{ac=new (window.AudioContext||webkitAudioContext)();master=ac.createGain();master.gain.value=sv.sound?.7:0;master.connect(ac.destination)}catch{ac=null}};
const noise=()=>{const b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=b.getChannelData(0);for(let k=0;k<d.length;k++)d[k]=Math.random()*2-1;const s=ac.createBufferSource();s.buffer=b;s.loop=true;return s};
function mood(m){if(!ac||moodNow==m)return;moodNow=m;const t=ac.currentTime;if(bed){const o=bed;o.g.gain.cancelScheduledValues(t);o.g.gain.setTargetAtTime(0,t,.7);setTimeout(()=>o.n.forEach(x=>{try{x.stop()}catch{}}),4000)}
 const g=ac.createGain();g.gain.value=0;g.gain.setTargetAtTime(.5,t,1.6);g.connect(master);const n=[];
 const [root,f,q,w]={dusk:[110,500,.6,.05],dance:[130.8,900,.7,.03],cold:[98,320,.8,.07],sea:[98,420,.5,.16],warm:[123.5,600,.6,.025]}[m];
 for(const [k,v] of[[1,.11],[1.5,.06],[2.003,.05],[.5,.08]]){const o=ac.createOscillator(),a=ac.createGain(),l=ac.createBiquadFilter();o.type='sawtooth';o.frequency.value=root*k;l.type='lowpass';l.frequency.value=root*3;a.gain.value=v;o.connect(l).connect(a).connect(g);const lf=ac.createOscillator(),lg=ac.createGain();lf.frequency.value=.07+k*.04;lg.gain.value=v*.5;lf.connect(lg).connect(a.gain);lf.start();o.start();n.push(o,lf)}
 const s=noise(),b=ac.createBiquadFilter(),a=ac.createGain(),lf=ac.createOscillator(),lg=ac.createGain();b.type='bandpass';b.frequency.value=f;b.Q.value=q;a.gain.value=w;lf.frequency.value=m=='sea'?.13:.06;lg.gain.value=w*.7;lf.connect(lg).connect(a.gain);s.connect(b).connect(a).connect(g);s.start();lf.start();n.push(s,lf);bed={g,n}}
const pluck=(f,t,v=.3,d=1.6)=>{if(!ac)return;for(const [k,a] of[[1,1],[2,.45],[3,.2],[4.02,.1]]){const o=ac.createOscillator(),g=ac.createGain();o.type=k==1?'triangle':'sine';o.frequency.value=f*k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+d/k);o.connect(g).connect(master);o.start(t);o.stop(t+d)}};
const NOTES=[392,466.2,440,349.2,392];
// Effects that come a moment later belong to one picture. Moving on finishes them; changing scene drops them.
const later=(f,ms)=>{if(quiet)return f();const e={f};e.t=setTimeout(()=>{pend=pend.filter(q=>q!=e);f()},ms);pend.push(e)};
const flush=run=>{while(pend.length){const e=pend.shift();clearTimeout(e.t);if(run){const q=quiet;quiet=true;e.f();quiet=q}}};
const X={later,pose:(id,p)=>pose(root,id,p),
 motif:(n=5)=>{if(ac&&!quiet)for(let k=0;k<n;k++)pluck(NOTES[k],ac.currentTime+.1+k*(n<5?.62:.46),.26,2)},
 sfx:k=>{if(!ac||quiet)return;const t=ac.currentTime;if(k=='coin')for(let j=0;j<7;j++)pluck(1500+Math.random()*1300,t+j*.07,.07,.4);
  else if(k=='thud'){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(40,t+.25);g.gain.setValueAtTime(.7,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g).connect(master);o.start();o.stop(t+.5)}
  else if(k=='splash'){const s=noise(),b=ac.createBiquadFilter(),g=ac.createGain();b.type='lowpass';b.frequency.setValueAtTime(3000,t);b.frequency.exponentialRampToValueAtTime(300,t+.9);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+1);s.connect(b).connect(g).connect(master);s.start();s.stop(t+1.1)}
  else if(k=='cry'){pluck(622,t,.2,2.4);pluck(659,t+.03,.2,2.4)}},
 purse:n=>purse(n),
 coins:(x1,y1,x2,y2,n,r=9)=>{if(quiet)return;X.sfx('coin');const fx=root.querySelector('.fx');if(!fx||calm)return;for(let k=0;k<n;k++){const c=document.createElementNS('http://www.w3.org/2000/svg','g');c.innerHTML=coin(0,0,r);fx.append(c);const dx=(Math.random()-.5)*60,mx=(x1+x2)/2+dx,my=Math.min(y1,y2)-60-Math.random()*90;
  c.animate([{transform:`translate(${x1}px,${y1}px)`,opacity:1},{transform:`translate(${mx}px,${my}px)`,opacity:1,offset:.45},{transform:`translate(${x2+dx*.5}px,${y2+Math.random()*30}px)`,opacity:1,offset:.85},{transform:`translate(${x2+dx*.5}px,${y2+40}px)`,opacity:0}],{duration:1000,delay:k*70,easing:'ease-in',fill:'both'}).onfinish=()=>c.remove()}},
 gift:(x=978,y=590,s=1.9)=>{const g=root.querySelector('#gift')||root.querySelector('.fx');if(!g.querySelector('.fig'))g.insertAdjacentHTML('beforeend',`<g class="fig">${fig_(x,y,s)}</g>`)},
 dim:()=>{root.querySelectorAll('.flame').forEach(f=>f.style.opacity=0);root.style.filter='brightness(.72)'},hush:()=>{moodNow=null;if(bed)bed.g.gain.setTargetAtTime(.08,ac.currentTime,.4)}};
function purse(n){last=n;const p=$('purse');p.hidden=n==null;if(n==null)return;if(!p.firstChild)p.innerHTML='<span class="cs">'+'<i></i>'.repeat(7)+'</span><span></span>';[...p.firstChild.children].forEach((c,k)=>c.className=k<n?'':'off');p.lastChild.textContent=n?`${n} crores`:'Empty'}
// ---- picture
function draw(cutTo){const s=S[cur],old=!cutTo&&root&&root.isConnected?root:null;if(cutTo)$('stage').querySelectorAll('.sc').forEach(o=>o.remove());const m=/^day(\d)$/.exec(s.art);const d=document.createElement('div');d.className='sc';d.setAttribute('aria-hidden','true');d.innerHTML=m?ART.day(+m[1]):ART[s.art]();$('stage').querySelectorAll('.sc').forEach(o=>{o.classList.add('out');setTimeout(()=>o.remove(),850)});$('stage').prepend(d);if(old)$('stage').append(old),$('stage').append($('bar'));root=d;if(cutTo)d.style.animation='none'}
// ---- narration
const line=b=>b.choice?CH[b.choice].q:b.t;
const SAY=[[/\bAla(’s)?\b/g,'Aala$1'],[/Yamajihva/g,'Yama-jeeva'],[/Makarakati/g,'Makara-kaati'],[/Sundari/g,'Soondari'],[/Kanchanapura/g,'Kaanchana-poora'],[/crores/g,'crores']];
const say=t=>SAY.reduce((a,[r,s])=>a.replace(r,s),t);
const halt=()=>{tok++;clearTimeout(timer);clearTimeout(vt);if(tts&&speaking)try{tts.stop()}catch{}speaking=false};let vt=0;
const stops=b=>b.tap||b.choice;
// Bring the picture to beat k. Each beat's effects run exactly once per drawing, in order, whatever was skipped.
function bring(k){flush(true);for(let j=drawn+1;j<=k;j++){const b=beats[j];quiet=j<k;if(b.purse!=null)purse(b.purse);b.do&&b.do(X);if(j<k&&b.on)b.on(X);drawn=j}quiet=false}
// THE RULE: the reader sets the pace. Auto-play moves the story by itself. Either way it stops wherever the reader must act.
const words=b=>[line(b),b.choice?'':b.m].filter(Boolean);
const para=(b,now)=>{const d=document.createElement('div');d.className=now?'cur':'was';words(b).forEach((t,n)=>{const p=document.createElement('p');p.textContent=t;if(!n)p.className='t';d.append(p)});return d};
function show(k){if(shown==k)return;shown=i=k;shownAt=performance.now();const b=beats[k];bring(k);
 const c=$('cap'),top=k?c.scrollTop:0;c.replaceChildren(...beats.slice(0,k).map(x=>para(x)),para(b,true));c.scrollTop=top;const n=c.lastChild;$('live').textContent=words(b).join(' ');
 const a=$('acts');a.className=b.choice?'ch':'';a.replaceChildren();
 // a moment's grace, so a quick tap to continue can't also make a decision
 const ok=()=>performance.now()-shownAt>450;
 if(b.tap){const e=document.createElement('button');e.className='go';e.textContent=b.tap;e.onclick=()=>ok()&&tap(k);a.append(e)}
 if(b.choice)for(const [v,l] of CH[b.choice].o){const e=document.createElement('button');e.textContent=l;e.dataset.v=v;e.onclick=()=>{if(!ok())return;halt();path[b.choice]=v;go(v)};a.append(e)}
 $('bNext').disabled=!!stops(b);$('bBack').disabled=!k&&!before(cur);
 const ch=PARTS.findIndex(x=>x.s.includes(cur));sv.reach=Math.max(sv.reach,ch);sv.lp={...sv.lp,...path};sv.at={cur,i:k,path:{...path}};save();place(ch);cue();
 const spare=c.clientHeight-18-n.offsetHeight;c.scrollTo({top:Math.max(0,n.offsetTop-(k?Math.max(14,Math.min(64,spare)):0)),behavior:calm?'auto':'smooth'});}
function place(ch){const r=route({...FULL,...path}).filter(x=>PARTS[ch].s.includes(x)),n=x=>S[x].beats(path).length;let d=0,t=0;for(const x of r){if(r.indexOf(x)<r.indexOf(cur))d+=n(x);t+=n(x)}
 $('chT').textContent=PARTS[ch].t;$('chN').textContent=`Chapter ${ch+1} of ${PARTS.length}`;$('prog').innerHTML=PARTS.map((_,j)=>`<i><b style="width:${j<ch?100:j>ch?0:Math.round((d+i+1)/t*100)}%"></b></i>`).join('')}
function cue(){const b=beats[i]||{},c=$('cue'),y=!!stops(b);c.className=y?'you':done&&!sv.auto?'on':'';c.textContent=y?(b.choice?'The story has paused. Your decision.':'The story has paused. Your turn.'):sv.auto?'Playing by itself. Tap to skip ahead.':'Tap anywhere to continue';$('bAuto').textContent=sv.auto?'Pause':'Auto-play';$('bAuto').setAttribute('aria-pressed',sv.auto);$('bSpeed').textContent=sv.speed+'× speed'}
const nudge=()=>{for(const e of $('acts').children)if(!calm&&!e.disabled)e.animate([{transform:'scale(1)'},{transform:'scale(1.045)'},{transform:'scale(1)'}],{duration:380})};
// If a long page runs past the bottom on a small screen, show the rest before moving on.
const more=()=>{const c=$('cap'),n=c.lastChild,gap=n.offsetTop+n.offsetHeight-(c.scrollTop+c.clientHeight-14);if(performance.now()-shownAt<700||gap<8)return false;c.scrollBy({top:gap+8,behavior:calm?'auto':'smooth'});return true};
const next=()=>stops(beats[i])?nudge():more()||play(i+1);
const rest=()=>{done=true;cue()};
function tap(k){if(i!=k||!beats[k].tap)return;const a=$('acts').firstChild;if(!a||a.disabled)return;halt();a.disabled=true;beats[k].on(X);const t=++tok;timer=setTimeout(()=>t==tok&&play(k+1),beats[k].tap=='Ask again'?2900:1500)}
function play(k){halt();done=false;if(k>=beats.length){const n=S[cur].next;if(n=='END')return finish();return go(n)}
 const t=tok;show(k);cue();if(tts&&sv.voice)vt=setTimeout(()=>t==tok&&speak(k,t),260);else silent(k)}
// Line ids carry the reading's number, so an event from an earlier reading can't move the story.
function speak(k,t){const seg=[];let e=k;for(let j=k;j<beats.length;j++){const b=beats[j];e=j;words(b).forEach((x,n)=>seg.push({text:say(x),voice:(!n||x[0]=='“')&&b.v||'buttery',id:t+':'+j,language:'en'}));if(stops(b)||!sv.auto)break}
 speaking=true;let begun=false;const off=setTimeout(()=>{if(t==tok&&!begun){halt();silent(i)}},8000);
 lineCb=({id})=>{const [a,j]=String(id).split(':');if(t!=tok||+a!=t)return;begun=true;clearTimeout(off);if(+j>=i)show(+j)};
 tts.speak(seg,{rate:rate()}).then(()=>{clearTimeout(off);if(t!=tok)return;speaking=false;show(e);if(sv.auto&&!stops(beats[e]))timer=setTimeout(()=>t==tok&&play(e+1),800/sv.speed);else rest()},x=>{clearTimeout(off);if(t!=tok)return;speaking=false;if(x&&x.code=='not_granted'){tts=null;voiceUI()}
  if(x&&x.code=='viewer_stopped'){sv.auto=false;save();rest()}else silent(i)})}
let lineCb=()=>{};const rate=()=>Math.min(1.5,Math.max(.7,.95*sv.speed));
function silent(k){const t=tok;show(k);if(!sv.auto||stops(beats[k]))return rest();timer=setTimeout(()=>t==tok&&play(k+1),(words(beats[k]).join(' ').split(' ').length*300+1600)/sv.speed)}
function setAuto(v){const read=done;sv.auto=v;save();moveUI();if($('play').hidden)return;if(!v){halt();rest()}else if(!stops(beats[i]))play(read?i+1:i);else cue()}
function go(s,k=0,cutTo){halt();flush();cur=s;beats=S[s].beats(path);k=Math.min(k,beats.length-1);i=k;shown=drawn=-1;draw(cutTo);purse(S[s].purse);mood(S[s].mood);$('hub').hidden=$('after').hidden=true;$('play').hidden=false;scrollTo(0,0);
 done=false;show(k);const t=tok;timer=setTimeout(()=>t==tok&&play(k),cutTo?0:700)}
const FULL={c1:'stay',c2:'trade',c3:'sail'};
// The scenes on a path, in order.
function route(q){const o=[];for(let a='open';a&&a!='END'&&o.length<40;){o.push(a);const c=S[a].beats(q).find(b=>b.choice);a=c?q[c.choice]:S[a].next}return o}
const before=s=>{const o=route(path),n=o.indexOf(s);return n>0?o[n-1]:null};
$('bNext').onclick=next;
$('bBack').onclick=()=>{if(i>0)return go(cur,i-1,true);const b=before(cur);if(b)go(b,1e3)};
$('bAuto').onclick=()=>setAuto(!sv.auto);
const SP=[.75,1,1.25,1.5];
$('bSpeed').onclick=()=>{sv.speed=SP[(SP.indexOf(sv.speed)+1)%SP.length];save();moveUI();cue();if(speaking&&tts?.setRate)try{tts.setRate(rate())}catch{}};
// Tapping the picture or the text means "next". It never answers for the reader: at a decision it only points at the buttons.
$('play').addEventListener('click',e=>{if(e.target.closest('button,#bar,#ctl')||String(getSelection()))return;next()});
addEventListener('keydown',e=>{if($('play').hidden||(e.target.closest('button')&&!/^Arrow/.test(e.key)))return;if(e.key=='ArrowRight')next();if(e.key=='ArrowLeft'&&!$('bBack').disabled)$('bBack').click();if(e.key==' '){e.preventDefault();next()}if(e.key=='p')setAuto(!sv.auto)});
// ---- home and settings
function voiceUI(){const on=sv.voice&&!!tts;for(const [b,l] of[['hv','Narration'],['bV','Voice']]){$(b).hidden=!tts;$(b).textContent=l+(on?' on':' off');$(b).setAttribute('aria-pressed',on)}for(const b of['hs','bS']){$(b).textContent='Sound '+(sv.sound?'on':'off');$(b).setAttribute('aria-pressed',sv.sound)}$('vnote').textContent=tts?'Best with headphones. The words are always on screen.':'Music and text. Spoken narration isn’t available in this view.';save()}
const tv=()=>{sv.voice=!sv.voice;voiceUI();if(!$('play').hidden&&!beats[i]?.choice)play(i)};$('hv').onclick=$('bV').onclick=tv;
$('hs').onclick=$('bS').onclick=()=>{sv.sound=!sv.sound;audio();if(ac)master.gain.setTargetAtTime(sv.sound?.7:0,ac.currentTime,.1);voiceUI()};
function home(){halt();flush();moodNow=null;if(ac&&bed)bed.g.gain.setTargetAtTime(0,ac.currentTime,.5);$('play').hidden=$('after').hidden=true;$('hub').hidden=false;scrollTo(0,0);
 $('ends').innerHTML=Object.entries(ENDS).map(([k,[t]])=>{const f=sv.ends.includes(k);return `<li><span class="dot ${f?'on':''}"></span>${f?t:'Not found yet'}</li>`}).join('');
 const d=sv.ends.length>0;$('orig').disabled=!d;$('origNote').textContent=d?'What the 11th-century book says happened, beside the path you took.':'What the 11th-century book says happened. It opens once you reach an ending, so it can’t spoil yours.';
 $('chaps').innerHTML=PARTS.map((c,n)=>{const ok=n<=sv.reach&&(sv.at||d);return `<li><span class="small">${n+1}</span>${ok?`<button data-s="${n}">${c.t}</button>`:'<span class="lock">Not reached yet</span>'}${ok&&d&&c.d?`<button class="line" data-d="${c.d}">Decide again</button>`:''}</li>`}).join('');moveUI();
 $('resume').hidden=!sv.at;$('resume').className=sv.at?'go':'line';$('resume').style.order=sv.at?-1:0;$('start').className=sv.at?'line':'go';$('start').textContent=d||sv.at?'Start again':'Begin the story'}
function moveUI(){$('mTap').setAttribute('aria-checked',!sv.auto);$('mAuto').setAttribute('aria-checked',sv.auto);$('hSpeed').textContent=sv.speed+'× speed'}
$('mTap').onclick=()=>setAuto(false);$('mAuto').onclick=()=>setAuto(true);$('hSpeed').onclick=()=>$('bSpeed').click();
$('chaps').onclick=e=>{const x=e.target.dataset;if(!x.s&&!x.d)return;audio();path={...FULL,...sv.path,...sv.lp};x.d?go(x.d,1e3):go(route(path).find(s=>PARTS[+x.s].s.includes(s)))};
$('start').onclick=()=>{audio();path={};go('open')};
$('resume').onclick=()=>{audio();path={...sv.at.path};S[sv.at.cur]?go(sv.at.cur,sv.at.i||0):go('open')};
$('bHome').onclick=home;$('aHome').onclick=home;$('orig').onclick=()=>results();
function finish(){halt();flush();moodNow=null;if(ac&&bed)bed.g.gain.setTargetAtTime(0,ac.currentTime,1);if(!sv.ends.includes(path.c3))sv.ends.push(path.c3);sv.path={...path};sv.at=null;save();results()}
function results(){const p=sv.path||{};if(!ENDS[p.c3])return home();$('play').hidden=$('hub').hidden=true;$('after').hidden=false;scrollTo(0,0);$('eT').textContent=ENDS[p.c3][0];$('eD').textContent=ENDS[p.c3][1];
 $('cmp').innerHTML=['c1','c2','c3'].map(c=>`<div><h3>${BOOK[c][0]}</h3><p><b>You</b>${YOU[p[c]]||''}</p><p><b>The book</b>${BOOK[c][1]}</p></div>`).join('');
 $('now').innerHTML=NOW.map(([a,b,c])=>`<div><h3>${a}</h3><p><b>Then</b>${b}</p><p><b>Now</b>${c}</p></div>`).join('')}
$('aAgain').onclick=()=>{home();$('chaps').scrollIntoView({block:'center'});$('chaps').querySelector('[data-d]')?.focus({preventScroll:true})};
$('aCopy').onclick=async e=>{const p=sv.path;const s=`Ala and the well. My ending: ${ENDS[p.c3][0]}. ${YOU[p.c1]} ${YOU[p.c2]} ${YOU[p.c3]} What would you do?`;try{await navigator.clipboard.writeText(s);e.target.textContent='Copied'}catch{e.target.textContent='Couldn’t copy'}setTimeout(()=>e.target.textContent='Copy my result',1800)};
$('heroArt').innerHTML=ART.hub();voiceUI();home();
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!$('play').hidden){if(sv.auto)setAuto(false);else{halt();rest()}}});
window.claude?.use?.('tts').then(t=>{if(!t)return;tts=t;t.onLine(x=>lineCb(x));voiceUI()}).catch(()=>{});
}
