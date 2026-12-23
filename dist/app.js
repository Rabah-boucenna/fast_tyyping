const $=id=>document.getElementById(id);
const paths={
 keyboard:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8"/>',
 chart:'<path d="M4 20V10m7 10V4m7 16v-7" stroke-width="2.5"/>',
 mute:'<path d="M11 4 5 9H2v6h3l6 5zM16 9l6 6m0-6-6 6"/>',
 sound:'<path d="M11 4 5 9H2v6h3l6 5zM15 8q4 4 0 8m3-11q7 7 0 14"/>',
 settings:'<path d="M10 2h4l.7 2.5 2.1 1.2 2.6-.5 2 3.5-1.8 2v2.6l1.8 2-2 3.5-2.6-.5-2.1 1.2L14 22h-4l-.7-2.5-2.1-1.2-2.6.5-2-3.5 1.8-2v-2.6l-1.8-2 2-3.5 2.6.5 2.1-1.2z"/><circle cx="12" cy="12" r="3.4"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
 shine:'<path d="M10 3c1.3 7 2.5 8.5 9 10-6.5 1.2-7.7 2.6-9 9-1.2-6.4-2.7-7.8-9-9 6.3-1.5 7.8-3 9-10ZM19 2v6m3-3h-6"/>',
 type:'<path d="M4 8V5h16v3M12 5v15m-4 0h8"/>',
 quote:'<path d="M4 6h6v7q0 5-6 6l3-6H4zM15 6h6v7q0 5-6 6l3-6h-3z"/>',
 timer:'<circle cx="12" cy="14" r="8"/><path d="M10 2h4m-2 4V2m0 12 3-3m3-3 2-2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 speed:'<path d="M3 18a10 10 0 1 1 18 0H3ZM12 14l5-5M6 12h.6M10 8l.25.7"/><circle cx="12" cy="14" r="1"/>',
 target:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.5"/>',
 restart:'<path d="M3 4v6h6M3.5 10a8.6 8.6 0 1 1 .9 6"/>',
 focus:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M4 15v5h5"/>',
 exit:'<path d="M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9h.01"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 hand:'<path d="M8 12V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7c0 4-2 7-7 7-4 0-5-1-7-4l-3-5q0-3 3-1l2 2z"/>'
};
function icon(name){return '<svg aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">'+paths[name]+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
function iconButton(el,name,title){
 el.innerHTML=icon(name);el.title=title;el.setAttribute('aria-label',title);
}
function dayString(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const now=new Date(), key='keyflow-v1';
let data={base:40,aim:100,date:dayString(new Date(now.getFullYear(),now.getMonth()+1,0)),strict:true,keys:true,sound:false,duration:30,mode:'adaptive',profile:{},history:[]};
try{Object.assign(data,JSON.parse(localStorage.getItem(key)||'{}'))}catch{$('storageNotice').hidden=false}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{$('storageNotice').hidden=false}}
function goal(){
 let recent=data.history.slice(-5);
 let speed=recent.length?Math.round(recent.reduce((a,b)=>a+b.wpm,0)/recent.length):data.base;
 $('target').textContent=data.aim+' WPM';
 $('current').textContent=speed+' WPM';
 $('current').title=recent.length?'Average of your last '+recent.length+' rounds':'Starting speed';
 $('fill').style.width=Math.min(100,speed/data.aim*100)+'%';
 let days=Math.round((Date.parse(data.date)-Date.parse(dayString(new Date())))/86400000);
 $('remaining').textContent=speed>=data.aim?'Goal reached':days<0?'Goal date passed':days===0?'Last day':days+' day'+(days===1?'':'s')+' left';
 $('deadline').title='Goal date · '+data.date;
}
let audio;
function tick(good=true){
 if(!data.sound)return;
 try{
 audio??=new AudioContext();if(audio.state==='suspended')audio.resume();
 const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime;
 osc.type=good?'sine':'triangle';osc.frequency.setValueAtTime(good?675:160,t);
 osc.frequency.exponentialRampToValueAtTime(good?260:95,t+.035);gain.gain.setValueAtTime(.065,t);
 gain.gain.exponentialRampToValueAtTime(.0001,t+(good?.042:.11));osc.connect(gain);gain.connect(audio.destination);osc.start();osc.stop(t+.115);
 }catch{}
}
function sound(){iconButton($('sound'),data.sound?'sound':'mute',data.sound?'Mute key sounds':'Enable key sounds')}
$('sound').onclick=()=>{data.sound=!data.sound;sound();save();tick();resumeTyping()};
let text,letters,round,clockId,focused=false,inProgress=false,drill=[],start=0,visibleOffset=0;
const entry=$('entry'),promptEl=$('prompt');
const fingers=['Left pinky','Left ring finger','Left middle finger','Left index finger','Right index finger','Right middle finger','Right ring finger','Right pinky'];
const groups=['qaz','wsx','edc','rfvtgb','yhnujm','ik,','ol.',"p;'/"];
const keys={};
function keyboard(){
 $('board').replaceChildren();
 for(let row of (data.mode==='quotes'?['qwertyuiop',"asdfghjkl;'",'⇧zxcvbnm,./⇧',' ']:['qwertyuiop','asdfghjkl','zxcvbnm',' '])){
   let line=document.createElement('div');line.className='row';
   for(let c of row){
     const el=document.createElement('div');
     el.textContent=c===' '?'Space':c.toUpperCase();
     el.className='key'+(c===' '?' space':c==='⇧'?' shift':'fj'.includes(c)?' home':'');
     keys[c==='⇧'&&line.childNodes.length?'rightShift':c]=el;line.append(el);
   }
   $('board').append(line)
 }
}
function guide(){
 $('guide').hidden=!data.keys||round.ended;$('toggleGuide').querySelector('span').textContent=data.keys?'Hide keyboard':'Show keyboard';
 if($('guide').hidden)return;
 $('board').querySelectorAll('.next').forEach(k=>k.classList.remove('next'));
 let c=text[round.pos],key=c==='?'?'/':c.toLowerCase(),idx=groups.findIndex(g=>g.includes(key));
 keys[key]?.classList.add('next');
 let msg=c===' '?'Either thumb':fingers[idx]||'';
 if(c!==key){let left=idx>=4;keys[left?'⇧':'rightShift'].classList.add('next');msg+=(left?' + left Shift':' + right Shift')}
 $('finger').innerHTML=icon('hand')+msg;
}
function markKey(c,ok){
 let el=keys[c==='?'?'/':c.toLowerCase()];if(!el)return;
 el.classList.remove('hit','missed');el.classList.add(ok?'hit':'missed');
 clearTimeout(el.flash);el.flash=setTimeout(()=>el.classList.remove('hit','missed'),110)
}
function selectControls(){
 for(let el of $('modes').children)el.setAttribute('aria-pressed',el.dataset.mode===data.mode);
 for(let el of $('times').querySelectorAll('button'))el.setAttribute('aria-pressed',+el.dataset.time===data.duration);
}
function startRound(targets=[],fresh=false){
 clearInterval(clockId);start=0;drill=targets;
 round={pos:0,attempts:0,correct:0,hits:0,errors:{},ended:false,profile:{...data.profile}};
 $('results').hidden=true;$('session').hidden=false;
 $('session').classList.remove('running');
 entry.value='';selectControls();keyboard();
 text=Training.generate(data.mode,data.profile,targets,fresh);
 letters=[];promptEl.replaceChildren();visibleOffset=0;promptEl.style.top='0';
 appendWords();stats(0);hint();position();guide();
}
function appendWords(){
 const end=text.indexOf(' ',letters.length+520);
 const until=end===-1?text.length:end+1;
 const fragment=document.createDocumentFragment();
 while(letters.length<until){
   let word=document.createElement('span');word.className='word';
   while(letters.length<until){
     let c=text[letters.length],span=document.createElement('span');
     span.textContent=c;letters.push(span);word.append(span);if(c===' ')break;
   }
   fragment.append(word);
 }
 promptEl.append(fragment)
}
function position(){
 if(!letters||round.ended||inProgress)return;
 if(letters.length-round.pos<220&&letters.length<text.length)appendWords();
 const current=letters[round.pos],top=current.offsetTop,line=current.offsetHeight;
 const height=parseFloat(getComputedStyle(promptEl).lineHeight);
 visibleOffset=Math.max(0,Math.round(top/height)-1)*height;
 promptEl.style.top=-visibleOffset+'px';
 $('caret').style.left=(current.offsetLeft+promptEl.offsetLeft-1.5)+'px';
 $('caret').style.top=(top-visibleOffset+(line-$('caret').offsetHeight)/2)+'px';
 const word=current.parentNode.textContent.trim();
 if($('readword').textContent!==word)$('readword').textContent=word;
}
function hint(){
 let focus=drill.length?drill:Training.rank(data.profile).slice(0,3);
 let msg=!start?'Start typing to begin':data.mode==='adaptive'&&focus.length?'Practicing '+focus.join(' · '):'Keep a steady rhythm';
 if(drill.length&&!start)msg='Practice '+drill.map(label).join(' · ')+' — start typing to begin';
 $('hint').innerHTML=icon(!start?'keyboard':'shine');$('hint').append(msg);
}
function stats(t){
 const s=Training.metrics(round.correct,round.attempts,round.hits,t);
 $('speed').textContent=t>=1?s.wpm:0;$('accuracy').textContent=s.acc+'%';$('clock').textContent=Math.max(0,Math.ceil(data.duration-t));
 return s;
}
function update(){
 if(!start||round.ended)return;
 let t=(performance.now()-start)/1000;
 if(t>=data.duration)finish();else stats(t);
}
function canType(){return !inProgress&&!round.ended&&!document.querySelector('dialog[open]')}
function resumeTyping(){if(canType()&&matchMedia('(pointer:fine)').matches)entry.focus({preventScroll:true})}
function type(c){
 if(!canType())return;
 if(start&&performance.now()-start>=data.duration*1000){finish();return}
 let i=round.pos,el=letters[i];
 if(c==='Backspace'){
   if(el.classList.contains('wrong'))el.className='';
   else if(i>0){
     el=letters[--round.pos];
     if(el.classList.contains('right'))round.correct--;
     el.className='';
   }
   update();position();guide();return;
 }
 if(c.length!==1)return;
 if(!start){start=performance.now();clockId=setInterval(update,80);$('session').classList.add('running');hint()}
 const ok=c===text[i];round.attempts++;if(ok)round.hits++;
 Training.record(round.profile,round.errors,text,i,ok);
 tick(ok);markKey(c,ok);el.className=ok?'right':'wrong';
 if(ok)round.correct++;
 if(ok||!data.strict)round.pos++;
 if(round.pos===text.length){finish();return}
 update();position();guide();
}
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||inProgress||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='Escape'){e.preventDefault();startRound(drill);resumeTyping();return}
 if(round.ended||e.isComposing||e.key==='Process'||e.key==='Unidentified')return;
 if(e.target.tagName==='BUTTON'&&(e.key===' '||e.key==='Enter'))return;
 if(e.key==='Backspace'||e.key.length===1){
   e.preventDefault();if(e.repeat&&e.key!=='Backspace')return;
   if(e.target!==entry)resumeTyping();type(e.key);
 }
});
entry.addEventListener('beforeinput',e=>{
 if(e.cancelable)e.preventDefault();
 if(e.inputType==='deleteContentBackward')type('Backspace');
 else if(e.inputType==='insertText'&&e.data?.length===1)type(e.data);
});
entry.addEventListener('input',()=>entry.value='');
for(let event of ['paste','drop'])entry.addEventListener(event,e=>e.preventDefault());
window.addEventListener('resize',()=>requestAnimationFrame(position));
document.fonts.ready.then(()=>position());
$('hint').onclick=()=>entry.focus({preventScroll:true});
function focusMode(value){
 focused=value;document.body.classList.toggle('focus',value);
 iconButton($('focus'),value?'exit':'focus',value?'Exit focus mode':'Focus mode');
 position();
}
$('focus').onclick=()=>{focusMode(!focused);resumeTyping()};
$('restart').onclick=()=>{startRound(drill);resumeTyping()};
$('toggleGuide').onclick=()=>{data.keys=!data.keys;save();guide();resumeTyping()};
$('modes').onclick=e=>{
 const mode=e.target.closest('button')?.dataset.mode;
 if(!mode||(mode===data.mode&&!drill.length))return;
 data.mode=mode;save();startRound();resumeTyping();
};
$('times').onclick=e=>{
 const duration=Number(e.target.closest('button')?.dataset.time);
 if(!duration||duration===data.duration)return;
 data.duration=duration;save();startRound(drill);resumeTyping();
};
