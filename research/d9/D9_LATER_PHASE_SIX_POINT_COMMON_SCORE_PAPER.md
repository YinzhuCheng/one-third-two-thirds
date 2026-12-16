# Six-point paper proof for later-phase heads 9, 11 and 13

This proof keeps the true exterior word and the original linear-extension multiplicities. Its fixed score is \(3\delta(vu)+2\delta(Sz)+\delta(ub)\). It covers three genuine predecessor types; it does **not** cover head 15. The same three inverse comparisons can replace several historical banks without reproducing their coefficients.

## 1. Statement and counting conventions

Let \(H=(a,b,u,v,S,z)\) be a true lower ideal of a D9 poset, with complete predecessor masks
\[
 (0,0,1,1,7,m),\qquad m\in\{9,11,13\}.
\]
Assume every point outside \(H\) is truly above \(a\). Thus \(D(S)=\{a,b,u\}\), and \(z\) waits for \(a,v\), additionally for \(b\) in head 11 or for \(u\) in head 13. All three pairs \(vu,Sz,ub\) are incomparable. Fix an actual complete exterior linear extension \(E\). The last allowable gap before the first exterior successor of \(x\) is \(h_x\); it equals the final gap if no successor exists. Gap zero precedes the first exterior label. Define
\[
 (B,U,V,D,Z)=(h_b,h_u,h_v,h_S,h_z).
\]
The cap of \(a\) is zero. For each of the other labels, earlier exterior letters counted in its cap are incomparable to it, since \(H\) is an ideal. Subtracting the actual incomparable points in \(H\) from nine gives the upper bounds

| head | \(B\) | \(U\) | \(V\) | \(D\) | \(Z\) |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 9 | 5 | 6 | 6 | 7 | 6 |
| 11 | 6 | 6 | 6 | 7 | 7 |
| 13 | 5 | 7 | 6 | 7 | 7 |

We always keep the true nesting \(B,U\le D,\ V\le Z\), also \(B\le Z\) for head 11 and \(U\le Z\) for head 13. Count two different retained core orders in one exterior gap separately whenever both are legal. Each completion is one extension of the full poset, not a uniformly chosen extension of a deleted subposet.

Write \(N_E\) for the total number of completions of \(E\) and \(\delta_E(xy)=3N_E(x\prec y)-N_E\). Let \(Q_E=3\delta_E(vu)+2\delta_E(Sz)+\delta_E(ub)\). For most of the proof use units \(Q_E/3\), so that each completion contributes
\[
 q=3[v\prec u]+2[S\prec z]+[u\prec b]-2.
 \tag{1}
\]
We will prove \(Q_E>0\) for every \(E\) in heads 9 and 11. In head 13 we assume additionally that some actual exterior point does not wait for \(u\). Then \(Q=\sum_E Q_E>0\) by an exact regrouping within the original law, even though separate \(Q_E\)'s can be negative.

## 2. Two exact one-gap changes

### Added late \(u\) gap

Enlarge \(U\) by one genuine gap \(j\ge1\). Hold the actual gaps \(i,k\) of \(b,z\), keeping both orders if they share a gap and are incomparable. If \(z\prec u\) or \(V<j\), then \(v\prec u\) already holds and each new word is positive. Suppose \(u\prec z\) and \(V\ge j\).

