# C55 r1: a second true D55 and the unchanged six-term score

Let \(Q\) be the true nine-point lower ideal with complete strict masks \((0,0,1,1,7,7,7,23,55)\), named \(0,\ldots,8\). Assume D9 and the native source gate: \(Q\) is the initial segment of the complete lexicographically least topological mask sequence of \(K_v=P\setminus U_{\rm strict}(v)\) with \(0,1,2,3=v\) fixed. Mode 0 does not require exhaustion. In the full original extension law, the literal-reference score for width-five cid500/r1 (\(\texttt{012345678}\), zero-based #499) is
\[
S=5\delta(21)+\delta(43)+4\delta(54)+6\delta(65)+4\delta(76)+3\delta(87)>0.
\]
The new width-five branch keeps all original weights.

## Canonical replacements for the three actual antichain gates

Fix a true exterior word and let \(h_i\) be the last genuine gap of label \(i\). The actual marked relations give \(h_3\le2,\ h_4\le6,\ h_5\le5,\ h_6\le4,\ h_7\le5,\ h_8\le6\), \(h_4\le h_7,h_8,\ h_5\le h_8,\ h_0\le h_3\), and \(h_0,h_1,h_2\le\min(h_4,h_5,h_6)\). With \(h_3>0\), the first exterior label is in \(K_v\) and has no exterior predecessor. If it misses the labels \(\{3,4,5,6\}\) its complete mask is at most 7, since 7 and 8 both require 4. If it misses \(\{3,5,6,7\}\) the mask is at most 23, since 8 requires 5. Either could preempt displayed 55 in the original domain, contradiction. If it misses \(\{3,6,7,8\}\) its predecessors lie in \(\{0,1,2,4,5\}\). A strictly smaller complete mask could again preempt 55, so this last new branch forces **another true D55**, hence \(h_4=h_5=0\). Unlike C77, a mask 39 is already strictly smaller than the displayed double-release mask 55.

## Split the actual late gap of 3, and restore named words

In the sole new branch consider a given actual late gap \(k\) of 3. The true \(0,1,2\) and both roots 4,5 are in gap zero; the allowed orders of \(012\) are \(012,021,102\). Split gap \(k\) around the actual 3. Every legal original placement specifies exactly one split and order; the actual cap of each \(i=6,7,8\) changes to \(h_i+[k\le h_i]\), so denote the new caps by \(e\le5,A\le6,B\le7\). There is no fictitious extension of an already closed interval.

Write a roof order as \(u w\), with \(u\) the zero-gap word containing 4,5 and \(w\) the actual later word on some of \(6,7,8\). Restore only the orders satisfying \(4<7,\ 4<8,\ 5<8\). After summing the three real base orders (one has \(2<1\)) and using \(4<3\), the score is three times
\[
Q_w=\sum_{u}(12[54]+18[65]+12[76]+9[87]-15).
\]
The following fixed-head counts may be reproduced by appending an available label in the five-label roof poset and stopping the initial segment after both roots.
\[
\begin{array}{c|rrrrrrrr}
w&\varnothing&6&7&8&67&68&76&78\\\hline
\#u&25&5&8&12&2&3&2&6\\Q_w&105&27&54&24&0&3&24&0\\
w&86&87&678&687&768&786&867&876\\\hline
\#u&3&6&2&2&2&2&2&2\\Q_w&3&54&-18&0&6&6&0&24
\end{array}
\]
Only far word 678 owes anything; its two zero-gap completions are exactly 45 and 54. Neither releases 8 before 4.

Fix the actual late gap \(j\ge1\) for 7. Put \(q=\min(e,j),p=(e-j+1)_+,x=\min(B,j),y=(B-j+1)_+\). Genuine same-gap chronology makes \(q,p\) the counts respectively before and after 7 for 6, and \(x,y\) the analogous counts for 8. The 678 debt has \(qy\) real placements. Use the disjoint positive words 7, 76, 87, 876, and the union of 768 and 786, with respective counts \(1,p,x,xp,\ge py\). Both latter labels are truly placed after 7; when their gaps agree the actual relative orders, not a fictitious choice of geometry, decide their words. These are disjoint actual orders at fixed \(j,k\) and fixed original exterior.
Thus
\[
H_j\ \ge\ 6(9+4p+9x+4px+(p-3q)y).
\]
If \(B<j\) there is no debt. Otherwise \(x=j\) and \(y\le8-j\). If \(e<j\), \(p=0,q\le j-1\) gives \(H_j/6\ge3(j-3)^2+6\). If \(e\ge j\), \(q=j,p\ge1\); first decrease \(p\) to 1, which can only lower the expression, then use the bound on \(y\) to get \(H_j/6\ge3(j-2)^2+9\). In particular no other j's surplus is needed. Words with no late 7 owe nothing, and the all-early word account 105 is always present in its own group.

## Close the original domain

In the [old symbolic width-four r1 proof](D9_W4_NATIVE_499_SEVEN_REFERENCES_SHARED_KERNELS_2026-12-11.md#audited-paper-proof-of-r1-a-true-common-prefix-and-its-signed-far-words), the early-3 part only requires \(h_0=0\), the actual double release of 8, and the D9 caps. Here \(h_0=0\) follows either from \(h_3=0\) or from the first canonical gate above since \(\min(h_4,h_5,h_6)=0\) whenever \(h_3>0\). Its common prefix/near-word and late suffix bounds remain valid. The late-3 part with at least one of \(h_6,h_7,h_8=0\) uses only the corresponding true zero cap, the relation \(h_4\le h_7,h_8\), \(h_5\le h_8\), and D9; it does not need a new width assertion. All other late placements are the strictly paid split-gap case above. This applies to every true exterior and uses none of the historic 9,602-signature verifier.

The mathematical transfer reconstructs the externally supplied proof; the fixed five-head coefficients and the non-overlap of the actual j-groups have been independently checked. Verification of the original alias and live grade is separate.
