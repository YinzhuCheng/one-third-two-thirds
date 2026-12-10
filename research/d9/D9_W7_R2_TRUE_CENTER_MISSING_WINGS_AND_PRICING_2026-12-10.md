# R2 Q2 and Q1: true-center sector closes on paper; crossed pricing remains structured mixed

## The true-center theorem

In the ordinary true-weight width-seven window model with original D9 capacities, **all real-00 profiles** now admit paper inequalities (including short, common rational arithmetic), without per-profile search or matching. A true 00 forces the separated exterior order. The previous ledger covered dual-full-wing cases with one or two anchors and all cases with at least three anchors (510 of 1303 profiles). Q2's shell argument below covers one true anchor with missing full wing (458) and, by the extra-anchor check, two true anchors with missing full wing (335). The cardinalities are independent accounting, not assumptions of the proof. The no-00 crossed and some separated sectors still have proof-bearing finite work; this upgrade must not be called whole-width paper closure.

### Common shell guard with a real center

Reflect if necessary so no 03 occurs. Use independent exponential gap moments: \(c\) is the true center and \(x_1,x_2,x_3,y_1,y_2\) the remaining available gaps ordered by distance on the two sides. Reserve two named non-00 labels, with actual wing sets \(I,J\); \(P\) is the product of the other four window lengths aside from the fixed real central anchor. Define
\[
D=\langle c^3P\rangle,\quad A_g=\langle c^2gP\rangle,\quad B_{gh}=\langle cghP\rangle .
\]
The true event that both labels are exterior in **different** gaps has mass \(C_{ij}=\sum_{g<h}\lambda_{gh}B_{gh}\), where \(\lambda_{gh}=[g\in I,h\in J]+[h\in I,g\in J]\). Writing \(v_g=[g\in I]+[g\in J]\), the full mass is \(D+\sum_gv_gA_g+C_{ij}+\sum_{g\in I\cap J}B_{gg}\). Keeping the shared same-gap square in the denominator matters.

When moving a unit of exponent from an exterior gap g to the true center c, fix c+g and the other gaps. Factors containing g are constant in the split; for the others let k count central choices in the monomial expansion. The exact ratio of central to exterior moments for the swap \((r,s)\to(r+1,s-1)\) is \((r+1+\mathbb E_{\mathrm{old}}k)/s\), by the beta integral with the original weights. In particular
\[
D/A_g\ge3+\sum_{K:g\notin K}\frac3{3+|K|},\quad
A_h/B_{gh}\ge2+\sum_{K:g\notin K}\frac2{2+|K|+[h\in K]},\quad
B_{gg}\ge A_g/3,
\]
where K ranges over the four remaining shell sets and \(g\ne h\) in the second inequality. To see the first two improvements, in each missing-g factor compare its marked central term with its wing terms by the basic beta ratio: respectively a factor at least three and a factor at least two, except that the already marked exterior h has factor one. The final inequality uses \(k\le4\). An empty shell is valid in this argument, with a certain central choice.

For the anchor potential radius, the signed difference between the two actual anchor potentials has linear coefficients of absolute value ≤1 per shell occurrence, and joint coefficients \(\epsilon_g-\epsilon_h\) where \(\epsilon\) is +1 left and −1 right. In \(10\Delta-9Z\) only left-to-right products remain positive among joint terms, with weight 11; the total linear contribution is at most \(2D\). From capacity, a reserved second-gap occurrence leaves at least three missing factors among P and a reserved third-left-gap occurrence at least four. The six crossing bounds for \(B_{gh}/D\) (rows \(x_1,x_2,x_3\), columns \(y_1,y_2\)) are (1/6,1/9), (1/9,2/27), (1/10,1/15), with sum \(17/27\). Hence \(10\Delta-9Z\le-2D/27\); reverse the two labels for its negative. Comparing any label with a real-00 label directly gives at most \(3Z/5\), from summing at most three exterior moments each at most half the one-window central moment. Thus \(R<9Z/10\).

For \(C=\max C_{ij}\), normalize \(\kappa=27/7\). Let \(m_g\) be lower bounds on the number of missing factors among P. Then \(a_g=3+m_g/2,\ b_{gh}=2+m_g/3\) satisfy \(D\ge a_gA_g,\ A_h\ge b_{gh}B_{gh}\). If indicated, count \(\eta_g=[g\in I\cap J]/3\) using the shared square term; otherwise take zero. It suffices to show
\[
\sum_g\frac{\big[\kappa\sum_{h\ne g}\lambda_{gh}/(b_{gh}+b_{hg})-v_g-\eta_g\big]_+}{a_g}\le1.
\]
Indeed \(A_g+A_h\ge(b_{gh}+b_{hg})B_{gh}\), so the left side budgets the entire exterior degree at each g just once. Shell sizes of one, two intersecting size-two shells, and a size-two shell contained in size three pass from the excess-degree bound \( \sum_g[\deg(g)-v_g]_+/3\le1\).

