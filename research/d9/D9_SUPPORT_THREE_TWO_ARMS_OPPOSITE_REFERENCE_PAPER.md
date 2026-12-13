# Q9 two actual roof arms: paper replacement for the fixed opposite direction

**Status:** mathematical proof independently checked, including the degree-18 parameter bound for this fixed subfamily. The original source coverage below remains a separate D9 audit. The same conditional slicing and exponential-spacing identity are used in the [seven-label orientation](D9_SUPPORT_THREE_FIRST_S_WITHOUT_B_CUTOFF_PAPER.md), but the marked ideal, sufficient first supports and fixed score here are different.

## Whole mathematical scope

Let P be a finite poset of maximum incomparability degree at most 18. The actual lower ideal of nine named labels \(a,b,u,v,c,r,s,t,w\) has their complete strict predecessor masks
\[
(0,0,1,1,2,7,p,47,79),\qquad p\in\{9,11,13,15\}.
\]
In particular \(D(t)=\{a,b,u,v,r\}\), \(D(w)=\{a,b,u,v,s\}\). All other points form the genuine exterior. In every order of that exterior, its first label, if any, truly succeeds one of the three named sets represented by masks \(19,79,175\). In detail these are \(\{a,b,c\}\), \(\{a,b,u,v,s\}\), and \(\{a,b,u,v,r,t\}\). These are sufficient **true** first supports; they must not be imposed on omitted named labels not in the actual exterior of this held nine-label ideal. Beyond this condition the exterior and all upper cutoffs are unrestricted.

Under the same original law on all linear extensions,
\[
\Pr(c<r)+\Pr(s<c)+\Pr(t<w) >1 .
\tag{1}
\]
This is the original unit three-event score for the literal \(012354687\). All events are fixed once in the full labeled poset; no b-minority hypothesis is needed here. This proof does not apply the previously reviewed s-before-r half-weight bank.

## Aggregate at the true first exterior coordinate

Fix the total true exterior order \(e_1,\dots,e_m\). Integrate its ordered uniform order-polytope coordinates and the nine genuine marks. Every genuine linear extension occupies an equal-volume simplex. The mark cutoffs are exactly their first true exterior successors in this order, or the endpoint if none. Write \(\xi\) for the first exterior coordinate, or the endpoint if \(m=0\). A low status is a set of marks below \(\xi\). It is necessarily a true ideal in the marks and contains a true first support (all marks low is the only no-exterior status).

Use the integer score \(H=[c<r]+[s<c]+[t<w]-1\). If c is low and r high, or s is low and c high, or t is low and w high, the score is nonnegative pointwise. If c is high and none of these supplies applies, s is high. The first support then has to be 175, which puts t low, and w is high as it succeeds s: a contradiction. In the remaining patterns both c and r are low, forcing a,b,u low. If v is high, s,t,w must be high; if v is low, either t low and w high is already covered, or there are exactly the following genuine possibilities:
\[
J=55,\ 63,\ 127,\ 383,\ 511.
\tag{2}
\]
They are respectively high \(v,s,t,w\); high \(s,t,w\); high \(t,w\); high t alone; all low.

