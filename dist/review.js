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
