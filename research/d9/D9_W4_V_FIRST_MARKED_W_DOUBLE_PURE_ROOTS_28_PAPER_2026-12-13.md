# Two actual roots incomparable with W: a fixed seven-head score

## Fixed comparisons and conclusion

In the original poset let B={a,b,u,v,W,r,s} be an order ideal. The complete predecessors of u and v are {a}, of W are {a,b}, and of r and s are {a,b,u}. Let H be the retained poset. Assume at most nine incomparable points per element. No exact-width hypothesis is needed for the conditioned comparison theorem when its stated first-point condition is verified. For the fixed original reference a before b before u before v before W before r before s, the score on the uniform original extension law is
S=13[vu]+8[Wv]+6[rW]+3[sr], where [xy]=3N(x before y)−Z.

It suffices that every minimal point of H is above v, above all of b,u,W, above r, or above s. For every real retained word, the sum of S's per-completion scores is at least 42. There is no conditional choice of the labels, score, or configuration weights.

## How the native hypotheses imply the first-point condition

The true marked order ideal Q has size 9 or 10. It begins, in the canonical full predecessor-mask list, with a,b,u,v,W and the two incomparable roots r,s in some order. Every other Q-upper point is above at least one of them. If an exterior point incomparable with v were above neither root, take a minimal such point. It has no exterior or Q-upper predecessor, so all its true predecessors are among a,b,u,W. It can be named immediately after the seven head labels with mask at most 23. This would reduce the lexicographically minimal full list, since the actual first marked nonroot has mask at least 39. Thus every exterior point is above v or above one of r,s. The reference order is not used in the mask minimization.

## Reusable insertion calculation

For three incomparable labels with nested positive-gap prefixes of lengths p,q,t and p≤q, exchange labels one and two only inside their common prefix. Once label two is in the exclusive tail, the third has t+[i≤t]+[l≤t] actual slots for label-one gap i and label-two gap l. Therefore the first-minus-second order count is
Delta(p,q;t)=(q−p)(pt+min(p,t))+p(min(q,t)−min(p,t)).
The other orientation follows by antisymmetry, not by swapping events in the proof. Actual same-gap orders are kept.

The two prior [saturated first-point cases](D9_W4_V_FIRST_MARKED_W_SATURATED_LAST_TEN_INSERTION_PAPER_2026-12-13.md) apply directly when the first retained point is above v, or above b,u,W. Only their actual gap caps are needed. Indeed the seven labels form an actual ideal, so the same fixed marked order and literal tie orders are determined solely by these caps. The caps of v, W, and the two roots are at most 4, 5, 6, 6 because their fixed incomparable labels use respectively five, four, three, three places. The first-point case forces the same initial marks, independently of the width of the remaining word. In the v-initial case the u-late sector is nonnegative termwise; the remaining common cap shift of b involves exactly the same core and no relation among the retained labels. This use of the saturated calculation is not an assertion of saturation in the present poset. In the two remaining cases the first retained point forces a,b,u and at least one root to the initial gap. The three remaining labels have true caps j≤4 (v), h≤5 (W), k≤6 (the unforced root). With D(p,q)=pq+min(p,q), put A=330+129j+102h+27D(h,j)+72min(h,j)(j−h). Summing the eight possible subsets on positive gaps gives
F_r=A+9k+6D(j,k)+24D(h,k)+36Delta(h,j;k),
F_s=F_r+81k+18D(j,k)+99min(h,k)(h−k)+27Delta(k,h;j).
These are formulas for an identical score with different actual caps, not a transfer of credit across words. The common double-zero situation is counted once.

For F_r the only adverse order is h>j. Bound the absolute order difference by j(h−j)(k+2), use min(p,k)≥pk/6, and take h=5 in the resulting lower bound. The resulting expression is affine in k; at k=6 it is 240+360(j−2)²−27(j−2), at k=0 it is greater than 500. Integer gaps give F_r≥240. For F_s, k≤h follows from F_s≥F_r. With k≥h, the exact formula is nondecreasing away from j=h when j≥h. For j≤h≤k the derivative in k is negative, so replace k by 6; subtracting 42 and putting X=j−2,Y=h−4 gives
234X²+126X+126(Y−X)²−36(Y−X)+27(X+1)Y².
The two quadratics are nonnegative over integers and X≥−1. This finishes the proof without cap enumeration.

## Boundary: the original reference with W between the roots

The same price does not apply if the original reference reads r before W before s. For that reference there is no common nonzero nonnegative price even on all eleven inverse incomparable comparisons among the seven labels. There are two real D9 width-four examples on raw labels (a,b,u,v,W,r,s,t,q,e1,e2,e3,e4) with masks
(0,0,1,1,3,7,7,39,167,mu,559,1599,3647), for mu=47 and mu=15.
Independent ideal recurrence gives Z=11538 and 16168. In the event order vu,rv,Wr,sW,sr,Wv,sv,ub,ba,vb,Wu, the integer combination of the first model's differences with coefficient 3 and the second's with coefficient 2 is (-2630,-1430,-875,-2636,-32330,-20990,-42500,-2990,-6260,-24980,-44750). This only precludes one shared price on those labels. Keeping marked t, the event t before s has counts 6524 and 8684, respectively, a fixed balanced comparison on the two examples but not a family theorem.

The submitted paper proof of the first reference was independently audited; the mechanism depends on joint counts and signed symbolic inequalities, not a finite sign table.

## Source audit and coverage

Pinned phase-0, mode-0 v-first source, continuation 085. Every credited original alias has a marked ideal of exactly nine or ten elements. The raw head is `(0,0,1,1,3,7,7)`; the two actual R-minima are both incomparable with W and have complete predecessors {a,b,u}. The literal reference preserves u before v before W before r before s; inserting unscored nonroot labels between these labels does not alter the required inequalities.

| Marked ideal size | New keys | Literal aliases |
|---|---:|---:|
| 9 | 23 | 24 |
| 10 | 5 | 7 |
| Total | 28 | 31 |

The normalized key and raw alias intersections with the existing paper union of 824 keys and 1,067 aliases are both empty. Increment key digest `c8c3daa824334f0b13e42bca2dad6f2edabaaada218ffdfd16baf852bbe95145`; alias digest `757bc085606008e2ebc71b44040662731403823414b70c3a362acc9a2b4d274b`. The new v-first union of 852 keys / 1,098 aliases has digests `83144e05a128c5879bf63c45b1afcd20e1f9e22db3edb4c983e80435e89abb56` and `e9ea310321b28461611249ef2b793700bbb47194619e9930ff4596601e41d3b3` respectively. The distinct 25 keys / 26 aliases with W between the roots are not upgraded.
