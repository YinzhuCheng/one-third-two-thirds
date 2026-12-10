# Width six: forward extreme endpoints with internal full-depth windows

Fixed weights (5,6,6,6,5), with the original ordered labels 40 first and 04 last. The common D9 budget e=4 gives at most one label of each full-depth type. For two full-depth labels with a-values d>e' the directional blocker upper bounds are 2(d−e') forward and 0 reverse, by substituting the forced low budgets s_i=a_i in the general blocker formula. Consequently every original majority path puts the actually present full-depth windows in their natural order. This restriction is on the original majority path, not a claim about majority directions after conditioning. With all five full-depth types present, a depth-three extra type would have both of its adjacent allocation slots occupied so the sixth window has depth at most two.

## Unified product-grid guard

The ordinary window at rank (l,u) is legal when l≥4−a and u≤b; its depth≤3 implies l−u≥1 (at depth≤2 use ≥2). The full-depth windows stay fixed to their named path positions, with legal rank band l≥b,u≤b. The named extreme windows retain u=0 and l=4. For each common structural case, a node specifies the outer word and the (l,u) cells of the shallow names in path order; the remaining label placements are summed at that node, not discarded. Their complete mass is the product of factorials of all six labels' gap occupancies, and same-gap signs average to zero. Compute the true signed balance B at each node.

The graph includes the whole product of possible cell coordinates, also when a coordinate cell is not visited in that outer word. Such nodes have zero mass and zero balance. The true test set is the formal cylinder defined by the true cut and named shallow endpoint inequalities, including the zero-mass nodes. It is forward closed for an adjacent outer UL→LU step with cell coordinates fixed, and for increasing l or decreasing u by one for a single shallow name. These are inequalities on the cylinder, not an assertion that a transport arc is a direct bijection of actual complete rank words. The fixed full-depth windows have already been imposed in B. All true cylinders include the separated outer word at all-central shallow cells T. Precharge one unit of B(T) and route integer deficits along the directed graph. The verifier checks capacities and B+divergence≥0 (after precharge) on every retained node; summing on a true forward-closed cylinder proves strict positivity. Terminal reserves quoted below are in 14! units.

## Cases and coverage

- **One internal full-depth window:** reflection covers nonexceptional positions from (p,b)=(2,2),(2,3),(3,1),(3,2),(3,3), all with no extra shallow restriction. The exceptions (2,1) and (5,3) each use a binary restriction on the actual third path label: its true shallow window satisfies u≤1 if b≤1, otherwise l≥3. This gives nine common graphs. Independently checked supplied sparse flow: every one of its 23,742 transfers was legal and each claimed local residual was nonnegative; minimum reported terminal reserve 26,804. The verifier below reconstructs flows independently and only claims the reserves it actually obtains; minimum 17,704. No local adjacent capacity is needed in this branch.
- **Two internal full-depth windows:** use their positions and their actual b-values in increasing order. Among 18 choices only the pair 31 in position 2 and 13 in position 5 requires an extra condition. The same binary restriction at the true third label gives terminal reserves 33,980 and 98,960, respectively. All other cases pass with the common shallow band; the minimum reproduced reserve in this two-full branch is 6,056. The unrestricted exceptional coarse product grid has unpaid debt 67,777 with the unit precharge; this is not mapped to a true-poset counterexample.
- **Three internal full-depth windows:** all four insertion slots for the actual depth≤2 label pass with l−u≥2 and no further split. Minimum reproduced terminal reserve 199,320.

These three proof families cover the remaining mutually disjoint 2,118 / 621 / 50 keys of the normalized structural ledger. Combined with the previously checked no-extreme / one-extreme / nonforward paths, and [four shallow internal windows](D9_W6_FORWARD_EXTREMES_SHALLOW_BINARY_FLOW_2026-12-10.md), they complete structural coverage of all 48,120 original keys for the required original majority paths. The counted both-extreme positive-interleave residual goes from 2,789 to zero. This is a common finite certificate proof, not pure paper and not a new result beyond the truth of the existing audited D9 width-six finite theorem. No original multiset, cut, or complete path is an input to the verifier. The repeated mirror graphs below are for transparent reproduction, not additional keys.

## Self-contained verifier

Save as a JavaScript file and run with Node. The length-four exterior words, labeled occupancies, graph and flows are regenerated, so there is no third-party certificate dependency in this copy.

