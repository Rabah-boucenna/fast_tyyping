const Training=(()=>{
const words=[...new Set(`the be to of and a in that have it for not on with he as you do at this but his by from they we say her she or an will my one all would there their what so up out if about who get which go me when make can like time no just him know take people into year your good some could them see other than then now look only come its over think also back after use two how our work first well way even new want because these give day most us
open down keep head help hand home same such own great move still each run here every around find need really where call place old going under last might while never during feel long life before little much too right through world big should high school state family ask again start next system part few turn set begin number show hear play point small off always bring night live room write money water mother area story fact month lot study book eye job word though business issue side kind four far black both among name night house power question try friend important father sit away until many hour game often yet line end stand bad city almost car later stop read second change keep young enough learn real body wait send leave face talk create public follow around lead turn past group lose meet understand watch nothing let better light close result near hope stand mean use true care free voice once grow spend door walk win early hard country leave together seem thank ability three must between put something while again big possible since course everything answer next add following across morning evening above voice road reason quick brown fox jumps lazy dog jump very bright blue green clear new sound sky river watch sunset soft rain mountain quiet beach land horizon wind north warm south tree stone ground another window beneath inside path travel sea dream deep short shift simple train speed typing type key focus smooth rhythm build letter space goal reach calm fast slow memory learn steady beat mind hands fingers improve press touch easy step flow habit practice daily progress repeat trust effort pattern rest clean sharp small fresh start move skill minute result strong stretch pause breathe relax never correct change smile spring autumn winter cloud air sun gold shine music echo clear lake walk each bridge trail distant forest hill garden summer nature wide view paper story drawing happy happy desk safe fire grand light note star edge circle round field tall wind bright hold feel lift listen morning ready move plane drive pass plan test work think through train build path place tree water moon watch new every shape take walk along decide magic voice sail kite page team learn green run hope side thing home side power grow happy rhythm task seek learn success
quick quite quiet queen question quality equal request acquire liquid square require quiz unique fix mix next box text example six extra exact exit expect explain relax explore express zero zone size amaze frozen lazy puzzle breeze zebra dozen prize realize organize zoom jazz just join job enjoy jump major project joy judge journey object adjust jacket June brave value voice view leave drive every move save visit solve give river coffee office different effort offer effect easier better happy little middle letter address necessary develop carry matter speed process miss tell possible running tomorrow begin finish decide careful several listen enough problem between through change thought strength always almost alone morning writing another night people working right often young reason watch along beyond should during real bright clear also set now rhythm laugh high catch know keep knock knife still wrong first two science school search touch path choice share enough each quick ocean public country world friend could beautiful other before become jump again across after strong paint climb wide chest teach face family thought between attention comfort reason break delay point smile balance ground flight pretty sure simple sure dance warm speak many light short speed train brain phone dream color time write those present results show feeling focus matter path found farther animal doctor kitchen education manager large screen sign push close easy food night letter natural copy yellow snow course deal weekend east place work similar strong learn student teacher last small answer understand however travel perhaps number both touch shape present dream map horse weather wait paint change shoe music such house freedom first against through kind family drive bring forward own often rest welcome bright another perfect hello return reach season noise moment month step enough patience look great include able tiny better even whole several questions weekend notice young short jump story journey thank energy care keep confidence practice take quick speed count build north name morning should team create ever beyond press almost toward whole jump`.toLowerCase().split(/\s+/))];
const passages=[
"Time moves quietly when you give your full attention to one small task.",
"On the far side of the valley, the first light touched the tops of the trees.",
"A narrow trail leads from the station to a little house by the sea.",
"There is always a moment, just before sunrise, when the whole town feels still.",
"At the end of the street, someone was playing an old song on the piano.",
"I thought the climb would be the hard part. Then I tried to draw the view.",
"Keep your eyes on the path ahead, and let your hands find their own rhythm.",
"How far can a small boat go? That depends on the wind and the person at the oars.",
"We packed a map, two apples, and a book we both wanted to read.",
"The best part of a long walk is finding a place you want to visit again.",
"Every morning she opened the window to hear the sound of the city waking up.",
"For a few minutes, the sunset painted every window on the hill gold.",
"A clear thought can take a whole afternoon to fit into a single line.",
"Give a good idea a little room to grow. See what happens when you come back to it.",
"The rain had stopped by noon, so we took our lunch down to the river.",
"If you lose the rhythm, pause for a breath and pick it up again.",
"Before the train left, I wrote the name of the town on the back of my ticket.",
"Don't rush the first page. It's where the reader learns the sound of your voice.",
"Will you remember the way back? I left a small blue mark on the last stone.",
"The sky was clear enough to see the moon long before the sun went down.",
"One clean line of code can feel like a quiet room after a long day.",
"Take the time to listen. Even a familiar song can surprise you.",
"The cat watched a yellow leaf fall, then went back to sleep in the sun.",
"Small changes are easy to miss until you look back at where you started.",
"Let's build something we can use every day, even if we only have ten minutes."
];
const pick=a=>a[Math.floor(Math.random()*a.length)];
function rank(profile){
 return Object.keys(profile).filter(k=>profile[k]>.36).sort((a,b)=>profile[b]-profile[a]);
}
function learn(profile,key,correct){
 if(!/^[a-z]{1,2}$/.test(key))return;
 const n=profile[key]||0;
 if(!correct)profile[key]=Math.min(12,n+(key.length===2?2:1.5));
 else if(n>.36)profile[key]=n*.84;
 else delete profile[key];
}
const drillWords=[...new Set([...words,...passages.join(' ').toLowerCase().match(/[a-z]+/g)])];
function generate(mode,profile,focus=[],fresh=false){
 let output=[];
 if(mode==='quotes'){
   let targeted=passages.filter(q=>focus.some(c=>q.includes(c)));
   for(let i=0;i<52;i++){
     let pool=(targeted.length&&i%2===0?targeted:passages);
     output.push(pick(pool.filter(q=>!output.slice(-Math.min(7,pool.length-1)).includes(q)))||pick(pool));
   }
   return output.join(" ");
 }
 let targets=mode==='adaptive'?(focus.length?focus:rank(profile).slice(0,8)):[];
 let pools=targets.map(key=>drillWords.filter(w=>key===' '?w.length<=3:w.includes(key)));
 if(fresh&&!targets.length&&mode==='adaptive')output.push(...'the first step is to find your rhythm and keep a steady pace as you move from one word to the next let your hands relax and look ahead to the next line'.split(' '));
 for(let i=0;i<600;i++){
   let pool=words;
   if(targets.length&&(i<targets.length||Math.random()<(focus.length ? .8 : .64))){
     const k=i<targets.length?i:Math.floor(Math.random()**1.6*targets.length);
     pool=pools[k].length?pools[k]:words.filter(w=>w.includes(targets[k].at(-1)));
     if(!pool.length)pool=words;
   }
   let w=pick(pool);
   for(let j=0;j<7&&output.slice(-7).includes(w);j++)w=pick(pool);
   if(w===output.at(-1))w=pick(words.filter(v=>v!==w));
   output.push(w);
 }
 return output.join(" ");
}
function metrics(correct,attempts,hits,seconds){
 return {wpm:seconds>0?Math.round(correct*12/seconds):0,acc:attempts?Math.round(hits*1000/attempts)/10:100};
}
function record(profile,errors,text,pos,ok){
 const ch=text[pos].toLowerCase(),prev=(text[pos-1]||'').toLowerCase();
 const keys=[ch];
 if(/[a-z]/.test(ch)&&/[a-z]/.test(prev))keys.push(prev+ch);
 for(let k of keys){
   learn(profile,k,ok);
   if(!ok)errors[k]=(errors[k]||0)+1;
 }
}
return {rank,generate,metrics,record};
})();
if(typeof module!=='undefined')module.exports=Training;
