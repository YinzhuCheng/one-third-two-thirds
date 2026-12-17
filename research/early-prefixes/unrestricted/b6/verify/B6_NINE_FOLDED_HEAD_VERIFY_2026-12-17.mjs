#!/usr/bin/env node
// Independent verifier for the B.6 nine-row local certificate, Node.js >=18.
// Inputs are the seven mathematical families, one of which is L73 with early w.
// Usage: node b6-nine-folded-head-verify.mjs
// Read only; no network, author verifier, file writes, or source-grade assertion.
const kinds=[0,1,2,3,4,10,11]; const alpha=[0n,0n,0n,68n,53n],reward=[0n,3561n,194n,110n,775n];
const bits=Array.from({length:32},(_,m)=>{let k=0;for(;m;m&=m-1)k++;return k;}); 
function gen(d,handle){
 const early=d===4,n=early?4:5,m=(1<<n)-1,D=[0,0,0,2,d],radix=n+2,unit=Array.from({length:n},(_,i)=>radix**i);
 const c=-3928n+((d===10||d===11)?258n:0n)+(early?881n:0n),sz=early?3:2;
 const desc=Array.from({length:m+1},(_,I)=>{let kids=[];for(let j=0;j<n;j++)if(!(I>>j&1)&&(D[j]&I)===D[j])kids.push([I|1<<j, alpha[j]*BigInt(sz+bits[I]+1)+(j>0&&!(I>>(j-1)&1)?reward[j]:0n)]);return kids;});
 const W=Array.from({length:m+1},(_,I)=>alpha.slice(0,n).reduce((z,a,j)=>z+(I>>j&1?0n:a),0n));
 function R(v){for(let I=0;I<m;I++)if(v[0][I]||v[1][I])for(let [J,q] of desc[I]){v[0][J]+=v[0][I];v[1][J]+=v[1][I]+q*v[0][I];}return v;}
 function start(){let z=[new Array(m+1).fill(0n),new Array(m+1).fill(0n)];z[0][0]=1n;z[1][0]=c;z[0][1]=BigInt(sz);z[1][1]=BigInt(sz)*(c+4151n);return R(z);}
 function proj(v,M){return v.map(line=>line.map((x,i)=>(i&M)===M?x:0n));}
 function delta(v,M){let z=v.map(line=>line.slice());for(let i=M;i<=m;i++)if((i&M)===M)z[1][i]+=v[0][i]*W[i];R(z);for(let k=0;k<2;k++)for(let i=M;i<=m;i++)if((i&M)===M)z[k][i]-=v[k][i];return z;}
 function topo(I,co,om){if(I===m){let pol=new Map();
   function coef(k,ind,de,v){
    if(k===n){if(v[1][m])pol.set(ind,v[1][m]);return;}
    let M=om[k],u=proj(v,M);
    for(let j=0;j+de<=n+1;j++){if(!u[0].some(a=>a!==0n)&&!u[1].some(a=>a!==0n))break;coef(k+1,ind+unit[k]*j,de+j,u);if(j+de<n+1)u=delta(u,M);}
   }
   coef(0,0,0,start());return handle(co,pol,n,radix,unit);
  }for(let j=0;j<n;j++)if(!(I>>j&1)&&(D[j]&I)===D[j]){let J=I|1<<j;topo(J,co.concat(j),om.concat(J));}}
 topo(0,[],[0]);
}
function screen(d){let roots=0,leaf=0,nz=0,low=null,depth=0,cc=0;
 const fail=[];
 gen(d,(ord,P,n,radix,unit)=>{
   roots++;cc+=bin(2*n+1,n);function bin(m,n){let x=1;for(let i=1;i<=n;i++)x=x*(m+1-i)/i;return x;}
   function walk(p,len){
     if(len>60){throw Error("deep");}const cnt=Array(n).fill(0);let negative=0;for(let [a,v] of p)if(v<0n){negative++;for(let i=0;i<n;i++)cnt[i]+=+(Math.floor(a/unit[i])%radix!==0);}
     const val=p.get(0)||0n;if(!negative){if(val<=0n)throw Error("zero leaf");leaf++;nz+=p.size;low=low===null||val<low?val:low;depth=Math.max(depth,len);return;}
     if(val<0n)throw Error("negative constant");
     let e=0;for(let i=1;i<n;i++)if(cnt[i]>cnt[e])e=i;
     const k=unit[e],u=new Map(),v=new Map(p);
     for(let [idx,x] of p){if(Math.floor(idx/k)%radix!==0){let h=idx-k,y=(v.get(h)||0n)+x;if(y)v.set(h,y);else v.delete(h);}else u.set(idx,x);}
     walk(u,len+1);walk(v,len+1);
   }
   walk(P,0);
 });
 return {d,roots,leaf,nz,low,depth,cc};
}

const expected = [[0,60,27720,483,47552,18537,11],[1,30,13860,165,20671,8110,9],[2,40,18480,138,21398,18266,8],[3,25,11550,140,18059,5251,9],[4,12,1512,42,1836,13236,8],[10,20,9240,35,6967,6305,4],[11,15,6930,30,5748,3346,4]];
const check = kinds.map(screen);
const names = ["d", "roots", "cc", "leaf", "nz", "low", "depth"];
let ok=true, sums={roots:0,sample_scheme_size:0,leaves:0,nonzero_leaf_coeffs:0,max_depth:0};
console.log("family roots sample_scheme_size leaves nonzero_coeffs min_leaf max_depth");
for(let j=0;j<check.length;j++){
  const a=check[j], b=expected[j], row=names.map(k=>Number(a[k]));
  if(row.some((x,i)=>x!==b[i])) {console.error("FAIL family "+a.d+": "+row+" != "+b);ok=false;}
  console.log(row.join(" "));
  sums.roots+=a.roots;
  sums.sample_scheme_size+=a.cc;
  sums.leaves+=a.leaf;
  sums.nonzero_leaf_coeffs+=a.nz;
  sums.max_depth=Math.max(sums.max_depth,a.depth);
}
const target={roots:202,sample_scheme_size:89292,leaves:1033,nonzero_leaf_coeffs:122231,max_depth:11};
const margins=[
  3928n*1000000n-8791n*333334n-68n*7800000n-53n*8800000n,
  3670n*1000000n-8016n*333334n-68n*7800000n-53n*8800000n
];
if(JSON.stringify(sums)!==JSON.stringify(target)||margins.join(",")!=="860806,1194656"){
  console.error("FAIL check totals or exact margins "+JSON.stringify(sums)+" "+margins.join(","));
  ok=false;
}
if(!ok)process.exitCode=1;
else console.log("PASS "+JSON.stringify(sums)+" upstream_margins_per_million="+margins.join(","));
// sample_scheme_size is the size of the equivalent simplex interpolation scheme.
// This implementation instead computes exact projected mixed differences directly.