Take every low volume in units \(\xi^{|J|}/|J|!\). Its mass \(M\) and truncated signed coefficient \(N\), ignoring high-high wins, are:
\[
\begin{array}{c|rrrr}
J&p=9&p=11&p=13&p=15\\\hline
55 &(9,-3)&(9,-3)&(9,-3)&(9,-3)\\
63 &(40,-14)&(40,-14)&(40,-14)&(40,-14)\\
127 &(111,5)&(102,0)&(91,-4)&(87,-6)\\
383 &(212,39)&(186,25)&(162,16)&(150,10)\\
511 &(489,255)&(438,219)&(399,193)&(375,177)
\end{array}
\tag{3}
\]
These are exact low simplex moments of a fixed common labeled ideal, not ranked profile inequalities. For a hand check, normalize the low interval to \([0,1]\), retain the base variables \(a,b,u,v\) when present with \(a<u,a<v\), and set \(R=\max(b,u)\), \(S=\max(v,[u\text{ if }p\&4],[b\text{ if }p\&2])\), \(G=\max(b,u,v)\). The low \(r\) variable ranges over \([R,1]\), and low \(s\) over \([S,1]\). For rows 55/63, the c,r integrated mass and signed area are \((1-b)(1-R)\) and \(-(1-R)^2/2\). Drop the v variable for 55; for 63 its extra integral is \(1-a\). For row 127 keep r and s as specified; the c-integrated mass and signed integrand are \(1-b\) and \(r-\max(b,s)\). For row 383 multiply these by \(1-\max(G,s)\). For row 511 multiply by \((1-\max(G,r))(1-\max(G,s))\) and add \((1-b)\mathcal A(L_t,L_w)\) to the signed integrand, where \(L_t=\max(G,r)\), \(L_w=\max(G,s)\), and
\[
\mathcal A(x,y)=
\begin{cases}
(1-x)(1-y)-(1-y)^2/2,&x\le y,\\
(1-x)^2/2,&x\ge y .
\end{cases}
\]
This is the exact t<w area in the two equal-right-end intervals. To evaluate these simple integrals, sort only the four base marks (eight orders: a before both u,v, and b anywhere). Then split r,s at the displayed maxima and, only for the area, their mutual comparison. On each ordered simplex evaluate monomials by \(\int_{0<x_1<\cdots<x_n<1}\prod_i x_i^{q_i}dx=\prod_{j=1}^n(j+\sum_{i\le j}q_i)^{-1}\). Equivalently, after deleting c from the normalized low words, for a retained word of length \(\ell\) and 1-based ranks \(b_*,r_*,s_*\), c has exactly \(\ell-b_*+1\) slots. For the last three rows its signed count on the first two comparisons minus one is \(r_*-\max(b_*,s_*)\); for all-low add \((\ell-b_*+1)[t<w]\). Therefore the small integer moments in (3) can also be checked by the usual removal of the last maximal label, with no numerical sign testing of a true exterior. Rows 383 and 511 supply at least 10 times the high (t) length and 177, respectively, after the factorial normalization below.

## Joint signed estimate with the genuine nested cutoffs

Fix one complete actual exterior order. Replace its uniform simplex gaps by independent unit exponential gaps divided by their sum. Every signed nine-label completion volume is homogeneous of degree nine, so computing with unnormalized gaps multiplies the entire signed integral by the same positive scalar. The first gap \(\xi\) is independent of the others before normalization, and \(\mathbb E[\xi^{|J|}/|J|!]=1\) for each genuine low ideal.

Write \(V,S,W,T\) for the genuine upper cutoffs of \(v,s,w,t\) above \(\xi\) in the unnormalized gaps. They are prefixes of the same exponential sequence; \(V\le S\le W\) because \(v<_P s<_P w\). Use \(i,h,\ell,k\) for their respective lengths. The true marked incomparables of \(t\) include \(c,s,w\), so \(k\le15\): every exterior label before its first actual successor is genuinely incomparable with \(t\). This is the only degree bound used in the sign estimate.

In addition to the all-low supply \(177\), retain row \(J=383\) (high \(t\) only), which supplies at least \(10T\), and row \(J=255\) (high \(w\) only), formerly omitted as pointwise nonnegative. In the latter, \(t<w\) is forced. Integrating the normalized low \(c,t\) in the same base used for the low table yields
\[
(r-b+1-\max(b,s))(1-\max(G,r)).
\]
Its low signed coefficients for \(p=9,11,13,15\) are \(179,161,145,137\), respectively, by the same ordered simplex integration. Thus these two disjoint low ideals supply an additional \(137W+10T\) in the common expectation.

The only possibly negative rows are \(55,63,127\). For row 55 let
\[
A(w)=\int_0^{\min(w,S)}\min(V,s)\,ds.
\]
For \(w\le T\), the signed conditional integral over \(t\) is \(9w-6v-3T\). Given \(w\), the actual conditional mean of \(v\) is at most \(w/3\): its density is proportional to \(m-v\) up to \(\min(V,m)\), with \(m=\min(w,S)\). Hence the row has lower integral \(\int_0^{\min(W,T)}(7w-3T)A(w)\,dw\), and \(0\le A(w)\le w^2/2\) is nondecreasing. Row 63 has corresponding lower integral \(\int_0^{\min(W,T)}(40w-14T)\min(w,S)\,dw\). Row 127 has lower integral \(\int_0^{\min(W,T)}(87w-6T)\,dw\). Contributions from \(w\ge T\) in these rows are nonnegative since \(t<w\) is certain. If \(W\ge T\), each displayed integral is nonnegative: its linear factor has nonnegative mean on \([0,T]\), and the other factor is nonnegative and nondecreasing. Zero \(T\) or \(W\) gives no debt.

