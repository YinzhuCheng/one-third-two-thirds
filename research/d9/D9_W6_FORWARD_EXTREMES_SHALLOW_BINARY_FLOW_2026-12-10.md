# Width six: the forward extremes with four shallow middle windows

Fix path 40→v2→v3→v4→v5→04 with weights (5,6,6,6,5). Each of the four named middle types satisfies a+b≤3. All valid monotone cuts and true length factors are retained. The bound here is finite-structural, not paper-only.

Use just two mother graphs. In both the extreme slots obey u=0 and l=4, respectively. Each interior slot obeys l>u. In addition, impose u≤1 at v3 in graph 0, or l≥3 at v3 in graph 1. There is an actual choice of one graph for any given six true windows: type a,b at v3 has either b≤1, or a≤1 and hence l≥4−a≥3. No other capacity hypothesis enters the guard.

An occupancy node is an outer L/U word and six named gap indices, of true mass ∏_g n_g!. With h the signed path sum in gap indices (ties averaged zero), its integer debt is mass(3h−28). We add 1 to the debt of the common all-six-central separation node T. Every true subset contains T and is forward-closed: moving a left endpoint before one label increases that label's l; moving a right endpoint after it decreases u; swapping adjacent UL to LU with the intermediate gap empty improves all cut constraints and changes no label slot. Even after aggregating all tied orders, any graph arc has a real adjacent swap representative, since any specified tied label can be placed next to the moving endpoint; tied reordering does not change the true subset. Thus contraction loses neither mass nor a needed forward-closed-set property.

Each graph admits a nonnegative flow with internal divergence at least the precharged debt at every node. Summing over a true forward-closed subset gives nonpositive net divergence, and restoring the terminal charge leaves a positive balance. The reproduced terminal slacks improve this to at least 8052 units at 14! scale. A saturation number alone is not used: the verifier recomputes the edges and checks their flow capacities and the internal divergences.

| Restriction at label v3 | Nodes | Forward network arcs including source and sink | Debt paid | Terminal raw reserve |
|---|---:|---:|---:|---:|
| u≤1 | 164097 | 1009922 | 2308592 | 8052 |
| l≥3 | 164097 | 1009922 | 2427800 | 20160 |

The broad graph without either v3 restriction is not sufficient: nine true-rank generators (outer mask 1=L, low bit earliest, then named gaps) `54:(0,3,6,7,5,8),(0,3,6,7,7,8); 85:(0,1,3,5,7,8),(0,3,7,1,5,8); 147:(0,1,1,2,5,8),(0,3,1,2,5,8); 150:(0,3,3,3,5,8),(0,3,5,3,5,8),(0,3,5,5,5,8)` generate a forward-closed set of 51,361 nodes, raw debt 11,876. This is not a true window tuple or a counterexample to the target.

## Coverage accounting
This adds exactly 2,027 distinct keys from the most recent conservative residual: both extremes, positive-mass interleaving possible (no 00 and q_0<4), and zero inside full-depth types. For other placements of the extreme endpoints the previous common flow is reused. The global total qualifying under the conservative structural metric becomes 45,331/48,120 (94.20%), without reclassifying any paper-only key. Residual 2,789 splits by number of internal full-depth windows as 2,118 / 621 / 50. Local analytic stress tests on some of those rows are not counted again.

## Verifier
```js
const F=[1,1,2,6,24,120,720], W=[5,6,6,6,5], P=[1,9,81,729,6561,59049], B=9**6, M=15*B+4*P.reduce((a,b)=>a+b);
function verify(side){
 const lookup=new Map(), key=[], debt=[], links=[];
 for(let o=0;o<256;o++){
  const L=[0];for(let p=0;p<8;p++)L.push(L[p]+(o>>p&1));if(L[8]!==4)continue;
  const g=[],n=new Int8Array(9),ok=Array.from({length:6},(_,i)=>[0,1,2,3,4,5,6,7,8].filter(h=>{const l=L[h],u=h-l;return i===0?u===0:i===5?l===4:l>u&&(i!==2||(side===0?u<=1:l>=3));}));
  function rec(i,k,h){if(i===6){lookup.set(k,key.length);key.push(k);debt.push(n.reduce((p,x)=>p*F[x],1)*(3*h-28)+Number(k===M));return;}for(const x of ok[i]){n[x]++;g[i]=x;rec(i+1,k+P[i]*x,h+(i?W[i-1]*Math.sign(x-g[i-1]):0));n[x]--;}}
  rec(0,B*o,0);
 }
 const N=key.length, source=N,sink=N+1, target=debt.reduce((s,x)=>s+Math.max(x,0),0);
 function link(v,k){const u=lookup.get(k);if(u===undefined)throw Error("closure");links.push(v,u);}
 for(let v=0;v<N;v++){
  let k=key[v],q=k%B,o=Math.floor(k/B),empty=511;
  for(let i=0;i<6;i++){const h=q%9;q=Math.floor(q/9);empty&=~(1<<h);if(h<8&&(o>>h&1)) link(v,k+P[i]);if(h>0&&!(o>>(h-1)&1))link(v,k-P[i]);}
  for(let p=0;p<7;p++)if((o>>p&3)===2&&(empty>>(p+1)&1))link(v,k-B*(1<<p));
 }
 const head=new Int32Array(N+2).fill(-1),cap=new Int32Array(links.length+2*N),to=new Int32Array(cap.length),next=new Int32Array(cap.length);let ne=0;
 function edge(v,u,c){to[ne]=u;cap[ne]=c;next[ne]=head[v];head[v]=ne++;to[ne]=v;next[ne]=head[u];head[u]=ne++;}
 for(let i=0;i<links.length;i+=2)edge(links[i],links[i+1],target+1);
 for(let v=0;v<N;v++){const d=debt[v];if(d>0)edge(source,v,d);if(d<0)edge(v,sink,-d);}
 const lev=new Int32Array(N+2), it=new Int32Array(N+2), queue=new Int32Array(N+2);
 function bfs(){lev.fill(-1);lev[source]=0;queue[0]=source;let end=1;for(let i=0;i<end;i++){const v=queue[i];for(let e=head[v];e>=0;e=next[e])if(cap[e]&&lev[to[e]]<0){lev[to[e]]=lev[v]+1;queue[end++]=to[e];}}return lev[sink]>=0;}
 function push(v,f){if(v===sink)return f;for(let e=it[v];e>=0;it[v]=e=next[e]){const u=to[e];if(cap[e]&&lev[u]===lev[v]+1){const g=push(u,Math.min(f,cap[e]));if(g){cap[e]-=g;cap[e^1]+=g;return g;}}}return 0;}
 let result=0;while(result<target&&bfs()){it.set(head);let x;while(result<target&&(x=push(source,target-result)))result+=x;}
 if(result!==target)throw Error("flow failed");
 const div=new Int32Array(N);for(let i=0;i<links.length;i+=2){const f=cap[i+1];if(f<0||cap[i]<0||f+cap[i]!==target+1)throw Error("capacity");div[links[i]]+=f;div[links[i+1]]-=f;}
 for(let v=0;v<N;v++)if(div[v]<debt[v])throw Error("divergence");
 const v=lookup.get(M);return {side,nodes:N,arcs:ne/2,paid:result,terminalReserve:div[v]-debt[v]+1};
}

console.log(verify(0),verify(1));
```
