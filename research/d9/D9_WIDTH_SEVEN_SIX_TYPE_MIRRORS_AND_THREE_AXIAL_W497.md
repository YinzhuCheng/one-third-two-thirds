# D9 width seven: true six-profile mirrors and three axial families (W497)

In the original genuine side-order canonical blocks, the newly reviewed proof families are:

- No neutral: the exact six-profile support `02,03,11,12,21,30`, or its actual order dual with (02) replaced by (20). One of the six types occurs twice, the others once. There are **six** direct multiplicities and **six** true mirror multiplicities, seven original blocks each. The actual extra 02 window forces (L_3<U_3), so the earlier five-type maximal volume is not reusable. Other crossed exterior orders are still possible and explicitly retain their original weights. The proof's true adjacencies and fixed references reverse together in the mirror.
- One neutral and three arbitrarily mixed marks, one pure lower (any legal positive grade) and two upper marks with both real caps 3, or with real caps 1 and 2 respectively, plus exact full-order duals. Original fixed backward sums are at least `101/50` and `33/16` in the respective cases. The cap-3 proof needs the independent correction treating (Q\to U) as a possible positive residual; cap 1/2 keeps the two genuinely different upper widths.
- One neutral, three arbitrary mixed marks, and three pure axial marks all on the same side **with the same true grade** in `{1,2,3}`, plus strict dual. Original fixed backward sum is greater than `21/10`. Unequal caps on this same-side family are not included.

## Original coverage crosswalk

