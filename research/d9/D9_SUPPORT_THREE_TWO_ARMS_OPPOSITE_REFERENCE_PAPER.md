# Q9 two actual roof arms: paper replacement for the fixed opposite direction

**Status:** mathematical proof independently checked. Source coverage remains to be audited. The same conditional slicing and exponential-spacing identity are used in the [seven-label orientation](D9_SUPPORT_THREE_FIRST_S_WITHOUT_B_CUTOFF_PAPER.md), but the marked ideal, sufficient first supports and fixed score here are different.

## Whole mathematical scope

Let P be a finite poset of maximum incomparability degree 9. The actual lower ideal of nine named labels \(a,b,u,v,c,r,s,t,w\) has their complete strict predecessor masks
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
This is the exact t<w area in the two equal-right-end intervals. To evaluate these simple integrals, sort only the four base marks (eight orders: a before both u,v, and b anywhere). Then split r,s at the displayed maxima and, only for the area, their mutual comparison. On each ordered simplex evaluate monomials by \(\int_{0<x_1<\cdots<x_n<1}\prod_i x_i^{q_i}dx=\prod_{j=1}^n(j+\sum_{i\le j}q_i)^{-1}\). Equivalently, after deleting c from the normalized low words, for a retained word of length \(\ell\) and 1-based ranks \(b_*,r_*,s_*\), c has exactly \(\ell-b_*+1\) slots. For the last three rows its signed count on the first two comparisons minus one is \(r_*-\max(b_*,s_*)\); for all-low add \((\ell-b_*+1)[t<w]\). Therefore the small integer moments in (3) can also be checked by the usual removal of the last maximal label, with no numerical sign testing of a true exterior. Rows 383 and 511 contribute respectively a nonnegative term and at least 177 after the factorial normalization below.

## A common signed ceiling on the three genuine high debts

Use the genuine exponential-spacing representation of the common exterior simplex, with all \(m+1\) actual order gaps independent exponentials prior to division by their sum. Every signed mark-fill volume is homogeneous of degree 9. Thus replacing uniform simplex expectation by its Gamma expression multiplies the entire original signed integral by **one common positive scalar**. The first gap \(\xi\) is independent of all later gaps and has shape one. For each low status \(E[\xi^{|J|}/|J|!]=1\); high coordinates are relative to \(\xi\) and independent of that first gap after the low/high split. Write \(T\) for the actual t cutoff relative to \(\xi\), a prefix sum of later exponential gaps. Mark t has the three fixed marked incomparables c,s,w, so at most six exterior labels can precede the first actual t-successor. Every earlier exterior label really is incomparable to t because the marks are a true ideal. The endpoint case has the same shape accounting. Thus \(T\) has Gamma shape at most six (or is identically zero).

Fix all actual high cutoffs. When high w is at least T, the real high comparison t<w is certain, so none of the three rows 55/63/127 incurs any debt from that part. When high w<T, the comparisons t<w and its actual full interval are integrated together as follows:

1. **Row 55.** Write actual high v,s,w for the relative coordinates, with \(0\le v\le s\le w\); the actual t interval is \([v,T]\). Its centered integral is \(9(w-v)-3(T-v)=9w-6v-3T\). Fix w and let \(m_w=\min(w,\text{true high s cutoff})\). In the real joint s,v mass, v has density proportional to \(m_w-v\) up to \(\min(m_w,\text{true high v cutoff})\). Its conditional average is at most \(m_w/3\le w/3\), by truncating from the full triangular density. So the signed mean is at least \(7w-3T\), while the available area in s,v is at most \(w^2/2\). Only on the negative portion, expand the true cutoff to bound the entire debt by
\[
\int_0^{3T/7}(3T-7w)\frac{w^2}{2}\,dw=\frac{27}{2744}T^4.
\]
2. **Row 63.** Here the genuine t interval is \([0,T]\) and \(0\le s\le w\). The signed t integral is \(40w-14T\), and actual s length is at most \(w\). Bound the negative part by
\[
\int_0^{7T/20}(14T-40w)w\,dw =\frac{343}{1200}T^3 .
\]
3. **Row 127.** The true t,w high lowers are both zero; the signed t integral is at least \(87w-6T\). The same one-sided enlargement gives debt at most
\[
\int_0^{2T/29}(6T-87w)\,dw=\frac6{29}T^2.
\]
The different actual t,w,v,s upper cutoffs are never equated. The only enlargement discards nonnegative regions and enlarges the integral of the **negative signed part** under that same condition.

The shape-six moments bound \(E[T^2],E[T^3],E[T^4]\) by \(42,336,3024\). The three expected debts are therefore \(<9,97,30\), respectively. All-low alone supplies at least 177 in the same Gamma units, so the whole fixed exterior order has strict signed reserve greater than 41 in those units. Aggregate over all actual exterior words to obtain (1). No per-cut score test or change of path is needed.

## Scope boundary

The proof uses the first set 19/79/175 only to rule out c and s high with t also high when the simple supplies are absent. A true first exterior above a,b,u,r only (mask39), with neither t nor s below it, is not included; that would introduce further low-status terms and needs its own argument. Do not assert that fixed original native naming alone rules it out. Exact source audit should distinguish fixed original gate, genuine marked ideal, mode and all aliases.
