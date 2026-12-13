# Fixed comparisons for two rooted chains with a common first cutoff

## Theorem and fixed comparisons

Let P have maximum incomparability degree at most 9. It has a lower ideal consisting of the seven named elements \(a,b,u,v,c,r,s\), with full strict predecessor sets
\[
D(a)=D(b)=\varnothing,\quad D(u)=D(v)=\{a\},\quad
D(c)=\{b\},\quad D(r)=\{a,b,u\},\quad D(s)=\{a,b,v\}.
\]
Suppose each possible **first actual exterior** after deleting these seven, in a real full retained word, has complete predecessors containing at least one of
\[
\{a,b,c\},\quad \{a,b,v\}.
\tag{1}
\]
The upper tail is otherwise unrestricted. In the original uniform extension law,
\[
\Pr(v\prec u)+\Pr(c\prec r)>2/3 .
\tag{2}
\]
Both named comparisons are fixed globally; the proof need not assume any particular reference beyond a proposed strict orientation opposite each of them. The true possible first-exterior support is a source obligation and cannot be inferred from the seven marked masks alone.

Condition on an actual complete retained order and its true ordered simplex. With \(\xi\) its first coordinate (endpoint if empty), the actual first retained successor cutoffs of a,b are both \(\xi\), by (1). Write \(C,U,V,R,S\) for the corresponding full true cutoffs of the remaining marks. Always \(U\le R,V\le S\). The first support in (1) implies at least one of the following geometric branches:
\[
C=\xi\quad\hbox{or}\quad V=\xi.
\tag{3}
\]
Use the first branch whenever available. The score stays unchanged; the classification only selects an applicable proof. The marked c has five actual marked incomparables \(a,u,v,r,s\); hence its true rank is at most 5 and \(C-\xi\) uses at most four actual gaps. This remains true even when the cap is the endpoint. No equally weighted assumption on the outer words is made.

## Low/high split in one true volume

Split at \(\xi\) and temporarily scale \(\xi=1\). The two true rooted chains \((u,r),(v,s)\) have three possibilities: both low (index 0), only upper mark high (index 1), both high (index 2). Their true high integrals are nonnegative: for left index 1 it is \(R-1\); for index 2 the true region is \(1\le u\le U,\ u\le r\le R\) (never two independent rectangles for the ordered pair). Analogously on the right. The third mark c is low with actual measure \(1-b\), or high with actual free length \(C-1\). In every use below a,b are low. No relative ordering choices in the same interval are dropped.

Here are all low counts by elementary moments; they do not require a linear-extension or a profile scan. Put \(x=1-a,y=1-b,\ell=\min(x,y)\). The low volume of one arm of type 0 is
\[
L=x\ell-\ell^2/2,
\]
its low \(c<r\) moment (c truly low as well) is
\[
H=xy\ell-(x+y)\ell^2/2+\ell^3/3,
\]
and for \(u,r\) both low, right v low/upper s high, the true \(v<u\) moment is
\[
J=x^2\ell/2-x\ell^2/2+\ell^3/6.
\]
Indeed, integrate the true low r (equivalently the reverse coordinate in \(0\le w\le\ell\)); the three integrands are \(x-w\), \((x-w)(y-w)\), and \((x-w)^2/2\), respectively. The volume of one arm of type 1 on its low labels is x, and for type 2 it is one. When both arms are fully low their exchanged names preserve the same domain, so \(v<u\) has exactly half their common volume \(L^2\). When the left arm is type 1 and right type 0, this moment is \(xL-J\).

For clarity the elementary integrals over the x,y unit square are shown below, with exact factorial units. Substitute \(\ell=x\) on \(x\le y\), \(\ell=y\) on \(y\le x\), and use \(\int_{x\le y}x^p y^q dxdy=1/[(p+1)(p+q+2)]\) (reverse p,q for the other triangle).
\[
\begin{array}{c|r|c|r}
\text{with c low}&\text{integral}&\text{without low c}&\text{integral}\\\hline
yL^2&102/7!&L^2&22/6!\\
HL&66/7!&xL&11/5!\\
yxL&40/6!&J&4/5!\\
yJ&14/6!&&\\
Hx&26/6!&&\\
yL&9/5!&&\\
H&6/5!&&
\end{array}
\]
For example \(yL\) on \(x\le y\) is \(y x^2/2\) and on \(y\le x\) is \(xy^2-y^3/2\), giving \(1/30+1/24=3/40=9/5!\). The additional fully free low-arm moments are \(\int yx^2=1/6=20/5!\) and \(\int x^2=1/3=8/4!\). These are moments of the two triangles, not tested continuations.

## Two cases for the first cutoff

Use the signed numerator \(3([v<u]+[c<r])-2\) and restore the genuine overall degree seven. All compatible positive high intervals multiply the actual low moments just displayed.

**C first.** c is always low. Whenever r is high, \(c<r\) is certain, so the signed weight is pointwise at least 1 even if the other pair is in a true overlapping high region. When r is low, the left arm is type 0. For right types 0,1,2 the respective signed low coefficients are
\[
[3(51+66)-2\cdot102]/7!=147/7!,\qquad
[3(14+26)-2\cdot40]/6!=40/6!,\qquad
[3\cdot6-2\cdot9]/5!=0 .
\]
The right type-2 case has v high, so its first inverse is zero, as required. Thus every genuine high factor has a nonnegative partner, and the nonempty all-low part is strictly positive. No rank bound on the arm cutoffs was needed.

