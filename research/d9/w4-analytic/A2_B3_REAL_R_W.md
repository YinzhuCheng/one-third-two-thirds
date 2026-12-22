# Guard A2/B3 actual R/W proof checks

This appendix contains reproducible proof kernels for the original no-waist-neutral A2-chain/B3-fork branch. The first kernels use the **actual** requirement that every true minimum of the α-waiting induced set W has at least two literal α-missing C ancestors in R. The later actual C-minimum kernel has a different explicit entrance: exactly one actual minimum of the full C waits α. It is not a second inventory and certifies no extra size bucket. The universal shared-cap identity and the paper transfer sit in the main proof. Each computation here uses true original supports, prefix ideals, one fixed global comparison hypothesis, and raw original moments. Labeled chart populations are not counts of distinct P. Floating proposals are never relied on for final signs.

<a id="guard-favored-two-min"></a>
## Guard A2/B3 no-neutral: exactly two favored X-R minima, pure X-R count p=2 or3

R is the actual C set missing α, W actual C above α, and every true W-minimum has at least two literal R predecessors. This note handles the old p2/p3 two-min lane completely, not arbitrary p≥4 (all no-LOW hypotheses in this lane are included). Under no balance the earlier fixed root/waist gates and actual LOW exclusion imply all LOW are same favored pure wing and genuine R minima, and non-LOW fixed α/R comparisons HIGH. Choose true X as favored wing, label its two actual R minima u,v first (for mixed LOW first label is the globally LOW literal). Topological true labels X then Y then dual H are possible because supports only increase. Every R successor ideal is actual downclosed, and true width_R≤3 because α is incomparable each R. Let K be actual R labels incomparable with both u,v.

* K empty: any other R waits u and/or v, hence no opposite-pure Y. Test all four global LOW subsets for the two fixed literals.
* K nonempty, no LOW or one LOW (normalize that literal u): allow all actual X/Y/H counts and true R ideal masks, K arises as at least one later mask missing both first bits. No artificial physical W word.
* K nonempty, both LOW, bare packet: one actual R mask exactly {u} or {v}. Same true support grammar and direct fixed LOW vectors.
* K nonempty both LOW and no bare packet, pure: K is a genuine chain, otherwise two K plus α,u,v form actual width five. All K are HIGH because any true X-R actor after the two actual minima lies above at least one and K has no X. Every actual minimal point of each exclusive real Up-lobe must have a K predecessor. If itself R and not bare, at least one additional R pred, which cannot be in own lobe (minimality) or other lobe (would violate exclusivity), so is K. If W, use any actual W-min ancestor with ≥2 real R ancestors; again some R pred K. Hence least true K point is a common actual HIGH marker, and original union earliest E before rival LOW is bounded by its literal strong probability <1/3. Exact common-cap head identity gives fixed u/v balance. No false sum of individual probabilities.

For every fixed real C suffix beginning actual first W, the R-prefix set is a true ideal I of size≥2; every actual I order works with the exact same suffix. In mixed I its real initial sole-pure run determined inside I; for pure I uniformly enlarge to i..6 exact integer, support fixes signed direction. Count actual raw 20+8i+6k+3ik+3min(i,k), root margin D=4+3k−2i, waist signed S, and α-before literal R at earlier deadline rank or i. Fixed feature vector [D, Z−3S, LOW 3N−Z or HIGH 2Z−3N]. Under no balance in each actual marked hypothesis all full-law entries strictly negative. Positive weighted vector over exact I aggregates contradicts this; proposal floating only, exact integer final. Counts 2032 actual graphs,38456 I blocks,8128 hypotheses, min2949 for K empty. K nonempty empty/mixed: 3467 graphs,71635 I blocks,6934 fixed hypotheses, min382/3983. K nonempty both-low bare:2322 graphs,51436 I blocks,2322 hypotheses, min11034. Combined 17,384 hypothesis checks. This is no whole A2/B3 without separate genuine support OR; strict status structured finite with a paper no-bare subcase. m≤3 root/waist earlier by Ei≤3.