For completeness, the short remaining rational check can be reproduced from these rules. Write q for the mixed count among the reserved pair. For pairs 20/02,20/12,02/21,11/30 use l=r=0; for 30/02,30/21,21/12,30/12 use all nonnegative integers l+r=2+q. Set m=(l,max(l,2+v_x2),max(l,3+v_x3),r,max(r,2+v_y2)). Capacities give these lower bounds because at most two original windows contain either second gap, at most one contains \(x_3\), and mixed types number at most two. In 30/12 only, remaining factors have at most one shell of depth three and at least one of depth at most one. Use \(\eta_g\) as above and improve \(a_g\) to \(3+3m_g/5-[m_g>0]/10+3[m_g=4]/20\) and \(b_{gh}\) to \(2+2m_g/5-[m_g>0]/15+[m_g=4]/10+[m_g+m_h-4]_+/15\). These follow by counting the possible single deep factor, the forced shallow factor when all four are used, and at least \([m_g+m_h-4]_+\) factors missing both g and h in the beta sums. Independent exact rational checking of the 20 local rows yields largest sum \(2351/2520<1\), at 30/02 with l=2,r=0. This is common shell arithmetic and does not enumerate the four remaining true windows, orientations of the path, or an original profile table.

Consequently \(C\le7Z/34\). A pair containing a real 00 has zero anchored residual by conditional exchange of two central labels. On the very same true Z, \(21R+102C<(399/10)Z<40Z\) gives the fixed path threshold.

### Extra-anchor extension

The proof is written with one designated 00, not with a requirement that every factor of P be nonempty-wing. With another real 00, reserve non-00 labels for residuals and allow its actual center-only factor c inside P. The capacity resulting in l+r=2+q still works: among four remaining factors at most 2−q are mixed, and every other factor (including 00) omits **at least** one of the nearest gaps (00 omits both). With reserved 30/12, at most one remaining depth-three factor is possible; if 21 is present, 20 and 11 cannot occur and 02 occurs at most once; if 21 is absent, 20,11,02 each occur at most once. Thus the required "at least one depth at most one" includes 00, and the same improved beta bound remains valid. All pair classes, true weight and common denominator remain unchanged. This supplies the 335 formerly finite two-anchor missing-wing profiles without a new table. A true intersection or an added artificial label cannot be substituted for any of these factors.


## No-00 Q1: remove fixed-endpoint loops from the check, not the whole finite dependency

For each fixed real wing allocation, form the ordinary or combined signed moment T on its one true centered-subset weight before taking any maxima. Define \(H_i=\sum_jT_{ij}, h_i=H_i/7,\ A_{ij}=7T_{ij}-H_i+H_j,\ r_i=\max_jA_{ij}, c_i=-\min_jA_{ij}\) (include zero diagonal). Write \(\Delta=\max_i h_i-\min_i h_i\). The legal-edge residual in the original initial price is \(A_{ij}\) internally, \(6A_{sj}/7+h_j\) on the first row, and \(6A_{it}/7-h_i\) on the final column; the direct s→t edge is absent. Dropping the terminal row and initial column from the price, taking coarse full extrema for the rest, and grouping the end corrections gives \(B_0\le U\le\min(\Phi,\Psi)\), with
\[
\Phi=\frac{54}{7}\Delta+\frac12\sum_i(r_i+c_i),
\]
\[
\Psi=\frac12\sum_i(r_i+c_i+|h_i|)+\frac12\Delta+
\max_i(6h_i-|h_i|/2-c_i/2-r_i/14)+
\max_i(-6h_i-|h_i|/2-r_i/2-c_i/14).
\]
For \(\Phi\) use \(\sum |h_i|\le24\Delta/7\) by the zero sum, separating positive from negative signs, and \(6(h_s-h_t)-(|h_s|+|h_t|)/2\le11\Delta/2\). For \(\Psi\), retain each removed endpoint's incident extremum credit. These are bounds on the original price, not new matching optimization.

* On the subfamily where the two 11 labels occupy the nearest opposite wing gaps and all pure labels also choose those two gaps, depth-box interpolation and 28 same-gap-symmetry vertex classes on both actual weights give \(\Phi/Z\le3010195/340648<9\). This is a structured hybrid replacement for that subfamily, not the full original paper question. Independently replayed 56 vertex/weight evaluations by direct named subset moments.
* Additional independent check of the new, endpoint-free budget: on 12690 genuine window/wing profiles (12468 both occupied wings and 222 one-wing) for both original weights, exact \(\max \Psi/Z=709227/62006<12\). This uses one matrix and one scalar test per weight, with no fixed-endpoint enumeration, no optimization, and no row update. Exact calculation uses \(14\Psi=7\sum(r_i+c_i)+\sum|H_i|+\max H_i-\min H_i+\max_i(12H_i-|H_i|-7c_i-r_i)+\max_i(-12H_i-|H_i|-7r_i-c_i)\). Reproducible generation: all multisets of seven pairs (truthful non-00 depth≤3 window type, one of its actual exterior wing gaps), with true capacities; moments sum the 128 named wing-retention subsets with the true factorials and original indicator for all pure labels retained. Max is on combined weight, window/gap profile \((01,4),(02,4),(03,4),(11,2),(11,4),(20,1),(30,1)\), where \(Z=106296,\ 14\Psi=17021448\). This is finite evidence for the endpoint-free scalar guard, not less proof-bearing coverage or an all-paper result.
* The previous \(43/4\) failure of a coarse endpoint envelope is not a failure of actual price; removing tail-row contributions from **other columns'** maxima gives a useful analytical refinement. The stricter budget is no longer required to pay all higher crossed orders: [Q3's common-depth ledger](D9_W8_TO_W7_MECHANISM_LEDGER_2026-12-10.md) makes \(12Z_{01}\) sufficient with positive reserve. A meaningful next challenge is an analytic bound for this new scalar budget, not another endpoint sweep.
