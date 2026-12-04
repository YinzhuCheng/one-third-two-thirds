# D9: choosing a new original pair and counting neutral exterior positions

Two distinct sufficient conditions in genuine ambient partial orders, both independently reviewed. The original linear-extension law is used throughout. The first argument aggregates conditional probabilities for one fixed pair. The second aggregates all actual insertions and gives a numerical boundary for the root-pair argument. These results do not by themselves identify any new source-certificate keys.

## I. Conditional hinge and a fixed private-root comparison


### A true conditional hinge lemma

Condition on real coordinates in the uniform order polytope of the original parent. Every genuine extension chamber has the same volume, so rank comparisons in this distribution are exactly those of a uniformly random original linear extension. Fix an exterior coordinate value with positive conditional volume. Suppose two root coordinates, after integrating separate labelled companions, are independent on the same interval [q,p], with respective densities proportional to
    h(x)(u_i−max(A,x)),
where A is the same true release, u_i≥p are actual upper limits, and h is a common nonnegative nonincreasing function, positive on the interior. If A≥p, both densities are the same after normalization. Otherwise write each unnormalized law as
    (u_i−p) h(x) + h(x)(p−max(A,x)).
Thus each is a convex mixture of the same base law proportional to h and the same downward tilt of that law. The mixtures can differ between candidates and between true original exterior values, but the candidate pair is fixed.

The base CDF H is increasing concave and its inverse is convex. In base percentiles, the downward tilt has nonnegative concave nonincreasing density proportional to g(v)=p−max(A,H^−1(v)). Concavity follows since max of a constant and a convex function is convex. Its mean is in [1/3,1/2]. For the lower endpoint, g(v)/(1−v) is nondecreasing by concavity and nonnegative endpoint, so this law stochastically dominates the triangular density 2(1−v); for the upper endpoint the density is nonincreasing and therefore stochastically dominated by uniform. For two independent base/tilted samples the tilted one precedes the base one with probability 1−E[v]∈[1/2,2/3]. Two base samples or two tilted samples are exchangeable. If the candidate mixture weights on the tilted law are θ_i,θ_j, their conditional precedence is exactly
    1/2 + (θ_i−θ_j)(Pr(tilted<base)−1/2) ∈ [1/3,2/3].
This direct pair inequality survives averaging the actual conditional exterior mass, not an independently redrawn or equally weighted exterior. Endpoints of the cube (e.g. a true mark without a successor with upper coordinate 1) are actual geometric bounds of the order polytope, not extra labels or artificial positions.

### A fixed same-light slice: the actual pair is X,Y

Use the three-special true ambient setup from W424/W425: a singleton minority a, opposite stem b<q, three true private minima X,Y,Z whose full lower set is {b,q}, and minimal true common specials e_X,e_Y,e_Z, each above a and only its named root among X,Y,Z, with no genuine nonminimal private predecessor. Suppose there is a **single actual root Y** (rename Y,Z if needed) such that every minimal true nonminimal private payload lies above both X and Y. By transitivity every private payload is above both. Assume there is at least one payload and that each nonspecial common point is above at least one actual payload (the existing W425 wait-two hypothesis is more than sufficient). In particular, it does not matter how long either of the first two genuine payloads misses Z, or whether later ones hit it.

Condition on the real coordinates of every label except X,Y,e_X,e_Y, including a, the stem and every actual payload. Their earliest true coordinate p is the same real deadline for X and Y: all ordinary common successors are later than at least one payload, and e_Z is not a successor of either. e_X and e_Y have no other private predecessors except their own root and its stem, and are actually minimal common; they have no other common predecessors. They only need to satisfy their true releases max(a,X), max(a,Y), and their individual earliest ordinary-successor limits u_X,u_Y, which are ≥p. The four coordinates therefore give, after integrating the two specials separately, exactly the hinge lemma with h=1. It proves **the fixed pair X,Y is balanced in the whole original parent**, with no use of s<1/3, degree, cutoff packet best-response, or the failed a-before-root bank.

