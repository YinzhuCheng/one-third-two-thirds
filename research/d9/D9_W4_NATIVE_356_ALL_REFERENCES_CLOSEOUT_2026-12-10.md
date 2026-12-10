# Width four: closeout of the eleven native references at §4.2 #356

This is complete local coverage of source node #356, conditional on its original canonical entry. It is not coverage of other original nodes or an independent width-four outer theorem. Each reference remains mode 0. The native core masks are (0,0,1,1,2,7,15,39,39) and the actual canonical gate is min(h4,h5,h6)=0 under caps (0,6,6,3,2,6,5,5,5). Scores are 3 times the paid signed comparison counts minus the sum of paid weights times the literal number of completions.

| Original reference | Paid native directions | lower if h4=0 | lower if h5=0 | lower if h6=0 |
|---:|---|---:|---:|---:|
| 1 | 45, 76, 84, 68 | 176 | 176 | 616 |
| 2 | 32, 43, 54 | 492 | 492 | 492 |
| 3 | 32, 53, 45, 67, 84, 78 | 444 | 444 | 780 |
| 4 | 53, 45, 74, 68, 87 | 824 | 824 | 824 |
| 5 | 32, 43, 54 | 492 | 492 | 492 |
| 6 | 48 | 706 | 506 | 506 |
| 7 | 45, 64, 86, 78 | 259 | 259 | 259 |
| 8 | 48 | 706 | 506 | 506 |
| 9 | 45, 74, 67, 86 | 176 | 176 | 616 |
| 10 | 43, 54, 68 | 900 | 900 | 900 |
| 11 | 45, 64, 76, 87 | 259 | 259 | 259 |

References 5 and 8 duplicate references 2 and 6, respectively, pointwise on the actual original words. Reference 11 has the algebraic opposite named twin signature of reference 7 **after swapping the two actual input deadlines**, not pointwise on original words. Finish through the seven-active-label true insertion identity: both actual named twins release after real label 5, with their own prefix lengths m,n. Total exact insertion mass is mn+min(m,n), including true equal-gap orders, and orientation is not restored from sorted deadlines. The independent audit below regenerates 431 true active slot signatures, applies exact comparisons to the 36 true ordered deadline pairs, then evaluates 4,641 monotone capped effective hats. This is a conservative finite roof domain—no claim every tested hat is physically realized—and an independent verification of shared prefix proofs, not an enumeration of original larger posets.

## Last two references and true controls

* Reference 10 pays 43,54,68; minimum **900**, achieved in the bare core. Both h5=0 and h6=0 are paper arms. The finite h4=0 residue is only its g5>0 part under 25 ordered genuine twin cutoff values. In the late-6 paper arm, the early six-label insertion counts by number of actual labels after 5 are (20,14,6), with score coefficients (−11,0,3) before the 68 term; preserving the genuine h6 prefix handles the one individual adverse coefficient. A physical width-four roof with a single external element above 0…7 (or instead 0…6 and 8) gives equal mass 854 but scores **1371 and 1131**. Label 7 cannot be made anonymous just because it has no paid edge. A distinct exact-width-four D9 example contains a real −6 layer; moving the actual 8 past 6 recovers +192 in the corresponding layer without moving 7.
* Reference 11 pays 45,64,76,87; minimum **259**. With fixed active word its exact twin contributions are N76=n min(m,L6)+min(min(m,n),L6) and N87=min(m,n)(m+1)−min(m,n)(min(m,n)+1)/2. The h6 arm inherits the paper result via known input swap; h4's g5>0 residual has a paper joint same-slot account, leaving only the h5=0 finite arm. Genuine local h4 proof mechanism: on the late-5/6 source 6<5, put 5 at 6's same actual slot, take both true orderings before taking the debt; the resulting pair has reserve at least 13 and the same fixed deleted-5 skeleton has at most four losing later slots (each owes at most 2). Distinct deleted-5 words index disjoint accounts. For physical sharpness add E1<…<E5 above all 0…6 with true 7<E2, and 8 incomparable to the whole exterior chain. Complete (N,45,64,76,87)=(2306,1088,742,724,607), score 259 and degree of 8 exactly 9. Actual g7=1,g8=2 may have layer −105, where only moving **8** early yields +252. These are not permits to reuse one donor across independently tested layers.

