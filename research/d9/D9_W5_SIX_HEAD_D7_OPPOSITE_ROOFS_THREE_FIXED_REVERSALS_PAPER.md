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

Frozen 085 phase0/mode0, physical cid172, r2 literal \(\texttt{01234576}\) and r12 literal \(\texttt{01234567}\), flattened one-based ordinals 651, 661. Both literals put \(u\) before \(v\), \(v\) before \(c\), and \(c\) before \(R\), so the three pairs proved above are genuine fixed inverses for both; no interchange of the later full poset or canonical renaming is done. The remaining two inverse terms in the old bank are not used, and the proved weighted score is not claimed numerically equal to the original equal price.

The full masks \((0,0,1,1,2,7,13,13,13,479,991,2015,4063)\) give a genuine width-five D9 example in the same canonical entrance: \(K_c\) has exactly one more D13, all remaining labels lie in the common chain above \(c\), and \(3N(ba)=2304<2958\). Its exact vector \((Z,N(vu),N(cv),N(Rc))=(2958,1416,486,690)\) gives \((\delta_V,\delta_C,\delta_T)=(1290,-1500,-888)\). Thus the older D5 ratio \(9:6:4\) really fails on the original law with score \(-942\), whereas the new ratio is positive (348). This is a weight obstruction, not a failure of the inverse set. A third genuine D13 also shows why the older selected-roof support condition cannot simply be assumed.

The analytic proof was independently checked. The source-grade anti-join and update, if applicable, are deliberately separate from this mathematical result.

## Sharp exterior capacity for the same three reversals (mathematics only)

Keep the **true lower ideal** \(H=(a,b,u,v,c,R)\), complete masks \((0,0,1,1,2,7)\), with \(P\setminus\uparrow a=\{b,c\}\). Every actual exterior point waits \(c\), \(R\), or both \(u,v\). Let \(n\) count the **exterior** points actually incomparable with \(R\); all points except \(R\) retain D9. The reference keeps \(u\prec v\prec c\prec R\), so the three fixed reversals are \(vu,cv,Rc\).
1. \(n\le11\) gives \(K=13\delta(vu)+7\delta(cv)+4\delta(Rc)\ge9\) **on each complete true exterior word**, sharp.
2. When a single fixed actual exterior-minimal roof \(S\) has complete mask 13 or 15, \(n\le12\) gives \(J=6\delta(vu)+3\delta(cv)+2\delta(Rc)>0\) in the **whole law**, by holding the exterior order after deleting \(S\). The 12 bound is sharp for this fixed price even if there are two actual D13 roofs and strict \(b\) minority. No width bound or strict minority is used for either positive theorem.

### Joint moments and the three first gates

Use the genuine joint moments and tied insertion orders above. At a fixed exterior word, let \(b,u,v,c,r\) denote the actual cutoffs, where \(b\le\min(c,r),u\le r,c,v\le5,r\le n\); an empty word has all cutoffs zero. The genuine first-point gate is \(b=c=0\), \(u=r=0\), or \(u=v=0\). Use uppercase time lengths for the nested prefixes in the preceding calculation, so that, e.g., \(\mathbb E(CR)=cr+\min(c,r)\) and multiplication by a length of shape \(z\) inflates the expectation of a degree-\(j\) nonnegative homogeneous gap polynomial by at most \(z+j\).

In low ideal mask order \(13,15,19,23,27,31,39,47,55,63\), the ten bare contributions to \((K,J)\) are
\[
(-9,-4),(-36,-16),(-9,-6),(-18,-12),(153,69),(99,41),(-36,-15),(24,17),(9,0),(132,58).
\]
They are obtained from the bare low orders and comparisons whose winning endpoint already lies low, plus the genuine high comparators via the joint moments. In gate \(b=c=0\), put \(A=UR-U^2/2\). Dropping a nonnegative \(vu\) term from ideal 19 and using \(\mathbb E(VR)\le(v+1)r,\ \mathbb E(VA)\le(v+2)\mathbb EA\) gives
\[
K\ge132+(99-18v)r-9v+(135-9v)\mathbb EA\ge87,\qquad
J\ge58+41r-12\mathbb E(VR)+(57-6v)\mathbb EA.
\]
If \(u\ge1\), \(\mathbb EA=u(r+1)-u(u+1)/2\ge r\), so \(J\ge-2+8r>0\). Otherwise \(J=58+41r-12(vr+\min(v,r))\) exactly.

In gate \(u=r=0\), use \(M=\int_0^C(V-z)_+\,dz\), giving \(K=132+24c+9v-36\mathbb E(CV)+63\mathbb EM\), \(J=58+17c-15\mathbb E(CV)+27\mathbb EM\). For \(c\le v\), use \(M=CV-C^2/2\), yielding \(K\ge132,J\ge58\). For \(v\le c\) use \(M=V^2/2\); the unfavorable \(c\) endpoint is 5 for \(K\) when \(v\ge1\), and for \(J\) when \(v\ge2\) (smaller \(v\) is directly positive). The difference of the resulting \(K\) from 9 is \(\tfrac92(v-3)(7v-18)\ge0\) for integer \(v\); \(J\) has lower bound \(143-153v/2+27v^2/2\ge35\) there.

