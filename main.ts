const fs=require('fs'),T=c=>{throw c},B=-2209161600000,N=x=>num(ev(x))|0,ok=s=>{if(s<61||s>2958465)T('#NUM!');return s;};
let A,F,C,Y,G,Q,Z;
const num=v=>{
if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v==null)return 0;
v=v.trim();
let p=v.endsWith('%');
if(p)v=v.slice(0,-1);
let n=+v;
if(!v||/^[+-]?0[xXbBoO]/.test(v)||!isFinite(n))T('#VALUE!');
return p?n/100:n;
};
const txt=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const bol=v=>{if(typeof v=='string'){let s=v.toLowerCase();return s=='true'?true:s=='false'?false:T('#VALUE!');}return !!v;};
const bv=t=>t[0]=='n'?0:t[0]=='s'?'':false;
const sg=(x,y)=>{
x=x??bv(typeof y);y=y??bv(typeof x);
if(typeof x=='number'&&typeof y=='number')return x-y;if(typeof x!=typeof y)return typeof x=='number'||typeof y=='boolean'?-1:1;
if(typeof x=='string')return x.toLowerCase().localeCompare(y.toLowerCase());
return x-y;
};
function bin(o,x,y){
if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){let r=sg(x,y);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o];}
if(o=='&')return txt(x)+txt(y);
if(o=='^'){let a=num(x),b=num(y);if(!a){if(!b)T('#NUM!');if(b<0)T('#DIV/0!');}let r=Math.pow(a,b);if(!isFinite(r))T('#NUM!');return r;}
if(o=='*')return num(x)*num(y);
if(o=='/'){let a=num(x),b=num(y);if(b==0)T('#DIV/0!');return a/b;}
if(o=='+')return num(x)+num(y);if(o=='-')return num(x)-num(y);
return T('#VALUE!');
}
const lkp=(v,cs,t)=>{
if(!t)return cs.findIndex(c=>c!==undefined&&!sg(v,c));
let b=-1;
for(let i=0;i<cs.length;i++){let c=cs[i];if(c===undefined)continue;let r=sg(v,c);if(!r)return i;if(t*r>0)b=i;else if(t*r<0)break;}
return b;
};
const isR=t=>Array.isArray(t)&&(t[0]=='r'||t[0]=='R');
const rct=a=>{if(!isR(a))T('#VALUE!');let c=a[1]%26,r=(a[1]/26)|0;return a[0]=='r'?[c,r,c,r]:a.slice(1);};
const cls=(a,k)=>{let q=rct(a),o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(k?(()=>{try{return V(r*26+c)}catch{}})():V(r*26+c));return o;};
function V(i){
if(Y.has(i))T('#CIRC!');
let v=C[i];if(v!==undefined)return v;if(A[i]===undefined)return null;
return C[i]=ev(A[i]);
}
function ev(n){
if(typeof n!='object')return n;
if(n[0]=='r')return V(n[1]);if(n[0]=='R')T('#VALUE!');if(n[0]=='f')return cal(n[1],n[2]);if(n[0]=='E')T(n[1]);
if(n[0]=='u')return -num(ev(n[1]));if(n[0]=='%')return num(ev(n[1]))/100;
return bin(n[0],ev(n[1]),ev(n[2]));
}
const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11,SUM:19,AVERAGE:19,MIN:19,MAX:19,COUNT:19,CONCAT:19};
function cal(f,a){
let z=AR[f];if(a.length<(z/10|0)||a.length>z%10)T('#VALUE!');
if(f=='COUNT'){let n=0;for(let x of a){if(isR(x)){for(let v of cls(x,1))if(typeof v=='number')n++;}else{let v;try{v=ev(x)}catch{continue}if(v!=null){try{num(v);n++;}catch{}}}}return n;}
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){
let s=0,n=0,mn=1/0,mx=-1/0;for(let x of a){let r=isR(x);for(let v of r?cls(x):[ev(x)]){let y=r?v:num(v);if(typeof y=='number'){s+=y;n++;if(y<mn)mn=y;if(y>mx)mx=y;}}}
return f=='MIN'?(n?mn:0):f=='MAX'?(n?mx:0):!isFinite(s)?T('#NUM!'):f=='SUM'?s:n?s/n:T('#DIV/0!');
}
if(f=='IF'){let b=bol(ev(a[0]));return b?ev(a[1]):a.length>2?ev(a[2]):false;}
if(f=='VLOOKUP'){
let v=ev(a[0]);if(v==null)T('#N/A');
let q=rct(a[1]),c=N(a[2]),ap=a.length>3?bol(ev(a[3])):true;
if(c<1)T('#VALUE!');if(c>q[2]-q[0]+1)T('#REF!');
let p=lkp(v,cls(['R',q[0],q[1],q[0],q[3]],1),ap?1:0);if(p<0)T('#N/A');
return V((q[1]+p)*26+q[0]+c-1);}
if(f=='INDEX'){
let q=rct(a[0]),h=q[3]-q[1]+1,w=q[2]-q[0]+1,r,g,x=N(a[1]);
if(a.length==2){r=h==1&&w>1?1:x;g=h==1&&w>1?x:1;}else{r=x;g=N(a[2]);}
if(r<1||g<1)T('#VALUE!');if(r>h||g>w)T('#REF!');
return V((q[1]+r-1)*26+q[0]+g-1);}
if(f=='MATCH'){
let v=ev(a[0]);if(v==null)T('#N/A');
let t=a[1],q=rct(t),ty=1;
if(a.length>2){let x=N(a[2]);ty=x==0?0:x<0?-1:1;}
if(q[3]-q[1]+1>1&&q[2]-q[0]+1>1)T('#N/A');let p=lkp(v,cls(t,1),ty);return p<0?T('#N/A'):p+1;}
if(f=='CONCAT'){let s='';for(let x of a)for(let v of isR(x)?cls(x):[ev(x)])s+=txt(v);return s;}
if(f=='LEFT'||f=='RIGHT'){
let s=txt(ev(a[0])),n=1;
if(a.length>1)n=N(a[1]);if(n<0)T('#VALUE!');return f=='LEFT'?s.slice(0,n):n?s.slice(-n):'';}
if(f=='LEN')return txt(ev(a[0])).length;
if(f=='DATE'){
let y=N(a[0]),m=N(a[1]),d=N(a[2]);
if(y<1900||y>9999)T('#NUM!');return ok(Math.round((Date.UTC(y,m-1,d)-B)/864e5));}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){
let s=ok(Math.floor(num(ev(a[0])))),dt=new Date(B+s*864e5);
return f=='YEAR'?dt.getUTCFullYear():f=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate();}
return T('#VALUE!');
}
const P={'<>':1,'<=':1,'>=':1,'=':1,'<':1,'>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
let K,j;
function nu(){
let t=K[j];if(!t)return ['E','#NAME?'];
if(t=='-'||t=='+'){j++;let v=pe(6);return t=='-'?['u',v]:v;}
if(t=='('){j++;let v=pe(0);if(K[j]==')')j++;return v;}
if(t[0]=='"'){j++;return t.slice(1,-1).replace(/""/g,'"');}
if(/^\d/.test(t)){j++;return +t;}
let m=t.match(/[A-Za-z]+|\d+/g);
if(!m)return ['E','#NAME?'];j++;
let W2=m[0].toUpperCase(),dg=m[1];
if(K[j]=='('){j++;let a=[];if(K[j]!=')')for(;;){a.push(pe(0));if(K[j]!=',')break;j++;}if(K[j]==')')j++;return AR[W2]?['f',W2,a]:['E','#NAME?'];}
if(!dg){if(W2=='TRUE')return true;if(W2=='FALSE')return false;}
if(!dg||W2.length>1)return ['E','#NAME?'];
let cc=W2.charCodeAt(0)-65,rr=+dg-1,nd=['r',rr*26+cc];
if(K[j]==':'){j++;let m2=/^\$?([A-Za-z])\$?(\d+)$/.exec(K[j]);if(!m2)return ['E','#NAME?'];j++;let c2=m2[1].charCodeAt(0)-65,r2=+m2[2]-1;nd=['R',Math.min(cc,c2),Math.min(rr,r2),Math.max(cc,c2),Math.max(rr,r2)];}
Q.push(nd);return nd;
}
function pe(p){
let l=nu();
for(;;){let o=K[j];if(o=='%'){j++;l=['%',l];}else{let q=P[o];if(!q||q<p)break;j++;l=[o,l,pe(q+1)];}}
return l;
}
function pr(x){K=(x.match(/\s*("(?:[^"]|"")*"|[A-Za-z$]+\d*|\d+\.?\d*|<>|<=|>=|.)/g)||[]).map(t=>t.trim());j=0;return pe(0);}
function solve(t){
A=[];F=[];C=[];Y=new Set();G=[];Z=[];
for(let ln of t.split('\n')){if(!ln)continue;let y=ln.split('\t'),rf=y[0],ct=y[1],idx=(+rf.slice(1)-1)*26+rf.charCodeAt(0)-65;
if(ct[0]=='='){Q=[];A[idx]=pr(ct.slice(1));F.push(idx);G[idx]=rf;Z[idx]=Q;}
else C[idx]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;}
for(let fi of F){
let st=[fi],sn={};
while(st.length){let x=st.pop();if(x==fi&&sn[fi]){Y.add(fi);break;}if(sn[x])continue;sn[x]=1;
for(let r of Z[x]){if(r[0]=='r'){if(A[r[1]]!==undefined)st.push(r[1]);}else for(let g of F)if(g%26>=r[1]&&g%26<=r[3]&&(g/26|0)>=r[2]&&(g/26|0)<=r[4])st.push(g);}
}
}
let o='';
for(let fi of F){let v;try{v=V(fi);}catch(e){v={e:e};}o+=G[fi]+'\t'+(v==null?'0':v.e||(typeof v=='string'?JSON.stringify(v):(''+v).toUpperCase()))+'\n';}
return o;
}
for(let k=10;k--;){let d='i'+('00'+(k+1)).slice(-3),o='/output/'+d;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',solve(fs.readFileSync('/input/'+d+'/workbook.txt','utf8')));}
