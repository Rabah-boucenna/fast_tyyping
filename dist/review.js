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
