# W7 A01: the balanced 3+3 reverse chord is also paper

This is the outstanding four group words of the actual A01 model. Keep the fixed path, two true books, two mixed marks on one real near wing, and the original depth and D9 capacities. Together with the audited 2+4 and 4+2 return, this proves the entire A01 on paper; the stronger arbitrary-increment relaxation is not claimed. No native-width key count changes.

## One identity for the four possible middle placements

The actual path is \(s,i,u,f,v,j,t\), with \(s,v\in N\) and \(u,t\in Q\). First integrate the far gap. Let \(p=d_f/(c+d_f)\) be its true conditional outside probability. Write \(A=a_s,\ B=b_u,\ C=a_v,\ D=b_t\) for the four actual endpoints' conditional probabilities, and \(I,J\) for the two middles' own probabilities. Keeping the real end weights, the path's exact conditional score is
\[
h(p)=6(A+D)+7p(B+C)+U+V,
\]
where
\[
U=\begin{cases}I(1-7B)&i\in N,\\-I(1+6A)&i\in Q,\end{cases}
\qquad
V=\begin{cases}-J(1+6D)&j\in N,\\J(1-7C)&j\in Q.\end{cases}
\]
This follows by expanding the two actual three-label passages and subtracting the reverse \(Q,f,N\) segment, not by discounting artificial chords. Let \(x=y_N/c,\ y=y_Q/c\), and write \(m(z)=z/(1+z),\ M(z)=3z/(1+3z)\). Each candidate lies in its own wing's true interval \([m,M]\). The densities are unchanged.

## Bound at \(p=0\): at most 8

Optimize \(A,D\) upward and \(B,C\) downward as appropriate. For the left middle the positive case is \(6M_x+\xi_x(1-7m_y)\), where \(\xi_x=M_x\) if \(y\le1/6\) and \(\xi_x=m_x\) otherwise. It also bounds the negative middle case \(6M_x(1-m_y)-m_y\): if \(y\le1/6\) the extra positive term is nonnegative; otherwise their difference is \(m_x+m_y+6M_xm_y-7m_xm_y\ge0\). The right middle is symmetric. Thus it suffices to bound
\[
6(M_x+M_y)+\xi_x(1-7m_y)+\xi_y(1-7m_x).
\]
If both \(x,y\le1/6\), this is at most \(14/3\). If only \(y\le1/6\), it is at most \(7(1-m_y)+6M_y\le8\), by \((1-y)(1-6y)\ge0\) after clearing denominators; the other case is symmetric. If both are above \(1/6\), the expression becomes \(6(M_x+M_y)+m_x+m_y-14m_xm_y\). With \(s_0=x+y,\ t_0=xy\), the numerator of 8 minus this expression after putting over \((1+x)(1+3x)(1+y)(1+3y)\) is
\[
72t_0^2-(16+3s_0)t_0+3s_0^2+13s_0+8.
\]
Its discriminant in \(t_0\) is negative for \(s_0\ge0\), proving the bound.

## Bound at \(p=1\): at most \(33/2\)

For two positive-type middles, put \(A,C=M_x,\ B,D=M_y\) in the upper bound, since each corresponding coefficient is nonnegative. If either maximum is at most \(1/7\), dropping the two negative products gives \(\le14(M_x+M_y)\le16\). Otherwise take \(I=m_x,\ J=m_y\). The expression is at most \(13(M_x+M_y)+m_x+m_y-7(M_xm_y+M_ym_x)\). The numerator of \(33/2\) minus this expression is
\[
\tfrac{45}{2}t_0^2-(29+6s_0)t_0+\tfrac{15}{2}s_0^2+26s_0+\tfrac{33}{2}.
\]
Again its discriminant in \(t_0\) is strictly negative for \(s_0\ge0\). For two negative-type middles, \(I=m_y,J=m_x\) gives an upper bound differing from the preceding displayed expression by \(-2(m_x+m_y)+(M_xm_y+M_ym_x)\le0\); the chosen positive-case envelope is at least that expression also when a maximum is below \(1/7\).

For one positive and one negative middle, by symmetry use a left positive middle and right negative. If \(M_y\le1/7\), the bound is \(14M_x+13M_y\le14+13/7\). Otherwise take both local middle probabilities \(m_x\). The bound simplifies to \(13[M_x+M_y(1-m_x)]\le13(1+2-\sqrt3)<33/2\). This exhausts the sign choices without any depth enumeration.

## Both real books

The path contains two distinct opposite labels and two distinct near labels. Thus each wing has at least two names. The [audited same true-mass lemma](./D9_W7_Q03_SINGLE_FAR_LAST_ENDPOINT_PAPER_AUDIT_2026-12-10.md) gives \(E_0p\le1/2\) in this model (its proof depends on capacities and group sizes, not where the far label is scored). As \(h\) is affine in \(p\), the two endpoint bounds prove \(H_0/Z_0\le49/4\).

In the real all-pure-outside increment, if the mixed wing has exactly two names, they are its two actual endpoint labels. Then both middles lie on the opposite wing. With all pure indicators fixed to 1, substitution in the exact identity above gives constant score 13, independent of the two mixed states. If the mixed wing has at least three names, the all-outside original score is at most 14, recentering a named mixed mark costs at most 7, and its actual expected mixed-center count is at most \(6/17\). Therefore \(H_+/Z_+\le280/17\). The same audited mass lemma gives the extra-book share \(\theta=Z_+/(Z_0+Z_+)\le2/9\) in this latter case. The combined normalized score is at most
\[
\frac79\frac{49}{4}+\frac29\frac{280}{17}=\frac{8071}{612}<\frac{40}{3}.
\]
Every reason used to estimate the real score is separate from the mass monotonicity: no score has been reevaluated at the relaxed depths' measure. This closes the remaining four 3+3 group words. The original 12-word finite guard is now supplementary for the original A01 only; it can remain evidence for its strictly broader event-supported relaxation.
