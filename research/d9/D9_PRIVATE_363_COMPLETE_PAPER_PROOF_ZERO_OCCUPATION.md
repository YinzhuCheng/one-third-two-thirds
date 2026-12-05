# Native D9 #363: paper proof of all zero-occupation constants

**Scope.** Keep the independently bound original native flag-0 #363 bank Q=(0,0,1,1,2,5,13,77) on a,b,u,v,c,x,p,q, true old lower ideal, each exterior above a and at least one b,u,v, and actual maximum incomparable degree at most 9. The original signed raw is −2+3[u<b]+3[c<x], source reference 01235467 and entries [[1,1],[9,1]]. We prove positivity of the zero late-occupation coefficient for h_c=0,1,2,3 in an arbitrary actual E. With the nonempty-coefficient paper, this removes the need to calculate the sign of individual fixed coefficients for the whole original bank. It is a symbolic replacement of the fixed coefficient sign scan on that scope, not a new source row.

## Three leading holes: exact stationary tape with all eight old labels early

For this coefficient every old mark lies in optional gaps 0,…,3. The true holes e1,e2,e3 in that chronology and the ordered chain v<p<q interleave after a. Fix one of their real interleavings, preserving separate exterior comparisons and the old chain order at ties. There are at most C(6,3)=20 such separator tapes. Erase only b,c,u,x provisionally; then restore u<x in weak gaps i≤j after a, 0≤i≤A and j≤X, where the actual true cap A includes u before p; no v,p,q is a true x-stopper. Thus A≤X. The b-stopper is its first genuine head successor or absent; let d be the number of the six separators before it (6 if absent). With M=10, the genuine b cap after u,x restoration is L=1+d+[i≤d]+[j≤d]. The two restorations b,c are B,C with 0≤B≤C≤9 and B≤L, retaining b<c in a tie. The exact score G(d,i,j) is
```
N = sum_{B=0}^L (10−B)
U = sum_{B=i+2}^L (10−B)
Xhit = sum_{C=0}^{j+2} (min(C,L)+1)
G = 3(U+Xhit)−2N.
```
This stationary representation counts each original word once. Denote by X0 the true x cap in the holes-only exterior order, so X0∈{0,1,2,3}.

## Fixed separator-tape bounds

For fixed x-position j, G is nonincreasing in i. When i crosses d, the removed b-gap at d+2 consists wholly of words hitting u<b, each positive; retained words have the same other hit and no u<b before or after the crossing. Else L is unchanged and increasing i can only remove u<b hits.

For d≥1 and j≤d the full-column mean i=0,…,j is
```
10(d−2−3j/2)−C(d+4,2)+(j+3)(2j+7).
```
It is nondecreasing in integer j≥0 because the increment is 4j. At j=0 it is positive: for d=1 it is 1, and for d≥2 it is at least (d²−3d+14)/2 by 10≥d+4.

For j>d put t=j−d−1. Summing the same exact b,c formula gives the full-column score
```
(3/2)d(d+1)(d+6) − (d+1)(d/2+3)
+ 3(d+1)(d+3)t + (t+1)(d+2)((5d−17)/2+3t).
```
At d=1 this is −4+15t+9t²; at d=2 it is 46+43t+12t²; at d≥3 it is positive (for d=3, t=0 the possibly negative last contribution is just −5). Since taking an initial range of i cannot make a positive full column nonpositive, the only possible debt for d≥1 is d=1,j=2. Its three entries are 19,−5,−18. It is negative only if A≥2. Then the two earlier complete columns give 1 and 2, so the entire stationary tape owes at most 1. This uses actual A, including p’s true deadline.

When d=0, j=0 has score −5, and the column at j≥1 is 9j−12+min(j,A)(6j−23). The j=1 and j=2 columns owe at most 20 and 16; j≥3 is nonnegative. Thus every d=0 tape owes at most 41. If X=0 it owes at most 5. If X=4 and A≤2 the full tape owes at most 10: at A=0,1,2 the sums are 37,5,−10, from the displayed formula.

## The original stationary chain provides genuine disjoint reserves

The tape putting v,p,q all before e1 is always possible: all old marks may be put before e1 and their actual constraints are then respected. In this tape i≤1 because p is the true first u-stopper among the chain; no exterior tester comes earlier than p. Its true x cap is X0+3. If b actually stops at e1 then d=3; its first seven column sums (with A=1) are 10,20,50,86,114,150,186, giving respectively +166,+280,+430,+616 for X0=0,1,2,3. If b stops later (or has no hole stopper), then d≥3 and the first four allowed columns for A=1 have sum at least 166 as well: the summed b,c formula for d=3,4,5,6 gives respectively 166,187,201,208. Further allowed columns are positive. These are four fixed stock evaluations, not sign checks on true exterior profiles. There is one such tape.

