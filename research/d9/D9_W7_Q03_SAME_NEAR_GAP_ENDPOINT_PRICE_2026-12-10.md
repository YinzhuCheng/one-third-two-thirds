# W7 Q03: same-near-gap price audit and endpoint discount

**Status.** Paper endpoint-discount theorem plus a finite audit; not a pure analytic closure. The setting is the q233 first-two-order pricing problem, not all q233 cutoffs. There are seven named genuine windows with no 00, five pure windows with each wing nonempty, and two mixed labels at the same near hole (both 2, or reflect to 4). Full D9 adjacent capacities and true wing slots are used. All scores below use the same named path and original unnormalised weights.

## 1. Audit of representative rows

For book e=0,1 let \(W_e(O)=(7-|O|)!\prod_g |O_g|!\prod_{i\in O}d_i(1+e[\text{all pure labels in }O])\), with \(d_i=a_i+b_i\). Write \(Z=\sum W_e,\ T_{ij}=\sum_O W_e(O)\operatorname{sgn}(x_j-x_i)\), where \(x_i=\gamma_i\) if retained in its wing, otherwise 3. Put \(h_i=\sum_j T_{ij}/7\), \(A_{ij}=7(T_{ij}-h_i+h_j)\), \(R_i=\operatorname{rng}_j A_{ij}\). Thus \(A\) is antisymmetric and the diagonal participates in extrema.

For labels \(i,r\) in the same actual near slot and same class (pure/mixed), with \(d_i\ge d_r\), compare only-\(i\) and only-\(r\) states for each other retained set. Complete occupancy factorials and the book 1 multiplier agree; masses are proportional to \(d_i,d_r\). Consequently \(0\le p_{ij}-p_{rj}\le p_i-p_r\) for third labels \(j\), with \(p\) the corresponding one- and two-label retained masses. In the decomposition \(T_{ij}=\sigma_jp_j-\sigma_ip_i+K_{ij}\), the \(K\) coefficient for the near-left row is always \(-1\) or 0, and for near-right always \(+1\) or 0. For own-slot columns the difference is zero. The column correction cancels in the difference of two \(A\) rows and the row correction is a constant. Hence \(R_i\le R_r+7(p_i-p_r)\). This proves the representative-row comparison used in the submission; no comparison for split slots or for pure versus mixed is inferred.

For coverage, the mixed pairs are 11/11, 11/12, 11/21 and 12/21. For a wing with \(k\) pure labels and \(\epsilon\) uses from the adjacent maximum-depth mixed type, its occupancy profiles number
\[
 \sum_{t=0}^1\sum_{s=0}^{2-\epsilon-t} [s+t\le k]\,3^t(s+1).
\]
Choose \(t\) depth-three and \(s\) depth-two pure labels, with all depth-one labels at the near gap. The \(s+1\) factor is the number of occupancy multisets across the two real depth-two slots. Multiply the two wing counts and sum over \(k=1,\ldots,4\): 630, 306, 306, 144 by the four mixed pairs. Reflection retains all constraints and changes \(T\) to its negative up to a label permutation. There are 1,386 profiles before reflection, rather than 1,386 original-poset keys.

## 2. New path guard: never charge an absent endpoint edge

Define \(U_i=\max_j A_{ij}\), \(V_i=-\min_j A_{ij}\), so \(R_i=U_i+V_i\), and let \(h^{s,t}\) denote the five interior candidates obtained by excluding fixed, distinct endpoints \(s,t\). For every original path with these endpoints,
\[
H\le D_{s,t}:=
6(h_s-h_t)+\operatorname{rng} h^{s,t}
+\tfrac12\sum_i R_i
-\tfrac12(V_s+U_t)-\tfrac1{14}(U_s+V_t).
\]
Indeed the gradient part on \(s,x_2,\ldots,x_6,t\) is exactly \(6(h_s-h_t)+h_{x_2}-h_{x_6}\). For the residual, split each original edge \((i,j)\) into two half-charges \(A_{ij}/2\) to its outgoing vertex and \(-A_{ji}/2\) to its incoming vertex, times \(w_{ij}/7\). At an interior vertex these cost at most \(R_i/2\); its outgoing charge is bounded by \(U_i/2\), incoming by \(V_i/2\). At \(s\) there is no incoming charge and the outgoing weight is \(6/7\); at \(t\) the converse holds. This gives the displayed discount on the same true matrix. There is no independent choice of endpoints by book, order or central state. The maximum over \(s,t\) below is only a uniform bound on a fixed-path inequality. The argument is not specific to any window multiplicities. For weights \(w-1,w,\ldots,w,w-1\) use \(h_i=\sum_j T_{ij}/w,\ A=w(T-h_i+h_j)\), replace 6 by \(w-1\) and 14 by \(2w\).

## 3. Independent arithmetic

An independent integer calculation accumulated \(T\) directly by true slot signs, not by the submitted joint-moment code; the representative bound was applied only as a comparison. It recovered both submitted \(98(13Z-\Psi)\) minima, 7,761,752 and 104,984. The second-book tight representative example has \(Z=76904\), numerator \(98\Psi=97870712\), but \(98\Phi=90903696\). The representative relaxation is responsible for much of the apparent tightness. It was not used to obtain the endpoint price.

| Bound, divided by the same \(Z\) | Book 0 maximum | Book 1 maximum |
|---|---:|---:|
| Submitted representative \(\Psi/Z\) | \(9457031/789684\) | \(12233839/942074\) |
| Original exact-row \(\Phi/Z\) | \(16425629/1430996\) | \(52361/4242\) |
| New fixed-endpoint \(\max_{s\ne t}D_{s,t}/Z\) | \(78614/7833\) | \(46135/4242\) |

The last new bound is below 11 in both books. It replaces 13 by 11 for the **actual path**; it does not assert \(\Phi<11 Z\). No Hamilton path or matching is enumerated. The remaining proof-bearing computation is positivity of a common bound across genuine profiles, not the legality of the discount. To pursue pure analysis, the target should be a sign lemma for \(D_{s,t}\) using actual endpoint groups and their retained-mass moments, rather than a refinement near an artificial \(\Psi/Z=12.99\) extreme. No whole-width proof-grade credit is assigned. Complementary original-poset coverage and later-order repayment remain separate obligations.