* **\(b\prec u\).** The respective positions for \(S\) after \(u\) and before or after \(z\) are \(L=k-j+1\), \(N=(D-k+1)_+\) when a late position exists. In the latter case \(L+N\le8\). Place \(v\) first. If \(b\) is late, at least \(j+2\) positions before \(u\) are available for \(v\); with \(b\) in gap zero, the two genuine root orders \(a,b\) and \(b,a\) have at least \(j+2,j+1\) positions. An early \(v\) gives score \(3L+N\) over \(S\). A late \(v\) loses only when \(S\succ z\), so at most \(L\) entries each lose at most \(2N\); an extra gap split by an early \(S\) does not lose. If \(N=0\) nothing loses. Otherwise the score, per root order after averaging this one paired group if needed, is at least \(\frac52(3L+N)-2LN>0\). For \(L=1\) it is immediate; for \(L\ge2\), inserting \(N\le8-L\) gives \(20-11L+2L^2>0\).
* **\(u\prec b\prec z\).** Let \(L,N\) count \(S\)-positions between \(b,z\) and after \(z\). There are at least two early \(v\)-positions, each contributing \(4L+2N\). The late \(v\)-positions cost at most \((N-L)_+\) each, and there are at most \(k-j+2\le k+1\) of them. An additional split after \(b\) but before \(z\) is a positive \(S\)-position. Thus the score is at least \(2(4L+2N)-(k+1)(N-L)_+\). If \(N>L\), use \(L\ge1\), \(N\le8-k\) to give \(9+k+(3-k)N>0\); otherwise there is no debit.
* **\(u\prec z\prec b\).** This is possible only for heads 9 and 13, with \(k\le i\le5\). The \(N=D-i+1\) possible \(S\)-positions are after \(b\). There are at least \(j+1\) early \(v\)-positions at score \(2N\) each, and at most \(k-j+1\) late ones at \(-N\). The bound \((3j+1-k)N\) is nonnegative except possibly \(j=1,\ k=i=5\). In that case \(N\le3\), and the other true same-gap order \(u\prec b\prec z\) in the **same** held \(b,z\) gaps gives at least \(14-2N\ge8\) by the preceding calculation. It is used only for this debit.

Consequently the new \(u\)-gap is nonnegative for each pair of actual \(b,z\) gaps after the required same-gap sum. The entire layer is strictly positive whenever it is a legal new gap: take \(b\) in gap zero. For head 13 choose \(z\) at or after \(j\), as true nesting permits; the first case gives a positive group, or the \(V<j\) words do so. For heads 9,11 one can instead take \(z\) in gap zero before the late \(u\).

### Added late \(z\) gap

It suffices to compute with \(u\) in gap zero: each additional \(u\)-layer, with \(z\) held at its new gap \(k\), is nonnegative by the just-proved stronger assertion. At a genuine added gap \(k\ge1\) we have \(V\le k-1\). If \(k>D\), then \(S\prec z\) and the layer is nonnegative word by word, and has a positive completion by putting \(v\prec u\) in the early head. Hence suppose \(k\le D\) and write \(N=D-k+1\).

For \(b\) in gap zero, the three root arrangements \(abu,bau,aub\) give the exact score
\[
 F_0=(15+V)(k+1)-(5V+1)N+V+1.
 \tag{2}
\]
Indeed let \(L=k+1\). The \(v\)-placements before the last root give: \(abu\) has two early \(v\)'s before \(u\), \(bau\) has one, and \(aub\) has an early \(v\) before \(u\) and one between \(u,b\). Their four contributions total \(14L+4N\). There are \(V+1\) further \(v\)-placements after all roots and before \(z\) for each root order. Each splits an \(S\)-position before \(z\). Summing the three root orders for each such \(v\) gives \(L+1-5N\). This proves (2).

If \(b\) is in gap \(1\le i\le k\) and \(b\prec z\), put \(L=k-i+1\). The exact score is
\[
 F_i=4L+2N+(V+1+[i\le V])(L-N)+(V-i+1)_+.
 \tag{3}
\]
The one \(v\prec u\) placement gives the first two terms; all \(v\)-placements after \(u\) and before \(z\) give \(L-N\), including the gap split by \(b\) when available. Precisely the \(v\)-placements after \(b\) split a further \(S\)-position before \(z\), yielding the last term. For \(i<k\), if \(L\ge N\) keep the positive lower bound \(4L+2N\). **Only if \(L<N\)** use \(V+1+[i\le V]\le k+1\), obtaining
\[
 F_i\ge 2(k+5)-(k-1)(8-k)=k^2-7k+18>0.
\]
This sign split matters: for \(k=D=6,i=5,V=0\) the actual value 11 cannot be bounded below by 12. If \(i=k\), then \(L=1,i>V\). For \(k\ge2\), \(4+k+(2-k)N\ge(k-4)(k-5)\ge0\); \(k=1\) is positive directly.

