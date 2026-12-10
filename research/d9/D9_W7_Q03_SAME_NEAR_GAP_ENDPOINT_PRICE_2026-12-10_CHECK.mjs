// Independent Q03 audit; no submissions or external dependencies.
const result=(()=>{

const fact=[1,1,2,6,24,120,720,5040];
const rng=a=>Math.max(...a)-Math.min(...a);
function moments(x,book){
 const d=x.map(([a,b])=>a+b),g=x.map(v=>v[2]),mix=x.map(([a,b])=>!!(a*b));const set=[],occ=Array(7).fill(0);let Z=0,p=Array(7).fill(0),T=Array.from({length:7},()=>Array(7).fill(0));
 function rec(i,pd,pure){
 if(i===7){let w=fact[7-set.length]*pd*(1+book*Number(pure));for(const n of occ)w*=fact[n];
 Z+=w;const slots=g.map((h,i)=>set.includes(i)?h:3);for(const j of set)p[j]+=w;
 for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){const v=w*Math.sign(slots[j]-slots[i]); T[i][j]+=v;T[j][i]-=v;}return;}
 rec(i+1,pd,pure&&mix[i]);occ[g[i]]++;set.push(i);rec(i+1,pd*d[i],pure);set.pop();occ[g[i]]--;}
 rec(0,1,true);
 const B=T.map(row=>row.reduce((a,b)=>a+b,0)),R=T.map((row,i)=>rng(row.map((v,j)=>7*v-B[i]+B[j])));
 const groups={};for(let i=0;i<7;i++){const key=(g[i]===2||g[i]===4)?g[i]+':'+mix[i]:'a'+i;(groups[key]??=[]).push(i);}
 let S=0;
 for(const G of Object.values(groups)){const r=G.reduce((i,j)=>d[i]<=d[j]?i:j);for(const i of G)S+=R[r]+7*(p[i]-p[r]);}
 const A=T.map((row,i)=>row.map((v,j)=>7*v-B[i]+B[j]));const up=A.map(r=>Math.max(...r)),dn=A.map(r=>-Math.min(...r));let endpoint=-Infinity;for(let s=0;s<7;s++)for(let t=0;t<7;t++)if(s!==t){const inner=B.filter((_,i)=>i!==s&&i!==t);endpoint=Math.max(endpoint,12*(B[s]-B[t])+2*rng(inner)+7*(R.reduce((a,b)=>a+b,0)-dn[s]-up[t])-up[s]-dn[t]);}return {Z,B,R,S,p,endpoint,phi:108*rng(B)+49*R.reduce((a,b)=>a+b,0),psi:108*rng(B)+49*S,gain:10*rng(B)};
}

function* fill(arr,pool,n,k=0){if(n===0){yield arr;return;}for(let i=k;i<pool.length;i++)yield* fill([...arr,pool[i]],pool,n-1,i);}
const P=Array.from({length:3},(_,i)=>i+1).flatMap(d=>Array.from({length:d},(_,k)=>[[d,0,3-d+k],[0,d,4+k]]).flat());const M=[[1,1,2],[1,2,2],[2,1,2]];
const ans=[{},{}];let ncfg=0;
for(const pure of fill([],P,5))for(const ms of fill([],M,2)){
 const x=pure.concat(ms), n=a=>x.filter(([i,j])=>i+j===2&&i===a).length,f=a=>x.filter(([i,j])=>i+j===3&&i===a).length;
 if(!pure.some(v=>v[0]===0)||!pure.some(v=>v[1]===0)||[0,1,2,3].some(a=>f(a)>1)||[0,1,2].some(a=>n(a)+f(a)+f(a+1)>2))continue;
 ncfg++;for(let e=0;e<2;e++){const m=moments(x,e);for(const [key,num,den] of [["phi",m.phi,98*m.Z],["psi",m.psi,98*m.Z],["endpoint",m.endpoint,14*m.Z]]){const r=ans[e][key];if(!r||BigInt(num)*BigInt(r.den)>BigInt(den)*BigInt(r.num))ans[e][key]={num,den,x,v:num/den};}}
}
return {ncfg,ans};
})();
if(result.ncfg!==1386 || result.ans.some(a=>a.endpoint.num>=11*a.endpoint.den))throw new Error("Q03 audit failed");
console.log(JSON.stringify(result,null,2));
