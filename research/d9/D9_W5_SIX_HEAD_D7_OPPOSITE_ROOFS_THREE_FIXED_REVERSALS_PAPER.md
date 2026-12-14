# Three fixed reversals for the D7 head with two actual D13 roofs

## Theorem

Let \(P\) be a finite poset with at most nine incomparable points per point, two actual minima \(a,b\), and \(P\setminus\uparrow a=\{b,c\}\), where \(\uparrow a\) includes \(a\). Suppose the actual eight-point ideal ordered as \(a,b,u,v,c,R,W,S\) has complete zero-based masks
\[
(0,0,1,1,2,7,13,13).
\]
Assume this is a prefix of the complete lexicographically least topological mask sequence in \(K_c=P\setminus U_{\rm strict}(c)\), after fixing the first five labels. There is no exhaustion assumption on \(K_c\). Write \(Z=|\mathcal L(P)|,\ \delta(xy)=3N(x\prec y)-Z\) in the original uniform extension law. Then
\[
\boxed{10\delta(vu)+6\delta(cv)+4\delta(Rc)>0.}
\]
The same theorem holds whenever, after retaining a true complete exterior word and removing the six head labels \(a,b,u,v,c,R\), all true exterior points wait for \(a\), and every such word has at least one of the three first-point conditions below. No identical full successor sets are needed for \(W,S\), and no specific chronological order of the two roofs is assumed.

## Genuine first point and joint moments

If an exterior point missing both \(c,u\) existed, a minimal such point would have all its true strict predecessors among \(a,b,v\): the two named roofs and \(R\) genuinely require \(u\), and an exterior predecessor of an offending point is itself an offender. It belongs to \(K_c\), and its full mask is at most \(11\), so it would preempt the displayed first \(13\). Likewise, a minimal exterior point missing \(c,v,R\) would have all true predecessors among \(a,b,u\), mask at most \(7\), and preempt the first \(13\). No spurious requirement is imposed on a genuine successor of \(c\).

With \(h_x\) denoting the number of exterior letters before the first true successor of \(x\) (use the word length if none), the actual first exterior point is either in the named pair \(W,S\) and above \(u,v\), above \(c\) and hence also \(b\), or above \(u\) and at least one of \(v,R\). Moreover \(h_a=0\). Thus the three conditions, not necessarily disjoint, are
\[
 (h_b,h_c)=(0,0),\qquad (h_u,h_R)=(0,0),\qquad(h_u,h_v)=(0,0).
\]
Write \(b,u,v,c,r\) for the corresponding integer shapes below. The true edges give \(b\le c\), \(u\le r\); D9 supplies \(c,v\le5\), \(r\le7\), since \(c,v\) each already have four incomparable head labels, whereas \(R\) has two. In this D7 model the bound on \(b\) is inherited from \(c\), not read from the old D5 head.

Use the [same joint simplex as in the D5 proof](D9_W5_NATIVE107_R1_R8_SIX_HEAD_FIXED_COMPARISONS.md): fixed literal exterior order, one low window before the first exterior letter, and high cutoff excesses \(B,U,V,C,R\) that are nested prefixes of the same independent unit exponential increments. This is exact up to the common positive scale for six inserted labels, from the Dirichlet spacings of the actual word. Same-gap literal orders are counted separately. The rising-factorial moment rule is
\[
 E\prod_{i=1}^k X_i=\prod_{i=1}^k(x_i+i-1)
\]
for nested prefixes with shapes \(x_1\le\cdots\le x_k\). In particular, for a nonnegative degree-\(d\) polynomial in the increments, multiplying by a prefix of shape \(x\) increases its expected value by a factor at most \(x+d\); enclosing prefixes give equality termwise. Both formulas follow by grouping monomial powers of independent exponentials.

For each possible subset \(I\) that lies before the true first exterior point, its raw bitmask uses the ordered six head labels. The low volume is the true count of its low orders after multiplying by \(E[\xi^{|I|}/|I|!]=1\). For the exact total, add the indicated high-high event areas. One may read the following small fixed coefficients directly by starting with \(-20\) per low order and adding \(30,18,12\) when respectively \(v\prec u,c\prec v,R\prec c\) has its winning endpoint already in the low part before the other. Counting members of this six-point ideal is not a cutoff sign check:
\[
\begin{array}{c|rrrrrrrrrr}
I&13&15&19&23&27&31&39&47&55&63\\\hline
Z_I&2&8&3&6&6&20&3&11&9&40\\
\sigma_I&-10&-40&-6&-12&114&62&-24&32&18&112 .
\end{array}
\]
The old sets 37,45 cannot occur with the real \(b<R\). No other low ideal can contain one of the three required first-point pairs.

## Gate \(b=c=0\)