In gate \(u=v=0\) set \(H_0=\int_0^C\min(R,z)\,dz\); \(A'\) is the actual high \(b,c,R\) volume with \(b<c,b<R\), \(G'\) its part with \(R<c\). The two scores are
\[
\begin{aligned}
K&=132+99r+24c-36\mathbb E(CR)+96\mathbb EH_0-9\mathbb EA'+24\mathbb EG',\\
J&=58+41r+17c-16\mathbb E(CR)+48\mathbb EH_0-4\mathbb EA'+12\mathbb EG'.
\end{aligned}
\]
If \(r\le c\), then \(G'\ge A'/2,\ H_0\ge CR/2\) and the scores are positive. For \(b\le c\le r\), put \(A_0=BC-B^2/2\); \(H_0=C^2/2,\ A'=RA_0-CB^2/2+B^3/3,\ G'=C^2B/2-CB^2/2+B^3/6\). Thus both scores are affine in \(r\); retain the true endpoints \(c\) and 11 for \(K\), \(c\) and 12 for \(J\). From the joint moments \(\Delta_b\mathbb EA'=(c-b)(r+1-b)\) and \(\Delta_b\mathbb EG'=(c-b)(c-b+1)/2\). At the respective right endpoints the price differences are \((c-b)(12c-3b-96)\) and \((c-b)(6c-2b-46)\), both nonpositive. At \(b=c\) the right-endpoint expressions are
\[
1221-396c+45\binom c2+33\binom c3,\qquad
550-183c+24\binom c2+16\binom c3.
\]
The first decreases through \(c=5\) (minimum 21); the second's discrete difference crosses sign between \(c=3,4\) (minimum 26). This proves the first theorem; only gate \(b=c=0,u=0\) with the above exact \(J\) can owe in the second theorem.

### A genuine single-roof payment

Fix the true order of the other outside points after deleting the selected \(S\). Its legal positions \(i=0,\ldots,q\) are a continuous real initial segment, \(q\le6\) for mask 13, \(q\le7\) for mask 15 by the named head incomparabilities and D9. Any negative restoration has \(b=c=u=0,v\ge4\). Then the first ordinary point really waits \(c,u\), not \(v\), so \(b=c=u=0\) for all restorations \(i\ge1\); the same base \(R\)-cutoff \(\rho\le11\) gives \(r_i=\rho+[i\le\rho]\), and \(v_i\le\min(i,5)\). At \(i=0\) use the \(u=v=0\) gate: \(c=1\), \(b=0\) or 1, giving \(J_0=107+25r_0\) or \(115+21r_0\), in either case at least \(107+21(\rho+1)\). For actual \(i=1,2,3,4,\{5,6,7\}\), the respective bounds are \(46+29\rho,34+17\rho,22+5\rho,10-7(\rho+1),-2-19(\rho+1)\). If the fourth position exists, include all possibly negative later bounds to get \(170+8\rho>0\); if not, the existing initial positions are positive. If there is no negative restoration, the zero-position \(u=v=0\) branch is itself positive, including the empty remainder. Donations stay in the same deleted-roof word; no full exterior order need itself have positive \(J\).

### Actual sharpness and boundary

Append to the six true head masks:
- A: \((39,103,231,495,1007)\), \(n=0,Z=176,\delta(ba)=4\), centered vector \(d_A=(-74,13,220)\), \(K=9\).
- B: \((23,87,215,471,983,2015,4063,8159,16351,32735,65503,131039)\), \(n=12,Z=715,\delta(ba)=263,\ d_B=(-313,968,-628)\).
- C: \((13,77,205,461,973,2015,4063,8159,16351,32735,65503,131039)\), \(n=12,Z=1205,\delta(ba)=-437,\ d_C=(562,-827,-428)\).

The integer combination \(1064d_A+201d_B+252d_C=(-25,-4,-4)\) excludes *any* nonzero nonnegative common price on the three stated directions for \(n\le12\) **without strict minority**; it is not a claim about other directions or the strict-minority subdomain. With two genuine mask-13 roofs, append \((205,461,973,2015,4063,8159,16351,32735,65503,131039)\) after them; \(n=12,Z=2410,\delta(ba)=-874,J=70\). Append one more actual mask 262111 to make \(n=13,Z=2590,\delta(ba)=-946,J=-128\); both are width four with only \(R\) outside D9. The mixed 42-real-exterior-order check after two D13 roofs and \((23,279,791,1815,3863,8159,16351,32735,65503,131039)\) has some \(J_{\mathcal E}=-74,-230\) but the original summed score is 9666. Direct enumeration corroborates the algebra and carries no signs.

The W5 cid172/r2+r12 native key (two aliases) was already paper, with the earlier \(10:6:4\) price and D9 domain. This is a zero-grade mathematical extension, not a replacement of that intake or its hypotheses.