The physical W425 bank-failure parent is included. On labels (a,b,q,X,Y,Z,d,D,W,e_X,e_Y,e_Z,C), its transitive masks are (0,0,2,6,6,6,30,94,222,15,23,39,1247), width 4 and Δ9. Direct true extension count gives P(X<Y)=13369/27326. The original 7:4:4 minority bank exceeds 2/3 there by 216 weighted hits. Changing only C's required special from e_Y to e_X reverses the selected pair's count to 13957/27326, still within the same proved interval. No symmetry between X and Y is assumed: their real special deadlines can be distinct.

### A genuinely alternate-support route when the two private arms truly rejoin

Suppose instead the induced payload poset has exactly two true minimal payloads d,D with distinct root supports {X,Y} and {X,Z}, respectively, and **every remaining payload is above both d,D**. In the existing ambient setup each nonspecial common waits for at least two distinct real payloads, so every such common is also truly above both d,D. The two arm payloads are genuinely incomparable; either can actually be first. The fixed pair selected now is Y,Z, not an anchor chosen after learning which payload was first.

Condition on every real label except Y,Z,d,D,e_Y,e_Z. In the retained coordinates let p be the least genuine common successor coordinate of d,D (or the actual outer boundary 1 if there is no such successor). Their remaining true upper sets coincide: later private payloads and nonspecial common are above both, while e_X,e_Y,e_Z have no actual payload predecessor. The only extra lower root of d is Y and of D is Z, beyond shared X and the true stem; this follows because d,D are minimal in the genuine nonminimal private payload poset and the only true private minima are X,Y,Z. Once Y,Z are fixed, the payload intervals are [max(X,Y),p] and [max(X,Z),p]. The special intervals are independently [max(a,Y),u_Y] and [max(a,Z),u_Z], with u_i≥p since each actual special successor is nonspecial common, hence among genuine successors of both d,D. Every other ordinary true successor of Y or Z is also among the genuine shared successors, so their root-coordinate support is the same [q,p]. No additional dependence between the two three-label groups is dropped. Integrating the two payloads and two specials gives the hinge lemma with h(x)=p−max(X,x), again nonincreasing and common. Thus Y,Z are balanced irrespective of actual differing u_Y,u_Z and of a,q.

A physical asymmetric check with genuine alternative initial payloads and s<1/3: on labels (a,b,q,X,Y,Z,d,D,W,e_X,e_Y,e_Z,C), the true transitive masks are (0,0,2,6,6,6,30,46,254,15,23,39,1279). Here W is above both d,D, and C is above both d,D and e_Y but misses W and e_Z. Width is exactly 5 by antichain (d,D,e_X,e_Y,e_Z) and chain partition (b,q,X,e_X),(Y,d,W),(Z,D),(a,e_Y,C),(e_Z); the true degree vector is (8,1,1,5,6,6,6,6,5,8,7,8,3). Exact original counts are N=41926, a<q=13926, Y<Z=21686. This tests unequal real e_Y/e_Z ceilings without any automorphism argument.

The hinge lemma does not allow the two branches to have different base shapes h or different first shared horizons. In a genuinely alternating fork where a later payload lies above only one initial arm, the equality of remaining successor sets may fail. No conclusion is asserted for that whole alternating residual without a different argument.


## II. Actual blocker chains and neutral exterior positions

This extends W425 to new actual ambient shapes, not an audit of its h=2 endpoints. Keep true private ideal S with ordinal stem a1<q=a2 and an actual tail H of size n≥1; opposite singleton b is genuinely incomparable with all of S and all exterior labels are above b,a1. Choose an actual minimum x of H; its private descendants are unrestricted. In D9 n≤7.

Actual entire exterior is the ordinal sum of a head and a common true upper remainder T. The head consists of:
- a genuine chain of h≥1 blockers e1<⋯<e_h, all strictly above x and incomparable with every other H point;
- ℓ≥1 genuine neutral labels G, each incomparable with all of H and every blocker, and with arbitrary **actual** internal poset on G.
Every actual T point is above the entire head, b and all S. All neutral labels are above q for the main theorem; with ℓ=1 one may additionally allow its true incomparability to q, handled separately below. No blocker order may be chosen except its actual chain order. T's exact internal extension count contributes a constant factor. Under Δ≤9 the shared bound (N=n+h≤9) follows from the true degree of any neutral label, which is incomparable with n tail points plus h blockers. When two neutrals are genuinely independent of each other their degrees further give (N≤8); the theorem does not falsely use that stronger guard for comparable neutrals.