Let \(A=UR-U^2/2\), the exact high area for \(u<R\) with \(U\le R\). The low sets are \(19,23,27,31,55,63\). Discarding only the positive high \(v<u\) contribution in set 19 leaves
\[
112+62r+18v+114EA-12E(VR)-6E(VA).
\]
Since \(A=U(R-U)+U^2/2\) is a nonnegative polynomial in the increments, \(E(VA)\le(v+2)EA\). Also \(E(VR)=vr+\min(v,r)\le v(r+1)\). Thus the bound is at least
\[
112+(62-12v)r+6v+(102-6v)EA>0
\]
because \(v\le5\).

## Gate \(u=r=0\)

The low sets are \(39,47,55,63\). Put \(K=\int_0^C(V-t)_+\,dt\). The exact signed count is
\[
112+32c+18v-24E(CV)+54EK .
\]
If \(C\le V\), then \(K=CV-C^2/2\), and its combined contribution with the negative term is \(30E(CV)-27E(C^2)\ge0\). If \(V\le C\), the total instead is
\[
112+(32-24v)c+21v+27v^2.
\]
This is positive for \(v=0,1\). For \(v\ge2\), use \(c\le5\) to get at least \(272-99v+27v^2>0\), whose discriminant is negative.

## Gate \(u=v=0\)

The low sets are \(13,15,31,47,63\). Let \(H=\int_0^C\min(R,t)\,dt\). Write \(A'\) for the true three-head high volume in the windows \((B,C,R)\) with \(b<c\) and \(b<R\), and \(G'\) for the part of that same volume with the event \(R<c\). The exact expression is
\[
P=112+62r+32c-40E(CR)+96EH-10EA'+24EG'.
\]
If \(R\le C\), fixing the high coordinate of \(b\) leaves the two independent intervals \((b,R)\) and \((b,C)\) for \(R,c\). The upper end for \(c\) is no smaller, so \(G'\ge A'/2\). Since \(H=CR-R^2/2\), the remaining \(56E(CR)-48E(R^2)\) is nonnegative.

If \(B\le C\le R\), put \(A=BC-B^2/2\). Direct ordered integration yields
\[
H=C^2/2,\qquad A'=RA-CB^2/2+B^3/3,\qquad G'=C^2B/2-CB^2/2+B^3/6 .
\]
The \(r\) dependence is affine after joint prefix moments: \(E(CR)=c(r+1)\), \(E(RA)=(r+2)EA\). Hence the minimum over \(c\le r\le7\) is at \(r=c\) (already handled) or at 7. At 7 the expanded polynomial is
\[
f(b,c)=546-240c+48c^2+b(12c^2-61c-101/3)+b^2(33-7c)+(2/3)b^3 .
\]
Write \(x=c-5/2\). This is
\[
(48+12b)x^2-(b+7b^2)x+246-(667/6)b+(31/2)b^2+(2/3)b^3 .
\]
For \(0\le b\le3\), the final constant and first two powers of \(b\) give at least 52 (the quadratic decreases to \(b=3\)), while completing the square costs at most \(66^2/192<23\). For \(3\le b\le5\), the derivative in \(c\) at \(c=b\) equals \(17b^2+35b-240>0\); by convexity and \(c\ge b\), use
\[
 f(b,b)=546-(821/3)b+20b^2+(17/3)b^3.
\]
This has value 58 at 3 and derivative at least \(-2/3\) on \([3,5]\), so is strictly positive. The range contains every genuine joint cutoff, and no enumeration of cutoff signs is used.

All three actual first-point gates give a strict score on every true exterior word. Reassembling the fibers preserves both fixed inverse directions and their full original weights.

## Native application and first failed old price

Frozen 085 phase0/mode0, physical cid172, r2 literal \(\texttt{01234576}\) and r12 literal \(\texttt{01234567}\), flattened zero-based ordinals 651, 661. Both literals put \(u\) before \(v\), \(v\) before \(c\), and \(c\) before \(R\), so the three pairs proved above are genuine fixed inverses for both; no interchange of the later full poset or canonical renaming is done. The remaining two inverse terms in the old bank are not used, and the proved weighted score is not claimed numerically equal to the original equal price.

The full masks \((0,0,1,1,2,7,13,13,13,479,991,2015,4063)\) give a genuine width-five D9 example in the same canonical entrance: \(K_c\) has exactly one more D13, all remaining labels lie in the common chain above \(c\), and \(3N(ba)=2304<2958\). Its exact vector \((Z,N(vu),N(cv),N(Rc))=(2958,1416,486,690)\) gives \((\delta_V,\delta_C,\delta_T)=(1290,-1500,-888)\). Thus the older D5 ratio \(9:6:4\) really fails on the original law with score \(-942\), whereas the new ratio is positive (348). This is a weight obstruction, not a failure of the inverse set. A third genuine D13 also shows why the older selected-roof support condition cannot simply be assumed.

The analytic proof was independently checked. The source-grade anti-join and update, if applicable, are deliberately separate from this mathematical result.
