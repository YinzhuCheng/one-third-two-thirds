# Two actual wing slots: exact weighted median transfer

**Status.** Paper direct-path bound for two true wing slots, including both Q03 books; not an estimate of that question's sufficient endpoint price \(D_{s,t}\) and not its three-slot branch. A local wing-assignment certificate does not by itself retire an entire original window key.

Consider \(w\) named labels, each assigned to a true left or right wing slot \(\gamma_i\), with exactly one occupied wing slot on each side of the common central slot. The positive depths are \(d_i\). In book zero, an outer subset \(O\) has weight
\[
 (w-|O|)!\,\prod_g|O_g|!\,\prod_{i\in O}d_i .
\]
In book one add one copy of exactly those subsets with all pure labels outside. Fix one named path, with endpoint weights \(w-1\) and internal weights \(w\). Its sign \(H\) is computed under the original true slot assignment and both books retain their exact whole weight.

## Median transfer for book zero

The placement-weight identity is to integrate \(\prod_i (y_0+d_i y_{\gamma_i})\) against independent unit exponentials, where \(y_0\) denotes the central gap. Given the gaps, the named outside indicators are independent with \(q_i=d_i y_{\gamma_i}/(y_0+d_i y_{\gamma_i})\). Integrating their original probabilities gives the exact factorial weights; conditional replacement below changes only the score comparison, not the integration density.

Moving a specific label from the middle to its wing changes its outgoing sign by a number in \([0,1]\) on the left or \([-1,0]\) on the right (and its incoming sign by the opposite sign interval). There is only one actual occupied slot on either side. Thus for the fixed path the conditional score satisfies \(|\partial_i H|\le w\), or \(\le w-1\) at a path endpoint, in normalized expectation coordinates.

In a wing group \(G\), choose a true middle-depth representative, and temporarily use its probability for all named labels of \(G\). Write \(\rho_G=\max_{i\in G}d_i/\min_{i\in G}d_i\) and \(\delta_G=(\sqrt{\rho_G}-1)/(\sqrt{\rho_G}+1)\). Maximizing the difference of the two logistic fractions over \(y_g/y_0\) gives an interval length at most \(\delta_G\). The total deviation from a median is at most \(\lfloor |G|/2\rfloor\delta_G\). Under replacement, every same-wing edge has zero expected sign. Every left-to-right edge has the same conditional comparison \(q_L+q_R-q_Lq_R\in[0,1]\); right-to-left is its negative. The signed count of wing changes telescopes. If endpoints are left/right, its unweighted net count is one and both end-edge corrections are nonnegative deductions; reversing endpoints gives net minus one and end corrections at most two; equal-side endpoints have corrections of magnitude at most one. Hence the replacement price is at most \(w\). Return to the original variables and integrate:
\[
 \boxed{H_0/Z_0\le w\left(1+\sum_{G=L,R}\lfloor |G|/2\rfloor\delta_G\right).}
\]
One may use a weighted median with the exact smaller endpoint derivative, but it is not needed here.

## Book-one increment: all pure labels outside

If exactly two mixed labels share one wing with \(c\ge1\) pure labels, keep the genuine joint four states after fixing all pure labels outside. Put \(t_0=c+1\), \(\alpha=d_ut_0/2,\beta=d_vt_0/2,\chi=d_ud_vt_0(t_0+1)/2\). The true expected number of central mixed labels is \((2+\alpha+\beta)/(1+\alpha+\beta+\chi)\le6/17\) for \(d_u,d_v\ge2\). In fact \(6\chi-11(\alpha+\beta)-28\) increases in each depth, and at \(d_u=d_v=2\) is \(12t_0^2-10t_0-28\ge0\). Relative to the configuration with everybody outside, moving a mixed label to center raises this fixed path score by at most \(w\), not \(2w\), by the same opposite incident signs. So \(H_+/Z_+\le23w/17\). The whole book is combined as \(H_1/Z_1=(H_0+H_+)/(Z_0+Z_+)\). No normalized ratios are averaged equally, and the path is never changed.

**Q03, \(w=7\).** Both wings nonempty and depths in \([1,3]\) imply \(\sum_G\lfloor |G|/2\rfloor=3\), giving \(H_e/Z_e\le49-21\sqrt3<40/3\) for each book \(e=0,1\) in the genuine two-slot subclass. The bound is on actual \(H\), not \(D_{s,t}\).

**Width-six migration.** Whenever each of the two real occupied wing groups has depth ratio at most 2, the sharper sufficient first-book bound is \(60-36\sqrt2<28/3\). When both wing groups are odd-sized, their floor sum is only two, so depth ratios at most 3 already give \(30-12\sqrt3<28/3\). Under the same increment hypothesis above (two true mixed labels in a wing containing a pure label), \(H_+/Z_+\le138/17\), also below threshold. These are true fixed-wing-subclass conclusions, not license to force a window with additional legal wing slots to use two, and not a whole-key credit.

## What genuinely new term appears in a third actual slot

For a split wing with ordered near and far groups \(N,F\), and opposite group \(Q\), let \(p_{ij}\) be the same-book two-label outside moment. After temporary probability equalization within each of the three actual groups, the residual triangle equals \(p_{FN}+p_{FQ}-p_{NQ}\), with the roles in actual sorted-slot order and the indicated true representative labels. It is not zero as the two-group telescope was. Correcting the far group must jointly account for its relation to this triangle; bounding all competing columns separately loses that information.

A diagnostic independently recomputed on the second book for \((20,30,01,02,03,11,11)\) at \((2,2,4,5,5,2,2)\): \(Z=116352\), and same-gap equal-depth columns 1 and 6 give \(A_{31}=-83064,\ A_{36}=-87672\), real difference 4608. With endpoints 3,5, the endpoint price \(D/Z=157457/22624\), below seven; on path \((3,1,2,4,6,7,5)\) the actual numerator is 48552. The equal-depth shortcut fails because the added mass for all pure labels outside sees a pure coordinate but not a mixed coordinate in the same way. It is not a failure of the full path.

The successful transfer hypothesis is two actual occupied slots, not merely a shared window type or width. Q02's remaining no-double-extreme families can use the true conditional-mixture representation, but they are not restricted to two occupied wing slots. The theorem cannot remove their mixed-chord guard without a new sign argument.
