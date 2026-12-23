const {PNG}=require("pngjs"), fs=require("fs");
const W=540,H=92,png=new PNG({width:W,height:H}),data=png.data;
let s=704;
function rand(){s=s*16807%2147483647;return s/2147483647}
function rgb(c){return typeof c==='string'?c.match(/../g).map(v=>parseInt(v,16)):c}
function mix(a,b,t){b=rgb(b);return rgb(a).map((v,i)=>Math.round(v+(b[i]-v)*Math.max(0,Math.min(t,1))))}
function put(x,y,c){x=Math.floor(x);y=Math.floor(y);if(x<0||y<0||x>=W||y>=H)return;let i=(y*W+x)*4;data.set(rgb(c),i);data[i+3]=255}
function rect(x,y,w,h,c){for(let u=0;u<w;u++)for(let v=0;v<h;v++)put(x+u,y+v,c)}
function interp(arr,x){let i=1;while(i<arr.length-1&&x>arr[i][0])i++;let a=arr[i-1],b=arr[i],t=(x-a[0])/(b[0]-a[0]);return typeof a[1]==='number'?a[1]+(b[1]-a[1])*t:mix(a[1],b[1],t)}
