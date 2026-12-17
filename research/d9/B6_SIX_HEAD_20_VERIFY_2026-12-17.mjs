#!/usr/bin/env node
// Independent verifier for the project's B.6 six-head twenty-row certificate.
// Usage: node b6-six-head-20-verify.mjs   (Node 18+, no dependencies).
// No file modifications, network, upstream certificate runs or path access.
// This is a mathematical checker, not source membership or catalogue grading.
// Inputs: frozen source line, head masks D5/D6, fixed scoring group 0..3.
const data=[[433,1,1,0],[434,1,2,0],[435,1,3,0],[436,1,5,0],[437,1,7,0],[452,2,1,0],[453,2,2,0],[454,2,3,0],[455,2,5,0],[456,2,7,0],[502,5,1,1],[503,5,2,1],[504,5,3,1],[505,5,5,1],[469,3,1,2],[471,3,3,2],[472,3,5,2],[535,7,1,2],[470,3,2,3],[536,7,2,3]];
const score=[[[0,0,2,42,232,450],[7281,8489,14519,12775,6212,0],21762],[[0,0,0,1,91,685],[2981,7097,17135,11654,10356,0],22370],[[0,0,0,62,227,1487],[0,7566,39448,29520,21690,0],46231],[[0,0,0,78,51,974],[23673,19265,23888,16066,16004,0],41355]];
const units=[1,7,49,343],exps=Array.from({length:2401},(_,i)=>units.map(k=>Math.floor(i/k)%7)), sizes=Array.from({length:64},(_,i)=>{let a=0;for(;i;i&=i-1)a++;return a;});
const sum=a=>a.reduce((a,b)=>a+b,0n);
// For each valid head order, generate exact mixed differences of the score-sum.
function Generate(row,handle){
  let [line,d5,d6,g]=row,H=[0,0,1,0,d5,d6];let [A,P,C]=score[g];A=A.map(BigInt);P=P.map(BigInt);C=BigInt(C);
  let succ=Array.from({length:64},(_,I)=>{let a=[];for(let j=0;j<6;j++)if(!(I>>j&1)&&(I&H[j])===H[j])a.push([I|1<<j,A[j]*BigInt(sizes[I]+1)+((I>>(j+1))&1?P[j]:0n)]);return a});
  let W=Array.from({length:64},(_,I)=>sum(A.filter((_,j)=>!(I>>j&1))));
  const close=(n,s)=>{for(let i=0;i<63;i++)if(n[i]||s[i]){for(let [J,c] of succ[i]){n[J]+=n[i];s[J]+=s[i]+n[i]*c;}}};
  const TT=(v,M,diff)=>{let n=new Array(64).fill(0n),s=new Array(64).fill(0n);for(let i=M;i<=63;i++)if((i&M)===M){n[i]=v[0][i];s[i]=v[1][i]+W[i]*n[i];}close(n,s);if(diff)for(let i=M;i<=63;i++)if((i&M)===M){n[i]-=v[0][i];s[i]-=v[1][i];}return[n,s];};
  // Nested supports permit filtering even before a zero-length block.
  const proj=(v,M)=>[v[0].map((n,i)=>(i&M)===M?n:0n),v[1].map((n,i)=>(i&M)===M?n:0n)];
  let zz=[new Array(64).fill(0n),new Array(64).fill(0n)];zz[0][0]=1n;zz[1][0]=-C;close(...zz);
  function order(I,labels,supp){
    if(I===63){let lower=labels.slice(0,5).map((e,j)=>+(e>labels[j+1]));let dict=new Map();
      function coeff(t,v,deg,index){let fi=supp[t],z=proj(v,fi);if(lower[t])z=TT(z,fi,false);
        if(t===4){let q=[0n,0n,0n];q[0]=z[1][63];if(deg<6){z=TT(z,fi,true);q[1]=z[1][63];if(deg<5){z=TT(z,fi,true);q[2]=z[1][63];}}if(q.some(e=>e!==0n))dict.set(index,q);return;}
        for(let u=0;u+deg<=6;u++){if(!z[0].some(a=>a!==0n)&&!z[1].some(a=>a!==0n))break;coeff(t+1,z,deg+u,index+u*units[t]);if(u+deg<6)z=TT(z,fi,true);}
      }
      coeff(0,zz,0,0);return handle(labels,lower,dict);
    }
    for(let j=0;j<6;j++)if(!(I>>j&1)&&(I&H[j])===H[j]){let J=I|1<<j;order(J,labels.concat(j),J===63?supp:supp.concat(J));}
  }
  order(0,[],[]);
}
// Verify the disjoint tree of fixed-at-current-value and shifted tails.
function screen(row){
 let roots=0,n=0,inner=0,dep=0,low=null,zeros=0,bad=0,maxnz=0,crash=null;
 const minq=(c,b,a)=>{if(a<0n)return [null,true];if(b>=0n)return[c,false];if(a===0n)return[b,true];const r=(-b+a-1n)/a;return[c+b*r+a*r*(r-1n)/2n,false]};
 const skew=(C,e)=>{let o=new Map(C);for(let [k,M] of C){if(exps[k][e]===0)continue;let m=k-units[e],x=o.get(m)??[0n,0n,0n],y=x.map((d,i)=>d+M[i]);if(y.some(d=>d!==0n))o.set(m,y);else o.delete(m);}return o;};
 const cut=(C,e)=>new Map([...C].filter(([k])=>exps[k][e]===0));
 function rec(C,off,act,depth,labels){
   if(depth>65){crash={kind:"deep",depth,labels,off};throw Error("deep");}
   let V=[0n,0n,0n,0n];let m0;
   for(let [k,cs] of C){let [q,linear]=minq(...cs);if(q===null||(k===0&&linear)){crash={kind:q===null?"negative curvature":"zero coeff unbounded",depth,labels,off,k,cs};throw Error("negative curvature or zero");}
      if(k===0)m0=q;
      if(linear)zeros++;
      if(q<0n)for(let i=0;i<4;i++)V[i]+=(-q)*BigInt(exps[k][i]);
   }
   if(m0===undefined)m0=0n;
   if(m0>0n&&V.every(v=>v===0n)){n++;dep=Math.max(dep,depth);if(low===null||m0<low)low=m0;return;}
   if(m0<=0n||V.every(v=>v===0n)){crash={kind:"constant nonpositive or selected axis absent",depth,labels,off,m0,V};throw Error("bad constant");}
   let e=-1;
   for(let i=0;i<4;i++)if(act[i]&&V[i]>0n){if(e<0||V[i]*BigInt(off[e]+1)**4n>V[e]*BigInt(off[i]+1)**4n)e=i;}
   if(e<0){crash={kind:"no axis",depth,labels,off,m0,V};throw Error("no axis");}
   inner++;let ax=act.slice();ax[e]=false;rec(cut(C,e),off,ax,depth+1,labels);let of=off.slice();of[e]++;rec(skew(C,e),of,act,depth+1,labels);
 }
 try{Generate(row,(labels,lower,coeff)=>{roots++;maxnz=Math.max(maxnz,coeff.size);rec(coeff,lower.slice(0,4),[true,true,true,true],0,labels);});}
 catch(e){bad=1;if(!crash)crash={kind:String(e)};}
 return {line:row[0],roots,n,inner,dep,low,zeros,maxnz,bad,crash};
}