```js
const empty=(p,m)=>{const pc=x=>x.toString(2).replaceAll('0','').length, dot=(a,b)=>a.reduce((s,v,j)=>s+v*b[j],0);let graphs=0,rowsN=0,hyp=0,fail=0,least=Infinity,firstBad=null;
 function solve(V,mask){let A=V.map(row=>row.slice(0,2+m).map((x,i)=>i>=2&&i<=3&&(mask>>(i-2)&1)?row[m+2]-x:x)),R=A.map((row,i)=>row.map(x=>x/V[i][m+2])),w=Array(m+2).fill(1/(m+2));for(let t=0;t<1200;t++){let k=0,b=Infinity;for(let j=0;j<R.length;j++){let z=dot(w,R[j]);if(z<b){b=z;k=j;}}
 if(b>.00003){let c=w.map(v=>Math.round(1e5*v)),s=Math.min(...A.map(x=>dot(x,c)));if(s>=0&&c.some(x=>x))return s;}
 let a=w.map((v,i)=>v*Math.exp(.3*R[k][i])),S=a.reduce((a,b)=>a+b,0);w=a.map(v=>v/S);
 }return null;}
 function graph(D){if(D.length<m){for(let u=0;u<1<<D.length;u++)if((u&3)&&D.every((d,i)=>!(u>>i&1)||(d&u)===d))graph([...D,u]);return;}
 for(let s=0;s<1<<m;s++)if(pc(s)===4&&D.every((d,i)=>!(s>>i&1)||!(d&s)))return;graphs++;let V=[];
 for(let I=0;I<1<<m;I++){let i=pc(I);if(i<2||!D.every((d,j)=>!(I>>j&1)||(d&I)===d))continue;
 let Ks=(I>>p)===0?Array.from({length:7-i},(_,j)=>i+j):[-1];
 for(let L of Ks){const X=Array(m+3).fill(0),W=[];
 function make(S){if(S===I){let k=0;while(W[k]<p)k++;if(L>=0)k=L;
 let z=t=>20+8*t+6*k+3*(t*k+Math.min(t,k)),Z=z(i);X[0]+=4+3*k-2*i;X[1]+=Z-3*(Z-20-8*i);for(let s=0;s<m;s++)X[2+s]+=2*Z-3*z(W.includes(s)?W.indexOf(s):i);X[m+2]+=Z;return;}
 for(let s=0;s<m;s++)if((I>>s&1)&&!(S>>s&1)&&(D[s]&S)===D[s]){W.push(s);make(S|1<<s);W.pop();}}
 make(0);V.push(X);}
 }rowsN+=V.length;
 for(let mask=0;mask<4;mask++){hyp++;let x=solve(V,mask);if(x===null){fail++;firstBad??=[D,mask];}else least=Math.min(least,x);}
 }
 graph([0,0]);return {p,m,graphs,rowsN,hyp,least,fail,firstBad};};
const nonempty=(p,m,kind)=>{const pc=x=>x.toString(2).replaceAll('0','').length, dot=(a,b)=>a.reduce((s,v,j)=>s+v*b[j],0);let graphs=0,rowsN=0,hyp=0,fail=0,least=[],firstBad=null;
 function solve(V,mask){let A=V.map(row=>row.slice(0,2+m).map((x,i)=>i>=2&&i<=3&&(mask>>(i-2)&1)?row[m+2]-x:x)),R=A.map((row,i)=>row.map(x=>x/V[i][m+2])),w=Array(m+2).fill(1/(m+2));for(let t=0;t<1200;t++){let k=0,b=Infinity;for(let j=0;j<R.length;j++){let z=dot(w,R[j]);if(z<b){b=z;k=j;}}
 if(b>.00003){let c=w.map(v=>Math.round(1e5*v)),s=Math.min(...A.map(x=>dot(x,c)));if(s>=0&&c.some(x=>x))return s;}
 let a=w.map((v,i)=>v*Math.exp(.3*R[k][i])),S=a.reduce((a,b)=>a+b,0);w=a.map(v=>v/S);
 }return null;}
 for(let y=0;y<=m-p;y++){if(kind===0&&y)continue;const S=Array.from({length:m},(_,i)=>i<p?1:i<p+y?2:3);
 function graph(D){if(D.length<m){for(let u=0;u<1<<D.length;u++)if((D.length>=p||(u&3))&&(kind!==0||(u&3))&&D.every((d,i)=>!(u>>i&1)||((d&u)===d&&(S[i]&S[D.length])===S[i])))graph([...D,u]);return;}
 if(kind!==0&&!D.slice(2).some(x=>!(x&3)))return;
 if(kind===2&&!D.slice(2).some(x=>x===1||x===2))return;
 for(let s=0;s<1<<m;s++)if(pc(s)===4&&D.every((d,i)=>!(s>>i&1)||!(d&s)))return;graphs++;let V=[];
 for(let I=0;I<1<<m;I++){let i=pc(I);if(i<2||!D.every((d,j)=>!(I>>j&1)||(d&I)===d))continue;
 let wings=S.filter((_,j)=>I>>j&1),mono=wings[0]!==3&&wings.every(x=>x===wings[0]),Ks=mono?Array.from({length:7-i},(_,j)=>i+j):[-1];
 for(let L of Ks){const X=Array(m+3).fill(0),W=[];
 function make(R){if(R===I){let k=0,s=S[W[0]];if(s!==3)while(S[W[k]]===s)k++;if(L>=0)k=L;
 let z=t=>20+8*t+6*k+3*(t*k+Math.min(t,k)),Z=z(i);X[0]+=4+3*k-2*i;X[1]+=Z-3*(s===2?-1:1)*(Z-20-8*i);for(let q=0;q<m;q++)X[2+q]+=2*Z-3*z(W.includes(q)?W.indexOf(q):i);X[m+2]+=Z;return;}
 for(let q=0;q<m;q++)if((I>>q&1)&&!(R>>q&1)&&(D[q]&R)===D[q]){W.push(q);make(R|1<<q);W.pop();}}
 make(0);V.push(X);}
 }rowsN+=V.length;
 for(let mask of kind===0?[0,1,2,3]:kind===1?[0,1]:[3]){hyp++;let x=solve(V,mask);if(x===null){fail++;firstBad??=[D,mask];}else least[mask]=Math.min(least[mask]??Infinity,x);}
 }
 graph([0,0]);}
return {p,m,kind,graphs,rowsN,hyp,least,fail,firstBad};};
for(const p of [2,3])for(let m=4;m<=6;m++)console.log(empty(p,m));
for(const kind of [1,2])for(const p of [2,3])for(let m=4;m<=6;m++)console.log(nonempty(p,m,kind));
```


