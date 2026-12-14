# M503, M375, M439 with two B points and a full-roof exceptional point

Use the original cid769/r1 width-four D9 continuation, marked true ideal with complete masks $(0,0,1,1,7,7,23,23,39,87)$, and the original literal 0123456789 and canonical mode-0 entrance. Write $H=(r,s,6,7,z,9,M)$ for the seven actual roofs, with $6<9$. The last roof $M$ is respectively of complete mask 503, 375, or 439. All exterior points wait for $v$. Assume exactly two true $b$-side points $X_1<X_2$ incomparable with $u$, and one ordinary exception $C^*$ incomparable with both $X$'s, above every actual roof. Every other ordinary point waits for $X_2,u,v$. Keep its other predecessors and its upper relations.

Write $U=[u\prec b],V=[v\prec u],S=[s\prec r],J=[9\prec z]$. The original uniform law has
$$F_q=\tfrac{13}{2}\delta(U)+\delta(V)+\tfrac35\delta(S)+\tfrac q{80}\delta(J)>0$$
with $q=7$ for M503 and $q=8$ for M375 and M439. The choice is fixed on the actual complete predecessor set of $M$; no choice is made per word. This does not prove the entire original entry.

## Real grouping and terminal

Delete $s,z$ from the actual roof order, leaving $\tau$, and write $h,p$ for the one-based ranks of $M,9$. Insert $s,z$ after $i,j$ names of $\tau$, in literal $s,z$ order if tied. All three $M$ types need $z$ and $s$. Hold the real exterior word, the physical roof gap $K$ of the first actual $z$-successor and the rest of the exterior word's physical gaps. The actual root triangle is $0\le i\le j\le\min(K-2,h-1)$; its events are $S=[i=0]$, $J=[j\ge p]$. Earlier ordinary points are true weak points omitting $z$. Preserve their names and their literal order at equal gaps. No external point lies below a roof. All held late releases are tested on the actual named roof prefix, not only its size.

If $C^*$ is first, all roofs occur before the first exterior. The [genuine double-B head count](D9_W4_CID769_M311_CSTAR_NEEDS_Z_T0_T1.md) gives first-two-comparison sum $-19.5$ and completion count $747$ per true root pair. For one $\tau$ the number of pairs is $T=h(h+1)/2$, and the total signed roof counts on these pairs are $A=3h-T$ and $B=3\sum_{j=p}^{h-1}(j+1)-T$. The complete terminal sum is $\sum_\tau(-19.5T+747((3/5)A+(q/80)B))$. The actual terminal counts for M503/375/439 are respectively $(T,A,B)=(65,4,-8),(87,12,-18),(71,7,-14)$ after summing $\tau$. With the stipulated $q$ these are $2.4,2337.3,707.1$. In M503, $q=8$ gives $-72.3$. In particular the $2.4$ terminal surplus is used nowhere else.

## Ordinary first: lower groups

For first ordinary gap $n$, denote its true double-B head count by $Z_n=(n+1)(n+2)(n+8)/2+3(n+2)$ and its signed first-two-comparison sum by $g(n)=\binom{n+2}{2}(21/2-n)-(27/2)(n+2)$. The coefficient at fixed $i,j$ in units of $1/80$ is
$$a_p(n;i,j)=80g(n)+\{48(3[i=0]-1)+q(3[j\ge p]-1)\}Z_n.$$
An earlier weak point with latest actual $\tau$ ancestor $d$ releases at $q_d=d+[i<d]+[j<d]$ (at zero for $d=0$), raised to at least $i+1$ if it really needs $s$. It cannot need $M$, since $M$ waits for $z$.

There are at most two weak points by the incomparable budget of $z$. If two are early, the actual 7 and 9 must precede the first strong: each has seven fixed incomparable points or more, and otherwise the two weak points and that strong would all be additional incomparable points. This forces $K\ge6$, and $K=6$ with two early weak points leaves exactly $M$ out.

For $t=\min(K-2,h-1)\le3$, use the lower score in units of $1/10$ with $J$ false and $q=8$. At $i=0$ it is $P(n)=10g(n)+11Z_n$ and otherwise $-D(n)=10g(n)-7Z_n$. Restoring an actual $s$ constraint cuts only negative terms from this lower score. The full layer $L_t=(t+1)P-t(t+1)D/2$ is positive for $n\ge3$ and for $n=2,t=0$. For one weak label and $1\le d\le t$ the first two layer sums at $n=d,d+1$ are
$$-\binom{t-d+2}{2}D(d),\qquad (t-d+1)P(d+1)-\tfrac12(t(t+1)-d(d-1))D(d+1).$$
Add full layers through $t+2$. The resulting lower rows for $t=1,2,3$ are $(1728),(4122,2682),(2584,2032,568)$. The full uncut $d=0$ prefixes yield $1027,2985,4890,2828$ for $t=0,1,2,3$; $d>t$ gives only full nonnegative layers after release.

