// Independent geometric enumeration of true A1/B8 parent profiles.
// Run from this directory: node verify-parent-profiles.cjs
// Input texts are exact literal strict-predecessor masks, not an older catalogue.
// This recomputes geometry and any-safe-marker union; it does not replay cap scores.
const fs=require("fs"),G=(()=>{const pc=x=>x.toString(2).replaceAll("0","").length,perm=[],seen=new Set,S=[],B=510;let psize=0,unique=0;function per(p){if(p.length===7)perm.push(p);else for(let i=0;i<7;i++)if(!p.includes(i))per([...p,i]);}per([]);
function rec(X){let k=X.length;if(k<7){for(let d=0;d<1<<k;d++)if(X.every((x,i)=>!(d>>i&1)||(x&d)===x)){let ext=[...X,d],u=((1<<k)-1)&~d,bad=false;for(let z=u;z;z=(z-1)&u)if(pc(z)===3&&X.every((x,i)=>!(z>>i&1)||!(x&z))){bad=true;break;}if(!bad)rec(ext);}return;}
let sig=Infinity,deg=X.map((d,i)=>8*pc(d)+X.filter(v=>v>>i&1).length);for(let p of perm){if(p.some((u,i)=>i&&deg[u]<deg[p[i-1]]))continue;let sk=0;for(let i=0;i<7;i++)for(let j=0;j<7;j++)sk+=((X[p[i]]>>p[j])&1)*2**(7*i+j);sig=Math.min(sig,sk);}
if(seen.has(sig))return;seen.add(sig);if(X.filter(v=>v===0).length===1)unique++;
S.push([0,0,...X.map(x=>2|(x<<2))]);}rec([]);return S;})();const pc=Array.from({length:1024},(_,m)=>m.toString(2).replaceAll("0","").length),safe=new Set(fs.readFileSync("w4_A1B8_safe_first5000.txt","utf8").trim().split("\n").map(x=>x.trim().split(/\s+/).join())),wanted=new Set(fs.readFileSync("w4_A1B8_wanted_first5000.txt","utf8").trim().split("\n").map(x=>x.trim().split(/\s+/).join())),B=510,R=Array.from({length:5},()=>[0,0,0]);const observedSafe=new Set(),observedWanted=new Set();
if(safe.size!==4986||wanted.size!==5000||[...safe].some(x=>!wanted.has(x)))throw Error("marker list mismatch");
if (process.argv.includes("--list-markers")) {
  let gid=0;
  for(const D of G)for(let x=3;x<512;x+=4)if(D.every((d,i)=>!(x>>i&1)||(x&d)===d))console.log("PROFILE "+gid+++" "+[...D,x].join(" "));
  if(gid!==24066)throw Error("marker profile count "+gid);
  return;
}
for(let D of G){const width=new Uint8Array(512),U=D.map((__,i)=>D.reduce((v,d,j)=>v|((d>>i&1)<<j),0)),m0=[...Array(512).keys()].filter(m=>(m&3)===3&&D.every((d,i)=>!(m>>i&1)||(m&d)===d)),safeM=new Set(m0.filter(m=>safe.has([...D,m].join()))),wantedM=new Set(m0.filter(m=>wanted.has([...D,m].join()))),isOne=D.filter(x=>x===2).length===1, upper=new Uint16Array(512),good=new Uint8Array(512),rank=D.map(d=>pc[d]);for(let s=1;s<512;s++){let w=0,ant=true;for(let i=0;i<9;i++)if(s>>i&1){if(D[i]&s)ant=false;w=Math.max(w,width[s^(1<<i)]);}width[s]=ant?pc[s]:w;}
for(let c of safeM)observedSafe.add([...D,c].join());for(let c of wantedM)observedWanted.add([...D,c].join());
for(let c of m0){let m=c&B,k=pc[m];for(let i=2;i<9;i++){let q=3*(8-pc[U[i]])<=2*(k+1);for(let j=m;j&&!q;j=(j-1)&m)if((j>>i&1)&&D.every((d,h)=>!(j>>h&1)||(j&d)===d)&&pc[j]<=3*pc[U[i]&j]+2)q=true;if(q)upper[c]|=1<<i;}}
for(let v=0;v<512;v++){let st=0;for(let i=2;i<9;i++)if(v>>i&1){if(rank[i]>=2)good[v]=1;st|=D[i]|1<<i;}if(pc[st]>=4)good[v]=1;}
let L=[],masks=new Int16Array(16),check=Array.from({length:9},(_,i)=>8-pc[D[i]|U[i]]);
function go(start,c,v,sf,hi){let h=L.length;if(h){let T=R[h];if(pc[c]>=6||good[v]||isOne&&hi)T[0]++;else if(h>1&&sf)T[1]++;else T[2]++;}if(h===4)return;
if(L.some(x=>9-pc[x]+h>9))return;
for(let k=start;k<m0.length;k++){let x=m0[k];if(9-pc[x]+h>9)continue;let ok=true;for(let i=0;i<9;i++)if(!(x>>i&1)&&check[i]>=9){ok=false;break;}if(!ok)continue;
let one=1<<h;for(let t=1;t<one;t++){let m=x|masks[t];if(width[B&~m]>=4-pc[t]){ok=false;break;}masks[one|t]=m;}if(!ok)continue;
masks[one]=x;L.push(x);for(let i=0;i<9;i++)if(!(x>>i&1))check[i]++;
go(k,c&x,v&upper[x],sf||safeM.has(x),hi&&pc[x&B]>=5);
for(let i=0;i<9;i++)if(!(x>>i&1))check[i]--;L.pop();}}
go(0,B,508,false,true);}
if(observedSafe.size!==4986||observedWanted.size!==5000)throw Error("one or more marker masks did not match a physical B type");
const expected=[[12070,0,11996],[60200,58745,103478],[205412,582422,335751],[392075,1824631,41145]];
if(JSON.stringify(R.slice(1))!==JSON.stringify(expected))throw Error(JSON.stringify(R));
const [paper,selected,notInEither]=R.slice(1).reduce((s,x)=>s.map((a,i)=>a+x[i]),[0,0,0]);
const uniqueMinExact=R[1][2];
console.log(JSON.stringify({columns:["paper","selected_marker_exact","not_in_either"],byActualCmin:R.slice(1),actualBShapes:G.length,matchedWanted:observedWanted.size,matchedSafe:observedSafe.size,paper,selected,uniqueMinExact,independentlyClosed:paper+selected+uniqueMinExact,remaining:notInEither-uniqueMinExact},null,2));