<a id="guard-favored-three-fork-no-dual-cover"></a>
## Route primary no-dual-cover three-pure R fork

Scope: three actual favored pure R names u,v,w, u unique favored pure R-min and actual sole R predecessor of both v,w; no true dual R cover of u. At least two genuine R minima in R with real width≤3; every W-min has ≥2 true R preds. In no-balanced antecedent root and favored waist fail, at least one LOW starter by prior 2/3 min closure, necessarily u; others HIGH. Freeze actual suffix from FIRST W; genuine early I an R ideal, its all genuine internal words share same suffix and i. Leading k fixed by I internal order unless I pure same support, then use all true common k in i..6. Actual raw columns [D,Z−3S,3Nu−Z,2Z−3Nv,...]; all original full sums strictly negative hypothetically. Nonnegative nonzero integer cone coefficients exact checked per true R structure; search deterministic float, exact check only. For six equivalent residual relabelings canonical R kind [X,X,X,H,H,H], strict D=[0,1,1,0,3,5]; normalize actual strong v before w (true balanced sibling stops; swap v,w with attached duals if necessary). Append 2Z−3N(v<w), if both v,w outside actual early I test both possible suffix orders. Fixed integer vector [1501,0,66757,23232,0,0,0,0,8510] has smallest exact raw dot 577156. Confirm no other failures.

