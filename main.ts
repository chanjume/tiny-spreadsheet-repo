import fs from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
const $d='#DIV/0!',$v='#VALUE!',$r='#REF!',$n='#NAME?',$a='#N/A',$u='#NUM!',$c='#CIRC!'
const H=c=>{throw c},tr=Math.trunc,mn=Math.min,mx=Math.max,fin=x=>isFinite(x)?x:H($u)
const J=v=>{if(v?.e)throw v.e}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const RE=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)]
function P(s){const ts=[];let a=0,m,i=0;while(a<s.length){if(!s.slice(a).trim())break;RE.lastIndex=a;if(!(m=RE.exec(s)))H(0);a=RE.lastIndex;let k=1;while(m[k]==undefined)k++;ts.push([k-1,k==1?+m[1]:k==2?m[2].slice(1,-1).replaceAll('""','"'):k==3?m[3].replaceAll('$',''):k==4?m[4].toUpperCase():m[5]])}
const o=v=>ts[i]?.[0]==4&&ts[i][1]==v,x=v=>o(v)?i++:H(0),lv=['^','*/','+-','&','=<>']
const q=()=>{const t=ts[i++];if(!t)H(0);if(t[0]<2)return['l',t[1]];if(t[0]==2){const p=t[1].split(':'),A=C(p[0]),B=p[1]&&C(p[1]);return B?['g',mn(A[0],B[0]),mn(A[1],B[1]),mx(A[0],B[0]),mx(A[1],B[1])]:['r',A[0],A[1]]}if(t[0]==3){if(o('(')){i++;const a=[];if(!o(')'))do{a.push(e(4))}while(o(',')&&i++);x(')');return['f',t[1],a]}const w=t[1];return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n',w]}if(t[1]!='(')H(0);const y=e(4);x(')');return y}
const p=()=>{let a=o('-')||o('+')?['u',ts[i++][1],p()]:q();while(o('%'))i++,a=['p',a];return a}
const e=l=>{const d=()=>l?e(l-1):p();let a=d();while(ts[i]?.[0]==4&&lv[l].includes(ts[i][1][0]))a=['b',ts[i++][1],a,d()];return a}
const t=e(4);if(ts[i])H(0);return t}
function W(text){const at=[];for(const line of text.split('\n'))if(line){const[ref,s]=line.split('\t'),[c,r]=C(ref),f=s[0]=='=';const x={c,r,ref};if(f)x.a=P(s.slice(1));else x.v=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;at[r<<5|c]=x}
const fs=at.filter(x=>x.a);for(const f of fs){const o=new Set(),w=n=>{if(n[0]=='r'){const g=at[n[2]<<5|n[1]];if(g?.a)o.add(g)}else if(n[0]=='g'){for(const g of fs)if(g.c>=n[1]&g.c<=n[3]&g.r>=n[2]&g.r<=n[4])o.add(g)}else if(Array.isArray(n))for(const a of n)w(a)};w(f.a);f.d=[...o]}
const ci=new Set(),rc=(v,t,s)=>{for(const w of v.d)w==t?ci.add(t):s.has(w)||(s.add(w),rc(w,t,s))};for(const f of fs)rc(f,f,new Set([f]))
const G=(c,r)=>{const x=at[r<<5|c];if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return{e:$c};try{x.v??=E(x.a)}catch(e){x.v={e}}return x.v??0}
const N=v=>{if(typeof v=='number')return v;if(v==null)return 0;J(v);if(typeof v=='boolean')return+v;const m=NT.exec(v);return m?+m[1]/100**!!m[2]:H($v)}
const X=v=>{if(typeof v=='string')return v;if(v==null)return'';J(v);if(typeof v=='boolean')return v?'TRUE':'FALSE';return v?v.toPrecision(15)*1+'':'0'}
const B=v=>{if(typeof v=='boolean')return v;J(v);if(v==null)return false;if(typeof v=='number')return v!=0;const u=v.toUpperCase();return u=='TRUE'||u!='FALSE'&&H($v)}
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2
const K=(a,b)=>{a??=[0,'',false][R(b)];b??=[0,'',false][R(a)];const x=R(a),y=R(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const Y=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null
const S=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(G(c,r));return o}
const U=a=>{const o=[];for(const g of a){const q=Y(g);if(q)for(const v of S(q)){J(v);if(typeof v=='number')o.push(v)}else o.push(N(E(g)))}return o}
const L=(v,l,t)=>{let f=-1,j=0;for(const x of l){const k=j++;if(x==null||v==null||x?.e||v?.e||R(x)!=R(v))continue;const o=K(x,v);if(!t&&!o)return k;if(t){if(t>0?o<=0:o>=0)f=k;else break}}return f}
const ar=(a,n,m)=>{if(a.length<n|a.length>m)H($v)}
const T=(a,i)=>tr(N(E(a[i])))
const D=(a,l)=>{ar(a,1,2);const t=X(E(a[0])),n=a[1]?T(a,1):1;if(n<0)H($v);return l?t.slice(0,n):n?t.slice(-n):''}
const Q=(a,k)=>{ar(a,1,1);const n=T(a,0);if(n<61|n>2958465)H($u);const t=new Date(864e5*(n-25569));return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
const F={
SUM:a=>fin(U(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=U(a);return x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):H($d)},
MIN:a=>{const x=U(a);return x.length&&mn(...x)},
MAX:a=>{const x=U(a);return x.length&&mx(...x)},
COUNT:a=>{let n=0;for(const g of a){const q=Y(g);if(q)for(const v of S(q))typeof v=='number'&&n++;else{let v;try{v=E(g)}catch{continue}n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NT.test(v)?1:0}}return n},
IF:a=>{ar(a,2,3);const c=B(E(a[0]));return c?E(a[1]):a[2]?E(a[2]):false},
VLOOKUP:a=>{ar(a,3,4);const v=E(a[0]);if(v?.e)return v;if(v==null)H($a);const q=Y(a[1]);if(q==null)H($v);const col=T(a,2),ap=!a[3]||B(E(a[3]));if(col<1)H($v);if(col>q[2]-q[0]+1)H($r);const k=L(v,S([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)H($a);return G(q[0]+col-1,q[1]+k)},
INDEX:a=>{ar(a,2,3);const q=Y(a[0]);if(q==null)H($v);let row=T(a,1),col=1;if(a[2])col=T(a,2);else if(q[1]==q[3]&q[2]>q[0]){col=row;row=1}if(row<1|col<1)H($v);if(row>q[3]-q[1]+1|col>q[2]-q[0]+1)H($r);return G(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{ar(a,2,3);const v=E(a[0]);if(v?.e)return v;if(v==null)H($a);const q=Y(a[1]);if(q==null)H($v);let t=1;if(a[2])t=Math.sign(T(a,2));if(q[1]!=q[3]&q[0]!=q[2])H($a);const k=L(v,S(q),t);if(k<0)H($a);return k+1},
CONCAT:a=>{let s='';for(const g of a){const q=Y(g);for(const v of q?S(q):[E(g)])s+=X(v)}return s},
LEFT:a=>D(a,1),
RIGHT:a=>D(a,0),
LEN:a=>{ar(a,1,1);return X(E(a[0])).length},
DATE:a=>{ar(a,3,3);const p=a.map(g=>T([g],0));if(p[0]<1900|p[0]>9999)H($u);const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(!(s>=61&s<=2958465))H($u);return s},
YEAR:a=>Q(a,0),
MONTH:a=>Q(a,1),
DAY:a=>Q(a,2)
}
const E=n=>{switch(n[0]){case 'l':return n[1];case 'r':return G(n[1],n[2]);case 'g':H($v);case 'n':H($n);case 'u':return n[1]=='+'?E(n[2]):-N(E(n[2]));case 'p':return N(E(n[1]))/100;case 'f':{const f=F[n[1]];return f?f(n[2]):H($n)}case 'b':{const a=E(n[2]);J(a);return Z(n[1],a,E(n[3]))}}}
const Z=(op,a,b)=>{if(op=='&')return X(a)+X(b);if(op[0]>'/'&&op[0]<'^'){J(b);const o=K(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}const x=N(a),y=N(b);if(op=='^'){if(!x){if(!y)H($u);if(y<0)H($d)}const p=Math.pow(x,y);if(p!=p)H($u);return fin(p)}return op=='/'?y?fin(x/y):H($d):fin(op=='+'?x+y:op=='-'?x-y:x*y)}
const V=v=>v?.e||(typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v)
return fs.map(x=>x.ref+'\t'+V(G(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
