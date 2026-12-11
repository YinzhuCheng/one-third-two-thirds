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


## 5. A shared-right-slot deletion: one real mixed window

The previous shared-square restriction does not apply if \(B13\) is replaced by \(B10\): \(A@y_1,B@x_1\) is a genuine positive term formerly canceled by the swap. Redrawing the positive support yields a separate, more general paper family. Take \(C=00\), any one real mixed window \(A=ab\) with \(a,b\ge1,a+b\le4\), and four same-left pure windows: \(L=d0\) with \(d=3,4\), and three distinct \(p0\) labels with \(p=1,2\). Include the physical dual. Use the same true metric, with the actual new reserve factors in all comparisons below.

If \(X_a\) denotes the actual near-left prefix and \(Y_b\) the actual near-right prefix, then for \(A\to p0\) the remaining positive rectangle is
\[
 ((X_a\setminus X_p)\cup Y_b)\times X_p
\]
after the shared-square exchange. For \(p=1\) it gives at most \(3/17\), and for \(p=2\) it gives at most \(2/9\) except the \(A13\to20\) size-\(3\times2\) case. There the real reserve \(L\) and the other two true low pure windows give the first (right) coordinate's transfer \(108/35\). The first coordinate's collapse aggregates at most 3 sources per retained **second** coordinate; the opposite transfer 2 aggregates at most 2. Thus the divisor is \(1+2/2+(108/35)/3+3(108/35)/6=32/7\), and \(7/32<2/9\). For \(A\to L\) retain the three true low pure factors for a right-to-center gain \(16/5\). With at most \(3\times4\) source pairs the conservative divisor \(1+(16/5)/4+2/3+3(16/5)/12\) gives \(15/49<.31\); assigning the stronger gain to the other multiplicity can only improve this particular worst-size bound. In the reverse pure-to-mixed directions use the same-wing nested block: \(L\to A\) and \(L\to p0\) cost at most \(1/7\), and a low pure to \(A\) or another low pure at most \(1/11\). A low pure to \(L\) is nonpositive.

Take prices \((\alpha,\beta)_A=(.10,.13),(\alpha,\beta)_L=(.02,.21)\), \((0,.125)\) for each low pure, zero for \(C\). Their baseline \(6\sum(\alpha+\beta)=5.01\). The ordinary center movement bounds give \(d_A^+\le3/5,\ d_L^+\le2/3,\ d_{\rm low}^+\le1/2\). The real pure reserves give at least \(2+1/3+3/2=23/6\) for each right-shell transfer of \(A\), so \(d_A^-\le18/41\). All other \(d^-\) vanish. Using the actual position correction in §3, \(S\le2.12,\ V\le.47\); the only label that can contribute positively to \(U\) or \(T\) is \(A\), and it cannot be penultimate and last. Hence
\[
 H/Z\le 5.01+2.12+.47+\max(18/41-.10,\ 90/41-.73)
      =37167/4100<28/3 .
\]
This proof covers all six actual mixed types without reinstating an old common-slot cancellation or changing the fixed path. There is no source-key credit in this appendix until the scopes are joined and deduplicated.


## 6. Repricing the released left shared slots: actual A21