```js
const ordinary=(m)=>{let J=(1<<m)-1,kind=[],D=[],total={},worst=Infinity,fails=[];
function run(){let up=D.map((p,i)=>D.reduce((a,p,j)=>a+((p>>i&1)<<j),0));function wide(I,k){if(!k)return true;for(let b=I;b;){let q=b&-b;b^=q;let j=31-Math.clz32(q);if(wide(b&~(up[j]|D[j]),k-1))return true;}return false;}
if(wide(J,4))return;let r=D.filter(p=>!p).length;if(r<2||D.some((p,j)=>kind[j]===3&&p&1&&!(p&up[0])))return;
let raw=[],divide=[];const Z=(i,k)=>20+8*i+6*k+3*(i*k+Math.min(i,k));
for(let I=0;I<=J;I++){let C=[];for(let b=I;b;b&=b-1)C.push(31-Math.clz32(b&-b));if(C.length<2||C.some(x=>D[x]&~I))continue;let uni= C.every(x=>kind[x]===kind[C[0]]) && kind[C[0]]!==3, E=[];
for(let K=uni?C.length:0;K<=(uni?6:0);K++){let row=Array(m+2).fill(0),W=[],Z0=0;
function rec(P){if(P===I){Z0++;let first=kind[W[0]],k=K;if(!uni&&first!==3)while(kind[W[k]]===first)k++;let i=C.length,z=Z(i,k),s=(first===1?1:-1)*(z-20-8*i);row[0]+=4+3*k-2*i;row[1]+=z-3*s;for(let j=0;j<m;j++){let l=W.indexOf(j),N=l>=0?Z(l,k):z;row[2+j]+=j===0?3*N-z:2*z-3*N;}return;}for(let j of C)if(!(P>>j&1)&&!(D[j]&~P)){W.push(j);rec(P|1<<j);W.pop();}}
rec(0);raw.push(row);divide.push(Z0);}
}
let R=raw.map((row,i)=>row.map(x=>x/divide[i])), a=Array(m+2).fill(1/(m+2)), certificate=null;
for(let it=0;it<3000;it++){let k=0,val=Infinity;for(let j=0;j<R.length;j++){let s=R[j].reduce((b,x,i)=>b+x*a[i],0);if(s<val){k=j;val=s;}}if(val>=.001){let v=a.map(x=>Math.round(100000*x));let min=Math.min(...raw.map(row=>row.reduce((b,x,i)=>b+x*v[i],0)));if(v.some(x=>x>0)&&min>=0){certificate=v;worst=Math.min(worst,min);break;}}a=a.map((x,i)=>x*Math.exp(R[k][i]/(10*Math.sqrt(it+5))));let norm=a.reduce((s,x)=>s+x);if(!Number.isFinite(norm)||norm===0)break;a=a.map(x=>x/norm);}
total[r]??=[0,0];total[r][0]++;if(!certificate){total[r][1]++;if(fails.length<20)fails.push([kind.slice(),D.slice(),raw]);}}
function gen(j,t){if(j===m){run();return;}for(let q=t;q<=3;q++){kind[j]=q;for(let p=0;p<1<<j;p++){let yes=true;for(let i=0;i<j;i++)if(p>>i&1&&((kind[i]&~q)||(D[i]&~p))){yes=false;break;}if(yes){D[j]=p;gen(j+1,q);}}}}
if(m>=2){D[0]=0;D[1]=D[2]=1;kind[0]=kind[1]=kind[2]=1;gen(3,2);}return {total,worst,fails};};
for(let m=4;m<=6;m++){let O=ordinary(m);console.log([m,O.total,O.worst,O.fails.map(x=>x.slice(0,2))]);}
```
For canonical exact fallback use same enumeration with one extra m+2 coordinate (set row length m+3). Replace K loop with additional sw 0..((I&6)==0?1:0). For each completed literal I-word W, set v=W.indexOf(1), w=W.indexOf(2), pred = v>=0 ? (w<0 || v<w) : w>=0 ? false : !!sw. Row[m+2] += (pred ? -1 : 2)Z. Force m6 kind and masks as above, then direct exact min dot. O.totals expected m4 2 first-pass, m5 18 first-pass, m6 182 with six relabelings requiring canonical sibling fallback. No W enumeration or old keys.


<a id="guard-four-x-y-h-incomparable"></a>
## Guard: four favored pure X-R names with one opposite pure Y and one dual H

Independent exact replay, original A2/B3 no-neutral under every actual W-min having at least two true R predecessors. R misses alpha, W follows alpha. Y and H are genuinely incomparable. Every W after a same-pure W-min would need two pure R ancestors, so none is Y: its only possible Y-R predecessor is the sole Y. Thus if original waists fail, their favored pure direction is X, not Y (this is the signed short pure-arm gate). All actual LOW alpha/R names lie among true X minima. For each graph and proposed LOW subset, every coordinate in the feature vector would be strictly negative in the global no-balance law.

