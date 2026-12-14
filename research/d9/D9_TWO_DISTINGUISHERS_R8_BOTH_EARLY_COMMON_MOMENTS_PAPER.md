# TWO r8: actual u and v both early

The fixed four original inverse events are \(v<u,c<v,x<w,w<c\), and the signed score is \(3\sum N-4Z\). Use the true eight-point ideal \((a,b,u,v,c,d,w,x)\) of masks \((0,0,1,1,2,18,5,5)\). Fix one actual exterior order. In this proof \(u,v\) are both before the first external coordinate, with \(c,d,w,x\) otherwise unrestricted inside their genuine cutoff intervals. The proof addresses only this sector. The true upper-cutoff indices of each leaf and of \(d\) are at most four in the native D9 source: each has five fixed incomparable marks in the eight-point ideal, and the external cutoff prefix uses only truly incomparable points.

Write \(\xi\) for the first genuine exterior coordinate. Use positive independent exponential gaps instead of normalized Dirichlet gaps, which changes every joint marked volume on this true sector by one common scalar by homogeneity. Write \(W,X,B,C,D\) for true shifted upper bounds of \(w,x,b,c,d\); \(B\le C\le D\). Put \(p=u\in[0,\xi]\), \(q=\xi-p\). Integrating \(a<v,u\) and \(v\in[0,\xi]\) gives the mass \(G(p)=p\xi-p^2/2\), and \(v<u\) hit mass \(p^2/2\). Given the absolute \(c\)-coordinate \(y\), the true volume in \(b,d\) has density \(\min(y,\xi+B)(\xi+D-y)\,dy\) up to \(\xi+C\).

First reduce the ordered-leaf case \(W>X\) to the algebraic lower bound \(W=X\). When \(W\) increases above \(X\) keeping the actual \(x\) interval, the volume for \(x<w\) is \(AB_{\ell}-B_{\ell}^2/2\), where \(A=W+q,B_{\ell}=X+q\) are the leaf lengths. The \(w<c\) volume is nondecreasing in \(W\). For fixed \(c,\xi\), the increase of the remaining signed integrand, after integrating \(v,a\), is at least
\[
 (W-X)\int_0^\xi (X+\xi-p)\bigl(3p^2/2-G(p)\bigr)\,dp=(W-X)X\xi^3/6\ge0,
\]
because the omitted increase from \(c<v\) is nonnegative. This is an unnormalized signed comparison, not a change to the actual exterior weighting of the comparisons. Thus below write \(X=W+T\) with \(T\ge0\). In the reduced ordered case \(W\) means actual \(X\), and \(T=0\); \(D,B,C\) retain their actual caps. The true gap rank of this \(W\) is \(k\), and of \(T\) the extra \(m\), with \(k+m\le4\).

## Early c

For \(c\le\xi\) all \(c\) are admissible up to \(\xi\), and integrating its true density gives \(Z_c=\xi^3/6+D\xi^2/2\). Write
\[
\begin{split}
 I(p)&=\int_0^\xi c(\xi+D-c)\int_c^\xi\min(p,v)\,dv\,dc
 =(\xi+D)(p\xi^3/6-p^4/24)-p\xi^4/12+p^5/60,\\
 H(p)&=\int_p^\xi c(\xi+D-c)(c-p)\,dc
 =(\xi-p)^3(\xi+p)/12+D(\xi-p)^2(2\xi+p)/6.
\end{split}
\]
These are the \(c<v\) early hit mass and the \(w<c\) late-leaf-window integral, respectively. With \(A=W+q\), the two leaf lengths are \(A,A+T\) and the \(x<w\) volume is \(A^2/2\). The full signed mass of the early \(c\) block at fixed \(p\) is
\[
 \{(3p^2/2-4G(p))Z_c+3I(p)\}A(A+T)
 +\tfrac32 Z_c G(p)A^2+3G(p)(A+T)H(p).
\]
To make the arithmetic auditable, the coefficients after integrating \(p\), in order \(W^2,W,1,WT,T\), divided respectively by \(\xi^6,\xi^7,\xi^8,\xi^6,\xi^7\) for the part independent of \(D\), are \((19/360,1/35,193/20160,-11/360,-17/1680)\). The analogous array for the \(D\) coefficient, dividing these same powers by one \(\xi\), is \((7/120,1/20,17/560,-23/120,-7/240)\). Thus integrating the actual first gap gives exact early reserve
\[
 38W^2+144W+386-T(22W+51)
 +D\{7W^2+36W+153-T(23W+21)\}.
\tag{1}
\]

## Late c debt on the same true fiber

