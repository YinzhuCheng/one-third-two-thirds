# TWO r8: full paper proof of the original four inverse events

For the exact native eight-label downset of the literal `abuvcwxd`, the original unit score \(3(N(v\prec u)+N(c\prec v)+N(x\prec w)+N(w\prec c))-4Z\) is strictly positive under the original extension law, even on every actual exterior literal order. The two chosen marks above \(u\) are not assumed to be the only distinguishers or to share exterior successors. Use all the absolute D9 cutoff hypotheses of the actual source. No new score is substituted and no finite sign sweep is used.

The disjoint original positions are: both actual u,v late ([strict-v cutoff](D9_TWO_DISTINGUISHERS_STRICT_LATE_CUTOFF_PAPER.md), [non-strict reverse leaf cutoff](D9_TWO_DISTINGUISHERS_NONSTRICT_LATE_REVERSE_LEAF_PAPER.md), [ordered nonnested leaf cutoff](D9_TWO_DISTINGUISHERS_R8_FULLY_LATE_ORDERED_NONNESTED_PAPER.md), [actual c early](D9_TWO_DISTINGUISHERS_C_EARLY_SHARED_MOMENT_PAPER.md), and the nested ordered case below); [v early/u late](D9_TWO_DISTINGUISHERS_R8_EARLY_LEAF_COMMON_MOMENTS_PAPER.md#genuine-v-early); [u,v both early](D9_TWO_DISTINGUISHERS_R8_BOTH_EARLY_COMMON_MOMENTS_PAPER.md); and the joint actual u-early/v-late sector. The last is proved by [B at least V and shorter cutoff zero](D9_TWO_DISTINGUISHERS_R8_EARLY_U_LATE_V_JOINT_C_B_GE_V_PAPER.md), or by the two disjoint lower-B cases below. The earlier separate proof of c-early/u-early/v-late is used only for its exact signed formula, never counted as an extra sector.

For completeness, in the nested ordered both-late case \(X\le W\le V\), condition on actual coordinates of exterior, u and c, with shifted \(u=p\). The real x and w intervals share the lower endpoint \(p\), so \(P(x<w)\ge1/2\). The conditional sum \(P(v<u)+P(c<v)+P(w<c)\ge1\): for \(p\ge V\) the first hit is certain; for \(p<V,c\le p\) the first two alone suffice; for \(p<c\le W\) use \(p/V+1-c/V+(c-p)/(W-p)\ge1\); for c beyond W the last hit is certain. This is the missing elementary nested piece on the genuine domain. All four genuine sector proofs use positive original completions, including the case of an empty exterior treated by the terminal endpoint.

## Joint early-u/late-v with actual B=0

Keep the original eight-label marked downset, actual exterior word, and original four unit inverse events \(v<u,c<v,x<w,w<c\). Here actual \(u<\xi<v\) where \(\xi\) is the first exterior coordinate, and \(B=0\) means \(b\)'s actual upper cutoff is \(\xi\). Both genuinely early and late \(c\) are counted on this same word; the early-\(c\) reserve is used once in this proof, not again from a published separate sector. The signed score is \(3\sum N-4Z\). The cutoffs \(W,X,C,D\) have true postfirst rank at most four and \(V\) rank at most three. After holding the exterior order, uniform Dirichlet gaps may be replaced by independent exponentials with common scaling due to homogeneity, and \(\xi\) is the independent first gap. All ranks below are genuine except stated analytic envelopes.

It suffices to take \(W\le X\), \(T=X-W\ge0\). If the actual reverse relation between caps is \(W\ge X\), swap the two placement intervals via \((w,x)\mapsto(x,w)\) on the same held coordinates to compare signed numerators, not to introduce a different probability law. On the common square the integral of \(x<w+w<c\) (sum of indicators) is unchanged by symmetry. On the tail the larger coordinate is w in the actual ordered assignment; if \(w=R>x=L\) its sum \(1+[R<c]\) is at least the reverse counterpart \([L<c]\). Other events and the volume are unchanged. The \(W\le X\) comparison below can therefore use the shorter actual rank as \(W\).

Integrate the actual early \(a,u\) and the first gap once. Put \(E_0=5W^2+32W+89-T(10W+8)+D\{3W^2+22W+57-T(6W-2)\}\). The complete original signed numerator under the remaining gaps is
\[
 VE_0+\int_0^C(D-z)\{V P_0(z)+(V-z)_+ Q_0\}\,dz,
\quad
\begin{cases}
P_0(z)=-15W^2/2-12WT-8W-4T+5+(9X+12)\min(z,W),\\
Q_0=9WX+24W+12T+30 .
\end{cases}\tag{1}
\]
Here \(VE_0\) is precisely the independently checked early-c proof's exact expression. For \(c=\xi+z\), the true late density for \(b,c,d\) is \(\xi(D-z)\) because \(B=0\). At actual \(p=u<\xi\) put \(q=\xi-p,A=W+q\). Leaf volume is \(A(A+T)\), the \(x<w\) volume \(A^2/2\), \(w<c\) volume \((q+\min(z,W))(A+T)\), and adverse constant score \(-4A(A+T)\). Multiply by the true early \(a\) volume \(p\) and by the late v length/inverse hit \(V,(V-z)_+\), and integrate \(p,\xi\) to obtain (1). No \(b\)-tail term remains. If \(C=0\), use signed early-c proof. All subsequent averages below are on true shared gaps and normalize by \(EV\) only when explicitly indicated.

## Zero shorter leaf cap

If \(W=0\), ignore the positive \(f\) term. The debt in (1) is at most \(2 E_V[TD^2]\) under \(V\)-tilt. Thus lower \(89-8E_V T+57E_V D+2E_V TD-2E_V TD^2\). In a genuine V-gap tilt, D shape at most \(h_d+1\), and \(E_V(T\mid D)\) is a positive linear combination of D and a constant. Consequently the ratio for \(E_V TD^2/E_V TD\) is at most \(h_d+3\). Furthermore \(E_V TD\le(h_x+2)E_V D\) because the possible common-gap covariance is at most \(E_V D\). \(E_VT\le5,\ E_V D\le5\). If \(h_d\le3\) the lower is at least \(49-3E_VD>0\); if \(h_x\le3\) it is at least \(49-3E_V D>0\) as well. If both cap ranks are 4, \(T=D\sim\Gamma(5)\) on this true tilt. The former bound before keeping \(+5\) in \(P_0\) is \(-26\). Keep this term on \(T\ge5/4\) to gain \((5/2)E[T^2;T\ge5/4]\ge(5/2)(30-25/16)>26\) (when \(T<5/4\) the late integral is positive and may be dropped). Hence strict also there.

## True c cutoff no later than the shorter leaf, with C≤V

First take \(D\le W\). Pointwise on \(0\le z\le C\le V\), use \(f=(1-z/V)\ge1-z/C\). Under the genuine V-tilt the lower becomes
\[
 E_0+P_0(0)(DC-C^2/2)+(9X+12)(DC^2/2-C^3/3)+Q_0(DC/2-C^2/6).
\tag{2}
\]
Write \(D=C+R,\ W=D+Y\). Decompose V-tilt into its genuine single-gap monomials: \(C,R,Y,T\) have independent Gamma shapes \(c,g,e,m\), nonnegative integers with \(1\le c\le3,\ c+g+e+m\le5\) whenever \(h_c<h_v\). If C=V and the rank is 3 one may instead use the C≥V proof below. In (2), \(g\) may be zero if \(D=C\), and V may extend past W or X; extra tilted gaps only add one shape in the true group in which they fall. 

Use \(C_j=(c)_j,R_2=(g)_2,Y_2=(e)_2\). Expanding (2), its mean is
\[
\begin{split}
 &A-mU+g\{B-mB_T-3(c-1)(g+e+1)(g+e+2)\}
 +R_2(C_0-mM_0)\\
 &\quad+e(D_0-mD_T)+eg(E_1-mM_0)+Y_2F_1,
\end{split}
\]
where
\[
\begin{array}{ll}
A=89+89c+(79/2)C_2+9C_3+(3/4)C_4,&U=8+8c+4C_2+(3/2)C_3,\\
B=89+74c+23C_2+(3/2)C_3,&B_T=8+10c+6C_2,\\
C_0=27+13c-(9/4)C_2,&M_0=6+(15/2)c,\\
D_0=32+32c+10C_2,&D_T=10+6c+3C_2,\\
E_1=32+16c-3C_2,&F_1=5+3c-(3/4)C_2.
\end{array}
\]
The paired cubic comes from \(3(1-c)E[R(R+Y)^2]\). \(A-4U\ge57\) with all remaining coefficients positive. In the g bracket \(B-4B_T=57+34c-C_2+(3/2)C_3\) is increasing for \(1\le c\le3\), and the cubic debit is at most \(3(c-1)(6-c)(7-c)\). For \(c\le2\) these are at least 98 and at most 90, and for \(c\ge2\) at least 155 and at most 120. If \(e>0\), \(m\le3\) so \(D_0-mD_T\ge2+14c+C_2>0\). With \(eg>0\), \(m\le3-c\) makes \(E_1-mM_0\ge0\). Also \(F_1>0\). \(C_0-mM_0\) may be negative only at \(c=1,m=3\) or \(c=2,m=2\) when \(g>0\) (use \(m\le4-c\)), costing at most 10 because \(g=1,e=0\). If \(m=4\), \(g=0\). Thus positive without cutoff sign scans.

For \(C<V\le W<D\), write \(D=W+Y'\) and apply the preceding C<V proof to the baseline \(D=W\). The mean extra coefficient of \(Y'\), using the same lower f bound, is obtained from
\[
 1.5C^3-1.5C^2R-3CR^2+13C^2+10CR+3R^2+42C+22R+57
 +T(2-4C-6R-3C^2-7.5RC),\quad W=C+R.
\]
Here C/R have actual shape \(c+g=k+1\le4\) after V-tilt, both positive; W part independent of \(Y',T\). \(k=h_w\ge2\) and \(E(TY')/EY'\le4-k+1\le3\). Taking that worst value, the coefficient is at least
\(63+30c+4g+(4-1.5g)C_2-12.5cg-3(c-1)g(g+1)+1.5C_3>0\), using \(cg\le4,(c-1)g(g+1)\le6\) and the possibly negative \(C_2\) term at least \(-1\). This proves that subcase.

## V≤C through the shorter leaf

Suppose \(V\le C\) with \(D\le W\), or restrict \(c\le W\) with \(V\le W<D\) and \(C'=\min(C,W)\ge V\). Extend the low c cutoff to \(D\) in the first case, or to \(W\) in the second; these genuine added slots are after V and have \(f=0\). In a split c-gap \(j>h_v\), write \(z\sim\Gamma(j)\) and the gap sum from c to the chosen endpoint \(S\sim\Gamma(K), K\ge1\); these are independent. The V tilt raises z shape to \(J=j+1\); the true d length S biases S by an additional one. To upper bound the sign of the added contribution, set \(T=0\) in the negative coefficient \(-12W-4+9z\) of T in \(P_0\), and lower W to its chosen endpoint where needed, since \(-15W-8+9z<0\). At endpoint \(W=z+S\) the remaining polynomial is \(1.5z^2+4z+5-6zS-7.5S^2-8S\). Under the S tilt its upper mean at \(K=1\) is \(1.5J^2-6.5J-56<0\) for \(J\le5\). Thus all such diagonal extensions with S weight worsen the sign, giving a valid lower bound. If \(D>W\), the other d length part \(Y'=D-W\) does not tilt S. Here \(k=h_w\le3\); the corresponding upper is \(1.5J^2-.5J-18\), nonpositive except possibly \(j=3\), where it is 4. Restoring the actual smaller C therefore costs at most \(4 EV\,E Y'\) in that additional component. These are integrals over genuine added external slots; the rest of the original law is not enlarged.

Evaluate now pinned \(C=D\le W\) or \(C=W\le D\). For a given real D,W,T, the only dependence of the normalized volume on V is through the genuine \(f\) integral, \(Q_0(DV/2-V^2/6)\), increasing on the true \(V\le\min(D,W)\). Conditional on the chosen endpoint scale, the original V tilt makes its prefix ratio Beta\((h_v+1,g-h_v)\), stochastically increasing with \(h_v\); hence the worst normalized sign uses \(h_v=1\) in this envelope. If \(D\le W\), put \(g=h_d,e=h_w-g,m=h_x-h_w\). Exact pinned mean divided by EV is
\[
 A_g+e B_g+e(e+1)C_g+m D_g+em F_g
\]
where
\[
(A_g,B_g,C_g,D_g,F_g)=\left(
399+373g+\tfrac{211}4g^2-\tfrac{25}2g^3-\tfrac94g^4,\
110+68g-16g^2-6g^3,\
\tfrac{19}2+\tfrac34g-\tfrac{15}4g^2,\
-20-\tfrac{67}2g-26g^2-\tfrac92g^3,\
-19-15g-6g^2\right).
\]
These arise by integrating (1) to D, with \(W=D+Y, E Y=e\), true \(T\) independent and \(ET=m\). The exact \(f\) integral conditional on D at rank-one V tilt is \(D^2/(g+2)\); using Gamma shape \(g+1\) for D gives the displayed polynomials. For \(g=1\), \(e+m\le3\) yields lower \(810-252-80>0\), for \(g=2\), \(e+m\le2\) yields \(1220-454-73-24>0\), for \(g=3\) at most one extra rank, total debit at most 476 against \(1473\); \(g=4\) has none and base 1359. This is one bounded-shape polynomial, using uniform coefficient bounds rather than any exterior cap-profile signs.

If \(D>W\), first restrict \(c\le W\). Put \(g=h_w\in\{1,2,3\}\), \(D=W+Y'\) and \(T=X-W\); the two tails may overlap. At the pin \(C=W\), the normalized low polynomial is the preceding one with \(e=0,D=W\), plus \(Y'\) times the exact added coefficients. At \(h_v=1\) their expectations, for \(g=1,2,3\), are respectively \((255,276,245)\) for \(Y'\) and \((-24,-70,-131)\) for \(TY'\). In detail the coefficients before averaging are
\[
 -3W^3+W^2+27W+57+(9W^2+24W+30)V/2,\quad
 2-10W-\tfrac{15}2W^2+(9W+12)V/2 .
\]
The possible overlap is retained using \(E TY'\le(m+1)EY'\), \(m\le4-g\). Thus, after the at-most-4-per-EY' diagonal charge, the extra is \(\ge155 EY',62 EY',-21 EY'\) in the three shapes. The pinned base lower, including \(mD_g\), is at least 558,766,997 respectively.

If the original c cap is past W, add the true tail \(c>W\). Here \(f=0\) and \(P_0=1.5W^2+4W+5-T(3W+4)\). In each real c-slot after W, integrate the independent right d length \(S\) (shape \(\beta\le 5-j\)); the V tilt gives W shape \(g+1\). For negative terms only, enlarge T to all true post-W gaps through rank4, including the split at c. After the d factor its shape is at most \(6-g\). Thus the mean coefficient with d-weight is at least \(-28,-17,3\) for \(g=1,2,3\), respectively; summing the actual slot right-length means costs at most \(168,51,0\) per EV. These debts are strictly below the pinned low reserves. This proves all \(V\le W\), including C<V by the previous section.

## Remaining shape: V>W>0

If \(D\le W\) then C<V and (2) already applies. Suppose \(D>W\). Write \(R'=V-W\), \(Y'=D-W\); \(k=h_w=1\) or 2 because \(h_v\le3\). On actual low c≤W, all c≤V. The unnormalized score is affine in V; evaluate it at \(V'=W\) and add \(R'\) times the exact slope, with the same genuine gaps (an algebraic decomposition, not a substituted conditional distribution). For the slope, from \(P_0+Q_0\) drop every nonnegative term except the possibly negative \(-3WT\), and bound its integrated magnitude by \(3WT DW\). Thus after adding \(E_0\) the mean slope is bounded below by
\[
 E_{R'}[5W^2+32W+89-T(10W+8)+D(3W^2+22W+57-T(6W-2)-3W^2T)].
\]
Under real \(R'\)-tilt, W has its untouched shape k and \(E_{R'}T\le5-k\). In the \(D=W+Y'\) pieces, \(E[R'Y'T]/E[R'Y']\le6-k\) by true common post-W gamma overlap (at most two shape increments). Substitution gives in order the non-D and the W and \(Y'\) coefficient lower \((59,7,35)\) for k1 and \((99,6,7)\) for k2. In particular this low slope is positive. If C≤W there is no other piece and we are done.

For genuine c>W, discard \(f\ge0\), retaining the same \(P_0\) as in the preceding tail. Split V=W+\(R'\). The W piece has the preceding ≤\(168k\) debt for k1 and ≤\(51k\) for k2. For the \(R'\) piece, real post-W cut enlargement through rank four and true \(R'\),d tilts give T shape at most \(7-k\), while W has untouched shape k. The residual coefficient is bounded below by \(-30,-28\) for k1,k2. If \(r=h_v-k\), sum actual \(E[R'S]\) across the real late c slots: for k1,r1 it is ≤\(7+2+1=10\); k1,r2 ≤\(12+8+2=22\); k2,r1 ≤\(5+1=6\). Indeed in a slot up through V, splitting adds one to \(R'\)'s rank, and the covariance with the d length S is at most its shape, or at most one in the single last V slot. After V, \(R'\) is genuinely before c and independent of S. The extra debt is hence bounded by 300,660,168 respectively. Here actual C>W so the low V'=W part is pinned at C'=W. With k1 it supplies at least \(558+155 EY'\ge713\); adding \(R'\)-slope even after retaining only \(59+7+35EY'\) per ER' gives ≥101r. Thus \(713+101>168+300\) and \(713+202>168+660\). With k2 the low base is ≥\(2\cdot766\), already larger than \(102+168\). Both leaf orders follow by the exact coupling earlier. This proves B=0 for every true late-v/early-u carrier, with one use of its own actual early-c donor. The disjoint positive-B case is below.

Actual calibration (not used for signs): full marked/exterior masks (0,0,1,1,2,18,5,5,7,271,799,1823,4095) have true width five and D9, with the first exterior point forcing b and u before it. In the real v-late slice, c-late exact (Z,N_vu,N_cv,N_xw,N_wc)=(2808,0,1170,1404,1072), integer score −294; c-early in the same real exterior word gives (2580,0,2580,1290,228), +1974. The v-late sum is +1680; neither comparison nor rate is changed in this joint count.


## Joint early-u/late-v with genuine 0<B<V

The original eight marked labels in order \(a,b,u,v,c,d,w,x\) have the complete masks (0,0,1,1,2,18,5,5). Fix one true exterior word. We treat u actually early, v actually late, with actual post-first-exterior cutoffs \(0<B<V\), \(B\le C\le D\); the zero-minimum rule indeed then gives \(h_u=0\). Keep the original unit bank \(v<u,c<v,x<w,w<c\); no other fixed event and no v-early count enter. The primitive exact signed polynomials and the proof for \(B\ge V\) are in [the already proved joint B≥V case](D9_TWO_DISTINGUISHERS_R8_EARLY_U_LATE_V_JOINT_C_B_GE_V_PAPER.md), called the companion below. By its actual leaf-swap comparison it is enough to sign reverse cutoff order \(W\le X\). The companion proves the shorter-zero case for every B; assume \(W>0\).

## V>W: actual low tail comparison, including b rank one

If \(D\le W\), use the Δ proof below unchanged (H=D with any Δ gap before or after H). Otherwise \(D>W\). If \(B\ge W\) the companion's \(V>W\) proof already applies, including its explicitly covered \(D<V\) exception: its only use of \(B\ge V\) on the low sector was to pin B and C to W, and \(B\ge W\) suffices. Its high sector bounds use no order between B and V; they discard \(f\) there and preserve the actual split of \(\min(z,B)\). This includes all W of rank one (our B is positive) and w rank two, b rank two. The only added case for \(W<V,B<W\) has actual ranks \(w=2,v=3,b=1\).

In this w2 case \(D>W\) implies \(h_d=3\) or 4 and in particular \(D\ge V\). If \(C=B\) (rank one), there is no c tail, and the exact joint score is strictly positive directly. With true independent unit gaps \(B,L,R,J\), set \(W=B+L,V=W+R,D=V+yJ,T=t_R R+t_JJ\), where \(y,t_R,t_J\in\{0,1\}\) and \(t_J\le t_R\). For the true range \(0\le z\le B\), the late integrand before the \(D-z\) multiplier is \(K_0+zK_1+z^2K_2\), with \(K_0=V(P_0(0)+Q_0)\), \(K_1=V(P_1(0)+9X+12+Q_1)-Q_0\), \(K_2=V(3X+3)-Q_1\). Thus integrate as \(\sum_{k=0}^2K_k (DB^{k+1}/(k+1)-B^{k+2}/(k+2))\) and add \(VE_0\). Termwise unit-Gamma moments give \(5712+1090y-564t_R-454t_J-70yt_R-144yt_J\ge4694\): the coefficient of y is positive and the maximum two negative t switches at y=0 cost 1018. This is a single affine signed polynomial on true independent gap masses, not profile sign checking. Otherwise \(C\ge W\). On the true low c sector through W, raise B to W for comparison. The only c slot affected is the genuine \(j=2\) slot, split its real gap around c. Use independent unit Γ gaps \(B,L,S,R,J\), where \(L,S\) are the left/right pieces of that gap, \(R\) the third and \(J\) the fourth farther gap. Then \(z=B+L,\ W=z+S,\ V=W+R,\ T=X-W\le R+J,\ Y=D-W\le R+J\). The exact signed difference of the clipped B cutoff is
\[
 E\big[L(S+Y)\{V P_1+(S+R)Q_1\}\big].
\]
Here \(P_1\le z^2/2+z+1\) by dropping all negative terms in its expression at \(W=z+S\); the T part \(-T(W+1+3S)\) is nonpositive. \(Q_1=3W^2+6W+6+3T(W+1)\). Thus its positive cost is bounded by the respective two polynomial moments
\[
 E[L(S+R+J)V(\tfrac12z^2+z+1)]=215,\quad
 E[L(S+R+J)(S+R)(3W^2+6W+6+3(R+J)(W+1))]=1410.
\]
These are just finite monomial integrations of a single displayed polynomial (every moment \(E[g^k]=k!\)); there is no cutoff-profile sign table. The earlier V'=W low reserve is ≥1048 and its actual extra R slope has \(Es_0=1494,Es_Y=708,Es_T=-18,Es_{TY}>0\) at the unshifted W shape two. Hence extra low ≥\(1494+708-54=2148\) (\(R\) has shape one, \(Y\) includes it, \(E[RT]\le3\)). The genuine c>W tail uses precisely the previous upper debt 788, which never assumed \(B\ge V\). Thus \(1048+2148-1625-788=783>0\).

## V≤W or D≤W: split v at its real b stopper

Restrict first to actual \(0<v\le B\) (translated post-first-exterior coordinate). Its signed integral is exactly the already signed \(B=V\) formula on these same coordinates; no new probability distribution. For the remaining actual v interval \(B<v\le V\), put \(\Delta=V-B\). In c-late range the true \(c<v\) fraction is at least the step \(f_*=[0\le z\le B]\); when c is genuinely early it is one exactly. Its coefficient \(Q_0+\min(z,B)Q_1\) is nonnegative, so this is a valid lower bound on the original raw score. The result uses the exact companion formula with the factor \(V\) replaced by the actual \(\Delta\) and \(f\) by the step. Decompose \(\Delta\) into its genuine constituent gaps. Each occurrence gives one gap tilt after B; if that gap is split by a retained c it is the sum of the two actual pieces, not a second copy of one weight.

First suppose the selected Δ gap lies inside \(H=\min(D,W)\). In all companion B→C and diagonal C→H comparisons, newly affected c terms are at \(z>B\), hence f_* is zero there and the step endpoint remains the original B even if the b-interval factor is extended. The Δ term shifts one shape, either pre-c z, post-c d-length, or neither. In the B extension the factor \(z-B\) adds one more pre-c degree; maximal z shape is \(J=j+2\le6\). In the diagonal c extension it is \(J=j+1\le5\). If the Δ constituent lies in the post-c span, it only increases that size-biased shape and helps the already negative upper bounds. If it lies in z, Dirichlet scaling of the product, including when both factors include the same constituent, gives exactly the same normalized shape bounds used in the companion. The monotonic derivatives comparing W≥D to W=D in added slots remain negative, and reverse T coefficients in both transfer polynomials are nonpositive. If \(D>W\), the \(Y=D-W\) no-S-tilt transfer estimate still loses at most 20 times its actual mean per Δ constituent (only j3 can owe; the two truncated allocations remain disjoint). No change in early c.

At B'=C=H, keep the step \(z\le B\) at the original B. The true H shape is \(g+1\), \(g=h_H\); the Δ tilt is after B, so its original shape \(b=h_b\ge1\) is unchanged. Conditional on H, \(B/H\) has Beta\((b,g+1-b)\), stochastically increasing in b. The step terms increase with B pointwise, since all \(Q_0+zQ_1\) times \(D-z\) are nonnegative. Thus reduce b to 1 in the actual radial moment. The resulting pinned step moments are *exactly* the companion's previous triangular \(v=1\) pinned moments, with all actual farther gap blocks unchanged. Indeed each involved z monomial \(z^k\) yields a step integral \(B^{k+1}/(k+1)\) and its unnormalized B moment \(E[B^{k+1}]/(k+1)=k!\). For the original triangular true v mass the integral is \(V^{k+2}/((k+1)(k+2))\), with unnormalized moment \(E[V^{k+2}]/((k+1)(k+2))=k!\). For multiplication by any radial power \(H^\ell\), the same factor \((g+k+2)_\ell\) appears: in the step case H shape \(g+1\) and degree \(k+1\), in the original normalization H shape \(g\) and degree \(k+2\). The f-independent parts also agree: actual one Δ tilt in H versus actual one V tilt in H, both give radial shape \(g+1\) and the outside means unchanged. Thus all the companion's pinned signed reserves carry, including the true T,Y overlap. If \(C>W\), both here and there the high c branch ignores f and uses W shape \(w+1\); its ≤408/136/nonnegative tail debt applies per Δ constituent. This covers all selected Δ gaps inside H.

It remains a selected Δ gap outside H. In the current routing (\(V\le W\) or \(D\le W\)), it occurs only with \(H=D\le W\) (possibly \(D=W<V\)) and \(V>D\). Then \(g=h_d\le2\), every c lies through D and there is no high c tail. B→C→D again lowers the step signed numerator: its added slots past the true B have f=0, and the Δ tilt lies outside D so cannot affect the signed z/d-length comparison other than through increasing W or T, which only decrease those added terms. At pinned B'=C=D, the true D shape is g, untouched by the tilt. With true B shape b≥1 reduce b to one as before. The step moment identity now gives the companion pinned triangular formulas with formal inner radial rank \(g-1\) (at g=1 this is merely the same Exp moment polynomial at parameter zero, not an assertion that a real D stopper vanishes). Let \(e,\tau\) be the two true *tilted* shapes of W−D and X−W. They satisfy \(e+\tau\le5-g\) (one real after-D gap increment). Dropping positive T-f terms, the K bound in the companion averaged under D shape one or two is respectively \(-70-32e\) and \(-234-74e\); this follows by substituting \(E[WD^j]=E[D^{j+1}]+eE[D^j]\) in its displayed K.
* g1 has equal baseline \(468+124e+10e(e+1)\) (f,a,b at parameter 0). Subtract at most \((4-e)(70+32e)\); result ≥188 by expansion with nonnegative e coefficients.
* g2 has equal baseline \(936+150e+(5/2)e(e+1)\) (parameter 1). Subtract at most \((3-e)(234+74e)\); result ≥234.

All true Δ portions are paid on their own same signed integral. Together with the v≤B portion, the original \(0<B<V\) cohort is strictly positive after jointly including the true c-early and c-late sectors. This does not sign B=0 for positive shorter cutoff, individual c-late pieces, or whole original source keys. 


**Independent check.** The exact B=0 sum, the later-v step and its same-row moments, and the final unequal-window repairs were independently verified. All branches are disjoint or use the true early-c reserve once inside their own joint integration; no isolated negative sector was assumed positive. Source and grade acceptance are separate.
