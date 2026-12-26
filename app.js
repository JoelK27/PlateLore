{
const K='gym.v1',$=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=()=>{try{return localStorage.getItem(K)}catch(e){return null}};
const put=v=>{try{localStorage.setItem(K,v);return true}catch(e){return false}};
const uid=()=>Math.random().toString(36).slice(2,9),now=()=>Date.now();
const fmt=n=>n==null||isNaN(n)?'–':(+n).toLocaleString('de-AT',{maximumFractionDigits:2});
const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isNaN(n)||n<0?null:n};
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const CK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
const I={x:'M6 6l12 12M18 6L6 18',back:'M15 5l-7 7 7 7',dn:'M5 9l7 7 7-7',more:'M5 12h.01M12 12h.01M19 12h.01',up:'M12 19V5M6 11l6-6 6 6',swap:'M4 8h15l-4-4M20 16H5l4 4',full:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',nx:'M9 5l7 7-7 7'};
const ic=(k,act,label,data='')=>`<button class="ic" data-act="${act}" ${data} aria-label="${label}"><svg viewBox="0 0 24 24"><path d="${I[k]}"/></svg></button>`;

/* ---------- Plan-Vorlagen ---------- */
const GOALS={
 hyp:{n:'Muskelaufbau',d:'Grundübungen 6–10, Isolation 10–15 Wiederholungen',c:[3,6,10,120],i:[3,10,15,75]},
 kraft:{n:'Kraft',d:'Grundübungen 4–6 mit langer Pause, Isolation 8–12',c:[4,4,6,180],i:[3,8,12,90]},
 fit:{n:'Allgemein fit',d:'Grundübungen 8–12, Isolation 12–15, kürzere Pausen',c:[3,8,12,90],i:[2,12,15,60]}
};
const D={
 PA:['Push A','push',['Bankdrücken (Langhantel)','Schrägbankdrücken (Kurzhantel)','Schulterdrücken (Maschine)','Butterfly (Maschine)','Seitheben (Kurzhantel)','Trizepsdrücken am Kabel']],
 LA:['Pull A','pull',['Latzug','Rudern am Kabel sitzend','Kurzhantelrudern einarmig','Reverse Butterfly','SZ-Curls','Hammer-Curls']],
 BA:['Beine A','legs',['Kniebeuge (Langhantel)','Rumänisches Kreuzheben','Beinpresse','Beinbeuger liegend','Wadenheben stehend','Kabel-Crunches']],
 PB:['Push B','push',['Schulterdrücken (Kurzhantel)','Schrägbankdrücken (Langhantel)','Brustpresse (Maschine)','Kabelzug-Flys','Seitheben am Kabel','Überkopf-Trizeps am Kabel']],
 LB:['Pull B','pull',['Klimmzüge (assistiert)','Rudermaschine mit Brustauflage','Latzug eng','Face Pulls','Schrägbank-Curls','Kabel-Curls']],
 BB:['Beine B','legs',['Hip Thrust','Bulgarian Split Squats (Kurzhantel)','Beinstrecker','Beinbeuger sitzend','Wadenheben sitzend','Beinheben hängend']],
 OA:['Ober A','push',['Bankdrücken (Langhantel)','Rudern am Kabel sitzend','Schulterdrücken (Kurzhantel)','Latzug','Trizepsdrücken am Kabel','Kurzhantel-Curls']],
 UA:['Unter A','legs',['Kniebeuge (Langhantel)','Rumänisches Kreuzheben','Beinstrecker','Beinbeuger liegend','Wadenheben stehend','Kabel-Crunches']],
 OB:['Ober B','pull',['Schrägbankdrücken (Kurzhantel)','Latzug eng','Seitheben (Kurzhantel)','Rudermaschine','Überkopf-Trizeps am Kabel','Hammer-Curls']],
 UB:['Unter B','legs',['Beinpresse','Hip Thrust','Bulgarian Split Squats (Kurzhantel)','Beinbeuger sitzend','Wadenheben sitzend','Beinheben hängend']],
 GA:['Ganz A','full',['Kniebeuge (Langhantel)','Bankdrücken (Langhantel)','Latzug','Seitheben (Kurzhantel)','Trizepsdrücken am Kabel','Kabel-Crunches']],
 GB:['Ganz B','full',['Rumänisches Kreuzheben','Schrägbankdrücken (Kurzhantel)','Rudern am Kabel sitzend','Schulterdrücken (Kurzhantel)','Kurzhantel-Curls','Wadenheben stehend']]
};
const TPL={
 ppl:{n:'Push/Pull/Beine',f:[4,5,6],d:['PA','LA','BA','PB','LB','BB']},
 ul:{n:'Ober/Unter',f:[3,4,5],d:['OA','UA','OB','UB']},
 gk:{n:'Ganzkörper',f:[2,3,4],d:['GA','GB']}
};
const STEP={L:2.5,K:2,S:2.5,M:5,Z:2.5,T:2.5,B:2.5,H:4,E:2.5,G:2.5};
let S;
const DBM=new Map(DB.map(x=>[x.n,x]));
const info=n=>DBM.get(n)||(S&&S.custom.find(x=>x.n===n))||{n,g:'Eigene',pat:'',e:'G',k:'w',m1:[],m2:[]};
const all=()=>[...DB,...S.custom];
const KL={w:['kg','Wdh.'],b:['+ kg','Wdh.'],a:['Hilfe kg','Wdh.'],t:['+ kg','Sek.'],c:['km','Min.']};
function mkEx(name,goal){
  const x=info(name),g=GOALS[goal][x.comp?'c':'i'];let r=[...g];
  if(x.k==='t')r=[3,30,60,60];if(x.k==='c')r=[1,20,30,0];
  return {id:uid(),name,sets:r[0],lo:r[1],hi:r[2],rest:r[3],step:STEP[x.e]};
}
const genPlan=(tpl,goal,freq)=>({tpl,goal,freq,days:TPL[tpl].d.map(k=>({id:uid(),name:D[k][0],c:D[k][1],ex:D[k][2].map(n=>mkEx(n,goal))}))});
const guess=n=>/push|ober/i.test(n)?'push':/pull/i.test(n)?'pull':/bein|unter/i.test(n)?'legs':'full';

/* ---------- Laden; Daten der ersten Version übernehmen ---------- */
const cid=x=>String(x||uid()).replace(/\W/g,'');
function norm(d){
  d=d&&typeof d==='object'?d:{};
  const o={v:2,plan:d.plan,old:d.old||null,logs:Array.isArray(d.logs)?d.logs:[],run:d.run||null,custom:Array.isArray(d.custom)?d.custom:[],notes:d.notes||{},set:{snd:true,vib:true,wl:true,bar:20,...(d.set||{})}};
  if(d.v!==2){
    if(d.run&&d.run.ex){const ex=d.run.ex.filter(e=>e.done&&e.done.length).map(e=>({name:e.name,sets:e.done}));if(ex.length)o.logs.unshift({id:uid(),t:d.run.start,end:now(),day:d.run.day,name:d.run.name,ex})}
    o.run=null;o.old=d.plan?{...d.plan,tpl:'alt',freq:Math.max(1,d.plan.n||3)}:null;o.plan=genPlan('ppl',GOALS[d.plan&&d.plan.goal]?d.plan.goal:'hyp',5);
  }
  const C=['push','pull','legs','full'],fix=x=>{x.id=cid(x.id);x.c=C.includes(x.c)?x.c:guess(x.name||'')};
  for(const p of [o.plan,o.old])if(p)p.days.forEach(x=>{fix(x);x.ex.forEach(e=>e.id=cid(e.id))});
  o.logs.forEach(l=>{fix(l);l.day=cid(l.day)});
  return o;
}
let raw=null;try{raw=JSON.parse(get())}catch(e){}
S=norm(raw);
const save=()=>{if(!put(JSON.stringify(S)))toast('Speichern nicht möglich. Bitte Backup kopieren.')};

/* ---------- Auswertung ---------- */
const work=e=>e.sets.filter(s=>s.k!=='W');
function hist(name){const o=[];for(const l of S.logs)for(const e of l.ex)if(e.name===name&&work(e).length)o.push({t:l.t,sets:work(e),all:e.sets,l});return o}
const e1=s=>s.r>0?(s.r===1?s.w:s.w*(1+s.r/30)):0;
const topW=(L,k)=>(k==='a'?Math.min:Math.max)(...L.map(s=>s.w||0));
function sTxt(s,k){
  if(k==='w')return `${fmt(s.w)} × ${s.r}`;
  if(k==='a')return s.w?`−${fmt(s.w)} × ${s.r}`:`${s.r} Wdh.`;
  if(k==='b')return s.w?`+${fmt(s.w)} × ${s.r}`:`${s.r} Wdh.`;
  if(k==='t')return `${s.r} s`+(s.w?` +${fmt(s.w)}`:'');
  return (s.w?fmt(s.w)+' km · ':'')+s.r+' Min.';
}
function suggest(ex){
  const k=info(ex.name).k,h=hist(ex.name),u=k==='t'?'Sek.':'Wdh.',inc=k==='t'?5:1;
  if(k==='c')return h.length?{w:h[0].sets[0].w,r:h[0].sets[0].r,note:`Letztes Mal: ${sTxt(h[0].sets[0],k)}`}:{w:0,r:ex.lo,note:'Strecke ist optional, Minuten genügen.'};
  if(!h.length)return {w:k==='w'||k==='a'?null:0,r:ex.lo,note:k==='w'?`Erstes Mal: Nimm ein Gewicht, mit dem du ${ex.lo}–${ex.hi} Wdh. sauber schaffst und noch 1–2 übrig hättest.`:k==='a'?`Erstes Mal: Stell so viel Unterstützung ein, dass ${ex.lo}–${ex.hi} Wdh. sauber gehen.`:`Erstes Mal: Ziel sind ${ex.lo}–${ex.hi} ${u}`};
  const L=h[0].sets,w=topW(L,k),top=L.filter(s=>(s.w||0)===w),mn=Math.min(...top.map(s=>s.r));
  if(top.length>=ex.sets&&mn>=ex.hi){
    if(k==='w')return {w:w+ex.step,r:ex.lo,note:`${fmt(ex.step)} kg mehr: Letztes Mal hast du alle Sätze mit ${ex.hi} Wdh. geschafft.`};
    if(k==='a')return w>0?{w:Math.max(0,w-ex.step),r:ex.lo,note:`${fmt(Math.min(w,ex.step))} kg weniger Unterstützung: Letztes Mal ging alles mit ${ex.hi} Wdh.`}:{w:0,r:mn+1,note:'Du brauchst keine Unterstützung mehr. Zeit für die freie Variante.'};
    if(w>0)return {w:w+ex.step,r:ex.lo,note:`${fmt(ex.step)} kg mehr Zusatzgewicht: Letztes Mal ging alles mit ${ex.hi} ${u}`};
    return {w:0,r:mn+inc,note:`Ziel ${mn+inc} ${u} Du bist über dem Bereich, Zusatzgewicht wäre auch möglich.`};
  }
  if(mn<ex.lo){
    const p=h[1]&&h[1].sets,pw=p&&topW(p,k);
    if(p&&pw===w&&w>0&&Math.min(...p.filter(s=>(s.w||0)===w).map(s=>s.r))<ex.lo)return {w:k==='a'?w+ex.step:Math.max(0,Math.min(w-ex.step,Math.round(w*.9/ex.step)*ex.step)),r:ex.lo,note:`Zweimal unter ${ex.lo} ${u} Heute etwas leichter und sauber neu aufbauen.`};
    return {w,r:ex.lo,note:`Gleiches Gewicht, Ziel ${ex.lo} ${u} in jedem Satz.`};
  }
  const r=Math.min(ex.hi,mn+inc);
  return {w,r,note:`${w||k==='w'?'Gleiches Gewicht, ':''}Ziel ${r} ${u} (letztes Mal mindestens ${mn}).${k==='w'?` Ab ${ex.sets} × ${ex.hi} geht das Gewicht rauf.`:''}`};
}
const mon=t=>{const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d};
const vol=l=>l.ex.reduce((a,e)=>a+(info(e.name).k==='w'?work(e).reduce((b,s)=>b+s.w*s.r,0):0),0);
const nset=l=>l.ex.reduce((a,e)=>a+work(e).length,0);
const mins=l=>Math.max(1,Math.round((l.end-l.t)/6e4));
const sz=n=>n+(n===1?' Satz':' Sätze');
function dstr(t){const d=new Date(t),n=new Date(),y=new Date();y.setDate(n.getDate()-1);
  if(d.toDateString()===n.toDateString())return 'heute';if(d.toDateString()===y.toDateString())return 'gestern';
  return d.toLocaleDateString('de-AT',{weekday:'short',day:'numeric',month:'numeric',...(d.getFullYear()!==n.getFullYear()?{year:'2-digit'}:{})})}
const est=d=>Math.round(d.ex.reduce((a,e)=>a+(info(e.name).k==='c'?e.lo*60:e.sets*(45+e.rest)),0)/60/5)*5;

/* ---------- Muskelkarte (Hälfte gezeichnet, gespiegelt) ---------- */
const ARM='M22 54C25 53 28 55 28.5 61C29 67 28 72 26 74C22 72 20 64 22 54Z',FA='M25 76C28 73 31 76 32 82C33 90 33 96 32.5 101L28.5 102C26 94 23.5 84 25 76Z';
const FRONT=[['','M0 23L5 23L6 28L0 31Z'],['oruecken','M6 26L8 30L15 32L6 33L1 32Z'],['schulter','M16 32C23 32 27 37 27 45C27 49 25 52 23 53C21 47 18 41 14 36Z'],['brust','M1 35L13 35C18 39 21 46 20 51C17 57 8 58 1 55Z'],['bizeps',ARM],['unterarm',FA],['','M28.5 104L32.5 103C35 107 34 112 31 113C28 112 28 108 28.5 104Z'],
['bauch','M1 59L9 60L9.2 67L1 67ZM1 69L9.2 69L9 77L1 77ZM1 79L9 79L8.5 87L1 87ZM1 89L8 89C7 96 4 101 1 104Z'],['bauch','M11 59C15 58 18 56 20 54C19 62 17 72 18 84C17 90 14 94 10.5 96C12 84 12 70 11 59Z'],['abdukt','M18.5 88C21 94 23 100 23.5 108L17 100L12 98Z'],
['quads','M9 101C16 100 22 105 23.5 114C25 126 23 140 20 150C17 153 13 153 11 150C7 138 5 118 9 101Z'],['addukt','M1 108L7 103C5 116 6 128 8 138C4 130 1 120 1 108Z'],['','M11 153C14 155 17 155 20 153L20 159L11 160Z'],['waden','M10 162C14 160 20 161 21 167C22 176 19 188 17 196L12 196C10 186 8 172 10 162Z'],['','M11.5 198L17 198L20 205L11 205Z']];
const BACK=[['oruecken','M0 23L5 23L7 29L16 32C12 38 8 46 0 62Z'],['hschulter','M17 33C23 32 27 37 27 45C27 49 25 52 23 53C21 48 17 43 12 40Z'],['oruecken','M10.5 43C15 44 20 49 21 54C17 56 11 56 5 56Z'],['lat','M4 58C10 59 17 59 21 56C20 66 17 76 12 84C8 80 3 72 1 65Z'],['uruecken','M0 68C3 75 7 82 11 86L13 94L0 98Z'],['trizeps',ARM],['unterarm',FA],['','M28.5 104L32.5 103C35 107 34 112 31 113C28 112 28 108 28.5 104Z'],
['glutes','M1 100C8 94 17 94 21 100C25 109 22 120 14 122C7 123 2 119 1 114Z'],['hams','M3 124C10 126 18 124 23 119C24 132 22 144 19 152C15 150 12 150 9 152C5 142 3 133 3 124Z'],['waden','M9 156C13 154 19 155 21 163C22 172 20 180 17 186C13 184 10 180 8.5 174C7.5 167 8 160 9 156Z'],['','M11.5 187L17 189L17 200L20 205L11 205Z']];
function body(h,lab){
  const half=P=>P.map(([m,d])=>`<path d="${d}" fill="var(--m0)"/>`+(m&&h[m]?`<path d="${d}" fill="var(--m1)" opacity="${Math.max(.25,Math.min(1,h[m])).toFixed(2)}"/>`:'')).join('');
  const fig=(x,P)=>`<g transform="translate(${x})"><ellipse cy="12" rx="7.5" ry="9.5" fill="var(--m0)"/><g>${half(P)}</g><g transform="scale(-1,1)">${half(P)}</g></g>`;
  return `<svg class="body" viewBox="0 0 148 207" role="img" aria-label="${esc(lab)}">${fig(36,FRONT)}${fig(112,BACK)}</svg>`;
}
function heatEx(names){const h={};for(const n of names){const x=info(n);x.m2.forEach(m=>h[m]=Math.max(h[m]||0,.45));x.m1.forEach(m=>h[m]=1)}return h}

/* ---------- Zustand der Oberfläche ---------- */
let tab='start',pick=null,open=true,sheets=[],undo=null,tt,calM=0,focus=false,lastTap=0;
const lf={q:'',g:'',e:''};let metric='w';
function toast(m,u){undo=u||null;$('tmsg').textContent=m;$('tundo').hidden=!u;$('toast').hidden=false;$('toast').classList.toggle('up',!!S.run&&open);clearTimeout(tt);tt=setTimeout(()=>{$('toast').hidden=true;undo=null},6000)}
$('tundo').onclick=()=>{const u=undo;undo=null;$('toast').hidden=true;if(u){u();save();render()}};
const nextDay=()=>{const P=S.plan.days,l=S.logs.find(l=>P.some(d=>d.id===l.day));return l?P[(P.findIndex(d=>d.id===l.day)+1)%P.length]:P[0]};
const dayOf=id=>S.plan.days.find(d=>d.id===id);

/* ---------- Startseite ---------- */
function vStart(){
  const d=(pick&&dayOf(pick))||nextDay();
  if(!d)return `<section class="v"><div class="w"><h1>Kein Trainingstag</h1><p>Leg unter „Plan“ einen Trainingstag an.</p></div></section>`;
  const m=mon(now()),wk=S.logs.filter(l=>l.t>=+m),days=['Mo','Di','Mi','Do','Fr','Sa','So'];
  const wn=new Set(wk.map(l=>new Date(l.t).toDateString()));
  return `<div class="field" data-c="${d.c}"><div class="w">
   <div class="sp top"><span>Gym-Logbuch</span><span>${wk.length} von ${S.plan.freq} diese Woche</span></div>
   <div class="week">${days.map((n,i)=>{const x=new Date(m);x.setDate(m.getDate()+i);const s=x.toDateString();return `<span class="${wn.has(s)?'d':''} ${s===new Date().toDateString()?'t':''}">${n}<i>${x.getDate()}</i></span>`}).join('')}</div>
   <div class="hero"><div><h1>${esc(d.name)}</h1><p>${d.ex.length} Übungen<br>${sz(d.ex.reduce((a,e)=>a+e.sets,0))}<br>ca. ${est(d)} Min.</p></div>${body(heatEx(d.ex.map(e=>e.name)),'Trainierte Muskeln')}</div>
   <button class="btn" data-act="go" data-id="${d.id}">${S.run?'Laufendes Training fortsetzen':'Training starten'}</button></div></div>
  <section class="v" style="padding-top:18px"><div class="w">
   <div class="bar" role="group" aria-label="Trainingstag wählen">${S.plan.days.map(x=>`<button data-c="${x.c}" data-act="pick" data-id="${x.id}" aria-pressed="${x===d}">${esc(x.name)}</button>`).join('')}</div>
   <ul class="list" style="margin-top:10px">${d.ex.map(e=>{const g=suggest(e),k=info(e.name).k;return `<li><button data-act="detail" data-n="${esc(e.name)}"><span><b>${esc(e.name)}</b><span class="mute s">${e.sets} × ${e.lo}–${e.hi} ${KL[k][1]}</span></span><span class="e n">${g.w?(k==='a'?'−':k==='b'||k==='t'?'+':'')+fmt(g.w)+(k==='c'?' km':' kg'):''}</span></button></li>`}).join('')}</ul>
   <div class="row" style="margin-top:18px"><button class="btn l" data-act="editday" data-id="${d.id}">Tag bearbeiten</button><button class="btn l" data-act="empty">Freies Training</button></div>
  </div></section>`;
}

/* ---------- Laufendes Training ---------- */
let actx=null,lock=null;
function audio(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state!=='running')actx.resume()}catch(e){}}
function beep(){
  if(S.set.vib&&navigator.vibrate)try{navigator.vibrate([200,100,200])}catch(e){}
  if(S.set.snd&&actx)try{[784,784,1046].forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime+i*.25;o.frequency.value=f;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.4,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.start(t);o.stop(t+.22)})}catch(e){}
}
async function wake(){if(S.set.wl&&S.run&&navigator.wakeLock)try{lock=await navigator.wakeLock.request('screen')}catch(e){}}
function mkRun(e){const g=suggest(e);return {...e,note:g.note,rows:Array.from({length:e.sets},()=>({w:g.w,r:g.r,k:'',ok:false}))}}
function begin(d){audio();S.run={day:d.id,name:d.name,c:d.c,start:now(),cur:0,end:0,rest:0,ex:d.ex.map(mkRun)};open=true;pick=null;save();render();scrollTo(0,0);wake()}
const fin=e=>e.rows.length>0&&e.rows.every(r=>r.ok);
const act=()=>{const e=S.run.ex[S.run.cur];return e?e.rows.findIndex(r=>!r.ok):-1};
const DISC=[[25,'#d3202b',62,13],[20,'#1550c4',62,11],[15,'#f2be00',54,10],[10,'#14804f',46,9],[5,'#f5f5f2',36,8],[2.5,'#1c1d20',28,7],[1.25,'#a8abb0',22,6]];
function plates(w){
  const b=S.set.bar;let s=Math.round((w-b)/2*100)/100;
  if(w==null||s<0)return '';if(s===0)return `<div class="pl"><b>Nur die Stange (${fmt(b)} kg)</b></div>`;
  const o=[];for(const p of DISC)while(s>=p[0]-.001){o.push(p);s-=p[0]}
  return `<div class="pl"><div class="disc">${o.map(p=>`<i style="height:${p[2]}px;width:${p[3]}px;background:${p[1]}"></i>`).join('')}</div><span>Pro Seite: <b>${o.map(p=>fmt(p[0])).join(' + ')} kg</b>${s>.01?` (Rest ${fmt(s)})`:''}</span></div>`;
}
function stepper(e,j){
  const r=e.rows[j],k=info(e.name).k,rs=k==='t'?5:1,ws=k==='c'?.5:e.step;
  const b=(f,l,v,st)=>`<div class="stp"><small>${l}</small><span class="x n">${v==null?'–':fmt(v)}</span><div><button data-act="st" data-f="${f}" data-d="${-st}" aria-label="${l} weniger">−${fmt(st)}</button><button data-act="st" data-f="${f}" data-d="${st}" aria-label="${l} mehr">+${fmt(st)}</button></div></div>`;
  return `<div class="big">${b('w',KL[k][0],r.w,ws)}${b('r',KL[k][1],r.r,rs)}</div>${info(e.name).e==='L'?plates(r.w):''}`;
}
function exHtml(e,i){
  const R=S.run,x=info(e.name),k=x.k,on=i===R.cur,dn=e.rows.filter(r=>r.ok).length,a=on?act():-1;
  const head=`<div class="sp"><button class="nm" data-act="${on?'detail':'cur'}" data-i="${i}" data-n="${esc(e.name)}"><b>${esc(e.name)}</b><span class="mute s">${on?`${EQ[x.e]} · ${e.lo}–${e.hi} ${KL[k][1]} · ${e.rest} s Pause`:fin(e)?e.rows.filter(r=>r.k!=='W').map(r=>sTxt(r,k)).join(', '):`${dn} von ${sz(e.rows.length)}`}</span></button>${on?ic('swap','swap','Übung tauschen',`data-i="${i}"`):''}${ic('more','menu','Mehr zu dieser Übung',`data-i="${i}"`)}</div>`;
  if(!on)return `<article class="ex ${fin(e)?'ok':''}">${head}</article>`;
  const h=hist(e.name)[0],pw=h?h.sets:[];let wi=-1;
  return `<article class="ex on" id="cur">${head}${S.notes[e.name]?`<p class="nt">${esc(S.notes[e.name])}</p>`:''}<p class="hint">${esc(e.note)}</p>
  <div class="st h"><span>Satz</span><span>Letztes Mal</span><span>${KL[k][0]}</span><span>${KL[k][1]}</span><span></span></div>
  ${e.rows.map((r,j)=>{if(r.k!=='W')wi++;const p=r.k==='W'?null:pw[wi];return `<div class="st q ${r.ok?'dn':''}"><button class="no ${r.k}" data-act="kind" data-j="${j}" aria-label="Satzart ändern: ${r.k==='W'?'Aufwärmsatz':r.k==='D'?'Dropsatz':'Arbeitssatz'}">${r.k||wi+1}</button><span class="pv n">${p?sTxt(p,k):'–'}</span><input class="n" data-j="${j}" data-f="w" inputmode="decimal" value="${r.w==null?'':fmt(r.w).replace(/\s/g,'')}" placeholder="–" aria-label="${KL[k][0]}, Zeile ${j+1}"><input class="n" data-j="${j}" data-f="r" inputmode="numeric" value="${r.r}" aria-label="${KL[k][1]}, Zeile ${j+1}"><button class="ck" data-act="check" data-j="${j}" aria-pressed="${r.ok}" aria-label="Zeile ${j+1} abhaken">${CK}</button></div>${j===a?stepper(e,j):''}`}).join('')}
  <div class="row" style="padding:8px 0 18px"><button class="btn l" data-act="addset">Satz dazu</button>${e.rows.length>1&&!e.rows[e.rows.length-1].ok?'<button class="btn l" data-act="delset">Letzten Satz weg</button>':''}</div></article>`;
}
function vRun(){
  const R=S.run,f=R.ex.filter(fin).length;
  return `<div data-c="${R.c}"><header class="rh"><div class="w"><div class="sp">${ic('dn','min','Training minimieren')}<div style="flex:1"><div class="x">${esc(R.name)}</div><div class="s n" id="el"></div></div>${ic('full','focus','Vollbild zum Tippen')}<button class="fin" data-act="finish">Beenden</button></div>
  <div class="pg" role="img" aria-label="${f} von ${R.ex.length} Übungen fertig">${R.ex.map(e=>`<i class="${fin(e)?'d':''}"></i>`).join('')}</div></div></header>
  <div class="w run">${R.ex.length?R.ex.map(exHtml).join(''):'<p style="padding:28px 0 4px;font-size:18px">Noch keine Übung. Füge die erste hinzu.</p>'}
  <div class="row" style="padding:18px 0"><button class="btn l" data-act="addex">Übung hinzufügen</button><button class="btn l" data-act="cancel">Training verwerfen</button></div></div>
  <div class="dk"><div class="w" id="dock"></div></div></div>`;
}
function dock(){
  const R=S.run,o=$('dock');if(!R||!o)return;const e=R.ex[R.cur],a=act();
  if(R.end){o.innerHTML=`<div class="sp"><div><div class="s" style="font-weight:700">Pause</div><div class="clk n" id="clk"></div></div><div class="row" style="flex-wrap:nowrap"><button class="sm" data-act="rt" data-d="-15">−15</button><button class="sm" data-act="rt" data-d="15">+15</button><button class="sm" data-act="rs" style="background:var(--on);color:var(--f)">Weiter</button></div></div><div class="tb"><i id="tb"></i></div>`}
  else if(a>=0){const r=e.rows[a],k=info(e.name).k;o.innerHTML=`<button class="go" data-act="check" data-j="${a}">Satz fertig<small>${r.w==null?'Erst Gewicht einstellen':esc(e.name)+', '+sTxt(r,k)}</small></button>`}
  else o.innerHTML=R.ex.length?`<button class="go" data-act="finish">Training abschließen</button>`:`<button class="go" data-act="addex">Übung hinzufügen</button>`;
  tickUi();
}
function vFocus(){
  const o=$('focus'),R=S.run;o.hidden=!(focus&&R);if(o.hidden)return;const e=R.ex[R.cur],a=act();o.dataset.c=R.c;
  const r=a>=0&&e.rows[a],k=e&&info(e.name).k;
  o.innerHTML=`<div class="sp"><b>${esc(R.name)}</b>${ic('x','unfocus','Vollbild schließen')}</div><button class="tap" data-act="ftap">${R.end?`<b>Pause</b><span class="x n" id="fclk"></span><span>Tippen, um die Pause zu beenden<br>Danach: ${a>=0?esc(e.name):'Training abschließen'}</span>`:r?`<b>${esc(e.name)}</b><span class="x n" style="${sTxt(r,k).length>7?'font-size:clamp(50px,16vw,130px)':''}">${r.w==null?'–':sTxt(r,k)}</span><span>${r.k==='W'?'Aufwärmsatz':'Satz '+(e.rows.slice(0,a+1).filter(q=>q.k!=='W').length)+' von '+e.rows.filter(q=>q.k!=='W').length}<br>Irgendwo tippen, wenn der Satz fertig ist</span>`:'<b>Alles geschafft</b><span>Tippen, um das Training abzuschließen</span>'}</button><div class="row" style="justify-content:center">${r&&!R.end?[['r',-1],['r',1],['w',-e.step],['w',e.step]].map(([f,d])=>`<button class="btn" style="background:color-mix(in srgb,var(--on) 18%,transparent);color:inherit;padding:0 14px" data-act="st" data-f="${f}" data-d="${d}">${d>0?'+':'−'}${fmt(Math.abs(d))} ${f==='r'?KL[k][1]:'kg'}</button>`).join(''):''}</div>`;
  tickUi();
}
function tickUi(){
  const R=S.run;if(!R)return;
  const el=$('el');if(el)el.textContent=`${Math.floor((now()-R.start)/6e4)} Min.`;const me=$('mel');if(me&&el)me.textContent=el.textContent;
  if(!R.end)return;const l=Math.max(0,R.end-now()),s=Math.ceil(l/1e3);
  for(const i of['clk','fclk','mclk'])if($(i))$(i).textContent=mmss(s);if($('tb'))$('tb').style.width=Math.min(100,l/R.rest/10)+'%';
  if(l<=0){if(now()-R.end<8e3)beep();R.end=0;save();dock();vFocus();mini()}
}
setInterval(tickUi,250);
function check(j){
  audio();const R=S.run,e=R.ex[R.cur],r=e&&e.rows[j];if(!r)return;
  if(r.ok){r.ok=false;R.end=0;save();render();return}
  if(r.w==null){focus=false;render();toast('Stell zuerst das Gewicht ein');const q=document.querySelector(`#cur input[data-j="${j}"][data-f=w]`);if(q)q.focus();return}
  r.ok=true;let moved=false;
  if(fin(e)){const n=R.ex.length;for(let s=1;s<n;s++){const i=(R.cur+s)%n;if(!fin(R.ex[i])){R.cur=i;moved=true;break}}}
  const left=R.ex.some(x=>!fin(x));
  if(left&&e.rest>0){R.rest=r.k==='W'?Math.min(60,e.rest):e.rest;R.end=now()+R.rest*1e3}else R.end=0;
  save();render();if(moved){const c=$('cur');if(c)scrollTo({top:c.offsetTop-90})}
}
function finish(){
  const R=S.run;if(!R)return;const ex=R.ex.map(e=>({name:e.name,sets:e.rows.filter(r=>r.ok).map(({w,r,k})=>k?{w,r,k}:{w,r})})).filter(e=>e.sets.length);
  if(!ex.length){toast('Noch kein Satz abgehakt. Zum Abbrechen „Training verwerfen“ wählen.');return}
  const prs=[];
  for(const e of ex){const k=info(e.name).k,h=hist(e.name),L=work(e);if(k==='a'||k==='c'||!h.length||!L.length)continue;const P=h.flatMap(x=>x.sets);
    const w=Math.max(...L.map(s=>s.w)),pw=Math.max(...P.map(s=>s.w)),x=Math.max(...L.map(e1)),px=Math.max(...P.map(e1));
    if(w>pw)prs.push([e.name,`${fmt(w)} kg, vorher ${fmt(pw)} kg`]);else if(k==='w'&&x>px+.01)prs.push([e.name,`Geschätztes 1RM ${fmt(Math.round(x*2)/2)} kg, vorher ${fmt(Math.round(px*2)/2)} kg`]);
    else if(k!=='w'&&!w&&Math.max(...L.map(s=>s.r))>Math.max(...P.filter(s=>!s.w).map(s=>s.r),0))prs.push([e.name,`${Math.max(...L.map(s=>s.r))} ${KL[k][1]}`])}
  const log={id:uid(),t:R.start,end:now(),day:R.day,name:R.name,c:R.c,ex};
  S.logs.unshift(log);S.run=null;focus=false;try{lock&&lock.release()}catch(e){}save();
  sheets=[()=>({t:'Zusammenfassung',h:`<div class="field" data-c="${log.c}" style="margin-inline:-16px;padding:20px 16px"><div class="hero" style="margin:0"><div><h1 style="font-size:clamp(26px,8.6vw,64px);margin:0">Geschafft</h1><p>${esc(log.name)}, ${dstr(log.t)}</p></div>${body(heatEx(ex.map(e=>e.name)),'Trainierte Muskeln')}</div></div>
   <div class="kp" style="margin:22px 0"><div><b class="n">${mins(log)}</b><span>Minuten</span></div><div><b class="n">${nset(log)}</b><span>Arbeitssätze</span></div><div><b class="n">${fmt(Math.round(vol(log)))}</b><span>kg bewegt</span></div></div>
   ${prs.length?`<h2>${prs.length===1?'Neue Bestleistung':prs.length+' neue Bestleistungen'}</h2>${prs.map(p=>`<div class="pr"><b>${esc(p[0])}</b><div>${p[1]}</div></div>`).join('')}`:''}
   <div class="row" style="margin-top:22px"><button class="btn" data-act="close">Fertig</button><button class="btn l" data-act="undofin">Zurück ins Training</button></div>`})];
  sheets[0].run=R;tab='start';render();
}
function mini(){const m=$('mini'),R=S.run;m.hidden=!(R&&(!open||tab!=='start'));if(R&&!m.hidden){m.dataset.c=R.c;m.innerHTML=`<div class="w sp"><span>${esc(R.name)} läuft</span><span class="n">${R.end?`Pause <span id="mclk"></span>`:'Weiter'}</span></div>`}}