If the first hole does not truly stop b, then there is no d=0 tape. The reserve ≥166 pays all potential other stationary debts ≤19. Otherwise d=0 tapes put all three chain labels after e1, at most ten weak triples of gaps 1,2,3.

- X0=0: every d=0 tape has X=0, so its total possible debt is at most 50. The early stock 166 also pays the possible d=1 tapes, at most 19.
- X0≥2: even the coarse late debt ≤410 plus possible d=1 debt ≤19 is less than the early stock 430.
- X0=1 and no d=0 tape puts all chain labels in gaps ≥2: there are at most six d=0 tapes (ten minus the four weak triples using only gaps 2,3). Thus debt ≤246+19, below the early stock 280.
- X0=1 and some d=0 tape puts the full chain in gaps ≥2: q’s actual cap is at least 2, and e1 cannot truly require any of v,p,q. The extra distinct tape v,p before e1 and q at real gap 2 is legal: p stays before q, its old predecessor u is still allowed before p, and all actual q requirements are met. It has d=2,A=1,X=3 and genuine stock +122 (column totals 6,12,42,62). Also the tape with all three chain labels in gap 1 is legal: they may all move earlier without delaying any actual tester, keeping p before q and using actual u before p. Its cap X=4 and A≤2, so it owes at most 10 rather than 41. Hence total debt ≤410−31+19=398, strictly below the two distinct reserves 280+122=402.

In all cases the available reserves are genuine original separator tapes within the same fixed original exterior, with both b/c weak restoration and u<x kept. Thus the zero-occupation H3 coefficient is strictly positive; this argument was separately reviewed. This argument proves the sign, not all sharp lower floors in the earlier numerical map.

## Physical pressure control

Use the complete original masks (0,0,1,1,2,5,13,77,3,295,807) and fix the exterior chain in the displayed order. The first hole genuinely tests a,b, the later two u,x but not the v,p,q chain. Then X0=1, and the original d=0 total is −305. The actual `(v,p,q)` exterior gap tapes (0,0,0) and (0,0,2) contribute +280 and +122; the actual (1,1,1) tape owes 10. Three genuine d=1 tapes, (0,2,2),(0,2,3),(0,3,3), each owe exactly 1. Direct original DFS gives N4548 and raw +576; old c has actual degree 9, and the actual width is 4. No conjecture counterexample or source count change.

## Zero, one or two leading holes: the same stationary separator proof

Now keep the complete chain v<p<q and h actual holes; all old marks are still in the baseline. There are H=h+3 genuine separators after a and M=H+4. Replace 10 throughout the exact sums above by M; the two-column expressions of the [companion nonempty-coefficient proof](D9_PRIVATE_363_NONEMPTY_OCCUPATION_PAPER_PROOF_W577.md) apply without change whenever H≤5. Every d≥1 stationary tape is strictly positive. The one tape with v,p,q before all holes (or the entire chain when no hole exists) is genuine, has A=1 and X=X0+3, and has d=3 when first hole truly stops b. If h=0 then H=d=3, A1,X3, and the only tape gives +172. If h=1 or 2 and the first hole does not stop b, every tape has d≥1. Otherwise the d=0 tapes place the whole chain after e1. When h=1 there is at most one such tape, owing at most 7 by the H4 formula. The true early-chain reserve is at least the first four columns 8,22,52,88, totaling +170. When h=2 there are at most four d=0 weak triples in the two later slots, owing at most 4·21=84 by the H5 formula. The early-chain reserve has first four columns 9,21,51,87, totaling +168. Other columns of the reserve and all unused d≥1 tapes are positive. This gives all remaining zero coefficients without a head-profile or coefficient scan. The empty exterior is included in h=0; original N=196 with hits 90 and 98, raw +172.

An independently checked H2 pressure control appends (39,295) to Q; actual Δ8, N1119/raw+315. Its four original d=0 tapes each owe −3, and its early-chain reserve is N294/raw+168. The H0/H1 conclusion also admits an independently verified alternate argument using genuine reduced words and a single same-E old order pair.

All four zero-coefficient layers and all nonempty specific signs now follow from genuine slot restoration and symbolic bounds. A few fixed donor values are expanded as ordinary arithmetic. This proves strict positivity of the entire original native #363 bank without a sign scan over fixed coefficients or varying real cutoff vectors. It does not make a claim for other original banks or change the source count.
