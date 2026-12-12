# Single a-private child, real c-supported e: explicit analytic rank guard

Let \(P\) be a finite poset of maximum incomparability degree at most nine. Assume exactly three actual minima \(a,b,c\); the complete second layer outside the true successors of b is exactly d,e; the full predecessors of d are {a}, those of e are {c} (private, \(\epsilon=0\)) or {a,c} (shared, \(\epsilon=1\)). In both types this proves the same fixed inverse \(\Pr(c<d)>1/3\), hence the original majority comparison \(d<c\) cannot be strict \(2/3\). No varying pair, rank scan, or fixed-size certificate positivity test occurs. All original true conditional cutoffs and slot multiplicities are kept.

## Exact signed moment and symbolic extraction

On the true retained simplex let A,B,C,D,E be the true first-successor cutoffs of a,b,c,d,e (or endpoint 1), with \(A\le D,C\le E\), and \(A\le E\) in the shared case. The complete second layer gives \(\min(B,D,E)=\xi\), the genuine first retained coordinate. Use the same exact signed moment for \(3[c<d]-1\),
\[
P=B\int_0^D\Bigl[3V(\min(A,s),\min(C,s))-V(\min(A,s),C)\Bigr]\,ds,\qquad
V(T,U)=T(EU-U^2/2)-\frac{\epsilon}{6}\bigl[T^3-(T-U)_+^3\bigr].
\]
It integrates the same \(E-c-\epsilon(a-c)_+\) factor, not a lost or duplicated e-mass. All true ranks are ≤7 except possibly shared E at rank eight, where it is uniquely last. The complete first-cutoff split is B first, D first (A coalesced), or E first (C coalesced, also A in the shared case). Ties may be ordered compatibly. Assign the positive Gamma base first shape 1 and the real successive gaps; either total gap is ≤6 or E's last gap is exactly \(7-\sum g_{\rm earlier}\), with the remaining sum ≤6.

Below all coefficient comparisons are in the Newton basis, with \(C_m(x)=\binom{x}{m}\). For independent reconstruction, form each prefix cutoff from \(U_0,\ldots,U_m\). Split the displayed integral at A and C if before D, and integrate each resulting \(s^j\) on \([l,r]\) as \((r^{j+1}-l^{j+1})/(j+1)\). Positive-part branches are decided only by the current cutoff order (the minima are then either the running integration variable or a fixed cutoff). Replace \(U_0^n\) by \(n!\) and \(U_j^n\), \(j>0,n\ge 1\), by \(\sum_{q=1}^n n!\binom{n-1}{q-1}C_q(g_j)\); a zeroth power is 1. For the rank-eight section substitute the actual last gap first and use the same finite differences to change polynomial basis. This is fixed symbolic expansion, after which the inequalities below prove the sign over the whole rank constraint. The comparison is not conditioned on an artificial draw. True Dirichlet integration restores one positive fifth radial factor per retained order.

## A. All real cutoff ranks ≤7 (both types)

**B first.** For gaps \(i,j,k,l\), both types have the following Newton lower envelope (omitted coefficients are nonnegative):
\[
35+70i+55j+9k+12l-\bigl(3+3i+2j+ij+C_2(i)\bigr)\bigl(kl+C_2(k)\bigr).
\]
The listed negative terms are exactly the common lower coefficients: coefficients of \(kl,C_2(k)\) are each \(-3\) times 1 and i, \(-2\) times j, \(-1\) times ij and \(C_2(i)\). The listed positive terms are common lower bounds; private constants and linear i,j are 45,90,63. The allowed orderings after first B are shuffles of \(A<D,C<E\), and shared additionally \(A<E\).
Set \(s=k+l\), so \(kl+C_2(k)\le C_2(s)\). The baseline \(35+9s-3C_2(s)\) is concave on \([0,6]\) and ≥35 by its endpoints. For \(j\ge1\), \(2j C_2(s)\le20j\). If \(i\ge1\) and \(t=i+j\), the i-debt divided by i is bounded by \((t+2)C_2(6-t)\), since \(j+(i-1)/2\le t-1\). This is at most 30 at \(t=1\), and at most 48 at \(t\ge2\) by \(t+2\le8\) and \(C_2(6-t)\le6\). The actual 70i and 55j pay these separately. Thus the whole envelope is ≥35.

**D first.** Coalesce A first. With gaps \(i,j,k\) after D, and \(C<E\), the common lower envelope is
\[
35+19i+9j+7k-2ik-3ij-ijk-2iC_2(j)-3C_2(i)-2C_2(i)k-3C_2(i)j-3C_3(i)-3jk-3C_2(j).
\]
Only the constant and coefficients at i,k are higher in the private case (45,21,9). Put \(s=j+k\). Then \(2ik+3ij\le3is\), \(ijk+2iC_2(j)=ij(s-1)\le is(s-1)\), and \(3jk+3C_2(j)\le3C_2(s)\). A lower bound is
\[
35+19i+7s-is(s+2)-3C_2(i)(1+s)-3C_3(i)-3C_2(s).
\]
It is concave in s, so test the two algebraic endpoints 0 and \(6-i\), not the individual ranks. At 0 it is \(35+(39i-i^3)/2\), concave in i and ≥35 at the endpoints over \([0,6]\). At \(6-i\) it is \(32-10i+2i^2=39/2+2(i-5/2)^2\ge20\) for integer i. Thus the D-first reserve is at least 20.