/* ---------- Übungen ---------- */
const flat=s=>s.toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'()-]/g,' ');
const SYN={bench:'bankdrucken',squat:'kniebeuge',squats:'kniebeuge',deadlift:'kreuzheben',pulldown:'latzug',pullups:'klimmzuge',pullup:'klimmzuge',row:'rudern',rows:'rudern',lunges:'ausfallschritte',lunge:'ausfallschritte',calf:'wadenheben',lateral:'seitheben',pushups:'liegestutze',pushup:'liegestutze',legpress:'beinpresse',rdl:'rumanisches',ohp:'military',triceps:'trizeps',biceps:'bizeps',kh:'kurzhantel',lh:'langhantel',smith:'multipresse',incline:'schragbank',decline:'negativ',plank:'plank',bauch:'bauch',treadmill:'laufband'};
function libList(cb,pat){
  const tk=flat(lf.q).split(/\s+/).filter(Boolean);
  const L=all().filter(x=>(!lf.g||x.g===lf.g)&&(!lf.e||x.e===lf.e)&&(!tk.length||tk.every(t=>{const s=flat([x.n,x.g,EQ[x.e],...x.m1.map(m=>MUS[m])].join(' '));return s.includes(t)||(SYN[t]&&s.includes(SYN[t]))})));
  const used=new Map();for(const l of S.logs)for(const e of l.ex)if(!used.has(e.name))used.set(e.name,e);
  const li=x=>`<li><button data-act="${cb}" data-n="${esc(x.n)}"><span><b>${esc(x.n)}</b><span class="mute s">${EQ[x.e]}${x.m1.length?' · '+x.m1.map(m=>MUS[m]).join(', '):''}</span></span>${used.has(x.n)&&work(used.get(x.n)).length?`<span class="e n s">${sTxt(work(used.get(x.n))[0],x.k)}</span>`:''}</button></li>`;
  if(!L.length)return `<p style="padding:24px 0 14px">Nichts gefunden.</p><button class="btn l" data-act="newex">Eigene Übung anlegen</button>`;
  let o='';const sec=(t,A)=>{if(A.length)o+=`<h2 class="gh" style="margin:0">${esc(t)} <span class="mute" style="font-weight:500">${A.length}</span></h2><ul class="list">${A.map(li).join('')}</ul>`};
  const plain=!lf.q&&!lf.g&&!lf.e;
  if(pat&&plain)sec('Direkte Alternativen',L.filter(x=>x.pat===pat));
  if(!pat&&plain)sec('Zuletzt trainiert',[...used.keys()].slice(0,6).map(info));
  for(const g of [...GROUPS,'Eigene'])sec(g,L.filter(x=>x.g===g).sort((a,b)=>a.n.localeCompare(b.n,'de')));
  return o;
}
const libHead=()=>`<div class="lh"><input class="fi" id="q" type="search" placeholder="Suchen, z. B. Rudern Kabel" aria-label="Übung suchen" value="${esc(lf.q)}" autocomplete="off"><div class="chips" style="margin-top:6px"><button data-act="lg" data-g="" aria-pressed="${!lf.g}">Alle</button>${[...GROUPS,...(S.custom.length?['Eigene']:[])].map(g=>`<button data-act="lg" data-g="${g}" aria-pressed="${lf.g===g}">${g}</button>`).join('')}</div><div class="chips"><button data-act="le" data-e="" aria-pressed="${!lf.e}">Jedes Gerät</button>${Object.entries(EQ).map(([k,v])=>`<button data-act="le" data-e="${k}" aria-pressed="${lf.e===k}">${v}</button>`).join('')}</div></div>`;
let libCb='detail',libPat='';
const vLib=()=>{libCb='detail';libPat='';return `<section class="v"><div class="w"><div class="sp"><h1 style="font-size:clamp(24px,7.4vw,36px)">${all().length} Übungen</h1><button class="btn l" data-act="newex" style="flex:none">+ Eigene</button></div>${libHead()}<div id="ll">${libList('detail','')}</div></div></section>`};
function picker(title,fn,pat){Object.assign(lf,{q:'',g:'',e:''});picker.fn=fn;push(()=>{libCb='choose';libPat=pat||'';return {t:title,h:libHead()+`<div id="ll">${libList('choose',libPat)}</div>`}})}
function detail(n){push(()=>{
  const x=info(n),k=x.k,h=hist(n),P=h.flatMap(q=>q.sets);if(k!=='w'&&metric==='e')metric='w';
  const bw=P.length&&k!=='a'?P.reduce((a,s)=>s.w>a.w||(s.w===a.w&&s.r>a.r)?s:a):null,be=k==='w'&&P.length?Math.max(...P.map(e1)):0;
  return {t:'Übung',h:`<h1>${esc(n)}</h1><p class="mute">${esc(x.g)} · ${EQ[x.e]}${x.comp?' · Grundübung':''}</p>
  ${x.m1.length&&x.m1[0]!=='cardio'?`<div class="mm" style="margin:18px 0"><div>${body(heatEx([n]),'Beanspruchte Muskeln')}</div><div><b>${x.m1.map(m=>MUS[m]).join(', ')}</b>${x.m2.length?`<p class="mute" style="margin-top:6px">unterstützend: ${x.m2.map(m=>MUS[m]).join(', ')}</p>`:''}</div></div>`:''}
  ${bw?`<div class="kp" style="margin:20px 0"><div><b class="n" style="font-size:24px">${sTxt(bw,k)}</b><span>Bester Satz</span></div>${be?`<div><b class="n" style="font-size:24px">${fmt(Math.round(be*2)/2)} kg</b><span>1RM geschätzt</span></div>`:''}<div><b class="n" style="font-size:24px">${h.length}</b><span>${h.length===1?'Training':'Trainings'}</span></div></div>`:''}
  ${h.length>1?`${k==='w'?`<div class="seg"><button data-act="met" data-m="w" aria-pressed="${metric==='w'}">Gewicht</button><button data-act="met" data-m="e" aria-pressed="${metric==='e'}">1RM</button></div>`:''}<div id="ch" data-n="${esc(n)}" style="height:210px;margin-top:10px"></div>`:''}
  <h2>Notiz</h2><textarea class="fi" id="note" data-n="${esc(n)}" placeholder="Sitzhöhe, Griffbreite, worauf du achten willst" aria-label="Notiz zur Übung">${esc(S.notes[n]||'')}</textarea>
  ${h.length?`<h2>Verlauf</h2><ul class="list">${h.slice(0,20).map(q=>`<li><div class="r"><span>${dstr(q.t)}</span><span class="e n s">${q.sets.map(s=>sTxt(s,k)).join('<br>')}</span></div></li>`).join('')}</ul>`:'<p class="mute" style="margin-top:20px">Sobald du die Übung trainierst, siehst du hier Verlauf, Bestleistung und Kurve.</p>'}
  <div class="row" style="margin-top:22px"><button class="btn" data-act="toplan" data-n="${esc(n)}">Zum Plan hinzufügen</button>${S.custom.includes(x)?`<button class="btn l" data-act="delcust" data-n="${esc(n)}">Übung löschen</button>`:''}</div>`}})}