Fix the literal first W at rank i and complete true suffix, leaving actual R prefix set I. Any true internal order of I is admissible under the same suffix. I is a true ideal and i is at least two. The leading pure run k is determined inside a mixed I since its first support change occurs there. If I begins with Y, that leading run is one. For all-X I, a common actual continuation determines k in [i,6]; enumerate all such k. Alpha-before a literal R is the exact raw Z at the earlier alpha deadline min(i, rank). The score vectors are pooled over all true I words before multiplying any suffix weight. Below, all moment arithmetic and rounded integer check are exact (safe integers well below 2^53). Floating search merely proposes nonnegative integer coefficients; any failure to find is counted as a failure, not promoted.

Exact output on the 4X+Y∥H domain: 102 topo support graphs, 3144 prefix moment blocks, 360 global LOW hypotheses, all 360 exact; min certified dot 13464. This is finite structural arithmetic, not a pure-paper theorem and not a history-key result. Function accepts HH option for a separately reported partial run; do not use true as a whole HH verdict without additional deadline checks.

```js
const run = (HH)=>{const pc=x=>x.toString(2).replaceAll("0","").length;let G=[],hyp=0,hit=0,least=Infinity,bad=[],tot=0;
function add(D){if(D.length===6){let valid=true;for(let I=0;I<64;I++)if(pc(I)===4&&D.every((d,i)=>!(I>>i&1)||!(d&I)))valid=false;if(valid)G.push(D);return;}for(let m=0;m<1<<D.length;m++){if(!HH&&D.length===4&&m!==0)continue;if(!HH&&D.length===5&&(m&16))continue;if(D.every((d,j)=>!(m>>j&1)||(m&d)===d))add([...D,m]);}}add([]);
function solve(rows,M0,rounds){let rr=rows.map(row=>{let v=row.slice(0,8);for(let k of M0)v[k+2]=row[8]-v[k+2];return v;});let a=Array(8).fill(1/8);
 const dot=(a,b)=>a.reduce((y,x,j)=>y+x*b[j],0);
 for(let t=0;t<rounds;t++){let k=0,m=Infinity;for(let j=0;j<rr.length;j++){let s=dot(a,rr[j])/rows[j][8];if(s<m){m=s;k=j;}}
 if(m>.00003){const b=a.map(x=>Math.round(x*100000));let mm=Infinity;for(let j=0;j<rr.length;j++)mm=Math.min(mm,dot(b,rr[j]));if(mm>=0)return [b,mm];}
 let t0=0;for(let i=0;i<8;i++){a[i]*=Math.exp(.3*rr[k][i]/rows[k][8]);t0+=a[i];}for(let i=0;i<8;i++)a[i]/=t0;
 }return null;}
for(const D of G){const rows=[];
 for(let I=0;I<64;I++){let i=pc(I);if(i<2||!D.every((d,j)=>!(I>>j&1)||(I&d)===d))continue;for(let K of (!(I&48)?Array.from({length:7-i},(_,j)=>i+j):[-1])){
 let g=Array(9).fill(0),W=[];function go(M){if(M===I){let k=0,sg=0;if(!HH&&W[0]===4){k=1;sg=-1;}else if(W[0]<4){while(W[k]<4)k++;sg=1;}if(K!==-1)k=K;let z=t=>20+8*t+6*k+3*(t*k+Math.min(t,k)),Z=z(i);g[0]+=4+3*k-2*i;g[1]+=Z-3*sg*(Z-20-8*i);for(let s=0;s<6;s++)g[2+s]+=2*Z-3*z(W.includes(s)?W.indexOf(s):i);g[8]+=Z;return;}
 for(let s=0;s<6;s++)if(I>>s&1&&!(M>>s&1)&&(M&D[s])===D[s]){W.push(s);go(M|1<<s);W.pop();}}go(0);rows.push(g);}}
 tot+=rows.length;const mins=D.slice(0,4).reduce((r,d,i)=>d?r:[...r,i],[]);for(let m=0;m<1<<mins.length;m++){hyp++;let l=mins.filter((_,i)=>m>>i&1),s=solve(rows,l,700);if(s){hit++;least=Math.min(least,s[1]);}else bad.push([D,l]);}
}
return {g:G.length,tot,hyp,hit,least,bad};};
console.log(run(false));
```