Earlier audits: [references 4–8](D9_W4_S42_356_REFERENCES_4_TO_8_TRUE_TWIN_KERNEL_2026-12-10.md) and [reference 9](D9_W4_NATIVE_356_9_216_2_217_AUDIT_2026-12-10.md). The all-reference audit below includes refs. 1–3 as well.

## Exact independent audit
Save the following as JavaScript and run with Node. Caps and gate are required by the original canonical source, not inferred from arbitrary graphs.

```js
const masks=[0,0,1,1,2,7,15,39,39],caps=[0,6,6,3,2,6,5,5,5];
function audit(rows){
const by=new Map();
function word(w,b){if(w.length<7){for(let i=0;i<7;i++)if(!(b>>i&1)&&(b&masks[i])===masks[i])word([...w,i],b|1<<i);return;}
const g=[],r=[];function slot(i,t){if(i<7){let u=w[i];for(let x=t;x<=caps[u];x++){g[u]=x;r[u]=x+i;slot(i+1,x);}return;}
if(Math.min(g[4],g[5],g[6])>0)return;const key=g.join("");if(!by.has(key))by.set(key,[g.slice(),Array.from({length:36},()=>new Int32Array(rows.length))]);const A=by.get(key)[1];
const P=Array.from({length:6},(_,h)=>h<g[5]?0:h+g.filter(x=>x<=h).length-r[5]);
for(let a=0;a<6;a++)for(let b=0;b<6;b++){
 const m=P[a],n=P[b],c=Math.min(m,n),Z=m*n+c;
 const count=(i,j)=>{if(i<7&&j<7)return r[i]<r[j]?Z:0;
 if(i===7&&j===8)return c*(n+1)-c*(c+1)/2;if(i===8&&j===7)return Z-count(7,8);
 if(i>=7)return Z-count(j,i);
 const L=Math.max(0,r[i]-r[5]), v=j===7?m:n,w=j===7?n:m;return w*Math.max(0,v-L)+Math.max(0,c-L);};
 for(let k=0;k<rows.length;k++){const edges=rows[k],sum=edges.reduce((s,[[i,j],w])=>s+w*count(i,j),0),den=edges.reduce((s,[e,w])=>s+w,0);A[6*a+b][k]+=3*sum-den*Z;}
}}slot(0,0);}word([],0);
let nH=0;const mins=rows.map(()=>Array(3).fill(Infinity)),byH7=Array.from({length:6},()=>Infinity);
function hat(h,i){if(i<9){for(let x=0;x<=caps[i];x++)if(h.every((y,j)=>!(masks[i]>>j&1)||y<=x))hat([...h,x],i+1);return;}
if(Math.min(h[4],h[5],h[6])>0)return;nH++;const v=Array(rows.length).fill(0);
for(const [g,A] of by.values())if(g.every((x,j)=>x<=h[j]))for(let k=0;k<rows.length;k++)v[k]+=A[6*h[7]+h[8]][k];
for(let k=0;k<rows.length;k++)for(let j=0;j<3;j++)if(h[4+j]===0)mins[k][j]=Math.min(mins[k][j],v[k]);byH7[h[7]]=Math.min(byH7[h[7]],v.at(-1));
}
hat([],0);return {slots:by.size,nH,mins,byH7};}

console.log(audit([[[[4,5],1],[[7,6],1],[[8,4],1],[[6,8],1]],[[[3,2],1],[[4,3],1],[[5,4],1]],[[[3,2],1],[[5,3],1],[[4,5],1],[[6,7],1],[[8,4],1],[[7,8],1]],[[[5,3],1],[[4,5],1],[[7,4],1],[[6,8],1],[[8,7],1]],[[[3,2],1],[[4,3],1],[[5,4],1]],[[[4,8],1]],[[[4,5],1],[[6,4],1],[[8,6],1],[[7,8],1]],[[[4,8],1]],[[[4,5],1],[[7,4],1],[[6,7],1],[[8,6],1]],[[[4,3],1],[[5,4],1],[[6,8],1]],[[[4,5],1],[[6,4],1],[[7,6],1],[[8,7],1]]]));
```