function chart(){
  const o=$('ch');if(!o)return;const n=o.dataset.n,k=info(n).k,h=hist(n).slice(0,30).reverse(),zero=k!=='w'&&h.every(q=>q.sets.every(s=>!s.w)),byR=zero||k==='t'||k==='c';
  const v=h.map(q=>byR?Math.max(...q.sets.map(s=>s.r)):metric==='e'&&k==='w'?Math.max(...q.sets.map(e1)):topW(q.sets,k));
  const W=o.clientWidth,H=210,l=46,b=28,r=10,t=12;let a=Math.min(...v),z=Math.max(...v);const pd=(z-a)*.15||5;a=Math.max(0,a-pd);z+=pd;
  const X=i=>l+i*(W-l-r)/(v.length-1),Y=q=>t+(1-(q-a)/(z-a))*(H-t-b);
  o.innerHTML=`<svg width="${W}" height="${H}" role="img" aria-label="Entwicklung über ${v.length} Trainings" style="color:var(--ink)">${[0,.5,1].map(f=>{const q=a+(z-a)*(.1+.8*f);return `<path d="M${l} ${Y(q)}H${W-r}" stroke="var(--line)"/><text x="${l-8}" y="${Y(q)+4}" text-anchor="end" font-size="13" fill="var(--mute)">${fmt(Math.round(q*2)/2)}</text>`}).join('')}<polyline points="${v.map((q,i)=>X(i)+','+Y(q)).join(' ')}" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/>${v.map((q,i)=>`<circle cx="${X(i)}" cy="${Y(q)}" r="4.5" fill="currentColor"/>`).join('')}<text x="${l}" y="${H-6}" font-size="13" fill="var(--mute)">${dstr(h[0].t)}</text><text x="${W-r}" y="${H-6}" text-anchor="end" font-size="13" fill="var(--mute)">${dstr(h[h.length-1].t)}</text></svg>`;
}

