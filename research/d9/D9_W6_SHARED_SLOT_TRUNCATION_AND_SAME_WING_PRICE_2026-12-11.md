# Shared-slot truncation with true weights: a width-six paper guard

**Scope.** In the D9 width-six two-chain window model, take the six named labels
\(C=00,\ A=31,\ B=1b,\ L=d0,\ P=p0,\ P'=p'0\), for \(b=1,2,3\), \(d=3,4\), and \(p,p'=1,2\), or their physical dual. Equal types do not identify labels. Keep any fixed named path and its actual weights \(5,6,6,6,5\). The actual \(00\) forces the separable exterior order, and no illegal cut is added. If \(Z\) is its true mass and \(H\) its directed weighted score, then
\[
 d=3:\quad H/Z<93/10,\qquad
 d=4:\quad H/Z\le233/25.
\]
Both imply \(28Z-3H>0\). The scope was independently checked in true weights; a source-key coverage count is a separate join.

## 1. True slot identity and a reusable transfer bound

Let \(z\) be the central gap and \(x_i,y_i\) the left and right slots from near to far. The gap factorial functional is
\(\mathcal L(\prod_g g^{m_g})=\prod_g m_g!\).
Apply it to the six true window lengths. For the two active labels \(i,j\), put
\(K(g,h)=\mathcal L(zgh\prod_{k\notin\{C,i,j\}}\ell_k)\) and sum over all their legal ordered slots to get \(Z\). Let \(M_{ij}\) be the signed comparison numerator, positive for \(i\) before \(j\), and put \(d_i=M_{iC}/Z,\ E_{ij}=M_{ij}/Z-d_i+d_j\).

The residual for an occupied central slot vanishes. On two noncentral slots its sign is the ordinary order on the same wing, negative from left to right and positive from right to left. For an old shared-slot square, exchange the two active named labels; the two terms have opposite signs and equal full weights. If the two windows are shrunk, each old shared slot must be removed from both windows or neither for the old cancellation to restrict. Removing a private slot alone is allowed. The surviving positive support is a restriction of the old one. This is a support comparison, **not** monotonicity of an integrated or normalized residual.

If the positive support has \(n\) distinct ordered pairs and maximal first- and second-coordinate multiplicities \(r,s\), and the one-center transfers satisfy \(K(g,z)\ge uK(g,h)\), \(K(z,h)\ge vK(g,h)\), then
\[
 E_{ij}\le [1+u/r+v/s+3\max(u,v)/n]^{-1}.
\]
Indeed the support, the two one-center projections and the one double-center pair are disjoint. The second center transfer gives an additional factor at least 3 by the anchor and the first transfer. Charge the double-center pair only once. For nested same-wing support (far-private set of size \(r\), near-shared set of size \(\ell\)), the shared square has at least \((\ell+1)/r\) times the support mass: replace each far slot by every near slot; moving nearer preserves its true interval factors and the coincident near choice has its extra factorial. With the two actual one-center projections, the other legal shared-center projection and the double-center pair, the divisor is \(1+2/\ell+(\ell+5)/r+6/(r\ell)\).

**Reserve windows.** Hold the sum of the moved shell and the center fixed. A remaining true factor containing both is constant; one containing only the center favors the center. The anchor supplies one power of \(z\). In a named reserve that excludes the moved shell and has \(p\) exterior choices, compare choosing the center with each other choice using this very slot split. The center-to-shell ratio is at least 2 except for the other already fixed exterior slot, when it is at least 1. Thus its center-choice fraction in the actual two-slot mass is at least \(2/(p+3)\), or \(2/(p+2)\) when there is no other fixed exterior slot. Conditional on \(j\) reserve choices at the center the movement ratio is at least \(2+j\). Averaging adds the marginal contributions of the distinct genuine factors, without independence. Reapply this to each new \(K\) and \(Z\) after truncation.

## 2. Named prices for the width-six application

| Positive direction | \(d=3\) cap | \(d=4\) cap |
|---|---:|---:|
| \(A\to B,P\) | \(2/9\) | \(2/9\) |
| \(A\to L\) | \(3/17\) | \(1/5\) |
| \(B\to A\) | \(360/1399\) | \(210/809\) |
| \(B\to L\) | \(15/53\) | \(15/47\) |
| \(B\to P\) | \(18/77\) | \(21/89\) |
| \(L\to A\) | \(0\) | \(3/35\) |
| \(L\to B,P\) | \(1/9\) | \(1/7\) |
| \(P\to B,P'\) | \(1/11\) | \(1/11\) |

The table also applies with \(P,P'\) exchanged. The other directed residuals are nonpositive; residuals involving \(C\) vanish. For \(A\to B\), the untruncated \(B=13\) has four same-wing positive pairs, for \(A\to P\) at most \(2\times2\) or \(3\times1\), and for \(A\to L\) only the nearest right times the actual left wing. For \(B\to A\) its \(3\times3\) cross support loses \((y_1,x_1)\): the real swap with \((x_1,y_1)\) cancels it, leaving \((n,r,s)=(8,3,3)\). The stronger single-center rate is \(47/15\) or \(108/35\) by retaining \(L,P,P'\). For \(B\to L\) use rate \(14/5\) via \(P,P'\); for \(B\to P\) use rate \(41/15\) or \(94/35\) via \(L\) and the **other named** low pure window. In these three directions the other single-center rate is 2. The last three rows follow from nested same-wing support, with \(r+\ell\le d\); for \(L40\to A\) the sizes are \((r,\ell)=(1,3)\).

The left-mass odds at the respective shells are bounded by \(1/2\) at \(x_1\), \(3/7\) each at \(x_2,x_3\) via the real \(B\) reserve, and \(3/8\) at \(x_4\) via real \(A,B\). The right transfer gains at \(d=3\) are \(17/5\); at \(d=4\) they are \(10/3\), strengthened to \(11/3\) at the farther right slots of \(B\) by real \(A\). Summing odds and converting to fractions gives the following caps for \(d_i^\pm=\max(\pm d_i,0)\), together with dominating prices for \(E_{ij}\le\alpha_i+\beta_j\). The decimals are exact rationals.

| label | positive cap | negative cap \(d=3,4\) | \((\alpha,\beta)\) |
|---|---:|---:|---:|
| \(A\) | \(19/33\) | \(5/22,\ 3/13\) | \((.10,.13)\) |
| \(B\) | \(1/3\) | \(15/32,\ 93/203\) | \((.13,.13)\) |
| \(L\) | \(19/33,\ 97/153\) | 0 | \((0,.16),\ (.02,.19)\) |
| \(P,P'\) | \(13/27\) | 0 | \((0,.125)\) |
| \(C\) | 0 | 0 | \((0,0)\) |

The application to \(b=2,1\) removes only \(B\)'s private \(y_3\), or \(y_2,y_3\). Its old shared squares, and the near-shared left sets in the nested argument, survive. The actual pure factors used for the enhanced rates remain the same; a shortened \(B\) used as a reserve still excludes all the required moved slots and has fewer exterior terms. The potential bounds use fewer right slots of \(B\) without worsening their per-slot rates. Thus every bound in the table is obtained again under that family's own true mass. In contrast, shortening \(A31\) to \(21\) alone exposes \(L\to A\) at \((x_3,x_1)\); shortening it to \(30\) alone exposes the old shared \(B\to A\) term at \((y_1,x_1)\). These are failures of transport of the support bound, not path counterexamples.

A diagnostic with \(d=4,p=p'=2\) shows why normalized monotonicity would be false: at \(B=13,12,11\), the respective true masses are \(12430,11010,9590\), and the signed \(A\to B\) residual numerators are \(-850,-290,270\). Indeed the last numerator has the sign of the true moment of \(z(x_2+x_3)(x_1-y_1)\prod \ell_{\rm pure}\); under the \(x_1,y_1\) exchange the pure product favors \(x_1\). The proof does not use the diagnostic values.

## 3. Actual endpoint charges and paper bounds

Let \(b_0=6\sum_i(\alpha_i+\beta_i)=27/5\) or \(57/10\). With the caps from the table, the corrections for actual positions \(1,2,5,6\) are respectively bounded by
\[
 S_i=5d_i^+-\alpha_i-6\beta_i,\quad
 V_i=d_i^+-\beta_i,\quad U_i=d_i^--\alpha_i,\quad
 T_i=5d_i^--6\alpha_i-\beta_i.
\]
These come from the actual weighted telescoping and endpoint degrees. For \(d=3\), add \(b_0\) to these four respective envelopes:
* If \(B\) is not last: \(S_A+V_A+U_B+T_A\).
* If \(B\) is last with \(A\) first: \(S_A+V_L+T_B\).
* If \(B\) is last with \(A\) penultimate, not first: \(S_L+V_L+U_A+T_B\).
* Otherwise: \(S_L+V_A+T_B\).

Their largest value is \(81801/8800<93/10\). For \(d=4\), the first two cases below and the six displayed labelled positions suffice except for the two direct small cases noted after the table. Add \(b_0\) to each expression.

| case | bound above \(b_0\) |
|---|---:|
| \(B\) not last | \(S_L+V_A+U_B+T_A\) |
| \(B\) last, first \(P,P'\) or \(C\) | \(S_P+V_A+U_A+T_B\) |
| \(B\) last, first \(L\), second \(C\) | \(S_L+U_A+T_B\) |
| \(B\) last, first \(L\), second \(A\) | \(S_L+V_A+T_B-5(3/20-3/35)\) |
| \(B\) last, first \(L\), second \(P\), penultimate not \(A\) | \(S_L+V_P+T_B-\rho\) |
| \(B\) last, first \(A\), second \(C\) | \(S_A+T_B\) |
| \(B\) last, first \(A\), second \(L\) | \(S_A+V_L+T_B-5(29/100-1/5)\) |
| \(B\) last, first \(A\), second \(P\), penultimate not \(L\) | \(S_A+V_P+T_B-\rho\) |

Here \(\rho=5(13/100-1/11)\) is the refund on the actual \(P'\) or \(C\) to \(B\) last edge. With \(P'\) second interchange \(P,P'\). The other cases have \(C,P'\) in the two open middle positions. In each there is at most one positive interior residual of size \(1/11\). Use the whole direct bounds
\[
 \begin{split}
 L\text{ first}:\;&5(97/153+93/203)+13/27+3/13+5(1/7+2/9)+6/11,\\
 A\text{ first}:\;&5(19/33+93/203)+13/27+5(2/9+1/7)+6/11 .
 \end{split}
\]
These replace, rather than add to, the price envelopes. The largest of all these rational bounds is \(730060523/78378300<233/25\). Every refund uses a real path edge; the dual reflects physical slots and reverses the same path. No original or generated path scoring table is used.

## 4. Source bookkeeping

For \(B=13\), the normalized \(q=4444\) native signatures select keys \(3312,3767,5587,9786,10176,11267\) for \(L=30\), and \(3378,3833,5653,9789,10179,11270\) for \(L=40\). Source TSV SHA-256: f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae. The statement for \(b=1,2\) is a mathematical extension; the source count of either family must be anti-joined against the live ledger before credit. No numerical path score from that TSV is a proof input.