Two early weak points with $t\le3$ are possible only at $K=7$. If a weak point waits for the final roof, it is fixed in the actual terminal gap and reduces the sum to the one- or zero-weak calculation with the literal order retained. If 7 is last, it is incomparable with $M$ and already has eight fixed incomparables, so at least one of the two weak points needs it. Otherwise the last roof is 9; if both weak points omit it, their latest ancestor ranks are at most three when $h=4$, since neither may wait for $M$. For $t\le2$ a rank-four first point leaves only the last two positive layers; a rank-four second point reduces to two positive one-point prefixes. With both ranks at most three the part after second gap 4 is $3A_d(4)+3L_t(5)+2L_t(6)+L_t(7)$, where $A_d(4)$ is the actual one-point prefix through gap 4. For $t\le2$ the latter three terms contribute at least 33582, and the early bill is at most 21843. For $t=3$, the latter three give 14912, and $A_d(4)=(140,-104,-656,-2120)$ for $d=0,1,2,3$. The two true boundary layers before these tails leave lower remainders as follows:
| Actual pair of latest ancestor ranks | Lower remainder |
|--|--:|
| $d=3$ | 3289 |
| $d\le2,e=3$ | 1394 |
| $d=2,e\le2$ | 4016 |
| $d\le1,e=2$ | 1122 |
| $d,e\le1$ | 4847 |

These bounds come by summing the negative $D(n)$ on the eligible triangular slices at second gap at most 4 (at most 3 when $e\le2$, with a separate full layer at 4). At these low ranks they require no hypothesis that two true weak points have the same support.

## Ordinary first: common high word

For $t=4$ the true $\tau$ words are $r697M,r679M,r769M$, with $p=3,4,4$. In each word the same six actual roofs have appeared at gap 6 and $M$ is last, so the held late ordinary placements are compatible or incompatible jointly. The earlier weak labels' true ranks are not replaced by shared ranks. At $K=6$, temporarily omit optional $s$ restrictions and write
$$A_p(d)=\sum_{i\le j\le4}\sum_{n=q_d}^6 a_p(n),\quad
B_p(d,e)=\sum_{i\le j\le4}\sum_{m=q_e}^6\sum_{n=q_d}^{m}a_p(n).$$
The $K=7$ additions are respectively the full positive layer $L_p(7)$ and $A_p(d)+L_p(7)$ (with their true restrictions). Each raising of a latest-predecessor rank $d\ge1$ subtracts only the bands $n=d,i\ge d$; $n=d+1,i\le d\le j$; $n=d+2,j\le d$. The change from zero subtracts the full zero layer, then $n=1,i=0$ and $n=2,j=0$. Raising the second rank uses the same bands at the second gap and the genuine signed first-point prefix. If $e\le d$, the second constraint is redundant.

All sums are affine in $q$, so test the symbolic endpoint formulas at 7 and 8. The one-point lower bounds are 51888 at $p=3$, 16944 at $p=4$. For two points the same signed band sums give the following common pre-$s$ lower bounds (sum over the three real $\tau$):
- First rank $d\ge2$: $41820-2(7248)=27324$.
- First rank $d=1$: if second rank $\le1$, $180384-2(39696)=100992$; otherwise $110760-2(29415)=51930$.
- First rank $d=0$, second rank $\le1$: $154584-2(76038)=2508$.
- First rank $d=0$, second with a nonroot ancestor: if its rank in $r697M$ is 2 or 3, use $166233-2(56115)=54003$. If its rank is 4 there, it genuinely needs 7, so in the other two words its ranks are at least 3 and 2 respectively; use $105276-32931-56115=16230$.

Restoring a true $s$ cutoff only removes terms with $n\le i$. For $i>0$ these are negative under the actual score; for $i=0,n=0$ the only possible positive term has $j\ge p$ and is at most 248. There are four such genuine root states in total, so at most 992 is lost for one weak point, or 7936 for two. The one tight pre-cut pair account of 2508 behaves better: if the first weak point does not need $s$, a positive item can be removed only when both gaps are zero, of total mass at most 992. If the first needs $s$, the single true state $i=j=1$ removes six items with $n=0$ and second gap 1 through 6, each at most $-2090$, already paying the worst positive removal. This is one union of actual removals, so a second optional $s$ edge cannot spend it twice. The resulting high-group floor is 1516 in units of $1/80$. No terminal contribution is used in these orders.

Independent review reproduced the true ordering of late supports, boundary and root sums, the optional cutoff union, and the three terminal balances. This uses no full configuration sign scan. It does not cover a $C^*$ omitting any actual roof predecessor.