The theorem of §§1–3 extends to actual \(A=21\) while \(B\in\{11,12,13\}\) and \(C,L,P,P'\) are unchanged. This is not an application of automatic shared-slot monotonicity. The formerly shared \(x_3\) with \(L\) must be repriced.

The only old price estimate that worsens is \(L\to A\). On the left let \(D\) be the \(r=1\) or \(2\) private far slots of actual \(L=30\) or \(40\), and \(S\) the two shared near slots. The genuine counterpart of \(D\times S\) includes the shared square. Retain the real \(B,P,P'\), each excluding any moved slot of \(D\). The first-coordinate center transfer is at least
\[
 \lambda=2+2/7+2/5+2/5=108/35.
\]
For positive-support mass \(J\), the distinct other mass contributions are \(2J/|S|\) from the far-center block, \(\lambda J/r\) from each of the two distinct shared-center directions, \((|S|+1)J/r\) from the true shared square, and \(3\lambda J/(r|S|)\) from double center. Thus
\[
 E_{L,A}\le(1+2/|S|+(|S|+1+2\lambda)/r+3\lambda/(r|S|))^{-1}
  =5/79\text{ or }10/89.
\]
Both fit the original row/column prices. The true \(A\) positive potential becomes at most \(13/27\), from the nearest-left rate 2 and next-left rate \(7/3\). The remaining old bounds follow by keeping their actual shared slots or by losing only positive atoms: \(A\to L\) retains the right-to-left block, \(A\to P\) loses a possible left private atom, \(P\to A\) stays nonpositive, the two directions between \(A,B\) keep both shared slots, and \(A\) still excludes the farther right sites needed in \(B\)'s reserve. All moments use the new actual \(Z\).

In §3 only the \(L40\)-first, \(A\)-second, \(B\)-last refund uses the changed direction. Replace its refund by \(5(3/20-10/89)\) on that actual first edge, and use \(V_A\le13/27-.13\). That row becomes \(306959711/33171012<233/25\). The two direct middle-order cases use \(L\to P,A\to B\) or \(A\to P,L\to B\), not the changed direction. Every other displayed bound remains valid. Thus the original two global bounds extend to the actual shared-left deletion after paying for it. No additional original-key count is part of this mathematical extension.


## 7. When the actual central anchor is absent: a repeated true shallow window suffices in one separated family

This is a second mechanism, not an application of the \(00\) cofactor arguments. In separation take actual \(C=01\), any one mixed window \(A=ab\) with \(a,b\ge1,\ a+b\le4\), actual \(L=d0\) with \(d=3,4\), and three distinct labels with the same **real** pure window \(X=10\) or \(20\) on the wing of \(L\), or the physical dual. Any fixed six-label path with the original weights satisfies \(H/Z<7<28/3\). Only linearly combined signed true moments are used, not independent path maxima in the two \(C\) states. No source credit is asserted by this appendix.

Let \(s=|X|\), \(z\) the true central gap, \(y\) the actual nearest right gap, \(C=z+y\), and \(L=s+\ell\). Under the Gamma factorial functional, \(\ell\) sums the \(k=d-\mathrm{depth}(X)\) real private left gaps. The true weight is \(LACs^3\). Relative to one of the genuine \(X\) labels, take raw potentials \(D_i=M_{iX}\). Each of the three \(X\) labels has the identical potential zero, so its incident residuals vanish by actual exchangeability. Only the three nonzero-label types \(L,A,C\) can have residuals \(E^{\rm raw}_{ij}=M_{ij}-D_i+D_j\). The directed comparison of windows with ordered endpoints uses \(1-|I\cap J|^2/(|I||J|)\); for genuinely nested windows it uses the signed difference between left and right overhangs, divided by the outer length. Both follow by integrating the two true positions.

Suppose first that \(X\subset A\). Write \(A=s+r+y+t_\Gamma\), where \(r\) is the additional left sum with shape \(p=a-\mathrm{depth}(X)\) and \(t_\Gamma\) the additional right sum with shape \(t=b-1\); \(\ell\) includes \(r\). Put \(g=p+t\), \(W=p(k+1)+kt\). The signed raw residuals \(LA,LC,AC\) are the moments
\[
 \begin{aligned}
 &\mathcal L[s^3C(r(\ell-r)-(y+t_\Gamma)\ell)],\\
 &-\mathcal L[s^2\ell A(sC-z^2)],\\
 &-\mathcal L[Ls^2((s-z)zy+(r+t_\Gamma)(sC-z^2))].
 \end{aligned}
\]
The directed moments therefore have these explicit values (the \(L,A,C\) subscripts in the final column indicate absolute residuals):
\[
\begin{array}{c|l|l}
&Z &(D_L,\ -D_C,\ D_A)\\\hline
X=10&3840+588k+480g+84W&
(588k+84W,\ 1920+308k+240g+44W,\
480(p-t)-600+84[p(k+1)-kt]-108k)\\
X=20&10800+1440k+1200g+180W&
(1440k+180W,\ 7020+960k+780g+120W,\
1200(p-t)-1560+180[p(k+1)-kt]-240k)
\end{array}
\]
\[
\begin{array}{c|ccc}
 & |LA| & |LC| & |AC|\\\hline
X=10&108k+84kt-84p(k-p)&308k+44W&120+20k+240g+44W\\
X=20&240k+180kt-180p(k-p)&960k+120W&420+60k+780g+120W
\end{array}
\]
For example use
\[
 \mathcal L(s^m z^j y^n)
 =\frac{(m+j+\mathrm{depth}(X))!\,j!\,n!}{(j+\mathrm{depth}(X))!},
\]
with the usual unit-rate Gamma normalization, together with \(\mathbb E(\ell r)=p(k+1)\) and \(\mathbb E(\ell t_\Gamma)=kt\). This combines the actual \(C\) center and shell terms exactly by linearity. The inclusion case has \(k\le3,g\le2,W\le4g\) for \(X10\); \(k\le2,g\le1,W\le3g\) for \(X20\).

The remaining case is \(X=20,A=1b\). Write \(s=z+x+v\), \(I=z+x\), \(A=I+y+t_\Gamma\), where \(x,v\) are the two actual left slots of \(X\). The real \(X\cap A=L\cap A\) is \(I\), not \(s\). Here
\[
\begin{aligned}
 Z&=8280+1110k+1200t+180kt,& D_L&=1110k+180kt,\\
 -D_C&=5172+714k+780t+120kt,&
 -D_A&=2988+426k+1200t+180kt,\\
 |LA|&=426k+180kt,& |LC|&=714k+120kt,\\
 E^{\rm raw}_{AC}&=336+42k-t(780+120k).
\end{aligned}
\]
The last signed entry is
\(\mathcal L[Ls^2x(vC-zy)]-\mathcal L[Ls^2t_\Gamma(sC-z^2)]\).
Use \(|E^{\rm raw}_{AC}|\le\max\{336+42k,t(780+120k)\}\), not the sum of the two separately charged terms. Here \(k\le2,t\le2\). This formula uses the true common slot geometry of all comparisons.

In all three regimes the displayed polynomials give \(D_C\le D_A\le D_L\), \(D_C\le0\le D_L\) and \(|LC|\ge|LA|\). The weighted potential sum telescopes to \(5(d_1-d_6)+(d_2-d_5)\), where \(d_i=D_i/Z\) in actual path order. It is at most \(6(D_L-D_C)/Z\). Among the three named exceptional labels at most two actual path edges occur, and each has weight at most 6. Therefore
\[
 H \ \le\ 6\bigl[D_L-D_C+|LC|+\max(|LA|,|AC|)\bigr]
\]
in raw units. Substituting the polynomials and their stated parameter ranges makes \(7Z\) minus this bound at least 252 in the \(X10\) inclusion case, 3180 in the \(X20\) inclusion case, and 2172 in the final case. These are uniform algebraic certificates on the given bounds on \(k,g,W,t\); none requires a scan of paths, fixed true endpoint configurations, or an old sign list. The absence of a genuine \(00\) is handled by the genuine repeated \(X\), not by inserting a central anchor that does not exist.


## 8. The first genuine interleaving when the three repeated windows are 10

Take the family of §7 with three actual \(10\) labels. This section proves every legal cut, retaining the original fixed named path and the physical dual. The \(20\) case may admit a further order and is not included here.

Because \(10\) requires \(L_3<U_1\) and \(01\) requires \(L_4<U_2\), the only possible exterior words are the separated \(LLLLUUUU\) and the interleaved \(LLLULUUU\). The nondecreasing real cut may remove the latter, not the former. Index gaps \(0,\ldots,8\) in either word. On the interleaved word the three \(X\)'s must be at gap 3, the real \(C01\) at gap 5, and \(L30/40\) at its true allowable position at or before gap 3. The position of \(A\) can be retained unchanged: its actual endpoints lie outside the swapped \(L_4,U_1\), and its true allowed gap indices are unchanged.

**Preserve sources and factorials.** For each actual interleaved occupancy vector, send any named subset of the three \(X\)'s to gap 4 in the separated word, and optionally send the actual \(C\) to gap 4. If and only if the actual \(L\) originally occupies gap 3, also allow \(L\) to move to gap 4. Any far \(L\) keeps its original shell. Do not move the spectator \(A\). Every image occupancy vector can be read backward uniquely, because \(X\) goes back to 3, \(C\) to 5, and a central \(L\) to 3. Thus no separated true mass is drawn twice.

Let \(\ell=3+[L\text{ at }3]\), \(n_3=\ell+[A\text{ at }3]\), \(n_5=1+[A\text{ at }5]\), \(n_4=[A\text{ at }4]\). The exact ratio of the sum of separated image mass to that crossed occupancy's mass is
\[
 \sum_{i=0}^{\ell}\sum_{j=0}^{1}
 \binom\ell i\frac{(n_3-i)!}{n_3!}
 \frac{(n_5-j)!}{n_5!}\frac{(n_4+i+j)!}{n_4!}.
\]
The four spectator positions outside \(3,4,5\), at 3, at 4, at 5 give respectively \(14,15/2,50,9\) for \(\ell=3\), and \(20,10,85,25/2\) for \(\ell=4\). These are the four genuine local insertion cases, not an enumeration of window families. In particular \(Z_{\rm sep}\ge(15/2)Z_{\rm x}\).

**A fixed-path crossed bound.** Use one actual \(X\) for the directed potential in the true crossed measure. All three identical windows have zero potential and all their incident residuals vanish by named exchangeability. Remaining residuals are directed triangles with an actual \(X\) as the third label. The cyclic sum of three signed comparisons in a complete order is \(+1\) or \(-1\); this gives absolute mean at most 1 under the true measure including all tied-gap orders. Three exceptional labels can have at most two edges in the real path, with cost at most 12. The potential telescopes to at most \(6\cdot2=12\). Thus \(H_{\rm x}\le24Z_{\rm x}\) and its entire signed debt is at most \(44Z_{\rm x}\), if it owes at all.

The separated paper bound of §7 gives \(S_{\rm sep}>7Z_{\rm sep}\). If the crossed word is actually admissible, its debt is covered once with remaining margin at least \((105/2-44)Z_{\rm x}>0\). If the cut removes it, no debt is drawn. No cut, path or source-score table is used. Original nonseparated key deduplication is a separate audit.


## 9. Two equal low pure windows and a third different one, in separation

With true \(C=01,\ L=30/40\), any one actual mixed \(A=ab\) of depth at most four, and true pure marks \(X,X,Y\) with \((X,Y)=(10,20)\) or \((20,10)\), every fixed named path has \(H/Z<9<28/3\), including its physical dual. This does not prove an interleaved cut or assert net source-key credit.

Use one actual \(X\) for the directed potential, and keep the independent potential of the genuine \(Y\). Write \(s=z+x,S=s+v,L=S+w+\ell\), with \(z,x,v,w\) four true consecutive central/left gaps and \(\ell\) farther left of shape \(k-2\), \(k=d-1\in\{2,3\}\). Put \(I=s+[a\ge2]v+[a=3]w,\ A=I+y+T\), with actual excess-right Gamma shape \(t=b-1\), \(0\le t\le3-a\). The true weight is \(LACYX^2\). The same displayed factor \(w\) in two windows at \(a=3\) is a genuine shared gap and uses its true second moment.

After canceling the two active factors from that true product, insert the signed kernels \(LA-I^2, U(L-U), UC-z^2, C(I-z-T)\) for \(L\to A,L\to U,U\to C,A\to C\) respectively (\(U=X,Y\), and also \(U=L\) for the third). For \(A\to U\) the kernel is \(U(I-U-y-T)\) if \(U\subset I\), with the inclusive equal-window endpoint case admitted, and otherwise \(-(UA-I^2)\). The \(20\to10\) kernel is \(sv\). All use the original factorial functional and actual endpoint comparisons. Collect \(D_i=M_{iX}\), \(E_{ij}^{\rm raw}=M_{ij}-D_i+D_j\); both \(X\) labels have zero incident residuals. Here \(C\) gives the least \(D_i\) and \(L\) the greatest. Define \(W=\max D-\min D+\sum_{\{i,j\}\subset\{L,A,C,Y\}}|E_{ij}^{\rm raw}|\). Actual endpoint telescoping and charging each distinct unordered edge at most once give \(H\le6W\).

Here are the resulting symbolic coefficient vectors in \(1,k,t,kt\), obtained from those kernels, not from fit values of old scores. Only the residual \(A,C\) in the \(20,1\) range may change sign; its two signs give the two pieces of \(W\).

| \(X\), left depth of \(A\) | \(Z\) | \(W\) |
|---|---|---|
| \(10,1\) | \(4536,696,582,102\) | \(3016,1780,772,412\) |
| \(10,2\) | \(5340,816,582,102\) | \(4292,2028,772,412\) |
| \(10,3\) | \(6024,918,582,102\) | \(5680,2236,772,412\) |
| \(20,1\) | \(5548,854,740,130\) | max of \(2388,2504,-126,414\) and \(2068,2460,778,578\) |
| \(20,2\) | \(6790,1040,740,130\) | \(3310,2954,778,578\) |
| \(20,3\) | \(7660,1170,740,130\) | \(4926,3272,778,578\) |

For the \(10\) lines the \(t\)-slope of \(9Z-6W\) is \(606-1554k<0\); for the usual \(20\) pieces it is \(1992-2298k<0\); for the first \(20,1\) piece the slope \(7416-1314k\) is positive. The resulting lower \(k\)-slopes are nonpositive at the respective selected \(t\). Thus \(9Z-6W\) is bounded below in these six ranges by \(1368,3780,4674,6498,11256,12078\), respectively. No actual path or original configuration table is scanned. The inequality does not identify \(Y\) with \(X\), nor does it manufacture a central \(00\).


## 10. Pay the true crossed exteriors with the same separated account

The reference remains any preselected named path; use \(S=28Z-3H\). Both extensions below were independently checked. These are analytic domain results; no source-key upgrade follows without checking the true original cut and deduplicating.

### Three real \(20\) windows

The two real inequalities \(L_2<U_1,L_4<U_2\) leave only the separated exterior \(s\), \(x_1=\texttt{LLLULUUU}\), and \(x_2=\texttt{LLULLUUU}\). A legal cut can remove either crossed contribution from the budget. The three repeated windows have true common supports \(G=\{2,3,4\},\{2,3\},\{2\}\), respectively. The supports of \(L\) run from \(4-d\) to \(4,3,2\) respectively, and those of \(C=01\) are \(\{4,5\},\{5\},\{5\}\). The true support of \(A=ab\) is \([4-a,4+b]\), except that its left endpoint becomes 4 in \(x_2\) if \(a=1\).

Fix the three actual exceptional slots, with \(j\) of those labels in \(G\). Insert the three named \(20\) windows one at a time. With \(m=|G|\) the true ratio to the exceptional-label factorial weight is \((m+j)(m+j+1)(m+j+2)\): each insertion in \(G\) adds exactly one choice to the next insertion. To sum over the exceptional slots, put \(f(I,t)=|I\setminus G|+|I\cap G|t\). The polynomial by number of exceptional labels in \(G\) is
\[
 \prod_i f(I_i,t)+\sum_{\{i,j\}} f(I_i\cap I_j,t^2)f(I_k,t)+2f(I_L\cap I_A\cap I_C,t^3).
\]
This is the true expansion of the three-label factorial weight, since at a two-label collision the coefficient is \(1+1=2\), and at a three-label collision \(1+3+2=6\). Multiply the coefficient of \(t^j\) by the above insertion ratio. In \(b'=b-1,\ d'=d-3\) the resulting difference \(Z_s-7(Z_{x_1}+Z_{x_2})\) is
\[
 \begin{cases}
 2796+162b'+60d'-30b'd' &a=1,\\
 1488+162b'-240d'-30b'd' &a=2,\\
 1620-270d' &a=3 .
 \end{cases}
\]
It is positive throughout \(0\le b'\le3-a,\ 0\le d'\le1\). By the named-anchor price of §8, \(H_x\le24Z_x\) in either crossed exterior: the three true \(20\)'s remain exchangeable even when spread over their common support. The separated bound of §7 therefore leaves \(S_s>7Z_s>49(Z_{x_1}+Z_{x_2})\), larger than the combined true debt, at most \(44(Z_{x_1}+Z_{x_2})\).

### Two real equal low pure windows and one unequal low pure window

Keep the moment definitions of §9. Replace its sum of six absolute residuals by the three largest: there are only four exceptional labels and the fixed path can use no more than three of their distinct edges. Call this smaller common price \(W_3\), so \(H_s\le6W_3\). The kernels in §9 make each signed residual separately affine in \(k,t\), and the potential range is separately convex (a maximum of affine differences in each variable). The sum of the three largest absolute residuals is a maximum of signed sums of three distinct residuals. Hence \(8Z_s-6W_3\) is separately concave and bounded below by its corner minimum. At the actual endpoints \(k=2,3\) and \(t=0,3-a\), its lower bounds from those moments, grouped by \(X\) and \(a=1,2,3\), are \(2088,2232,1404\) for \(X=10\), and \(10048,10224,8912\) for \(X=20\). For example the four actual endpoint values for \(X=10,a=1\) are \(10848,8808,6672,2088\), in increasing \(k\), then \(t\) order. There are four endpoint values for each \(a<3\) and two for \(a=3\), not an evaluation of path or source configurations.

Here a genuine \(10\) is always present, so the only possible crossed exterior is \(x=\texttt{LLLULUUU}\). For a transparent direct true mass computation use independent exponential lengths \(z=g_3,x'=g_2,v=g_1,w=g_0\). Then \(X\) and \(Y\) are respectively \(z,z+x'\) or \(z+x',z\); \(L=z+x'+v+[d=4]w\) and \(I=z+[a\ge2]x'+[a=3]v\). The label \(C\) is in the actual gap 5; \(A\) also sees 4,5 and \(b'=b-1\) further gaps. Averaging these right gaps gives
\[
 Z_x=\mathbb E[X^2 Y L(I+3+b')].
\]
Here the shared actual gap 5 yields the factor \(\mathbb E g_5^2=2\), and gap 4 with gap 5 contributes 1. Expand by \(\mathbb E(g^n)=n!\); subtracting \(11Z_x\) from \(Z_s\) of §9 gives respectively
\[
\begin{array}{c|c|l}
X&a& Z_s-11Z_x\\\hline
10&1&2034+102d'+258b'+14d'b'\\
10&2&2308+112d'+258b'+14d'b'\\
10&3&2580+126d'\\
20&1&1800+18d'+208b'-2d'b'\\
20&2&1874-16d'+208b'-2d'b'\\
20&3&2080-18d'.
\end{array}
\]
All are positive for the stated bounds on \(d',b'\).

In the crossed exterior, use the true anchor \(X\) as in §8, now with four exceptional labels. If at most two exceptional edges occur, the same \(12+12\) bound holds. If three occur the exceptions form a contiguous block. If \(X\)'s are at opposite ends, the potential telescoping leaves only the endpoint-weight differences (at most 2), and the residual price is at most 18. If both are at the same end the potential is a single telescoping contribution bounded by 6, and the exceptional edges include a true end edge, with total weight 17. Thus always \(H_x\le24Z_x\). The separated price \(H_s<8Z_s\) gives \(S_s>4Z_s>44Z_x\), enough to pay the actual crossed exterior once, without choosing another path or moving the unequal pure window to a fictitious slot.


## 11. No repeated low pure window: use two actual labels as a common potential

Use the six distinct true labels \(C=01,A=ab,L=40,X=10,Y=20,V=30\), where \(A\) is mixed. The actual 30 and 40 together with \(n_3+f_3+f_4\le2\) exclude \(A=31\). Therefore \(a=1\) or \(2\); \(A=1b\) may add one or two right shells, and \(A=2b\) may add at most one. The real 10 and 01 force \(L_3<U_1,L_4<U_2\), so only separation and its first genuine crossing are possible. Keep one arbitrary, preselected named path for them both. The conclusion also holds under physical duality.

### True mass and signed moment reduction

Split the actual \(A\) support into the common basis \(B=\{3,4,5\}\), optional left \(D=\{2\}\), and each optional right slot \(F=\{6\}\) or \(\{7\}\). The right slots have identical mass and score because every other label stays in a gap \(\le5\). They are nevertheless separate genuine slots. The other labels have supports
\[
\begin{array}{c|ccccc}
 &C&L&X&Y&V\\\hline
s&\{4,5\}&[0,4]&[3,4]&[2,4]&[1,4]\\
x&\{5\}&[0,3]&\{3\}&[2,3]&[1,3].
\end{array}
\]
To compute a signed moment freeze \(A,C\) and the actually scored labels \(i,j\) (count shared labels only once), with actual occupied gaps \(\gamma_k\). Insert the remaining pure windows in order of increasing depth. Their true supports are nested, so each previously inserted pure label adds exactly one choice to the next legal insertion set. For \(Z\) freeze just \(A,C\). In either calculation the mass for the frozen assignment is exactly
\[
 \prod_g m_g!\ \prod_{\text{remaining pure }p}
 \left(|I_p|+\#\{\text{earlier restored pure labels}\}
        +\#\{k\text{ frozen}:\gamma_k\in I_p\}\right).
\]
Use \(\operatorname{sgn}(\gamma_j-\gamma_i)\) for the moment, including zero for an equal gap because both scored labels are still incomparable and their same-gap orders have equal true weight. This gives short factorial sums in the nine fixed supports above; it does not evaluate any individual path score or source configuration.

Use the average of comparisons to the actual distinct labels \(X,Y\):
\(d_i=(M_{iX}+M_{iY})/2,\ E_{ij}=M_{ij}-d_i+d_j\).
Put \(R=\sum_i r_i,\ r_i=\max_j E_{ij}\), with the diagonal zero included. The edge weights telescope to \(5d_{i_1}+d_{i_2}-d_{i_5}-5d_{i_6}\), at most \(P=5d_{\max}+d_{\rm 2nd\,max}-5d_{\min}-d_{\rm 2nd\,min}\). Distinct actual path labels justify the second extrema rather than charging the same extreme twice. Every actual outgoing edge is counted at most once in \(6R\). Hence \(H\le P+6R\) on each basis. In the combined lane computation both moment arrays are first added before computing \(P,R\).

With labels in order \(C,A,L,X,Y,V\), elementary substitution in the factorial sums gives:
\[
\begin{array}{c|c|r|r|l|r}
\text{lanes}&\text{basis}& Z&P &(r_i)&28Z-3(P+6R)\\\hline
s&B&9363&44613&(1588,722,212,953/2,0,233/2)&72255\\
s&D&2070&15977&(904,0,375,206,0,222)&-20697\\
s&F&1329&9907&(762,436,37,285/2,0,43/2)&-17691\\
s+x&B&10062&50050&(1862,870,240,577,0,135)&65274\\
s+x&D&2262&17792&(1048,0,414,254,0,246)&-25356\\
s+x&F&1434&10797&(867,481,42,160,0,25)&-20589
\end{array}
\]
For a sample of the mass arithmetic, the six \(A,C\) placements of the separated \(B\) component give \(1920,3840,945,945,945,768\). The true signed comparison \(M_{CA}\) in the same component is \(-1920+0+945-945-945+0=-2865\). The factorial formula and the elementary comparisons for these six basis budgets have been independently derived. The extremal order \((i_{\max},i_{\rm 2nd\,max},i_{\min},i_{\rm 2nd\,min})\) is \((L,V,C,A)\) for \(B\), \((A,L,C,X)\) for \(D\), and \((L,V,A,C)\) for \(F\) in each lane choice.

For the same fixed path, adding back the actual signed basis contributions is exact; use their respective lower bounds in the table. The physical capacity permits at worst \(D+F\) or \(2F\). The separated remainder is at least \(33867\), and the two-lane remainder at least \(19329\). Thus both cuts are strictly within the target. The proof uses three actual basis supports, does not introduce an imaginary repeated anchor, and does not give source-key count credit by itself.


## 12. Two actual mixed windows: split the central mass before paying paired shells

Use distinct named labels \(C=01,X=10,Y=20,V=30,A,B\), where \(A,B\) are actual, possibly same-type mixed windows of depth at most four. The fixed path and both genuine cut options are as in §11. The original eleven-atom guard was independently checked **structured finite**. The grouped coefficient inequalities through the last subsection replace all eleven finite sign verdicts; that analytic replacement is a whole-domain result, not source-key credit.

Every mixed legal slot set in this family is \(I=\{3,4,5\}\) plus a subset \(S\) of at most two actual slots in \(\{1,2,6,7\}\). As a slot weight, write exactly
\[
 \chi_I+\sum_{g\in S}\chi_{\{g\}}
 = (1-|S|/2)\chi_I+\tfrac12\sum_{g\in S}
       \big(\chi_I+2\chi_{\{g\}}\big).
\]
Take this convex decomposition for both labels simultaneously. The true mass, each signed moment, and the score of the same fixed path are separately linear in each of the two weights. Therefore a uniform inequality \(H\le(15/2)Z\) for every paired atom implies it for the original true support. In contrast, adding worst prices for the base and each unweighted shell does not preserve their joint reservation of central mass.

Use atom names \(B_0,F,D,R,T\) for \(\chi_I\), or \(\chi_I+2\chi_{\{g\}}\) for \(g=1,2,6,7\), respectively. Relabeling the two mixed names transposes their roles, and far-right interchange preserves every non-mixed comparison. An isolated far-right slot or two occurrences of the same far-right slot can be normalized to slot 6. If both mixed labels occupy distinct far-right slots, keep the actual ordering and absence of a same-gap factorial. The ordered orientations are handled by exchanging both real labels and the fixed path reference together; the bound is for all fixed paths. These reductions leave eleven unordered atom types with representatives in the following table.

On each basis pair use the §11 average true potential, distinct-endpoint bound \(P\), and sum of row maxima \(R_{\Sigma}\). First sum the true lanes' \(Z,M\) to price the crossed cut. For \(Z\) freeze \(C,A,B\); for \(M_{ij}\) also freeze whichever scored pure labels are not already frozen. Multiply each actual frozen assignment by the two mixed atom factors \(1\) or \(2\) and the genuine factorial, then restore remaining pure windows in the true nested depth order using the §11 insertion product. For \(M\) the comparison is the actual directed sign, zero at a tie after taking the same-gap average. The coefficients have been independently evaluated by the equivalent weighted gap moment formula.

| Atom pair | Separation \(15Z-2P-12R_\Sigma\) | Separation and first crossing \(15Z-2P-12R_\Sigma\) |
|---|---:|---:|
| \(B_0B_0\) | 24884 | 19538 |
| \(B_0F\) | 23856 | 17730 |
| \(B_0D\) | 30724 | 23630 |
| \(B_0R\) | 21636 | 15922 |
| \(FF\) | 25164 | 16796 |
| \(FD\) | 35670 | 26296 |
| \(FR\) | 18800 | 9322 |
| \(DD\) | 43298 | 34040 |
| \(DR\) | 26864 | 16798 |
| \(RR\) | 14912 | 6242 |
| \(RT\) | 20616 | 11998 |

For example, the tight combined \(RR\) has \((Z,P,R_\Sigma)=(13764,64451,5943)\); \(RT\) has \((13092,60763,5238)\). The two are not interchangeable. All strict signs imply \(H\le(15/2)Z\), so the original true score has \(28Z-3H\ge(11/2)Z>0\) for each complete actual cut on one fixed path.

**One price row is paper uniformly.** For \(Y=20\) the row maximum is identically zero. Conditional on actual external gaps, \(Y\)'s support is the true \(X=10\) support plus the immediately preceding gap 2. For a third name \(j\), \(2E_{Yj}\) is the signed triangle \(Y\to j\to X\to Y\). In the part where \(Y\) lies in \(X\)'s support, genuine \(X,Y\) exchangeability cancels that triangle, including all same-gap orders. If \(Y\) is in gap 2, the triangle is \(+1\) exactly when \(j\) is strictly between \(Y\) and \(X\), and \(-1\) otherwise. Conditional on a given \(j\) component, this probability is zero outside gap 2 and the \(X\) core; it is \(1/2\) in gap 2 (true tie order) or for \(j\) uniform on the full \(X\) core; and it is at most \(1/2\) on the true \(C\) suffix of that core. These exhaust the actual or auxiliary mixed-slot supports: each mixed atom weights the full core uniformly and puts its added mass outside the core. The \(X,Y\) columns themselves have zero residual. Hence \(E_{Yj}\le0\) for every column in every genuine lane; summing lanes before pricing preserves the sign. This avoids one entire row of finite comparison checks, but does not settle the other row or potential budgets.

The historical eleven signs, not any native key, path, or score enumeration, carried the initial finite verification. The following four grouped inequalities supersede those sign verdicts.


### Right-shell pair: one shared real head, valid for all equal optional weights \(0\le t\le2\)

Give each mixed label the base \(I\) and a real right-shell slot of weight \(t\). This includes both equal-shell \(RR\) and distinct-shell \(RT\) above. On each true lane the exact matrix is \(M^{(0)}+tM^{(1)}+t^2M^{(2)}\). To obtain the coefficients, freeze the mixed labels in \(I\times I\), in the two true mixed choices with exactly one shell, or at both shells, respectively. Preserve their true same-gap factorial; restore all other labels by the same §11 nested product. For example, the coefficient of \(t^2\) in \(RT\) mass is \(3\cdot5\cdot7+2\cdot4\cdot6=153\) in separation and \(1\cdot3\cdot5=15\) in its first crossing. A same-slot \(RR\) doubles those values. At both shells \(M_{AB}\) is zero for \(RR\) but has absolute value \(Z^{(2)}\) for \(RT\). All other quadratic signed moments for \(RT\) are half the \(RR\) values.

Here are the coefficient triples in increasing degree for the six distinct residuals needed after using skew symmetry, \(E_{iX}=-E_{iY}\) and equality of the two mixed rows on nonmixed columns:
\[
\begin{array}{c|rrr|rrr}
&\multicolumn{3}{c|}{s,\ RR}&\multicolumn{3}{c}{s+x,\ RR}\\
CA&64&577&180&-83&649&210\\
CY&345&105&19&432&132&24\\
CV&840&250&44&1026&306&54\\
AY&147&114&33&195&135&38\\
AV&390&271&74&495&315&84\\
XV&75&25&5&90&30&6
\end{array}
\]
Mass is at least \(7422+1974t+153t^2\). For the four-distinct-endpoints potential, the coefficientwise maxima are bounded by \(36000,11100,2500\); the combined \(RR\) maxima from the true coefficients are \(35753,11016,2474\), and separation has smaller maxima. For replication the combined \(RR\) potential coefficient vectors in order \(C,A,B,X,Y,V\) are \((-4930,-2313,-2313,-690,690,1620)\), \((-1330,-1401,-1401,-210,210,480)\), and \((-210,-336,-336,-38,38,84)\); the corresponding separated vectors are \((-4252,-1950,-1950,-603,603,1434)\), \((-1144,-1257,-1257,-183,183,424)\), and \((-180,-306,-306,-33,33,74)\). Use subadditivity of the maximum of the true distinct-endpoint linear forms, not a separate choice of path per coefficient.

Bound row maxima for \(C,X,Y,V\) by \(1050+650t+210t^2,\ 450+140t+40t^2,\ 0,\ 100+30t+6t^2\), respectively. The maximum residual *to the actual label \(V\)* from either mixed name is bounded by \(a=500+315t+84t^2\); any other head is bounded by \(b=200+140t+170t^2\), including the genuine \(RT\) mixed comparison of magnitude at most \(168t^2\). Since \(a-b=300+175t-86t^2>0\) on \([0,2]\), and the same actual path cannot have two incoming edges into \(V\), charge these two outgoing mixed rows just \(a+b\). This covers an absent outgoing edge as well. Combining the true endpoint potential and joint price gives
\[
 H\le49800+18750t+5560t^2,\qquad
 28Z-3H\ge58416-978t-12396t^2\ge6876.
\]
This coefficient inequality handles both right-shell cases without their endpoint atom sign checks. It does not eliminate the nine other atom-pair checks or raise the pure coverage of the original two-mixed family.


### Left-shell pairs: the same shared-head price without charging an unsigned linear surplus

Give the two mixed labels one optional left slot each, of common real weight \(0\le t\le2\). Keep \(F=1,D=2\), including both genuine coincidences and the distinct \(FD\). Use exactly the previous coefficient extraction and shared real \(V=30\) head. The common lower mass is \(Z\ge7422+2240t+242t^2\). Genuine coefficient insertion gives linear masses \(2240,2448,2656\) in separation for \(FF,FD,DD\) and \(2460,2700,2940\) in the combined measure, respectively; quadratic masses are \(398,242,570\) and \(440,270,640\). The potentials are enclosed between
\[
 -4930-1916t-442t^2\quad\text{and}\quad 1620+780t+208t^2.
\]
For labels other than \(C\) the lower bound improves to \(-2313-480t-150t^2\); for labels other than \(V\) the upper bound improves to \(690+480t+150t^2\). For the two mixed labels in this latter bound, compare their joint coefficient envelope \(-1950+859t+490t^2\) to the stated upper bound; the difference \(2640-379t-340t^2\) is positive on the interval. For the other named labels the bounds are coefficientwise. Therefore the distinct endpoint formula gives \(P\le35753+14440t+3550t^2\).

The residual row bounds for \(C,X,Y,V\) are, respectively,
\[
 1050+508t+138t^2,\quad432+304t+96t^2,\quad0,\quad90+60t+18t^2.
\]
For the two mixed rows let \(a=495+220t+38t^2\) bound their true edges to \(V\); any other head is bounded by \(b=195+190t+50t^2\). To see that the coefficient bounds have not lost signs, after the §11 insertion formula it suffices to check these critical envelopes:
* \(C\to A,B\) is bounded above by \(64+658t+243t^2\) in separation and \(-83+743t+292t^2\) in the combined measure. These lie below the stated \(C\) row bound by concavity, with endpoint minima \(266,47\). The entries \(C\to Y,V\) are bounded coefficientwise by \(432+304t+96t^2\) and \(1026+508t+138t^2\); \(C\to X=-C\to Y\).
* \(X\)'s competing \(C,A,B\) columns are \(E_{CY},E_{AY},E_{BY}\) by antisymmetry and the anchor definition. The last two lie between 0 and \(b\) coefficientwise, and \(X\to V\) has the stated \(V\) row polynomial. The \(Y\) row is covered by the true-support triangle argument above.
* \(V\to A,B\le-390+34t+58t^2\le-90\). The remaining positive candidate in that row is its actual \(Y\) column. In the mixed rows \(-E_{CA},-E_{CB}\) are at most 83 and the two anchor entries are at most \(b\); the bound for the actual \(V\) column follows coefficientwise. The mixed–mixed entry is zero for equal-shell atoms. For distinct \(FD\) it is \(-78t+199t^2\) in separation and \(-85t+220t^2\) in the summed lanes, or the opposite sign for the reverse edge. These follow from the same true slot coefficient formula. The positive direction is below \(b\) by the endpoints of the concave difference (respectively at least 135 and 65); the opposite sign is bounded by \(85t\).

The two mixed rows share at most one use of the true \(V\) head, and \(a\ge b\) on \([0,2]\). Hence they draw at most \(a+b\) in the same real path. Summing the four other rows and the potential gives \(H\le49325+22132t+5590t^2\), and therefore
\[
 28Z-3H\ge59841-3676t-9994t^2\ge12513.
\]
The coefficient envelopes were independently recomputed from the genuine supports, not from the previous atom verdicts. This replaces the left-left \(FF,FD,DD\) finite verdicts by one coefficient inequality. Together with the right-right case, six of the eleven original atom types still require their own guard: \(B_0B_0,B_0F,B_0D,B_0R,FR,DR\). At this stage those six types still used finite checks; the following two grouped inequalities replace them.


### Only one added shell: keep the genuine endpoint ranks

Keep mixed name \(B\) on its base \(I\) and give \(A\) one actual extra shell of weight \(t\in[0,2]\). This treats \(B_0B_0,B_0F,B_0D,B_0R\) at once (the first is \(t=0\)). The combined right slots 6 and 7 are truly interchangeable here: the other mixed name has no extra slot. The actual measure and the signed matrix are affine in \(t\).

The coefficients of \(d=(M_{\cdot X}+M_{\cdot Y})/2\), in named order \(C,A,B,X,Y,V\), from the same frozen-shell moment formula, are as follows. The common constant terms are the earlier \(RR\) constant vectors.
\[
\begin{array}{c|r|r}
g & [t]d\ \text{in separation} &[t]d\ \text{in the summed lanes}\\\hline
1&(-652,1120,-310,-104,104,345)&(-762,1230,-371,-120,120,390)\\
2&(-816,1120,-440,-208,208,341)&(-958,1230,-526,-240,240,390)\\
6&(-572,-987,-270,-183/2,183/2,212)&(-665,-1080,-321,-105,105,240)
\end{array}
\]
In particular \(V,Y\) remain the largest two potentials throughout, and \(C\) the least. Indeed \(d_V-d_Y\ge744-28t>0\) uniformly; either mixed name has \(d_i\le-1950+1230t\le510<603\le d_Y\). The smallest possible mixed value remains above \(d_C\) since \((-2313-1080t)-(-4252-572t)>0\). The second least is the lesser mixed label: \(B\) on a left shell and \(A\) on a right shell, from the signs of their affine differences, and at least one mixed label is \(\le-1950<d_X\). This uses the actual named ranked endpoints in the same measure, not the largest endpoint cost of a shell alone. Thus \(P\le35753+7510t\): the three linear coefficients in the combined cut are \(6251,7506,5710\) respectively, and those in separation are smaller.

For the residuals, subadditivity of a positive row maximum suffices because the endpoint term above is joint. Leading row maxima in either lane sum to at most 2538 (already the \(t=0\) row calculation). The maximal linear coefficients in rows \(C,A,B,X,Y,V\), by the same frozen \(A\) slot and genuine nested insertions, are bounded by \(762,240,371,152,0,150\) respectively over both cuts and shell positions. For clarity, the relevant signed coefficients
\[
 ([t]E_{CA},[t]E_{CB},[t]E_{CY},[t]E_{CV},[t]E_{AB},
 [t]E_{AY},[t]E_{AV},[t]E_{BY},[t]E_{BV},[t]E_{XV})
\]
are
\[
\begin{array}{c|r|r}
g & s & s+x\\\hline
1&(652,6,60,205,-310,104,79,26,99,25)&(762,-19,76,250,-371,120,90,35,125,30)\\
2&(608,-20,120,205,-232,0,-133,52,101,25)&(718,-58,152,254,-286,0,-150,70,130,30)\\
6&(572,5,105/2,125,-270,183/2,212,45/2,59,25/2)&(665,-16,66,153,-321,105,240,30,75,15).
\end{array}
\]
These coefficients are just one genuine extra slot in the weighted moment, with the other mixed label remaining on \(I\). Skew symmetry and \(E_{iX}=-E_{iY}\) give the remaining entries. Hence \(R_\Sigma\le2538+1675t\). The true masses in the linear terms are at least 987, and the true base mass is at least 7422. With these weaker common bounds already
\[
 H\le50981+17560t,\qquad
 28Z-3H\ge54873-25044t\ge4785.
\]
This is one affine bound for the four single-shell (or no-shell) atom types, retaining on each whole measure the genuine endpoint order. Only the two opposite-side choices \(FR,DR\) are left to the last grouped inequality.


### Opposite left–right shells: a common remainder and the complete paper guard

Give \(A\) one real left slot \(1\) or \(2\), and \(B\) one real right slot \(6\) or \(7\), of the same weight \(0\le t\le2\). The two real right slots can be interchanged in this half of the proof because \(A\)'s true location is always at most 5. The separate lanes still have their own fixed signed gap moments, and the combined lane score is added before estimating.

Using the §11 insertion product, the mass coefficient triples for \(FR,DR\) are \((7422,2107,176),(7422,2315,214)\) in separation and \((8100,2310,194),(8100,2550,238)\) in the summed lanes. The linear and quadratic potential vectors are:
\[
\begin{array}{c|c|r|r}
& & [t]d &[t^2]d \\\hline
s&FR&(-1224,850,-1297,-391/2,391/2,557)&(-104,176,-176,-19,19,60)\\
s&DR&(-1388,850,-1427,-599/2,599/2,553)&(-134,176,-214,-38,38,61)\\
s+x&FR&(-1427,909,-1451,-225,225,630)&(-122,194,-194,-22,22,68)\\
s+x&DR&(-1623,909,-1606,-345,345,630)&(-158,194,-238,-44,44,70)
\end{array}
\]
The constant vectors are the earlier base vectors. Throughout \(t\in[0,2]\), \(V,Y\) are the largest two potentials and \(C,B\) the least two. For the potentially close comparisons use \(d_Y-d_A\ge2553-(1427/2)t-175t^2>0\) and \(d_B-d_C\ge2302-382t-134t^2>0\); the other separation of ranks follows directly from these signed coefficients. Thus \(P\le35753+13216t+1422t^2\).

The nonmixed positive row bounds are
\[
 C:1050+407t+46t^2,\quad X:432+218t+44t^2,\quad
 Y:0,\quad V:90+45t+6t^2 .
\]
For reproducibility, the mixed-column \(C\) entries are bounded by \(64+657t+134t^2\) in separation and \(-83+746t+158t^2\) in the sum. The differences from the \(C\) row bound are concave with endpoint minima 134 and 7. The \(C\to Y,C\to V\) entries give their coefficientwise bounds \(432+218t+28t^2,\ 1026+407t+46t^2\). By the true anchors, \(X\to C,A,B\) are \(E_{CY},E_{AY},E_{BY}\); the latter two are nonnegative and bounded coefficientwise by \(195+175t+44t^2\). The \(V\to A\) price is bounded by \(-390+75t+26t^2<0\), the \(V\to B\) price is negative, and only the \(Y\) entry \(E_{XV}\) can maximize that row. This leaves the two mixed rows.

Their shared true \(V\) column is bounded by \(a=495+370t+70t^2\), and all other columns by \(b=195+175t+85t^2\). The only additional signed term is the mixed–mixed edge: both lanes have \(|E_{AB}|\le50t+194t^2\). The difference from \(b\) is \(195+125t-109t^2\ge9\) by its two endpoints; the anchor and \(C\) columns are already covered. These bounds are from the genuine shell product and not from extremizing per sub-law. Because \(a\ge b\) and the real path has only one incoming edge at \(V\), the joint mixed-row price is at most \(a+b\). The other rows and potential give
\[
 H\le 49325+20506t+2928t^2,\qquad
 28Z-3H\ge59841-2522t-3856t^2\ge39373.
\]

**Conclusion of the paper replacement.** The right-right, left-left, one-shell (including none), and opposite-shell bounds cover the eleven basis pairs of the exact positive expansion, already proved independently on the same genuine factorial model. Every basis term has strictly positive signed balance for the same arbitrary fixed path, so the whole actual two-mixed-window family is strict on each of its two genuine cut options. The explicit moment coefficients are short algebraic evaluations in four grouped inequalities, not the initial eleven independent sign checks. We do not assert the stronger structured numerical threshold \(H/Z\le15/2\) from these newer guards: they directly prove the target \(28Z-3H>0\). Original source-key matching and historical deduplication are separate.


## 13. A third genuine mixed window: the shared successor can change with the shell coefficient

**Claim.** Take the real windows \(C=01,X=10,Y=20\) and three actual mixed windows of depth at most four, including at least one actual \(11\). For either normalized cut \(q=4444\) or \(q=3444\), and any fixed named path with weights \((5,6,6,6,5)\), the complete true account satisfies \(28Z-3H\ge3714>0\) in units of \(14!\). Physical reflection, including reversal of the original path, preserves the claim. At least one real \(11\) is essential to this particular proof, not asserted necessary for positivity.

The outer inequalities from \(X\) and \(C\) are \(L_3<U_1\) and \(L_4<U_2\). Only LLLLUUUU and LLLULUUU occur; the first cut keeps the former and the second keeps both. In both charts each mixed window shares the real base band \(I=\{3,4,5\}\), with at most two extra slots from \(1,2,6,7\). There are at most two names with extra slots because one mixed window is a genuine \(11\). For a real extra set \(S\), use the identity \(1_I+1_S=(1-|S|/2)1_I+\tfrac12\sum_{g\in S}(1_I+2\,1_{\{g\}})\). The weights are nonnegative and sum to one. It suffices, by true-weight multilinearity, to cover a chosen shell on each of at most two names with weights \(t_1,t_2\in[0,2]\). The balance for the same fixed path has coefficients at \(1,t_1,t_2,t_1t_2\), including their actual signs.

**Exact common cofactor.** Freeze only \(C,X,Y\) and the names whose shell slots occur in the coefficient. The pure-slot choices are \(\{4,5\}\times\{3,4\}\times\{2,3,4\}\) in separation, and \(\{5\}\times\{3\}\times\{2,3\}\) in the crossing. With frozen counts \(n_g\), \(v=\prod_g n_g!\), \(D=\sum_{g\in I}(1+n_g)=6-[g_Y=2]\), and \(m\) unshifted mixed names, mass is \(vD^{\overline m}\). A frozen name at \(g_f\) compared with an unshifted mixed one has signed fraction \(\sum_{g\in I}(1+n_g)\operatorname{sgn}(g-g_f)/D\), since the distinguished unshifted name may be inserted first. Both names frozen give their exact slot sign; both unshifted average to zero by exchangeability. In particular the \(20\) collision in slot 2 and the two shell names' equal-slot multiplier remain in \(v\); alternating the true right-shell positions makes the signed shell pair nonzero, not a collision. These formulas require only the pure freeze, not the list of full words.

**Price of the coefficients.** Set \(d_i=M_{iX}+M_{iY}\), \(E_{ij}=2M_{ij}-d_i+d_j\). Let \(P_2=5(\max d-\min d)+(\text{second largest }d-\text{second smallest }d)\), with actual distinct endpoint ranks. Telescoping gives \(H\le(P_2+6R_2)/2\), where \(R_2\) bounds the sum of the positive residuals used by the fixed path. In the base coefficient the three unshifted rows all request actual head \(Y\); at most one can use it. In each single-shell coefficient the two unshifted rows instead both request the actual shifted mixed head; at most one can use it. Charge alternatives from that same signed matrix, not from another law. The doubled savings relative to unconstrained row maxima are: base \(588,448\); single shell \(F\) or \(R\), \(486,600\); single shell \(D\), \(336,420\), for separation and the sum respectively. For the double coefficients retain the raw row maxima, including the signed shell pair where the slots differ.

For explicit algebraic verification, put \(F=1,D=2\) and \(R=6\) or \(7\); \(RT\) means distinct right slots. The cofactor formula gives these tuples \((Z,P_2,R_2)\), with the row rebates just described:
 
| Coefficient support | Separation | Separation + crossing |
|---|---:|---:|
| B_0 | (7098,50232,1554) | (7980,60900,2492) |
| F | (906,15138,1950) | (1020,17580,2388) |
| D | (1056,16680,1704) | (1200,19500,2148) |
| R | (906,10740,1950) | (1020,12228,2388) |
| FF | (266,4952,630) | (300,5740,768) |
| FD | (158,2958,628) | (180,3460,744) |
| FR | (133,2845,556) | (150,3224,654) |
| DD | (366,6180,558) | (420,7260,708) |
| DR | (158,3160,628) | (180,3604,744) |
| RR | (266,3392,630) | (300,3840,768) |
| RT | (133,1696,556) | (150,1920,654) |

Thus the complete reserve has a lower bound
\[
 109410-19302(t_1+t_2)-7122t_1t_2
 \ \ge\ 109410-4(19302)-4(7122)=3714 .
\]
The proof does not require a positive reserve for individual signed coefficients; base mass is used only once in this polynomial. It does not require re-optimizing a path in any coefficient and does not treat the bounds as independent accounts. The remaining mode with three shell-bearing names would have a cubic term and is not included.


## 14. Three shell-bearing mixed names: use one endpoint potential, then count true collisions

**Claim.** In §13, allow all three mixed windows to differ from \(11\). With the real D9 capacities kept, the same physical cuts and every same named path satisfy \(28Z-3H\ge336>0\) in factorial units. This is the complement to §13 for this actual pure triple and its physical reflection.

The extra slots of the five possible mixed types \(31,21,22,12,13\) are, respectively, \(FD,D,DR,R,RT\), where \(F=1,D=2,R=6,T=7\). The two D9 inequalities \(n_2+f_2+f_3\le2,\ n_1+f_1+f_2\le2\) bound the number of names containing \(D\) and \(R\) by two. Each of \(F,T\) is unique. For each choice of at most one real extra slot per name, freeze the extra slots and the three pure labels, and insert the remaining identical base bands by the exact cofactor in §13. The true law is the sum of these coefficients with unit weights, not the sum of unrelated extremal measures. A same-slot pair supplies the genuine factorial; when shifted slots are different, their mutual sign is retained.

Here use \(d_i=(M_{iX}+M_{iY})/2\) and \(E_{ij}=M_{ij}-d_i+d_j\) (half the corresponding quantities in §13). Write the actual-path endpoint price on the **whole summed law** as \(P=5(\max d-\min d)+d_{\rm second\,max}-d_{\rm second\,min}\). The coefficient residual budget is the sum of upper bounds \(6R_c\), where \(R_c\) is the sum of positive row maxima of its own signed matrix, with the genuine repeated-row head rebates below. Thus \(H\le P+6\sum_c R_c\); these estimates all apply to the same originally fixed path.

### The whole endpoint price is at most \(14Z/3\)

In a coefficient let \(k\) be the number of shifted names and \(p\) the number at slot \(D\). Apart from a shell-only factorial factor \(\chi=\prod_{g\notin I}(\#\text{shifted at }g)!\le2\), freeze the three pure slots with factorial weight \(v=\prod_g n_{g,\rm pure}!\,(p+1)^{[Y@2]}\) and insert the \(3-k\) unshifted names with \((6-[Y@2])^{\overline{3-k}}\). This accounts for the possibility that the pure \(20\) and the shifted \(D\) slot collide. Specifically \(d_Y=-d_X=Z(Y@2)/2\) in each coefficient: away from slot 2 the two pure slots are exchangeable and at slot 2 the true \(Y\) precedes \(X\). The pure \(C\) is later in endpoint order than the two anchors, hence \(d_C\le0\). From these same frozen pure triples the unmultiplied tuples \((Z,5(d_Y-d_C),Z(Y@2))\) are:
 
| \((k,p)\) | Separation | Separation + crossing |
|---|---:|---:|
| 0,0 | (7098,23625,1050) | (7980,28560,1260) |
| 1,0 | (906,3075,150) | (1020,3720,180) |
| 1,1 | (1056,4050,300) | (1200,4920,360) |
| 2,0 | (133,462.5,25) | (150,560,30) |
| 2,1 | (158,625,50) | (180,760,60) |
| 2,2 | (183,787.5,75) | (210,960,90) |
| 3,0 | (23,82.5,5) | (26,100,6) |
| 3,1 | (28,115,10) | (32,140,12) |
| 3,2 | (33,147.5,15) | (38,180,18) |

The base credit for \(4Z-5(d_Y-d_C)\) is at least 3360. The costs are at most \(2\cdot120\) from single \(D\), \(240\) from the sole possible \(DD\), \(8\cdot40\) from double coefficients using \(D\) and a different slot, and \(8\cdot56\) from the triples (already allowing \(\chi=2\)). Other coefficients are nonnegative. Thus \(5(d_Y-d_C)\le4Z\). For \(Z/7-d_Y\), the base credit exceeds 489; any negative singles cost at most \(2\cdot9\), all doubles at most \(12\cdot30\), and all triples at most \(8\cdot8\). Hence \(0\le d_Y\le Z/7\).

For each mixed name \(i\), first fix which other names shift. When \(i\) remains on its base, the smallest possible \(d_i/Z\) in the resulting true coefficient is \(-3/7\): in the six \((k,p)=(0,0),(1,0),(1,1),(2,0),(2,1),(2,2)\) groups the unmultiplied combined-cut \(d_i\)'s are \(-2520,-330,-450,-50,-70,-90\), and in separation they are \(-2016,-264,-360,-40,-56,-72\). Divide by the corresponding unshifted masses in the table. Fixing all other actual slots gives at least five total insertion rank positions across the base (from \(C,X\) and its three gaps), and the right shell gives at most three (at most two in \(R\), one in \(T\)). A right shift has \(d_i/Z=-1\), whereas any left shift contributes nonnegative \(d_i\). Thus the true full normalized minimum is at least \(-\frac58\frac37-\frac38=-9/14\).

For its upper bound zero, a name with no left option has negative base and nonpositive right contributions. A name with only \(D\) to the left has nonpositive sum of its base and \(D\) coefficients conditional on the other shifts: the frozen cofactor gives respective upper bounds by number of other shifts \(0,1,2\) of \((-1110,-69,-5)\) in separation and \((-1500,-120,-12)\) in the full cut. Two other \(D\)'s are impossible in this comparison. For the unique \(FD\) name \(31\), the unshifted-other group of its three alternatives (base, \(F,D\)) supplies 204 or 480 toward \(d_i\le0\). With one other shift to a right slot the excess is at most 2 or 0; with one shift to \(D\) it is at most 89 or 60 (only one such other name). With two other shifts the excess is at most 23 or 20, including their true collisions. These same-other-shift sums follow from the pure freeze and, for example, their separation values with other states \((0,D),(0,R),(D,R),(R,R),(R,T)\) are \(89,2,23,12,6\), respectively, where 0 denotes the base band; full-cut values are \(60,0,20,4,2\). At most four one-shift options of the former kind and four two-shift options exist, so the base surplus pays all excess once. Consequently \(d_i\le0\) for every mixed name.

The largest potential is now \(d_Y\), the second largest is nonpositive, and only \(C\) may fall below \(-9Z/14\). The contribution \(5(\max d-\min d)\) is bounded by \(4Z\) if \(C\) minimizes and by \(5(1/7+9/14)Z<4Z\) otherwise. The second-rank contribution is at most \(2Z/3\). This proves the claimed endpoint budget without picking endpoints coefficientwise.

### Residual costs, with the real six-shell inventory

For the base coefficient the three base rows want the actual \(Y\) head; after one obtains it, their remaining two row prices are at most 0 (separation) or 98 (full cut). For any single-shell coefficient the two unchanged rows both request the actual shifted head, which at most one can use. These are distinct from charging the true factorial collision in the coefficient; no source or column price is used twice. For doubles and triples one may use the sum of raw positive row maxima. The frozen formula then gives \(18R_c-14Z_c\) as follows, using actual occupied slot numbers, not window types:

| Slots shifted in coefficient | Separation | Separation + crossing |
|---|---:|---:|
| none | −85386 | −89292 |
| 1, 6, or 7, singly | 4866 | 7212 |
| 2, singly | 552 | 2532 |
| 12, 26, 27 | 3440 | 4176 |
| 16, 17, 67 | 3142 | 3786 |
| 22 | −102 | 492 |
| 66 | 1946 | 2712 |
| 126, 127, 267 | 940 | 1100 |
| 166 | 1696 | 1972 |
| 167 | 848 | 986 |
| 226, 227 | 1056 | 1276 |
| 266 | 1700 | 1984 |

The notation 22 in this table is actual slots \(2,2\), not the window \(22\). The table follows by the same rank formula in §13 (frozen-to-frozen sign, unchanged-to-unchanged zero), and then \(E_{ij}=M_{ij}-d_i+d_j\) in one measure. Only these triples are possible: there can be no three left-bearing names nor three right-bearing names, by the two capacity inequalities for \(D,R\); \(F,T\) cannot repeat. Same-slot pairs 22 and 66 retain their factorial and the additional pure collision if applicable. The proof uses bounds on total numbers of competing coefficients, not a test of any window-profile or path sign.

In \(6\sum R_c-(14/3)Z\), the separation base supplies 28,462. Even six singles, twelve doubles and eight triples cost at most \(6\cdot1622+12\cdot1147+8\cdot567=28032\). In the combined cut the base supplies 29,764. At most five extra slots across the names yield at most five singles, eight doubles and four triples, for at most \(5\cdot2404+8\cdot1392+4\cdot662=25804\). With six, the actual types must be \(13,22,31\), so the three shell sets are exactly \((R,T),(D,R),(F,D)\). Now count the slots, not the labels' separately optimized debts:
- singles contribute at most \(4\cdot2404+2\cdot844=11304\);
- doubles: one \(DD\) at 164, six \(D\)-with-non-\(D\) at most 1392 each, one \(RR\) at 904 and four other doubles at most 1262 each;
- triples: exactly two with both \(R\)'s at most 662 each, and six others at most 426 each.

The sum is 29,652, leaving at least 112. Therefore \(6\sum R_c\le(14/3)Z-112\) on both true cuts. Joining the two budgets proves \(H\le(28/3)Z-112\), i.e. the claimed true balance at least 336. The real three-shell complement and §13 have now covered the entire actual three-mixed family for the stated pure triple; neither proof claims the removal of a pure anchor.