<a id="guard-four-x-two-h"></a>
## Guard: genuine R consists of four favored pure X and two true dual H

Our independent candidate matrix covers both true H-comparable and H-incomparable, under all actual W-minima having at least two true R ancestors and true no-neutral A2/B3. Exact I-block explanation is in the sibling YH note. On input true this source verifies 17548 of 17558 actual graph/LOW hypotheses, for 3339 support-topological graphs and 111103 raw ideal+k blocks, min integer clear 295. The source's exact ten misses are the following fixed-W-word fallbacks, each with literal R[0] LOW. The JSON rows are [strict predecessor masks, exact integer coefficients, number of physical deadline charts, minimum raw integer dot].

```json
[[[0,1,1,3,0,5],[28660,1373,39141,15107,13555,452,1376,336],1465,7202700],[[0,1,1,3,0,17],[26642,2222,44880,14593,6046,312,5106,200],1470,4728940],[[0,1,1,3,5,0],[28660,1373,39141,15107,13555,452,336,1376],1465,7202700],[[0,1,1,5,0,3],[28660,1373,39141,13555,15107,452,1376,336],1465,7202700],[[0,1,1,5,0,17],[26642,2222,44880,6046,14593,312,5106,200],1470,4728940],[[0,1,1,5,3,0],[28660,1373,39141,13555,15107,452,336,1376],1465,7202700],[[0,1,3,1,0,9],[28660,1373,39141,15107,452,13555,1376,336],1465,7202700],[[0,1,3,1,0,17],[26642,2222,44880,14593,312,6046,5106,200],1470,4728940],[[0,1,3,1,9,0],[28660,1373,39141,15107,452,13555,336,1376],1465,7202700],[[0,1,3,7,1,1],[26879,1595,49545,20434,0,0,826,721],1365,395970]]
```

For reproducibility, the fallback fixes an entire actual W word. Each actual R name r has deadline d_r = number of W names before its first strict W-successor (or |W|). Since an actual W never precedes R, all d_r preceding W names are genuine incomparable to r. Therefore d_r ≤ 8 − I[r pure] − inc_R(r) from alpha + opposite waist when pure. Actual ancestor deadlines are nondecreasing. At least two literal d_r=0 because actual first W awaits at least two R ancestors. Let t=max d. All W beyond t follow every R and have no effect on scores; no need to enumerate their actual orders. The first h W actors are the pure X prefix through t, h≤2 by whole pure count≤6; h>0 implies ≥2 zero pure d and both H deadlines ≥h. Everything else after first non-X W is irrelevant to the leading run.

For each admissible d,h, count all actual merges: append an available R actor when the number j of already read W actors is ≤d_r; append W actor j+1 when all actors whose deadlines ≤j have already been read. Stop when all R actors occur. Set i to number of R actors before the actual first read W, or 6 if no W was read. The raw leading-run k counts initial X actors (both R and W) and ends at first H. The raw feature vector is [4+3k−2i, Z(i,k)−3S, 3N_0−Z, 2Z−3N_1,...,2Z−3N_5], with S=Z(i,k)−20−8i, N_j=Z(min(i, actual rank j),k). Each chart summed as genuine physical weights before checking the fixed vector. All ten give 14565 checks, global min 395970. The phase-one and phase-two selectors depend solely on literal R and the global LOW hypothesis, never on its W charts.

