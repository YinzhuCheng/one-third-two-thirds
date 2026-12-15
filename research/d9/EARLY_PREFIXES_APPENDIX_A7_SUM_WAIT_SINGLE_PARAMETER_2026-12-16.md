# Appendix A.7: one sum-wait estimate for the local A.9 replacements

**Status:** independently checked, exact rational certificate. This note replaces only the small-ratio two-wait checks in the D9 and width-four A.9 routes that need the weaker bound below. It neither proves the original stronger pair of A.7 bounds nor removes all numerical arithmetic from Appendix A. No D9 catalogue key or proof grade is changed.

## Statement and source

Let \(f(v)\) be the rank of \(v\) in a uniformly random full linear extension. Write \(h_v=\mathbf E f(v)\), and \(w_v=\mathbf E(f(v)-T_v)\), where \(T_v\) is the rank of the actual last predecessor (zero if none). The insertion identity also gives \(w_v=\mathbf E(S_v-f(v))\), with \(S_v\) the rank of the actual first successor (order plus one if none). Let \(\delta(P)\) be the maximum, over distinct labels, of the smaller of their two oriented comparison probabilities. Keep the author's hypothesis
\[
q=q_0=0.333334,\qquad \delta(P)\le q.
\]
For any two labels \(x,y\) with \(h_x<h_y\), put \(d=h_y-h_x\), \(W=w_x+w_y\). Then
\[
\boxed{d\ge 0.380+0.0735W.}
\]
All terminating decimals are exact rationals. The bound also holds for the two actual boundary gaps after adjoining a universal bottom and top, with the added endpoints assigned waiting time one.

The reference is the author's [pinned companion TeX](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/ranks/width-32-gap.tex.txt), file blob 4f08f0cd3e84005213df079fc94a998ee5d541ae. The original [small-ratio table and large-ratio arithmetic](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/ranks/check_constants.py#L61-L114) concern the stronger sum-wait intercept \(0.387\) and the separate maximum-wait estimate \(d\ge0.44+0.0938\max(w_x,w_y)\). The basic \(0.6666\) spacing is separate (TeX L366–411 and checker L47–58). The original A.9 uses all three inputs at TeX L1009–1020. We do not use that recurrence or its numerical output.

## Original-law input for incomparable points

Set \(D=f(y)-f(x)\), \(p=\Pr(D<0)\), \(\ell=p/\Pr(D=1)\ge1\), and \(r=1+1/\ell\). Under the hypothesis, mean ranks are distinct and \(p\le q\) in this orientation (TeX L154–217). For any integer \(k\ge1\) the elementary pair estimate gives \(d\ge L_k(\ell)\), and the same holds for \(L_0\) (L358–389), where
\[
L_k=k-q\ell(1+1/\ell)^k,\qquad
L_0=\frac52-q\left(\ell+\frac52+\frac2\ell\right).
\]
Only these analytic bounds are needed, not their conversion into the separate \(0.6666\) estimate.

Use the author's two-insertion inequality and offset rearrangement (L436–448 and L574–586). For \(\theta\in[1/2,1)\), \(s=1-\theta\), \(0<c\le s(1-\frac23\sqrt{2s})\), and an offset \(H=j+u\) with \(j=\lfloor H\rfloor\ge1\) and \(0\le u<1\), set
\[
\begin{aligned}
G&=r^j(\ell+u)+\frac{r^{j-1}}{6\ell}\bigl((1-u)^3+ru^3\bigr),\\
G_*&=G-c(r^j-1-j/\ell),\\
I(\ell)&=H-\frac{qG_*-sq(2+(H-1)/\ell)+c(2+2q-q/\ell)}{\theta}.
\end{aligned}
\]
Then \(d\ge(c/\theta)W+I(\ell)\). The inequality is on the full original law, even though its proof conditions on a shorter projection. In replacing \(p\le q\) the coefficient subtracted from the lower bound is nonnegative: \(G_*\ge(\ell-c)r^j+c\ge\ell+5j/6\), while \(s(2+(H-1)/\ell)\le1+j/2\) and \(c(2-1/\ell)>0\).

## One parameter choice for the whole small-ratio domain

