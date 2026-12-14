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