It remains to bound the three complete signed integrals when \(0<W<T\), equivalently \(1\le\ell<k\). For nonnegative integer powers, the exact nested gamma moment is
\[
\mathbb E[V^aS^bW^cT^d]=(i)_a(h+a)_b(\ell+a+b)_c(k+a+b+c)_d .
\tag{4}
\]
It follows by conditioning successively on the outer sum, using the beta proportion of a prefix. A zero-length prefix is identically zero, with zeroth powers understood as one. Each of the three signed lower integrals is nonincreasing under adding independent positive gaps to \(T\) while holding \(V,S,W\) fixed, since its \(T\) coefficient is nonpositive. We may therefore bound these **signed** terms at \(k=15\) and keep the actual positive term \(10k\) unchanged.

Here are the resulting lower bounds for the three rows. Put \(C_\ell=(\ell+2)(7(\ell+3)/2-54)\). From (4), they are
\[
\begin{aligned}
F(i,h,\ell)={}&i\Big\{C_\ell\big(h+1-(i+1)/2\big)-\tfrac76(h+1)(h+2)(h+3)\\
&\qquad +27(h+1)(h+2)+\tfrac7{24}(i+1)(i+2)(i+3)-9(i+1)(i+2)\Big\},\\
g(h,\ell)={}&h\{(\ell+1)(20\ell-198)+(h+1)(119-20(h+2)/3)\},\\
b(\ell)={}&\ell\{87(\ell+1)/2-96\}.
\end{aligned}
\tag{5}
\]
For the first formula, reverse the \(w,s\) integrations: the moments of \(\min(V,s)\) times \(1,s,s^2\) on \([0,S]\) are \(VS-V^2/2,\ VS^2/2-V^3/6,\ VS^3/3-V^4/12\). Multiply these respectively by \(7W^2/2-3TW,\ 3T,\ -7/2\), then use (4). For \(g\) the integral is \(20SW^2-14TSW+7TS^2-20S^3/3\). For \(b\) it is \(87W^2/2-6TW\). These two complete integrals, including their positive parts, are essential; separately enlarging their negative portions would lose the result.

If \(\ell\ge5\), a simpler estimate suffices for row 55: discard only its positive part and use \(A(w)\le w^2/2\) to bound its deficit by
\[
\frac{27}{2744}\mathbb E[T^4]\le\frac{27(15)_4}{2744}<723 .
\]
In \(g\), the integer quadratic \((\ell+1)(20\ell-198)\) is bounded below by \(-590\) and is increasing for \(\ell\ge5\). For \(h=0,\ldots,4\) this gives the respective lower bounds \(0,-392,-626,-742,-780\); for \(h\ge5\) take \(\ell=h\) to obtain \(h(h+1)(40h-277)/3\ge-770\) (check \(h=5,6\), then the factor is positive). Finally \(b(\ell)\ge825\) and \(137\ell\ge685\). Even without \(10k\), the total lower reserve is at least \(825+685+177-723-780>0\).

If \(1\le\ell\le4\), both \(F\) and \(g\) have their least lower bounds at \(i=h=\ell\). For \(i>0\), the derivative \(\partial_hF/i\) is increasing up to \(h=\ell\), with endpoint \((21\ell-113)/6<0\). For \(F(i,\ell,\ell)\), the second derivative in \(i\) is decreasing up to \(i=\ell\), with endpoint \((473-84\ell)/12>0\); the first derivative at that endpoint is \((28\ell-153)/12<0\). Thus the first two minimizations only decrease the lower bound, including the \(i=0\) case. For \(g\), \(g''=198-40h>0\) and \(g'(\ell)=(60\ell-277)/3<0\). At \(i=h=\ell\) the two lower bounds are
\[
F=(\ell)_3[7(\ell+3)/8-9],\qquad
g=\ell(\ell+1)(40\ell-277)/3 .
\]
For \(\ell=1,2,3,4\) the expression \(F+g+b+177+137\ell\) is respectively \(114,15,-31,86\). Even \(10k\ge10(\ell+1)\) gives strict reserves \(134,45,9,136\), respectively. This proves the asserted fixed three-comparison inequality on the original uniform law by summing over actual exterior orders.

## Scope boundary

This result does not classify all posets of degree 10 or 18. The stated true nine-element ideal and first-support assumptions remain necessary hypotheses of this argument. The D9 proof-grade audit does not credit any additional degree range.

The proof uses the first set 19/79/175 only to rule out c and s high with t also high when the simple supplies are absent. A true first exterior above a,b,u,r only (mask39), with neither t nor s below it, is not included; that would introduce further low-status terms and needs its own argument. Do not assert that fixed original native naming alone rules it out. Exact source audit should distinguish fixed original gate, genuine marked ideal, mode and all aliases.