// Each row: source line, root count, accepted leaves, max depth, least leaf value,
// and the number of non-origin zero-curvature negative-slope coefficients seen.
const expected = [[433,180,357,9,546660,44],[434,120,187,6,333522,0],[435,108,186,8,234648,0],[436,90,134,9,145422,25],[437,66,98,7,60519,0],[452,120,256,9,336561,0],[453,120,186,7,500585,0],[454,96,173,8,277822,0],[455,60,95,6,77934,0],[456,54,95,7,22086,0],[502,90,796,24,260862,100],[503,60,608,21,97276,0],[504,54,417,22,286,0],[505,60,177,15,45701,37],[469,108,787,28,999578,0],[471,84,353,17,8799,0],[472,54,348,26,538,0],[535,66,758,28,228774,0],[470,96,2005,32,381474,5],[536,54,1968,33,132464,0]];

const upstreamMargins = score.map(([alpha,pair,C]) =>
  1000000*C-alpha.reduce((q,a,i)=>q+a*((i+1)*1000000+1793010),0)
  -333334*pair.reduce((q,a)=>q+a,0));
const expectedMargins = [908556,131748,215424,910706];

function fail(message) {
  console.error(message);
  process.exitCode=1;
}
if (upstreamMargins.some((a,i)=>a!==expectedMargins[i] || a<=0)) {
  fail("Upstream integer margin mismatch: "+upstreamMargins.join(","));
} else {
  console.log("line roots leaves depth min_leaf zero_slope_work");
  let totals={roots:0,leaves:0,splits:0,zero_slope_work:0};
  for (const [i,row] of data.entries()) {
    const q=screen(row);
    const got=[q.line,q.roots,q.n,q.dep,q.low===null?0:Number(q.low),q.zeros];
    if (q.bad || got.some((x,j)=>x!==expected[i][j])) {
      fail("Mismatch at source line "+row[0]+" (observed "+got.join(",")+
           "; expected "+expected[i].join(",")+
           "; first failed node: "+JSON.stringify(q.crash,(_,v)=>
             typeof v==="bigint"?v.toString():v)+")");
      break;
    }
    console.log(got.join(" "));
    totals.roots+=q.roots;
    totals.leaves+=q.n;
    totals.splits+=q.inner;
    totals.zero_slope_work+=q.zeros;
  }
  const target={roots:1740,leaves:9984,splits:8244,zero_slope_work:211};
  if (Object.keys(target).some(k=>totals[k]!==target[k])) {
    fail("Total mismatch: "+JSON.stringify(totals));
  } else if (!process.exitCode) {
    console.log("PASS "+JSON.stringify(totals));
    console.log("Upstream exact positive margins (units 10^-6): "+upstreamMargins.join(" "));
  }
}
