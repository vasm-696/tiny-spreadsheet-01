import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c})),[D0,VA,RF,NM,NA,NU,CI]=E;
const e=v=>v!==null&&typeof v==='object'&&typeof v.e==='string',co=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tk(s){s=s.trimEnd();let o=[],a=0;while(a<s.length){TR.lastIndex=a;let m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;let j=1;while(m[j]===undefined)j++;o.push([j-1,[+m[1],m[2]?.slice(1,-1).replaceAll('""','"'),m[3]?.replaceAll('$',''),m[4]?.toUpperCase(),m[5]][j-1]])}return o}
function ps(s){let T=tk(s),i=0;
let is=v=>T[i]&&T[i][0]==4&&T[i][1]==v;
function pr(p){let t=T[i++],a;if(!t)throw 0;
if(t[0]<2)a=['l',t[1]];
else if(t[0]==2){let q=t[1].split(':'),c=co(q[0]);if(q.length==1)a=['r',c.c,c.r,c.c,c.r];else{let d=co(q[1]);a=['R',Math.min(c.c,d.c),Math.min(c.r,d.r),Math.max(c.c,d.c),Math.max(c.r,d.r)]}}
else if(t[0]==3){if(is('(')){i++;let A=[];if(!is(')')){A.push(pr(0));while(is(',')){i++;A.push(pr(0))}}if(!is(')'))throw 0;i++;a=['f',t[1],A]}else if(t[1]=='TRUE'||t[1]=='FALSE')a=['l',t[1]=='TRUE'];else a=['N',t[1]]}
else if(t[1]=='('){a=pr(0);if(!is(')'))throw 0;i++}
else if(t[1]=='-'||t[1]=='+')a=['g',t[1],pr(6)];
else throw 0;
while(T[i]&&T[i][0]==4){let o=T[i][1];if(o=='%'){i++;a=['p',a];continue}let j='=<>&+-*/^'.indexOf(o),q=o.length>1?1:j<0?-1:+'112233445'[j];if(q<p)break;i++;a=['b',o,a,pr(q+1)]}
return a}
let t=pr(0);if(T[i])throw 0;return t}
function sh(cl){let at=[];
for(let x of cl){let f=x.content[0]=='=',a=null,v;if(f){try{a=ps(x.content.slice(1))}catch{a=['l',VA]}}else{let c=x.content;v=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c}at[x.r*32+x.c]={...x,f,a,v}}
let G=at.filter(x=>x.f);
let nm=(n,o)=>{if(n[0]=='r'){let g=at[n[2]*32+n[1]];if(g&&g.f)o.push(g)}else if(n[0]=='R'){for(let g of G)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g)}else if(n[0]=='b'){nm(n[2],o);nm(n[3],o)}else if(n[0]=='g')nm(n[2],o);else if(n[0]=='p')nm(n[1],o);else if(n[0]=='f')for(let a of n[2])nm(a,o)};
for(let f of G){let o=[];nm(f.a,o);f.d=[...new Set(o)]}
let ci=new Set();
for(let f of G){let s=new Set(f.d);for(let u of s)for(let w of u.d)s.add(w);if(s.has(f))ci.add(f)}
let fi=x=>isFinite(x)?x:NU;
let vl=(c,r)=>{let x=at[r*32+c];if(x===undefined)return null;if(!x.f)return x.v;if(ci.has(x))return CI;if(x.v===undefined){try{x.v=ev(x.a)}catch(v){x.v=v}if(x.v===null)x.v=0}return x.v};
let NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(e(v))throw v;if(typeof v=='boolean')return v?1:0;let m=NR.exec(v);if(m!==null)return m[2]=='%'?+m[1]/100:+m[1];throw VA};
let tt=v=>{if(typeof v=='string')return v;if(v===null)return '';if(e(v))throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return Number(v.toPrecision(15))+''};
let tb=v=>{if(typeof v=='boolean')return v;if(e(v))throw v;if(v===null)return false;if(typeof v=='number')return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??VA};
let rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
let od=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;else b=typeof a=='number'?0:typeof a=='string'?'':false}let c=rk(a)-rk(b);if(c)return c<0?-1:1;if(rk(a)==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
let st=(a,b)=>a!==null&&b!==null&&!e(a)&&!e(b)&&typeof a==typeof b;
let rc=n=>n[0]=='r'||n[0]=='R'?n:null;
let cs=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
let ns=a=>{let o=[];for(let x of a){let q=rc(x);if(q!==null){for(let v of cs(q)){if(e(v))throw v;if(typeof v=='number')o.push(v)}}else o.push(tn(ev(x)))}return o};
let lk=(v,l,t)=>{let f=-1;for(let k=0,x;k<l.length;k++){x=l[k];if(!st(x,v))continue;let o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
let wn=a=>Math.trunc(tn(ev(a)));
let cn=(a,l,h)=>a.length>=l&&a.length<=h;
let FN={
SUM(a){return fi(ns(a).reduce((s,v)=>s+v,0))},
AVERAGE(a){let x=ns(a);if(!x.length)return D0;return fi(x.reduce((s,v)=>s+v,0)/x.length)},
MIN(a){let x=ns(a);let m=x.length?x[0]:0;for(let v of x)if(v<m)m=v;return m},
MAX(a){let x=ns(a);let m=x.length?x[0]:0;for(let v of x)if(v>m)m=v;return m},
COUNT(a){let n=0;for(let x of a){let q=rc(x);if(q!==null){for(let v of cs(q))n+=typeof v=='number'?1:0;continue}let v;try{v=ev(x)}catch{v=null}n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NR.exec(v)?1:0}return n},
IF(a){if(!cn(a,2,3))return VA;let c=tb(ev(a[0]));if(e(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):false},
VLOOKUP(a){if(!cn(a,3,4))return VA;let v=ev(a[0]);if(e(v))return v;if(v===null)return NA;let q=rc(a[1]);if(q===null)return VA;let c=wn(a[2]);let p=a.length==4?tb(ev(a[3])):true;if(e(p))return p;if(c<1)return VA;if(c>q[3]-q[1]+1)return RF;let k=FN.MATCH([a[0],['R',q[1],q[2],q[1],q[4]],['l',p?1:0]]);return vl(q[1]+c-1,q[2]+k-1)},
INDEX(a){if(!cn(a,2,3))return VA;let q=rc(a[0]);if(q===null)return VA;let r=wn(a[1]);let c=1;if(a.length==3)c=wn(a[2]);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VA;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return vl(q[1]+c-1,q[2]+r-1)},
MATCH(a){if(!cn(a,2,3))return VA;let v=ev(a[0]);if(e(v))return v;if(v===null)return NA;let q=rc(a[1]);if(q===null)return VA;let t=1;if(a.length==3)t=Math.sign(wn(a[2]));if(q[2]!=q[4]&&q[1]!=q[3])return NA;let k=lk(v,cs(q),t);if(k<0)throw NA;return k+1},
CONCAT(a){let s='';for(let x of a){let q=rc(x);for(let v of q!==null?cs(q):[ev(x)])s+=tt(v)}return s},
LEFT(a){return sd(a,1)},
RIGHT(a){return sd(a,0)},
LEN(a){if(!cn(a,1,1))return VA;return tt(ev(a[0])).length},
DATE(a){if(!cn(a,3,3))return VA;let[y,m,d]=a.map(wn);if(y<1900||y>9999)return NU;let mo=y*12+m-1,yy=Math.floor(mo/12),mm=mo-yy*12,s=(Date.UTC(yy<100?yy+400:yy,mm,1)-Date.UTC(1899,11,30))/864e5+d-1-(yy<100?146097:0);if(!(s>=61&&s<=2958465))return NU;return s},
YEAR(a){return pt(a,0)},
MONTH(a){return pt(a,1)},
DAY(a){return pt(a,2)}};
function sd(a,l){if(!cn(a,1,2))return VA;let t=tt(ev(a[0]));let n=a.length==2?wn(a[1]):1;if(n<0)return VA;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(!cn(a,1,1))return VA;let n=tn(ev(a[0]));n-=n%1;if(n<61||n>2958465)return NU;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':{let v=vl(n[1],n[2]);if(e(v))throw v;return v}
case'R':throw VA;
case'N':throw NM;
case'g':{let v=ev(n[2]);if(n[1]=='+')return v;let x=tn(v);return x==0?0:-x}
case'p':return tn(ev(n[1]))/100;
case'f':if(!FN[n[1]])throw NM;return FN[n[1]](n[2]);
case'b':return bi(n[1],ev(n[2]),ev(n[3]))}
throw 0}
function bi(o,a,b){if(o=='&')return tt(a)+tt(b);
if('<=>'.includes(o[0])){if(e(a))throw a;if(e(b))throw b;let d=od(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
let x=tn(a),y=tn(b);
if(o=='/')return y==0?D0:fi(x/y);if(o!='^')return fi(o=='+'?x+y:o=='-'?x-y:x*y);
if(x==0&&y==0)return NU;if(x==0&&y<0)return D0;let p=x**y;return p!==p?NU:fi(p)}
return vl}
let fm=v=>e(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':v+'';
for(let id of readdirSync(I)){let cl=[];
for(let l of readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!l)continue;let t=l.indexOf('\t'),f=l.slice(0,t);cl.push({ref:f,c:f.charCodeAt(0)-64,r:+f.slice(1),content:l.slice(t+1)})}
let S=sh(cl),o=O+'/'+id;mkdirSync(o,{recursive:true});
writeFileSync(o+'/values.txt',cl.filter(x=>x.content[0]=='=').map(x=>x.ref+'\t'+fm(S(x.c,x.r))+'\n').join(''))}