```js
const run=(HH)=>{const pc=x=>x.toString(2).replaceAll("0","").length;let G=[],hyp=0,hit=0,least=Infinity,bad=[],tot=0;
function add(D){if(D.length===6){let valid=true;for(let I=0;I<64;I++)if(pc(I)===4&&D.every((d,i)=>!(I>>i&1)||!(d&I)))valid=false;if(valid)G.push(D);return;}for(let m=0;m<1<<D.length;m++){if(!HH&&D.length===4&&m!==0)continue;if(!HH&&D.length===5&&(m&16))continue;if(D.every((d,j)=>!(m>>j&1)||(m&d)===d))add([...D,m]);}}add([]);
function solve(rows,M0,rounds){let rr=rows.map(row=>{let v=row.slice(0,8);for(let k of M0)v[k+2]=row[8]-v[k+2];return v;});let a=Array(8).fill(1/8);
 const dot=(a,b)=>a.reduce((y,x,j)=>y+x*b[j],0);
 for(let t=0;t<rounds;t++){let k=0,m=Infinity;for(let j=0;j<rr.length;j++){let s=dot(a,rr[j])/rows[j][8];if(s<m){m=s;k=j;}}
 if(m>.00003){const b=a.map(x=>Math.round(x*100000));let mm=Infinity;for(let j=0;j<rr.length;j++)mm=Math.min(mm,dot(b,rr[j]));if(mm>=0)return [b,mm];}
 let t0=0;for(let i=0;i<8;i++){a[i]*=Math.exp(.3*rr[k][i]/rows[k][8]);t0+=a[i];}for(let i=0;i<8;i++)a[i]/=t0;
 }return null;}
for(const D of G){const rows=[];
 for(let I=0;I<64;I++){let i=pc(I);if(i<2||!D.every((d,j)=>!(I>>j&1)||(I&d)===d))continue;for(let K of (!(I&48)?Array.from({length:7-i},(_,j)=>i+j):[-1])){
 let g=Array(9).fill(0),W=[];function go(M){if(M===I){let k=0,sg=0;if(!HH&&W[0]===4){k=1;sg=-1;}else if(W[0]<4){while(W[k]<4)k++;sg=1;}if(K!==-1)k=K;let z=t=>20+8*t+6*k+3*(t*k+Math.min(t,k)),Z=z(i);g[0]+=4+3*k-2*i;g[1]+=Z-3*sg*(Z-20-8*i);for(let s=0;s<6;s++)g[2+s]+=2*Z-3*z(W.includes(s)?W.indexOf(s):i);g[8]+=Z;return;}
 for(let s=0;s<6;s++)if(I>>s&1&&!(M>>s&1)&&(M&D[s])===D[s]){W.push(s);go(M|1<<s);W.pop();}}go(0);rows.push(g);}}
 tot+=rows.length;const mins=D.slice(0,4).reduce((r,d,i)=>d?r:[...r,i],[]);for(let m=0;m<1<<mins.length;m++){hyp++;let l=mins.filter((_,i)=>m>>i&1),s=solve(rows,l,700);if(s){hit++;least=Math.min(least,s[1]);}else bad.push([D,l]);}
}
return {g:G.length,tot,hyp,hit,least,bad};};
console.log(run(true));
```


<a id="guard-unique-alpha-waiting-cmin-dual-hard-six"></a>
## Guard unique genuine αwait C-min w, dual hard-six residual — independent exact source

Original no-neutral A2/B3. R are actual common C names missing α; W actually await α. Exactly one genuine C-min in W, literal w. Pure w is already independent root/waist paper; here w dual. Other independent paper gates handle m_R≤5 or every true B≤7 after deletion, actual opposite pure R by same genuine suffix front donor, favored count p_X=0,1,5,6, or true first-two-X (sufficient every non-X R has at least two literal R predecessors). Thus remaining actual R has six labels X^p H^(6−p), p=2/3/4; no opposite pure, and some true H has at most one real R predecessor. Reject actual R four-antichain (literal α external) and three true X minima (add literal α and opposing waist). Enumerate only true topological R strict masks.

Delete literal w. The actual leading R ideal I before the first remaining W is fixed together with complete true suffix. Every true internal order of I is compatible with the same suffix. Literal w is incomparable each R (w true C-min and αwait), so its genuine last legal insertion cap B is fixed across these orders and B≥t=|I|; B≤9 by actual degree. If I empty, the actual projected first W must await w, else a second true original W C-min; hence first true support H and q=0. If I all X, overallow q=t..6 actual pure projected leading run; genuine w cannot precede any projected pure X (dual support), ensuring B≥max(t,q). For mixed I use literal actual run from I, only B≥t. Each actual slot j0..B has i=min(j,t), k=min(j,q or exact I-run). Each literal R rank in I shifts by I[j≤rank] after w, and outside I already at/after original first W; hence exact original α<R raw Z at earlier deadline. Sum all internal I orders and actual w slots first, not a per-word chosen comparison.