/* ---------- Fortschritt ---------- */
function vProg(){
  const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+calM);const y=d.getFullYear(),m=d.getMonth(),off=(d.getDay()+6)%7,len=new Date(y,m+1,0).getDate();
  const by={};for(const l of S.logs){const q=new Date(l.t);if(q.getFullYear()===y&&q.getMonth()===m)by[q.getDate()]=by[q.getDate()]||l}
  const nT=S.logs.filter(l=>{const q=new Date(l.t);return q.getFullYear()===y&&q.getMonth()===m}),td=new Date();
  const wk=S.logs.filter(l=>l.t>now()-7*864e5),ms={};for(const l of wk)for(const e of l.ex){const x=info(e.name),n=work(e).length;x.m1.forEach(q=>ms[q]=(ms[q]||0)+n);x.m2.forEach(q=>ms[q]=(ms[q]||0)+n/2)}
  delete ms.cardio;const mx=Math.max(1,...Object.values(ms)),heat={};for(const q in ms)heat[q]=ms[q]/mx;
  const ws=[];for(let i=7;i>=0;i--){const a=mon(now());a.setDate(a.getDate()-7*i);const z=new Date(a);z.setDate(z.getDate()+7);ws.push({a,v:S.logs.filter(l=>l.t>=+a&&l.t<+z).reduce((s,l)=>s+vol(l),0)})}
  const vm=Math.max(1,...ws.map(q=>q.v));
  return `<section class="v"><div class="w"><h1>Fortschritt</h1>
  <div class="sp">${ic('back','cal','Voriger Monat','data-d="-1"')}<b>${d.toLocaleDateString('de-AT',{month:'long',year:'numeric'})}, ${nT.length} ${nT.length===1?'Training':'Trainings'}</b>${calM<0?ic('nx','cal','Nächster Monat','data-d="1"'):'<span class="ic"></span>'}</div>
  <div class="cal">${['Mo','Di','Mi','Do','Fr','Sa','So'].map(q=>`<span>${q}</span>`).join('')}${'<i></i>'.repeat(off)}${Array.from({length:len},(_,i)=>{const l=by[i+1],t=calM===0&&td.getDate()===i+1?'t':'';return l?`<button class="${t}" data-c="${l.c}" data-act="log" data-id="${l.id}" aria-label="${i+1}., ${esc(l.name)}">${i+1}</button>`:`<i class="${t}">${i+1}</i>`}).join('')}</div>
  <h2>Sätze pro Muskel, letzte 7 Tage</h2><div class="mm">${body(heat,'Belastung je Muskel')}<div>${Object.keys(ms).length?Object.entries(ms).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([q,n])=>`<div class="hb"><span>${MUS[q]}</span><u><i style="width:${n/mx*100}%"></i></u><b class="n">${fmt(n)}</b></div>`).join('')+'<p class="mute s" style="margin-top:8px">Unterstützende Muskeln zählen halb.</p>':'<p class="mute">Nach dem nächsten Training färbt sich hier, was du trainiert hast.</p>'}</div></div>
  ${S.logs.length?`<h2>Bewegtes Gewicht pro Woche</h2><div class="vb">${ws.map(q=>`<div><span class="n">${q.v?fmt(Math.round(q.v/100)/10)+' t':''}</span><i style="height:${q.v/vm*100}px"></i><span class="mute n">${q.a.getDate()}.${q.a.getMonth()+1}.</span></div>`).join('')}</div>`:''}
  <h2>Trainings</h2>${S.logs.length?`<ul class="list">${S.logs.slice(0,60).map(l=>`<li><button data-act="log" data-id="${l.id}"><span class="dot" data-c="${l.c}"></span><span style="flex:1"><b>${esc(l.name)}</b><span class="mute s">${mins(l)} Min. · ${sz(nset(l))} · ${fmt(Math.round(vol(l)))} kg</span></span><span class="s">${dstr(l.t)}</span></button></li>`).join('')}</ul>`:'<p class="mute">Noch kein Training eingetragen.</p>'}</div></section>`;
}
function logSheet(id){push(()=>{const l=S.logs.find(x=>x.id===id);if(!l)return {t:'',h:'<p>Nicht mehr vorhanden.</p>'};
  return {t:'Training',h:`<h1>${esc(l.name)}</h1><p class="mute">${dstr(l.t)}, ${mins(l)} Min., ${sz(nset(l))}, ${fmt(Math.round(vol(l)))} kg</p>${l.ex.map((e,i)=>{const k=info(e.name).k;return `<h2 style="font-size:19px">${esc(e.name)}</h2>${e.sets.map((s,j)=>`<div class="st q" style="grid-template-columns:44px 1fr auto 1fr auto"><span class="mute" style="text-align:center">${s.k||j+1}</span><input class="n" data-log="${l.id}" data-i="${i}" data-j="${j}" data-f="w" inputmode="decimal" value="${fmt(s.w).replace(/\s/g,'')}" aria-label="${KL[k][0]}"><span class="s">${KL[k][0]}</span><input class="n" data-log="${l.id}" data-i="${i}" data-j="${j}" data-f="r" inputmode="numeric" value="${s.r}" aria-label="${KL[k][1]}"><span class="s">${KL[k][1]}</span></div>`).join('')}`}).join('')}
  <div class="row" style="margin-top:24px"><button class="btn" data-act="again" data-id="${l.id}">Nochmal trainieren</button><button class="btn l" data-act="dellog" data-id="${l.id}">Löschen</button></div>`}})}