Now \(c=\xi+z\), \(0\le z\le C\), and \(c<v\) never hits. The \(b,d\) density is \((\xi+\min(z,B))(D-z)\). Using \(w<c\) volume \((A+T)(q+\min(z,W))\), a direct integration of the original score over \(p,a,v\) gives
\[
 \xi^5/12-\xi^3(W^2/3+5WT/6)
 +(X\xi^3+3\xi^4/8)\min(z,W).
\]
Thus, after multiplying by the true \(b,d\) density and averaging the same \(\xi\), the signed integrand is
\[
 (D-z)\{60-4P+(24X+45)\min(z,W)
 +\min(z,B)[10-P+(6X+9)\min(z,W)]\},\quad P=2W^2+5WT .
\]
Both braces giving potential negative terms are nonnegative at \(z\ge W\) even after dropping the positive constants and replacing slopes by \(24X,6X\), since \(P\le5WX\). On \(0\le z<W\), upper bound the negative parts by replacing \(D-z\) with \(D\), \(\min(z,B)\) with \(z\), and extending the resulting triangles past the true cutoff only as a nonnegative bound. The late debt is therefore at most
\[
 D[P^2/(3X)+P^3/(216X^2)].
\]
When \(X=0\) the debt is zero. Write \(P=W(2W+5T)\) and \(X=W+T\): the exact square division and the elementary convex cube inequality give
\[
 \frac{(2W+5T)^2}{W+T}=4W+25T-\frac{9WT}{W+T},\qquad
 \frac{(2W+5T)^3}{(W+T)^2}\le8W+125T .
\]
So the late debt is bounded by
\[
 D\left(\frac43 W^3+\frac{25}3 W^2T+\frac1{27}W^4+
         \frac{125}{216}W^3T-\frac{3W^3T}{W+T}\right).
\tag{2}
\]

## Genuine mixture and positivity

The \(D\)-free part of (1) averages to at least \(60k^2+145k+182\), since \(W\sim\Gamma(k)\), \(T\sim\Gamma(m)\) independently and \(m\le4-k\). Split \(D=D_0+D_1\) at \(W\). The \(D_0\) tilt changes the \(W\) shape to \(s=k+1\) (its normalized prefix ratio is independent), and leaves the \(T\) shape \(t=m\). The remaining \(D_1\) tilt is a true positive mixture of single-gap factors, so the \(W\) shape is \(s=k\) and \(t\) is \(m\) or \(m+1\) according to whether the factor lies within \(T\). The mean weights satisfy \(E D_0\le k, E D_1\le4-k\). Missing components have zero weight. In any positive component \(s+t\le5\). The Gamma/Beta splitting identity gives
\[
 E\frac{W^3T}{W+T}=\frac{s(s+1)(s+2)t}{s+t+3}.
\]
This includes \(t=0\) by zero limiting mass. Consequently the \(D\) bracket of (1) less (2), after that component's genuine averaging, is bounded below by
\[
 \begin{split}
 G(s,t)={}&7s^{\overline2}+36s+153-t(23s+21)
 -\tfrac43s^{\overline3}-\tfrac{25}3s^{\overline2}t
 -\tfrac1{27}s^{\overline4}-\tfrac{125}{216}s^{\overline3}t
 +\frac{3s^{\overline3}t}{s+t+3}.
 \end{split}
\]
Here \(s^{\overline j}\) is the rising factorial. \(G(s,t)\) is decreasing in \(t\ge0\): the last term's derivative is at most \(3s^{\overline3}/(s+3)\le3s^{\overline2}\), which is smaller than the negative linear coefficient alone from \(-25s^{\overline2}t/3\) for \(s>0\). Write \(y=s-3\); on \(1\le s\le5\),
\[
 54\{G(s,5-s)+175\}=1200+1624y+3021y^2+452y^3+9y^4
 \ge 1200+1624y+2117y^2>0 .
\]
The final quadratic's discriminant is negative. For \(k\ge2\), the full signed lower is at least \(60k^2+145k+182-4(175)\ge12\). For \(k=1\), using \(G(2,3)=-1216/9\), \(G(1,4)=-481/9\) in the respective actual components gives at least \(387-1216/9-3(481/9)=824/9>0\). For \(k=0\), \(W=0\), so the late debt is zero and (1) averages positive since \(m\le4\) and each \(D\)-weighted \(T\) mean is at most 5. This proves strict original signed positivity on every nonempty true both-early \(u,v\) sector, without borrowing any mass from other sectors.

The bound does not need an exact ambient width once the stated real cutoffs hold. No whole-key claim. For the original four-event r8 bank the \(\text{u early, c and v late}\) sector is still separate.

Exact endpoint check, not used as proof: with no genuine exterior labels the whole eight-point ideal is in the both-early sector relative to the terminal endpoint; (Z,N_vu,N_cv,N_xw,N_wc)=(448,112,268,224,122), so the centered integer score is 386, exactly the W=T=D=0 polynomial.

**Independent check.** The actual early clipping, both leaf orders, all signed coefficient arrays and genuine Gamma mixture, and the quartic lower bound were independently checked. No whole-key grade is changed.
