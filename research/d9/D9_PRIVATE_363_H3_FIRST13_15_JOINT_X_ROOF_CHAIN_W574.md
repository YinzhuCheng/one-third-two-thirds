# W574: #363 H3 first13/15, joint x and real p<q slots, sharp +963/+611

**Theorem.** In original #363 with exactly three true leading c-holes, first literal support 15 gives original raw at least +611 in every genuine fixed exterior-order fiber; first support 13 gives at least +963. Both bounds are attained in genuine width4 Δ9 parents. The joint moving block is x ∥ (p<q), not three independent marks. Later exact supports and all their genuine dependencies remain arbitrary subject to original compatibility. Independently reviewed for the stated scope; no source-ledger change.

## Original contract and true joint placement

Prefix source binding W520/W570: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83, zero-based #363 flag0; Q=(0,0,1,1,2,5,13,77) on (a,b,u,v,c,x,p,q), original ref 01235467, [[1,1],[9,1]], raw −2+3[u<b]+3[c<x]. Q is a true lower ideal and b<c is the only old incident comparison of either b or c. c has six old incomparables; hence three genuine leading exterior c-holes exhaust Δ9 and every remaining exterior label genuinely succeeds c. Fix actual E=(e_1,e_2,e_3,E') with exactly those three holes, allowing empty E'. Later native supports are W520's 19 actual c-free ideals as separately constrained by the real ambient incidence; no support-pair realizability or majority claim is needed.

First13={a,u,v}, first15={a,b,u,v}. Thus a and both u,v are already before e_1. The latter genuinely misses x,p,q. Old x needs a,u, p needs a,u,v, q needs p and therefore a,u,v. Old x is truly incomparable with p and q, but p<q is a genuine edge of the induced roof chain. Q being a lower ideal prevents any exterior predecessor of these moving old marks. For any of x,p,q not before e_1, choose its actual gap relative to full E (before the first genuine exterior-successor test or through end if none). Retain their literal order when tied. In particular moving p and q have weakly ordered gap indices, and at a tie only p,q in their genuine order; if x is in that same gap it may occur at any of its three actual positions relative to them. The two roofs can have different real first tests, and actual x gating can independently change its allowable gap. Fixed joint placements satisfying these requirements are used exactly once.

## Exact signed packet law with truthful b/c cutoffs

Erase b,c but preserve the entire remaining tape and its E. Let i=# of x,p,q before e_1, k=# before first E' (if E' absent use k=3), and M=7+k. Before first E' or end, the reduced segment has M−1=6+k labels. Therefore b,c have true gaps 0≤B≤C≤M−1, tie ordered b then c. If one of the holes is an actual b-successor then B≤its own reduced rank minus 1, taking the first genuine such hole. If none, B≤M−1. A first E' point is a real successor of c and hence b. This accounts for the interaction of moving x,p,q with the actual b-stopper, without using a uniform surrogate. In the true subset b before e_1, the cap is L=3+i, and this is the whole b-domain for first15. A later hole may genuinely stop b, but cannot remove this subset. All counted words restore the original labeled b,c uniquely.

Write r for actual u rank (2 or 3), and, when x is early, s for actual rank of x in the reduced segment. Then [u<b]=[B≥r], and [c<x]=[C<s], or always 1 if x lies after an actual prefix of E'. For d genuine old prefix tapes with these same placements, and actual cap L, write
N=d Σ_{B=0}^L(M−B), U=N−MΣr+Σbinom(r,2),
X=Σ_{old tapes}Σ_{C=0}^{s−1}(min(C,L)+1), or X=N when x is late.
Since L≥3 and r≤3, the U formula holds in all packets. These are exact original multiplicities. The old prefixes and fixed moving gaps are independent choices only in the restricted sense that all releases of a moved mark are satisfied by the prefix and p<q has explicitly been retained; no cross-placement redraw is used.

### Every real packet with b before first is strictly positive

If x is before e_1 and t=# of early-before-first roofs, the old prefix is exactly the same three/five/seven tapes as W573, with (d,Σr,Σbinom,X)=(3,7,5,26),(5,12,9,56),(7,17,13,98) respectively. Indeed for t=0 the three (r,s) are (2,3),(2,4),(3,4); with p also present there are a,u,x,v,p and both u/v orders followed by x,p or p,x; with p,q present x can have the three placements around their chain after either u/v order, or a,u,x,v,p,q. Thus respective raw values are 63−6M∈{15,9,3}, 120−6M∈{66,60}, and +166. This accounts even for late roofs, not just the guaranteed first-gap placements.

If x is after e_1, put t=# roofs before e_1, L=3+t and w=L+1=4+t. Then only two prefix tapes exist, a then either actual u/v order, then the t early roofs in their true order. The u rank is 2 or 3 so
N=2wM−Lw, U=N−5M+4.
If x is before first E' but after e_1, its true rank is s≥L+2 (the first hole has really gone before it); the actual X equals 2ws−Lw. Raw is
(2w−15)M+6ws−4Lw+12.
With M≤10, s≥L+2 and t=0,1,2, this is at least 14,62,114 respectively. If x is genuinely after first E', X=N. Raw becomes
(8w−15)M−4Lw+12 ≥83,132,189
respectively, using M≥7+t. These are full fixed-placement old-tape packets, not per-word signs, and they cover either or both roofs late as well as all three late. All other actual words for b-free first13 have b after e_1 and hence [u<b]=1, because e_1 genuinely needs u. Their original raw is +1 or +4, regardless of moving x.