For \(1\le\ell<4\), take
\[
\theta=\frac{87}{100},\quad s=\frac{13}{100},\quad
c=\frac{429}{5000},\quad \rho=\frac{0.0735\theta}{c}=\frac{4263}{5720}.
\]
Here \(0<\rho<1\), \(s-c>0\), and \((s-c)^2-\frac89s^3=\frac{169}{225000000}>0\), which verifies admissibility of \(c\). Choose \(H=\ell+1\) except that \(H=3\) on \(99/50\le\ell\le2\). Thus \(j\ge2\); in the short exceptional range one uses the literal integer offset \(j=3,u=0\), which is allowed even when \(\ell<2\). Taking the convex combination of the two bounds above with weights \(\rho\) and \(1-\rho\) gives
\[
d-0.0735W\ \ge\ \rho I(\ell)+(1-\rho)L_k(\ell).
\]

For each interval \([a,b]\) below, define the polynomial
\[
P(\ell)=\ell^{j+1}\bigl(\rho I(\ell)+(1-\rho)L_k(\ell)-19/50\bigr).
\]
The table contains the **floors of \(10^6\) times its exact rational Bernstein coefficients** on that interval, in order. For reproducibility, substitute \(\ell=a+(b-a)t\), expand \(P(a+(b-a)t)=\sum_{i=0}^n p_i t^i\), and compute the coefficient at index \(m\) as \(\sum_{i=0}^m p_i\binom mi/\binom ni\). Positivity of the entries proves \(P>0\) on each closed test interval. At a join use the actual floor \(j=\lfloor H\rfloor\), not a polynomial continued from the wrong side; in particular \(\ell=4\) is handled by the large-ratio proof below.

| Test interval | \(j\) | \(k\) | \(H\) | \(\lfloor10^6\,\mathrm{Bernstein}(P)\rfloor\) |
|---|---:|---:|---|---|
| \([1,81/50]\) | 2 | 0 | \(\ell+1\) | 7359, 17418, 29470, 33084, 2889 |
| \([81/50,99/50]\) | 2 | 3 | \(\ell+1\) | 3493, 13724, 19636, 17252, 899 |
| \([99/50,2]\) | 3 | 3 | \(3\) | 229213, 231404, 233483, 235445, 237287, 239005 |
| \([2,9/4]\) | 3 | 3 | \(\ell+1\) | 239005, 229064, 209676, 178016, 130678, 63574 |
| \([9/4,3]\) | 3 | 4 | \(\ell+1\) | 33711, 228011, 423522, 563634, 547381, 205458 |
| \([3,19/6]\) | 4 | 4 | \(\ell+1\) | 3335880, 3219686, 3068466, 2877936, 2643414, 2359800, 2021534 |
| \([19/6,4]\) | 4 | 5 | \(\ell+1\) | 2091495, 3827727, 5508321, 6791958, 7127728, 5663898, 1122826 |

The short constant-offset segment is material for these parameters. With \(H=\ell+1\) immediately left of \(2\), the selected \(L_3\) lower bound tends to about \(0.3796433\) rather than \(0.380\); choosing the valid \(H=3\) makes the extra subtraction in \(G_*\) available. This concerns this certificate, not the truth of the pair estimate.

## Large ratios, comparables, and exact scope

* For \(\ell\ge4\) retain the author's separate large-ratio argument (TeX L637–686). It uses \(\theta=0.9062\), not the small-ratio parameters above. With \(H=\ell+1\) its exponential estimate gives, on setting \(s=0.0938\) for this branch,
  \[
  d-0.0735W >
  1-4(1.1332-1)+3sq/\theta
       -0.0735\bigl(2+2q-q/4-0.44q\bigr)>0.391614.
  \]
  This does not require the old ten small-ratio rows.
* For a genuinely comparable pair the gap dominates \(w=\max(w_x,w_y)\) (TeX L230–232, L421–422). Since \(w\ge1\) and \(W\le2w\), it is at least \(0.380+0.0735W\). For the artificial boundary neighbor with wait one the gap equals the old endpoint's wait (L693–696); the same comparison applies. True universal padding preserves the old ranks relative to their labels, the old waiting times, and the original comparison probabilities.
* On the narrowed A.9 routes the retained analytic inputs include \(L_0,L_k\), the two-insertion estimate, the large-ratio estimate and its fixed arithmetic, and the A.8 original-law bounds. The seven polynomial sign checks replace the original ten small-ratio rows for the two-wait estimate actually needed there. Neither the \(0.6666\) check nor the maximum-wait column is a transitive dependency of this certificate. This does not erase either stronger estimate from other parts of the paper that call it. No old verifier was run.

The coefficient rows were checked independently by direct rational interpolation and by symbolic expansion; the original-law inputs and actual floor boundaries were checked separately.