**V first.** Here \(V=\xi\). If u is high, then \(v<u\) is certain, so those additional actual branches are nonnegative and may be discarded. On the remaining branches u,v are both low, and only the genuinely upper marks r,s,c can toggle high. Put \(\rho=R-\xi,\sigma=S-\xi,\gamma=C-\xi\). If both c,r are high, preserve their true joint area but drop the nonnegative extra contribution of \(c<r\). The resulting signed lower coefficients, after multiplication by the factorial of the number of low marks (equivalently, restoring the \(\xi\) power and integrating the unit-shape \(\xi\) gap), are:
\[
\begin{array}{c|rrrrrrrr}
\text{true high factor}&1&\sigma&\rho&\gamma&\rho\sigma&\gamma\sigma&\gamma\rho&\gamma\rho\sigma\\\hline
&147&40&118&-11&50&-10&-1&-4 .
\end{array}
\tag{4}
\]
For the single high r and low c, \(v<u\) contributes \(40-14=26\), and \(c<r\) all 40, giving \(3(26+40)-2\cdot40=118\) at degree six in low labels. For high c / low r, the base \(-11\) is half-comparison on \(L^2\). Without the positive c/r high overlap, the \(\gamma\rho\) coefficient is \(3(11-4)-2\cdot11=-1\), and \(\gamma\sigma\) is \(3\cdot4-2\cdot11=-10\), by the two actual opposite mixed-arm comparisons. Both upper arms high and c low give \(3(10+20)-2\cdot20=50\) by \(yx^2\); with c high, dropping its true overlap gives \(3\cdot4-2\cdot8=-4\) by \(x^2\). Thus (4) is one signed cofactor, not a family of signs on independently normalized states.

Use standard exponential true gaps and the common homogeneous degree-seven normalization. The \(\xi\) gap is independent of the actual increments \(\gamma,\rho,\sigma\) after it. Write g for the shape of \(\gamma\), and k for the shape of \(\sigma\). The two genuine blocks are nested prefixes, so \(\mathbb E(\gamma\sigma)=gk+\min(g,k)\); with \(g\le4\) this gives
\[
147+40k-11g-10\mathbb E(\gamma\sigma)\ge63.
\]
Under a positive monomial tilt by one actual gap in \(\rho\), the expectation of \(\gamma\) rises by at most one. Under any of the positive two-gap monomials of \(\rho\sigma\) it rises by at most two (the two factors can occupy the very same gap, which then gets exactly two tilt units). Consequently
\[
\mathbb E(\gamma\rho)\le5\mathbb E\rho,\qquad
\mathbb E(\gamma\rho\sigma)\le6\mathbb E(\rho\sigma).
\]
The full lower expectation of (4) is therefore at least
\[
63+113\mathbb E\rho+26\mathbb E(\rho\sigma)>0.
\]
This argument retains true overlap by using the same gaps in every term. In the original R-first subcase, \(\rho=0\); no positive area was dropped, and (4) gives the same analytic lower margin **63** as the archived nested coefficients.

The two branches prove (2) in the full extension law. All Gamma comparisons evaluate a common homogeneous degree and hence have the same sign on the original ordered simplex. The bound **63** agrees with the previously computed load-bearing nested-cap margin without using any subdivision or Bernstein minimum. The low/high formulas and the common moment also apply to any other native source scope that independently forces (1) and the same marked ideal.

## The first outside element cannot simply omit \(v\)

The signed conclusion can fail if the first outside element is instead allowed to have full predecessor set \(\{a,b,u,r\}\), omitting \(v\). In the order \(a,b,u,v,c,r,s,7,\ldots,13\), take the full strict predecessor masks
\[
(0,0,1,1,2,7,11,39,167,423,935,1975,4031,8191).
\]
The outside elements form a chain. Counting extensions by the order-ideal recursion (or jointly inserting \(c,v,s\) in that chain) gives \((Z,N(v<u),N(c<r))=(1242,291,342)\). The centered score equals \(-585\). The maximum incomparability degree is 9; a chain cover is \((a,u,r,7,\ldots,13),(b,v,s),(c)\). Adding an ordinal-sum five-element antichain at the top makes the width exactly five without changing either probability: every old extension has exactly \(5!\) continuations, and each new element has just four incomparable elements. This is a counterexample to this particular comparison score after relaxing the hypothesis, not to the balance conjecture.

## A true degree-ten boundary, with the first cutoff unchanged

The degree-nine hypothesis cannot be increased to ten for this fixed score, even retaining the full first-cutoff hypothesis. Use the same seven-element ideal, followed outside it by a five-element chain and then a maximum. The first element of this chain has full predecessor set \(\{a,b,u,v,r\}\), and each of the next four has these predecessors and its earlier chain elements. The maximum is above every element. Equivalently the full masks are
\[
(0,0,1,1,2,7,11,47,175,431,943,1967,4095).
\]
Here \(c\) has exactly ten incomparable elements (five inside and five outside the ideal); all other degrees are at most eight. The retained word is unique, \(R=V=U=\xi\), and both \(C,S\) first hit the retained maximum. Therefore \(\rho=0\) and \(\gamma=\sigma\) is the sum of five actual unit exponential gaps. The exact signed numerator is
\[
147+40\cdot5-11\cdot5-10(5^2+5)=-8.
\]
For an independent order-ideal count, \((Z,N(v<u),N(c<r))=(742,296,196)\). It can be made exact-width-five by the same ordinal-sum construction above; it is already of width at most three, as seen from chains \((a,u,r,7,\ldots,12),(b,v,s),(c)\). This is a failure of the fixed sum, not of the conjecture. In fact \(N(v<u)/Z=148/371\) is strictly between \(1/3\) and \(2/3\) in this example.