[W494 baseline](https://github.com/YinzhuCheng/one-third-two-thirds/blob/5aad09056968a5031690a463ca3ca42e22ebe00b/research/d9/D9_WIDTH_SEVEN_COMPLETE_FIVE_PROFILE_SUPPORT_W494.md): 9,349. Current **9,579 / 24,313 canonical original blocks**, 5,207 separated and 4,372 nonseparated, net **230** (158 separated and 72 nonseparated). The source census checks which proof applies, not the mathematical signs used by the proofs. This is not the global D9 completion rate.

| Independent exact scope | Net |
|---|---:|
| Six-profile direct, six exact multiplicities | 42 |
| Actual side-reversal mirror, six exact multiplicities | 42 |
| Two true upper caps 3 + one lower, and exact dual | 54 |
| Two different true upper caps 1/2 + one lower, and exact dual | 54 |
| Same-side three equal-grade pure axial, and exact dual | 38 |

Original normalized TSV SHA `83c029b458cfe4c6d642c1b2389ef5fda4e654a7c5f51feef1686a9cfb89f996`. Exact sorted original decimal ID roster (LF) SHA `885786e7e0515c38fb26aeb9498e9b0b86a60c18d619563c1ad06fde3312c977`. Exact net from W494 SHA `dabce19bf042c3127cbc961dae83b2c7ca18f0810cf9a2178b0c09616adfb1e1`.

## Independent true reversal of the six-profile scope


For canonical strict chain prefixes, L'_i<U'_k iff old L_(4−k)<U_(4−i); therefore q'_k counts old j with q_j≥4−k. This formula uses actual transitive closure and is involutive by two reversals of the original relation matrix. It sends exact direct cuts 023,033,123,133,223,233,333 respectively to 122,222,123,223,133,233,333. The minimum direct q023 maps to mirror q122, with A20 truly present. No assumption of unconditional global twins or dropping retained crossing words.

Independently rebuilt 9391 direct-only ledger from cold W494 9349 plus all six signed direct repeats; SHA 91432f1046c50c4d343191fcbfa8185ed4b8659c4b0b06f914f3ccb5076c937e. From pinned v22 TSV SHA 83c029b458cfe4c6d642c1b2389ef5fda4e654a7c5f51feef1686a9cfb89f996, strict mirror support {03,11,12,20,21,30} with repeated target role below. Each range inclusive, in mirror q order 122,123,133,222,223,233,333; final ID separated, other six nonseparated. Verified whole direct→mirror q set bijection per corresponding role.
- T30 (old J03): 23260–23266.
- K21 (old N12): 23253–23259.
- B11: 22920–22926.
- N12 (old K21): 23160–23166.
- A20 (old A02): 23232–23238.
- J03 (old T30): 20905–20911.
All 42 net, 6 separated +36 nonseparated; sorted LF delta SHA d6fd95e647bc6a87bb32ddebe23e36cf981976d0859e60e98c9a62cb6534fcab. Candidate 9433 SHA bf3fff036e2fcedad22bba47874a869583683f5a6077856cab53d5d67425ad4b. Scope limited to these six mirrors; no cap3 merge or public change.

## Same-side three equal-grade axial marks


## Exact three-hat anchor
O forces true separation. Write Z=U1−L3,j=L3−L2,k=U2−U1,x=L2−L1,y=U3−U2,z=1−U3; G=Z+k,S=G+j. Set H=0,y,y+z according to g, V=G+H and Y=H/V. Each pure U has its own actual width V in the labelled measure: W=Z V³ S^d(S+x)^p(S+y)^q, d+p+q=3 (base true unit Dirichlet spacings). At fixed true coordinates use p0=(j−k)/S,A=x/(S+x),B=y/(S+y),dU=j/S+(G/S)Y,h=k/S+(G/S)Y, b=(k+H)/V and potentials (pD,pP,pQ,pU,pO)=(p0,p0+A,p0−B,−h,0). Ordinary D/U exact residual zero since its doubled forward bias is dU; pure U/U exact zero due to equal widths, not global twins. P→U residual −A dU. For g=2,3 put z*=H−y, so Q→U residual is B(z*−jG/S)/V, from its true overlap G+y. For g=1 Q contains U, bias (j−y)/(S+y), giving residual −Bj/S. Hence reverse U→Q costs at most E[Bj/S] in all grades and only g=3 can give positive Q→U, at most E[B z/V].

## Joint bounds under actual weight
At fixed t=j+k,Z,x,y,z the split theta=j/t is uniform with decreasing affine weight cubed from the three U's (fixed mixed spans). Dividing by (1−theta)^3 compares to Beta(1,4), so mean theta is [1/5,1/2]. At fixed S,theta and other spacings, r=t/S has the original neutral-tilted Beta(2,2) base further tilted decreasing by V³. Thus E[r]≤1/2, E[r²]≤3/10, E[p0] in [−3/10,0], E[j/S]≤1/4. Both A and B fixed under these two conditionings, so E[Cj/S]≤E[C]/4 and −3E[C]/10≤E[Cp0]≤0 for C=A,B.

At fixed S+x and fixed internal S proportions, A initially Beta(1,4), with every actual remaining factor decreasing or constant (no lower pure). Thus E[A]≤1/5. Group G+y at fixed internal G proportions and exterior complement: y/(G+y) has neutral-tilted Beta(1,3), V constant if g≥2, decreasing if g=1, all other widths constant/decreasing. Hence E[B]≤1/4. Group V (if g≥2) with split Y, and fixed internal ratios and all outside spacings; Y has base Beta(shape(H),3) with shape 1 or 2 and all tilt factors nonincreasing. E[Y]≤2/5; Y=0 for g=1. If P actually present, weighting by A simply replaces its width by x, fixed here, so the same conditional bound holds. Since G/S decreases in Y, conditional covariance yields E[A dU]≤(2/5)E[A]+(3/5)E[Aj/S]≤11/100 (g1 trivially). For g=3 with a genuine Q, the original B-weighted joint z/V calculation conditions on V and internal ratios of G+y; cancelling a single Q yields y decreasing with z/V, all other weights nonincreasing, and base Beta(1,4). Hence E[Bz/V]≤E[B]/5≤1/20. U→Q ≤1/16; count each U outgoing by 11/100 and each U incoming by 1/20.

Let τ=b−h. Actual identity τ=(1−Y)τ0+Yp0 with τ0=jk/[S(Z+k)]≤theta r². Thus Eτ0≤3/20. Under Y weighting replace exactly one V by H; it leaves **two** original pure width factors, so conditional theta mean in [1/4,1/2], and r still tilted decreasing. It follows −E[Y]/4≤E[Yp0]≤0, hence −1/10≤Eτ≤3/20 (g1 identity gives tau≥0). Grouping true full side span k+H with Z, similarly fixed group and internal proportions, gives E[b]≤3/5 from Beta(g,2), all true nested mixed factors decreasing or constant. Thus E[h]≤7/10. All comparison expectations above use the same original W, not independent mean products.

## Literal path
Within doubles the true common interval S gives sole positive residual AB on Q→P. At most one such edge among three doubles. Cancelling exactly one actual P and Q gives common-S shape ≥4 and combined x/y shapes ≤6 (remaining one mixed and three pure), so residual ≤9/(20+24+9)=9/53. Concerning O, the only positive outgoing charge can be O→U (τ≤3/20, in expectation); O→double is nonpositive by E[Cp0]≤0. The single O incoming costs at most max(1/10,3E[A]/10,3E[B]/10)=1/10. Telescope over expected potentials: largest ≤1/5, smallest ≥−7/10 (Q≥−3/10−1/4). Charge at most three upper out and three upper in, even though some cannot occur simultaneously, with true U/U zero and O incidences treated separately. The whole doubled forward bound is
9/10+3(11/100)+3(1/20)+9/53+1/4=9539/5300 <9/5.
Thus backward sum is strictly greater than 21/10; no boundary deletion or artificial balancing relative to a chosen tape. Different upper caps are outside, as no U/U charge was paid and the conditional pU endpoint used equal hats.


## Required audit correction for true cap 3


The actual S,G,V anchor yields dU=1−G²/(SV); Q/U has shared G+y, giving residual B(z−jG/S)/V and potentially positive Bz/V. With fixed V and internal proportions inside G+y, the z/V baseline is Beta(1,4) after one original neutral factor. In the B-tilt cancel exactly one Q width, leaving y, which along with other variable factors decreases in z/V; the true U² factors are constant. Hence E[Bz/V]≤E[B]/5≤1/20 via the actual G+y grouping for E[B]. Ket anchor τ=(1−Y)τ0+Yp0. The Y-tilt cancels exactly one V and retains one genuine upper against the one lower for [1/3,2/3] on θ; conditional t/S comparison still Beta(2,2) tilted decreasing, since H fixed. This gives −1/15≤Eτ≤4/15. In the neutral-to-upper case, τ is used once only: either with the equal-hat last anchor h to replace it by b or with actual U→L's −τ, never both. The lower-side shape arguments remain unchanged: larger upper widths add at most one power per actual factor and no power to the left difference spacing. Independent true-label DFS confirmed N91620, half upper45810, backwards (13626,68376,40610,23440,68376,33784).

## Complete local repair of §4 budgets
Let q count Q→U edges, r count Q→P edges. In any path q≤2; q=2 and r=1 would require ≥3Q plus one P, impossible. For r=0, wherever a generic κ=9/53 was charged, it can be replaced by q/20≤1/10. If r=q=1 there are exactly two Q and one P; P's only incoming edge is already Q→P. No U→P is then possible, so a remaining U→mixed charges at most 1/12 instead of 1/5, saving >1/20.

* First L, last Q: when both genuine U→P occur, they consume the two P and the unique Q is last, so q=r=0. Otherwise if r=1 and q≥1, the last Q would require a third Q in addition to the two different Q tails, impossible. If r=0 the existing κ covers q/20. Hence both original thin last-Q ceilings remain.
* No L first, U last, no O→U (author ceiling 1.9142558): q=0 or r=0 already handled. If r=q=1 and no U→L, use the preceding genuine savings of 1/5−1/12. If U→L occurs, its cost ρ+1/15 replaces δL+1/5, saving >1/20; paid once and no upper departure remains.
* No L first, U last, O→U, first P with no U→L (author ceiling 1.9087003): if r=1 there must be a second P since first P cannot have incoming; only one Q remains, so q=0. If r=0, O→U leaves at most one pure-upper incoming for Q; the repaired coupled upper-out plus incoming bound is 1/5+1/20≤max(1/5,1/12+κ). Thus original ceiling stands.
* No L first, no U last, with actual U→L (author ceiling 1.9155630): if r=q=1 the one remaining U outgoing cannot use the unique P. The same 1/5−1/12 savings covers that incoming. For r=0 use κ replacement.
* Every other original ceiling has at least 1/10 slack below 49/25, so simply add q/20≤1/10 (the largest of these is the no-L-first, no-U-last, no-direct branch 1.958700210 after addition). First-L/last-Q handled above, and no omitted other branch.

Largest repaired forward ceiling still 1.958700210<49/25, proving original backward ≥101/50. Every occupancy argument is applied to the literal fixed path after true profile selection, not to a random choice of path or an expected number of edge incidences. The equal upper hats only used for true expectation equality and simultaneous literal word/reference reversal provides the claimed lower dual.

