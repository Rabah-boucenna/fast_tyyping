function label(k){return k===' '?'Space':k.replace(/[^a-z.,'?]/g,'')}
function chips(errors){
 return '<div class="chips">'+Object.entries(errors).sort((a,b)=>b[1]-a[1]).slice(0,7)
 .map(([k,n])=>'<span class="chip">'+label(k)+' <small>× '+n+'</small></span>').join('')+'</div>'
}
function summary(items){
 return '<div class="stats">'+items.map(([label,v])=>'<div><span>'+label+'</span><b>'+v+'</b></div>').join('')+'</div>'
}
function finish(){
 clearInterval(clockId);round.ended=true;entry.blur();
 const result=stats(data.duration);
 const record={...result,at:Date.now(),duration:data.duration,mode:data.mode,errors:round.errors,misses:round.attempts-round.hits};
 data.history.push(record);
 data.profile=round.profile;save();goal();
 $('session').hidden=true;$('guide').hidden=true;$('results').hidden=false;
 if(focused)focusMode(false);
 let targets=Object.keys(round.errors).filter(k=>/^[a-z]+$/.test(k)).sort((a,b)=>(round.errors[b]-round.errors[a])||(b.length-a.length)).slice(0,5);
 let quoteDrill=!targets.length&&Object.keys(round.errors).some(k=>k!==' ');
 if(!targets.length)targets=Object.keys(round.errors);
 let info=record.misses?'<h3>Missed keys and pairs</h3>'+chips(round.errors)+'<p>'+(quoteDrill?'Practice these marks in more sentences.':'Practice these movements in new words.')+'</p>':'<h3>Perfect accuracy</h3><p>Try a slightly quicker pace while keeping your hands relaxed.</p>';
 $('results').innerHTML='<h2>Round complete</h2>'+summary([['Speed',result.wpm+' WPM'],['Accuracy',result.acc+'%'],['Mistakes',record.misses]])+info+
 '<div class="buttons">'+(targets.length?'<button class="primary" id="fix">Practice mistakes</button>':'')+'<button id="again" class="'+(targets.length?'secondary':'primary')+'">Next round</button></div>';
 if(targets.length)$('fix').onclick=()=>{data.mode=quoteDrill?'quotes':'adaptive';save();startRound(targets);resumeTyping()};
 $('again').onclick=()=>{startRound();resumeTyping()};
 if(!document.querySelector('dialog[open]')&&!inProgress)$('results').querySelector('button').focus({preventScroll:true});
}
function chart(history){
 const last=history.slice(-15);
 const values=[history.length>15?history.at(-16).wpm:data.base,...last.map(r=>r.wpm)];
 const max=Math.max(data.aim,...values)*1.16;
 const w=Math.max(245,$('history').clientWidth*.91),y=v=>164-v/max*150;
 const points=values.map((v,i)=>[12+i*(w-30)/(values.length-1),y(v)]);
 return '<svg class="chart" viewBox="0 0 '+w+' 190" role="img" aria-label="Speed by round in WPM, '+values.join(', ')+'"><defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#ffca58" stop-opacity=".2"/><stop offset="1" stop-color="#ffca58" stop-opacity="0"/></linearGradient></defs>'+
 '<path d="M10 '+y(data.aim)+'H'+(w-8)+'" stroke="#826839" stroke-dasharray="5 5"/><text x="10" y="'+(y(data.aim)-9)+'">Goal '+data.aim+'</text>'+
 '<path d="M'+points.join(' L')+'V164H12Z" fill="url(#shade)"/><polyline points="'+points.join(' ')+'" stroke="#ffca58" stroke-width="2.4" fill="none"/>'+
 points.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#ffca58"><title>'+values[i]+' WPM</title></circle>').join('')+
 '<text x="10" y="185">'+(history.length>15?'Round '+(history.length-15):'Start')+'</text><text x="'+(w-8)+'" y="185" text-anchor="end">Latest · '+values.at(-1)+' WPM</text></svg>';
}
function historyPage(){
 const h=data.history,el=$('history');
 if(!h.length){
 el.innerHTML='<div class="panel"><h2>Your progress</h2><p>Starting at '+data.base+' WPM. Complete a round to see your speed chart, accuracy, and the keys that need practice.</p><button class="primary" id="begin">Start practicing</button></div>';
 $('begin').onclick=()=>page(false);return
 }
 const average=Math.round(h.slice(-5).reduce((n,r)=>n+r.acc,0)/Math.min(5,h.length)*10)/10;
 const today=h.filter(r=>dayString(new Date(r.at))===dayString(new Date())).reduce((s,r)=>s+r.duration,0);
 const targets=Training.rank(data.profile).slice(0,7);
 const date=d=>new Date(d).toLocaleDateString('en',{day:'numeric',month:'short'});
 el.innerHTML='<div class="panel">'+summary([['Best WPM',Math.max(...h.map(r=>r.wpm))],['Avg. accuracy',average+'%'],['Today',Math.floor(today/60)+'m '+today%60+'s']])+'</div>'+
 '<div class="panel"><h3>Speed over time</h3>'+chart(h)+'<p>The goal bar and average accuracy use up to five recent rounds. Speed counts five correct characters, including spaces, as one word.</p></div>'+
 '<div class="panel"><h3>Keys and pairs to practice</h3>'+(targets.length?'<div class="chips">'+targets.map(t=>'<span class="chip">'+t+'</span>').join('')+'</div><button class="secondary" id="train">Practice these keys</button>':'<p>No recurring trouble spots right now. Adaptive will adjust as you type.</p>')+'</div>'+
 '<div class="panel"><h3>Recent rounds</h3><table><thead><tr><th>Date</th><th>Mode</th><th>Time</th><th>WPM</th><th>Acc.</th></tr></thead><tbody>'+
 h.slice(-12).reverse().map(r=>'<tr><td>'+date(r.at)+'</td><td>'+r.mode[0].toUpperCase()+r.mode.slice(1)+'</td><td>'+r.duration+'s</td><td>'+r.wpm+'</td><td>'+r.acc+'%</td></tr>').join('')+'</tbody></table></div>';
 if(targets.length)$('train').onclick=()=>{data.mode='adaptive';save();startRound(targets);page(false)};
}
let pausedAt=0;
function pause(){
 if(!round.ended&&start&&!pausedAt){pausedAt=performance.now();clearInterval(clockId)}
}
function resume(){
 if(!pausedAt||inProgress)return;
 if(start&&!round.ended){start+=performance.now()-pausedAt;clockId=setInterval(update,80)}
 pausedAt=0;
}
function page(progress){
 inProgress=progress;
 if(progress)pause();else resume();
 $('trainer').hidden=progress;$('history').hidden=!progress;
 $(progress?'practice':'progress').removeAttribute('aria-current');
 $(progress?'progress':'practice').setAttribute('aria-current','page');
 if(progress)historyPage();else{position();resumeTyping()}
}
$('progress').onclick=()=>page(true);
$('practice').onclick=$('brand').onclick=()=>page(false);
$('settings').onclick=()=>{
 pause();
 for(let k of ['base','aim','date'])$(k).value=data[k];
 for(let k of ['strict','keys'])$(k).checked=data[k];
 $('prefs').showModal();
};
$('preferences').onsubmit=e=>{
 e.preventDefault();
 data.base=+$('base').value;data.aim=+$('aim').value;data.date=$('date').value;
 data.strict=$('strict').checked;data.keys=$('keys').checked;
 save();goal();guide();if(inProgress)historyPage();$('prefs').close();
};
$('how').onclick=()=>{pause();$('tips').showModal()};
for(let dialog of document.querySelectorAll('dialog')){
 dialog.querySelector('.close').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{resume();resumeTyping()});
 dialog.addEventListener('click',e=>{if(e.target===dialog&&!(e.clientX>=dialog.getBoundingClientRect().left&&e.clientX<=dialog.getBoundingClientRect().right&&e.clientY>=dialog.getBoundingClientRect().top&&e.clientY<=dialog.getBoundingClientRect().bottom))dialog.close()});
}
window.addEventListener('resize',()=>{if(inProgress)historyPage()});
goal();sound();startRound([],data.history.length===0);focusMode(false);save();
