# V315 cid85/r5: the true first-c paper replacement for two roofs

**Status.** D9 width at most five. Independent audit verified the \(h_c=0\) paper proof on the exact r5 score. For the canonical r5 route this removes **101 of the 346 intervals of the later structured replacement**, not 101 checks from the historical V315 four-support kernel. §4 covers a disjoint **129** further intervals on the original D9 route. §§5–7 replace another **12 + 27 + 77 D9 projections**: **346/346** of the later intervals have paper replacements on D9. §8 gives a separate degree-ten endpoint proof at \(t=6\), not a D9 addition. The width-five normalized cid85/r2+r5 moved from historical mixed F to **P** in the [exact two-alias W5 acceptance](https://github.com/YinzhuCheng/one-third-two-thirds/blob/9e357f627e89c0c6853571170ecde242579b0243/research/d9/D9_W5_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L2189-L2204). This is one key; only r5 is newly paper-proved. The D9 paper argument also treats the frozen r2 score by carrying all true relations through a physical relabelling; the ten-degree section is only a statement about r5. See the [frozen mixed-grade receipt](https://github.com/YinzhuCheng/one-third-two-thirds/blob/c40331ac77c4fbc85c4a721eb71e41ee4e3c8b02/research/d9/D9_W5_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L173-L175) and the [historical V315 audit](https://github.com/YinzhuCheng/one-third-two-thirds/blob/b778e692b9606d2ce5201e7021edbd20b77504d1/research/d9/D9_TWO_CHAIN_ARCHIVE_STRUCTURED_GRADE_RECONCILIATION.md#L7-L18).

## 1. Original law, and the three distinct counts

Take the true eight-point ideal with labels \((a,b,u,v,c,R,S,T)\) and full strict predecessor masks \((0,0,1,1,2,5,7,7)\), bit zero first. In the frozen two-chain mode-0 route (cid85, one-based r5; one-based source ordinal 276, zero-based flat 275), the complement of the weak principal upset of \(a\) is the true private chain \(b<c\), so every exterior point truly waits for \(a\). Freeze one **complete legal exterior word**, and let \(h_i\) be the actual last hole of \(i\) indexed by the number of exterior labels already inserted, not by its rank in a word restored with other head labels. The unchanged individual price is
\[
 Q=3[c\prec v]+6[R\prec c]+6[S\prec R]+9[T\prec S]-8.
\]
**Source score audit.** In the frozen 085 production file \(\texttt{two\_chain/length\_two\_certificates.json}\) (SHA-256 \(\texttt{7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83}\)), \(\texttt{records[84].rows[4]}\) has literal \(\texttt{01234567}\), colex \(\texttt{[[6,1],[9,2],[12,2],[16,3]]}\), and exactly the four terms above. The other alias \(\texttt{records[84].rows[1]}\) (r2, one-based ordinal 273) has reference \(\texttt{01234576}\) and colex \(\texttt{[[6,1],[9,2],[15,2],[16,3]]}\). The frozen \(\texttt{two\_chain/verify.py}\) (member SHA-256 \(\texttt{4be2a25e9a0ec7bb5c6db4e6853f5f16cdf8c7694b9486a42454a731ac389399}\)), lines 60–61, lists only truly incomparable pairs with outer physical index \(i=0,\ldots,n-1\) and inner physical index \(j<i\). Lines 80–83 then orient the selected pair opposite to the actual reference. In particular zero-based indices \(6,9,12,15,16\) are the physical unordered pairs \(\{v,c\},\{c,R\},\{R,S\},\{R,T\},\{S,T\}\). Thus r2 prices \(c\prec v,\ R\prec c,\ T\prec R,\ S\prec T\) with weights \(1:2:2:3\) on the same centered indicators. The two price functions are conjugate by swapping the physical \(S,T\) and carrying all their true exterior relations along. This identity of scores is not a claim that the full original canonical entrance is preserved by the relabelling. The mathematical transfer uses the **larger true-poset domain** of §§1–7, not preservation of a canonical entrance. For an original r2 model let new \(S\) be old \(T\), new \(T\) be old \(S\), and carry every exterior relation with its actual label. The complete eight-head ideal and the true private chain \(P\setminus\uparrow a=\{b<c\}\) are preserved, as are width, D9, both roofs' true release and their degree cutoffs, and the true five-antichain at the first exterior point. The same genuine exterior word is used, so every r2 original comparison is precisely the corresponding r5 comparison under the relabelling, and the paper argument never assumes a new lexicographic or strict \(b\)-minority hypothesis. In particular §7's true restriction \(R<e_3\) works on the same subset of genuine restorations without needing a canonical tag after that restriction. Both frozen aliases are therefore paper-proved on D9; this independently checked mathematical transfer does not count the historical r2 paper route again, move a width-ledger entry, or apply §8's ten-degree theorem to r2. Live width-five source-grade reconciliation is separate.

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

In §§1–3, paper credit is restricted to the true first-\(c\) D9 subdomain and to the named separate extension of that subdomain. The local §§1–3 proof did not itself change the grade, r2's separate historical paper route, or the wider ten-degree claim.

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

**Acceptance / dependency.** W5 r5, frozen cid85 alias ord276 as in §1; true \(h_a=h_u=0,h_c>0\) subdomain, paper and independently audited. At this local step the original mixed grade was still F; the later D9 route loses another 129 interval checks, not calls from the historical four-support proof. This step did not reprove r2 or change the native grade.

## 5. Two disjoint original prefix ledgers: \(h_a=0,\ h_c,h_u>0\)

Keep the exact r5 entrance, physical labels and original price in §1. There is no new canonical key here. The true first exterior point, together with the width-five cap, forces \(h_v=0\): it must wait for one of the true antichain \(\{v,c,R,S,T\}\). It cannot wait for \(u,c\); since \(R,S,T\) each wait for \(u\), it cannot wait for them either, and must wait for \(v\). Put \((B,U,C,r,s,t)=(h_b,h_u,h_c,h_R,h_S,h_T)\). Then \(B\le C\le3,\ 1\le U\le\min(r,s,t),\ r\le4,\ s,t\le5\) on D9. Split every actual completed word by \(b\prec a\) or \(a\prec b\) **once**, and take the two score sums \(Q_{ba},Q_{ab}\) without normalization. The respective sharp lower bounds on each complete fixed true exterior word are **1052** and **2322**.

For each fixed restoration of \(a,b,u,v,c,R\), let \(x,y\) be the actual labeled slots for \(S,T\) on that same word, and \(p\) the number of \(S\)-slots strictly before \(R\). The windows start when all of \(a,b,u\) are restored. If \(m=\min(x,y)\) and \(\beta=3[c\prec v]+6[R\prec c]-8\), the exact residual score is
\[
F(x,y,p)=\beta(xy+m)+6\{py+\min(p,y)\}
              +9\left(xm-\binom m2\right).
\]
The shared-hole \(m\) is one extra physical order, not a uniform factor. At fixed \(x,p\), the \(y\le x\) interval is concave (a concave quadratic plus \(6\min(p,y)\)), the \(y\ge x\) interval is affine, and the change at \(y=x\) decreases the difference by \(\beta+9+6[p=x]>0\).

### Paper subdomain \(r=1\): nine disjoint front groups

Here \(U=1\). For \(C=1\) all six labels lie in exterior holes 0 and 1. Enlarging \(t\) by one adds one actual \(T\)-slot to each fixed six-label word, so the concave score sum is bounded by its minimum at \(t=1,5\). For \(d=s-1\), the counted prefix moments of the six labels give the following two scores, with \(a\prec b\) first in each table entry:

| \(B\) | \(t=1\) | \(t=5\) |
|---:|---|---|
| 0 | \(4419+1354d,\ 2052+590d\) | \(2323+304d+675\binom d2,\ 1052+14d+324\binom d2\) |
| 1 | \(4746+1536d,\ 2052+590d\) | \(2322+321d+810\binom d2,\ 1052+14d+324\binom d2\) |

These moments use only the true bare orders of the six labels in 0 and 1. They may also be recovered from the \(S\)-slot differences of \(F\): at \(t=1\) the difference is \(y(\beta+9)\); at \(t=5\) the first difference is \(\beta(y+1)+9(x+1)\) and the second difference is 9 for each fixed word. When \(C=2,3\), first keep that same \(c\)-early block, restricted to actual holes at most 1. For \(B>1\), any actual \(b\)-hole above 1 must have \(c\) there or later, so the base block uses \(B\wedge1\).

In the newly allowed \(c\)-layers (actual hole 2 or 3) \(R\prec c\) and \(\beta=-2\). For \(b,u,R\) all early, let \(z=1,2,3\) be the number of zero holes after the joint release. The \((\text{bare count},\sum p)\)'s are \((3,0),(5,4),(4,6)\) on the \(ab\) side and \((0,0),(1,1),(2,3)\) on the \(ba\) side. At \(z=1\) the two-roof score absent the \(S\prec R\) payment is at least \(-5\); for \(z\ge2\) it is nonnegative. The \(S\prec R\) term then gives reserves at least \(261,114\) respectively. The remaining early-\(b\) actual words with \(R\) in hole 1 are nonnegative: early \(u\) gives \(x\ge z+2,y\le z+7\); late \(u\) gives a true pre-\(R\) \(S\)-slot when needed to pay \(-5\). Late \(b\prec R\) likewise has that slot. With \(R\prec b\) each of at most three \(b\)-holes has at most six bare words of debt at most 5 in the \(ab\) sum (none in \(ba\)); the very same \(ab\) reserve covers \(90\). Thus these extra \(c\)-layers are separately nonnegative on both sides. This is a proof on original restorations, with no numeric window scan for \(r=1\).

One local calculation must use **the sum of the first three actual \(S\)-slots, not a blanket third-slot bound**. With late \(u\) and \(v\prec c\prec R\), delete both roofs from the same word; for the \(\ell\)th pre-\(R\) \(S\)-slot the contribution is exactly \(7\min(y,\ell)-2(y-\ell+1)_+\), \(y\le7\). The first three terms at \(y=1,2\) are \((5,7,7)\), \((3,12,14)\); for \(3\le y\le7\) use \((-7,2,11)\). Three slots clear the account, and with only one or two the debt is bounded by 7 or 5, respectively. In the separate \(ba\) account with one real pre-\(S\) \(T\)-slot, delete \(c,T\) after fixing the other labels: the three early \(c\)-positions give 27 for that pre-\(S\) placement and cancel on each post-\(S\) one. There are at most six post-\(S\) \(T\)-slots before restoring \(c\), at most five bad \(c\)-positions, at most three of which split a post-\(S\) slot. Up to four bad positions can owe at most \(4\cdot5+3\cdot2=26\); five require the additional true \(c\)-position between \(u\) and \(S\), giving a new pre-\(S\) placement of value 7 and net debt at most 24. These local corrections do not claim any further retirement.

### Structured-finite subdomain \(r\ge2\): the 15-kernel route

For each \(r=2,3,4\), \(s=1,\ldots,5\), generate the true six-label restorations in exterior order, allowing actual \(b,c\)-holes at most 3, \(u\) at most \(\min(r,s)\), \(a,v\) in hole 0, \(R\) at most \(r\). For every one of those words, compute its two physical \(y\) values using cutoffs \(t=\max(1,b_{\rm hole},u_{\rm hole})\) and \(t=5\). Take the smaller \(F\) before summing into its bucket (actual \(b,c,u\)-holes and original \(ab/ba\) side). Concavity gives a valid lower bound even if different buckets choose different endpoints. Recover any actual \(U\) using the initial segment of actual \(u\)-holes through \(U\), not by taking equal weights on different original full words. For each of the 35 possible \((r,s,U)\) triple choices, apply these tests:
- Seven late-\(c\) strips, both original sides. In \((b,c)=(0,2),(0,3),(1,2),(1,3),(2,2),(2,\{2,3\}),(3,3)\) order, the simultaneous lower-bound pairs \((ab,ba)\) are \((1475,589),(1661,655),(86,0),(170,0),(0,0),(0,0),(0,0)\). In the \(b=2\) case use one of the two groups depending on \(C\); never the union as well as the singleton.
- The early-\(c\) core \(c\le1,\ b\le\min(B,1)\) for \(B=0,1\), both sides. The \(ab\) minima by \(r=2,3,4\) are \(2389/2349,\ 2719/2668,\ 3049/2973\), and the \(ba\) minima are \(1274,\ 1604,\ 1934\) for either \(B\). This yields **490 strip + 140 core integer inequalities**, all independently replayed. This alternate finite route covers the other 81 initial six-label groups. §6 provides a paper proof of the \(r=2\) part without relying on these finite inequalities. It is a different finite dependency from the interval list in §4.

**True joint sharpness.** For the actual ordered exterior tail with absolute full predecessor masks \((9,383,895,1919,3967)\), \(b\prec a\) has 1280 full words and original total score 1052; \(a\prec b\) has 3024 full words and original total score 2322. Both equalities are attained on the same true model and the same exterior word; these are not unweighted means. The independent audit used a separate direct original-word recursion and checked the full sign core as well.

**Exact accounting.** The \(r=1\) paper region covers the D9 projections of 12 of the 116 outstanding intervals of the later 346-interval replacement. In the order \((B,C)=(0,1),(1,1),(0,2),(1,2),(2,2),(0,3),(1,3),(2,3),(3,3)\) the original \(s\)-intervals are \(1\!:\!2/3\!:\!5,\ 1\!:\!2/3\!:\!5,\ 1\!:\!5,\ 1\!:\!4/5,\ 2\!:\!5,\ 1\!:\!5,\ 1\!:\!5,\ 2\!:\!5,\ 3\!:\!5\). They are identified with the same fixed six-label groups, but the old endpoints included \(t=6\). **On D9 (\(t\le5\))** the later route now has \(230+12=\mathbf{242/346}\) old projections replaced by paper arguments, leaving **104**; the 12 original ten-degree intervals as a whole are **not** withdrawn. The new \(490+140\) grouped inequalities are a separate structured-finite arithmetic route, not part of either count. This local step changed neither the historical V315 support checks nor the then-current mixed F and prior r2 paper statuses.

## 6. The next paper subdomain: \(h_R=2,\ h_c,h_u>0\)

Use the authentic r5/ord276 entrance and the fixed \(1:2:2:3\) original comparisons in §1. On D9, \(h_a=0\). The first actual exterior point misses \(u,c\), hence also \(R,S,T\), and the genuine antichain \(\{v,c,R,S,T\}\) forces it to wait for \(v\); so \(h_v=0\). Put \(B=h_b,\ C=h_c,\ U=h_u,\ s=h_S,\ t=h_T\). In this branch
\[
 1\le U\le2,\qquad B\le C\le3,\qquad
 \max(B,U)\le s,t\le5 .
\]
For **each same complete true exterior word**, the disjoint original sums are \(Q_{a\prec b}\ge2697,\ Q_{b\prec a}\ge1462\). Neither proof uses the strict \(b\)-minority.

### One polynomial for both real late roofs

Freeze a true six-label skeleton after deleting \(S,T\). As in §5, let \(x,y\) be the actual \(S,T\)-slot counts, \(p\) the number of \(S\)-slots preceding \(R\), and \(\beta=3[c\prec v]+6[R\prec c]-8\). Use the exact function \(F\) of §5, including the actual same-hole split. For actual \(b\)-hole at most 2, first take \(s=t=2\) and write \(z=x_2=y_2\), \(p_2\le z\). For \(k\ge2\) define \(d(k)=k-2\) when \(c\) is in actual hole at most 2; when \(c\) is in actual hole 3, use \(d(2)=0,\ d(k)=k-1\) for \(k\ge3\), as \(c\) itself splits that hole. Roof extensions beyond hole 2 do not change \(p_2\), since \(R\) is already out. For \(i=d(s),j=d(t),w=\min(i,j)\), the exact group score for \(s,t\ge2\) is
\[
 A+iL+jM+(ij+w)H+9n\left(iw-\binom w2\right),
\]
where \(A=\sum F(z,z,p_2),\,L=\sum(\beta+9)z,\,M=\sum(\beta z+6p_2),\,H=\sum\beta,\ n=\#\{\text{six-label skeletons}\}\), sums on the same \(ab\) or \(ba\) group. In fact \(x=z+i,y=z+j\); the terms \(w\) and the triangular term come from actual same-hole multiplicities, not artificial slot weights.

The permitted \(i,j\)'s are contained in the integer box from 0 to \(J\), with \(J=3\) in the \(c\le2\) case and \(J=4\) if the actual \(c\)-hole is 3. For fixed \(i\) the polynomial is concave in \(j\) (its crossing difference drops by \(H+9n>0\)); take \(j=0,J\). At 0 the \(i\)-slope is \(L\ge0\). At \(J\) the function of \(i\) is convex, with first difference \(D=L+(J+1)H+9n\ge0\) by the fixed moments below. Thus the entire box is bounded below by \(A+J\min(0,M)\); no assumption that every corner corresponds to an actual exterior word is made. If \(s=1\) is legal, use its real \(x_1,p_1\): the tail slope in \(j\) is \(\sum(\beta x_1+6p_1)\). If \(t=1\) is legal and \(s\ge2\), the slope in \(i\) is \(\sum(\beta+9)y_1\ge0\). These two short intervals are affine, not enumerated old sign intervals.

### Fixed six-label moments

The \(u\)-holes used are always the actual initial segment through \(U=1\) or 2. Compute the following fixed moments and lower bounds; a short-window column is used only when its short cutoff is legal. For the rows with \(c\le1\), the core uses actual \(b=0\) if \(B=0\), respectively \(b\le1\) if \(B\ge1\). For \(ba\) the actual \(b\)-hole is 0. The later layers in the table add nonnegative score at their own true placements.

| Actual \(b,c\)-holes | Side | \(H\) at most | \(D\) at least | \(s=t=1\) | \(s=1,t\ge2\) | \(s\ge2,t=1\) | \(s,t\ge2\) |
|---|---|---:|---:|---:|---:|---:|---:|
| \(b=0,c\le1\) | \(ab\) | −530 | 565 | 5269 | 2723 | 7235 | 2865 |
| \(b\le1,c\le1\) | \(ab\) | −630 | 600 | 5661 | 2697 | 7881 | 2730 |
| \(c\le1\) | \(ba\) | −279 | 185 | 2582 | 1462 | 3556 | 1557 |
| \(0,2\) | \(ab\) | −120 | 833 | 1901 | 2065 | 3427 | 4023 |
| \(0,2\) | \(ba\) | −42 | 265 | 715 | 791 | 1247 | 1500 |
| \(0,3\) | \(ab\) | −56 | 763 | 1771 | 1933 | 2518 | 3044 |
| \(0,3\) | \(ba\) | −18 | 257 | 665 | 733 | 925 | 1122 |
| \(1,2\) | \(ab\) | −60 | 269 | 250 | 266 | 614 | 759 |
| \(1,3\) | \(ab\) | −28 | 238 | 230 | 258 | 408 | 618 |
| \(2,2\) | \(ab\) | −48 | 139 | — | — | — | 99 |
| \(2,3\) | \(ab\) | −24 | 93 | — | — | — | 96 |

For reproduction, first place \(b,u,c,R\) in their actual holes through their indicated cutoffs, respecting \(b<c,u<R\) inside each hole. Then insert \(a,v\) into the two ordered zero-hole positions, allowing \(a,v\) in that same relative order when they share one gap before being restored; \(a\) must precede any zero-hole \(u\). For the resulting skeleton \(\pi\), with \(\ell=\max(\pi(b),\pi(u))\), calculate
\[
 x_k=(\pi(e_{k+1})-\ell)_+,\quad
 p_k=(\min(\pi(R),\pi(e_{k+1}))-\ell)_+\quad(k=1,2),
\]
using the slot after the word in place of a missing \(e_{k+1}\). Read \(cv,Rc\) from \(\pi\) and compute the bare moments. For example \(b=c=2\), as \(u\) occupies holes \(0,1,2\), the contributions \((n,H,L,M,A)\) are \((11,-34,146,-52,225),(4,-14,52,-20,90),(6,-30,64,-38,132)\). The actual initial segments give \(D=141,139\) and \(A+3M=99,117\), as required. The independently checked 11 fixed head rows are not the old two-cutoff interval sign kernel.

The only additional possibility is \(b=c=3\): here \(R\prec b\prec c\), the two roofs start after \(b\), each has between two and four actual slots, and \(\beta=-2,p=0\). If \(x\le y\) the exact \(F\) is \(x(\tfrac92(x+1)-2(y+1))>0\); if \(x\ge y\) it is \(y(7x-\tfrac92y+\tfrac52)>0\). This separately nonnegative layer and the late-\(c\) rows leave the two core lower bounds intact.

**Two true controls.** On the actual tail \((9,351,895,1919,3967)\), true width five D9, the \(ab\) side has 3693 original words of score 2697 and the \(ba\) side 1600 words of score 1462. Both attain the claimed lower bound on the very same exterior word. A different true tail \((11,287,895,1919,3967)\) has \((N,N(b\prec a),Q)=(6609,2172,4611)\). Its fixed projection \((a,v,b,E)\) has 1548 true words of score \(-6\), and replacing the weight 3 of the centered \(TS\) term by \(7/2\) gives \(-24\) on that same group. Add only \(S<e_2\), changing 287 to 351. The removed true words are 74 of total \(-181\) on \(c\prec u\) and 350 of total 41 on \(u\prec c\). The group is now 1124 words of score 134 (score 7 under the test weight \(7/2\)); the full new exterior score is 4185 on 4932 words with \(N(b\prec a)=1600\). Both tails satisfy true width five D9 and strict minority. This is a countercontrol to fixed-projection payment or reweighting, not to positivity of the fixed score on the whole true exterior word.

**Exact retirement scope.** The 18 six-label cutoff groups with \(R=2\) give the following 27 original \(s\)-intervals when the frozen longest-positive rule is used. The table locates the covered original inputs; it is not a dependency for proving their sign.

| \((B,C)\) | \(U=1\) | \(U=2\) |
|---|---|---|
| \((0,1)\) | \(1{:}2,\,3{:}5\) | \(2{:}3,\,4{:}5\) |
| \((1,1)\) | \(1{:}2,\,3{:}4,\,5{:}5\) | \(2{:}2,\,3{:}4,\,5{:}5\) |
| \((0,2)\) | \(1{:}3,\,4{:}5\) | \(2{:}5\) |
| \((1,2)\) | \(1{:}2,\,3{:}5\) | \(2{:}5\) |
| \((2,2)\) | \(2{:}5\) | \(2{:}5\) |
| \((0,3)\) | \(1{:}5\) | \(2{:}5\) |
| \((1,3)\) | \(1{:}4,\,5{:}5\) | \(2{:}5\) |
| \((2,3)\) | \(2{:}5\) | \(2{:}5\) |
| \((3,3)\) | \(3{:}5\) | \(3{:}5\) |

These are **D9 projections** at \(t\le5\), disjoint from the paper slices before this section. The \(t=6\) degree-ten part of each old interval is not removed. Thus the local D9 paper count advances \(242\to269\) of the later 346 intervals, with **77** remaining. The older V315 source-dependency count stays separate, §5's alternate finite route is a different unit, and this local step did not change the then-current mixed grade or the prior r2 paper status.

## 7. The two genuinely late \(R\)-holes finish all D9 projections

This completes the remaining \(h_a=0,\ h_c,h_u>0,\ h_R\in\{3,4\}\) paper subdomain of the exact r5 \(1:2:2:3\) score, with width at most five and the original D9 budgets. Again \(h_v=0\) by the true antichain \(\{v,c,R,S,T\}\); there is no \(b\)-minority premise. Fix one actual exterior word. Its subfamily in which \(R\) occupies holes 0, 1 or 2 is **exactly** the set of restorations of that same word after adding the single true relation \(R<e_3\), with \(e_3\) its third exterior label. This cuts \(h_R\) to 2 and cuts \(h_u\) to \(\min(h_u,2)>0\), since \(u<R\); the other antecedent relations remain genuine. The subfamily's original count and original score are identical, not equal in distribution by an assumption about the new order. The added edge cannot increase degree or width. The mathematical proof in §6 applies to this very subfamily on each \(ab\) or \(ba\) side; no claim is made about a new canonical catalogue tag under the added edge.

It remains to pay **each** actual \(R\)-hole \(k=3\) or 4 on **each** original side, without borrowing from another hole or another exterior word. For a real six-label skeleton \(a,b,u,v,c,R\), use the exact \(F(x,y,p)\) and \(\beta=3[c\prec v]+6[R\prec c]-8\) of §5. The \(b,c,u\) indices below refer to their actual holes, not their last allowed cutoffs.

- **\(s<k\): all \(S\)-slots precede \(R\).** Put \(d=\max(1,b_{\rm hole},u_{\rm hole})\), so \(p=x\) and \(\gamma=\beta+6\ge-2\). Increasing \(x\) before \(x=y\) increases the score by \(\gamma(y+1)+9(x+1)\ge7x-5>0\). Indeed \(y-x\le(5-s)+2\le6\) since beyond \(s\) only \(c,R\) can add head splits. There really are true examples with six, so do not use a five-hole bound. For \(x\ge y\) the increase is \((\gamma+9)y>0\). Therefore use the smaller \(x=x_d\), where \(y\ge x_d\); the exact score at that \(x\) is \(x_d\{\gamma(y+1)+9(x_d+1)/2\}\). Bound \(y\) by its true minimum \(x_d\) if \(\gamma\ge0\), and by \(x_5\) if \(\gamma<0\). When \(d\ge k\) this case has no actual completions.
- **\(t<k\le s\): all \(T\)-slots precede \(R\).** Here \(p\ge y,\ x\ge y\), and the exact formula gives \(F\ge y(x+6p-9y/2+5/2)>0\) using only \(\beta\ge-8\). This pays every such individual skeleton.
- **\(s,t\ge k\): one common polynomial.** All six restored labels are in holes at most \(k\). Let \(z=x_k,\ i=s-k,\ j=t-k,\ w=\min(i,j)\), so \(x=z+i,\ y=z+j\) and \(p=p_k\). After \(k\) no head point can split a later hole. In one fixed actual \((b,c,u)\) group on one side, set \(A=\sum F(z,z,p), L=\sum(\beta+9)z, M=\sum(\beta z+6p), H=\sum\beta\), and \(n=\#\{\text{skeletons}\}\). The exact sum is \(A+iL+jM+(ij+w)H+9n(iw-\binom w2)\). For fixed \(i\) the difference in \(j\) decreases across \(j=i\) by \(H+9n\ge n\). Thus take \(j=0,J=5-k\). The former is at least \(A\); the latter is \(P+iD+9n\binom i2\) with \(P=A+JM,\ D=L+(J+1)H+9n\). A lower bound is \(P+\min(0,D)+[J=2]\min(0,D+9n)\); only the first one or two ordinary differences can matter. This removes the roof-cutoff scan in the high-window case.

### Fixed head moments and true payments

Generate the six-label head skeletons with \(R=k,\ b\le c\le3,\ u\le k\) as actual holes, respecting \(b<c,\ u<R\) even within a hole. Put \(a,v\) into ordered zero-hole gaps, with \(a<u,v\) whenever needed. In the resulting word \(\pi\), with \(q=\max(\pi(b),\pi(u))\), the actual slot counts are \(x_\ell=(\pi(e_{\ell+1})-q)_+\) and \(p_\ell=(\min(\pi(R),\pi(e_{\ell+1}))-q)_+\). Take the tail convention for an absent exterior mark, and use possible extra unsplit slots only for the stated endpoint envelope. This yields **180 and 161 fixed named head orders** on the two sides of the count by late \(R\)-hole \(k=3,4\), respectively (each count includes both \(ab,ba\) sides at that \(k\)). These small fixed head moments are not 180/161 old input intervals or a check over their unknown roof deadlines.

On each side the actual \(b=c=0,\ u=0,1\) groups are always available; they supply a reserve used once. Other actual \((b,c,u)\) groups enter only with their componentwise negative parts, which pays every possible subset required by the actual windows. Each triple below is the lower-\(S\) branch, then the two high-window \(t=k,5\) endpoints, in order:

| \(k\) | Side | Guaranteed reserve | Other \(b=0\) | \(b=1\) | \(b=2\) | \(b=3\) | Net lower bounds |
|---:|---|---|---|---|---|---|---|
| 3 | \(ab\) | \((330,1472,1114)\) | \((-96,-12,-473)\) | \((-60,-6,-220)\) | \((-8,-3,-178)\) | \((0,0,0)\) | \((166,1451,243)\) |
| 3 | \(ba\) | \((330,1270,1124)\) | \((-39,-6,-214)\) | — | — | — | \((291,1264,910)\) |
| 4 | \(ab\) | \((330,2086,1898)\) | \((-172,-18,-180)\) | \((-95,-9,-81)\) | \((-34,-6,-53)\) | \((0,-3,-22)\) | \((29,2050,1562)\) |
| 4 | \(ba\) | \((330,1818,1744)\) | \((-68,-9,-81)\) | — | — | — | \((262,1809,1663)\) |

The independent reconstruction uses actual labelled head positions and the three explicit formulas above, and checks these net figures without a variable \(S,T\)-cutoff scan. Each genuinely late hole and each \(ab,ba\) side is therefore strict, separately. With the real \(R<e_3\) early subfamily this proves positivity of the complete original score.

### The final frozen D9 projections

In the following row strings the nine groups are in \((B,C)=(0,1),(1,1),(0,2),(1,2),(2,2),(0,3),(1,3),(2,3),(3,3)\) order. Semicolons separate groups and slashes split their original \(s\)-intervals under the [frozen longest-positive rules](https://github.com/YinzhuCheng/one-third-two-thirds/blob/ee200a8793631d8f4b8d2c5449a9068e2a33c082/research/d9/D9_V315_R5_FIRST_C_TWO_ROOFS_PAPER_2026-12-18.md#L25-L36). This separate source reconstruction is not a sign dependency.

| \(h_R\) | \(U\) | Original \(s\)-intervals |
|---:|---:|---|
| 3 | 1 | \(1{:}2/3{:}5;\ 1{:}2/3{:}5;\ 1{:}3/4{:}5;\ 1{:}2/3{:}5;\ 2{:}5;\ 1{:}5;\ 1{:}4/5{:}5;\ 2{:}5;\ 3{:}5\) |
| 3 | 2 | \(2{:}3/4{:}5;\ 2{:}3/4{:}5;\ 2{:}5;\ 2{:}5;\ 2{:}5;\ 2{:}5;\ 2{:}5;\ 2{:}5;\ 3{:}5\) |
| 3 | 3 | all nine \(3{:}5\) |
| 4 | 1 | \(1{:}2/3{:}5;\ 1{:}2/3{:}5;\ 1{:}3/4{:}5;\ 1{:}3/4{:}5;\ 2{:}5;\ 1{:}5;\ 1{:}4/5{:}5;\ 2{:}5;\ 3{:}5\) |
| 4 | 2 | \(2{:}4/5{:}5;\ 2{:}3/4{:}5;\ 2{:}5;\ 2{:}5;\ 2{:}5;\ 2{:}5;\ 2{:}5;\ 2{:}5;\ 3{:}5\) |
| 4 | 3 | all nine \(3{:}5\) |
| 4 | 4 | all nine \(4{:}5\) |

This gives \(14+11+9=34\) when \(h_R=3\), and \(14+11+9+9=43\) when \(h_R=4\). The new 77 **D9 projections** advance the later route \(269\to\mathbf{346/346}\) at \(t\le5\). This section does not replace the ten-degree part \(t=6\); see §8 for the separate endpoint proof. There is no subtraction from historical V315's support flags. On the mathematical D9 domain the actual r5 score is now handled by the original-law paper subproofs; the mathematical close itself is not a grade receipt. The formal W5 transfer in the status line separately verifies the exact alias group and the later-receipt anti-join.

### Two genuinely different failures under a changed weight

All below use the unchanged head \((0,0,1,1,2,5,7,7)\). Here \(\delta(TS)=3N(T\prec S)-N\) in the specified actual group. Changing the final original weight from 3 to \(\lambda\) changes only that group's score by \((\lambda-3)\delta(TS)\).

- **Weight 4:** the complete tail \((9,335,863,1887,3967)\) is true width five D9 and strict minority, \((N,N(ba),Q)=(9074,2654,8933)\). The \(ab\) groups for each of the two distinct \(R\)-holes 3 and 4 have 849 words, original score 285 and \(\delta(TS)=-318\). Under weight 4 they each lose 33, so the other late hole cannot pay the first; the \(ab\) hole 2 has 867 under that altered price and could pay both. Adding only \(c<e_2\) changes 335 to 351 and removes 180 words in each late \(ab\) group, each removed group of score \(-90\) and \(\delta(TS)=-90\). The new whole tuple is \((7271,2240,5729)\); each late \(ab\) side now has 669 words, original score 375, while its \(ba\) side has 320 words, original score 410. This isolates a true one-edge obstruction to the altered late-hole payment, not to the original score.
- **Weight 2:** the distinct tail \((9,265,795,1823,3903)\) is also true width five D9 and strict minority, with \((N,N(ba),Q)=(27674,7570,33719)\). In the same \(ab\) side, holes 3 and 4 each have 3584 genuine words, original scores 710 and 3860, and both have \(\delta(TS)=1792\). At weight 2 they give \(-1082,+2068\); now the other late hole **does** pay the first, with combined margin 986. These two examples disprove different versions of the altered-price claim, not the fixed original-price result. A separate true check with \(h_u=h_R=4\), tail \((9,265,777,1819,3967)\), gives whole tuple \((32390,8008,45473)\) and original \(ab/ba\) late scores \(5970/2420,4609/2680\).

All calibrations were checked by direct original-word restoration. Neither this mechanism proof nor its true altered-price countercontrols change a formal width-ledger entry.

## 8. Separate degree-ten endpoint: the sixth true \(T\)-hole

Keep the same r5 score, true eight-point ideal and private chain from §1, width at most five and degree at most nine for all points other than \(T\). Here only \(T\) may have degree ten and its actual exterior cutoff is \(t=h_T=6\). This is **not another D9 projection**. The proof gives \(Q_E\ge328\) on each complete true exterior word and uses no strict \(b\)-minority assumption. Neither the \(T\)-cutoff nor this score identifies another original alias or canonical entrance.

Write \((B,U,V,C,r,s)=(h_b,h_u,h_v,h_c,h_R,h_S)\). Then
\[
h_a=0,\qquad B\le C\le3,\quad V\le3,\quad U\le r\le4,\quad \max(B,U)\le s\le5.
\]
The first exterior label must wait for a point of the true antichain \(\{v,c,R,S,T\}\). Thus \(t=6\) implies \(\min(V,C,r,s)=0\). The four disjoint cutoff fields are \(C=0\); \(C>0,V=0\); \(C,V>0,r=0\) (so \(U=0\)); and \(C,V,r>0\) (so \(B=U=s=0\)).

### Keep the sixth-hole debt in the same original sum

On a fixed six-label skeleton \(a,b,u,v,c,R\) of the same actual exterior word, put \(\beta=3[c\prec v]+6[R\prec c]-8\). Let \(x_i,p_i\) be the total and pre-\(R\) true \(S\)-holes at cutoff \(i\), and \(y_j\) be the true \(T\)-holes at cutoff \(j\). For \(i\le5\le j\), the \(S\)-window is an initial segment of the \(T\)-window, with the same release. Formula (1), including the genuine same-hole orders, becomes
\[
F_j(i)=(y_j+1)(\beta x_i+6p_i)+9\binom{x_i+1}{2}.
\]
Adding \(T<e_6\) within this true exterior word keeps exactly the \(F_5(s)\) subfamily. Restoring the sixth hole adds one unsplit \(T\) slot after all other head points, whence \(F_6(s)-F_5(s)=\beta x_s+6p_s\). In particular all added words lose \(T\prec S\); the count of \(S\prec R\) is exactly \(p_s\), not \(x_s\). The same increment formula applies to a seventh hole when it exists. For \(d_i=x_i-x_{i-1}\), \(f_i=p_i-p_{i-1}\), the sixth-hole score has consecutive difference
\[
\Delta F_6(i)=(y_6+1)(\beta d_i+6f_i)
              +9\left(d_i x_{i-1}+\binom{d_i+1}{2}\right).
\]
These are actual slot increments including all head splits. For a set \(W\) of actual skeletons in the same word, sum first, \(G_W(i)=\sum_W F_6(i)\). On the available interval \([\ell,L]\) use the single bound
\[
\mathcal L(W;\ell,L)=G_W(\ell)+\sum_{i=\ell+1}^{L}\min(0,G_W(i)-G_W(i-1)).
\]
Taking the negative part **after** summing each difference retains the payment between different true head orders. No other exterior word pays this debt.

### Fixed head moments, not an endpoint scan

Give \(b,u,v,c,R\) their actual holes, retain \(b<c,u<R\) within holes as well as between them, and insert \(a\) in zero before \(u,v\). The respective maximal lists of holes for \(a,b,u,v,c,R\) in the four fields are \((0,0,4,3,0,4),(0,3,4,0,3,4),(0,3,0,3,3,0),(0,0,0,3,3,4)\). This gives **440 / 701 / 216 / 674 fixed named head orders**. With \(\pi\) their position function and \(q=\max(\pi(b),\pi(u))\), the moments use \(x_i=(\pi(e_{i+1})-q)_+\) and \(p_i=(\min(\pi(e_{i+1}),\pi(R))-q)_+\). Use a virtual \(e_7\) at the end when the exterior word ends at \(e_6\).

For \(X\in\{B,U,V,C\}\), let \(\widehat X=[X>0]\). The required reserve consists of orders with actual \((b,u,v,c)\) holes no larger than \((\widehat B,\widehat U,\widehat V,\widehat C)\), with the full actual \(R\)-initial segment \(0,\ldots,r\). Its lower endpoint is \(\max(\widehat B,\widehat U)\). The other orders are grouped by their actual \((b,u,v,c)\) holes, with the same full \(R\)-initial segment in each group. For each group take \(\ell=\max(\widehat B,\widehat U,b_{\rm hole},u_{\rm hole})\); subtract only the negative part of its bound. The true late cutoffs either include or exclude the whole group. Use \(L=5\) except in the last field, where \(L=0\).

In each cell below record “required reserve, optional-group debit.” The columns in the left field are \((\widehat U,\widehat V)\), and in the right field \((\widehat B,\widehat U)\).

| \(r\) | \(C=0\): 00 | 01 | 10 | 11 | \(C>0,V=0\): 00 | 10 | 01 | 11 |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | \(756,0\) | \(1480,0\) | — | — | \(1680,0\) | \(1845,-60\) | — | — |
| 1 | \(652,0\) | \(2193,0\) | \(328,0\) | \(1926,-216\) | \(2492,0\) | \(2909,-30\) | \(2394,0\) | \(2268,-36\) |
| 2 | \(1547,0\) | \(2761,0\) | \(1101,-303\) | \(3813,-465\) | \(2714,0\) | \(3605,0\) | \(2870,-846\) | \(2558,-1079\) |
| 3 | \(1947,0\) | \(3293,0\) | \(2246,-534\) | \(5421,-534\) | \(2936,0\) | \(4301,0\) | \(3993,-2025\) | \(3824,-2778\) |
| 4 | \(2275,0\) | \(3825,0\) | \(3014,-378\) | \(7029,-378\) | \(3158,0\) | \(4997,-3\) | \(4689,-2619\) | \(4477,-3816\) |

In the third field, for \(\widehat B=0,1\), these figures are \((2710,0),(3826,-117)\). In the fourth field the totals for \(r=1,2,3,4\) are \(4587,5034,5481,5928\). For example in the first field \(V=0,r=1,\widehat U=1\), the starting reserve is 710 at \(s=1\), with differences \((-382,257,896,1535)\); this leaves 328. The tables and all actual original-count calibrations were independently reconstructed with named head placements; the fixed-moment argument replaces the cutoff sign scan under the stated \(T6\) hypotheses.

**Units and scope.** Every one of the 346 intervals in the later replacement of §1 has a nonempty \(T6\) projection. In 36 mixed intervals it occurs only at \(s=0\): the same first-antichain requirement forces \(t=0\) on their \(s>0\) part. The four fields have \(280+561+132+36=1009\) admissible cutoff vectors at \(t=6\); these are not the fixed-head moment counts. The separate D9 projection count is still **346/346 at \(t\le5\)**. This degree-ten mathematical result does not change the historical V315 240 flags, the r2 source route, or the official D9 grade.

### Genuine original-law calibrations and the \(T7\) boundary

All tails below consist of a true exterior chain; masks are complete absolute predecessor masks in the same eight-head coordinates.

- **The 328 bound is attained in the wider per-word mathematical domain.** Tail \((27,319,895,1919,3967,8063)\) gives true width five, only \(T\) of degree ten, and \((N,N(ba),Q_E)=(3568,1266,328)\). It is not a strict \(b\)-minority model: \(3\cdot1266>3568\). No sharpness claim in that stricter domain follows.
- **The same loss can recur at both new holes.** Start with tail \((9,287,831,1919,3967)\) and extend it to the seventh exterior point using masks 8063,16255; use the same fixed exterior word, cutting \(T\) at hole \(5,6,7\) respectively. The exact \((N,N(ba),Q_E)\) are \((8648,2618,5450),(9622,2911,2590),(10596,3204,-270)\). The sixth and seventh steps each add 974 true words and 293 \(ba\) words, with hit increments \((cv,Rc,SR,TS)=(252,323,373,0)\), so each adds \(-2860\) to the exact score. On actual \(R\)-holes \(0,1,2\), the score increments are \(-882,-1144,-834\).
- **Equal external \(R,S\) successors do not fix eleven degrees.** Tail \((9,283,795,1919,3967,8063,16255)\) has \((B,U,V,C,r,s,t)=(1,3,0,1,3,3,7)\), true width five, only \(T\) of degree eleven, and exactly the same strict exterior successors \(e_4,e_5,e_6,e_7\) for \(R,S\). Cutting the same true exterior word at \(t=5,6,7\) gives \((11240,3500,7472),(12540,3906,3720),(13840,4312,-32)\). The last model satisfies \(3N(ba)<N\). Each extra true hole has \(\sum x=1300,\sum p=614,\sum\beta x=-7436\) and costs 3752. In the subfamily with \(R\) in actual hole 3 there are 296 true \(S\)-slots, but only 231 before \(R\). The common last cutoff does not stop \(R\) from splitting a true slot at that hole. This is a failure of the stated fixed score beyond its degree range, not a counterexample to existence of a balanced pair.

## 9. The distinct W5 ordinal 275 (cid85/r4): the original four-price proof

This is the **single** original alias 01234756, not either of the two aliases in §1 and not the 346-interval replacement of §§1–7. It is the frozen 085 two-chain phase-0/mode-0 row records[84].rows[3] (zero-based flat 274), with physical head \((a,b,u,v,c,R,X,Y)\), full predecessor masks \((0,0,1,1,2,5,7,7)\), and literal colex [[6,1],[12,4],[14,1],[15,3]]. Colex uses natural physical indices for the incomparable pair; the full reference fixes the orientation. Here \(\delta(pq)=3[p\prec q]-1\), so the unchanged score is
\[
J=\delta(cv)+4\delta(XR)+\delta(Yc)+3\delta(RY).
\]
The normalized typed key is ["two_chain",[0,[0,1,2,3,4],[0,0,1,1,2,7,5,7],0]], compact JSON with final LF SHA-256 **e98d9fa0e9d667aabda37a408109466e001360977bc146a1af85ef0c99c2ca47**. The frozen member SHA-256 is **7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83**.

Fix one complete **true exterior word** \(E\) in the original W5/D9 domain, and let \(h_i\) count external names before the first real exterior successor of \(i\), or the entire word if it has no exterior successor. Physical positions include the real same-hole orders; a virtual end in an inequality never adds an extension. The true eight-head ideal and private chain \(P\setminus\uparrow a=\{b<c\}\) give that all exterior points wait for \(a\). For a true group with \(Z\) completions, writing \(N(pq)\) for the count \(p\prec q\),
\[
J=3\{N(cv)+N(Yc)+N(XR)\}+9\{N(XR)-N(YR)\}.
\]
If \(h_X\le h_Y\), swap the positions of \(X,Y\) in each \(Y\prec R\prec X\) extension. They have the same true head predecessors \(a,b,u\); the shorter \(X\) cutoff cannot be hurt by moving \(X\) earlier, and the longer \(Y\) cutoff permits the old \(X\) position. This is injective into \(X\prec R\prec Y\). The original head can all be early with \(c\prec v\), so \(J_E>0\), also for empty \(E\). The empty calibration is \((Z,N(XR),N(RY),N(cv),N(Yc),N(ba);J)=(630,294,336,282,261,210;2511)\).

It remains to assume the **reverse** window \(h_X>h_Y\). The four domains \((h_c,h_Y)=(0,0),(0,>0),(>0,0),(>0,>0)\) are disjoint and exhaustive. Every payment below stays within the same \(E\). All fixed head counts can be recovered by extending the true predecessor ideal and by accumulating the original four weighted hits as the second name of each pair is reached; one uses the head relation, the fixed early set, and the indicated tail order only, never a grid indexed by variable exterior cutoffs.

### 9.1. Reverse window, \(h_c=h_Y=0\)

The first external label waits for both \(c,Y\), so \(a,b,u,c,Y\) are all early. The head and D9 give \(h_X\le5,\ h_R\le4,\ h_v\le3\). For a fixed early/late location of \(v\), the following are the sums of the original four terms over the fixed early head orders. With \(g,x\) the actual late \(R,X\) holes, the \(x=g\) column already includes both true orders. In the late-\(v\) row this table first puts \(v\) in a separate hole.

| \(v\) | \(R,X\) early | only \(X\) late | only \(R\) late | \(x<g\) | \(x=g\) | \(g<x\) |
|---|---:|---:|---:|---:|---:|---:|
| early | 2511 | −234 | 729 | 216 | −48 | −264 |
| late | 540 | 0 | 171 | 63 | 18 | −45 |

The first three early-head counts are \(630,144,132\) or \(96,26,24\), respectively; when both roots are late, the counts per root order are \(40\) or \(9\). For example, a real \(v,X\) coincidence doubles the 26-word zero-price group, not the count for a separate \(v\) hole. The early-\(R\) reserve is \(2511-234h_X\ge1341\), plus 540 per actual late \(v\) position. For \(g\ge2\), the early-\(v\) sum is \(729+216\min(g-1,h_X)-48[g\le h_X]-264(h_X-g)_+\ge105\); the separate late-\(v\) sum is \(171+63\min(g-1,h_X)+18[g\le h_X]-45(h_X-g)_+\ge117\). A coincidence with \(X\) can cost at most 45; a coincidence with \(R\) doubles all other \(X\) groups and changes the three-name same-hole sum from 18 to 54. Thus \(g\ge2\) incurs no debt. For \(g=1\) the early-\(v\) sum is at least \(-375\), and the first genuine late \(v\) position gives at least 36 while at most two later positions lose at most 36 each. The total debt is at most 411, hence \(J_E\ge930\). In the true W5/D9 tail \((159,9,521,1545)\), the increasing physical \(E\) has 332 completions of score \(-111\) in the first late \(R\) hole, but early \(R\) gives 1575 and the full \(E\) gives 4011.

### 9.2. Reverse window, \(h_c=0<h_Y\)

The subset with \(Y\) early preserves \(E\) and every true recovery of \(R,X,v\) under the additional valid requirement \(Y<e_1\). The head is an ideal, so closing this requirement adds only the necessary predecessors \(a,b,u\) before \(e_1\), not \(R,X,v\). Apply §9.1 to this subset; it is not a new canonical entry. Now fix any legal late \(Y\) hole \(j\). On an individual word \(J/3=4[XR]+3[RY]+q-3\), \(q=[cv]\). After deleting \(R,X\), positions for \(R\) before the common release of the roofs can be discarded: \(R\) already waits for \(a,u\), so there it is before \(b\), hence before \(Y\). If \(R\) reaches beyond \(Y\), write \(s,d\) for the \(X\) positions before and after \(Y\) following release and \(e\) for the initial \(e\) positions after \(Y\) shared with \(R\). Later \(R\) positions necessarily have \(X\prec R\) and are nonnegative. The retained sum in units of \(J/3\) is
\[
F_q=2s(s+1)+qs(s+d+1)+e\{s+2e-3d-1+q(s+d+1)\}.
\]
At the \(i\)-th preceding \(R\) position there are \(i\) choices with \(X\prec R\), and at the \(t\)-th shared later position there are \(s+t\) such choices, with \(s+d+1\) total choices including the real split of that position.

For late \(v\), \(q=1,d\le6\): \(F_1=3s(s+1)+sd+2e(e+s-d)\) is at least 10 for \(s\ge2\) by completing the square; if \(s=1,e\ge1\), set \(d=6\) to obtain \(2(e-2)(e-3)\ge0\) on integers; \(e=0\) is positive. For early \(v\), \(d\le5\) and \(d,e\) are independent of the order of the early head and the position of \(u\). With \(u\) early, 9 of the 20 true early orders have \(q=1\) and each gives at least \(27/2\); among the remaining orders only the three with \(j=1\) and \(a\prec v\prec c\prec u,\ b\prec c\) can have \(s=2\), with \(F_0\ge-25/2\); \(s\ge3\) gives \(F_0>0\). This leaves \(84\). Per actual late \(u\) position, the six early orders split equally by \(q\); their paired expression is \(F_0+F_1=5s(s+1)+sd+e(4e+3s-5d-1)\). It is at least 5 if \(s\ge2\); at \(s=1\) the bound \(10+d-(5d-2)^2/16\ge-289/16\) gives integer lower bound \(-18\). Only the actual \(u,Y\) same exterior hole with \(u\prec Y\) can have \(s=1\), so the total late-\(u\) debt is at most 54. The genuine full late-\(Y\) hole therefore gives at least \(3(84-54)=90\) when \(R\) can reach past \(Y\); if it cannot, each word is nonnegative and a genuine \(c\prec v\) order with all other head names early gives strict positivity. This addition is on the **whole** \(R\) pool: for the true W5 tail \((31,415,959,1983)\), the second late \(R\) hole drops from 369 to 345 even though the complete \(E\) rises from 1833 to 3747.

### 9.3. Reverse window, \(h_c>0,\ h_Y=0\)

\(a,b,u,Y\) are early. Fix the actual \(c,v\) positions and same-hole order and delete \(R,X\). Let \(M\) be the true number of late \(X\) positions before restoring \(R\); there are at most five exterior positions plus one split per actual late \(c,v\). For \(R\) late at fine position \(r\), write \(m=M+[r\le M]\) and \(p=\min(r,M)\). Two orders at a shared \(X,R\) position are counted as two words. The fixed early-head contributions to the original score are:

| \(c,v\) | \(R\) early (all \(X\)) | per actual late \(R\) (all \(X\)) |
|---|---:|---:|
| both early | \(2511-234M\) | \(729-264m+480p\) |
| \(c\) early, \(v\) late | \(540\) | \(171-45m+108p\) |
| \(c\) late, \(v\) early | \(495-27M\) | \(168-66m+132p\) |
| both late, \(I=[c\prec v]\) | \(87+60I+(-6+21I)M\) | \(36+18I+(-18+9I)m+36p\) |

Indeed the \(X\prec R\) and \(R\prec Y\) terms differ by which roof position crosses \(R\); the remaining \(cv,Yc\) contribution is evaluated in the fixed head/late order. For \(r>M\) the late summands are nonnegative. On \(1\le r\le M\), they are affine increasing in \(r\), with \(m=M+1,p=r\), so on a true initial segment the sum is bounded below by the smaller of the zero-length sum and the sum ending at the last negative term. Adding the first column gives bounds \(966,504,141,147,-63\) for both early, \(c\) early only, \(v\) early only, both late \(I=1\) and both late \(I=0\), respectively (with the maximum \(M\) equal to \(5,6,6,7,7\)). If \(h_v<i\) for a fixed actual late \(c\) hole \(i\le3\), there are at most two negative \(v\prec c\) layouts and the same-\(i\) early-\(v\) supply of 141 suffices. If \(h_v\ge i\), there are at most \(i\) negative layouts including \(v\prec c\) at the same hole; the distinct \(c\prec v\) order in that same actual hole supplies at least 147 in addition to 141. Thus each late \(c\) hole supplies at least 15, and the separately retained all-early \(c,v\) gives \(J_E\ge966+15h_c\ge981\). The true W5 tail \((135,407)\) gives \((Z,J,N(ba))=(2955,8010,1020)\). In the true D9 tail \((135,447,959,1983,4031,8191)\) a \(v\prec c\) same-hole group actually contributes \(-63\) in 159 words, while the corresponding whole \(c\) hole gives 492.

### 9.4. Reverse window, \(h_c>0,\ h_Y>0\)

The first true exterior point misses \(c,X,Y\) and must wait for \(v\) or \(R\), since otherwise it enlarges the true five-antichain \(\{v,c,R,X,Y\}\) to six. The first complete support is 9/11/13/15, 37/39, or 45/47, according as it waits for \(v\) only, \(R\) only, or both. A genuine late \(R\) therefore has \(v\) early, and \(h_R\le4,\ h_c\le3,\ h_X\le5\).

Delete \(X,Y\) and fix the other true placements. After the common release let \(p,q\) be the genuine long and short roof windows, \(L\) the number of fine positions before \(R\) before truncating those windows, \(k\) the \(Y\)-positions before \(c\), and \(e=[c\prec v]\). The fixed bottom word has \((p+1)q\) restorations: with \(Y\) placed first, \(X\) gets one extra position because of the genuine two orders in a shared hole. Its original sum is
\[
J/3=(p+1)(qe+k)+4q\min(p,L)+(1-3p)\min(q,L).
\tag{9.1}
\]
This follows by counting \(p+1\) restorations for each \(Y\) choice, \(q\) for each \(X\) choice before \(R\), and then using the expression in §9 for the difference of the two ordered-roof counts.

**Early \(R\).** Late \(b\) places both roofs after \(R\), so no debt. If \(b\) is early, let \(P\) be the number of positions after the common release in the zero hole; \(\lambda=L\le P\), \(q_0=P+1\le q\), and \(0\le p-q\le4+m\), where \(m\) counts the number of actual late names among \(c,v\). For \(c\) late use \(k_0=P+1,e_0=0\); otherwise use its actual \(k_0=k,e_0=e\). Expanding (9.1) gives the following lower bound per early order:
\[
(q_0+1)(q_0e_0+k_0+\lambda)-(4+m)(3\lambda-q_0e_0-k_0)_+ .
\]
Summing this explicit expression over the fixed early head, the four \((c,v)\) statuses both early, only \(v\) late, only \(c\) late, and both late have (number of early orders, lower bound in units \(J/3\)) \((45,788),(10,259),(15,245),(4,54)\). In the both-late row the actual late placements and same-hole order are fixed before summing. For the reserve use just early \(v\), with \(c\) early or in the first genuine late hole. These groups are disjoint and both exist, so early \(R\) supplies \(3(788+245)=3099\); the other groups need not be spent.

**Late \(R\).** If it precedes the common release its contribution is nonnegative. Otherwise (9.1) is concave in \(p\) for fixed \(q,L,k\), and \(p=q\) is nonnegative. Thus a bound on negative parts comes from the upper endpoint \(h_X=5\), while retaining the actual short window and the proper order of all real positions. The extension to this endpoint is only arithmetic. Denote by \(A,z\) the base long/short windows at that endpoint, and by \(j\) the base \(R\) position, before counting the separately split \(c,R\) positions. Ignore the nonnegative \(cv\) term. If \(c\) is before release, or already in the zero-hole prefix, \(p=A+1\); the bound for the debt in units \(J/3\) is
\[
 [j(3A-4z-2)-(A+2)k]_+\ (j\le z),\qquad
 [z(3A+2-4j)-(A+2)k]_+\ (j>z).
\]
If \(c\) is after release at base position \(d\), \(p=A+2\). Substitute the genuine splits in (9.1), retaining both real orders when \(d=j\):
\[
\begin{array}{c|l}
\text{position and order}&\text{debt bound}\\ \hline
d\le j\le z,\ c\prec R&[(3A-4z-3)(j+1)-(A+3)d]_+\\
d\le z<j&[(z+1)(3A+1-4j)-(A+3)d]_+\\
z<j,d,\ c\prec R&z[2A-2-4j]_+\\
z<j,d,\ R\prec c&z[2A+2-4j]_+
\end{array}
\]
Here \(L=j+1\) if \(c\prec R\) and \(L=j\) otherwise. The other orders cannot give debt: when \(R\prec c\) and both are within the short window use \(3A-4z-3\le A+3\); when \(R\) is in the short window but \(c\) is not, use \(A-z=5-h_Y\le4\).

The following limits give a direct check of the debt **sum**, not a test of the sign of each real \(R\)-layer. Put \(y=h_Y\in\{1,2,3,4\}\). For common release at zero, \(A=5+P,\ z=y+P,\ P+1\le j\le P+4\). With \(c,v\) early and \(e=0\), the \((P,k)=(1,0),(2,1),(3,2)\) prefixes have multiplicities \(3,5,3\); if \(e=1\), \(p+1\ge8\) already pays the possible roof debt, at most \(8q\). With \(c\) late, \(P=1,2\) has multiplicities \(5,3\) and \(P+1\le d\le P+3\). For positive release \(g=\max(g_b,g_u)\le y\) with \(g_b,g_u\) the actual \(b,u\) holes, use \(A=6-g,\ z=y-g+1,\ 1\le j\le5-g\). With \(c\) before release, take \(k=0\) and at most \(6+\sum_{d=1}^{\min(g,3)}(d+3)\) prefixes: six at zero and \(d+3\) for \(b\) before \(c\) at each later actual hole. With \(c\) after release, the at most \(2g+5\) prefixes count the cases of last \(u\), last \(b\), and both true same-hole orders; use \(1\le d\le4-g\). All of these ranges are bounds on nonnegative debts, so shorter true cutoffs do not add debt.

For \(y=1,2,3,4\) the four columns (zero release/early \(c\), zero release/late \(c\), positive release/\(c\) before, positive release/\(c\) after) of these sums are respectively \((264,70,240,168),(126,0,480,128),(0,0,366,0),(0,0,0,0)\). For instance \(y=g=1\) before release gives \(9+9+5+1\) over four base \(R\) positions, times ten prefixes; after release the three nonzero truncated sums give \(8+8+8\) times seven. Thus late \(R\) can cost at most \(3\cdot742=2226\); the disjoint early \(R\) reserve gives \(J_E\ge873\). This removes the **16 variable layer verdicts of the earlier proposed refinement**; the displayed arithmetic is an explicit positive-part summation, not a hypothesis that each layer passes. For the true W5/D9 tail \((15,415,959,1983,4031)\) the three actual \(R\) layers have \((Z,J)=(2352,3747),(1392,573),(807,-63)\); the last layer has a 150-word same-hole \(c,Y\) group of score \(-93\), versus 594 on 450 words for the corresponding first late \(R\) group.

### 9.5. Whole original obligation and evidence boundary

The ordered/equal-window injection and the four reverse-window cases cover every complete true exterior word, positive or empty, with the **same** frozen score. Mix their original integer completion counts, not an average over exterior words. The proof uses explicit real-hole comparisons and fixed head constants, but no remaining sign-verification grid over exterior cutoffs; no strict \(b\)-minority premise was needed. Independent exact-source and mathematical reviews checked the original alias and the four disjoint reverse-window cases, including nonpositive genuine subgroups. The historical V315 210 flags are a different record and are not a count of historical shared computations retired here. This proves the one W5 ordinal-275 mathematical obligation, without claiming a new W4 or other cid85 obligation.
