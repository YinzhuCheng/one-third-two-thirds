# Decomposition at the first added label

## Counting identity

Let \(P\) be a finite poset partitioned into induced subposets \(B\) and \(H\). The base \(B\) need not be a lower ideal. Let \(A\) be a lower ideal of \(B\) contained in the strict predecessor set of each element of \(H\). Fix any real statistic \(F\) of the order induced on \(A\), and for any induced subposet \(J\) containing \(A\) write \(M_F(J)=\sum_{\lambda\in\mathcal L(J)}F(\lambda|_A)\).

For \(J\subseteq B\), call it admissible if \(A\subseteq J\) and \(J\) is a lower ideal of \(P\). Equivalently: it is a lower ideal in \(B\), and no point of \(J\) has a predecessor in \(H\). With \(S=B\setminus J\), let \(c(J)\) count the actual extensions of \(P[S\cup H]\) beginning in \(H\); set it to zero for every inadmissible \(J\). If \(H\) is empty, use the single term \(J=B\) of coefficient 1. Then
\[
M_F(P)=\sum_{J}c(J)M_F(J).
\]
For admissible \(J\) and nonempty \(H\), \(c(J)>0\) exactly when some minimal element of \(P[H]\) has no base predecessor in \(S\).

**Proof.** Cut each extension just before its first label in \(H\). The prefix is one of the admissible lower ideals. Conversely, any of its extensions can be concatenated with any of the counted suffixes, since there is no edge from suffix to prefix. The cut is unique, and the statistic stays wholly in the prefix. The first-label test follows by checking minimality in the remaining induced poset. In particular, two different statistics, such as \(1\) and \(\mathbf1_{x\prec y}\), use exactly the same coefficients.

The largest admissible \(J\) is \(B\setminus\{b\in B:\exists h\in H,\ h<b\}\). When \(H\) is nonempty this \(J\) has positive weight: a minimal label of \(P[H]\) cannot have a base predecessor above another label of \(H\). In the original no-back-edge case, it is \(B\) and its weight is \(|\mathcal L(P[H])|\). These facts often supply strictness without reviewing every ideal.

## Sign transfer, including negative terms

If all positive-weight \(M_F(J)\) have the required weak sign, the identity transfers it. Strictness needs a genuine positively weighted strict term.

More generally, fix a sign convention in which nonnegative is favorable. Assign each negatively scored prefix \(J_i\) to a positive prefix \(J_g\). Suppose the actual tail family for \(J_i\) maps into the actual tail family for \(J_g\) with at most \(r_i\) preimages per tail. Then \(c(J_i)\le r_i c(J_g)\). The one check per recipient is
\[
M_F(J_g)-\sum_{i:g(i)=g} r_i|M_F(J_i)|\ \ge 0.
\]
This transfers the sign, strictly if one such remaining strict surplus has positive weight. Different recipient families or different original early ideals cannot share a supposed reserve without an explicit bound. This is a consequence of the counting identity, not an additional counting rule.

### A legal-gap bound for deleting one suffix label

Let \(J\) and \(J\cup\{z\}\) be actual lower ideals, and hold a suffix family with a specified first label \(h\ne z\). Moving \(z\) to the end of the prefix is implemented on suffixes by deleting \(z\); it preserves the first label. The potential inverse images are obtained by inserting \(z\) after \(h\), before its first surviving strict successor, or before the end if there is no such successor. There is no remaining predecessor of \(z\) because the enlarged prefix is a lower ideal. In any nonempty source family, \(h\) is incomparable with \(z\): it precedes \(z\) in the source, and it cannot be a predecessor. The labels starting at \(h\) and ending just before the first successor are all incomparable with \(z\). Thus the inverse-image bound is at most the number of these real incomparable labels (and in D9 it is at most nine). Further genuine restrictions on the source may only reduce it.

