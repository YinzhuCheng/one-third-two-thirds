# Genuine common-interval escape and collision theorem

**Status:** paper lemma and sufficient guards in a fixed true outer word. No new normalized-key credit until the original scope/overlap is checked. The statement retains named labels, true same-slot orders, and the original scored path throughout. In particular, a common interval need not be a genuine \(\texttt{00}\), but a missing genuine anchor cannot be created from an intersection.

## 1. One representation for common anchor, shell and collision calculations

Take a true outer word with its actual elementary gaps, represented by independent unit-rate exponentials. For each of the \(w\) labels let \(I_i\) be its genuine interval, \(W=\prod_i|I_i|\), \(Z=\mathbb EW\), and \(X_i\) independent uniform in \(I_i\) conditional on the gaps. A complete named rank word has its true weight, since each fixed labeled gap assignment contributes \(\mathbb E\prod_g g_g^{n_g}=\prod_g n_g!\); equal-gap sign averaging discards no mass. On a fixed oriented path with endpoint weights \(w-1,w-1\) and other weights \(w\), \(H/Z\) is the mean weighted signed comparison under this same law.

Assume first all windows contain a real common interval \(I\) of \(a\ge1\) elementary gaps and exactly \(m\) of them coincide with it. Write \(k=w-m\). For each label let \(p_i,q_i\) be its conditional left and right escape probabilities, \(r_i=p_i+q_i\), and \(u_i=\mathbb E_W(p_i-q_i)\), where \(\mathbb E_W\) is expectation with density \(W/Z\). Define \(\tau_i=+1\) on left escape, \(-1\) on right escape and 0 inside. Then
\[
 \mathbb E_W\operatorname{sgn}(X_j-X_i)=u_i-u_j+\epsilon_{ij},
 \qquad
 |\epsilon_{ij}|\le \mathbb E_W[r_ir_j].
\]
Indeed both inside \(I\) have mean comparison zero. With exactly one escaping, comparison equals \(\tau_i-\tau_j\). With both escaping, the difference between the comparison and \(\tau_i-\tau_j\) is at most one in absolute value, on either the same or different sides of \(I\). Conditional independence makes the true double-escape mass \(r_ir_j\); it does **not** permit multiplying the two normalized escape estimates after integrating the gaps.

Let \(J_{ij}=\mathbb E_W(r_ir_j)\). A useful signed-path bound is therefore
\[
 \frac HZ\le w\,\operatorname{rng}u+\sum_{(i,j)\text{ actual path edge}} w_{ij} J_{ij}.
\]
The first term can instead use the exact endpoint potential \((w-1)(u_s-u_t)+u_{x_2}-u_{x_{w-1}}\). For the displayed bound, the total positive gradient coefficient is at most \(w\). Only edges joining two nonanchor labels can pay the second term, at most \((k-1)_+\) such edges.

## 2. Exact common-incidence formula for two shells

For distinct nonanchor labels delete their two length factors, but no others. Expand the remaining product into nonnegative gap monomials, and in one term use the resulting independent Gamma gap variables. Let \(A\) be the sum of their shapes inside \(I\); let \(B_i,B_j\) be the corresponding sums in the real outside-shell gap sets \(I_i\setminus I,I_j\setminus I\), and \(C\) their shape sum on the intersection. The shared outside-shell term is \(B_iB_j+C\), the covariance correction from actual shared gaps. Independence between the core and the shells gives the conditional coefficient ratio
\[
 F(A,B_i,B_j,C)=
 \frac{B_i B_j+C}{A(A+1)+A(B_i+B_j)+B_iB_j+C}.
\]
The true \(J_{ij}\) is the average of these ratios with weights proportional to their original, positive denominator contributions, not an independent reweighting of the two escapes. This is the order-two specialization of the general true factorial intersection moments. The one-deletion version is the same argument with ratio \(B_i/(A+B_i)\).

Suppose each extension has at most \(d\) outside gaps. Since all \(m\) anchors contribute one core gap factor each, \(A\ge A_0=a+m\). After one deletion the shell shape is at most \(d+k-1\); after two it is at most \(b=d+k-2\) in each shell. The function \(F\) decreases in \(A\), and increases in \(B_i,B_j\) at fixed \(C\) when \(0\le C\le\min(B_i,B_j)\): the derivative numerator in \(B_i\) is proportional to \(B_j(A+1+B_j)-C\ge0\). It also increases in \(C\). Enlarge \(B_i,B_j\) first and then \(C\), to get
\[
 \eta:=\frac{d+k-1}{A_0+d+k-1}\ge\mathbb E_W r_i,\qquad
 \theta:=\frac{b(b+1)}{(A_0+b)(A_0+b+1)}\ge J_{ij}.
\]
When \(k=1\) omit \(\theta\); when \(k=0\) the path score is zero. In general \(\operatorname{rng}u\le2\eta\). If every extension is to the same side of \(I\), all potentials have one sign and \(\operatorname{rng}u\le\eta\).

For ordinary D9 widths \(w\ge6\), a nonempty legal window has at most \(10-w+1\) elementary permitted gaps: its interior outer endpoints are among the last \(a_i\) left and first \(b_i\) right endpoints. For a common interval occupying at least one such gap this gives \(d\le10-w\) (tighter actual values can be used). Examples:
- W6, at least four true anchors, \(d\le4\): \(H/Z\le22/3<28/3\), allowing both sides.
- W6, at least three true anchors and \(d\le2\): \(H/Z\le60/7<28/3\), allowing both sides.
- W6, at least three true anchors, \(d\le4\), with every extension on the same physical side: \(H/Z\le38/5<28/3\).
- W7, at least four true anchors, \(d\le3\): \(H/Z\le91/9<40/3\), allowing both sides.
For more anchors (or fewer outside gaps) the same bounds only improve. These are direct paper sufficient conditions, not new proofs of scope outside the stated common-interval geometry. True capacity and source gates were not used to prove the local sign; they still determine normalized coverage.

## 3. The branch with one real shifted label

If all labels *except* one \(R\) contain \(I\), and the two endpoints of \(I_R\) are both no earlier than the corresponding endpoints of \(I\), write \(d_R\) for the conditional signed comparison of an independent uniform point of \(I\) with \(X_R\). Then \(d_R\ge0\). Condition on core, left or right escape to get \(s_{ij}\le p_i+q_j\) for ordinary edges, \(s_{iR}\le d_R+p_i\), and \(s_{Rj}\le q_j\). Thus
\[
 \frac HZ\le w\left(\mathbb E_W d_R+\sum_{i\ne R}\mathbb E_W r_i\right).
\]
Reflect positions and reverse the fixed named path for a left outlier. The outlier's entire weight remains in \(W\) in these moment estimates. Width-seven Q04 is this branch with a real 10 interval and one 03 outlier; the separate true outer mass comparison combines all its prefixes. It does not follow just from the all-containing branch. The proof uses no independent extremization by outer word and supports any true outer combination once unnormalized reserves/debits have been checked.

## Dependency consequences

The shared factorial law proves the moment identities once. The escape-potential theorem then replaces separate sign decompositions for common-interval branches, including the one-outlier decomposition used in Q04. The [two-deep private/shared-shell theorem](./D9_W67_TWO_DEEP_SEPARATED_SHARED_SHELL_THEOREM_2026-12-10.md) is still needed when the ordinary shallow windows do not share enough *identical* real anchors to get these bounds. Likewise Q02 concerns actual signed chords and Q03 actual endpoint row prices, not arbitrary raw escape: neither finite guard is removed here. Outer count preservation and the fixed original majority-path return remain separate in all branches.
