# Three minima, sole a-private d, fixed original abcd: explicit four-mark paper proof

Let P be D9 with exactly three true minima a,b,c, and let the complete second layer contain a unique actual label d with strict full predecessor set {a}. Assume the fixed original reference has induced order a,b,c,d. No other full second-layer parent mask, root qualification, or reference position is restricted. Then on the full uniform extension law
\[
7\Pr(b<a)+5\Pr(c<b)+3\Pr(d<c)>5.
\]
Thus the three inherited forward comparisons cannot all be strict majorities >2/3. The reference is never chosen per exterior word.

Fix a full true exterior word after removing these four marked labels. Its coordinates vary on its ordered simplex, with their original volume. The actual marked cutoffs A,B,C,D are first exterior successors, or the true endpoint 1 if absent. The joint marked region is \(a\in[0,A], b\in[0,B], c\in[0,C], d\in[a,D]\), and A≤D. Write ξ for the first actual exterior coordinate or 1 when the exterior is empty. Every retained point is weakly above a member of the complete second layer, which is either d or has b or c among its full predecessors; hence \(\min(B,C,D)=\xi\). The true cutoff ranks of B,C are at most 7 since each has three marked incomparables, and that of D at most 8 since it has two. If a true first successor is absent, the endpoint has rank M+1 for the actual M exterior points and the same bound, since all such points are incomparable with the relevant mark.

On the actual part \(a>\xi\), if \(B=\xi\) then \(b<a\) certainly pays 7. Otherwise \(D\ne\xi\) by A≤D, hence \(C=\xi\); then \(d<c\) is false, \(P(b<a\mid a,\text{exterior})\ge\xi/B\), and the genuine independent b,c intervals give \(P(c<b)=1-\xi/(2B)\). This pays at least \(5+9\xi/(2B)>5\). It remains to integrate over \(a=t\le\xi\) (not to omit its true complement).

Set
\[
J=D\xi-\xi^2/2,\quad R=D\xi^2/2-\xi^3/3,\quad
K=C^2\xi-C\xi^2+\xi^3/3-\xi(C-D)_+^2,\quad
F_{BC}=\begin{cases}B^2&B\le C,\\2BC-C^2&B>C.\end{cases}
\]
The exact signed marked integral for the fixed score minus 5 on this truncated region is
\[
S=7CR+\frac52 F_{BC}J+\frac32 BK-5BCJ .
\]
Indeed at a=t the marked mass is \(BC(D-t)\). The individual inverse probabilities are \(t/B,\ F_{BC}/(2BC),\ [(C-t)^2-(C-D)_+^2]/[2C(D-t)]\). Multiplying **each by this same true mass** cancels all denominators, giving the displayed polynomial after integration. Boundary denominators equal to zero are handled by the corresponding zero-mass polynomial. This is one true signed integral of degree four.

For each genuine fixed exterior word, homogeneous Gamma normalization changes the expected sign by one common positive radial factor. Sort B,C,D by their **numeric cutoffs** (not by names in the reference), and use raw \(U_0,U_0+U_1,U_0+U_1+U_2\), with independent Gamma shapes \(1,i,j\), where i,j are the differences of the respective successive **actual exterior cutoff ranks**. Since their first cutoff is ξ, the first shape really is one. Equal cutoffs are zero-shape increments and can use either consistent weak order. Unused final spacings only enter the radial total. In particular D may truly be rank 8, including as the endpoint; then \(i+j\le7\) holds. If C is the final cutoff, its true rank cap gives \(i+j\le6\).

For reproducible symbolic reduction substitute these three prefix sums into S, use \(\mathbb E U_0^m=m!\) and \(\mathbb E U_r^m=g_r(g_r+1)\cdots(g_r+m-1)\) for r=1,2 (zeroth powers 1), and decide the plus-part in K according to the cutoffs' order. This gives the following six exact expressions (not a sweep of exterior word ranks):
\[
\begin{array}{c|l}
 BCD&10+7i+6j-3ij\\
 BDC&10+7i+j+3ij\\
 CBD&10+9i+6j\\
 CDB&10+9i+3j\\
 DBC&10+5i+j-2ij+\binom i2\\
 DCB&10+5i+3j+3ij+\binom i2 .
\end{array}
\]
For BCD, \(i\le2\) implies ≥10. For integer \(i\ge3\), as \(j\le7-i\) the lower bound is \(52-20i+3i^2=56/3+3(i-10/3)^2\ge19\). For DBC, \(i=0\) is immediate; otherwise C is the last cutoff and \(j\le6-i\), yielding \(16-\frac{17}2i+\frac52 i^2\ge9\) for integer i (subtract 9, factor \((i-2)(5i-7)/2\)). The other four signs are immediate. Thus the whole truncated signed Gamma integral has strict reserve at least 9, without separately checking true rank tuples or source signs. Restoring its own radial factor and the solvent complement proves the same original fixed inequality.

This is pure paper under the fixed-symbolic-moment convention. It applies to every real unique-{a}-private-child abcd entrance, not only the current remaining source subfamily. It does not cover the opposite original direction d<c.

## Coverage audit

The projection `abcd` here means the restriction of the original literal reference to the three real minima and the unique actual a-private second-layer child, not the order of its exterior cutoffs. The paper theorem does not require a gate on the other second-layer marks. After removing the previous 4,434 verified three-minima keys, the original pinned bank has 92 unique-private keys remaining: exactly 24 with the current projection and 68 with the opposite d/c direction. The present contribution is **24 complete keys / 48 aliases**, all of which have two genuine additional layer names outside the upper set of b and one outside the upper set of c. It is disjoint from the concurrent double-private improvement. Numeric tuple-comma-LF SHA-256: `b50c5892f29120196956fc7a06e7050439e66259e612ba028831fee9fd436eae`. Representative normalized predecessor tuple: `(0,0,2,0,1,8,8)`. No original score sign was used to establish the theorem.