## Nine mandatory packets and sharp original restoration

For each allowable old subset of x,p,q to precede e_1, place all other old marks among x,p,q in the first genuine gap between e_1,e_2. All choices in the table really exist: e_1 misses all three, their remaining original lower tests are satisfied before the gap or by retaining p<q within it, and any e_2 test is met. This keeps one actual packet for each specified order. Here M=10 throughout. In the 13 case, these same packets also genuinely allow b after e_1 but before e_2: at reduced rank 8 even a true e_2 stopper admits B≤7. Take exactly the new B=L+1,…,7, using all actual C≥B through 9. The final columns record literal additional hits in those b restorations, not coincident old-tape duplications.

| Old x,p,q before e_1 | Actual order in first hole gap | (N,U,X,S), b before e_1 | Extra N=U for first13 | Extra X |
| --- | --- | --- | ---: | ---: |
| x,p,q | none | (343,186,98,166) | 21 | 0 |
| x,p | q | (225,114,56,60) | 35 | 0 |
| x | p,q | (120,55,26,3) | 36 | 0 |
| p,q | x | (90,44,54,114) | 14 | 2 |
| p | x,q | (80,34,40,62) | 24 | 2 |
| p | q,x | (80,34,50,92) | 24 | 6 |
| none | x,p,q | (68,22,28,14) | 36 | 2 |
| none | p,x,q | (68,22,36,38) | 36 | 6 |
| none | p,q,x | (68,22,44,62) | 36 | 12 |

For example in the last row x actual rank is 7 and newly allowed B starts at 4, so C=4,5,6 contributes 1+2+3 choices per one of the two tapes, yielding 12 additional original X hits. The first nine fixed sectors sum exactly (1142,533,432,+611), and in first13 the new inter-hole tuple is (262,262,30,+352), total (1404,795,462,+963). The disjoint packets are genuine per fixed E; the remaining b-before-e_1 packets are positive and the remaining actual b-later words have per-word sign +1 or +4. This proves both floors without surveying any other support cell.

## Real sharp parents and saturated true joint late controls

The following closed predecessor mask lists append to original Q, with displayed outside order. Direct exact predecessor traversal retained that E, and exhaustively checked width, Δ and labeled original counts for these four explicit fixtures, not over source profiles.

| Appended masks | actual gate geometry | (N,U,X,raw) |
| --- | --- | --- |
| 15,495,239,2047 | true e_1<e_2, all three old movable labels truly stop at e_2; b truly stops at e_1 | (1142,533,432,611) |
| 13,495,239,2047 | same actual old gates; first true b stop e_2, exactly 262 inter-hole b words, 30 X hits | (1404,795,462,963) |
| 15,271,783,1823,3903,7999,16383 | true three-hole chain; x one possible exterior late cut, p/q three each; early true b stop | (12756,4892,7648,12108) |
| 13,269,781,1823,3903,7999,16383 | same actual gates, all holes b-free | (17646,9782,9408,22278) |

All have genuine width4, witnessed by {c,x,p,e_1}, and actual Δ9 attained at least by c. In the equality fixtures e_2/e_3 are near-full (only old c incomparable) and e_1<e_2; the other holes thus cannot add two points to the listed old antichain. In the late fixtures the entire hole chain contributes at most one incomparable, and among old possible incomparables with any hole one may take at most one from b<c, one x, one from p<q. The true G tail above all holes is a chain, with only x,p,q potentially incomparable earlier. Hence width≤4 in each case.

In both late fixtures G_1=1823 genuinely succeeds c but misses x,p,q. G_2/G_3 truly test x and still miss both roofs, the final full stops both. Old x has five old incomparables plus three holes and G_1, and p/q each have three old plus the three holes and all three G's, attaining Δ9. All three positions x,p,q; p,x,q; p,q,x are physically possible in the same true first late gap. For first15 each such packet is exactly (44,13,44,+83). For example with natural labels the words 0,1,2,3,4,8,9,10,11,(5,6,7),12,13,14 with the parenthesized order each of 567,657,675 show all three; any p/q reversal is forbidden. x can also stay in the first late gap while both p,q share the third, e.g. 0,1,2,3,4,8,9,10,11,5,12,13,6,7,14. In the b-free late fixture the additional actual words in the inter/after-hole b gaps number 2445/1630/815, each hitting U, while exactly 990/550/220 additionally hit X. This controls genuine moving-rank restoration as well as joint release.

Scope is exactly H3 first13/15. No implication for first5/7 or first9/11, where even one of u/v is not forced before e_1, or for full native certificate count. No change to the original ledger.