The only additional order is \(z\prec b\) for heads 9 and 13, with \(k\le i\le5\). At \(u=0\) one \(v\prec u\) slot contributes 2 for each later \(S\) position, and \(V+1\) later \(v\) slots contribute \(-1\); hence this score is \((1-V)(D-i+1)\). The total debit is at most \((k-2)_+\sum_{i=k}^5(8-i)\), nonzero only for \(k=3,4,5\), where it is at most \(12,14,9\). For \(k\le6\), taking \(N\le8-k\) in (2) leaves coefficient \(6k-38<0\) on \(V\), so \(V\le k-1\) gives \(F_0\ge6k^2-28k+46\). It gives \(16,30,56\) on the three debtor cases and is strictly positive on the others. At \(k=7\), do **not** use this substitution for \(V\): then \(N=1\) and \(F_0=120+4V\), while no \(z\prec b\) debit exists. Thus each added legal \(z\)-layer is strictly positive.

## 3. First-gap score and true late-\(b\) prefixes

By §2 one can evaluate a lower bound with \(U=0\) and with \(z\) capped at \(V\). In head 11 an originally larger \(B\) causes no difficulty: any allowed \(z\)-gap beyond \(V\) was handled in §2, and after truncating \(z\), \(z\) still waits for \(b\), so actual \(b\)-positions after its new cap are simply unavailable. In all heads a \(z\) after gap \(D\) already hits \(Sz\) and may be discarded. The remaining \(v,z\) cap is \(s=\min(V,D)\).

First use head 13. The score for \(b\) in gap zero is
\[
 A(s,D)=16+\frac{(15-s)s(s+3)}2-(D-s)\{5T(s)+s\},\qquad
 T(s)=s(s+1)/2.
 \tag{4}
\]
For \(z\) in gap \(k\ge1\) the score is (2) with \(V=k\): \(v<z\) allows its same-gap position before \(z\), but no later one even if its original cap is larger. For \(z\) in gap zero, the ten orders of \(a,b,u,v,z\) come from the two orders of \(u,v\) between \(a,z\) and five positions for \(b\). Placing \(S\) after all five (in any of \(D+1\) positions) gives zero total: five hits of \(vu\) and five of \(ub\) cancel the baseline. For \(S\) before \(z\), the \(u,v\) order gives 3 in total (only when \(u\prec b\)), and the \(v,u\) order gives 13 (three root placements of score 3 and one of score 4). If \(b\) follows \(z\) then \(S\) must follow \(b\). The gap-zero score is therefore 16. Summing \((16+k)(k+1)-(5k+1)(D-k+1)\) for \(1\le k\le s\) proves (4).

For late \(b\) at gap \(i\le B\), the contribution from \(b\prec z\) is (3) summed over \(i\le k\le s\), again with \(V=k\):
\[
 G_i(s,D)=\sum_{k=i}^{s}\bigl[(k+7)(k-i+1)-k(D-k+1)\bigr].
 \tag{5}
\]
For \(z\prec b\), real \(z\)-gaps are \(0\le k\le l=\min(i,s)\), with only the \(z,b\) order stated even if their gaps agree. For each \(k\), after \(u\) in gap zero there are \(k+1\) late \(v\)-positions up to and including the position just before \(z\), and a single earlier \(v\). Since all \(S\)'s are after \(b\), this gives \(1-k\) per \(S\)-position. Summing gives the extra contribution \((1-T(l-1))(D-i+1)\), with \(T(-1)=0\). Thus the total is
\[
 G_i(s,D)+(1-T(l-1))(D-i+1).
 \tag{6}
\]