**Result.** The literal original pair b,q is strictly within [1/3,2/3] for (i) ℓ≥2, or (ii) ℓ=1,h≥2, or (iii) ℓ=h=1,n≤6. In the last n=7,h=ℓ=1 residual, genuine g||q still implies balance, and q<g can be routed by the exact actual x-rank-prefix test below but is not uniformly positive. All real exterior orders are included; no source mask is assumed to give these ambient first gates.

### Exact head mass: all ordered neutral insertions, no new draw

Delete b, fix an actual complete private tail word, and let r be x's actual rank. Blockers must follow x; for a fixed first blocker position after i private tail points, r≤i≤n, the remaining h−1 blockers have exactly (w_i=\binom{n-i+h-1}{h-1}) actual chain-order insertions (weak slots; labelled order fixed). Fix one resulting full base order and one actual internal neutral word. Place it, in order, into the (N+1) post-q base gaps; actual coordinates (0≤v_1≤⋯≤v_ℓ≤N) specify a unique fully retained word. Equal gaps do not identify labels or add a fictitious permutation: all true neutral words, one for each actual linear extension of G, are included by the genuine independent factor `e(G)`. No block incidence is omitted.

Let k be actual number of tail points before the first exterior. Exactly (k+3) actual b-slots, two hitting b<q, by real b precedes all exterior. Thus per exact b-deleted word the original signed lower count (3[b<q]-1) sums to (3-k). Here (k=\min(i,v_1)), because before first blocker all base points after q are genuine private tail points; when v1≥i first exterior stays after i such points. Count the positive integer levels (k≥j) by all neutral coordinates≥j:
[
 f_{N,ℓ}(i)=3\binom{N+ℓ}{ℓ}-\sum_{j=1}^i\binom{N+ℓ-j}{ℓ}
 =\binom{N+ℓ}{ℓ}\left(3-\frac{N}{ℓ+1}\right)+\binom{N+ℓ-i}{ℓ+1}.
]
All multiplicities are original labelled insertions; this sum depends on the actual count i but not unused ranks.

For ℓ≥2,N≤9 both terms are nonnegative, and the last is strictly positive since (N-i≥h≥1). So every actual blocker frame contributes a positive entire neutral sum, even before needing any actual x-rank information. The endpoint upper score (2-3[b<q]) from each true b-deleted word is (2k≥0), strict over the whole parent since actual all private before head is an allowed word and n≥1. This proves (i), including two genuinely independent neutral points (the factor of their two true orders is preserved).

### One neutral: true x-rank prefix and explicit thresholds

Write (f(i)=f_{N,1}(i)=3(N+1)-i(N+1/2)+i^2/2). The lower root sum at fixed true x rank r is (F(r)=\sum_{i=r}^n w_i f(i)). If instead we fix the actual private tail word **without x**, x may occupy exactly the real ranks 1,…,L, ending at the first true x-successor's rank in the shortened word, or L=n when none exists, since x is a real tail minimum. Thus its original entire contribution is the prefix (sum_{r=1}^L F(r)). The f differences (i-N<0) show that F can switch sign at most once from positive to nonpositive (if a tail sum is ≤0, removing a nonnegative first term or retaining only negative later terms cannot reverse it). Every nonempty prefix sum therefore has minimum at L=1 or n.

Let (W_0=\binom{n+h-1}{h}) and (A_k=\binom{n+h}{h+k}) for k=1,2,3 (impossible binomials count 0). Actual weighted moments (sum w_i\binom{i}{k}=A_k) for k≥1 are the binomial convolution (Vandermonde after shifting i−1); (sum w_i=W_0). In particular raw weights of i,i²,i³ are (A_1,2A_2+A_1,6A_3+6A_2+A_1). Substitution gives the endpoint identities
[
F(1)=W_0(N+1)\left(3-\frac{N}{h+2}\right),
]
[
\sum_{r=1}^n F(r)=A_1(N+1)\cdot
\frac{4h^2+16h+18-(2h+3)N}{(h+2)(h+3)}.
]
For clarity, the unnormalized algebra is (F(1)=3(N+1)W_0-NA_1+A_2) and (sum F=(2N+3)A_1+(2-2N)A_2+3A_3), with (A_1/W_0=N/(h+1)), (A_2/A_1=(n-1)/(h+2)), (A_3/A_2=(n-2)/(h+3)) where the denominator applies (or take zero binomials directly). No approximate rank distribution.

