# D9 V345: exact labelled reduction and two scoped advances

- **Paper theorem (all widths 2 through 9).** At maximum incomparability degree nine, fix the two genuine passive internal orders relative to a maximum antichain. The remaining representative has at most 36−w labels (31 at width five, 32 at width four), retains the same labelled active core across all parts, and preserves the exact total and every labelled core comparison count within each part. The bound is attained for this trimming scheme. To recover probabilities, sum the raw counts; a different winning pair in each part does not suffice.
- **Separate exact finite theorem.** Actual width-four terminal lower fork and an actual upper chain: 528,831 normalized original blocks; only two evade antichain and radius-two comparisons, and both are covered by the actual fork pair. Independent audit and both physical controls are included. This does not cover other fork positions or general width four or five.
- **Separate native ledger.** Shape 1149 (two disconnected true chains of lengths two and five), 11 additional original-weight references, completing 21/21 for this shape. The m9 native ledger is now 22,677/84,147. These source occurrences are not distinct posets, not the original 3,469 two-successor bank, and not additive with it.

Replay: `node replay/w4_terminal_fork.js`. The native `replay/bind.py` takes the pinned original source ZIP, V344 m9 ledger, and an output path (original source is not redistributed in this pack). Use `sha256sum -c SHA256SUMS` after extraction. The labelled reduction is paper proof, not exhaustive sorting by a different list of representatives.


# Exact active/passive labelled reduction at maximum incomparability degree nine

Let P be any finite poset of width w, with 2≤w≤9 and maximum incomparability degree ≤9. Fix a genuine maximum w-antichain A. Exterior points are lower (below a mark) or upper (above a mark), not both, and none satisfies U<L. An exterior point is active if incomparable with a mark, and passive otherwise; passive lowers are below every mark and passive uppers above every mark. Let Q retain exactly the original labels A and all active exterior points. In particular, any marked–exterior incomparable pair retains both original endpoints.

Partition the **original** labelled extensions by the actual internal orders of passive L and passive U. For each such part the forced-tail trim below gives a representative with at most **36−w** labels, keeping the same induced labelled Q in every representative. Counts for all comparisons of original Q labels are preserved by adding the raw part counts and denominators. This is not a test for universal balance by itself.

## Exact forced-end trim

On an active side write H for the number of active labels. Choose a pivot h maximizing s, its actual number of incomparable passive labels on that side. If there is no active point, set H=s=0. Fix a genuine passive lower order p1,…,pm. An active lower cannot lie below a passive lower: that would make it passive itself. If i≤m−s, among p_i,…,p_m there are more than s labels, so at least one genuinely precedes each active lower; the fixed order puts p_i before it. Hence the first m−s passive lowers are before every active lower, before every mark and every upper, and before the remaining passive lowers. They form a forced prefix in this part, uniquely removed and restored; the dual is a forced suffix for the upper side. At most s passive labels remain on each side. Chaining the passive orders cannot induce a new relation inside Q: a path could not enter a passive lower from Q or leave a passive upper to Q. Every extension belongs to exactly one part, and deleting a forced end does not change any relative order on Q. If distinct parts give the same representative, both contributions still count, not only one.

## Sharp size calculation

Put d=10−w, the maximum exterior incomparabilities of a mark (it already has w−1 incomparable peers). Let M(x) denote the set of marks genuinely incomparable with active x. It is nonempty, and each exterior point is comparable with at least one mark, so 1≤t=|M(h)|≤w−1. On one side genuine comparable points have nested missed-mark sets. Let H,s be as above and e=9−t−s. A label whose missed set is disjoint from M(h) must be incomparable to h, and the total pivot-noncomparable active points on this side is at most e.

- If t=1, at most d active labels share the pivot's one missed mark, and at most e do not. Thus H+s≤d+8.
- If t≥2 and a genuinely pivot-comparable active x misses only mark j, its singleton is a strict subset of M(h). Its location toward the passive side makes all s pivot holes actual holes of x. Every other active point whose missed set lacks j is incomparable with x, since its own nonempty missed set could not nest with {j}. At most d active points miss j, so degree(x)≥1+s+H−d; again H+s≤8+d.
- If t≥2 and there is no such comparable singleton, every pivot-comparable nonpivot consumes at least two actual incidences in M(h), by nesting. The remaining (d−1)t incidences bound the number of these points by floor((d−1)t/2). With the pivot and its at most e other actual incomparable points, H+s≤10+floor((d−3)t/2). In the ranges 2≤w≤9, t≤w−1, this is at most 8+d except possibly w=5, t=4.

