// Exact true parent census for the already independently signed common Q-head theorem.
// No historical key, finite scoring certificate, or previous paid/selected marker data is loaded.
// Output old paper predicate, new predicate and union by actual C-minima count.
// Old pure total 8,203,578 agrees with the fixed top5000 ledger L4572.
// Prior common full-stem pure additions 155,299 included in new gate; prior noncommon full-stem additions 20,750 disjoint.
// Therefore new exact paper union = old union + new incremental gate + 20,750 = 9,792,565.
// Independent total proof coverage overlap is not recovered by this script.
function axisCensus(){
  const W=1023,BB=1022,pc=Array.from({length:1024},(_,x)=>{let n=0;for(;x;x&=x-1)n++;return n}),ln=Array.from({length:1024},(_,x)=>31-Math.clz32(x&-x)); 
  function cons(D){const n=D.length,cl=D.map((d,i)=>pc[d]*(n+1)+D.reduce((a,q)=>a+((q>>i)&1),0)),q=cl.slice().sort((a,b)=>a-b),p=[];let min;
    function go(s){if(p.length===n){let x=0n;for(const i of p)for(const j of p)x=(x<<1n)|BigInt((D[i]>>j)&1);if(min===undefined||x<min)min=x;return;}for(let i=0;i<n;i++)if(!(s>>i&1)&&cl[i]===q[p.length]){p.push(i);go(s|1<<i);p.pop();}}go(0);return min;
  }
  let shapes=[[]];for(let n=1;n<=8;n++){const G=new Map(),anti=Array.from({length:1<<n},(_,x)=>x).filter(x=>pc[x]===4);
    for(const D of shapes)for(let I=0;I<1<<D.length;I++){if(D.some((d,i)=>(I>>i&1)&&(d&I)!==d))continue;const Z=D.concat(I);if(anti.some(s=>Z.every((d,i)=>!(s>>i&1)||!(s&d))))continue;G.set(cons(Z),Z);}shapes=[...G.values()];}

let out=Array.from({length:5},()=>({total:0,pureOld:0,gate:0,near:0,newNet:0,pureNow:0}));
for(const Q of shapes){
    const D=[0,0,...Q.map(x=>2|(x<<2))],U=D.map((_,i)=>D.reduce((a,k,j)=>a|(((k>>i)&1)<<j),0)),miss=D.map((d,i)=>9-pc[d|U[i]]);
    const rankFloor=D.reduce((a,d,i)=>a|((i>=2&&pc[d]>=3?1:0)<<i),0),unique=Q.filter(x=>!x).length===1,p=unique?Q.indexOf(0)+2:-1,Qbits=1020^(unique?1<<p:0),qs=unique?D.reduce((s,d,i)=>s|(((Qbits>>i&1)&&!(d&Qbits)?1:0)<<i),0):0;
    let weakX=0;
    if(pc[qs]===2)for(let s=qs;s;s&=s-1){
      const x=ln[s];if(pc[U[x]]>1)continue;
      const y=ln[qs^(1<<x)],F=Qbits&~(U[x]|(1<<x)|(1<<y));let mins=0;for(let f=F;f;f&=f-1)if(!(D[ln[f]]&F))mins++;
      if(mins===1)weakX|=1<<x;
    }
    const vpair=[];for(let s=rankFloor;s;s&=s-1){const i=ln[s];for(let t=s&(s-1);t;t&=t-1){const j=ln[t];let g=-1;if(!(D[i]>>j&1))g=Math.max(g,18-pc[U[i]|U[j]|1<<j]-pc[U[j]]);if(!(D[j]>>i&1))g=Math.max(g,18-pc[U[i]|U[j]|1<<i]-pc[U[i]]);if(g<=11)vpair.push((1<<i)|(1<<j));}}
    const width=new Uint8Array(1024),ideal=new Uint8Array(1024),closure=new Uint16Array(1024),pairIn=new Uint8Array(1024);
    for(let s=1;s<=W;s++){let all=0,edge=0,w=0;for(let t=s;t;t&=t-1){const i=ln[t];all|=D[i]|1<<i;edge|=D[i]&s;w=Math.max(w,width[s^(1<<i)]);}width[s]=edge?w:pc[s];ideal[s]=+(all===s);closure[s]=all&BB;if(vpair.some(z=>(z&s)===z))pairIn[s]=1;}

 const masks=[];for(let s=3;s<=W;s+=4)if(ideal[s]){
 const base=s&BB,r=pc[base];let g=0;
 for(let i=2;i<10;i++){
 if(3*(9-pc[U[i]])<=2*(r+1)){g|=1<<i;continue;}
 for(let I=base;I;I=(I-1)&base)if((I>>i&1)&&ideal[I]&&pc[I]<=3*pc[I&U[i]]+2){g|=1<<i;break;}
 }
 masks.push([base,r,W^s,g]);}
 const sv=new Int16Array(16),sz=new Int8Array(16);
 function go(k,h,cm,g,mr,sub,UU){
 if(h){const o=out[h], c6=pc[cm]>=6,old=c6||pc[closure[g]]>=4,dir=(g&rankFloor)!==0,oneA=unique&&mr>=7,pair=mr>=7&&pairIn[cm], all=old||dir||oneA||pair, med=unique&&mr>=5&&pc[cm]>=4,gate=unique&&mr>=6&&pc[UU]===8&&pc[cm]===2,P=all||med||gate,N=unique&&pc[cm]>=3;
 o.total++;o.pureOld+=+P;o.gate+=+N;o.newNet+=+(N&&!P);o.pureNow+=+(N||P);}
 if(h===4)return;
 for(let j=k;j<masks.length;j++){
 const [base,r,off,upper]=masks[j];if(h>Math.min(r,mr))continue;
 let ok=true;for(let s=off;s;s&=s-1)if(miss[ln[s]]>=9){ok=false;break;}if(!ok)continue;
 sv[sub]=base;sz[sub]=1;
 for(let t=0;t<sub;t++){const x=sv[t]|base,z=sz[t]+1;if(width[BB&~x]>=5-z){ok=false;break;}sv[sub+1+t]=x;sz[sub+1+t]=z;}if(!ok)continue;
 for(let s=off;s;s&=s-1)miss[ln[s]]++;
 go(j,h+1,cm&base,g&upper,Math.min(mr,r),2*sub+1,UU|base);
 for(let s=off;s;s&=s-1)miss[ln[s]]--;
 }}
 go(0,0,BB,1020,10,0,0);
}
return {shapes:shapes.length,out};
}

console.log(JSON.stringify(axisCensus()));
