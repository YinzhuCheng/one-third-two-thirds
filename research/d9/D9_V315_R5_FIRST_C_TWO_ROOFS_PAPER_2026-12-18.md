# V315 cid85/r5: the true first-c paper replacement for two roofs

**Status.** D9 width at most five. Independent audit verified the \(h_c=0\) paper proof on the exact r5 score. For the canonical r5 route this removes **101 of the 346 intervals of the later structured replacement**, not 101 checks from the historical V315 four-support kernel. §4 below removes a disjoint further **129** on the original D9 route: **230/346** interval checks are retired, **116** still bear weight. The width-five normalized cid85/r2+r5 stays structured finite. The r2 bank is a physical relabelling of the r5 bank, but this paper replacement only certifies the actual r5 entrance. See the [frozen mixed-grade receipt](https://github.com/YinzhuCheng/one-third-two-thirds/blob/c40331ac77c4fbc85c4a721eb71e41ee4e3c8b02/research/d9/D9_W5_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L173-L175) and the [historical V315 audit](https://github.com/YinzhuCheng/one-third-two-thirds/blob/b778e692b9606d2ce5201e7021edbd20b77504d1/research/d9/D9_TWO_CHAIN_ARCHIVE_STRUCTURED_GRADE_RECONCILIATION.md#L7-L18).

## 1. Original law, and the three distinct counts

Take the true eight-point ideal with labels \((a,b,u,v,c,R,S,T)\) and full strict predecessor masks \((0,0,1,1,2,5,7,7)\), bit zero first. In the frozen two-chain mode-0 route (cid85, one-based r5; one-based source ordinal 276, zero-based flat 275), the complement of the weak principal upset of \(a\) is the true private chain \(b<c\), so every exterior point truly waits for \(a\). Freeze one **complete legal exterior word**, and let \(h_i\) be the actual last hole of \(i\) indexed by the number of exterior labels already inserted, not by its rank in a word restored with other head labels. The unchanged individual price is
\[
 Q=3[c\prec v]+6[R\prec c]+6[S\prec R]+9[T\prec S]-8.
\]
**Source score audit.** In the frozen 085 production file \(\texttt{two\_chain/length\_two\_certificates.json}\) (SHA-256 \(\texttt{7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83}\)), \(\texttt{records[84].rows[4]}\) has literal \(\texttt{01234567}\), colex \(\texttt{[[6,1],[9,2],[12,2],[16,3]]}\), and exactly the four terms above. The other alias \(\texttt{records[84].rows[1]}\) (r2, one-based ordinal 273) has reference \(\texttt{01234576}\) and colex \(\texttt{[[6,1],[9,2],[15,2],[16,3]]}\). The frozen \(\texttt{two\_chain/verify.py}\) (member SHA-256 \(\texttt{4be2a25e9a0ec7bb5c6db4e6853f5f16cdf8c7694b9486a42454a731ac389399}\)), lines 60–61, lists only truly incomparable pairs with outer physical index \(i=0,\ldots,n-1\) and inner physical index \(j<i\). Lines 80–83 then orient the selected pair opposite to the actual reference. In particular zero-based indices \(6,9,12,15,16\) are the physical unordered pairs \(\{v,c\},\{c,R\},\{R,S\},\{R,T\},\{S,T\}\). Thus r2 prices \(c\prec v,\ R\prec c,\ T\prec R,\ S\prec T\) with weights \(1:2:2:3\) on the same centered indicators. The two price functions are conjugate by swapping the physical \(S,T\) and carrying all their true exterior relations along. This identity of scores is not a claim that the full original canonical entrance is preserved by the relabelling. Only the r5 entrance is treated here, and the historical r2 paper route is not counted again.

Here \(Q_E\) denotes the total over all genuine extensions landing on that exterior word. Nonempty words with \(h_c=0\) have \(b,c\) before the first exterior point. The empty word has exactly 630 completions and \(Q_E=2097\).

There are three different verification layers:
1. The frozen, historical V315 certificate uses its own four-support checks (240); those are not counted as intervals below.
2. A complete later two-roof replacement uses 258 six-label cutoff inputs and 346 positive interval checks after merging true roof insertions. Its fixed-\(T\)-hole comparison is discretely concave; this earlier proof also reaches the version with only \(T\) of degree ten. The separate 5,970 exact full-cutoff comparisons verified agreement of two counting methods, not positivity assumptions.
3. This paper proof for the original D9 class with \(h_c=0\) eliminates 47 intervals (20 inputs) in the both-early row and 54 (40 inputs) in the only-\(u\)-can-be-late row. The retained interval counts in the former four classes (\(b,u\) both can be late, only \(b\), only \(u\), neither) are \(76,52,40,77\), total 245. This is the residual count in the given assembly, not a minimal required count. The full old ten-degree 346-interval claim is not upgraded by this argument. Allowing the first exterior point to omit \(a\) with \(h_c=0\) is a separate true-model extension: 49 intervals on 45 extra inputs disappear there, never part of the original 346.

For reproducibility of layer 2, set \(k=\max(h_b,h_u)\). The original five-antichain \(\{v,c,R,S,T\}\) makes \(\min(h_v,h_c,h_R,h_S,h_T)=0\) for nonempty words. The physical bounds are \(0\le h_b\le h_c\le3\), \(0\le h_u\le h_R\le4\), \(h_v\le3\), \(k\le h_S\le5\), \(k\le h_T\le6\), the last endpoint admitting the ten-degree extension. For each allowed five-tuple \((h_b,h_u,h_v,h_c,h_R)\), restore the true ordered exterior and the six named head labels \(a,b,u,v,c,R\) as in a lower-ideal recurrence; an exterior move requires all labels whose cutoff has been reached. Restore \(S,T\) on each such skeleton with actual shared lower release. If \(m,n\) are their actual insertion counts, \(p\) is the number of \(S\)-holes before \(R\), \(e=\min(m,n)\) and \(B=3[c\prec v]+6[R\prec c]-8\), its exact score is
\[
  B(mn+e)+6(np+\min(n,p))+9\bigl(\tbinom{e+1}{2}+(m-e)n\bigr). \tag{1}
\]
The difference on adding \(T\)'s \(j\)-th real hole is \(B(m+1)+6(p+[j\le p])+9(m-j+1)\) for \(j\le m\), and \(Bm+6p\) thereafter. It is nonincreasing (at the last breakpoint use \(B+9\ge1\)). Take minima at the true-hole counts for \(h_T=k,6\), except that \(h_T=0\) is forced if \(h_v,h_c,h_R,h_S\) are all positive. For a fixed interval of \(h_S\), sum the minima taken per skeleton across that interval. Starting at \(h_S=k\), take the longest positive interval, then restart after its end. This gives the prior 76/52/94/124 interval partition; actual \(h_S\) remains fixed within a true exterior word. In the new D9 assembly the whole \(h_c=0\) subdomain instead uses the proof below.

## 2. Common original price on the true \(h_c=0\) domain

Here \(b,c\) are early. The D9 budget and predecessor implications give \(h_u\le h_R\le4,\ h_S,h_T\le5,\ h_a\le h_v\le3\). The proof uses no strict minority assumption. If one also permits \(h_a>0\), the true first exterior label omits \(a\) and so cannot wait for \(v,R,S,T\); the five-antichain forces it to wait for \(c\). Thus this extension genuinely stays in \(h_c=0\).

### Late \(u\): an explicit debt bound

For the \(i\)-th true late hole of \(u\), the late roofs have a common release after \(u\). When \(v\) is early, the early order is one of the six interleavings of \(a<v\) and \(b<c\); exactly three hit \(c\prec v\), and no word hits \(R\prec c\). In each fixed roof recovery sum the six as \(6(-13/2+6[S\prec R]+9[T\prec S])\). When \(v\) is late the individual price is \(-5+6[S\prec R]+9[T\prec S]\).

Use \(r,s,t\) holes for \(R,S,T\) in this common suffix, and fix \(S\) at its \(j\)-th hole. For \(j\le t\), the sum of \(-d+6[S\prec R]+9[T\prec S]\) over \(R,T\) is
\[
 \begin{cases}
 (6-d)((r+1)(t+1)+\min(r,t)+1)+j(9(r+2)-6(t+2)),&j\le r,\\
 r(9(j+1)-d(t+2)),&r<j.
 \end{cases} \tag{2}
\]
The first case counts the true split at \(S\), including both orders when \(R,T\) share one remaining real slot. If \(j>t\) each term has the positive \(T\prec S\) payment. For early \(v\), \(t\le6-i\); multiplying (2) by six and taking \(r=j\) in the first case gives \(54j(j+2)-(39j+3)(t+2)\), a lower bound by monotonicity in \(r\). In the second case use \(r\le j-1\) only when the bracket is negative. The four debt caps, at \(t\le5,4,3,2\), are \(390,198,81,6\). For instance the first cap adds \(132,135,114,9\) for the four possible losing \(j\)'s.

For late \(v\), fix its real slot first; this splits at most one roof hole, so \(t\le7-i\). With \(d=5\), in the first case of (2) take \(r=j\), obtaining \(9j(j+2)+(1-5j)(t+2)\). Only \(j=1\) can lose there for \(t\le6\). In the second case only \(j=2,3\) can lose; if \(r=2\), the \(j=1\) contribution is at least 12 and pays the possible deficit at \(j=3\), at most 8. If \(r=1,t\le6\) the worst three deficits total \(5+13+4=22\); at \(t\le5\) they shrink to \(1+8=9\). At \(t=4,r=1\) the first-hole surplus 3 pays the second-hole deficit 3, and at \(t\le3\) there is no negative term. This gives per-slot debt \(22,9,0,0\).

There are at most four true late locations of \(v\) after the position of \(u\) is frozen (allow both orders when they share a hole); for each, \(a\) has at most three early holes and at most three late holes. Thus the total late-\(u\) loss is at most \(390+198+81+6+24(22+9)=1419\). If \(h_a=0\), at most three \(a\)-holes are allowed, so the cap is \(675\) when \(h_v=0\), and \(675+12(22+9)=1047\) otherwise. Each bound spends only the constituent negative groups in the same true exterior word.

### Early \(u\): one actual reserve per group

Let \(J\) be the set of roofs appearing before the first exterior point. The entries are \((\text{prefix count},\text{total of the already determined price})\); unresolved comparisons are left for the late recovery.
 
| \(J\) | \(v\) early | \(v\) late |
|---|---:|---:|
| \(\varnothing\) | \((20,-133)\) | \((6,-30)\) |
| \(R\) | \((45,-189)\) | \((10,-26)\) |
| \(S\) | \((40,-26)\) | \((9,9)\) |
| \(RS\) | \((144,-189)\) | \((26,8)\) |
| \(T\) | \((40,94)\) | \((9,36)\) |
| \(RT\) | \((144,711)\) | \((26,170)\) |
| \(ST\) | \((132,510)\) | \((24,132)\) |
| \(RST\) | \((630,2097)\) | \((96,474)\) |

These are fixed prefix moments, not a cutoff sign table. To reconstruct them, start with the 20 or 6 interleavings of \(a<u,\ b<c\), adding \(a<v\) in the early column. For one such base word of length \(n_0\), write \(\lambda_R=\operatorname{pos}(u),\lambda=\max(\lambda_R,\operatorname{pos}(b)),m=n_0-\lambda+1\). For one roof order \(\tau\) of length \(k\), the baseline count is \(\binom{m+k-1}{k}\); if the first roof is \(R\), add \((\lambda-\lambda_R)\binom{m+k-2}{k-1}\). If \(R\) is roof number \(j\) of \(\tau\), the \(R\prec c\) baseline count is the sum of \(\binom{q+j-1}{j-1}\binom{m-1-q+k-j}{k-j}\) over \(0\le q<m,\ q<\operatorname{pos}(c)-\lambda\). For \(R\) first add \((\min(\lambda,\operatorname{pos}(c))-\lambda_R)_+\binom{m+k-2}{k-1}\). The other ordered hits use the base order and \(\tau\); no \(\tau\) is summed twice.

Let \(G(r,s,t)\) sum the table after reinserting the truly late roofs, using (2) for all three late and the two-roof formula \(xy+\min(x,y)\) for two late. The bounds are \((r,s,t)\le(4,5,5)\) when \(v\) is early, and \((5,6,6)\) for a **fixed genuine late \(v\)-slot**. For positive \(r,s,t\), increasing \(s\) then increasing \(r\) at \(s=1\) each increases both column totals. To see the first, add the \(S\)-hole \(\sigma\ge2\). If \(\sigma>t\), the \(T\prec S\) hit is certain and the price is positive. Otherwise, put \(x=r+[\sigma\le r]\), \(t'=t+1\). For \(x\le\sigma-1\), substitution in (2) and the prefix totals gives the lower increments \(-423+405\sigma+(-657+180\sigma)x\) and \(-12+90\sigma+(-150+54\sigma)x\). Both are positive there. The two algebraic pieces agree at the extrapolated \(x=\sigma\), a location skipped by the actual split. At each next step the respective increments grow by at least \(201-13t'+180\sigma\) and \(60+6t'+54\sigma\). The only negative extrapolated lower value is \(-207\) at \(\sigma=2\) in the early column; the first actual step adds at least 483. For increasing \(r\) at \(s=1\), with \(\eta=[r<t]\), the added score is \(1011-39(t+\eta)\ge777\) and \(282+15(t+\eta)>0\), respectively. Therefore
\[
 G_{\rm early}(1,1,t)=4184-550t\ge1434,\qquad
 G_{\rm late}(1,1,t)=1089-33t\ge891.
\]

If \(h_u=0\), a zero roof cutoff just keeps the corresponding early rows of the table. For \(t=0\) all contributing rows are positive; with \(s=0\) the early column is \(2097+510r-189t-26(rt+\min(r,t))\ge1152\) and the late column is nonnegative. With \(r=0\), the early column is \(2097+711s-189t-189(st+\min(s,t))+405\sum_{j=1}^s\min(j,t)\), concave in \(t\) and at least 1134 at \(t=0,5\); the late column is likewise concave, nonnegative at \(t=0,6\). Thus these cases already pay at least 1134.

For \(h_u>0\), all three cutoffs are positive, and the early-\(u\), early-\(v\) reserve 1434 always applies. If \(h_v>0\), there is a true early-\(u\) recovery with \(v\) late; its separate reserve is at least 891. For original \(h_a=0\) this proves the uniform bound
\[
 Q_E\ge \min(1134,\ 1434-675,\ 1434+891-1047)=759 .
\]
When \(h_a>0\) a late \(v\)-slot exists since \(h_a\le h_v\); the same disjoint reserves and the larger late-\(u\) cap give \(Q_E\ge906\). In particular no prefix is re-used to pay losses of a different exterior word or a different \(u\)-group.

## 3. True-model calibration and the degree boundary

Appending the absolute full predecessor masks \((18,311,887,1919,3967)\) to the head gives a genuine width-five D9 example in the extra \(h_a>0\) domain. It has \((N,N(b\prec a),Q)=(6507,2727,5295)\). Its original \(a\)-late, \(a\)-early with both leaves late, and at-least-one-leaf-early totals are \(-45,-135,5475\): after deleting \(a\), the 141 shared rest words have one late and three early \(a\)-slots. Thus counting only late \(a\) would miss three copies of the deficit.

In the extra \(h_a>0\) class, relaxing only \(T\) to degree eleven leaves a distinct structured-finite endpoint: at \(h_T=7\) the 45 inputs give 40/12/3 positive intervals by \(h_a=1/2/3\), with minima 80/1116/12728 by (1). The intermediate \(h_T=6\) is a midpoint since the last two roofs' added \(T\)-slots are both after \(S\)'s last hole and every other non-roof cutoff. Do not remove these 55 intervals. The true width-five chain tail \((18,319,895,1919,3967,8063,16255)\) gives \((N,N(b\prec a),Q)=(5762,2331,629)\) with \(T\) of degree eleven; appending 32639 alone changes it to \((6280,2544,-632)\) with \(T\) of degree twelve. Both models fail the strict minority condition \(3N(b\prec a)<N\), so the second is a score boundary of this enlarged mathematical class, not an original strict-minority or balance counterexample.

In §§1–3, paper credit is restricted to the true first-\(c\) D9 subdomain and to the named separate extension of that subdomain. The original grade, r2's separate historical paper route, and the wider ten-degree claim are not changed.

## 4. Second paper removal: \(h_a=h_u=0,\ h_c>0\)

In this disjoint original r5 D9 subdomain each complete true outer word has \(Q_E\ge247\). It replaces another **129** of the original replacement's intervals: 60 six-label inputs/77 intervals with \(h_b=0\), and 48 inputs/52 intervals with \(h_b>0\). Together with the preceding 101 on \(h_c=0\), this retires **230/346**, leaving **116** on the original D9 route. The historical V315 finite support audit and the ten-degree version of the 346 count remain untouched.

For fixed genuine \(S,T\) slots use
\[
 M(s,t)=st+\min(s,t),\quad C(s,t)=\sum_{j=1}^{s}\min(j,t),\quad
 F_{B,p}=B M(s,t)+6(pt+\min(p,t))+9C(s,t).
\]
Here \(p\) counts the \(S\)-slots before \(R\); the repeated-hole term is an actual extra order, not a uniform multiplier.

### Early \(b\): after the split, no additional loss

The subfamily with \(c\) early is exactly what one obtains by requiring \(c\) before this same first exterior point, so §2's \(b,c,u\) early proof reserves at least **1134**. This is an identity of original-word subfamilies, not borrowing from a different exterior word. Now freeze one actual late \(c\)-hole. Classify genuine early head prefixes by bits \(1,2,4,8\) for \(v,R,S,T\), respectively. The 15 nonzero patterns have fixed \((\text{prefix count},\text{already decided score})\), in mask order:
\[
 (8,-64),(4,-8),(15,-30),(3,-6),(11,-22),(7,4),(33,18),(3,3),
 (11,11),(7,49),(33,231),(6,15),(28,70),(20,104),(114,591).
\]
These are the true fixed bare moments: interleave the bare early orders of \(a,u\) (with \(v\) when marked early) and \(b\), then insert the marked early roofs after their specified true releases. No rank-cutoff class is enumerated to establish positivity.

Only masks 1–5 can owe. For masks 2 and 3, \(R\) is early and \(F_{-2,0}\) is increasing in \(s\), bounded below by \(7-2t\). With late \(v\), \(t\le7\) and at most four true \(v\)-slots give at most \(4\cdot4\cdot7=112\) loss in mask 2; early \(v\), \(t\le6\) give \(15\cdot5=75\) in mask 3. In mask 1 the roofs have \(r\le5,\ s,t\le6\) slots. Take just \(R\)'s first true slot for its \(R\prec c\) hit. At \(S\)-hole \(j=1\) this gives at least 15, at \(j=2,3,4\) possible losses are at most \(24,25,9\), and later holes are nonnegative. For \(j\le t\) the two expressions with \(t=6\), per bare prefix, are \(32-16r+(9r-30)j\) if \(j\le r\) and \(48+r(9j-55)\) if \(j>r\); \(j>t\) already hits \(T\prec S\). Thus the whole mask owes at most \(8(24+25+9-15)=344\). In mask 5, \(R,T\) late have bound \(-2M(r,t)+6M(1,t)\ge-28\), hence at most 308. In mask 4, fix \(v,T\) in their genuine slots and restore \(R\) with price \(-2+3[c\prec v]+6[R\prec c]\). Positive runs cover all but possibly \(c\) in its first late hole, \(v\) before it and \(T\) after it; the remaining debt is at most 2. Keeping the true \(T\)-slot and restoring \(v\) immediately after \(c\) in that same hole gives at least 7, and has only the single unpaid predecessor slot for \(v\). This in-mask payment is used once.

Now select one actually required early label in priority \(T,R,S,v\); this prevents counting the same outer word in two gates. For \(T\) none of masks 1–5 occurs; for \(R\) the always-available mask 15 supply 591 pays 2,3; for \(S\) it pays mask 5 after the in-mask-4 payment. On \(v\), mask 9 adds at least 220 (its 11 bare prefixes each allow at least two \(R,S\) recoveries with two \(R\prec c\) hits and at least one \(S\prec R\) hit). Thus \(591+220\) pays \(344+75+308\). All the late-\(c\) words in the early-\(b\) family therefore add nonnegative score.

### Late \(b\): real late-slot grouping, including the sharp bare-37 case

Since \(c,S,T\) wait for \(b\), the first exterior point must require \(R\) or \(v\). If \(R\) is early, \(p=0,\ B=-2+3[c\prec v]\). When \(b\) is late in its \(i\)-th outer hole, sum over all possible \(c\)-holes. With \(v\) early, for \(i=2,3\) the true split when \(c\) shares \(b\)'s hole provides a second \(S\)-slot if needed: at \(i=2\) this supplies at least 3 against the only later possible debt 3, and at \(i=3\) there is no later \(c\)-hole. For \(i=1\) with one base \(S\)-slot the losses per each of the three early \(v\)-prefixes are at most \(1,5,5\), or a total of \(-33\); with at least two base slots the first layer already pays. A late \(v\) before \(b\) duplicates the corresponding \(c\)-hole account. At its second or later late hole after \(b\), the \(c\prec v\) groups are positive and the two same-hole \(c,v\) orders total \(-M+18C\ge10s\), paying the only possibly later debt, at most 7. All those groups clear.

If \(v\) is allowed late in this first-\(R\), late-\(b\) case, the first support is literally 37. Pair the early \(v\) account at \(i=1\) with the now genuine first late \(v\)-hole. With \(s=h_S=1,\ t=h_T\le5\), \(c\) in its first hole gives
\[
 4F_{-2,0}(2,t+1)+F_{-2,0}(3,t+2)+F_{1,0}(3,t+2)=175-19t\ge80.
\]
The at most two later \(c\)-holes give at least \(35-12t\ge-25\) each, hence the lower bound **30**. If \(s\ge2\) the four first-hole contributions alone are at least \(4\cdot12\), the two same-hole orders add at least 40, and each later \(c\)-hole has at most \(4\cdot1\) deficit, covered by its split-\(v\) recovery of at least 6.

If \(v\) is early but \(R\) is not fixed early, place \(b,R\) at actual late exterior holes \(i,\ell\); the early order \(a,u,v\) has two possibilities. On \(R\prec b\), at most \(3,4,3\) true \(R,c\) combinations in the three \(i\)-layers can lose, by at most \(5,3,1\) respectively, total at most 60 after both orders. If \(b\prec R\prec c\), the \(6(pt+\min(p,t))\) term with \(p\ge1\) pays the pre-existing debt of at most 7. On \(c\prec R\), put \(L=8-i,\ d=\ell-i+2\); actual slots satisfy \(s,t\le L,\ p\ge\min(s,d)\). If \(s\le d\), the \(S\prec R\) hit gives \(F_{-2,0}\) as a lower price, itself bounded by \(7-2L\). If \(s>d\), set \(p=d\); the resulting real-slot sum is discrete concave in \(t\). The \(t=1\) score is positive; at \(t=L\) it decreases with \(s\) and is bounded below by \((L+1)(6d-7L/2)\). For the genuine \(c\)-hole multiplicities, the three \(i\)-layers are respectively \((1,2,3,3),(1,2,2),(1,1)\) at \(\ell=i,\ldots,4\). The endpoint debts per placement are bounded by \((100,52,7,7),(63,21,5),(33,3)\), giving \(246,115,36\) before the two early orders. These bounds use the short explicit slot formula, not the old interval checks.

Altogether the late-\(b\) debt is at most \(33+60+2(246+115+36)=887\), including the possible \(R\)-early part. The unchanged early-\(b\) reserve gives \(Q_E\ge1134-887=247\) on the same true exterior word.

**True sharp calibration.** The absolute tail \((37,367,879,1919,3967)\) gives \((N,N(b\prec a),Q)=(4554,1290,6372)\), and changing just its first support to 45 gives \((3336,938,3957)\). Both are true width five, D9 and satisfy the strict minority. Their late-\(b\) scores are \(30,-33\); the new first-edge restriction removes 108 late-\(b\) words of total score 63, with \(c\)-hole scores \(83,-10,-10\). These are partial-group signs; neither whole exterior word is negative.

**Acceptance / dependency.** W5 r5, frozen cid85 alias ord276 as in §1; true \(h_a=h_u=0,h_c>0\) subdomain, paper and independently audited. Original active mixed F remains F, while the later full D9 replacement loses another 129 interval checks, not calls from the historical four-support proof. The other original entrance r2 is not inferred or recounted. Native grade net: zero.