In the exceptional equality case w=5,t=4,H+s=14, there must be exactly eight pivot-comparable nonpivot labels. Each intersects M(h) in exactly two marks because together with the pivot they exhaust all twenty possible incidences there. Nesting forces each to have exactly that two-element missed set. The other e active points are disjoint nonhits. For a group of g matching two-element sets, g≤4 from either mark's incident budget minus the pivot. Each group member misses its two marks, all s passive holes, all e nonhits, and all 8−g points with distinct two-element sets. Its degree is at least 2+s+e+8−g = 15−g≥11, contradiction. Thus each side has H+s≤8+d. Including A gives w+2(8+d)=36−w. At width 10 no marked label can have any exterior incomparability; all exterior labels are passive and each part can retain just the ten marks.

## Sharpness for this specific forced-end scheme

For each 2≤w≤9 let A={a0,…,a(w−1)}. Take L as the parallel union of a true d-chain below all marks except a0, and a true eight-chain below all marks. U is the dual parallel union, with its active d-chain missing a different mark a1. Prescribe every lower label below every upper label; for w≥3 this already follows through a mark, and for w=2 it is harmless because no marked path returns from U to A. No additional comparabilities within a side or between the marks appear. Every active point has eight passive holes and its one missed mark, those two marks each have w−1+d=9 incomparable labels, and each passive point has d outside incomparables. An antichain meeting one side cannot meet the opposite side; it can use at most two from a side and while using a passive point cannot use any mark. An active point can join only its missed mark. Thus width is exactly w. Actual words exist putting all active lowers before all lower passives and all active uppers after the upper passives; no extra passive forced end can be removed in this fixed passive-order part. Each side retains d+8, so 36−w is attained in this trimming scheme. This does not preclude a different stronger reduction.

## Width-four terminal fork executable witness

