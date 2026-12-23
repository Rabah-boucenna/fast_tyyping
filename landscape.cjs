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
function ridge(points,base,light,trees=0,rough=1){
 let heights=[],noise=0;
 for(let x=0;x<W;x++){
 noise=noise*.7+rand()*1.65-.825;let h=Math.round(interp(points,x)+noise*rough);
 heights.push(h);rect(x,h,1,H-h,base);
 }
 for(let x=1;x<W-1;x++){
 let y=heights[x],dir=x<sun?1:-1;
 let edge=(heights[x+dir*4]||y)-y;
 if(edge>0)for(let j=0;j<edge*2+rand()*4;j++){
 let dx=Math.round(x-j*dir*.44+rand()*1.3);
 if(y+j>=heights[dx])put(dx,y+j,j<edge+1?light:mix(base,light,.42));
 }
 if(trees&&rand()<.48)pine(x,y+1,rand()*trees+2,base)
 }
}
ridge([[0,31],[240,50],[274,35],[312,55],[340,45],[366,57],[378,53],[392,57],[433,43],[445,52],[480,44],[540,35]],'b5685d','f69a54');
ridge([[0,36],[222,41],[243,49],[290,28],[305,44],[314,41],[338,55],[356,57],[375,64],[413,54],[445,49],[463,51],[490,49],[540,32]],'77465a','dc7952');
ridge([[0,32],[219,30],[269,53],[288,49],[309,58],[338,62],[368,70],[403,62],[423,61],[455,51],[491,52],[540,27]],'50344b','9f5759',2,.5);
for(let y=70;y<H;y++)for(let x=300;x<450;x++){
 let t=Math.abs(x-sun+6*Math.sin(y/2)),c=mix('fca453','804657',t/45+rand()*.25);
 if(t<rand()*12)c='ffe474'; put(x,y,c)
}
for(let i=0;i<48;i++)rect(330+rand()*90,70+rand()*21,rand()*15,1,rand()<.7?'ac5b51':'ffb34c');