/* ---------- Plan ---------- */
let gen=null;
function vPlan(){
  const P=S.plan;gen=gen||{tpl:TPL[P.tpl]?P.tpl:'ppl',goal:P.goal||'hyp',freq:P.freq};const T=TPL[gen.tpl];if(!T.f.includes(gen.freq))gen.freq=T.f[1];
  const sg=(act,A,v)=>`<div class="seg">${A.map(([k,n])=>`<button data-act="${act}" data-k="${k}" aria-pressed="${k==v}">${n}</button>`).join('')}</div>`;
  return `<section class="v"><div class="w"><h1>Dein Plan</h1>
  <ul class="list">${P.days.map(d=>`<li><button data-act="editday" data-id="${d.id}"><span class="dot" data-c="${d.c}"></span><span style="flex:1"><b>${esc(d.name)}</b><span class="mute s">${d.ex.map(e=>esc(e.name)).join(', ')||'Noch leer'}</span></span><span class="e s">${est(d)} Min.</span></button></li>`).join('')}</ul>
  <button class="btn l" style="margin-top:14px" data-act="addday">Trainingstag hinzufügen</button>
  <h2>Trainings pro Woche</h2>${sg('freq',(TPL[P.tpl]?TPL[P.tpl].f:[2,3,4,5,6]).map(n=>[n,n+'×']),P.freq)}
  <p class="mute s" style="margin-top:10px">Die Tage laufen der Reihe nach durch, egal an welchem Wochentag du gehst.${P.tpl==='ppl'?(P.freq==6?' Bei 6× trainierst du jeden Muskel zweimal pro Woche.':` Bei ${P.freq}× startet die nächste Woche dort, wo du aufgehört hast.`):''}</p>
  <h2>Neuen Plan erstellen</h2>${sg('gt',Object.entries(TPL).map(([k,t])=>[k,t.n]),gen.tpl)}<div style="height:10px"></div>${sg('gg',Object.entries(GOALS).map(([k,g])=>[k,g.n]),gen.goal)}<p class="mute s" style="margin:10px 0 14px">${GOALS[gen.goal].d}</p>
  <div class="row"><button class="btn" data-act="gen">Plan ersetzen</button>${S.old?'<button class="btn l" data-act="oldplan">Vorigen Plan zurückholen</button>':''}</div>
  <h2>Einstellungen</h2>
  <label class="opt">Ton am Ende der Pause<input type="checkbox" data-set="snd" ${S.set.snd?'checked':''}></label>
  <label class="opt">Vibration (nur Android)<input type="checkbox" data-set="vib" ${S.set.vib?'checked':''}></label>
  <label class="opt">Bildschirm im Training anlassen<input type="checkbox" data-set="wl" ${S.set.wl?'checked':''}></label>
  <label class="opt">Gewicht der Langhantel in kg<input type="text" inputmode="decimal" data-set="bar" value="${fmt(S.set.bar)}"></label>
  <h2>Backup</h2><p class="mute s" style="margin-bottom:12px">Alles liegt nur auf diesem Gerät. Kopiere ab und zu ein Backup in deine Notizen.</p><div class="row"><button class="btn l" data-act="exp">Backup kopieren</button><button class="btn l" data-act="imp">Backup einspielen</button></div></div></section>`;
}
function daySheet(id){push(()=>{const d=dayOf(id);if(!d)return {t:'',h:''};return {t:'Tag bearbeiten',h:`<input class="fi" data-dn="${id}" value="${esc(d.name)}" maxlength="24" aria-label="Name des Tages" style="font-weight:800;font-size:22px">
  <div class="seg" style="margin:10px 0 6px">${[['push','Rot'],['pull','Blau'],['legs','Gelb'],['full','Grün']].map(([c,n])=>`<button data-c="${c}" data-act="dc" data-id="${id}" data-k="${c}" aria-pressed="${d.c===c}" style="${d.c===c?'background:var(--f);color:var(--on)':''}">${n}</button>`).join('')}</div>
  ${d.ex.map((e,i)=>{const k=info(e.name).k,A=`data-id="${id}" data-i="${i}"`,f=(l,q)=>`<label>${l}<input class="n" inputmode="decimal" data-ef="${q}" ${A} value="${fmt(e[q])}"></label>`;return `<div style="border-bottom:1px solid var(--line)"><div class="sp" style="min-height:58px"><b style="flex:1;overflow-wrap:anywhere">${esc(e.name)}</b><span style="display:flex">${i?ic('up','eup','Nach oben',A):''}${ic('swap','eswap','Tauschen',A)}${ic('x','erm','Entfernen',A)}</span></div><div class="cf">${f('Sätze','sets')}${f(KL[k][1]+' von','lo')}${f('bis','hi')}${f('Pause s','rest')}${f('+ kg','step')}</div></div>`}).join('')}
  <div class="row" style="margin-top:18px"><button class="btn" data-act="eadd" data-id="${id}">Übung hinzufügen</button>${S.plan.days.length>1?`<button class="btn l" data-act="delday" data-id="${id}">Tag löschen</button>`:''}</div>`}})}

