const {PNG}=require("pngjs"), fs=require("fs");
const W=540,H=92,png=new PNG({width:W,height:H}),data=png.data;
let s=704;
function rand(){s=s*16807%2147483647;return s/2147483647}
function rgb(c){return typeof c==='string'?c.match(/../g).map(v=>parseInt(v,16)):c}
function mix(a,b,t){b=rgb(b);return rgb(a).map((v,i)=>Math.round(v+(b[i]-v)*Math.max(0,Math.min(t,1))))}
function put(x,y,c){x=Math.floor(x);y=Math.floor(y);if(x<0||y<0||x>=W||y>=H)return;let i=(y*W+x)*4;data.set(rgb(c),i);data[i+3]=255}
function rect(x,y,w,h,c){for(let u=0;u<w;u++)for(let v=0;v<h;v++)put(x+u,y+v,c)}
function interp(arr,x){let i=1;while(i<arr.length-1&&x>arr[i][0])i++;let a=arr[i-1],b=arr[i],t=(x-a[0])/(b[0]-a[0]);return typeof a[1]==='number'?a[1]+(b[1]-a[1])*t:mix(a[1],b[1],t)}
const sun=382;
for(let x=0;x<W;x++)for(let y=0;y<H;y++){
 let d=Math.hypot(x-sun,y-43),u=Math.hypot((x-sun)*.42,y-60);
 let c=interp([[0,"343244"],[16,"795163"],[33,"dc785d"],[49,"ffa952"],[63,"ffda75"],[92,"fc975c"]],y+rand()*.8);
 put(x,y,mix(c,"ffc34d",.78*Math.exp(-(u*u)/1850)));
}
for(let i=0;i<90;i++){
 let x=rand()*W,y=rand()**2*27;
 put(x,y,mix("94686a","ffedba",rand()));if(i%14==0){rect(x-1,y,3,1,"d99871");rect(x,y-1,1,3,"ffe3a6")}
}
for(let i=0;i<35;i++){
 let x=180+rand()*380,y=11+rand()*42,w=4+rand()*20;
 if(Math.abs(x-sun)<32)continue;
 let c=mix("935465","ffb555",(y-9)/41);
 for(let j=0;j<6;j++)rect(x+rand()*w,y-rand()*3,rand()*w,1+rand()*1.6,c);
 rect(x+6,y+2,w,1,mix(c,'ffe18a',.45));
}
for(let x=-19;x<=19;x++)for(let y=-19;y<=19;y++){
 let d=Math.hypot(x,y);
 if(d<16.3)put(sun+x,43+y,mix('fffbd0','ffdc65',(y+6)/22));
}
for(let i=0;i<14;i++){let x=sun-36+rand()*63,y=46+rand()*11;rect(x,y,rand()*22,1,'ffd464')}
function pine(x,y,h,c){
 rect(x,y-h,1,h,c);
 for(let i=2;i<h*.93;i++){
 let w=Math.floor((1-(i%Math.ceil(h/5))/h*2)*i*.21+rand()*1.3);
 rect(x-w,y-h+i,2*w+1,1,c);if(rand()<.55)put(x+w+1,y-h+i+1,c);if(rand()<.55)put(x-w-1,y-h+i+1,c)
 }
}
