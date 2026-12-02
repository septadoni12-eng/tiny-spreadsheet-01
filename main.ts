import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as f}from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output';
const K=v=>v&&v instanceof Object&&v.e;
const V='#VALUE!|#DIV/0!|#NUM!|#N/A|#REF!|#CIRC!|#NAME?'.split('|').map(e=>({e}));
const[v0,v1,v2,v3,v4,v5,v6]=V;
const E2=Date.UTC(1900,2,1);
let C;
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)&31,+s.slice(1)];
function parse(s){const t=[];let m,i=0;while(m=T.exec(s))t.push(m);
const o=v=>t[i]?.[5]==v;
const r=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const p=x[3].replaceAll('$','').split(':').map(at),w=p[1]||p[0],[a,b]=p[0],[c,d]=w,q={a:Math.min(a,c),b:Math.min(b,d),c:Math.max(a,c),d:Math.max(b,d)};return p[1]?['g',q]:['r',q]}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!o('('))return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['m',w];for(i++;!o(')');a.push(z()),i+=o(','));i++;return['f',w,a]}
const a=z();return i++,a};
const u=()=>(o('-')||o('+')?['u',t[i++][5],u()]:r());
const p=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};
const Y=['=<> <= >=','&','+-','*/','^',''];
const z=(l=0)=>{let a=l>4?p():z(l+1);while(t[i]&&Y[l].includes(t[i][5]))a=['b',t[i++][5],a,z(l+1)];return a};
return z()}
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(K(v))return v;if(typeof v=='boolean')return+v;const m=NT.exec(v);if(!m)return v0;const x=+m[1];return m[2]?x/100:x};
const S=v=>typeof v=='string'?v:v==null?'':K(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':''+(+v.toPrecision(15));
const G=v=>{if(typeof v=='boolean')return v;if(K(v))return v;if(v==null)return false;if(typeof v=='number')return v!=0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??v0};
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const W=(a,b)=>{const c=R(a),d=R(b);if(c!=d)return c<d?-1:1;if(c==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
const A=x=>isFinite(x)?x:v2;
const D=(a,b)=>a==null?(typeof b=='number'?0:typeof b=='string'?'':false):a;
const Q=(o,a,b)=>{if(o=='&'){const s=S(a),t=S(b);return K(s)?s:K(t)?t:s+t}if('+-*/^'.includes(o)){const x=N(a);if(K(x))return x;const y=N(b);if(K(y))return y;if(o=='/')return y?A(x/y):v1;if(o!='^')return A({'+':x+y,'-':x-y,'*':x*y}[o]);if(x==0&&y==0)return v2;if(x==0&&y<0)return v1;return(o=Math.pow(x,y))!=o?v2:A(o)}if(K(a))return a;if(K(b))return b;a=D(a,b);b=D(b,a);const c=W(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]};
function e(n){switch(n[0]){case'l':return n[1];case'r':return X(n[1].a,n[1].b);case'g':return v0;case'm':return v6;case'u':return n[1]=='+'?e(n[2]):(x=>K(x)?x:-x)(N(e(n[2])));case'p':return(x=>K(x)?x:x/100)(N(e(n[1])));case'f':return(Z[n[1]]||(()=>v6))(n[2]);case'b':return Q(n[1],e(n[2]),e(n[3]))}}
const g=n=>'gr'.includes(n[0])?n[1]:null;
const I2=(q,f)=>{for(let r=q.b;r<=q.d;r++)for(let c=q.a;c<=q.c;c++)f(c,r)};
const h=q=>{const o=[];I2(q,(c,r)=>o.push(X(c,r)));return o};
const y=(a,b)=>a!=null&&b!=null&&!K(a)&&R(a)==R(b);
const L=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(!y(x,v))continue;const o=W(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const w=v=>K(v)?v:Math.trunc(v);
const j=(a,l,o)=>a.length>=l&&a.length<=o;
const $=x=>w(N(e(x)));
const U=a=>{const o=[];for(const x of a){const q=g(x);if(q){for(const v of h(q)){if(K(v))return v;typeof v=='number'&&o.push(v)}}else{const v=N(e(x));if(K(v))return v;o.push(v)}}return o};
const d=(a,l)=>{if(!j(a,1,2))return v0;const t=S(e(a[0]));if(K(t))return t;const n=a.length==2?$(a[1]):1;if(K(n))return n;if(n<0)return v0;return l?t.slice(0,n):t.slice(t.length-n)};
const P=(a,k)=>{if(!j(a,1,1))return v0;let n=N(e(a[0]));if(K(n))return n;n=Math.floor(n);if(n<61||n>2958465)return v2;const t=new Date(E2+(n-61)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const H=(f,l,o)=>a=>j(a,l,o)?f(a):v0;
const J=a=>{const x=U(a);return K(x)?x:[x.reduce((s,v)=>s+v,0),x.length]};
const M=(a,k)=>{const x=U(a);if(K(x))return x;return x.reduce((m,v)=>k?v>m?v:m:v<m?v:m,x.length?x[0]:0)};
const Z={
SUM(a){const r=J(a);return K(r)?r:A(r[0])},
AVERAGE(a){const r=J(a);return K(r)?r:r[1]?A(r[0]/r[1]):v1},
MIN:a=>M(a,0),MAX:a=>M(a,1),
COUNT(a){let n=0;for(const x of a){const q=g(x);if(q){for(const v of h(q))typeof v=='number'&&n++}else{const v=e(x);typeof v=='number'?n++:typeof v=='boolean'||typeof v=='string'&&!K(N(v))?n++:0}}return n},
IF:H(a=>{const c=G(e(a[0]));if(K(c))return c;return c?e(a[1]):a[2]?e(a[2]):false},2,3),
VLOOKUP:H(a=>{const v=e(a[0]);if(K(v))return v;if(v==null)return v3;const q=g(a[1]);if(!q)return v0;const c=$(a[2]);if(K(c))return c;const t=G(e(a[3]||['l',true]));if(K(t))return t;if(c<1)return v0;if(c>q.c-q.a+1)return v4;const k=L(v,h({a:q.a,b:q.b,c:q.a,d:q.d}),t?1:0);return k<0?v3:X(q.a+c-1,q.b+k)},3,4),
INDEX:H(a=>{const q=g(a[0]);if(!q)return v0;let r=$(a[1]);if(K(r))return r;let c=1;if(a.length==3){c=$(a[2]);if(K(c))return c}else if(q.b==q.d&&q.c>q.a){c=r;r=1}if(r<1||c<1)return v0;if(r>q.d-q.b+1||c>q.c-q.a+1)return v4;return X(q.a+c-1,q.b+r-1)},2,3),
MATCH:H(a=>{const v=e(a[0]);if(K(v))return v;if(v==null)return v3;const q=g(a[1]);if(!q)return v0;let t=1;if(a.length==3){t=$(a[2]);if(K(t))return t;t=Math.sign(t)}if(q.b!=q.d&&q.a!=q.c)return v3;const k=L(v,h(q),t);return k<0?v3:k+1},2,3),
CONCAT(a){let s='';for(const x of a){const q=g(x);for(const v of q?h(q):[e(x)]){const t=S(v);if(K(t))return t;s+=t}}return s},
LEFT:a=>d(a,1),RIGHT:a=>d(a,0),LEN:H(a=>{const t=S(e(a[0]));return K(t)?t:t.length},1,1),
DATE:H(a=>{const p=a.map($);for(const v of p)if(K(v))return v;if(p[0]<1900||p[0]>9999)return v2;const t=new Date(0);t.setUTCFullYear(p[0],p[1]-1,p[2]);const s=(t.getTime()-E2)/864e5+61;return s<61||s>2958465||s!=s?v2:s},3,3),
YEAR:a=>P(a,0),MONTH:a=>P(a,1),DAY:a=>P(a,2)};
const X=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.ast||x.done)return x.v;if(x.c)return v5;let v=e(x.ast);if(v==null)v=0;x.v=v;x.done=1;return v};
const F=(n,o)=>{if('rg'.includes(n[0])){I2(n[1],(c,r)=>{const x=C.get(r*32+c);x&&x.ast&&o.push(x)});return}for(const x of n)if(Array.isArray(x))F(x,o)};
function B(t){C=new Map;const f=[];
for(const l of t.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),q=at(r),x={};if(s[0]=='='){x.ast=parse(s.slice(1));x.o=r;f.push(x)}else x.v=s[0]=="'"?s.slice(1):{'TRUE':true,'FALSE':false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);C.set(q[1]*32+q[0],x)}
for(const x of f){const s=new Set([x]),p=[];F(x.ast,p);while(p.length){const u=p.pop();if(u==x){x.c=1;break}if(s.has(u))continue;s.add(u);F(u.ast,p)}}
const m=v=>typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):K(v)?v.e:''+(v||0);
return f.map(x=>x.o+'\t'+m(X(...at(x.o)))+'\n').join('')}
for(const id of b(I).sort()){a(O+'/'+id,{recursive:true});f(O+'/'+id+'/values.txt',B(c(I+'/'+id+'/workbook.txt','utf8')))}