/* ---------- Rendern ---------- */
function push(fn){fn.y=0;const t=sheets[sheets.length-1];if(t)t.y=$('sheet').scrollTop;sheets.push(fn);render();$('sheet').scrollTop=0;$('sheet').focus({preventScroll:true})}
function pop(){sheets.pop();render();const t=sheets[sheets.length-1];if(t)$('sheet').scrollTop=t.y||0}
function render(){
  const run=S.run&&open&&tab==='start';
  $('app').innerHTML=run?vRun():({start:vStart,lib:vLib,prog:vProg,plan:vPlan})[tab]();
  $('nav').hidden=run;document.querySelectorAll('nav [data-v]').forEach(b=>b.dataset.v===tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  if(run)dock();vFocus();mini();tickUi();
  const s=$('sheet'),f=sheets[sheets.length-1];s.hidden=!f;document.documentElement.style.overflow=f||focus?'hidden':'';
  if(f){const r=f(),y=s.scrollTop;s.innerHTML=`<div class="w"><div class="sh sp">${ic(sheets.length>1?'back':'x','close','Schließen')}<b>${r.t}</b><span class="ic"></span></div>${r.h}</div>`;s.scrollTop=y;chart()}else s.innerHTML='';
}
const relist=()=>{const o=$('sheet').querySelector('#ll')||$('ll');if(o)o.innerHTML=libList(libCb,libPat)};

const A={
 tab(b){tab=b.dataset.v;sheets=[];if(tab==='start')open=!S.run||open;if(tab==='lib')Object.assign(lf,{q:'',g:'',e:''});render();scrollTo(0,0)},
 resume(){tab='start';open=true;sheets=[];render()},min(){open=false;render();scrollTo(0,0)},
 pick(b){pick=b.dataset.id;const y=scrollY;render();scrollTo(0,y)},
 go(b){if(S.run){open=true;render();return}begin(dayOf(b.dataset.id))},
 empty(){if(S.run){toast('Beende zuerst das laufende Training');return}begin({id:'frei',name:'Freies Training',c:'full',ex:[]})},
 cur(b){S.run.cur=+b.dataset.i;save();render();const c=$('cur');if(c)scrollTo({top:c.offsetTop-90})},
 check(b){check(+b.dataset.j)},
 st(b){const e=S.run.ex[S.run.cur],j=act();if(j<0)return;setVal(e,j,b.dataset.f,Math.max(0,+((e.rows[j][b.dataset.f]||0)+ +b.dataset.d).toFixed(2)));save();const y=scrollY;render();scrollTo(0,y);const f=document.querySelector((focus?'#focus ':'#cur ')+`[data-act=st][data-f=${b.dataset.f}][data-d="${b.dataset.d}"]`);if(f)f.focus({preventScroll:true})},
 kind(b){const r=S.run.ex[S.run.cur].rows[+b.dataset.j];r.k={'':'W',W:'D',D:''}[r.k];save();render();toast({'':'Arbeitssatz',W:'Aufwärmsatz, zählt nicht zur Statistik',D:'Dropsatz'}[r.k])},
 addset(){const e=S.run.ex[S.run.cur],l=e.rows[e.rows.length-1];e.rows.push({w:l?l.w:null,r:l?l.r:e.lo,k:'',ok:false});save();render()},
 delset(){const e=S.run.ex[S.run.cur],r=e.rows.pop();save();render();toast('Satz entfernt',()=>e.rows.push(r))},
 rt(b){const R=S.run;R.end=Math.max(now(),R.end+b.dataset.d*1e3);R.rest=Math.max(R.rest,(R.end-now())/1e3);save();tickUi()},
 rs(){S.run.end=0;save();dock();vFocus()},
 focus(){focus=true;audio();render()},unfocus(){focus=false;render()},
 ftap(){if(now()-lastTap<700)return;lastTap=now();if(S.run.end){A.rs();return}const a=act();if(a>=0)check(a);else{focus=false;finish()}},
 finish(){finish()},
 undofin(){const R=sheets[0]&&sheets[0].run;if(R){S.logs.shift();S.run=R;open=true;sheets=[];save();render();wake()}},
 cancel(){const R=S.run;S.run=null;save();render();toast('Training verworfen',()=>{S.run=R;open=true;tab='start'})},
 addex(){picker('Übung hinzufügen',n=>{const R=S.run;R.ex.push(mkRun(mkEx(n,S.plan.goal||'hyp')));if(fin(R.ex[R.cur])||!R.ex[R.cur].rows.some(r=>!r.ok))R.cur=R.ex.length-1})},
 swap(b){const i=+b.dataset.i,e=S.run.ex[i];if(e.rows.some(r=>r.ok)){toast('Hier sind schon Sätze abgehakt. Füge die Alternative als neue Übung hinzu.');return}
  picker('Tauschen, nur heute',n=>{S.run.ex[i]=mkRun({...mkEx(n,S.plan.goal||'hyp'),sets:e.sets})},info(e.name).pat)},
 menu(b){const i=+b.dataset.i;push(()=>{const e=S.run&&S.run.ex[i];if(!e)return {t:'',h:''};const q=(a,t)=>`<li><button data-act="${a}" data-i="${i}" data-n="${esc(e.name)}"><b>${t}</b></button></li>`;return {t:'Übung',h:`<h1>${esc(e.name)}</h1><ul class="list">${info(e.name).k==='w'?q('warm','Aufwärmsätze berechnen'):''}${q('detail','Verlauf und Notiz')}${q('mswap','Übung tauschen')}${i?q('mup','Nach oben schieben'):''}${q('mrm','Aus diesem Training entfernen')}</ul>`}})},
 mswap(b){sheets.pop();A.swap(b)},
 mup(b){const R=S.run,i=+b.dataset.i;[R.ex[i-1],R.ex[i]]=[R.ex[i],R.ex[i-1]];if(R.cur===i)R.cur=i-1;else if(R.cur===i-1)R.cur=i;save();pop()},
 mrm(b){const R=S.run,i=+b.dataset.i,oc=R.cur,e=R.ex.splice(i,1)[0];if(R.cur>i||R.cur>=R.ex.length)R.cur=Math.max(0,R.cur-1);save();pop();toast(e.name+' entfernt',()=>{R.ex.splice(i,0,e);R.cur=oc})},
 warm(b){const e=S.run.ex[+b.dataset.i],r=e.rows.find(r=>r.k!=='W'&&!r.ok),L=info(e.name).e==='L';if(!r||!r.w){toast('Stell zuerst das Arbeitsgewicht ein');return}
  if(e.rows.some(r=>r.k==='W')){toast('Aufwärmsätze sind schon drin');return}const st=L?2.5:e.step,seen=new Set(),W=[];
  for(const [p,n] of [[.5,8],[.7,5],[.85,3]]){const w=Math.max(L?S.set.bar:0,Math.round(r.w*p/st)*st);if(w<r.w&&w>0&&!seen.has(w)){seen.add(w);W.push({w,r:n,k:'W',ok:false})}}
  if(!W.length){toast('Das Gewicht ist so leicht, dass kein Aufwärmsatz nötig ist');return}
  e.rows.splice(e.rows.indexOf(r),0,...W);S.run.cur=+b.dataset.i;save();pop()},
 detail(b){detail(b.dataset.n)},close(){pop()},
 lg(b){lf.g=b.dataset.g;press(b);relist()},le(b){lf.e=b.dataset.e;press(b);relist()},
 choose(b){const f=picker.fn;sheets.pop();f(b.dataset.n);save();render()},
 met(b){metric=b.dataset.m;render()},
 toplan(b){const n=b.dataset.n;push(()=>({t:'Zu welchem Tag?',h:`<h1>${esc(n)}</h1><ul class="list">${S.plan.days.map(d=>`<li><button data-act="today" data-id="${d.id}" data-n="${esc(n)}"><span class="dot" data-c="${d.c}"></span><b style="flex:1">${esc(d.name)}</b><span class="mute s">${d.ex.length} Übungen</span></button></li>`).join('')}</ul>`}))},
 today(b){const d=dayOf(b.dataset.id),e=mkEx(b.dataset.n,S.plan.goal||'hyp');d.ex.push(e);save();pop();toast(`Zu ${d.name} hinzugefügt`,()=>{d.ex=d.ex.filter(x=>x!==e)})},
 newex(){push(()=>({t:'Eigene Übung',h:`<h1>Eigene Übung</h1><form id="nf"><input class="fi" id="nn" placeholder="Name" aria-label="Name" maxlength="50" required value="${esc(lf.q)}"><h2>Hauptmuskel</h2><select class="fi" id="nm" aria-label="Hauptmuskel">${Object.entries(MUS).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select><h2>Gerät</h2><select class="fi" id="ne" aria-label="Gerät">${Object.entries(EQ).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select><h2>Eingabe</h2><select class="fi" id="nk" aria-label="Art der Eingabe"><option value="w">Gewicht und Wiederholungen</option><option value="b">Wiederholungen, Zusatzgewicht optional</option><option value="t">Sekunden halten</option><option value="c">Minuten und Kilometer</option></select><button class="btn" style="margin-top:22px;width:100%">Übung speichern</button></form>`}))},
 delcust(b){const i=S.custom.findIndex(x=>x.n===b.dataset.n),x=S.custom.splice(i,1)[0];save();pop();toast(x.n+' gelöscht',()=>S.custom.splice(i,0,x))},
 cal(b){calM=Math.min(0,calM+ +b.dataset.d);const y=scrollY;render();scrollTo(0,y)},
 log(b){logSheet(b.dataset.id)},
 dellog(b){const i=S.logs.findIndex(l=>l.id===b.dataset.id),l=S.logs.splice(i,1)[0];save();pop();toast('Training gelöscht',()=>S.logs.splice(i,0,l))},
 again(b){if(S.run){toast('Beende zuerst das laufende Training');return}const l=S.logs.find(l=>l.id===b.dataset.id),d=dayOf(l.day);sheets=[];tab='start';begin({id:l.day,name:l.name,c:l.c,ex:l.ex.map(e=>(d&&d.ex.find(x=>x.name===e.name))||{...mkEx(e.name,S.plan.goal||'hyp'),sets:Math.max(1,work(e).length)})})},
 editday(b){daySheet(b.dataset.id)},
 addday(){const d={id:uid(),name:'Neuer Tag',c:'full',ex:[]};S.plan.days.push(d);save();daySheet(d.id)},
 delday(b){const P=S.plan,i=P.days.findIndex(d=>d.id===b.dataset.id),d=P.days.splice(i,1)[0];save();pop();toast(d.name+' gelöscht',()=>P.days.splice(i,0,d))},
 dc(b){dayOf(b.dataset.id).c=b.dataset.k;save();render()},
 eup(b){const L=dayOf(b.dataset.id).ex,i=+b.dataset.i;[L[i-1],L[i]]=[L[i],L[i-1]];save();render()},
 erm(b){const L=dayOf(b.dataset.id).ex,i=+b.dataset.i,e=L.splice(i,1)[0];save();render();toast(e.name+' entfernt',()=>L.splice(i,0,e))},
 eswap(b){const L=dayOf(b.dataset.id).ex,i=+b.dataset.i;picker('Übung tauschen',n=>{L[i]={...mkEx(n,S.plan.goal||'hyp'),sets:L[i].sets}},info(L[i].name).pat)},
 eadd(b){const d=dayOf(b.dataset.id);picker('Übung hinzufügen',n=>d.ex.push(mkEx(n,S.plan.goal||'hyp')))},
 freq(b){S.plan.freq=+b.dataset.k;if(gen)gen.freq=S.plan.freq;save();keep()},
 gt(b){gen.tpl=b.dataset.k;keep()},gg(b){gen.goal=b.dataset.k;keep()},
 gen(){const o=S.old,p=S.plan;S.old=p;S.plan=genPlan(gen.tpl,gen.goal,gen.freq);pick=null;save();render();scrollTo(0,0);toast('Neuer Plan, dein Verlauf bleibt',()=>{S.plan=p;S.old=o})},
 oldplan(){const p=S.plan;S.plan=S.old;S.old=p;gen=null;pick=null;save();render();scrollTo(0,0);toast('Voriger Plan ist wieder aktiv')},
 exp(){const t=JSON.stringify({...S,run:null});const show=()=>push(()=>({t:'Backup',h:`<h1>Backup</h1><p>Kopieren ging nicht automatisch. Markiere den Text und kopiere ihn.</p><textarea class="fi" readonly style="margin-top:12px;min-height:50vh">${esc(t)}</textarea>`}));try{navigator.clipboard.writeText(t).then(()=>toast('Backup kopiert'),show)}catch(e){show()}},
 imp(){push(()=>({t:'Backup',h:`<h1>Backup einspielen</h1><p>Ersetzt Plan und Verlauf auf diesem Gerät.</p><textarea class="fi" id="ib" style="margin:12px 0;min-height:40vh" aria-label="Backup-Text" placeholder="Backup-Text hier einfügen"></textarea><button class="btn" data-act="doimp">Einspielen</button>`}))},
 doimp(){let n;try{const d=JSON.parse($('ib').value);if(!d.plan||!Array.isArray(d.logs)||!d.logs.every(l=>l.t&&Array.isArray(l.ex)))throw 0;n=norm(d)}catch(e){toast('Das ist kein gültiges Backup');return}const o=S;S=n;gen=null;save();pop();toast('Backup eingespielt',()=>{S=o})}
};
const keep=()=>{const y=scrollY;render();scrollTo(0,y)};
const press=b=>b.parentElement.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===b));
/* Gewicht gilt auch für die folgenden offenen Sätze, solange sie denselben Wert hatten */
function setVal(e,j,f,v){const o=e.rows[j][f],k=e.rows[j].k;e.rows.forEach((r,i)=>{if(i===j||(i>j&&f==='w'&&!r.ok&&r.k===k&&r.w===o))r[f]=v})}

