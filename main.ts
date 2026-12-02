import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const $d='#DIV/0!',$v='#VALUE!',$r='#REF!',$n='#NAME?',$a='#N/A',$u='#NUM!',$c='#CIRC!';
const H=c=>{throw{e:c}},fl=Math.floor,tr=Math.trunc,mn=Math.min,mx=Math.max,fin=x=>isFinite(x)?x:H($u);
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const RE=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const ts=[];let a=0,m,i=0;RE.lastIndex=0;while(a<s.length){if(/^\s*$/.test(s.slice(a)))break;RE.lastIndex=a;if(!(m=RE.exec(s)))throw 0;a=RE.lastIndex;ts.push(m[1]!==undefined?[0,+m[1]]:m[2]!==undefined?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]!==undefined?[2,m[3].replaceAll('$','')]:m[4]!==undefined?[3,m[4].toUpperCase()]:[4,m[5]]);}
const o=v=>ts[i]&&ts[i][0]===4&&ts[i][1]===v,x=v=>{if(!o(v))throw 0;i++},lv=['^','*/','+-','&','=<> < ><= >='];
const q=()=>{const t=ts[i++];if(!t)throw 0;if(t[0]<2)return['l',t[1]];if(t[0]===2){const p=t[1].split(':'),A=C(p[0]);if(p.length<2)return['r',A[0],A[1]];const B=C(p[1]);return['g',mn(A[0],B[0]),mn(A[1],B[1]),mx(A[0],B[0]),mx(A[1],B[1])];}if(t[0]===3){if(o('(')){i++;const a=[];if(!o(')')){a.push(e(4));while(o(',')){i++;a.push(e(4));}}x(')');return['f',t[1],a];}if(t[1]==='TRUE'||t[1]==='FALSE')return['l',t[1]==='TRUE'];return['n',t[1]];}if(t[1]==='('){const y=e(4);x(')');return y;}throw 0;};
const u=()=>{if(o('-')||o('+')){const v=ts[i++][1];return['u',v,u()];}return q();};
const p=()=>{let a=u();while(o('%')){i++;a=['p',a];}return a;};
const e=l=>{let a=l?e(l-1):p();while(ts[i]&&ts[i][0]===4&&lv[l].includes(ts[i][1])){const y=ts[i++][1];a=['b',y,a,l?e(l-1):p()];}return a;};
const t=e(4);if(ts[i])throw 0;return t;}
const EP=Date.UTC(1899,11,30);
function W(text){const at=[];for(const line of text.split('\n')){if(!line)continue;const b=line.indexOf('\t'),ref=line.slice(0,b),c=ref.charCodeAt(0)-64,r=+ref.slice(1),s=line.slice(b+1),f=s[0]==='=';const x={c,r,f,ref};if(f)x.a=P(s.slice(1));else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;at[r*32+c]=x;}
const fs=at.filter(x=>x.f),dep=new Map();for(const f of fs){const o=new Set();const w=n=>{if(!Array.isArray(n))return;if(n[0]==='r'){const g=at[n[2]*32+n[1]];if(g&&g.f)o.add(g);}else if(n[0]==='g'){for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g);}else for(const a of n)w(a);};w(f.a);dep.set(f,[...o]);}
const ci=new Set();for(const f of fs){const seen=new Set([f]),st=[f];let c=0;while(st.length&&!c){const v=st.pop();for(const w of dep.get(v)){if(w===f){c=1;break;}if(!seen.has(w)){seen.add(w);st.push(w);}}}if(c)ci.add(f);}
const G=(c,r)=>{const x=at[r*32+c];if(x===undefined)return null;if(!x.f)return x.v;if(ci.has(x))return{e:$c};if(x.v===undefined){try{x.v=E(x.a)}catch(e){x.v=e}if(x.v===null)x.v=0;}return x.v;};
const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(v?.e)throw v;if(typeof v==='boolean')return v?1:0;const m=NT.exec(v);return m===null?H($v):+m[1]/(m[2]?100:1);};
const X=v=>{if(typeof v==='string')return v;if(v===null)return'';if(v?.e)throw v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return v?+v.toPrecision(15)+'':'0';};
const B=v=>{if(typeof v==='boolean')return v;if(v?.e)throw v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:H($v);};
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const nz=(a,b)=>a===null?(typeof b==='number'?0:typeof b==='string'?'':false):a;
const K=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0;}return a<b?-1:a>b?1:0;};
const Y=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const S=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o;};
const U=a=>{const o=[];for(const g of a){const q=Y(g);if(q!==null){for(const v of S(q)){if(v?.e)throw v;if(typeof v==='number')o.push(v);}}else o.push(N(E(g)));}return o;};
const L=(v,l,t)=>{let f=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x===null||v===null||x?.e||v?.e||R(x)!==R(v))continue;const o=K(x,v);if(t===0){if(o===0)return j;}else if(t===1?o<=0:o>=0)f=j;else break;}return f;};
const ar=(a,n,m)=>{if(a.length<n||a.length>m)H($v);};
const D=(a,l)=>{ar(a,1,2);const t=X(E(a[0])),n=a.length===2?tr(N(E(a[1]))):1;if(n<0)H($v);return l?t.slice(0,n):n===0?'':t.slice(-n);};
const Q=(a,k)=>{ar(a,1,1);const n=fl(N(E(a[0])));if(n<61||n>2958465)H($u);const t=new Date(EP+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];};
const F={
SUM:a=>fin(U(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=U(a);if(!x.length)H($d);return fin(x.reduce((s,v)=>s+v,0)/x.length);},
MIN:a=>{const x=U(a);return x.length?mn(...x):0;},
MAX:a=>{const x=U(a);return x.length?mx(...x):0;},
COUNT:a=>{let n=0;for(const g of a){const q=Y(g);if(q!==null){for(const v of S(q))if(typeof v==='number')n++;continue;}let v;try{v=E(g)}catch(e){continue}if(typeof v==='number')n++;else if(typeof v==='boolean'||(typeof v==='string'&&NT.test(v)))n++;}return n;},
IF:a=>{ar(a,2,3);const c=B(E(a[0]));return c?E(a[1]):a.length===3?E(a[2]):false;},
VLOOKUP:a=>{ar(a,3,4);const v=E(a[0]);if(v?.e)return v;if(v===null)H($a);const q=Y(a[1]);if(q===null)H($v);const col=tr(N(E(a[2]))),ap=a.length===4?B(E(a[3])):true;if(col<1)H($v);if(col>q[2]-q[0]+1)H($r);const k=L(v,S([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)H($a);return G(q[0]+col-1,q[1]+k);},
INDEX:a=>{ar(a,2,3);const q=Y(a[0]);if(q===null)H($v);let row=tr(N(E(a[1]))),col=1;if(a.length===3)col=tr(N(E(a[2])));else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}if(row<1||col<1)H($v);if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)H($r);return G(q[0]+col-1,q[1]+row-1);},
MATCH:a=>{ar(a,2,3);const v=E(a[0]);if(v?.e)return v;if(v===null)H($a);const q=Y(a[1]);if(q===null)H($v);let t=1;if(a.length===3)t=Math.sign(tr(N(E(a[2]))));if(q[1]!==q[3]&&q[0]!==q[2])H($a);const k=L(v,S(q),t);if(k<0)H($a);return k+1;},
CONCAT:a=>{let s='';for(const g of a){const q=Y(g);for(const v of q!==null?S(q):[E(g)])s+=X(v);}return s;},
LEFT:a=>D(a,1),
RIGHT:a=>D(a,0),
LEN:a=>{ar(a,1,1);return X(E(a[0])).length;},
DATE:a=>{ar(a,3,3);const p=a.map(g=>tr(N(E(g))));if(p[0]<1900||p[0]>9999)H($u);const t=new Date(0);t.setUTCFullYear(p[0],p[1]-1,p[2]);const s=(t.getTime()-EP)/864e5;if(!(s>=61&&s<=2958465))H($u);return s;},
YEAR:a=>Q(a,0),
MONTH:a=>Q(a,1),
DAY:a=>Q(a,2),
};
const E=n=>{switch(n[0]){case 'l':return n[1];case 'r':{const v=G(n[1],n[2]);if(v?.e)throw v;return v;}case 'g':H($v);case 'n':H($n);case 'u':{const v=E(n[2]);if(n[1]==='+')return v;return 0-N(v);}case 'p':return N(E(n[1]))/100;case 'f':{const f=F[n[1]];if(f===undefined)H($n);return f(n[2]);}case 'b':{const a=E(n[2]);if(a?.e)throw a;return Z(n[1],a,E(n[3]));}}};
const Z=(op,a,b)=>{if(op==='&')return X(a)+X(b);if('<=>'.includes(op[0])){if(b?.e)throw b;const o=K(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}const x=N(a),y=N(b);if(op==='^'){if(x===0){if(y===0)H($u);if(y<0)H($d);}const p=x**y;if(p!==p)H($u);return fin(p);}return op==='/'?(y===0?H($d):fin(x/y)):fin(op==='+'?x+y:op==='-'?x-y:x*y);};
const V=v=>v?.e?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v||0);
return at.filter(x=>x.f).map(x=>x.ref+'\t'+V(G(x.c,x.r))+'\n').join('');}
for(const id of readdirSync(I)){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
