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