For head 11 remove the extra term of (6), because \(z\) waits for \(b\). In the early \(b,z\) group, permitting \(z\prec u\) while forcing \(b\prec z\) adds three root orders of score 1 for each final \(S\)-position; removing the two \(z\prec b\) orders of head 13 subtracts total 1 per such position. Thus add \(2(D+1)\) to (4). For head 9 keep all of (6) and add \(2(D-i+1)\) to each late layer: the single extra initial order \(a,v,z,u\) has score 2 per later \(S\). In the first gap allow \(z\prec u\) and place \(b\) in any of the five positions of \(a,v,z,u\); the respective scores are four copies of 1 and one of 2. Thus add \(6(D+1)\) to (4). **Discard head 9's extra positive late correction before using monotonicity in \(D\)**; the augmented layers themselves are not assumed nonincreasing.

For \(s=0,1\) the true late layers are nonnegative directly in (5)–(6). For \(s\ge2\) each baseline late layer is nonincreasing as \(D\) rises to 7. In (6) this follows by comparing the coefficients of \(D\): before \(i\le s\) ends, \(-\sum_{k=i}^s k +1-T(l-1)\le0\); afterwards the remaining coefficient is also nonpositive. At \(D=7\), for \(i<s\) we have
\[
 G_i-G_{i+1}\ge i^2-6i+15>0.
\]
The extra term of (6) is likewise nonincreasing over this part for \(i\le4\), since its difference is \(1-T(i-1)+i(7-i)>0\). After \(i>s\) those terms are nonpositive (and the \(G_i\) vanish). Thus the minimum cumulative score is at the empty or full late-\(b\) prefix. In head 11 the full prefix through \(i=s\) is \(\sum_{k=1}^s k(3k^2-8k+7)/2\ge0\). In heads 9 and 13 the maximum \(B\) is 5. At \(D=7\) the full extra sum in (6) is
\[
 25-\sum_{j=2}^{\min(s,5)}(j-1)\sum_{i=j}^5(8-i).
\]
Adding the five \(G_i\)'s gives \(11,2,27,120,320\) for \(s=2,\ldots,6\). Thus no entire late prefix has negative contribution.

At the final \(D=7\) endpoint,
\[
 A(s,7)=16+2s^3-8s^2-2s.
\]
For \(0\le s\le6\) its only negative values are \(-4,-8\) at \(s=2,3\). When \(D\le6\), the affine correction in (4) at either of those \(s\)'s already makes it positive. At \(D=7\) the positive first-gap additions for heads 9,11 pay both values. Together with the late-prefix result and §2, this proves strict positivity for heads 9 and 11.

For head 13 at \(D=7,s=2\), \(B=0\) gives \(-4\), while the first late layer gives 14, and the full late prefix gives 11. The intervening prefixes cannot be worse than both endpoints because of the same one-change-of-sign argument. At \(s=3\), the actual sums in units (1), for \(B=0,\ldots,5\), are
\[
 (-8,\ 21,\ 23,\ 8,\ 0,\ -6).
\]
If \(Z>V\) in a potentially nonpositive row, the first added \(z\)-gap has \(k=V+1\). At \(V=2,B=0\) its \(F_0\ge16\) has no late debit; at \(V=3\) its \(F_0\ge30\) pays the possible debit 14, leaving at least 16. This exceeds the original losses. If instead \(U>0\), the first added \(u\)-gap already pays, as follows.

