# Appendix A.8.2: exact rounded-moment bound with the original constants

**Status:** independently audited. This is a replacement of the scalar rounded-moment proof for the same original-law inequality and the same \(q_0=0.333334\):
\[
\boxed{\Gamma_a\le 0.62+\lambda_a(h_b-h_a-0.236).}
\]
The [pinned author companion TeX](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/ranks/width-32-gap.tex.txt#L776-L825), file blob 4f08f0cd3e84005213df079fc94a998ee5d541ae, is the source. The replacement is specifically TeX L808–825 and the corresponding [checker L117–120](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/ranks/check_constants.py#L116-L120). It does not replace the original-law growth or coupling argument, the nine subsequent offsets, or any downstream recurrence. No old verifier was run and no catalogue grade is involved.

## Original-law interface

Let \(I\) be a true nonempty order ideal, \(a\in\max I\), and \(a\parallel b\) with \(h_a<h_b\), where \(h_v\) is mean rank in the uniformly random full linear extension \(f\). Write \(\lambda_a=e(I-\{a\})/e(I)\) for the probability that a uniform extension of \(I\) ends at \(a\). For the true prefix ideal \(J_t\) of size \(t\) in \(f\), let \(p_{J_t}(\{a\})\) denote the probability that a uniform extension of that ideal ends at \(a\). The author defines \(\Gamma_a=\sum_t\mathbf E\min\{\lambda_a,p_{J_t}(\{a\})\}\).

Let \(D=f(b)-f(a)\), \(d=\mathbf E D=h_b-h_a\), \(p=\Pr(D<0)\), \(\ell=p/\Pr(D=1)\ge1\), and \(r=1+1/\ell\). Under \(\delta(P)\le q_0\) (maximum, over distinct labels, of the smaller oriented comparison probability), the mean-rank orientation gives \(p\le q_0\). The original coupling and growth bounds at L784–803 give, for every integer \(j\ge0\),
\[
\Gamma_a\le \Pr(D\le j)+\lambda_a\mathbf E(D-j)_+
\le pr^j+\lambda_a(d-j+p\ell r^j).
\]
All these probabilities are on the complete original poset, or are uniform laws on the actual ideal where explicitly stated. Preserve this inequality. For \(C=0.62,\ \eta=0.236\), average it over an auxiliary integer \(J\) on the two integers bracketing \(C\ell+\eta\), with mean \(C\ell+\eta\) (a point mass when this is an integer). It suffices that \(p\mathbf E r^J\le C\).

## Scalar maximum

Put \(x=1/\ell,\ k=\lfloor C\ell+\eta\rfloor\), and \(\beta=C-\eta\). The actual rounding moment is
\[
\mathbf E r^J=(1+x)^k[1+C-(k-\eta)x].
\]
For \(k=0\) this is at most \(1+C+\eta\), since \(0<x\le1\). For \(k\ge1\) its derivative, after removing the positive factor \((1+x)^{k-1}\), is \(kC+\eta-(k+1)(k-\eta)x\). Consequently the maximum over \(x\ge0\) is attained at \(x=(kC+\eta)/[(k+1)(k-\eta)]\) and equals
\[
H_k=\frac{(1+\beta/(k+1))^{k+1}}{(1-\eta/k)^k}.
\]
For \(k\ge2\) a change of variable in the two logarithm integrals gives
\[
\log H_k-C
=\int_0^1 v\left(\frac{\eta^2}{k-\eta v}
              -\frac{\beta^2}{k+1+\beta v}\right)\,dv.
\]
The integrand is nonpositive: after cross multiplication it suffices to check
\[
k(\beta^2-\eta^2)-\eta^2-\eta\beta C v
\ \ge\ 2(\beta^2-\eta^2)-\eta^2-\eta\beta C
=\frac{111933}{1562500}>0.
\]
Thus \(H_k\le e^C\) for \(k\ge2\). Only a short rational comparison remains:
\[
\begin{aligned}
1+C+\eta&=\frac{232}{125},\\
H_1&=\frac{44402}{23875},\\
e^C&\le 1+C+C^2/2+\frac{C^3}{6(1-C/4)}
     =\frac{4713091}{2535000}<H_1 .
\end{aligned}
\]
The exponential upper bound uses the geometric majorant for the tail starting with the degree-three term. Also \(232/125<H_1\). The \(k=1\) peak occurs at the admissible \(\ell=191/107\), with \(1<C\ell+\eta<2\), so the scalar supremum over all \(\ell\ge1\) is exactly \(44402/23875\). Finally
\[
C-q_0H_1=\frac{450933}{5968750000}>0.
\]
Inserting \(p\mathbf E r^J\le C\) into the averaged original-law inequality proves the stated bound with the original constants.

## Portable coefficient trade-off and exact boundary

The same calculation applies to \(0<\eta<C,\ C+\eta<1,\ \beta=C-\eta\) whenever \(2(\beta^2-\eta^2)\ge\eta^2+\eta\beta C\). In this domain the exact scalar supremum is
\[
S(C,\eta)=\max\left\{1+C+\eta,\ \frac{(1+\beta/2)^2}{1-\eta},\ e^C\right\}.
\]
In fact the \(k=0\) cap is attained at \(\ell=1\); for \(k=1\) the critical \(\ell=2(1-\eta)/(C+\eta)\) is at least one and satisfies \(1<C\ell+\eta<2\). The latter follows from \(C\ell+\eta-1=(1-\eta)(C-\eta)/(C+\eta)>0\) and \(2-(C\ell+\eta)=\eta(2+C-\eta)/(C+\eta)>0\). For \(k\ge2\) the above integral gives the upper bound \(e^C\), which is approached along \(C\ell+\eta=k\) as \(k\to\infty\). If \(K=q_0S(C,\eta)\le C\), the averaged inequality even gives \(\Gamma_a\le K+\lambda_a(d-\eta-(C-K))\), using \(\ell\ge1\).

At fixed \(C=.62\) the old rounding-moment method still works at \(\eta=.2362\), but for \(\eta=.2363\) its \(k=1\) peak at \(\ell=15274/8563\) has \(q_0H_1-C=1817567523/152740000000000>0\). This is a limitation of the uniform scalar surrogate \(p\le q_0,\ \ell\ge1\), not an asserted realization by a true poset or a counterexample to the original-law \(\Gamma_a\) estimate. The unchanged \((C,\eta)=(.62,.236)\) is used by the A.9 replacements.
