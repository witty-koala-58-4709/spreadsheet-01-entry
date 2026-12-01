import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const D0={e:'#DIV/0!'},V0={e:'#VALUE!'},R0={e:'#REF!'},N0={e:'#NAME?'},A0={e:'#N/A'},U0={e:'#NUM!'},C0={e:'#CIRC!'},I=v=>v&&v.e,F=x=>Number.isFinite(x)?x:U0,N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let M;
const n=v=>typeof v=='number'?v:v===null?0:I(v)?v:typeof v=='boolean'?v?1:0:(M=N.exec(v))?+M[1]/(M[2]?100:1):V0;
const t=v=>typeof v=='string'?v:v===null?'':I(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':''+Number(v.toPrecision(15));
const b=v=>typeof v=='boolean'?v:I(v)?v:v===null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:V0;
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function o(a,b){if(a===null||b===null){if(a===null&&b===null)return 0;let z=v=>typeof v=='number'?0:typeof v=='string'?'':false;if(a===null)a=z(b);else b=z(a)}let x=k(a),y=k(b);if(x!=y)return(x>y)-(x<y);if(x==1){let l=a.toLowerCase(),m=b.toLowerCase();return(l>m)-(l<m)}return(a>b)-(a<b)}
const w=v=>I(v)?v:Math.trunc(v),Z=(A,a,b)=>A.length<a||A.length>b,W=a=>w(n(V(a)));
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function T(s){let o=[],m;for(R.lastIndex=0;m=R.exec(s);)o.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]]);return o}
const q=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const A=T(s);let i=0;const j=v=>A[i]&&A[i][0]==4&&A[i][1]==v,x=v=>{if(!j(v))throw 0;i++},z=(nx,op)=>()=>{let a=nx();while(A[i]&&A[i][0]==4&&op.includes(A[i][1])){let o=A[i++][1];a=[6,o,a,nx()]}return a},p=()=>{let y=A[i++];if(!y)throw 0;if(y[0]<2)return[0,y[1]];if(y[0]==2){let B=y[1].split(':').map(q),a=B[0],c=B[1];if(!c)return[1,a[0],a[1]];return[2,Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]}if(y[0]==3){if(j('(')){i++;let B=[];for(;!j(')');i+=j(',')?1:0)B.push(cm());x(')');return[7,y[1],B]}if(y[1]=='TRUE'||y[1]=='FALSE')return[0,y[1]=='TRUE'];return[3,y[1]]}if(y[1]=='('){let B=cm();x(')');return B}throw 0},u=()=>j('-')||j('+')?[4,A[i++][1],u()]:p(),h=()=>{let a=u();while(j('%')){i++;a=[5,a]}return a},cm=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce(z,h);let r=cm();if(A[i])throw 0;return r}
let AT,FM,DP,CI;
const cn=v=>v[0]=="'"?v.slice(1):v=='TRUE'?true:v=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(v)?+v:v;
function G(c,r){let k=r*32+c,x=AT.get(k);if(!x)return null;if(!x[0])return x[2];if(CI.has(k))return C0;if(x[2]===undefined)x[2]=V(x[1])??0;return x[2]}
const U=n=>n[0]==2?[n[1],n[2],n[3],n[4]]:n[0]==1?[n[1],n[2],n[1],n[2]]:null;
function L(q){let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o}
function X(A){let o=[];for(const a of A){let q=U(a);for(const v of q?L(q):[V(a)]){let y=q?v:n(v);if(I(y))return y;if(typeof y=='number')o.push(y)}}return o}
function K(v,A,t){let f=-1;for(let j=0;j<A.length;j++){let x=A[j];if(x===null||v===null||I(x)||I(v)||k(x)!=k(v))continue;let y=o(x,v);if(t==0){if(y==0)return j}else if(t==1?y<=0:y>=0)f=j;else break}return f}
function H(A,l){if(Z(A,1,2))return V0;let u=t(V(A[0]));if(I(u))return u;let c=A.length==2?W(A[1]):1;if(I(c))return c;if(c<0)return V0;return l?u.slice(0,c):c==0?'':u.slice(-c)}
function Y(A,k){if(Z(A,1,1))return V0;let x=n(V(A[0]));if(I(x))return x;x=Math.floor(x);if(x<61||x>2958465)return U0;let T=new Date((x-25569)*864e5);return[T.getUTCFullYear(),T.getUTCMonth()+1,T.getUTCDate()][k]}
const ag=(A,f)=>{let x=X(A);return I(x)?x:f(x)};
const FN={
SUM:A=>ag(A,x=>F(x.reduce((a,b)=>a+b,0))),
AVERAGE:A=>ag(A,x=>x.length?F(x.reduce((a,b)=>a+b,0)/x.length):D0),
MIN:A=>ag(A,x=>x.length?Math.min(...x):0),
MAX:A=>ag(A,x=>x.length?Math.max(...x):0),
COUNT:A=>{let c=0;for(const a of A){let q=U(a);if(q){for(const v of L(q))if(typeof v=='number')c++}else{let v=V(a);if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!I(n(v))))c++}}return c},
IF:A=>{if(Z(A,2,3))return V0;let c=b(V(A[0]));if(I(c))return c;return c?V(A[1]):A.length==3?V(A[2]):false},
VLOOKUP:A=>{if(Z(A,3,4))return V0;let v=V(A[0]);if(I(v))return v;if(v===null)return A0;let q=U(A[1]);if(!q)return V0;let c=W(A[2]);if(I(c))return c;let ap=A.length==4?b(V(A[3])):true;if(I(ap))return ap;if(c<1)return V0;if(c>q[2]-q[0]+1)return R0;let k=K(v,L([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?A0:G(q[0]+c-1,q[1]+k)},
INDEX:A=>{if(Z(A,2,3))return V0;let q=U(A[0]);if(!q)return V0;let r=W(A[1]);if(I(r))return r;let c=1;if(A.length==3){c=W(A[2]);if(I(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V0;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R0;return G(q[0]+c-1,q[1]+r-1)},
MATCH:A=>{if(Z(A,2,3))return V0;let v=V(A[0]);if(I(v))return v;if(v===null)return A0;let q=U(A[1]);if(!q)return V0;let t=1;if(A.length==3){t=W(A[2]);if(I(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A0;let k=K(v,L(q),t);return k<0?A0:k+1},
CONCAT:A=>{let s='';for(const a of A){let q=U(a);for(const v of q?L(q):[V(a)]){let u=t(v);if(I(u))return u;s+=u}}return s},
LEFT:A=>H(A,1),
RIGHT:A=>H(A,0),
LEN:A=>{if(Z(A,1,1))return V0;let u=t(V(A[0]));return I(u)?u:u.length},
DATE:A=>{if(Z(A,3,3))return V0;let p=[];for(const a of A){let x=W(a);if(I(x))return x;p.push(x)}let[y,m,D]=p;if(y<1900||y>9999)return U0;let M=y*12+m-1,yy=Math.floor(M/12),T=new Date(0);T.setUTCFullYear(yy,M-yy*12,1);let s=T.getTime()/864e5+25569+D-1;return!Number.isFinite(s)||s<61||s>2958465?U0:s},
YEAR:A=>Y(A,0),
MONTH:A=>Y(A,1),
DAY:A=>Y(A,2)};
function B(op,a,b){if(op=='&'){let s=t(a);if(I(s))return s;let u=t(b);return I(u)?u:s+u}if(!'+-*/^'.includes(op)){if(I(a))return a;if(I(b))return b;let y=o(a,b);return op=='='?y==0:op=='<>'?y!=0:op=='<'?y<0:op=='>'?y>0:op=='<='?y<=0:y>=0}let x=n(a);if(I(x))return x;let y=n(b);if(I(y))return y;if(op=='/')return y==0?D0:F(x/y);if(op!='^')return F({'+':x+y,'-':x-y,'*':x*y}[op]);if(x==0&&y==0)return U0;if(x==0&&y<0)return D0;let p=x**y;return p!=p?U0:F(p)}
function V(a){switch(a[0]){case 0:return a[1];case 1:return G(a[1],a[2]);case 2:return V0;case 3:return N0;case 4:{let v=V(a[2]);if(a[1]=='+')return v;let x=n(v);return I(x)?x:-x||0}case 5:{let x=n(V(a[1]));return I(x)?x:x/100}case 7:{let f=FN[a[1]];return f?f(a[2]):N0}default:return B(a[1],V(a[2]),V(a[3]))}}
function J(n,S,Q){let k=n[0];if(k==1)S.push(n);else if(k==2)Q.push(n);else{let c=n[0]==6?[n[2],n[3]]:n[0]==4?[n[2]]:n[0]==5?[n[1]]:n[0]==7?n[2]:[];for(const a of c)J(a,S,Q)}}
function bd(cs){AT=new Map();FM=new Set();for(const cl of cs){let k=cl[1]*32+cl[0],f=cl[2][0]=='=';AT.set(k,[f,f&&P(cl[2].slice(1)),f?undefined:cn(cl[2])]);if(f)FM.add(k)}DP=new Map();for(const k of FM){let S=[],Q=[];J(AT.get(k)[1],S,Q);let d=new Set();for(const s of S){let g=s[2]*32+s[1];if(FM.has(g))d.add(g)}for(const q of Q)for(const g of FM){let c=g%32,r=(g-c)/32;if(c>=q[1]&&c<=q[3]&&r>=q[2]&&r<=q[4])d.add(g)}DP.set(k,d)}CI=new Set();for(const k of FM){let S=new Set([k]),Q=[...DP.get(k)];while(Q.length){let x=Q.pop();if(x==k){CI.add(k);break}if(!S.has(x)){S.add(x);Q.push(...DP.get(x))}}}}
const fm=v=>I(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0);
const IN=process.env.MAKEFUN_INPUT_DIR||'/input',OU=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of readdirSync(IN)){let cs=[];for(const l of readFileSync(`${IN}/${id}/workbook.txt`,'utf8').split('\n')){if(!l)continue;let t=l.indexOf('\t');cs.push([l.charCodeAt(0)-64,+l.slice(1,t),l.slice(t+1),l.slice(0,t)])}bd(cs);mkdirSync(`${OU}/${id}`,{recursive:true});writeFileSync(`${OU}/${id}/values.txt`,cs.filter(c=>c[2][0]=='=').map(c=>c[3]+'\t'+fm(G(c[0],c[1]))+'\n').join(''))}