This is the same counting step in two D377 applications. Moving \(C\) before the first real exterior point in the directed model \(T_0<C'\) preserves that exterior's identity and has bound nine. Deleting \(Q\) in the amended model below preserves the first added label \(C_3\) and improves the bound to \(4-k\) using the real chain count. The recipient margins differ; the gap-count argument is the same.

## Applications and the first losses of information

**Unequal releases, no base successors.** In the nested-release D377 model, fix the actual early set. The basis is mask-3071 ideal \(A\) plus a prefix of \(P_2<C<G_1<G_2\). The five \((Z,N(xy))\) are \((7992,3996),(15910,9314),(23312,14508),(28307,18203),(33302,21898)\). Every term has positive \(2Z-3N\); only the empty chain prefix ties \(2N-Z\). The nonempty full base is a positive-weight strict term. This proves the fixed bounds for the stated equal or nested releases, without a separate earliest-value integral for each number of labels.

**A real base successor.** When \(C_3<G_2\) or \(C_3<G_1\), do not retain any base label requiring early \(C_3\). The remaining base counts in those models are the earlier prefix counts, with repeats when a new full top label is appended. In both cases \(A\cup\{P_2\}\) is admissible and has positive weight when there is an early added label, with two strict margins \(2N-Z=2718\), \(2Z-3N=3878\).

**One release is removed.** Keep the true \(C_3<G_2\) and \(Q<G_2\), but remove \(Q<C_3\). Now the common ideal is \(A_0=A\setminus\{Q\}\). A true prefix \(A_0\cup\{P_2\}\) has counts \((4418,3268)\), with upper margin \(-968\), so checking every prefix separately no longer suffices. In the tail for a prefix that omits \(Q\), the first added label is necessarily \(C_3\); remove \(Q\) from the tail and put it in the corresponding base prefix instead. This is legal because \(Q\) needs no added label, and all its base predecessors are in \(A_0\). At fixed preserved chain length \(k\) the reverse inserts \(Q\) after the first added label and before \(C_1,C_2,G_2\) when present; there are at most \(4-k\) real gaps. At \(k=1,2,3\), the corresponding positive upper margins \(3878,3100,2005\) pay \((3\cdot968,2\cdot1095,1\cdot1095)\) once, leaving \(974,910,910\). All lower margins are nonnegative, with the positive-weight \(A\cup\{P_2\}\) term strict. This concerns every admissible true external continuation of the specified model, not all two-chain posets.

In all applications the first *actual exterior* split comes first. Within a fixed early ideal, genuine exterior suffix multiplicity is a common nonnegative multiplier; it cannot be replaced by equal averages across early ideals. Two chain lengths alone need not determine a given base word's multiplicity: with base antichain \(a,b,c\) and added \(z>a,b\), the words \(abc\) and \(acb\) have the same remaining lengths after \(a\), but give two placements and one placement. This is a loss of per-word information, not a failure of the signed sum.

### A boundary: a positive core need not control a continuation

In the amended D377 model, additionally remove \(Q<C_1\) and add \(W<Q\). In label order \((a,b,u,v,W,r,s,x,y,P_1,P_2,Q,C,C_1,G_1,G_2,C_2,C_3)\) the strict predecessor masks are
\[
(0,0,1,1,3,7,7,39,39,167,687,311,1983,1023,6143,155647,3071,2047).
\]
The core has \((Z,N(xy),2Z-3N)=(2467350,1638432,19404)\). However the true lower ideal of mask 24575 (labels 0 through 12 and label 14) has \((23657,15953,-545)\). Add a real exterior point \(E\) with that exact mask; it is above both \(P_2,Q\). The resulting true width-five D9 poset has \((8049149,5369671,-10715)\), so this fixed pair exceeds \(2/3\). A chain cover is \(a<u<r<x<P_1<P_2<G_1<G_2;\ b<W<C_3;\ v<C<E;\ s<C_1;\ y<Q<C_2\), and \(\{v,W,s,x,y\}\) is an antichain. Exact predecessor closure, degree and counts can be checked by the usual ideal recurrence. This is a failure of the original fixed comparison in the **neighboring** structure, not a counterexample to the decomposition, the earlier application, or the balance conjecture. The test demonstrates why the signs of the actual positive-weight parts matter even when the full marked core has a positive sign.

The first-added-label cut and the extension admitting real back-edges were supplied in the external D377 replies of 2026-12-14, *不同释放下界下的非负删尾计数* and *截点具有真实后继时的固定对证明*. This unified statement records their scope and the independently recalculated base margins. The earlier narrower formulation remains available at commit f9a253b5c1f5b1a7aed83c9d87e8e136678c3139. No external file is reproduced here, and no original key is promoted by this note.

## A replacement fixed pair on the failed D377 continuations

Keep the boundary model in the preceding section (masks \(Q=311,C_1=1023,C_3=2047,G_2=155647\)), or replace \(Q=311\) by \(Q=359\). The old comparison \(x,y\) fails in genuine examples, but \(1/2<\Pr(v<x)<3/5\) for every stated continuation. If instead \(Q=319,C_1=1015\) with the other masks fixed, we still have \(1/2<\Pr(v<x)<2/3\) although the strong upper bound can fail. In the first two cases, the [common-window calculation](CONDITIONAL_COMPARISON_AND_TRUE_MARGINAL.md) explains the new pair. The proof of all three cases uses the same counting identity in this note.

Fix the actual set \(I\) before the first exterior (or the entire marked ideal when there is no exterior) and keep its true exterior suffix factor. It contains \(P_2,Q\) because every exterior waits for them. In \(I\) cut at the first label from \(\{C,G_1,G_2,C_2,C_3\}\). These labels all wait for the set \(A\) of mask \(959\), which contains \(v,x\). For a nonempty cut suffix the first such label can only be \(C,C_2,C_3\). The prefix can add to \(A\) only \(s,P_2,Q,C_1\); it must contain \(P_2\) or both \(s,Q\), and if it contains \(C_1\) it contains \(s\). In the \(Q=359\) model, keeping \(Q\) also forces \(s\). If none of the distinguished labels is in \(I\), take the whole \(I\) as prefix; it includes \(P_2,Q\) and allows one additional mask 4079 only for \(Q=359\). These necessary conditions suffice to bound all actual prefixes without asserting each occurs with positive weight.

Each entry below follows by the ordinary ideal recurrence on the indicated induced prefix. Set \(L=2N(vx)-Z,\ U=3Z-5N(vx),\ V=2Z-3N(vx)\). In the first two models the displayed values are minima over whichever of the two allows the mask.

| Prefix mask | \(L\), first two | \(U\), first two | \(L\), third | \(V\), third |
|---|---:|---:|---:|---:|
|1983|117|−4|117|113|
|2047|778|264|778|1042|
|3071|572|1456|1530|136|
|4031|215|140|333|108|
|4095|1525|1880|2641|1286|
|10239|1165|594|865|2359|
|11263|959|1786|1617|1453|
|12287|3649|4260|5123|5098|
|4079|175|160|not allowed|not allowed|

The one bad prefix, 1983, has actual first added label \(C\). Move \(z=Q\) to the prefix when \(Q=311\), and \(z=s\) when \(Q=359\). In the latter case \(Q\) is already in \(I\) and needs \(s\), so the donor is available there also. Both enlarged prefixes are actual ideals. Moving \(z\) preserves the first label and gives at most seven inverse gaps, since the original tail has at most eight labels. The donor has score at least 140 and the sole possible debt is 4 per inverse, leaving \(140-7\cdot4=112\). This is exactly the legal-gap corollary, now for another fixed statistic and a different comparison. The third model needs no repayment since both columns for ordinary balance are strictly positive. The proof needs the actual exterior waits for \(P_2,Q\), not a new use of D9.

Source for this replacement calculation: the external proof shared 2026-12-14, *共同后继下的固定比较 \(v\prec x\)*. The marked-prefix counts and admissible first-label argument were independently checked. This application does not promote an original key.

## R11 TAIL: the first deep exterior point gives an exact mixture of induced prefixes

This is a full-law application of the first-added-label decomposition above. In a finite poset \(P\), let \(H\) be a true lower ideal. Write \(Q\) for the points outside \(H\) that are **not** above all of \(H\), and \(S=H\cup Q\). Among remaining points, \(B\) consists of those not above all of \(Q\), and \(C\) of those above all of \(S\). These are true comparisons in \(P\), not comparisons guessed from a named exterior word. The set \(S\) is a lower ideal: any outside point preceding some \(q\in Q\) must also miss a comparison from \(H\) needed by \(q\). No \(c\in C\) can precede a \(b\in B\), because then \(b\) would also be above \(S\).

If \(C\ne\varnothing\), cut an actual extension immediately **before the first label from \(C\)**. All of \(S\) has appeared; the additional prefix is some actual lower ideal \(U\) of the induced \(B\). For each such \(U\), write \(z_U=e(P[S\cup U])\), and let \(K_U\) count the extensions of the induced \((B\setminus U)\cup C\) whose first label is in \(C\) (\(K_U\) may be zero). The initial segment \(S\cup U\) is a true lower ideal, by the two preceding observations. Every extension of this prefix can be followed by every counted suffix. The inverse is the unique first-\(C\) cut. Crucially this is not a cut at the instant the **last** element of \(S\) is placed: that would impose an extra constraint on the last prefix label and destroy the unrestricted prefix count.

For any fixed vector of events measurable on the relative order of \(H\), let \(p_U\) be the vector of probabilities under the uniform extension law of the **induced prefix** \(P[S\cup U]\). Then the unconditioned full-law vector is exactly
\[
 p_P=\frac{\sum_U K_U z_U\,p_U}{\sum_U K_U z_U}.
\]
Thus one gets at most \(2^{|B|}\) induced probability vectors and the same original weights for every displayed coordinate. If \(C=\varnothing\), use the single prefix \(U=B\). At-most width bounds and D9 pass to the induced prefixes; **exact** width need not. A linear inequality for every positive-weight vector passes to the mixture (a strict term of positive weight gives strictness). Separate witnesses chosen differently in different projections or arbitrary convex weights are not thereby realizable in the original family.

For the two-point antichain \(B=\{\beta,\gamma\}\), write \(L_U=e(P[(B\setminus U)\cup C])\). When \(C\ne\varnothing\) the exact first-\(C\) coefficients are
\[
 K_\varnothing=L_\varnothing-L_{\{\beta\}}-L_{\{\gamma\}},\quad
 K_{\{\beta\}}=L_{\{\beta\}}-L_B,\quad
 K_{\{\gamma\}}=L_{\{\gamma\}}-L_B,\quad K_B=L_B .
\]
Deleting the first \(\beta\) or the first \(\gamma\) is exact because no \(C\) label is a predecessor of either and they are incomparable. Those two first-label classes are disjoint, so there is **no** added \(L_B\) in \(K_\varnothing\).

**Genuine examples and the fixed-exterior warning.** In physical zero-based labels use \(H=(0,0,1,1,3,3,7,23)\) and absolute masks 15,447 for the two labels in \(Q\). Take two incomparable points \(\beta,\gamma\) of mask 255. For the fixed coordinate \(5\prec7\), independently counted \((Z,N)\) on \(S,S+\beta,S+B\) are respectively \((1603,1126),(3344,2348),(10988,7720)\), all with true width four and maximum incomparable degree six. Their probabilities are all above \(2/3\), the smallest being \(587/836\); this warns against promising that some induced projection balances this prescribed pair. Add a single deep point of mask 1023 (above \(S\) but neither \(\beta\) nor \(\gamma\)); in the order \(\varnothing,\{\beta\},\{\gamma\},B\), one obtains \(L=(6,2,2,1)\), \(K=(2,1,1,1)\), and complete \((Z,N)=(20882,14668)\).

If one conditions on a **fixed true complete exterior order** \(E\), the first \(C\) also fixes the exact earlier exterior order in \(Q\cup U\). The prefix law is then conditioned accordingly, not the unrestricted \(p_U\) above. In the example without the deep point, true exterior orders \((8,10,9,11)\) and \((10,11,8,9)\) give \((1332,932)\) and \((409,290)\). Their respective ratios lie below and above all three unrestricted prefix ratios. This theorem concerns original-law reduction to true induced prefixes; it creates no native catalogue receipt.

### R12 TAIL: sharp first-\(C\) probabilities for two, three, and four symmetric border points

Use the exact R11 example on \(S=(0,0,1,1,3,3,7,23,15,447)\) in physical zero-based names 0 through 9. Here \(H\) is the first eight head labels, and the two extra names \(8,9\) form a chain. Let \(B\) consist of \(k\in\{2,3,4\}\) mutually incomparable points, each truly above exactly \(H\) among \(S\) and incomparable with both 8 and 9. Let \(C\) be above all of \(S\), with no point of \(C\) below any point of \(B\). In the full original law of a D9 poset in this family, the one fixed orientation \(5\prec7\) has the sharp intervals
\[
\begin{array}{c|c}
k & \text{sharp interval for }\Pr(5\prec7)\\ \hline
2 &[5452/7763,\ 1930/2747]\\
3 &[24898/35447,\ 5662/8053]\\
4 &[11098/15797,\ 7754/11021].
\end{array}
\]
No width bound on an arbitrary \(C\) is required. In particular these are not balance intervals: the values are above \(2/3\). The width-four and width-five realizations below show sharpness in those respective classes, not a catalogue grade.

**The exact per-\(C\)-order count.** Fix only the actual relative order \(\pi\) on \(C\), not a complete exterior word of the head. For a named \(b\in B\), let \(h_b\) count the \(C\) names before its first true successor (or the whole \(C\) order if no successor occurs). The D9 budget gives \(0\le h_b\le8-k\): there are already \(k-1\) other incomparable border points and the two incomparable labels 8 and 9. Sort these \(k\) cutoff values for the formula, retaining their labelled order of insertion (ties may use any fixed order). By the first-\(C\) split, let \(U\subseteq B\) be the early border points. The prefix law on \(S\cup U\) has the same exact tuple \(V_t=(Z,N_{57})\) for all \(U\) of size \(t\); a genuine ideal count gives
\[
 (V_0,V_1,V_2,V_3,V_4)
 =((1603,1126),(3344,2348),(10988,7720),(48318,33972),(264504,186096)).
\]
For the late complement \(L\), insert its labels in the prescribed nondecreasing cutoff order into **positive** \(C\) holes. Its \(j\)-th label has \(h_{L_j}+j-1\) fine slots: each of the \(j-1\) earlier insertions splits a permitted slot, since its own deadline was no larger. Reverse deletion gives the inverse, including all true same-hole orders. Consequently the exact multiplicities and conditional counts are
\[
 K_t(\pi)=\sum_{|L|=k-t}\prod_{j=1}^{k-t}(h_{L_j}+j-1),\qquad
 (Z,N)(\pi)=\sum_{t=0}^k K_t(\pi)V_t,\qquad K_k=1.
\]
When \(C\) is empty the all-zero tuple gives the same formula. Full original counts add these integers over all true \(\pi\), not equal averages of their ratios. The ratios of the \(V_t\)'s in each relevant list have a unique maximum at \(V_k\), and \(K_{k-1}=\sum h_b\); this proves the upper endpoint, with equality exactly when every actual \(\pi\) has all-zero cutoffs.

**Lower endpoint by multiaffine interpolation.** Let \(m=8-k\). The formulas for \(K_t\) on the sorted chamber define multiaffine polynomials on the whole artificial cube \([0,m]^k\): keep the chosen coordinate indices in every product. **Do not sort again at an off-chamber corner.** Such a corner is an evaluation of this fixed polynomial, not a cutoff model. Any cube value is a convex combination of its \(2^k\) corner values by repeated affine interpolation; then restrict to the sorted legal tuples. The three scaled integer lower-price polynomials and their lexicographically ordered corner values (coordinate levels \(0,m\)) are:
- \(k=2\): \((7763N-5452Z)/2=791K_0-1982K_1+11892K_2\). Values: \(11892,0,4746,21330\).
- \(k=3\): \((35447N-24898Z)/4=457K_0-7339K_1+17904K_2+295980K_3\). Values: \(295980,385500,348805,254850,316680,234150,208880,0\).
- \(k=4\): \((15797N-11098Z)/4=-668K_0-5089K_1+2004K_2+105630K_3+1073280K_4\). Values: \(1073280,1495800,1503816,1958400,1471120,1844280,1770872,1850400,1381680,1652040,1567944,1501920,1421760,1231560,1023288,0\).

All corner values are nonnegative and each list has just one zero. Therefore the lower equality tuple is respectively \((0,6)\), \((5,5,5)\), and \((4,4,4,4)\); for the full law equality requires that tuple on every actual \(C\) order. Only 4 / 8 / 16 explicit arithmetic values carry the paper step, not a scan of 28 / 56 / 70 cutoff profiles. In particular the three-coordinate proof reduces the 56 sorted profiles to eight evaluations of the fixed polynomial, including its artificial corners.

**True attainable endpoints.** For any permitted named deadline tuple take a true \(C\) chain of length \(\max h_b\), above \(S\), making its \(i\)-th point wait also for \(b\) exactly when \(i>h_b\). This relation is closed along the chain and realizes those deadlines. \(S\)'s degrees are unchanged on adding \(C\); each border point respects the stated D9 budget, and each chain point misses at most \(k\) true border labels. A chain point is above \(S\), hence an antichain involving it has at most \(k+1\) labels. The base \(S\cup B\) has width \(\max(4,k+1)\), so these actual models have width four for \(k=2,3\) and width five for \(k=4\); in fact \(B\) and label 8 already forbid W4 for \(k=4\) in any \(C\). The following complete absolute tail masks, appended after \(S\), furnish the lower equality models:
- \(k=2\): \((255,255,2047,6143,14335,30719,63487,129023)\), \((Z,N)=(31052,21808)\).
- \(k=3\): \((255,255,255,1023,9215,25599,58367,123903)\), \((850728,597552)\).
- \(k=4\): \((255,255,255,255,1023,17407,50175,115711)\), \((5307792,3728928)\).

These all have true maximum incomparable degree nine. For the upper equality models use no \(C\), i.e. \(k\) points of mask 255 alone after \(S\); their original tuples are \(V_k\), with maximum degrees 6, 7, 8 respectively. If exact width five is wanted for \(k=2,3\), put a true common five-element antichain above the entire model. It multiplies both original counts by \(5!\) without changing the comparison or violating D9. It does not enlarge the claimed family of original catalogue keys.

### R13 ASYM-TAIL: exact unequal fringe and its two sharp endpoints

Keep the true ordered names and the first-\(C\) cut above. Here \(S=(0,0,1,1,3,3,7,23,15,447)\), and the three pairwise incomparable fringe names \((\beta,\gamma,\delta)\) have true strict support masks \((511,255,255)\), respectively, from \(S\). Thus \(\beta\) waits for the first name outside the old eight-head set but not the second, whereas \(\gamma,\delta\) wait for neither; their true supports are not all identical. All of \(C\) truly waits for \(S\), and no \(C\) member precedes a fringe name. Work in D9 (no width bound needed for the inequality). For the same fixed comparison \(5<7\), the sharp interval is
\[
 [38878/55427,\;37246/53033].
\]
These numbers concern this orientation only, not a balanced-pair conclusion.

Fix the actual order within \(C\), and **not** the complete exterior order. Let the fringe deadlines in these \(C\) holes be \(h_\beta,h_\gamma,h_\delta\), bounded by \(6,5,5\) after paying their true base misses \(3,4,4\), respectively. Under one fixed relative order of the deadlines, an early subset \(U\) contributes the head moment \((Z_U,N_U)\) times \(\prod_{j=1}^{|B\setminus U|}(h_{\ell_j}+j-1)\); the late named complement \((\ell_j)\) follows that fixed relative order. This is the genuine fine-hole insertion product of the preceding section, and includes the extra orders at a tied actual gap. Because \(\beta\) differs from the other two, use the eight full moments rather than averaging by size. In subset-bit order for \(\beta,\gamma,\delta\) the moments are
\[
 (1603,1126),(2935,2058),(3344,2348),(9352,6560),
 (3344,2348),(9352,6560),(10988,7720),(40138,28172).
\]
They are exact true ideals of the induced head \(S\cup U\) counted by the standard linear-extension recurrence.

The equal \(\gamma,\delta\) head supports and paired subset moments allow \(h_\gamma\le h_\delta\). The actual chambers have orders \(\beta\gamma\delta,\gamma\beta\delta,\gamma\delta\beta\); a true tie gives the same product on either ordering of the tied names. In each chamber extend its polynomial to the full rectangular box \([0,6]\times[0,5]\times[0,5]\), **retaining that chamber's index order** in every late subset even at points outside the chamber. Both \(55427N-38878Z\) and \(37246Z-53033N\) are multiaffine on this extension. At the eight box corners in order \(000,005,050,055,600,605,650,655\) the two prices are:

| Fixed index order | Lower price | Upper price |
|---|---|---|
| \(\beta\gamma\delta\) | 1004280, 1074600, 883780, 0, 7921320, 14709600, 17199820, 36439200 | 934272, 3074832, 3950312, 10468272, 231840, 2952000, 3532880, 9157440 |
| \(\gamma\beta\delta\) | 1004280, 1074600, 2450280, 3800700, 6041520, 10148760, 16886520, 35679060 | 934272, 3074832, 3997812, 10270272, 174840, 3189600, 3523380, 9197040 |
| \(\gamma\delta\beta\) | 1004280, 1747420, 2450280, 6707720, 5234136, 10014196, 13398096, 35097656 | 934272, 3220532, 3997812, 10170472, 0, 3160460, 3643140, 9217000 |

Ordinary coordinate-wise interpolation across the full box, followed by restriction to the actual chamber, proves both signs. These are 24 fixed arithmetic corners, not a survey of legal cutoff profiles; artificial corners are **not** reordered or interpreted as realized posets. No principle about checking only the vertices of a generally ordered simplex is used.

The unique ordered fixed-\(C\) lower and upper deadline vectors are \((0,5,5)\) and \((6,0,0)\). After \(S\) and the three fringe names, the true absolute tails `(2047,10239,26623,59391,124927)` and `(7167,15359,31743,64511,130047,261119)` give those respective vectors, W4 D9, and original raw \((Z,N)=(221708,155512)/(106066,74492)\). These are true sharp realizations. Summing any other model's fixed-\(C\) raw counts, weighted by their \(Z\), preserves the interval in the whole original law. No native grade changes.

### R14 TWO-PLUS-TWO: a paper lower endpoint and a 96-corner upper certificate

Keep \(S=(0,0,1,1,3,3,7,23,15,447)\) and the true first-\(C\) dissolution. The four fringe names are a true antichain; the two \(\beta\) names have complete \(S\) support 511 and the two \(\gamma\) names support 255. Thus the \(\beta\) names wait for the first \(S\) tail point but the \(\gamma\) names do not. Every true \(C\) name is above all \(S\), and none precedes a fringe name. Within each type sort the true fixed-\(C\)-order deadlines \(b_1,b_2\le5\) and \(g_1,g_2\le4\), from the respective D9 base misses \(4,5\). Then for the same oriented \(5<7\) the full original law has sharp band
\[
     [113918/162487,\;40451/57619].
\]
This is not a fixed-pair balance claim. True sharp realizations have exact width five; the proof does not restrict the width of arbitrary \(C\).

**Exact type moments, not pooled hats.** For early subset \(U\) and late complement ordered by actual caps, use \(\prod_j(h_{\ell_j}+j-1)(Z_U,N_U)\) from the preceding first-\(C\) cut. The two equal-support names of each type make \(V_U\) depend on \(i=\#\beta\) and \(j=\#\gamma\) in \(U\). The rows below list \((Z,N;162487N-113918Z)\) for \(j=0,1,2\):
\[
\begin{array}{c|rrr}
i=0&(1603,1126;349808)&(3344,2348;577684)&(10988,7720;2668656)\\
i=1&(2935,2058;48916)&(9352,6560;553584)&(40138,28172;5143080)\\
i=2&(8534,5980;-503952)&(36048,25272;-144600)&(190884,133896;11235840).
\end{array}
\]
The moments come from the true induced-prefix ideal recursion. Do not merge across types: genuine hats \((0,4,0,0)\) versus \((0,0,0,4)\) share one unlabelled multiset but give raw whole \((351436,246584)\) versus \((335076,234984)\).

**Paper lower endpoint.** Within a fixed merge chamber the omitted-name product is multiaffine; all other factors of a coordinate derivative are nonnegative. Lower-price coefficients for early subsets omitting a \(\beta\) are positive by the \(i=0,1\) rows, with a strictly positive singleton-omission term. The polynomial values on adjacent genuine chambers agree at ties because the product uses the same sorted multiset of retained deadlines. Thus we can decrease both \(\beta\) deadlines to zero through the chambers to minimize the lower price. At \(b_1=b_2=0\), any late-\(\beta\) term vanishes, and the \(i=2,j<2\) coefficients are negative; increasing both \(\gamma\) deadlines strictly decreases the price by the same singleton-omission observation. The unique ordered lower tuple is \((0,0,4,4)\) with price zero. Weak versions of these coefficient signs ensure an endpoint is attained but need not ensure uniqueness.

**Structured finite upper endpoint.** Use \(40451 Z-57619N\). For each of the six merge orders \(BBGG,BGBG,BGGB,GBBG,GBGB,GGBB\), keep that index order in the late products while extending the polynomial to \([0,5]^2\times[0,4]^2\). The sixteen rectangle vertices in each chamber's extension give minimum upper prices
\[
 178360,\ 389745,\ 236910,\ 1895040,\ 841180,\ 0
\]
in the displayed order. The unique zero is \(GGBB\) at \((5,5,0,0)\). This is a check of **96 fixed arithmetic corners**, not 315 live hats, and no artificial corner is assumed to be ordered or realizable. Coordinate interpolation proves the upper bound on the true chamber. Together the paper lower bound and the finite upper bound give the band even after mixing real \(C\) orders with their original \(Z\) weights.

**Truth and a cross-type boundary.** Realize any of the \(315=\binom72\binom62\) sorted integer tuples by a \(C\)-chain of length the largest cap, each chain point above all \(S\) and all earlier chain points and above fringe \(i\) exactly when its index is larger than the cap of \(i\). This is truly D9 by the base budgets, and width exactly five: the second \(S\) tail point and all four fringe points are an antichain, and any antichain using the new chain contains no \(S\) and at most one chain name. The actual sharp absolute tails after \(S+B\) are `(4095,20479,53247,118783)` and `(13311,29695,62463,127999,259071)`, giving \((649948,455672)\) and \((921904,647216)\). A different actual target \(1<3\) attains \(3983616/4792452=47424/57053\) at tuple \((4,4,4,4)\) (absolute tail `(1023,17407,50175,115711)`), strictly below its four pure-type corners. Hence absent the sufficient sign pattern we must not replace the two-type chamber check by pure-type saturation.

**Single-type endpoint lemma (separate from the proof above).** After reducing to one type with integer cap \(M\), a linear form in the late-subset moments \(m_k=\sum_{i_1<\cdots<i_k}\prod_j(g_{i_j}+j-1)\) need only use the \(s+1\) truly sorted corners. Indeed
\[
 \prod_{j=1}^{s}(x+g_j+j-1)
 =\sum_{k=0}^{s}m_k x^{\overline{s-k}},
\]
where the bar means the rising factorial. This follows by splitting for each \(k\) the last factor into \(x+s-1-k\) and \(g_s+k\). Multiaffinity first reduces to artificial corners of a fixed index order. On any adjacent inverted \((M,0)\) there, its local polynomial is
\[
 (X+M)(X+1)
 =\left(1-\frac{2}{M+1}\right)X(X+M+1)
  +\frac{X(X+1)+(X+M)(X+M+1)}{M+1}.
\]
For \(M\ge1\) this is a convex mixture of the \(01,00,11\) factors without altering the other factors. Any linear form in the \(m_k\) inherits the mixture. A minimizing artificial corner with fewest saturated coordinates cannot have an inversion, since its \(00\) counterpart would also be a minimizer with fewer. The case \(M=0\) is trivial. This argument is for one type only and does not invalidate the real two-type countercontrol. No native catalogue change.

### R15 UPPER: retire the 96 two-plus-two upper corners; two adjacent type splits

Keep \(S=(0,0,1,1,3,3,7,23,15,447)\) and the genuine four-point border antichain \(B\), with type \(\beta\) support 511 (misses head 9), and type \(\gamma\) support 255 (misses 8 and 9). The deeper actual set \(C\) waits for all \(S\), and no \(C\) is below a border name. Fix only the true relative order of \(C\), without fixing a complete exterior word. The first genuine \(C\) cut from above gives the exact full count, since for any early subset \(U\subseteq B\) the late named complement in nondecreasing cutoff order has weight \(\prod_i(h_i+i-1)\), preserving every labelled ordering in a shared hole. If \(C\) is empty all hats are zero. D9 gives \(b_i\le5\) for \(\beta\) and \(g_j\le4\) for \(\gamma\). The proof uses these true cap bounds, not a width filter on \(C\). The exact original law is the \(Z\)-weighted sum over all real \(C\) orders. The comparison throughout is the original physical \(5\prec7\), not a balance statement.

Write \(V_{ij}=(Z_{ij},N_{ij})\) for the induced \(S\) plus \(i\) early true \(\beta\)'s and \(j\) early true \(\gamma\)'s. Same-type names share genuine supports, so this cannot identify unlike types. The useful head moments, reproducible by the head ideal recurrence, are:
\[
\begin{array}{c|rrrr}
 &j=0&j=1&j=2&j=3\\
i=0&(1603,1126)&(3344,2348)&(10988,7720)&(48318,33972)\\
i=1&(2935,2058)&(9352,6560)&(40138,28172)&(215424,151296)\\
i=2&(8534,5980)&(36048,25272)&(190884,133896)&-\\
i=3&(33594,23532)&(176160,123456)&-&-
\end{array}
\]
An upper price \(F=q_0^{\rm num} Z-q_0^{\rm den}N\) is \(\sum_U D_{ij}\prod(h_i+i-1)\), with \(D_{ij}=q_0^{\rm num}Z_{ij}-q_0^{\rm den}N_{ij}\). For each fixed real merge order of the type-sorted hats the polynomial is multiaffine, and the two adjoining polynomials agree at a tie because the restricted late subset sees the same sorted sequence of values. Artificial rectangle vertices are always evaluated with the chamber’s chosen label order, not sorted after substitution.

**Two \(\beta\), two \(\gamma\), upper \(40451/57619\).** The three negative \(D\)'s are exactly the \(i=0\) row \((-36041,-21268,-343092)\); both other rows are \((143783,317112,379770)\) and \((647214,2030280,6495060)\). Fix either \(g_k\) in any physical chamber and differentiate. The contribution with the other \(\gamma\) early is at least \(2030280-42\cdot21268=1137024\): the only negative term has two retained beta factors bounded by \(6\) and \(7\). For the other-\(\gamma\)-late terms let \(x_1,x_2,y\) be the three retained factors in the all-late word for \(\beta_1,\beta_2,\gamma'\) respectively, including their full late-set indices, and put \(e_i=[\beta_i\text{ lies before }\gamma']\). With \(A=647214,B'=143783,C'=-36041\), the remaining derivative is exactly
\[
G=A(y-e_1-e_2)+B'\bigl(x_1(y-e_2)+(x_2-1)(y-e_1)\bigr)+C'x_1x_2y.
\]
It is nonnegative in all three positions of \(\gamma'\). If it lies first, use \(x_1\in[0,7],x_2\in[1,8]\); the bilinear bracket \(G/y\) has rectangle minimum 641880, interpreting the result as \(G=0\) if \(y=0\). In the middle, \(x_1\le\min(5,y-1),x_2\le8\). For \(1\le y\le2\), the potentially negative combination is bounded by \(G\ge358124(y-1)\); for \(y\ge2\), \(2G/y\) is bounded below by \(A+2B'x_1+B'(x_2-1)+2C'x_1x_2\) with positive rectangle minimum208245. If \(\gamma'\) lies last, \(x_1\le\min(5,y-2),x_2\le\min(6,y-1)\). For \(2\le y\le3\), use \(G\ge430968(y-2)\); for \(y\ge3\), \(3G/y\ge A+2B'(x_1+x_2-1)+3C'x_1x_2\) with positive rectangle minimum279184. These are explicit small bilinear inequalities, not the former 96 four-variable corner checks. The unchanged \(i=2\) payment makes every derivative in \(g_k\) strictly positive.

Lower both \(\gamma\) hats to zero through the true chamber walls. The remaining price is \(6495060+379770(b_1+b_2)-343092 b_1(b_2+1)\). It is affine in \(b_1\in[0,b_2]\); the diagonal is concave, and \(b_1=0\) is affine. Hence the only endpoint values needed are \(6495060,8393910,0\) at \((0,0),(0,5),(5,5)\); the unique zero is \((5,5;0,0)\), and the legacy 96-corner upper sign is no longer required. The earlier paper lower endpoint is unchanged. No analogous monotonicity is asserted for a beta coordinate: the **same labelled \(b_2\)** has slope \(+379770\) when \(b_1=0\) and \(-992598\) when \(b_1=4\) at \(g=(0,0)\). Actual same-length chain witnesses are tails \(16383\to14335\) with \((Z,N)\) changing from \((190884,133896)\) to \((231022,162068)\), and common prefix \((13311,29695,62463,127999)\) with final \(262143\to260095\), changing \((731748,513672)\) to \((815838,572724)\). Each changes just the true wait for the second beta in that last C, remains genuine width5 and D9, and changes the coordinate by one.

**Three \(\beta\), one \(\gamma\), upper \(5395/7689\).** For this price the \(D\) rows in \(j=0,1\) order are \((-9629,-12892),(10363,14200),(60710,162552),(302082,1130016)\). For a fixed merge define \(x_i=b_i+[\beta_i\text{ lies after }\gamma]\); differentiating the exact subset sum gives
\[
\partial_g F=D_{30}+D_{20}\sum_i x_i+D_{10}\sum_{i<j}x_i(x_j+1)+D_{00}x_1(x_2+1)(x_3+2).
\]
Where any beta precedes gamma, ordered physical labels yield \(x_1\le4,x_2,x_3\le6\). The eight fixed arithmetic rectangle values on \([0,4]\times[0,6]^2\) have minimum \(132120>0\), with no sorting of the formal corner variables. Lowering gamma to the gamma-first chamber therefore cannot increase \(F\). Inside it gamma is affine, so endpoints 0 and 4 suffice algebraically before restricting back to the true cutoff order. It is essential not to force gamma to 0 here: at beta hats \((5,5,5)\) the true slope is \(-534744\); the endpoint-0 truth has \((2260800,1586016)\) while the endpoint-4 truth is sharp.

At either gamma endpoint use the same-type convex reduction: for adjacent beta hats \((M,0)\) of an artificial corner, the two late factors have product \((M+r)(r+1)\) for the common index shift \(r\) from earlier retained labels, and the sum over the two single-retained terms is \(M+2r\). Both equal the same convex blend of the \((0,M),(0,0),(M,M)\) expressions, with weights \((M-1,1,1)/(M+1)\), independent of \(r\); the zero-retained term is unchanged. Thus all required linear forms obey the blend even when early selections and a retained gamma vary the shift. Among minimizing artificial vertices select one with the fewest \(M\)'s; a 10 inversion would allow the 00 vertex with positive weight and fewer \(M\)'s. It is sorted. The four sorted beta rows \(000,005,055,555\), at gamma 0, are \(1130016,1942776,3181536,2138976\); at gamma 4 they are \(3084480,5140800,7711200,0\). No unsorted zero is possible, since its inverted pair could be replaced by 00 without increasing a nonnegative price and would lead to a sorted zero with fewer than three fives. This gives the unique real equality point \((5,5,5;4)\) and a strictly smaller upper endpoint than \(40451/57619\).

**One \(\beta\), three \(\gamma\), upper \(53526/76169\).** For this price the \(D\) rows are \((35884,146132,119008,-1344000)\) and \((343008,906512,2593520,6720000)\). The sole negative term has all three gamma early, so no \(g_j\) occurs in it. Every \(g_j\) derivative has positive contributions (including the singleton-late term), hence the minimum requires all \(g_j=0\). The remaining price is \(1344000(5-b_1)\) with unique zero \((5;0,0,0)\). Already the true empty-\(C\) model has \((215424,151296)\), beyond the \(2+2\) upper endpoint, so the earlier endpoint cannot transfer to this type split.

**True sharp calibrations.** Append to the corresponding \(S\cup B\) the C chain with absolute masks \((13311,29695,62463,127999,259071)\), \((1023,17407,50175,115711,254975)\), or \((15359,31743,64511,130047,261119)\), for splits \(2+2,3+1,1+3\) respectively. These are true width5, maximum degree9, with full \((Z,N)\) equal to \((921904,647216)\), \((6643296,4661280)\), and \((457014,321156)\). The five-point antichain is head 9 plus the four border names; with a true chain \(C\) every antichain meeting \(C\) has at most five names, and in \(S\cup B\) an antichain containing any border name uses at most one of the two chained late S-names in addition to the border. Each fixed-C equality characterization passes to a whole-law equality only when all actual C orders attain the same specified hat pattern. This replaces the specified upper check only; no native width entry is reclassified.

### R16 FIXED-PAIR: the original comparison \(3\prec4\) for four mixed border names

Use exactly the same true \(S=(0,0,1,1,3,3,7,23,15,447)\), border antichain and first-real-\(C\) cut as R15. There are \(k\in\{1,2,3\}\) real \(\beta\)'s of support 511 and \(4-k\) real \(\gamma\)'s of support 255; \(C\) is truly above all \(S\) and no \(C\) is below a border point. Work under D9, with no additional width constraint; \(\beta\) caps are at most 5 and \(\gamma\) caps at most 4. Fix the genuine order of \(C\) only. The exact positive-hole restoration weight for a late complement \(W\) is \(M(W)=\prod_r(d_r+r-1)\) in its sorted actual caps, including all orders in a shared hole; \(M(\varnothing)=1\). Let \(Z,N\) count all restored words and the original named \(3\prec4\) hits. The exact original-law fixed comparison satisfies
\[
  5/12<\Pr_P(3\prec4)\le7997/13752<7/12 .
\]
The upper endpoint is truly sharp. The bounds concern this fixed pair, not the different R15 comparison \(5\prec7\), and not a native grade.

**Induced head counts and a signed deletion comparison.** For \(i,j\) early border names of the two types let \((z_{ij},n_{ij})\) be the actual induced counts. The true-head ideal recursion gives the following thirteen possible rows; none assumes that \(i\) or \(j\) is chosen independently of their actual cuts.
\[
\begin{array}{c|rrrr}
 &j=0&j=1&j=2&j=3\\
i=0&(1603,940)&(3344,1897)&(10988,6062)&(48318,26052)\\
i=1&(2935,1720)&(9352,5354)&(40138,22512)&(215424,118680)\\
i=2&(8534,5000)&(36048,20742)&(190884,108060)&-\\
i=3&(33594,19680)&(176160,101688)&-&-
\end{array}
\]
For each fixed actual \(C\) order, \(12N-5Z\) is a sum with all thirteen coefficients at least3265 and with the fully early term at weight1, hence strictly positive. For the opposite price \(7Z-12N\), only \(j=0\) is negative: \((-59,-95,-262,-1002)\). Pair each early subset consisting of \(i\) beta names with its union with a fixed maximal-cap gamma \(\gamma_*\). If \(W\) is its original late complement, \(m=|W|=4-i\), and the removed gamma has cap \(g\) and index \(p\) in the sorted \(W\), then on positive products
\[
\frac{M(W)}{M(W\setminus\{\gamma_*\})}
=(g+p-1)\prod_{r=p+1}^m\frac{d_r+r-1}{d_r+r-2}\ \le\ g+m-1\ \le\ 7-i.
\]
The inequality telescopes since \(d_r\ge g\). If the removed gamma has cap zero then \(M(W)=0\); if a retained name of cap zero makes the denominator zero, both sides are zero. Thus this is a product inequality, never a \(0/0\) operation. The paired coefficients on the surviving weight are at least \(231,646,2122,8856\) respectively. Pairs do not overlap. If \(k\le2\) the fully early term \(i=k,j\ge2\) remains untouched and positive; for \(k=3\) it is the positive-weight mate for \(i=k\). This proves both strict endpoints for every actual \(C\) word.

**Unified sharp upper sign.** Apply the same count to \(D_{ij}=7997z_{ij}-13752n_{ij}\), with negative \(j=0\) row \((-107689,-182245,-513602,-1988142)\). If \(g_{\max}\le3\), the same deletion costs at most \(6-i\) times the positive mate; paired residuals are \(8290,248511,977464,4373718\), giving strict sign via the same positive full-prefix term. If \(g_{\max}=4,k\le2\), for \(i\ge1\) the weaker \(7-i\) bound leaves positive residuals \(66266,463862\) (the third analogous residual is \(2385576\)). For the \(i=0\) debt use two distinct gamma singletons as mates: deleting the smaller cap leaves a componentwise no-smaller sorted list than deleting the largest, so both weights dominate that of deleting \(\gamma_*\). The net residual is at least \(2\cdot654424-7\cdot107689=555025\) on that weight. The full early term remains untouched and gives strictness.

For \(k=3,g=4\), let a differentiated beta cap exceed 4. In any actual merge chamber its rank \(q\) in the late set is later than the gamma rank \(p\), **without assuming it is last among the beta names**. Use the same disjoint pair, only for subsets omitting the differentiated beta. The derivative is the same product with that beta factor stripped; in the telescope the \(q\)-factor is skipped. The ratio of the two derivative products is bounded by
\[
  (m+3)(q+2)/(q+3)\ \le\ m+2=6-i.
\]
If a retained zero has zero weight, use the cleared product inequality, as above. The first residuals therefore pay the derivative debt; the pair with the other two beta names early has mate derivative1 and strictly positive residual. Adjacent merge polynomials have the same values at true ties. Thus every beta above 4 can be moved down to 4 without increasing the upper price, strictly if any move occurs. This is the required replacement for the old four merge blocks times eight artificial rectangle corners.

In the remaining true sorted chamber \(b_1\le b_2\le b_3\le4\), the exact price divided by 33133 is
\[
 -3b_1(b_2+1)(b_3+2)+2\sum_{i<j}b_i(b_j+1)+14\sum_i b_i+72 .
\]
It is affine in \(b_1\); at \(b_1=0\) it is positive. At \(b_1=b_2\) it is strictly concave in \(b_2\), with leading coefficient \(-3b_3-4\), and the endpoints are \(b_2=0\) (positive) and \(b_2=b_3=z\), giving \(3(4-z)(z+2)(z+3)\). The unique zero is \((b_1,b_2,b_3;g)=(4,4,4;4)\). Equality on the full original law requires \(k=3\) and this cap pattern in **each** actual \(C\) order, by the positive raw \(Z\)-weights.

**Keep the separate type extrema in their actual proof grades.** The paper proof does not compare ratios across different \(j\) mixtures. The individual maxima for \(k=1,2\) remain finite, respectively \(59519/104444\) and \(32873/57053\) on 210 and 315 sorted profiles. The \(k=3\) upper value above is paper; its 280-row replay is only a check of that upper sign. The three type-specific lower endpoints remain finite from these same profile counts: \(41490/76169,\ 32190/57619,\ 17959/31400\), at all beta hats5 and all gamma hats0. An exact replay loops over the two nondecreasing cap lists and all \(U\subseteq B\), accumulates \((Z,N)=\sum_U M(B\setminus U)(z_{ij},n_{ij})\), and compares rational ratios by integer cross-products. Every sorted profile in this family can be realized by a true \(C\)-chain whose \(r\)-th point waits for all \(S\), all earlier \(C\)'s, and each border name iff its cap is \(<r\); the antichain \(9\) together with \(B\) gives actual width5, and the caps give real D9. For the three sharp upper rows the same chain \((1023,17407,50175,115711)\) gives \((Z,N)=(5013312,2856912),(4792452,2761332),(4620672,2686992)\) as \(k=1,2,3\). The true no-gamma case with \(C=\varnothing\) has width5, degree6, raw \((166344,97440)\), ratio \(140/239>7/12\); it is outside the mixed hypothesis, not a balanced-pair conjecture counterexample. No catalogue change.

### R17 PURE: complete the four-border type menu and allow one true deep miss of head 6

Use the same real base \(S=(0,0,1,1,3,3,7,23,15,447)\), four-point border antichain \(B\), and physical labels as the preceding first-\(C\) results. In the pure cases \(B\) all have support 511 (\(\beta\)) or all support 255 (\(\gamma\)); initially \(C\) truly waits for all \(S\) and no \(C\) precedes \(B\). Fix the actual complete relative order of \(C\) alone. For sorted named cutoffs \(d_1\le\cdots\le d_4\), put
\[
 \Phi_x(d)=\prod_{j=1}^4(x+d_j+j-1).
\]
Here \(x\) is the actual number of eligible base holes before the first C and each \(d_j\) is the number of actual C names before the first true successor of that border point (full C length if absent). The product follows by restoring the border names in nondecreasing cutoff order: each earlier restored comparable-free border name contributes one legal fine slot inside the new name's true window. Thus all physical same-slot orders are included. With C empty use zero hats. D9 gives \(d_j\le5\) for \(\beta\) and \(\le4\) for \(\gamma\). These bounds suffice without first assuming width of \(C\).

**Pure beta, choose \(6\prec8\).** Separate real \(S\) words by the order of 6 and the late S-name 9. If \(6\prec9\), head9 is last in \(S\), and the borders (which wait for all \(S\) except 9) have two base holes, on either side of 9. Its exact \(S\) moment is \(Z=1332,N_{68}=794\). If \(9\prec6\), head6 is last and there is just the one base hole after it; the exact count is271 and \(N_{68}=0\) since \(8\prec9\). The exact fixed-C counts are \(Z=1332\Phi_2+271\Phi_1,\ N_{68}=794\Phi_2\). Every factor of \(\Phi_1/\Phi_2\) increases with its named \(d_j\), so the ratio for \(6\prec8\) strictly decreases coordinatewise. The sharp pure-type band is \([3970/7473,3970/6931]\), at all hats5 and all hats0. The counts can be reproduced directly by the head ideal recurrence, adding a hit when the right endpoint is appended with its fixed left endpoint already present.

**Pure gamma, choose \(3\prec4\).** Now all borders wait for the first eight head names. The possible numbers of eligible base holes are \(x=1,2,3\) according as zero, one, or two of the real chain \(8<9\) lie after the last of those eight. The true \(S\) moments \((Z,N_{34})\) are respectively \((271,160),(923,603),(409,177)\); the original counts are their sums weighted by \(\Phi_1,\Phi_2,\Phi_3\). Fix any physical sorted coordinate \(d_j\) in a chamber and let \(K_x\) be the product of the three other factors of \(\Phi_x\). The numerator of the derivative of the ratio is
\[
 -15733 K_1K_2+34946K_1K_3+83256K_2K_3>0
\]
because \(K_3\ge K_2\) and all three products of factors are positive. Agreeing products on named ties allow this monotonicity along an ordered path to either constant endpoint. Thus the exact band is \([5830/11021,8882/15797]\), at all hats0 and all hats4. It needs neither an ordered-simplex interpolation claim nor a cutoff table. For both pure families the constant caps realize whole-law sharpness by the true chain with the \(r\)-th C above all \(S\), earlier C and the borders with \(d_j<r\); empty C realizes cap0. Those extremizers are true width5/D9. Together with [R16 mixed types](https://github.com/YinzhuCheng/one-third-two-thirds/blob/5a38328947283e2bb3c1edc1e0145347e880817c/research/d9/FIRST_ADDED_LABEL_SUFFIX_DECOMPOSITION.md#L244-L283) (keep \(3\prec4\)), this selects a single named comparison with both strict \(5/12\) clearances from 0 and 1 for each possible type count.

**Pure beta with exactly one deep leak.** Continue to disallow \(C<B\); exactly one true \(e\in C\) waits for \(S\setminus\{6\}\) but not6 (its head support is959), and every ordinary C waits for all \(S\). The missing6 makes \(e\) minimal in \(C\); it is also incomparable with every true beta since beta itself waits for 6. Fix a complete real C order. If \(e\) is not the first C, the first ordinary C forces all \(S\) before it and the ordinary \(\Phi_1/\Phi_2\) count applies. If \(e\) starts, the \(6\prec e\) stratum contributes those same two ordinary terms. In the \(e\prec6\) stratum all other nine S names lie before \(e\); 6 is forced immediately after \(e\) since the remaining beta and ordinary deeper names wait for it, and \(S\setminus\{6\}\) has271 head words. In these extra words both compared 6/8 and 7/8 contributions are as follows: \(N_{68}=0\), and \(N_{78}=129\) in the 271 real core words. The restoration weight is \(\Phi_0\) because there is no usable base hole for a beta before the real first \(e\); \(6\) at the first positive hole is before every beta intrahole. Thus for each e-first \(C\) word add \((271,0,129)\Phi_0\) to the ordinary counts \((1332,794,634)\Phi_2+(271,0,129)\Phi_1\) in coordinates \(Z,N_{68},N_{78}\). For one e-first word the ratio \((\Phi_1+\Phi_0)/\Phi_2\) lies between \(2/5\) and \(14/15\), as its factors increase and actual caps lie in \([1,5]\). These are conditional C-word statements, not the full-law bounds.

**Sharp unconditional bounds with a real insertion of \(e\).** Fix a true word on the ordinary \(O=C\setminus\{e\}\) only. Its \(\beta\) hats \(\bar d_j\) are at most4, since the genuinely incomparable \(e\) already occupies a budget slot for each beta. Insert \(e\) into any one of its exactly \(L+1\) increasingly indexed legal slots \(\ell=0,\ldots,L\) (before its first true ordinary successor, or all \(O\) if no such successor). Every earlier O name in a legal slot is incomparable with \(e\); the other five incompatibles \(6+B\) give \(L\le4\). Insertion at 0 gives \(d^{(0)}=\bar d+1\); insertion at \(\ell\ge1\) gives \(d^{(\ell)}_j=\bar d_j+[\bar d_j\ge\ell]\), with equality included because \(e\) then precedes the first actual ordinary successor. This is a suffix shift of ordered hats using the same stable labels; all distinct actual C words are recovered once.

Let
\[
 r=\frac{\sum_{\ell=0}^{L}\Phi_1(d^{(\ell)})+\Phi_0(d^{(0)})}
          {\sum_{\ell=0}^{L}\Phi_2(d^{(\ell)})}.
\]
The two probabilities for this true O group are \(794/(1332+271r)\) and \((634+129r)/(1332+271r)\); total original law keeps these expressions with \(r\) their positively weighted average by \(\sum\Phi_2\) across genuine O groups. Each ordinary C word has \(\Phi_1/\Phi_2\le3/5\), and e-first ratio \(\le14/15\), so \(r\le14/15\).

For \(r\ge2/7\) set \(F_0=7\Phi_1(d^{(0)})-2\Phi_2(d^{(0)})+7\Phi_0(d^{(0)})>0\), using the e-first lower \(2/5\). Put \(F_\ell=7\Phi_1(d^{(\ell)})-2\Phi_2(d^{(\ell)})\) for \(\ell\ge1\). Write \(x_j=j+\bar d_j\), \(A=\prod x_j,B'=\prod(x_j+1),D=\prod(x_j+2)\), and \(A_s,B'_s\) for the first two products after applying the true suffix shifts \(s_j=[\bar d_j\ge\ell]\). Then
\[
 G_s=F_0+4F_\ell=7B'-2D+7A+28A_s-8B'_s .
\]
For a nonconstant monomial of the \(\bar d_j\), let \(T\) be the indices of the leftover factors. There are at most three. Its coefficient in the last two terms is nondecreasing in any \(s_j\): after differentiating a factor, at most two remaining shifted factors have ratio of their \(+1\) product to original product at most \(2(3/2)=3<28/8\). At \(s=0\) the full coefficient is \(35\prod_{j\in T}j-\prod_{j\in T}(j+1)-2\prod_{j\in T}(j+2)\ge(35-4-20)\prod_{j\in T}j>0\), the maxima of the two ratios using the earliest three possible indices. In particular the coefficient for \(\bar d_4\) is at least66. The five constants for 0/1/2/3/4 initially unshifted coordinates are \(768,48,-32,-24,0\). Each negative constant requires a nonempty actual suffix shift so \(\bar d_4\ge1\), and is paid by that coefficient. Consequently \(G_s\ge0\), with equality only when \(\bar d=0\) and the shift vanishes. Since
\[
 F_0+\sum_{\ell=1}^L F_\ell=(1-L/4)F_0+\tfrac14\sum_{\ell=1}^L G_{s(\ell)}\ge0,
\]
the required lower \(r\) follows. Equality needs \(L=4,\bar d=0\) for every true O group; at the opposite endpoint \(r=14/15\) one needs e-first all hats5 with no competing ordinary-first order. This is a coefficient comparison with five fixed constants, not the old grid of interleaving caps or an assertion on arbitrary mixtures.

**Sharp endpoints and correction of the narrow backup lower.** For these true leak families the exact original-law ranges are
\[
 \Pr_P(6\prec8)\in[5955/11887,2779/4933],\qquad
 \Pr_P(7\prec8)\in[2348/4933,5658/11887].
\]
The second is increasing in \(r\) since \(129\cdot1332-634\cdot271=14>0\), reversing the first comparison's endpoints. Both are genuinely attained by true width-five/D9 examples with the same pure-beta head and border: tail \((959,17407,50175,115711,246783)\) is the unique C-chain order with \(r=14/15\), and \((959,16383,49151,114687,245759)\) has \(e\) incomparable to the four ordinary chain names, giving \(r=2/7\). Full original \((Z,N_{68},N_{78})\) are \((7988064,4001760,3802176)\) and \((1183920,666960,563520)\), verified by true full ideal-DP. The tempting backup lower \(1714/3601\) only follows for the e-first sublaw, not the whole law: the true width-five, maximum-degree-seven tail \((959,16383)\) has full \((684888,381120,325992)\) and \(\Pr(7\prec8)=13583/28537<1714/3601\). Thus use the corrected full-law band above, not that conditional bound. No native catalogue changes.

### R18 PURE-BETA: two or three true exterior points missing physical 6

Let \(S=(0,0,1,1,3,3,7,23,15,447)\) be the true ten-name base ideal. Four beta names \(B\) are a true antichain, each with support 511 on \(S\). All other names form \(C\), no member of \(C\) is below \(B\), and the whole poset satisfies D9. Precisely \(\ell=2\) or 3 members of \(C\), called the exceptions, wait for every base name except 6, which they genuinely miss; all other members \(O\) are above \(S\). The exceptions are incomparable to every beta: the beta names all wait for 6, and no exterior name is below a beta. In the complete law the fixed comparison \(6\prec8\) has the following **sharp** ranges. The lower endpoint and a sufficient strict paper upper bound use no profile enumeration; the sharp upper endpoint is structured finite.

| Exceptions | \(P(6\prec8)\), exact sharp interval | \(P(7\prec8)\), exact sharp interval |
|---|---|---|
| 2 | \([7940/16301,\ 23026/41609]\) | \([19805/41609,\ 7759/16301]\) |
| 3 | \([27790/57731,\ 18262/33617]\) | \([16001/33617,\ 27479/57731]\) |

**Exact weights after fixing the real \(C\)-word.** Put \(h=\) the initial consecutive exceptions before the first ordinary name (or all the exceptions if \(O\) is empty). Let \(h\le d_1\le\dots\le d_4\le5\) be the true sorted beta deadlines in this word, and write \(\Phi_j(d)=\prod_{i=1}^4(d_i+i-1+j)\). Define \(A=\Phi_2(d)\) and \(B_*=\Phi_1(d)+\sum_{r=1}^{h}\Phi_{1-r}(d)\). Then
\[
 (Z,N_{68},N_{78})=(1332A+271B_*,\,794A,\,634A+129B_*).
\]
When 6 is early, the base orders \(6\prec9\) have two base holes and fixed moments \((1332,794,634)\); the \(9\prec6\) orders have one base hole and moments \((271,0,129)\). If 6 is in actual positive hole \(r\), every prior exterior name must be an exception, all other base names already precede those exceptions, and 6 precedes all beta names. The base words then coincide with the 271 words for \(9\prec6\) with 6 removed; the hit count for \(7\prec8\) is 129, and \(6\prec8\) has no hits. Restoring the beta names in stable increasing-deadline order gives \(\Phi_{1-r}(d)\): each previously restored name splits one fine position within the next window, and deleting those actual names in reverse is the inverse. This counts all valid named orders in a shared hole without identifying them.

Thus \(P(6\prec8)=794/(1332+271B_*/A)\) at fixed \(C\)-word and \(P(7\prec8)=129/271-(7/107587)P(6\prec8)\). The latter is affine and stays exact on the whole law. For all \(r\le h\), each factor of \(\Phi_{1-r}/\Phi_2\) is positive and nondecreasing in its own deadline; \(\Phi_1/\Phi_2\) is strictly increasing. Raising \(h\) adds positive terms. This proves the lower endpoint by \(d_i=5,h=\ell\), and the paper upper \(3970/6931<7/12\) by \(B_*/A\ge\Phi_1(0)/\Phi_2(0)=1/5\); both lower endpoints exceed \(5/12\). The paper upper here is not the sharp upper. The lower extremizers are real: the exceptions lead a single \(C\)-chain of length five, with all remaining members above \(S\), and no \(C\)-point waits for beta. The sole real \(C\)-word gives \((8215704,4001760,3910536)\) or \((8313264,4001760,3956976)\), respectively.

**Whole block for the sharper upper.** Fix the actual internal orders on \(O\) and on the exceptions. There is no \(O\) below an exception (otherwise 6 would precede it). For the \(a\)-th exception \(p_a\) is the number of ordinary names before its first true ordinary successor, or the full ordinary length if none; let \(u_a=\min_{a'\ge a}p_{a'}\). With \(q_a\) the number of ordinary names before exception \(a\), the true interleavings are exactly the weakly increasing vectors \(0\le q_a\le u_a\). Indeed all cross restrictions have the one specified direction and the two internal words are fixed; replacing by suffix minima changes no such vector. Each \(p_a\le4\), because the exception already spends five incomparable slots on 6 and the four beta names. The sorted beta deadlines \(b_i\) in the ordinary word alone are at most \(5-\ell\). Regaining the full \(C\)-word gives \(h=\#\{a:q_a=0\}\), \(d_i=b_i+\#\{a:q_a\le b_i\}\); at equality an exception really appears before the first ordinary beta successor. A forced trailing segment of either ordinary order does not create new shuffles.

For an independent exact replay, loop over weakly increasing \(u\in[0,4]^\ell\) and \(b\in[0,5-\ell]^4\); there are **525** such profile pairs for each \(\ell\). For each enumerate the weak \(q\) vectors above, compute \((h,d)\), and **sum the raw** \((Z,N_{68},N_{78})\) formula over them. Cross-multiply the resulting moments against the upper endpoint (do not average probabilities). The only minimizing \(B_*/A\) profile is \(u=(4,\ldots,4), b=(0,0,0,0)\) in either grid. It is real: an exception chain of length \(\ell\) and a disjoint ordinary four-chain, each ordinary name waiting for \(S+B\), so there are exactly 15 or 35 real interleavings. The sharp block moments are \((4993080,2763120,2376600)\) or \((16136160,8765760,7680480)\). The four beta names together with base name 9 give true width five in both constructions, and the other compatible antichains have size at most five. D9 holds at the lower extremum because each beta misses base name 9, the three other beta names, and five exterior names; at the upper extremum a leak misses 6, four beta names and four ordinary names. The other degree checks follow from the displayed chains and true supports. Finally combine all actual internal-order blocks by their positive raw \(Z\) weights. This is a sharper whole-law bound than taking a worst single \(C\)-word. Independent integer replay and full true-poset calibration give the two F upper endpoints; the paper lower bounds, affine identity and sufficient strict \(5/12\)–\(7/12\) named-pair bound do not depend on those 1,050 blocks. No native proof grade follows from this entry.

### R19 THREE-BETA-ONE-DEEP: one true exception misses three base names

Keep the true ten-name base \(S=(0,0,1,1,3,3,7,23,15,447)\); now \(B\) has **three** true incomparable beta names of support 511. No \(C\) below \(B\); the entire poset satisfies D9. The exceptional subset \(E_*\) of \(C\) has exactly \(\ell=2\) or 3 names, each missing base 6. The single distinguished name \(e\) has true base support 191 (missing \(6,8,9\)) or 319 (missing \(6,7,9\)); all other exceptions have support 959 (missing only 6). Ordinary \(O=C\setminus E_*\) is entirely above \(S\). Thus each exception is incomparable to all beta names, no ordinary name is below an exception, and \(e\) is minimal in \(E_*\). The named pair \(6\prec8\) is always strictly in \((5/12,7/12)\), with a paper proof below. The sharper ranges for both fixed pairs \(68,67\) and the separate \(78\) comparison use structured finite arithmetic and true realizations.

**Fixed true \(C\)-word and exact moments.** Let \(h\) count the initial exception run before ordinary names; each sorted actual beta cutoff \(d_i\) lies between \(h\) and 6. Write \(\Phi_j=\prod_{i=1}^3(d_i+i-1+j)\), \(x=\Phi_1/\Phi_2\) and \(\rho=\sum_{j=1-h}^1\Phi_j/\Phi_2\). In what follows every raw moment is written divided by \(\Phi_2\).

| Actual first name | \(Z/\Phi_2\) | \(N_{68}/\Phi_2\) | \(N_{67}/\Phi_2\) | \(N_{78}/\Phi_2\) |
|---|---:|---:|---:|---:|
| not \(e\) (or empty) | \(1332+271\rho\) | \(794\) | \(826\) | \(634+129\rho\) |
| \(e\), support 191 | \(2664+648\rho+515x\) | \(1588+515x\) | \(1652+251x\) | \(1268+364\rho+515x\) |
| \(e\), support 319 | \(2664+658\rho+564x\) | \(1588+264x\) | \(1652+564x\) | \(1268+258\rho\) |

For the first row the ordinary first-release argument from R18 applies with three beta names. If \(e\) is first, set \(v=8\) or \(7\) at supports 191 or 319. The actual second exterior name exists, waits for \(v,9\), and makes both cutoffs exactly 1. Within the extra layer \(v,9\) both in hole 1, the two fixed early rows on \(S\setminus\{v,9\}\) and \(S\setminus\{6,v,9\}\) have sizes \((409,106)\) or \((448,116)\). When 6 is early the beta window begins after \(v\) with two genuine positions around 9. If 6 is in hole 1 the named orders are \(6,v,9\), \(v,6,9\), \(v,9,6\), contributing respectively \(\Phi_1,\Phi_1,\Phi_0\) times the second head count. At later \(6\)-hole \(r\) the contribution is \(\Phi_{1-r}\). Hence this layer has size \(515x+106\rho\) or \(564x+116\rho\) after division. The other two strata (both \(v,9\) early, or just \(v\) early) have identical ordinary moments, by the same true windows; advancing 9 alone to hole 1 leaves the count of eligible beta places unchanged in each realized 6-layer. Restoration uses increasing real beta deadlines; a preceding restored beta splits one fine position, and deletion reverses it uniquely.

**Strict paper bound for \(68\).** Each eligible factor ratio increases with its deadline, so \(0\le\rho\le13/8\) (at \(h=3,d_i=6\)), \(\rho\ge x\), \(x\ge1/4\) always, and \(x\ge2/5\) if \(e\) is first because \(h\ge1\). The rows give lower-price \(12N_{68}-5Z\), after dividing by \(\Phi_2\), respectively \(2868-1355\rho,\ 5736-3240\rho+3605x,\ 5736-3290\rho+348x\), all strictly positive. Upper-price \(7Z-12N_{68}\) similarly gives \(-204+1897\rho,\ -408+4536\rho-2575x,\ -408+4606\rho+780x\), all strictly positive using \(\rho\ge x\). Sum the true raw prices, not ratios: neither side needs a joint-profile sign check or any width assumption.

**Joint replay for the sharp ranges.** Fix one actual \(O\)-word, and combine **all** actual internal exception words for this fixed ordinary order. If \(p_i\) is the number of ordinary names before the first genuine ordinary successor of exception \(i\), D9 gives \(p_e\le3-k_e,\ p_i\le5-k_i\) otherwise, where \(k_i\) is the exception's internal incomparable degree. Use true isotonicity of \(p_i\) along the exception order. Sort the three ordinary beta cutoffs \(0\le b_i\le6-\ell\) (ordinary words only). For each actual exception extension \(\varepsilon\) enumerate the weakly increasing sequence \(q_j\) of numbers of ordinary names before its successive exception names with \(q_j\le p_{\varepsilon_j}\). These are exactly the real interleavings at those parameters, including ties. Then \(h=\#\{j:q_j=0\}\), \(d_i=b_i+\#\{j:q_j\le b_i\}\); the special row applies only when \(h>0\) and \(\varepsilon_1=e\). Multiply the moments by their actual \(\Phi_2\), sum all original interleavings, and cross-multiply the resulting total integers for the endpoint check. For an independent replay one may compute the same four moments by the true head-ideal/outer-cursor recurrence on \(S+B\) with only these actual cutoffs.

For \(\ell=2\), the chain and antichain give \(18+15\) ordinary-capacity vectors, each with 35 beta triples: **1,155** blocks for each deep support. For \(\ell=3\), the six exception predecessor masks on \(e,e_2,e_3\) can be represented by \((0,1,3),(0,1,1),(0,0,3),(0,1,0),(0,0,2),(0,0,0)\), respectively chain, fork, cofork, \(e\)-first chain with isolated other name, isolated \(e\) with the two others in a chain, and antichain. Their admissible \(p\)-vector counts after exchange of the truly symmetric ordinary-exception names in the fork and antichain are **52/34/56/48/30/20**, with 20 beta triples each, total **4,800** for each support. These counts correct the first three shape subtotals in the original prose without changing the executed test or sharp bounds. Whole-law ratios are weighted averages of the joint block raw counts.

| \((\ell,\ D_S(e))\) | Sharp \(P(6\prec8)\) | Sharp \(P(7\prec8)\) | Sharp \(P(6\prec7)\) |
|---|---|---|---|
| 2, 191 | \([65820/136721,82361/147519]\) | \([24178/48053,12956/23817]\) | \([18277/39695,81409/147519]\) |
| 2, 319 | \([106368/241103,39298/74227]\) | \([98655/241103,43373/96579]\) | \([344736/689471,43052/74227]\) |
| 3, 191 | \([103932/224387,617986/1119639]\) | \([123424/245355,888/1631]\) | \([2611/5825,790720/1457399]\) |
| 3, 319 | \([35456/82561,762950/1465373]\) | \([33745/82561,221509/493115]\) | \([77568/161143,646564/1127859]\) |

Each endpoint was rechecked on a true full width-five D9 model. One can reconstruct the endpoint profiles as actual posets: take the corresponding true exception order, then one ordinary chain whose \(j\)-th member waits for all \(S\), earlier ordinary names, and exactly the exceptions and beta names with respective caps \(p_i<j,b_i<j\). Closure uses isotonicity of the \(p_i\); the true degree budget is checked by these caps and the base misses. The true absolute tails after \(S+B\) for the four \(68\) endpoint pairs are:
 
| \((\ell,\ D_S(e))\) | Tail attaining lower \(68\) bound | Tail attaining upper \(68\) bound |
|---|---|---|
| 2, 191 | `191,959,25599,58367,123903,254975` | `191,9151,8191,40959,106495,245759,507903` |
| 2, 319 | `319,9151,25599,58367,123903,254975` | `319,9151,8191,40959,106495,245759,507903` |
| 3, 191 | `191,959,17343,50175,123903,254975` | `191,9151,25535,8191,73727,204799,475135,999423` |
| 3, 319 | `319,9151,25535,58367,123903,254975` | `319,959,25535,8191,73727,212991,475135,1015807` |

Consequently the backup \(67\) has the same strict strong interval by the finite replay. The true lower models at support 319 for \(68\) also give \(P(7\prec8)=98655/241103\) or \(33745/82561\), genuine failures of the \(5/12\) endpoint for that other named pair. For any extremizer, adding six independent true common upper elements gives width exactly six, preserving D9 and multiplying all raw moments by \(6!\); thus the sharp intervals apply both at width five and on width at least six, without needing to change any ordinary chain into an antichain.

Finally the old affine line has the exact full-law correction
\[
 P_{78}=\frac{129}{271}-\frac{7}{107587}P_{68}
 +c\,P(e\prec v)
 +\frac{7}{107587}P(6\prec8,\ e\prec v),
 \qquad
 (v,c)=(8,142/271)\text{ or }(7,-129/271).
\]
Indeed \(e\prec v\) occurs just in the extra hole-1 stratum above; it adds its whole count to \(N_{78}\) only at support 191. The ordinary two moments eliminate exactly as before. This identity is independent of the upper-endpoint profile checks. No catalogue grade is changed.
