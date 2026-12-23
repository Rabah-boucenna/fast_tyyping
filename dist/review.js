function label(k){return k===' '?'Space':k.replace(/[^a-z.,'?]/g,'')}
function chips(errors){
 return '<div class="chips">'+Object.entries(errors).sort((a,b)=>b[1]-a[1]).slice(0,7)
 .map(([k,n])=>'<span class="chip">'+label(k)+' <small>× '+n+'</small></span>').join('')+'</div>'
}
function summary(items){
 return '<div class="stats">'+items.map(([label,v])=>'<div><span>'+label+'</span><b>'+v+'</b></div>').join('')+'</div>'
}
