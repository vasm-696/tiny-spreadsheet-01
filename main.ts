import q from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR||'/input',O=P.MAKEFUN_OUTPUT_DIR||'/output',M=Math;
const E='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c})),[D0,VA,RF,NM,NA,NU,CI]=E;
const e=v=>typeof v?.e=='string',co=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([^\W\d][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tk(s){s=s.trimEnd();let o=[],a=0;while(a<s.length){TR.lastIndex=a;let m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;let j=1;while(m[j]==null)j++;o.push([j-1,[+m[1],m[2]?.slice(1,-1).replaceAll('""','"'),m[3]?.replace(/\$/g,''),m[4]?.toUpperCase(),m[5]][j-1]])}return o}
function ps(s){let T=tk(s),i=0;
let is=v=>T[i]&&T[i][0]==4&&T[i][1]==v;
function pr(p){let t=T[i++],a;if(!t)throw 0;
if(t[0]<2)a=['l',t[1]];
else if(t[0]==2){let q=t[1].split(':'),c=co(q[0]),d=co(q[1]||q[0]);a=[q[1]?'R':'r',M.min(c.c,d.c),M.min(c.r,d.r),M.max(c.c,d.c),M.max(c.r,d.r)]}
else if(t[0]==3){if(is('(')){i++;let A=[];if(!is(')')){do A.push(pr(0));while(is(',')&&i++)}if(!is(')'))throw 0;i++;a=['f',t[1],A]}else a={TRUE:['l',true],FALSE:['l',false]}[t[1]]||['N',t[1]]}
else if(t[1]=='('){a=pr(0);if(!is(')'))throw 0;i++}
else if('+-'.includes(t[1]))a=['g',t[1],pr(6)];
else throw 0;
while(T[i]&&T[i][0]==4){let o=T[i][1];if(o=='%'){i++;a=['p',a];continue}let j='=<>&+-*/^'.indexOf(o),q=o[1]?1:j<0?-1:1+(j>>1);if(q<p)break;i++;a=['b',o,a,pr(q+1)]}
return a}
let t=pr(0);if(T[i])throw 0;return t}
function sh(cl){let at=[];
for(let x of cl){let f=x.content[0]=='=',a,v;if(f){try{a=ps(x.content.slice(1))}catch{a=['l',VA]}}else{let c=x.content;v=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c}at[x.r*32+x.c]={...x,f,a,v}}
let G=at.filter(x=>x.f);
let nm=(n,o)=>{let k=n[0];if(k=='r'){let g=at[n[2]*32+n[1]];g?.f&&o.push(g)}else if(k=='R'){for(let g of G)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g)}else if(k=='b'){nm(n[2],o);nm(n[3],o)}else if(k=='g'||k=='p')nm(n[1+(k=='g')],o);else if(k=='f')for(let a of n[2])nm(a,o)};
for(let f of G){let o=[];nm(f.a,o);f.d=[...new Set(o)]}
let ci=new Set();
for(let f of G){let s=new Set(f.d);for(let u of s)for(let w of u.d)s.add(w);if(s.has(f))ci.add(f)}
let th=v=>{throw v};
let fi=x=>isFinite(x)?x:NU;
let vl=(c,r)=>{let x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return CI;if(x.v==null){try{x.v=ev(x.a)??0}catch(v){x.v=v}}return x.v};
let NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let tn=v=>typeof v=='number'?v:v==null?0:e(v)?th(v):typeof v=='boolean'?+v:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:th(VA),m;
let tt=v=>typeof v=='string'?v:v==null?'':e(v)?th(v):typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
let tb=v=>typeof v=='boolean'?v:e(v)?th(v):v==null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??VA;
let rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
let dc=v=>typeof v=='number'?0:typeof v=='string'?'':false;
let od=(a,b)=>{if(a==null)a=dc(b);if(b==null)b=dc(a);let r=rk(a),c=r-rk(b);return c||(r==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))};
let rc=n=>n[0]=='r'||n[0]=='R'?n:null;
let cs=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
let ns=a=>{let o=[];for(let x of a){let q=rc(x);if(q!=null){for(let v of cs(q)){if(e(v))throw v;if(typeof v=='number')o.push(v)}}else o.push(tn(ev(x)))}return o};
let lk=(v,l,t)=>{let f=-1;for(let k=0,x;k<l.length;k++){x=l[k];if(x==null||v==null||e(x)||e(v)||typeof x!=typeof v)continue;let o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
let wn=a=>M.trunc(tn(ev(a)));
let cn=(a,l,h)=>a.length>=l&&a.length<=h;
let FN={
SUM:a=>fi(ns(a).reduce((s,v)=>s+v,0)),
AVERAGE(a){let x=ns(a);if(!x.length)return D0;return fi(x.reduce((s,v)=>s+v,0)/x.length)},
MIN(a){let x=ns(a);return x.length?x.reduce((m,v)=>v<m?v:m):0},
MAX(a){let x=ns(a);return x.length?x.reduce((m,v)=>v>m?v:m):0},
COUNT(a){let n=0;for(let x of a){let q=rc(x);if(q!=null){for(let v of cs(q))n+=typeof v=='number';continue}let v;try{v=ev(x)}catch{v=null}n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NR.test(v)}return n},
IF(a){if(!cn(a,2,3))return VA;let c=tb(ev(a[0]));return e(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP(a){let v,q,c,p,k;return cn(a,3,4)?(v=ev(a[0]),e(v)?v:v==null?NA:(q=rc(a[1]))==null?VA:(c=wn(a[2]),p=a[3]?tb(ev(a[3])):true,e(p)?p:c<1?VA:c>q[3]-q[1]+1?RF:(k=FN.MATCH([a[0],['R',q[1],q[2],q[1],q[4]],['l',p]]),vl(q[1]+c-1,q[2]+k-1)))):VA},
INDEX(a){if(!cn(a,2,3))return VA;let q=rc(a[0]);if(q==null)return VA;let r=wn(a[1]);let c=1;if(a[2])c=wn(a[2]);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VA;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return vl(q[1]+c-1,q[2]+r-1)},
MATCH(a){let v,q,t,k;return cn(a,2,3)?(v=ev(a[0]),e(v)?v:v==null?NA:(q=rc(a[1]))==null?VA:(t=a[2]?M.sign(wn(a[2])):1,q[2]!=q[4]&&q[1]!=q[3]?NA:(k=lk(v,cs(q),t))<0?th(NA):k+1)):VA},
CONCAT(a){let s='';for(let x of a){let q=rc(x);for(let v of q?cs(q):[ev(x)])s+=tt(v)}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN(a){if(!cn(a,1,1))return VA;return tt(ev(a[0])).length},
DATE(a){if(!cn(a,3,3))return VA;let[y,m,d]=a.map(wn),mo=y*12+m-1,yy=M.floor(mo/12),mm=mo-yy*12,k=yy<100?1:0,s=(Date.UTC(yy+400*k,mm,1)+2209161600000)/864e5+d-1-146097*k;return s>=61&&s<=2958465?s:NU},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function sd(a,l){let t,n;return cn(a,1,2)?(t=tt(ev(a[0])),n=a[1]?wn(a[1]):1,n<0?VA:l?t.slice(0,n):n==0?'':t.slice(-n)):VA}
function pt(a,k){let n,d;return cn(a,1,1)?(n=tn(ev(a[0])),n-=n%1,n<61||n>2958465?NU:(d=new Date((n-25569)*864e5),[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k])):VA}
function ev(n){let k=n[0];return k=='l'?n[1]:k=='r'?vl(n[1],n[2]):k=='R'?th(VA):k=='N'?th(NM):k=='g'?n[1]=='+'?ev(n[2]):-tn(ev(n[2]))||0:k=='p'?tn(ev(n[1]))/100:k=='f'?(FN[n[1]]||th(NM))(n[2]):k=='b'?bi(n[1],ev(n[2]),ev(n[3])):th(0)}
function bi(o,a,b){if(o=='&')return tt(a)+tt(b);
if('<=>'.includes(o[0])){if(e(a))throw a;if(e(b))throw b;let d=od(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
let x=tn(a),y=tn(b);
if(o=='/')return y==0?D0:fi(x/y);if(o!='^')return fi(o=='+'?x+y:o=='-'?x-y:x*y);
if(!x)return y==0?NU:y<0?D0:0;let p=x**y;return p!=p?NU:fi(p)}
return vl}
let fm=v=>e(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':v+'';
for(let id of q.readdirSync(I)){let cl=[];
for(let l of q.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!l)continue;let t=l.indexOf('\t'),f=l.slice(0,t);cl.push({ref:f,c:f.charCodeAt(0)-64,r:+f.slice(1),content:l.slice(t+1)})}
let S=sh(cl),o=O+'/'+id;q.mkdirSync(o,{recursive:true});
q.writeFileSync(o+'/values.txt',cl.map(x=>x.content[0]=='='?x.ref+'\t'+fm(S(x.c,x.r))+'\n':'').join(''))}