```js
const W=[5,6,6,6,5],F=[1,1,2,6,24,120,720],cells=[];
for(let l=1;l<=4;l++)for(let u=0;u<l;u++)cells.push([l,u]);
const cell=new Map(cells.map((c,i)=>[c.join(),i])), outlines=[];
for(let o=0;o<256;o++){let s=Array.from({length:8},(_,k)=>o>>k&1?"L":"U").join("");if(s.split("L").length===5)outlines.push(s);}outlines.sort();
const gaps=outlines.map(s=>{let l=0,u=0;return [[l,u],...[...s].map(c=>c==="L"?[++l,u]:[l,++u])];});
const reverse=new Map(outlines.map((s,i)=>[s,i])); const friends=outlines.map(s=>new Set(Array.from({length:7},(_,i)=>s.slice(i,i+2)==="UL"?reverse.get(s.slice(0,i)+"LU"+s.slice(i+2)):-1).filter(x=>x>=0)));

function solve(bpos,depths,lock=-1,mode=-1,diff=1){
 const sh=[1,2,3,4].filter(i=>!bpos.includes(i)), d=sh.length, B=10**d,N=70*B, T=Number("6".repeat(d)); const bal=new Int32Array(N); const mass=new Int32Array(N);
 const okId=id=>{if(lock<0)return true;const [l,u]=cells[Math.floor(id/(10**(d-1-sh.indexOf(lock))))%10];return mode===0?u<=1:l>=3;};
 for(let o=0;o<70;o++){
  const n=new Int8Array(9),adj=[];
  for(let i=0;i<6;i++){let b=depths[bpos.indexOf(i)];adj[i]=gaps[o].map(([l,u],k)=>[l,u,k]).filter(([l,u])=>i===0?u===0:i===5?l===4:b!==undefined?l>=b&&u<=b:l-u>=diff&&(i!==lock||(mode===0?u<=1:l>=3)));}
  function rec(i,k,h,g){if(i===6){const f=n.reduce((a,x)=>a*F[x],1);bal[k]+=f*(28-3*h);mass[k]+=f;return;}for(const [l,u,j] of adj[i]){n[j]++;rec(i+1,sh.includes(i)?k*10+cell.get([l,u].join()):k,h+(i?W[i-1]*Math.sign(j-g):0),j);n[j]--;}}
  rec(0,o,0,0);
 }
 const src=N,sink=N+1,terms=bal.slice();terms[T]--;const target=terms.reduce((a,x)=>a+Math.max(0,-x),0),graph=Array.from({length:N+2},()=>[]);
 function edge(v,u,w){const a={u,w,r:graph[u].length,orig:w},b={u:v,w:0,r:graph[v].length,orig:0};graph[v].push(a);graph[u].push(b);}
 for(let z=0;z<N;z++)if(okId(z)){
  let o=Math.floor(z/B);for(const q of friends[o]) edge(z,q*B+z%B,target+1);
  for(let i=0;i<d;i++){const e=10**(d-i-1), v=Math.floor(z/e)%10,[l,u]=cells[v];for(const x of [[l+1,u],[l,u-1]]){const q=cell.get(x.join());if(q!==undefined){const z2=z+(q-v)*e;if(okId(z2))edge(z,z2,target+1);}}}
  if(terms[z]<0)edge(src,z,-terms[z]);else if(terms[z]>0)edge(z,sink,terms[z]);
 }
 const lev=new Int32Array(N+2), it=new Int32Array(N+2), q=new Int32Array(N+2);
 function bfs(){lev.fill(-1);q[0]=src;lev[src]=0;let T=1;for(let i=0;i<T;i++)for(const {u,w} of graph[q[i]])if(w&&lev[u]<0){lev[u]=lev[q[i]]+1;q[T++]=u;}return lev[sink]>=0;}
 function push(v,a){if(v===sink)return a;for(;it[v]<graph[v].length;it[v]++){const e=graph[v][it[v]];if(e.w&&lev[e.u]===lev[v]+1){const b=push(e.u,Math.min(a,e.w));if(b){e.w-=b;graph[e.u][e.r].w+=b;return b;}}}return 0;}
 let t=0;while(t<target&&bfs()){it.fill(0);let a;while(t<target&&(a=push(src,target-t)))t+=a;}
 // Verify every original arc's flow and every relevant divergence.
 const div=new Int32Array(N);for(let i=0;i<N;i++)for(const e of graph[i])if(e.orig&&e.u<N){const f=e.orig-e.w;if(f<0||f>e.orig)throw Error("capacity");div[i]+=f;div[e.u]-=f;}
 if(t===target)for(let i=0;i<N;i++)if(okId(i)&&terms[i]+div[i]<0)throw Error("div");
 const margin=bal[T]+div[T];return [target-t,margin,target];
}
const pairs=a=>a.flatMap((v,i)=>a.slice(i+1).map(w=>[v,w]));
const one=[[2,2,-1],[2,3,-1],[3,1,-1],[3,2,-1],[3,3,-1],[2,1,0],[2,1,1],[5,3,0],[5,3,1]];
const rows=one.map(([p,b,k])=>["one",p,b,k,...solve([p-1],[b],k<0?-1:2,k)]);
for(const ps of pairs([1,2,3,4]))for(const bs of pairs([1,2,3])){
  if(ps.join()==="1,4"&&bs.join()==="1,3"){for(const k of [0,1])rows.push(["two locked",ps,bs,k,...solve(ps,bs,2,k)]);}
  else rows.push(["two",ps,bs,...solve(ps,bs)]);
}
for(let x=1;x<=4;x++){const ps=[1,2,3,4].filter(i=>i!==x);rows.push(["three",ps,...solve(ps,[1,2,3],-1,-1,2)]);}
for(const row of rows){const [debt,terminal,paid]=row.slice(-3);if(debt!==0||terminal<1)throw Error(JSON.stringify(row));console.log(...row);}

```
