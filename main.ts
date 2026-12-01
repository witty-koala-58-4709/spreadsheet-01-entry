import*as fs from'node:fs';
const[D0,V0,R0,N0,A0,U0,C0]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e})),I=v=>v&&v.e,F=x=>isFinite(x)?x:U0,N=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v=='number'||v==null?v||0:I(v)?v:typeof v=='boolean'?+v:(v=v.match(N))?+v[1]/(v[2]?100:1):V0;
const t=v=>typeof v=='string'||v==null?v||'':I(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const b=v=>typeof v=='boolean'?v:I(v)?v:v==null?!1:typeof v=='number'?v!=0:({TRUE:1,FALSE:0})[(v=v.toUpperCase())]??V0;
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2,z=v=>typeof v=='number'?0:typeof v=='string'?'':!1;
function o(a,b){a??=z(b);b??=z(a);let x=k(a),y=k(b);if(x!=y)return x-y;if(x==1){a=a.toLowerCase(),b=b.toLowerCase()}return(a>b)-(a<b)}
const w=v=>I(v)?v:Math.trunc(v),Z=(A,a,b)=>A.length<a||A.length>b,W=a=>w(n(a()));
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const u2=a=>a.r||null;
function P(s){let A=[],m;for(R.lastIndex=0;m=R.exec(s);)A.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[2,m[3].replace(/\$/g,'')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]]);let i=0;const j=v=>A[i]&&A[i][0]==4&&A[i][1]==v,x=v=>{if(!j(v))throw 0;i++},z=(nx,op)=>()=>{let a=nx();while(A[i]?.[0]==4&&op.includes(A[i][1])){let o=A[i++][1],l=a,r=nx();a=()=>B(o,l(),r())}return a},p=()=>{let y=A[i++];if(y[0]<2)return()=>y[1];if(y[0]==2){let B=y[1].split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),a=B[0],c=B[1],r=c?[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]:[a[0],a[1],a[0],a[1]];DS.push(r);let f=()=>c?V0:G(a[0],a[1]);f.r=r;return f}if(y[0]==3){if(j('(')){i++;let B=[];for(;!j(')');i+=j(','))B.push(cm());x(')');let f=FN[y[1]];return()=>f?f(B):N0}return()=>({TRUE:!0,FALSE:!1})[y[1]]??N0}if(y[1]=='('){let B=cm();x(')');return B}throw 0},u=()=>{let a,v;if(j('-')){i++;v=u();a=()=>{let x=n(v());return I(x)?x:0-x}}else if(j('+')){i++;a=u()}else a=p();while(j('%')){i++;let q=a;a=()=>{let x=n(q());return I(x)?x:x/100}}return a},cm=['^','*/','+-','&','<><=>='].reduce(z,u);let r=cm();if(A[i])throw 0;return r}
let AT,FM,DP,CI,DS;
const cn=v=>v[0]=="'"?v.slice(1):({TRUE:!0,FALSE:!1})[v]??(+v==+v?+v:v);
function G(c,r){let k=r*32+c,x=AT[k];return!x?null:!x[0]?x[2]:CI[k]?C0:x[2]??(x[2]=x[1]()??0)}
function L(q){let[a,b,e,f]=q,o=[];for(let r=b;r<=f;r++)for(let c=a;c<=e;c++)o.push(G(c,r));return o}
function E(A,f){for(const a of A){let q=a.r;for(const v of q?L(q):[a()]){let r=f(v,q,q?v:n(v));if(r)return r}}}
function K(v,A,t){if(v==null||I(v))return-1;let f=-1,j=-1;for(const x of A){j++;if(x==null||I(x)||k(x)!=k(v))continue;let y=o(x,v);if(t?t*y<=0:!y){if(!t)return j;f=j}else if(t)break}return f}
function H(A,l){if(Z(A,1,2))return V0;let u=t(A[0]()),c;if(I(u))return u;c=A[1]?W(A[1]):1;if(I(c))return c;if(c<0)return V0;return l?u.slice(0,c):u.slice(u.length-c)}
function Y(A,k){if(Z(A,1,1))return V0;let x=n(A[0]());if(I(x))return x;if(x<61|x>2958465)return U0;x|=0;let T=new Date((x-25569)*864e5);return[T.getUTCFullYear(),T.getUTCMonth()+1,T.getUTCDate()][k]}
const ag=(A,f)=>{let o=[],r=E(A,(v,q,y)=>{if(I(y))return y;if(typeof y=='number')o.push(y)});return r??f(o)},S=x=>x.reduce((a,b)=>a+b,0);
const FN={
SUM:A=>ag(A,x=>F(S(x))),
AVERAGE:A=>ag(A,x=>x.length?F(S(x)/x.length):D0),
MIN:A=>ag(A,x=>x.length?Math.min(...x):0),
MAX:A=>ag(A,x=>x.length?Math.max(...x):0),
COUNT:A=>{let c=0;E(A,(v,q,y)=>{if(v!=null&&typeof y=='number')c++});return c},
IF:A=>{if(Z(A,2,3))return V0;let c=b(A[0]());if(I(c))return c;return c?A[1]():A[2]?A[2]():!1},
VLOOKUP:A=>{if(Z(A,3,4))return V0;let v=A[0](),q,c,ap,k;if(I(v))return v;if(v==null)return A0;q=u2(A[1]);if(!q)return V0;c=W(A[2]);if(I(c))return c;ap=A[3]?b(A[3]()):!0;if(I(ap))return ap;if(c<1|c>q[2]-q[0]+1)return c<1?V0:R0;k=K(v,L([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?A0:G(q[0]+c-1,q[1]+k)},
INDEX:A=>{if(Z(A,2,3))return V0;let q=u2(A[0]),r,c=1;if(!q)return V0;r=W(A[1]);if(I(r))return r;if(A[2]){c=W(A[2]);if(I(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1|c<1)return V0;if(r>q[3]-q[1]+1|c>q[2]-q[0]+1)return R0;return G(q[0]+c-1,q[1]+r-1)},
MATCH:A=>{if(Z(A,2,3))return V0;let v=A[0](),q,t=1;if(I(v))return v;if(v==null)return A0;q=u2(A[1]);if(!q)return V0;if(A[2]){t=W(A[2]);if(I(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A0;let k=K(v,L(q),t);return k<0?A0:k+1},
CONCAT:A=>{let s='',r=E(A,v=>{let u=t(v);if(I(u))return u;s+=u});return r??s},
LEFT:A=>H(A,1),
RIGHT:A=>H(A,0),
LEN:A=>{if(Z(A,1,1))return V0;let u=t(A[0]());return I(u)?u:u.length},
DATE:A=>{if(Z(A,3,3))return V0;let[y,m,D]=A.map(W),e=[y,m,D].find(I);if(e)return e;if(y<1900|y>9999)return U0;let M=y*12+m-1,yy=M/12|0,s=Date.UTC(yy+400,M%12,D)/864e5-120528;return s<61|s>2958465?U0:s},
YEAR:A=>Y(A,0),
MONTH:A=>Y(A,1),
DAY:A=>Y(A,2)};
function B(op,a,b){if(I(a))return a;if(!'+-*/^'.includes(op)){if(I(b))return b;if(op=='&')return t(a)+t(b);let y=o(a,b);return{'=':y==0,'<>':y!=0,'<':y<0,'>':y>0,'<=':y<=0,'>=':y>=0}[op]}let x=n(a),y;if(I(x))return x;y=n(b);if(I(y))return y;if(op=='/')return!y?D0:F(x/y);if(op=='^')return!x?!y?U0:y<0?D0:F(0):F(x**y);return F({'+':x+y,'-':x-y,'*':x*y}[op])}
function bd(cs){AT={},FM={};for(const cl of cs){let k=cl[1]*32+cl[0],f=cl[2][0]=='=';DS=[];AT[k]=[f,f&&P(cl[2].slice(1)),f?undefined:cn(cl[2]),DS];if(f)FM[k]=1}DP={},CI={};for(const k in FM){let d=[];for(const e of AT[k][3])for(const g in FM){let c=g%32,r=g/32|0;if(c>=e[0]&&c<=e[2]&&r>=e[1]&&r<=e[3])d.push(g)}DP[k]=d}for(const k in FM){let s={[k]:1},q=[...DP[k]],x;while(x=q.pop()){if(x==k){CI[k]=1;break}if(!s[x]){s[x]=1;q.push(...DP[x])}}}}
const fm=v=>I(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='number'?''+v:v==null?'0':t(v);
const IN=process.env.MAKEFUN_INPUT_DIR,OU=process.env.MAKEFUN_OUTPUT_DIR;
for(const id of fs.readdirSync(IN)){let cs=[];for(const l of fs.readFileSync(`${IN}/${id}/workbook.txt`,'utf8').split('\n')){if(!l)continue;let p=l.split('\t'),a=p[0];cs.push([a.charCodeAt(0)-64,+a.slice(1),p[1],a])}bd(cs);fs.mkdirSync(`${OU}/${id}`,{recursive:!0});fs.writeFileSync(`${OU}/${id}/values.txt`,cs.filter(c=>c[2][0]=='=').map(c=>`${c[3]}\t${fm(G(c[0],c[1]))}\n`).join(''))}