In head 13 with \(D=7\) and \(U\ge1\), use \(b\) in gap zero in the first new \(u\)-gap. For fixed \(z\) at gap \(1\le k\le s\), the two actual root orders have five early \(v\)-positions in total. Each gives \(3k+8-k\) over the \(S\)-positions. At most \(k\) late \(v\)-positions per root order can lose \(2(8-k)\) each. Thus in units (1) the extra amount is at least \(40-22k+4k^2\). The other newly admitted groups are nonnegative, giving the full lower bound
\[
 Q_E/3\ \ge\ A(s,7)+\sum_{k=1}^{s}(40-22k+4k^2),\qquad s\ge1.
 \tag{7}
\]
For \(s=0\), true \(U\le Z\) makes \(z\)'s first late gap available. Taking \(b=0\) it contributes 24 at \(U=0\) by (2); the first late \(u\) contributes a further 30 there (three early \(v\)-positions times \(3+7\)). With the original 16 this gives 70. In particular the following absolute raw scores, now in units \(Q_E\), are lower bounds at \(D=7,U\ge1\):

| Relevant first-position \(V\) | 0 | 2 | 3 | 4 |
| ---: | ---: | ---: | ---: | ---: |
| bound | 210 | 90 | 108 | 204 |

These are donor lower bounds only. We have proved by actual layer changes that the complete list of nonpositive head-13 cap profiles is the following, with exact raw scores. All are at \(U=0,D=7,Z=V\).

| \((h_a,h_b,h_u,h_v,h_S,h_z)\) | \(Q_E\) |
| --- | ---: |
| \((0,0,0,2,7,2)\) | \(-12\) |
| \((0,0,0,3,7,3)\) | \(-24\) |
| \((0,4,0,3,7,3)\) | 0 |
| \((0,5,0,3,7,3)\) | \(-18\) |

There is no cutoff-grid sign test in this classification. The remaining arithmetic uses (4), the sign of successive late layers, the two exceptional integer values \(s=2,3\), and the explicit first-gap increments.

## 4. One genuine exterior witness pays the head-13 losses

Assume some exterior point does not wait for \(u\). Choose one \(W\) minimal among those exterior points, once for the full poset. An exterior predecessor of \(W\) would also fail to wait for \(u\), contradicting this minimality. Its core predecessors are contained in \(\{a,b,v\}\), since \(S,z\) both truly wait for \(u\). It is therefore incomparable to \(u,S,z\) (no exterior point can be below the head ideal). Fix a complete exterior word with \(W\) erased. The allowed restoration positions of this actual \(W\) are an initial segment, ending just before its first actual exterior successor if present. Its D9 budget allows at most seven positions, and at most six if \(W\) also does not wait for \(v\). In fact every exterior label ahead of its first successor is incomparable to it because it has no exterior predecessors.

If this erased word has no nonpositive restoration, its original sum is already positive. Otherwise some restoration has \(D=7\). The seven exterior letters before the first exterior successor of \(S\) consume the entire exterior incomparable budget of \(S\), because \(v,z\) are already incomparable to it within the head. Hence these seven include \(W\), and moving \(W\) to the first position keeps \(D=7\). The first position has \(U\ge1\), supplying (7). If \(W\) waits for \(v\), the first position has \(V=0\); its score at least 210 exceeds six other positions' total debit, at most \(6\cdot24\).

If \(W\) does not wait for \(v\), let \(j\) be \(V\) in the first position. In the erased word the initial run before the first exterior successor of \(v\) has length \(j-1\). Restoring \(W\) at or before the end of that run keeps \(V=j\); restoring it later gives \(V=j-1\). Since the allowed restoration positions are an initial segment, among the at most five positions after the first, at most \(j-1\) keep \(V=j\), and if any later position occurs it is preceded by all these early positions. Only \(j=2,3,4\) can then reach a negative line:

| First-position \(j\) | Donor bound | Other restorations' maximum debit |
| ---: | ---: | ---: |
| 2 | 90 | 12 |
| 3 | 108 | \(2\cdot24+3\cdot12=84\) |
| 4 | 204 | \(2\cdot24=48\) |

Thus the original score is strictly positive for each erased exterior word after summing its actual restorations. Every complete original extension belongs to exactly one such erased word and one restoration position. No negative score is hidden by taking means over different outside words.

