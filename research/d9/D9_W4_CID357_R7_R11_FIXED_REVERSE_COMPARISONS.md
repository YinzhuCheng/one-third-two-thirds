# Width-four S15: fixed-reversal proof for cid357/r7 and r11

Take the true lower ideal on \(a,b,u,v,c,R,W,f,z\) with mask sequence \((0,0,1,1,2,7,15,39,39)\). Suppose \(P\) satisfies D9, has width at most four, and every exterior point is above both \(a,b\). Write \(\delta(xy)=3N(x\prec y)-Z\) for the full original extension count. Then
\[
2\delta(cR)+\delta(Wc)+\delta(zW)+\delta(fz)>0.
\]
The theorem is also valid with the two named D39 points interchanged, transporting their actual upper sets. It does not require equal upper sets, strict \(b\) minority, or exhaustion of \(K_c=P\setminus U_{\rm strict}(c)\).

## Exact original-weight decomposition

Fix a true exterior word, and use the order-polytope integral, with \(\xi\) its first time. The widths after \(\xi\) of the real \(c,W,f,z,R,v,u\) windows are \(C,S,F,T,R_*,V,U\). They are prefixes of the **same** interval list; use independent exponential gaps, giving the same positive multiplier for all homogeneous nine-dimensional volume terms as integration over the exterior simplex. Indeed normalized exponential gaps are uniform on that simplex and independent of their sum, and the integrand has degree nine before taking the expectation. Use \(k,s,p,t\) for the prefix lengths of \(C,S,F,T\). D9 implies \(k\le2,\ s,p,t\le5\) and the prefix of \(V\) is at most three. Also \(R_*\le F,T,\ U\le R_*,S,\ V\le S\). End-of-word caps are included. The true antichain \(\{c,W,f,z\}\) forces the first exterior point to wait for one of these four, and \(a,b\) are already low.

For a true low ideal \(J\), the low volume is \(Z_J\xi^{|J|}/|J|!\). The exponential moment of its common factor \(\xi^{|J|}/|J|!\) is 1, independent of all later gaps. Put \(D_J=6n_{cR}+3n_{Wc}+3n_{zW}+3n_{fz}-5Z_J\), where \(n\) counts the comparisons already decided by \(J\), including a low first label versus a high second label. A comparison whose two labels are high is counted separately in its high-order volume. Below are the \(J:(Z_J,D_J)\) used:
\[
\begin{array}{r|r@{,}l|r|r@{,}l|r|r@{,}l}
19&3&3&23&6&6&27&6&6\\31&20&20&55&9&-9&63&40&-44\\
79&8&-16&95&28&52&111&19&-38\\127&87&-30&167&3&-6&175&14&-28\\
183&12&12&191&66&60&239&33&33\\255&186&324&295&3&-6&303&14&-28\\
311&12&12&319&66&60&367&33&-24\\383&186&6&423&6&-3&431&34&-17\\
439&30&57&447&196&358&495&100&94\\511&668&782
\end{array}
\]
These are fixed head counts: start at the empty ideal with count 1, append an available true label, accumulate its reward when it comes before its comparison's other label, sum over possible last labels, then subtract five per word. There is no sign check over exterior configurations. For nested prefixes with shapes \(n_1\le\cdots\le n_j\), the product moment is \(\prod_i(n_i+i-1)\). For a nonnegative homogeneous gap polynomial \(M\) of degree \(d\), \(\mathbb E[XM]\le(n_X+d)\mathbb EM\); full support inside \(X\) gives equality, and support of at least one factor inside \(X\) gives the lower coefficient \(n_X+1\). These follow by rising factorial moments of the exponential gaps.

## Three first-exterior cases

Let \(L=\int_0^S\min(w,V)\,dw,\ A=\int_0^T\min(y,F)\,dy,\ B=\int_0^S\min(w,T)\,dw,\ B_L=\int_0^S\min(w,T)\min(w,V)\,dw\). Chebyshev's integral inequality gives \( B_L\ge LB/S\) when \(S>0\); all zero-volume terms are just zero.

**First point waits for \(c\).** If \(R\) is high, \(c<R\) alone gives positive score. Otherwise the only negative low rows are 55,63,127. Their scores are, respectively,
\[
-9\mathbb E(LFT)+27\mathbb E(LA+FB_L),\
-44\mathbb E(SFT)+120\mathbb E(SA+FB),\
-30\mathbb E(FT)+261\mathbb EA.
\]
If \(F\le T\), \(A\ge FT/2\); if \(T\le F\), \(\mathbb EA/\mathbb E(FT)=(t+1)/(2(p+1))\ge1/6\) on nonzero mass. For the first two rows, \(T\le S\) gives \(B\ge ST/2\). The only remaining case \(S\le T\le F\) gives lower bounds \(3/14+1/6>44/120\) and \(1/4+3/14>1/3\) for the two needed ratios. In the second ratio the weight \(L\) is degree two supported inside \(S\), so each subsequent prefix shape is shifted by two in the same moment calculation. Thus none of these rows owes any of the all-low surplus 782.