```javascript

function pc(x){let z=0;for(;x;x&=x-1)z++;return z}
function* multi(n,K,p=[],l=0){if(!n){yield p;return}for(let j=l;j<K;j++)yield*multi(n-1,K,[...p,j],j)}
function fork(branch){
const d=6,mL=7,n=4,M=16,W=7,lastL=127, bits=new Int8Array(128);for(let j=0;j<7;j++)bits[1<<j]=j;
const p=Array.from({length:mL},(_,i)=>(1<<i)-1);p[branch+1]^=1<<branch;
const I=[];for(let x=0;x<128;x++)if(!p.some((v,j)=>(x>>j&1)&&(v&~x)))I.push(x);
const ii=Array(128).fill(-1);I.forEach((x,i)=>ii[x]=i);
const boundary=p.map((_,j)=>j).filter(j=>p.filter(k=>k>>j&1).length<=1);
const last=I.length*W*M-1, nf=last+1,f=new Int32Array(nf),g=new Int32Array(nf),H=new Int32Array(n*n),L=new Int32Array(boundary.length*n),U=new Int32Array(2*n),X=new Int32Array(boundary.length*2);
const go=I.map((x,i)=>p.map((v,j)=>(!(x>>j&1)&&!(v&~x))?(ii[x|1<<j]-i)*W*M:0).filter(e=>e));
const T=[];for(let x of I)for(let y=Math.max(0,7-pc(x));y<=6;y++)T.push([x,y]);
const get=(x,y)=>T.findIndex(v=>v[0]===x&&v[1]===y);
let profiles=0,cases=0,biased=0,inner=0,neither=0,one=null,small=null;
function block(t,C,pre){
 const {av,req}=pre;g.fill(0);H.fill(0);L.fill(0);U.fill(0);X.fill(0);
 for(let k=I.length-1;k>=0;k--)for(let u=d;u>=0;u--){
  const off=(k*W+u)*M,sw=u<d&&!(C[u]&~I[k])?req[u]:M,mask=av[k*W+u], G=go[k];
  for(let m=15;m>=0;m--){
   let j=off+m,s=0;if(j===last){f[j]=1;continue;}
   for(let z of G)s+=f[j+z];
   if((m&sw)===sw)s+=f[j+M];
   for(let a=mask&~m;a;a&=a-1)s+=f[j+(a&-a)];
   f[j]=s;
  }
 }
 g[0]=1;
 for(let k=0;k<I.length;k++)for(let u=0;u<=d;u++){
  const off=(k*W+u)*M,sw=u<d&&!(C[u]&~I[k])?req[u]:M,mask=av[k*W+u], G=go[k], im=I[k];
  for(let m=0;m<16;m++){
   let j=off+m,s=g[j];if(!s)continue;
   for(let z of G)g[j+z]+=s;
   if((m&sw)===sw){g[j+M]+=s;if(u<2)for(let e=0;e<boundary.length;e++)if(im>>boundary[e]&1)X[2*e+u]+=s*f[j+M];}
   for(let a=mask&~m;a;a&=a-1){let z=a&-a,v=bits[z],b=j+z,weight=s*f[b];g[b]+=s;
    for(let h=m;h;h&=h-1)H[n*bits[h&-h]+v]+=weight;
    for(let e=0;e<boundary.length;e++)if(im>>boundary[e]&1)L[n*e+v]+=weight;
    if(u<2)U[n+v]+=weight;if(u===0)U[v]+=weight;
   }
  }
 }
 if(f[0]!==g[last])throw Error('N mismatch');
 return f[0];
}
function rec(t,pre,C=[],i=0){
 if(i===d){
 if(pc(C[0])+pc(pre.req[0])<2)return;
 const last=C[5];if(pre.aNeighbors[branch]===1&&!(last>>branch&1))return;
 if(pre.aNeighbors[branch+1]===1&&!(last>>(branch+1)&1))return;
 cases++;const N=block(t,C,pre),bal=h=>3*h>=N&&3*h<=2*N;
 let b=false;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(bal(H[n*i+j]))b=true;if(b)return;
 biased++;
 if(L.some(bal)||U.some(bal)){inner++;return;}
 if(X.some(bal))return;
 neither++;
 const row={t,C,N,H:[...H],L:[...L],U:[...U],X:[...X]};
 if(!one){one=row;}
 if(!small||N<small.N)small=row;
 return;
 }
 const req=(i?C[i-1]:0)|pre.floor[i];for(let c of I)if(!(req&~c))rec(t,pre,[...C,c],i+1);
}
for(let idx of multi(n,T.length)){
 const t=idx.map(a=>T[a]);
 if(t.reduce((x,[y])=>x|y,0)!==127||!t.some(([x,y])=>y===d))continue;
 if(t.filter(([x])=>x&((1<<branch)|(1<<(branch+1)))).length<2)continue;
 if(idx.some((a,i)=>i&&a===idx[i-1]&&pc(T[a][0])+T[a][1]===7))continue;
 if(t.some(([x,y])=>pc(x)+y===8&&t.some(([z,q])=>q===y&&pc(z)===pc(x)-1&&!(z&~x))&&t.some(([z,q])=>x===z&&q===y-1)))continue;
 profiles++;
 const av=I.flatMap(a=>Array.from({length:W},(_,u)=>t.reduce((j,[x,y],i)=>j|((!(x&~a)&&u<=d-y)?1<<i:0),0)));
 const req=Array.from({length:d},(_,u)=>t.reduce((j,[x,y],i)=>j|(u>=d-y?1<<i:0),0));
 const floor=Array.from({length:d},(_,u)=>t.reduce((j,[x,y])=>j|(u>=d-y?x:0),0));
 const aNeighbors=p.map((_,j)=>t.filter(([x])=>x>>j&1).length);
 rec(t,{av,req,floor,aNeighbors});
}
return {branch,boundary,T:T.length,profiles,cases,biased,inner,neither,small};
}

const z=fork(5);if(z.profiles!==25222||z.cases!==528831||z.biased!==68528||z.inner!==66982||z.neither!==2||z.small.N!==27595)throw Error("top-branch mismatch");console.log(JSON.stringify(z));


```