## 5. True models demonstrating the limits of the method

In head 13 append the absolute complete masks \((3,7,135,431,943,1967,4079)\) to \((0,0,1,1,7,13)\). The first new label is \(W\), with \(D(W)=\{a,b\}\) and sole strict successor the final exterior point. The remaining six exterior labels form a true chain, so \(W\) has six restoration positions:

| Actual exterior position of \(W\) | \(N_E\) | \(N_E(vu)\) | \(N_E(Sz)\) | \(N_E(ub)\) | Raw score \(Q_E\) |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 724 | 272 | 240 | 188 | 108 |
| 2 | 496 | 152 | 170 | 188 | \(-24\) |
| 3 | 496 | 152 | 170 | 188 | \(-24\) |
| 4 | 331 | 116 | 90 | 130 | \(-12\) |
| 5 | 331 | 116 | 90 | 130 | \(-12\) |
| 6 | 331 | 116 | 90 | 130 | \(-12\) |
| Full original law | 2,709 | 924 | 850 | 954 | 24 |

The complete poset has width four and maximum incomparable degree nine; \(N(ba)=771\). This realizes the 24-unit residual of the worst true witness group. In contrast, append \((7,71,199,495,1007,2031,4079)\) instead. The exterior is a true chain all above \(u\), so there is no witness. This time \(N=496,\ N(ba)=136\), and hits for \(vu,Sz,ub\) are \(152,170,188\), giving \(Q=-24\). It is a genuine width-three D9 poset with strict \(b\)-minority. Thus head 13 cannot omit its witness just by summing the same three terms.

The former local 4,900/5,467/5,131 sign grids for heads 9/11/13 (15,498 in total) are not required by §§1–4. These were local mathematical cutoff obligations, not counts of original native reference identities. No original verifier is used in the above proof.

## 6. Frozen native applicability (not a grade change)

The source audit at research revision `4edf2c0d1a404b2586dcf736af24f190dc57fbcb` has the same mother set in each width: nonzero phase, mode 0, **114 distinct original keys and 116 complete reference aliases**. Restricting to true six-point ideals of the stated masks, with the required all-exterior-\(a\) condition and the one real witness in head 13, and checking all three reverse directions on the fixed literal, gives **36 whole original keys, each with one alias**, in each width. The source-matched directions follow from the actual literal orders \(b\prec_{\mathrm{lit}} u\prec_{\mathrm{lit}}v\) and \(z\prec_{\mathrm{lit}} S\); \(S\) is the selected true mark with complete predecessors \(\{a,b,u\}\). This test concerns the complete true ideal, not just a matching projected head. In the native head-13 matches the frozen real mark \(W\) (raw label 4) has \(D(W)=\{a,b\}\), hence is exterior to \(H\) and does not wait for \(u\). It supplies exactly the witness of §4, with no second witness assumed.

At that frozen grade checkpoint, 16 of the 36 were already paper; none was structured finite; 20 were unclassified, independently in both widths. The latter are the following original indexed cases (all mode 0, cid/r one-based):

| Phase | Exact source entries |
| --- | --- |
| 1 | cid2: r2, r3, r5, r6 |
| 3 | cid2 and cid3: r3, r5 each |
| 4 | cid2: r3, r4, r5 |
| 5 | cid2 and cid3: r3, r4, r5 each |
| 6 | cid2: r3, r4, r5 |

In these 20 entries, the counts of heads 9/11/13 are respectively \(9,6,5\) per width. The score is a fixed \(3:2:1\) proof replacement, not an assertion that the historical score values or individual banks remain equal. In the native strict-majority contradiction the three displayed inverse probabilities would all be strictly below \(1/3\), which positivity of the selected weighted sum forbids. Head 15 and the earlier phase-3 r2/r4 proofs are not part of this new source transfer. This note records mathematical and frozen-source applicability only; it does not change any official grade, index, or rate.