Original fixed root D and waist Z−3S, plus actual α/R LOW/HIGH clear by old signed full-law LOW exclusion: only genuine X-R minima may be LOW. All coordinates would be strictly negative under original no balance and favored waist X. Exact nonnegative integer vector for each support/LOW hypothesis contradicts this. Float choices only propose. Independent observed p2 3261/627343/10906 (graphs/charts/hyp) min1700; p3 2101/480021/7544 min8619; p4 1004/262529/3692 min8619. Total6366 graphs,1369893 fixed charts,22142 hypotheses all certified. Scope one actual αwaiting C-min no-neutral with earlier real pure gates, not two or more dual W minima.

```js
const verify=(p)=>{const m=6, pc=x=>x.toString(2).replaceAll('0','').length,dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0);let graphs=0,charts=0,hyp=0,least=Infinity,fail=0,example=null;
function check(D){
 if(!D.slice(p).some(x=>pc(x)<=1)||D.slice(0,p).filter(x=>!x).length>2)return;
 for(let X=0;X<64;X++)if(pc(X)===4&&D.every((d,i)=>!(X>>i&1)||!(X&d)))return;graphs++;
 let R=[];
 for(let I=0;I<64;I++){let t=pc(I);if(!D.every((d,i)=>!(I>>i&1)||(d&I)===d))continue;let words=[];
 function enumW(M,W){if(M===I){let k=0;while(W[k]<p)k++;words.push([W,k]);return;}for(let j=0;j<6;j++)if((I>>j&1)&&!(M>>j&1)&&(M&D[j])===D[j])enumW(M|1<<j,[...W,j]);}enumW(0,[]);
 let allX=(I>>p)===0;
 for(let q of t===0?[0]:allX?Array.from({length:7-t},(_,i)=>i+t):[-1])for(let B=Math.max(t,q);B<=9;B++){
 let A=Array(9).fill(0);
 for(const [W,d] of words)for(let j=0;j<=B;j++){let i=Math.min(j,t),k=Math.min(j,q<0?d:q),Z=(i0=>20+8*i0+6*k+3*(i0*k+Math.min(i0,k))),zz=Z(i);A[0]+=4+3*k-2*i;A[1]+=zz-3*(zz-20-8*i);A[8]+=zz;
  for(let r=0;r<6;r++){let h=W.indexOf(r),l=h<0?i:Math.min(i,h+(j<=h));A[2+r]+=2*zz-3*Z(l);}}
 R.push(A);
 }}
 charts+=R.length;let M=D.slice(0,p).reduce((a,d,j)=>a | (!d?1<<j:0),0);
 for(let L=0;L<1<<p;L++)if(!(L&~M)){hyp++;let A=R.map(row=>row.slice(0,8).map((v,j)=>j>=2&&(L>>(j-2)&1)?row[8]-v:v)),S=A.map((x,i)=>x.map(y=>y/R[i][8])),w=Array(8).fill(1/8),z=null;
  for(let t=0;t<900;t++){let k=0,b=Infinity;for(let j=0;j<S.length;j++){let q=dot(w,S[j]);if(q<b){b=q;k=j;}}
   if(b>.00003){let u=w.map(x=>Math.round(1e5*x)),c=Math.min(...A.map(x=>dot(u,x)));if(c>=0&&u.some(x=>x)){z=c;break;}}
   let a=w.map((x,i)=>x*Math.exp(.3*S[k][i])),q=a.reduce((x,y)=>x+y);w=a.map(x=>x/q);
  }
  if(z===null){fail++;example??=[D,L];}else least=Math.min(least,z);
 }
}
function gen(A){if(A.length===6){check(A);return;}for(let m=0;m<1<<A.length;m++)if(A.every((x,i)=>!(m>>i&1)||(m&x)===x))gen([...A,m]);}
gen([]);return {p,graphs,charts,hyp,least,fail,example};};
for(const p of [2,3,4])console.log(verify(p));
```