document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(b&&A[b.dataset.act])A[b.dataset.act](b)});
document.addEventListener('input',ev=>{const t=ev.target;
  if(t.id==='q'){lf.q=t.value;relist()}
  if(t.id==='note'){const v=t.value.trim();if(v)S.notes[t.dataset.n]=v;else delete S.notes[t.dataset.n];save()}
  if(t.dataset.dn&&t.value.trim()){dayOf(t.dataset.dn).name=t.value.trim();save()}
});
document.addEventListener('focusin',ev=>{if(ev.target.matches('.st input,.cf input'))ev.target.select()});
document.addEventListener('change',ev=>{const t=ev.target,d=t.dataset;
  if(d.set){if(d.set==='bar'){const v=num(t.value);if(v!=null)S.set.bar=v}else S.set[d.set]=t.checked;save();if(d.set==='snd'&&t.checked){audio();beep()}return}
  if(d.ef){const e=dayOf(d.id).ex[+d.i],v=num(t.value);if(v!=null&&(v>0||d.ef==='rest')){e[d.ef]=d.ef==='step'?v:Math.min(d.ef==='sets'?20:3600,Math.max(d.ef==='rest'?0:1,Math.round(v)));if(e.lo>e.hi)d.ef==='lo'?e.hi=e.lo:e.lo=e.hi}save();setTimeout(render,0);return}
  if(d.log){const s=S.logs.find(l=>l.id===d.log).ex[+d.i].sets[+d.j],v=num(t.value);if(v!=null)s[d.f]=d.f==='r'?Math.round(v):v;t.value=fmt(s[d.f]).replace(/\s/g,'');save();return}
  if(t.closest('.st')&&S.run){const e=S.run.ex[S.run.cur],v=num(t.value);if(v!=null)setVal(e,+d.j,d.f,d.f==='r'?Math.round(v):v);save();
    /* Felder an Ort und Stelle aktualisieren, damit ein Tipp auf „Satz fertig“ nicht verloren geht */
    document.querySelectorAll('#cur .st input').forEach(q=>{const x=e.rows[+q.dataset.j][q.dataset.f];q.value=x==null?'':fmt(x).replace(/\s/g,'')});
    const j=act();if(j>=0){const X=document.querySelectorAll('#cur .stp .x');X[0].textContent=fmt(e.rows[j].w);X[1].textContent=e.rows[j].r;const p=document.querySelector('#cur .pl'),h=info(e.name).e==='L'?plates(e.rows[j].w):'';if(p)p.outerHTML=h;else if(h)document.querySelector('#cur .big').insertAdjacentHTML('afterend',h);
      const m=document.querySelector('#dock .go small');if(m)m.textContent=e.rows[j].w==null?'Erst Gewicht einstellen':e.name+', '+sTxt(e.rows[j],info(e.name).k)}}
});
document.addEventListener('submit',ev=>{ev.preventDefault();if(ev.target.id!=='nf')return;const n=$('nn').value.trim();if(!n)return;if(all().some(x=>x.n.toLowerCase()===n.toLowerCase())){toast('Diese Übung gibt es schon');return}
  S.custom.push({n,g:'Eigene',pat:'',e:$('ne').value,k:$('nk').value,comp:false,m1:[$('nm').value],m2:[]});save();pop();Object.assign(lf,{q:'',g:'',e:''});render();toast(n+' gespeichert')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(focus)A.unfocus();else if(sheets.length)pop()}if(e.key==='Enter'&&e.target.matches('.st input,.cf input'))e.target.blur()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.run){wake();tickUi()}});
let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;chart()}});
save();render();if(S.run)wake();
try{if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}
}