**E first.** The coalesced C=E polynomials for the allowed orders have no negative Newton terms. The constant is 45 private, 35 shared. For checking the reported sign directly: in the three private orders of A,B,D after E with A<D, their componentwise minimal nonzero coefficients on \(100,010,001,011,020,101,110,111,120,200,201,210,300\) are \(57,30,9,6,6,8,18,2,2,30,2,4,6\), respectively. In the two shared orders of B,D after A=C=E, their componentwise lower coefficients on \(10,01,11,20\) are \(31,7,4,8\), and the constant 35. All remaining coefficients are nonnegative. (Equivalently use the compact V formula with C=E and extract the coefficients directly.)

## B. Shared E actually at rank eight

E-first is impossible. Substitute its genuine last gap, never a change of window weight.

**D first.** The only remaining orders are D=A,B,C,E and D=A,C,B,E. Let \(i,j\) be the first two gap sizes. Both exact expressions have baseline
\[
f(i)=119-5i-9C_2(i)+3C_3(i).
\]
In the first order the remaining terms are
\[
(i^2-4i-21)j+(i+3)C_2(j).
\]
At fixed i their forward difference in j is at most \(-2i-6\), since \(j\le5-i\) when there is a next admissible j. Therefore the lower value occurs at \(j=6-i\), where the total is exactly \(38-4i\ge14\). In the second order the remaining term is \([31-8i+C_2(i)]j\). This coefficient is ≥1 for \(i\le5\) and j=0 if \(i=6\); \(f(i)\) is decreasing on the integer range by the difference \(-5-9i+3C_2(i)\), so the total is at least \(f(6)=14\).

**B first.** The three actual orders of A,C,D before E are ACD, ADC, CAD. With gaps \(i,j,k\) up to the point before E, the common coefficient lower bounds for the constant and i/j/i²/i³ terms in Newton form are \(119+166i+109j+94C_2(i)+11C_3(i)\). The terms depending only on k are exactly \(-21k+3C_2(k)\) in ADC, and \(112k\) in the other two, so use the former as a common lower function on \(k\le6\). The full possible remaining negative envelope, omitting nonnegative terms, is precisely the negative of
\[
\begin{aligned}
&9jk+4C_2(j)k+4C_3(j)\\
&+15ik+2iC_2(j)k+2iC_3(j)\\
&+4C_2(i)[jk+C_2(j)]
 +8C_3(i)(j+k)+5C_4(i).
\end{aligned}
\]
This list exhausts the negative Newton entries other than the pure k coefficient. Pay its first line from \(109j\): for \(j\ge1\) the price per j is at most \(45+25/2+40/3<109\), using \(j+k\le6\) and \(k+(j-1)\le5\). Pay the second line from \(166i\): for \(i\ge1\), \(j+k\le5\), and its price per i is at most \(75+25+20<166\). For the last line the first term uses at most \(24C_2(i)\), since \(j+k\le4\) when \(i\ge2\) and \(jk+C_2(j)\le C_2(j+k)\). The two last terms cost at most \((24+15/4)C_3(i)\) (they vanish below degree three). After using \(11C_3(i)\), the residual is at most \((67/4)C_3(i)\le(67/3)C_2(i)\), less than the remaining \(70C_2(i)\). These are disjoint analytic payments. Finally the base \(119-21k+3C_2(k)\) decreases for \(0\le k\le6\) and is at least 38.

Thus the original one-pair signed integral has a common strict reserve **14** before the positive Dirichlet radial normalization. Both true predecessor types are covered. The bound uses only exact symbolic coefficients of the low-degree moment and elementary inequalities over the actual rank-sum budget, not a finite positivity pass over coefficient indices or rank boxes.

## Original reference and coverage (audit appendix)
 
The credited original induced order is `abdce`, so the inverse (c<d) is fixed in the original comparison. In the frozen three-minima source, 210 normalized keys (435 raw aliases) satisfy this original gate. Against the rebuilt 3,803 accepted keys in the same source family, the only overlap is 16 keys (28 aliases) already covered by the anchored four-mark stopping theorem. The net is **194 complete keys, 407 aliases**: the private parent type contributes 97/254 and the shared parent type 97/153. Sorted numeric tuple, comma, LF SHA-256: `7a1d23a8bb01834625be701dcafb78f962eb0a4711791f224713cb7dc6923cf9`. Other width-four banks are disjoint by their original source family. This credit does not include the distinct original order `adbce`.

## Application to the original induced order `adbce`

The reference may place \(d\) before \(b\), with all true predecessor hypotheses unchanged. The proof only integrates \(b\) over its actual release interval \([0,B]\) and uses that cutoff in the true rank constraints; it does not use the orientation of \(b,d\) in the fixed comparison. The given order \(\texttt{adbce}\) still has \(d\prec c\), so the same strict lower bound \(\Pr(c\prec d)>1/3\) applies without a new sign proof.

An independent replay of all original aliases gives 158 complete new keys / 325 aliases: 79 / 201 for \(\{c\}\), 79 / 124 for \(\{a,c\}\). Use the same true second-layer filter as above, with the literal projection set to `adbce`. Sorted numeric tuple-comma-LF SHA-256: `a527d2ead73acfe0748b68e67735662d0790c075e0e3f751527e19328b16c843`. Zero intersection with the old 47,950 floor, with the 194 previous keys (which require \(b\) before \(d\)), and with the 96 sole-\(c\)-qualified keys (which require \(c\) before \(d\)). Together the two original applications of this theorem contribute 352 new keys, not two distinct mathematical results.