**First point waits for \(W\), but not \(c\).** Then \(S=V=U=0\). Set \(G=\int_0^{R_*}(F-x)(T-x)\,dx,\ H=\int_0^{R_*}(T-x)\,dx\), and \(J_0\) the \(f<z\) volume on that same interval for \(R\). The two \(R\)-high rows contribute at least
\(52\mathbb EG-16\mathbb E(CG)+84\mathbb EJ_0+24\mathbb E(CJ_0)\).
Here \(\mathbb E(CG)\le5\mathbb EG\) since \(G\) has nonnegative degree-three gap coefficients. With \(F\le T\), \(J_0\ge G/2\). Otherwise \(\mathbb EG=2\mathbb EJ_0+(p-t)\mathbb EH\), and \(\mathbb EJ_0\ge(t+2)\mathbb EH/3\), by the ratio of \(\int_0^\alpha(1-y)^2dy\) to \(\int_0^\alpha(1-y)dy\) on \(0\le\alpha\le1\) and the next gamma moment. As \(H\le T^2/2\), the possible debit is at most \((14/3)t(t+1)(13-4t)_+\le210\).

For \(R\) low, rows 111,127,239,255 contribute
\[
-38\mathbb E(CFT)+57\mathbb E(CA)-30\mathbb E(FT)+261\mathbb EA+33\mathbb E(CT)+324t .
\]
For \(F\le T\) this is nonnegative using \(A\ge FT/2,\ \mathbb E(CFT)\le4\mathbb E(FT)\). For \(T\le F\), use \(A=T^2/2,\ \mathbb E(CT^2)\ge(t+1)\mathbb E(CT),\ \mathbb E(CFT)\le(p+2)\mathbb E(CT)\), and \(\mathbb E(CT)\le3t\). This yields \(t(216t-339)\ge-134\) by completing the square. Remaining row 367 owes at most \(24\mathbb E(CF)\le288\). Thus the one all-low surplus 782 pays the combined debt at most 632.

**First point waits for a D39 but not \(W,c\).** Then \(R,u\) are low. If \(z\) is low, put \(X=F\), otherwise \(X=T\) (and \(X=0\) when both are low). The corresponding \(f\)-low coefficients are no smaller, with any extra high-high \(z<W\) reward nonnegative. Put \(D=\int_0^S(C-w)_+\,dw\). The lower expression for the common score is
\[
782+94\mathbb EC+358\mathbb ES+57\mathbb EL+6\mathbb EX
-17\mathbb E(CS)-3\mathbb E(CL)-24\mathbb E(CX)+102\mathbb ED
+M+12\mathbb E(LX)-6\mathbb E(CLX),
\]
\(M=60\mathbb E(SX)-28\mathbb E(CSX)+42\mathbb E(DX)\).
If \(S\le C\), \(D\ge CS/2\) and \(M\ge32\mathbb E(SX)\). If \(C\le S\), then \(D=C^2/2\). Writing \(x\) for the shape of \(X\), when \(x\le k\le s\) the exact expression is \(x[(60-7(k+2))(k+1)+(s-k)(60-28(k+1))]\), nonnegative for \(k=1,2,\ s\le5\). When \(k\le x\le s\), \(M/2\) is \(16xs+23x-14s+14\) or \(2xs+37x-28s+70\) for \(k=1,2\) respectively; the latter is at least \(144-24s\). When \(k\le s\le x\), the two expressions are \(16xs+7x+2s+14\) and \(2xs+35x-26s+70\), each nonnegative. \(C=0\) is immediate. The remaining \(L\) terms are at least \((45-18(5+2))\mathbb EL=-81\mathbb EL\), with \(\mathbb EL\le3s\). Since \(\mathbb E(CS)\le3s\) and \(\mathbb E(CX)\le12\), the full score is at least \(494+64s>0\).

The cases are exhaustive and disjoint by first-point support in the stated priority. The exterior-word expectation uses the original normalization, not a uniform weighting of head positions. No exterior point is forced above \(v\). With empty exterior use the all-low count directly.

## Source and mathematical scope

The frozen 085 width-four source has exactly one active F key, with cid357/r7 and r11 (ordinals 1280/1284), references \(\texttt{012354687},\texttt{012354678}\). Exact tag \(\texttt{('two_chain',(0,(0,1,2,3,5),(0,0,1,1,7,2,15,23,23),0))}\). Tagged/grouped hashes: \(\texttt{5b81d67965603642cafdb3260c76abbdbdc0dfe76e0f0195c64322a98da140da}\) and \(\texttt{4b40cc871d01cdbd7471fc93acd9772d0d853eabb58fba4db0336b9e516d1201}\). Prior F uses the active V312 LARGE34D6 audit, held511, first support 19/39/79, 96 flags per alias and minimum 533/8. The full source gate implies each exterior lies above \(a,b\); symmetry is the exchange of actual variables and actual windows, not an alteration of canonical names. This proves a positive combination of the same four fixed inverse events, with the first coefficient doubled. It suffices to exclude the original joint strict-majority reference, but does not assert the old equal-weight inequality unconditionally. The separate width-five reference r1 is not covered.

This review and reconstruction follows the external proof *同前驱双标签的原权证明* supplied by the project owner; the original attachment is not reproduced here. Fixed low-ideal counts were independently checked; the signs use the displayed analytic moment inequalities.