For h≥2 and actual N≤9 the second numerator is at least (4h^2-2h-9>0), and the first endpoint is likewise positive. For h=1,n≤6, (N≤7) and the second numerator is (38-5N>0), again both positive. The endpoint upper argument is unchanged with q below the neutral, proving (ii)/(iii).

At h=ℓ=1,n=7 and q<g, the exact actual rank-prefix sums for L=1,…,7 are **21,23,13,−3,−20,−34,−42**. These are fixed true remaining-private-word scalars, which are actually summed (not assumed equally represented by a hypothetical ambient subset). Thus L≤3 is a sharp per-word condition. A concrete structural route suggested by the root audit: an actual private x-successor with at least three genuine successors among the six remaining private labels must occur at rank≤3 of every actual reduced-tail word, so actual first x-successor has L≤3. This is a sufficient true-poset test, not a necessary claim that any L≥4 word forces a negative whole parent.

### Optional single neutral truly incomparable to q

The only extra neutral slot before q is the true gap a1,g,q in the b-deleted word, since blockers require x and all private tail follows q. For each genuine blocker-chain placement this yields two b slots, both root hits, adding +4 lower raw; equivalently replace (f(i)) by (f(i)+4) in the exact sums. Earlier positive cases improve. In the residual h1,n7, the same decreasing-f endpoint proof now has (F(1)=21+4·7=49), (sum F=-42+4·28=70); hence strict positive in the only former exception. Upper endpoint (2-3[b<q]) of earlier g is −2 per true blocker placement. Two literal later g slots—after the true first private tail but before the first blocker, and immediately after that blocker—each have k≥1 and together pay ≥4. They are distinct even when x is first and e1 immediately follows it, preserving the same true blocker order. Thus upper remains strict. No claim here for several neutrals before q.

### Physical D9 controls for both the extension and its boundary

All numbers are independent exact original-mask ideal recursion, with all actual neutral/exterior orientations counted and no native ledger.

1. **h3,n6 one neutral, genuine longer chain.** Labels a1,a2,x,y,z0,z1,z2,R,b,e1,e2,e3,g,t with true masks `(0,1,3,3,3,19,51,127,0,263,775,1799,259,8191)`. x,y and three-chain Z all before R; blocker chain waits only x among tail, neutral waits q but no tail, t true maximum. Width4 from {b,x,y,z0} and chains (a1,a2,x,e1,e2,e3),(y,R),(Z chain),(b,g,t), true Δ9. N26436/root10000, raw **+3564**. Paper R-last has four reduced y/Z words, L5, per-word raw891.
2. **h2,n6 two genuinely independent neutrals.** Same initial labels through b, then e1,e2,g1,g2,t with true masks `(0,1,3,3,3,19,51,127,0,263,775,259,259,8191)`. Neutral g1||g2, both truly miss chain and tail. Exact width5: marked anti {x,y,z0,g1,g2}, and chains (a1,a2,x,e1,e2),(y,R),(Z chain),(b,g1,t),(g2). True Δ9. Original N97448/root39600, raw **+21352**, no removal of neutral order factor.
3. **h1,n7 true D9 obstruction on q<g guard.** Labels a1,a2,x,y,z0,z1,z2,z3,R,b,e,g,t, actual closure `(0,1,3,3,3,19,51,115,255,0,519,515,4095)`. Genuine R-last, e||g, width4 by {b,x,y,z0}, chains (a1,a2,x,e),(y,R),(Z chain),(b,g,t); actual Δ9. Five true reduced y/Z words give L6, lower raw 5·(−34)=**−170**. Exact N7460/root2430, and y<x=2904/7460 really balanced. So only a boundary to this fixed root comparison, not a no-balance/conjecture failure.
4. **Same h1,n7 with actual early neutral freedom.** Change only g mask515→513 (remove true q<g, keep a1,b below g) and t remains max. True width4 Δ9; exact N7730/root2700, raw **+370**. Actual earlier-g mass contributes +540 because there are 135 original blocker frames across all original private words. This is the actual q||g salvage, not retroactive extra slots in the negative parent. All actual head orders included, no source coverage arithmetic.
