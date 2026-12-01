import{mkdirSync as K,readdirSync as Q,readFileSync as G,writeFileSync as J}from'node:fs';
const E=a=>({e:a});
const VE=E('#VALUE!'),DE=E('#DIV/0!'),RE=E('#REF!'),NE=E('#NAME?'),AE=E('#N/A'),UE=E('#NUM!'),CE=E('#CIRC!');
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const isN=a=>typeof a==='number',isS=a=>typeof a==='string',isB=a=>typeof a==='boolean',isE=a=>a?.e!==undefined;
const R=a=>String.fromCharCode(64+a);
const fin=a=>{if(!Number.isFinite(a))throw UE;return a};
const wh=a=>Math.trunc(a);
const dfc=(y,m,d)=>{y-=m<=2?1:0;const e=Math.floor(y/400),o=y-e*400;return e*146097+o*365+Math.floor(o/4)-Math.floor(o/100)+Math.floor((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const cfd=z=>{z+=719468;const e=Math.floor(z/146097),o=z-e*146097,y=Math.floor((o-Math.floor(o/1460)+Math.floor(o/36524)-Math.floor(o/146096))/365),d=o-(365*y+Math.floor(y/4)-Math.floor(y/100)),p=Math.floor((5*d+2)/153),m=p+(p<10?3:-9);return[y+e*400+(m<=2?1:0),m,d-Math.floor((153*p+2)/5)+1]};
const EP=-25569;
function P(s){
const t=[];let a=0,m;TR.lastIndex=0;
while(a<s.length){
if(/^\s*$/.test(s.slice(a)))break;
TR.lastIndex=a;m=TR.exec(s);if(!m)throw 0;
a=TR.lastIndex;
t.push(m[1]!==undefined?[0,+m[1]]:m[2]!==undefined?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[3]!==undefined?[1,m[3].replaceAll('$','')]:m[4]!==undefined?[2,m[4].toUpperCase()]:[3,m[5]]);
}
let i=0;
const o=v=>t[i]&&t[i][0]===3&&t[i][1]===v;
const x=v=>{if(!o(v))throw 0;i++};
const B=(n,w)=>()=>{let a=n();while(t[i]&&t[i][0]===3&&w.includes(t[i][1])){let q=t[i++][1];a=[5,q,a,n()]}return a};
const r=()=>{
const q=t[i++];if(!q)throw 0;
if(q[0]===0)return[0,q[1]];
if(q[0]===1){
const p=q[1].split(':'),c=s=>[s.charCodeAt(0)-64,+s.slice(1)];
if(p.length===1){const[a,b]=c(p[0]);return[1,a,b]}
const[a,b]=c(p[0]),[d,e]=c(p[1]);
return[2,Math.min(a,d),Math.min(b,e),Math.max(a,d),Math.max(b,e)];
}
if(q[0]===2){
if(o('(')){i++;const a=[];if(!o(')')){a.push(k());while(o(',')){i++;a.push(k())}}x(')');return[4,q[1],a]}
if(q[1]==='TRUE'||q[1]==='FALSE')return[0,q[1]==='TRUE'];
return[3,q[1]];
}
if(q[1]==='('){const e=k();x(')');return e}
throw 0;
};
const u=()=>{if(o('-')||o('+')){const q=t[i++][1];return[6,q,u()]}return r()};
const c=()=>{let a=u();while(o('%')){i++;a=[7,0,a]}return a};
const w=B(c,['^']),v=B(w,['*','/']),g=B(v,['+','-']),h=B(g,['&']),k=B(h,['=','<>','<','>','<=','>=']);
const z=k();if(i!==t.length)throw 0;return z;
}
const N=(n,S,R)=>{
if(n[0]===1)S.push(n);
else if(n[0]===2)R.push(n);
else if(n[0]===4)for(const a of n[2])N(a,S,R);
else if(n[0]>4){N(n[2],S,R);if(n[3])N(n[3],S,R)}
};
function S(s){
const A=new Map();
for(const l of s.split('\n')){
if(!l)continue;
const i=l.indexOf('\t'),r=l.slice(0,i),c=l.slice(i+1),f=c[0]==='=';
A.set(r,{c:r.charCodeAt(0)-64,r:+r.slice(1),f,s:c,v:f?undefined:c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c});
}
const T=[...A.values()].filter(x=>x.f);
const Y=new Map();
for(const f of T){
f.a=P(f.s.slice(1));
const a=[],r=[];N(f.a,a,r);
const d=new Set();
for(const q of a){const g=A.get(R(q[1])+q[2]);if(g&&g.f)d.add(g)}
for(const q of r)for(const g of T)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])d.add(g);
Y.set(f,d);
}
const H=new Set();
for(const f of T){
const a=new Set([f]),y=[...Y.get(f)];let h=false;
while(y.length){const w=y.pop();if(w===f){h=true;break}if(a.has(w))continue;a.add(w);for(const x of Y.get(w))y.push(x)}
if(h)H.add(f);
}
const V=(a,r)=>{
const x=A.get(R(a)+r);
if(!x)return null;
if(!x.f)return x.v;
if(H.has(x))return CE;
if(x.v!==undefined)return x.v;
try{const v=e(x.a);x.v=v===null?0:v}catch(q){x.v=q}
return x.v;
};
const n=v=>{
if(isN(v))return v;
if(v===null)return 0;
if(isE(v))throw v;
if(isB(v))return v?1:0;
const m=NR.exec(v);if(!m)throw VE;
return m[2]==='%'?+m[1]/100:+m[1];
};
const g=v=>{
if(isS(v))return v;
if(v===null)return'';
if(isE(v))throw v;
if(isB(v))return v?'TRUE':'FALSE';
return v===0?'0':String(Number(v.toPrecision(15)));
};
const b=v=>{
if(isB(v))return v;
if(isE(v))throw v;
if(v===null)return false;
if(isN(v))return v!==0;
const u=v.toUpperCase();
if(u==='TRUE')return true;
if(u==='FALSE')return false;
throw VE;
};
const z=v=>isN(v)?0:isS(v)?'':false;
const o=(a,b)=>{
if(isE(a))throw a;if(isE(b))throw b;
if(a===null&&b===null)return 0;
if(a===null)a=z(b);else if(b===null)b=z(a);
const x=isN(a)?0:isS(a)?1:2,y=isN(b)?0:isS(b)?1:2;
if(x!==y)return x<y?-1:1;
if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}
return a<b?-1:a>b?1:0;
};
const k=(a,b)=>a!==null&&b!==null&&!isE(a)&&!isE(b)&&(isN(a)?0:isS(a)?1:2)===(isN(b)?0:isS(b)?1:2);
const u=q=>q[0]===2?[q[1],q[2],q[3],q[4]]:q[0]===1?[q[1],q[2],q[1],q[2]]:null;
const C=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
const m=a=>{
const o=[];
for(const x of a){
const q=u(x);
if(q){for(const v of C(q)){if(isE(v))throw v;if(isN(v))o.push(v)}}
else o.push(n(e(x)));
}
return o;
};
const L=(v,l,t)=>{
let h=-1;
for(let i=0;i<l.length;i++){
const x=l[i];
if(!k(x,v))continue;
const y=o(x,v);
if(t===0){if(y===0)return i}
else if(t===1?y<=0:y>=0)h=i;
else break;
}
return h;
};
const d=(a,l)=>{
if(a.length<1||a.length>2)throw VE;
const t=g(e(a[0]));
const c=a.length===2?wh(n(e(a[1]))):1;
if(c<0)throw VE;
return l?t.slice(0,c):c===0?'':t.slice(-c);
};
const p=(a,k)=>{
if(a.length!==1)throw VE;
let v=Math.floor(n(e(a[0])));
if(v<61||v>2958465)throw UE;
return cfd(v+EP)[k];
};
const F={__proto__:null,
SUM:a=>{const x=m(a);let s=0;for(const v of x)s+=v;return fin(s)},
AVERAGE:a=>{const x=m(a);if(!x.length)throw DE;let s=0;for(const v of x)s+=v;return fin(s/x.length)},
MIN:a=>{const x=m(a);let v=x.length?x[0]:0;for(const y of x)if(y<v)v=y;return v},
MAX:a=>{const x=m(a);let v=x.length?x[0]:0;for(const y of x)if(y>v)v=y;return v},
COUNT:a=>{let h=0;for(const x of a){const q=u(x);if(q){for(const v of C(q))if(isN(v))h++}else{const v=e(x);if(isN(v))h++;else if(isB(v))h++;else if(isS(v)){try{n(v);h++}catch{}}}}return h},
IF:a=>{if(a.length<2||a.length>3)throw VE;return b(e(a[0]))?e(a[1]):a.length===3?e(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)throw VE;const v=e(a[0]);if(v===null)throw AE;const q=u(a[1]);if(!q)throw VE;const c=wh(n(e(a[2])));const y=a.length===4?b(e(a[3])):true;if(c<1)throw VE;if(c>q[2]-q[0]+1)throw RE;const k=L(v,C([q[0],q[1],q[0],q[3]]),y?1:0);if(k<0)throw AE;return V(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)throw VE;const q=u(a[0]);if(!q)throw VE;let r=wh(n(e(a[1])));let c=1;if(a.length===3)c=wh(n(e(a[2])));else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)throw VE;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw RE;return V(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)throw VE;const v=e(a[0]);if(v===null)throw AE;const q=u(a[1]);if(!q)throw VE;let t=1;if(a.length===3)t=Math.sign(wh(n(e(a[2]))));if(q[1]!==q[3]&&q[0]!==q[2])throw AE;const k=L(v,C(q),t);return k<0?AE:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=u(x);for(const v of q?C(q):[e(x)])s+=g(v)}return s},
LEFT:a=>d(a,true),
RIGHT:a=>d(a,false),
LEN:a=>{if(a.length!==1)throw VE;return g(e(a[0])).length},
DATE:a=>{if(a.length!==3)throw VE;const p=[];for(const x of a)p.push(wh(n(e(x))));const[y,q2,q3]=p;if(y<1900||y>9999)throw UE;const o=y*12+q2-1,v=Math.floor(o/12),s=dfc(v,o-v*12+1,1)+q3-1-EP;if(s<61||s>2958465)throw UE;return s},
YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2)};
const e=q=>{
switch(q[0]){
case 0:return q[1];
case 1:return V(q[1],q[2]);
case 2:throw VE;
case 3:throw NE;
case 6:{const v=e(q[2]);if(q[1]==='+')return v;const x=n(v);return x===0?0:-x}
case 7:return n(e(q[2]))/100;
case 4:{const f=F[q[1]];if(!f)throw NE;return f(q[2])}
case 5:return j(q[1],e(q[2]),e(q[3]));
}
};
const j=(q,a,b)=>{
if(q==='&')return g(a)+g(b);
if(q==='='||q==='<>'||q==='<'||q==='>'||q==='<='||q==='>='){const x=o(a,b);return q==='='?x===0:q==='<>'?x!==0:q==='<'?x<0:q==='>'?x>0:q==='<='?x<=0:x>=0}
const x=n(a),y=n(b);
if(q==='+')return fin(x+y);
if(q==='-')return fin(x-y);
if(q==='*')return fin(x*y);
if(q==='/'){if(y===0)throw DE;return fin(x/y)}
if(x===0&&y===0)throw UE;
if(x===0&&y<0)throw DE;
const p=Math.pow(x,y);
if(Number.isNaN(p))throw UE;
return fin(p);
};
const w=v=>isE(v)?v.e:isB(v)?v?'TRUE':'FALSE':isS(v)?JSON.stringify(v):v===null?'0':String(v===0?0:v);
let W='';
for(const x of A.values())if(x.f)W+=R(x.c)+x.r+'\t'+w(V(x.c,x.r))+'\n';
return W;
}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of Q(I).sort()){
K(O+'/'+id,{recursive:true});
J(O+'/'+id+'/values.txt',S(G(I+'/'+id+'/workbook.txt','utf8')));
}
