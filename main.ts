import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',Q=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[_0,_1,_2,_3,_4,_5,_6]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e})),
X=v=>v!==null&&typeof v=='object'&&typeof v.e=='string',F=Math.floor,E0=Date.UTC(1899,11,30);
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function pa(s){const t=[];T.lastIndex=0;let m,i=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
const o=v=>t[i]&&t[i][5]===v;
const B=(n,ps)=>()=>{let a=n();while(t[i]&&t[i][5]&&ps.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const R=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q]=x[3].replaceAll('$','').split(':').map(s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)}));return q?['g',Math.min(p.c,q.c),Math.min(p.r,q.r),Math.max(p.c,q.c),Math.max(p.r,q.r)]:['r',p.c,p.r]}
if(x[4]){const w=x[4].toUpperCase();
if(o('(')){i++;const a=[];while(!o(')')){a.push(M());if(!o(','))break;i++}i++;return['f',w,a]}
return{TRUE:['l',true],FALSE:['l',false]}[w]||['n',w]}
const e=M();return i++,e};
const U=()=>(o('-')||o('+')?['u',t[i++][5],U()]:R());
const G=()=>{let a=U();while(o('%')){i++;a=['p',a]}return a};
const W=B(G,'^'),Y=B(W,'*/'),S=B(Y,'+-'),K=B(S,'&'),M=B(K,'=<><> <= >=');
return M()}
function wb(text){const L=new Map(),O2=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),x={c:ref.charCodeAt(0)-64,r:+ref.slice(1),w:ref};
if(s[0]=='='){x.a=pa(s.slice(1));O2.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
L.set(x.r*32+x.c,x)}
const fs=[...L.values()].filter(x=>x.a);
for(const f of fs){const s=[],g=[],nm=t=>{if(t[0]=='r')s.push(t);else if(t[0]=='g')g.push(t);else if(t[0]=='b'){nm(t[2]);nm(t[3])}else if(t[0]=='u')nm(t[2]);else if(t[0]=='p')nm(t[1]);else if(t[0]=='f')for(const a of t[2])nm(a)};nm(f.a);const o=new Set();
for(const q of s){const y=L.get(q[2]*32+q[1]);if(y&&y.a)o.add(y)}
for(const q of g)for(const y of fs)if(y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4])o.add(y);
f.d=[...o]}
const ci=new Set();
for(let j=0;j<fs.length;j++){const f=fs[j],st=[...f.d];
while(st.length){const w=st.pop();if(w===f){ci.add(f);break}if(w.m!=j){w.m=j;st.push(...w.d)}}}
const fi=x=>Number.isFinite(x)?x:_5;//fin
const gv=(c,r)=>{const x=L.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return _6;
if(x.v===undefined){const v=ev(x.a);x.v=v??0}return x.v};
const NR=/^ *([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?) *(%?) *$/;
const n2=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(X(v))return v;if(typeof v=='boolean')return+v;
const m=NR.exec(v);if(m===null)return _1;const n=+m[1];return m[2]?n/100:n};
const s2=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const b2=v=>{if(typeof v=='boolean')return v;if(X(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;
return{TRUE:1,FALSE:0}[v.toUpperCase()]??_1};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;const w=a===null?b:a,d=typeof w=='number'?0:typeof w=='string'?'':false;if(a===null)a=d;else b=d}
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){const l=a.toLowerCase(),u=b.toLowerCase();return l<u?-1:l>u?1:0}return a<b?-1:a>b?1:0};
const rc=n=>n[0]=='g'?n:n[0]=='r'?[0,n[1],n[2],n[1],n[2]]:null;
const cs=(q,e=q[3])=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=e;c++)o.push(gv(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);
if(q!==null)for(const v of cs(q)){if(X(v))return v;if(typeof v=='number')o.push(v)}
else{const v=n2(ev(n));if(X(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||rk(x)!==rk(v))continue;const o=od(x,v);
if(t===0){if(o===0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>X(v)?v:Math.trunc(v),ct=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,lf)=>{if(!ct(a,1,2))return _1;const t=s2(ev(a[0]));if(X(t))return t;
const n=a[1]?wh(n2(ev(a[1]))):1;return X(n)?n:n<0?_1:lf?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(!ct(a,1,1))return _1;let n=n2(ev(a[0]));if(X(n))return n;n=F(n);
return n<61||n>2958465?_5:new Date(E0+n*864e5)['getUTC'+['FullYear','Month','Date'][k]]()+(k==1)};
const H={
SUM:a=>{const x=ns(a);return X(x)?x:fi(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{const x=ns(a);return X(x)?x:x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):_0},
MIN:a=>{const x=ns(a);return X(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=ns(a);return X(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);
if(q!==null){for(const v of cs(q))n+=typeof v=='number';continue}
const v=ev(x);n+=typeof v=='number'?1:typeof v=='boolean'||typeof v=='string'&&!X(n2(v))?1:0}return n},
IF:a=>{if(!ct(a,2,3))return _1;const c=b2(ev(a[0]));return X(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(!ct(a,3,4))return _1;const v=ev(a[0]);if(X(v))return v;if(v===null)return _4;
const q=rc(a[1]);if(q===null)return _1;const c=wh(n2(ev(a[2]))),p=a.length==4?b2(ev(a[3])):true,k=lk(v,cs(q,q[1]),p?1:0);
return X(c)?c:X(p)?p:c<1?_1:c>q[3]-q[1]+1?_2:k<0?_4:gv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!ct(a,2,3))return _1;const q=rc(a[0]);if(q===null)return _1;
let r=wh(n2(ev(a[1])));if(X(r))return r;let c=1;
if(a.length==3){c=wh(n2(ev(a[2])));if(X(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}
return X(c)?c:r<1||c<1?_1:r>q[4]-q[2]+1||c>q[3]-q[1]+1?_2:gv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!ct(a,2,3))return _1;const v=ev(a[0]);if(X(v))return v;if(v===null)return _4;
const q=rc(a[1]);if(q===null)return _1;let t=a.length==3?wh(n2(ev(a[2]))):1;
if(X(t))return t;t=Math.sign(t);
if(q[2]!=q[4]&&q[1]!=q[3])return _4;const k=lk(v,cs(q),t);return k<0?_4:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);
for(const v of q!==null?cs(q):[ev(x)]){const t=s2(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(!ct(a,1,1))return _1;const t=s2(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(!ct(a,3,3))return _1;const p=[];for(const x of a){const v=wh(n2(ev(x)));if(X(v))return v;p.push(v)}
const[y,m,d]=p;if(y<1900||y>9999)return _5;const s=(Date.UTC(y,m-1,d)-E0)/864e5;return s<61||s>2958465?_5:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':return gv(n[1],n[2]);
case'g':return _1;
case'n':return _3;
case'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=n2(v);return X(x)?x:x===0?0:-x}
case'p':{const x=n2(ev(n[1]));return X(x)?x:x/100}
case'f':return(H[n[1]]||(()=>_3))(n[2]);
case'b':{const a=ev(n[2]);
if(n[1]=='&'){const s=s2(a),t=s2(ev(n[3]));return X(s)?s:X(t)?t:s+t}
if('<>=<><=>='.includes(n[1])){if(X(a))return a;const b=ev(n[3]);if(X(b))return b;
const o=od(a,b);return{'=':o==0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[n[1]]}
const x=n2(a),y=n2(ev(n[3]));if(X(x))return x;if(X(y))return y;
if(n[1]=='+')return fi(x+y);if(n[1]=='-')return fi(x-y);if(n[1]=='*')return fi(x*y);
if(n[1]=='/')return y===0?_0:fi(x/y);
if(x===0&&y===0)return _5;if(x===0&&y<0)return _0;
const p=Math.pow(x,y);return Number.isNaN(p)?_5:fi(p)}}}
const fm=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
return O2.map(x=>`${x.w}\t${fm(gv(x.c,x.r))}\n`).join('')}
for(const id of fs.readdirSync(I).sort()){const i=I+'/'+id,d=Q+'/'+id;fs.mkdirSync(d,{recursive:true});
fs.writeFileSync(d+'/values.txt',wb(fs.readFileSync(i+'/workbook.txt','utf8')))}
