# The comparable two-point branch for q183/q247

This is the two-point lemma used by the [seven-roof reduction](D9_W4_Q183_Q247_SEVEN_ROOF_ANALYTIC_REDUCTION.md). Its domain is the two actual roof orders and all legal width-four D9 continuations whose outside labels missing \(u\) are the chain \(X<Y\), after the missing-\(b\) gate. The proof counts original extensions. The sign-table replacements and their integration were independently reviewed. This does not certify a catalog grade.

In this domain \(X,Y\) wait for \(b,v\), neither waits for a roof. Ordinary labels wait for \(b,u,v,Y\); the possible exception \(C\) waits for \(b,u,v\) and is incomparable with \(Y\). Put \(k=[X<C]\) when \(C\) exists. Use the five price cases \(p\) of the reduction. The aim is \(p\,\delta_U+\delta_V>0\).

### Counts and single crossing

Fix a roof order \(\pi\) and an order \(\sigma\) of the outside labels other than \(X,Y\). Let \(s_i\) be the number of roofs at the \(i\)-th position of \(\sigma\), completing missing positions by seven. These numbers are weakly increasing and bounded below by the last required roof in \(\pi\). D9 gives \(s_3\ge2,s_4\ge6,s_5=7\): among the first \(i\) labels, at least \(i-1\) are ordinary and hence after \(Y\). If a roof is still absent, it is incomparable with those first \(i\) and also with \(v,X,Y\) and its incomparable roof-neighbors. The roof-only degrees in the order of the masks are \((2,4,3,4,3,3,3)\) or \((2,4,2,4,3,2,3)\). Thus at the third position both degree-four roofs must have appeared; at the fourth position all degree-at-least-three roofs must have appeared (with their predecessors, leaving at most one roof absent); at the fifth position no roof may be absent. These are constraints on a word, not new predecessor edges in \(P\).

For ordinary first (including no \(C\)), \(m=s_1\); if \(C\) is first, let \(n=s_1,m=s_2\). Use \(w=m+1,n=m,r=0\) in the first case, and \(w=m+2,r=m+1-n\) in the second. An empty ordinary sequence uses \(m=7\). Put \(T(j)=\binom{j+1}{2}\). The counts of \(Z,N_U,N_V\) are
\[
(8,3,4)\{T(w)-kT(r)\}+(3,0,3)(w+1)
 +(3,1,0)\sum_{j=1}^n\{T(w-j)-kT(r)\}.
\]
The first family has both chain labels after the head; the second puts one or both before the last head \(u\); the third delays \(v\) beyond roofs. Two labels in the same hole have order \(XY\), and \(X<C\) removes exactly the weak pairs of holes both after \(C\). These families recover the ordinary score
\[
f_p(m)=\frac{m+2}{2}\{(m-2)(7-m)+(p-6)(m-5)\}.
\]
For special first let \(R\) be its release rank in \(\pi\) and \(t=m+1-R\). Summing \(n=R,\dots,m\) gives the actual score
\[
E_R(m)=t f_p(m+1)+t(t+1)(t+2)
\begin{cases}
(t+3)/8 & (k=0),\\
(6m-2p+1-3t)/12 &(k=1).
\end{cases}
\]

Write \(S_b(y)=\sum_{i=b}^y f_p(i)\). In the ordinary-first carrier \(s_3\ge2,s_4\ge6\), the cumulative number of \((s_2,s_3,s_4)\) with \(s_2\ge y\) is \(w(y)=(8-y)^2-(2-y)_+(3-y)_+\). With a lower bound \(s_2\ge j\), the resulting base score for \(s_1\ge b\) is \(M_{bj}=\sum_{i=b}^7 w(\max(i,j))f_p(i)\). Raising the true third and fourth gaps changes the acceptance rate at \(s_3=s\) to
\[
{\bf1}_{s\ge c_3}(8-\max(s,c_4))/(8-\max(s,6)).
\]
This is nondecreasing; averaging its upper tail for each fixed \(s_2\), and applying the actual lower bound for \(s_2\), preserves that property. Subtract \(\lambda=\min\{S_b(7),M_{bj}\}\) at the unique terminal tuple. The residual signs of the cumulative \(S_b(s_2)\) cross from negative to nonnegative at most once. The unfiltered residual sum is nonnegative and multiplying the terms by the nondecreasing acceptance rate cannot change this; the terminal rate is 1. The needed \(M\)'s follow by two finite sums of a cubic: for \(e=p-6\),
\[
M_{00}=-444-936e,\quad M_{11}=M_{00}-58f_p(0),\quad M_{12}=M_{11}-11f_p(1),\quad M_{22}=M_{11}-47f_p(1),
\]
\[
M_{04}=M_{00}-42f_p(0)-31f_p(1)-20f_p(2)-9f_p(3).
\]
Increasing the actual first lower bound either only removes nonpositive summands or starts directly in the positive part. For \(p<6\) the terminal negative singleton is the only exception to positivity after starting in that part, since \(f_p(6)+f_p(7)>0\). The terminal singleton costs \(9\) at \(p=5\), \(6\) at \(p=16/3\). For no \(C\) this settles \(d\ge1\); for no \(C,d=0\), move a fixed zero-roof ordinary minimum to the front of \(\sigma\). Its incomparability with all seven roofs allows at most two other position origins, and each first-order image has at least \(50-2\cdot6>0\).

### Special first, small release

For existing \(C\) with \(h=|D(C)\cap H|\le1\), fix the word of ordinary labels \(T\). All other placements of \(C\) can be charged to \(CT\) at cost at most \(9\) each. There are at most \(h+k\) such placements by incomparability with \(7-h\) roofs and \(2-k\) chain labels. With \(h=0\), \(R=0\) and the two expressions \(E_0(m)\) are respectively \((m+1)(m+3)\) times \(3m(10-m)/8\) and \((-m^2+10m-12)/4\). In the latter case the first three terms sum to zero, with all subsequent terms positive. The \(s_3=s_4=7\) terminal contribution is at least 180.

For \(h=1\) the sole roof predecessor is one of the two roots and \(R\le5\). In the formula for \(E_R\), at \(m=1,\dots,5\) the base \(f_5(m+1)\ge6\) and the \(k=1\) correction is at worst \(-3\) for \(m=1,2\), otherwise nonnegative. At \(m=6\) the only deficit is \(-3\) for \(k=0,R=5\), at no more than three true upper tuples. At \(m=7\) both modes are bounded below by \(-45t+3\binom{t+3}4-126[t=7]\), \(t=8-R\). Deduct 18 at each root position for other \(\sigma\), and 9 at \(t=3\) for \(m=6\). The resulting terms are positive for \(t=7,6\) and negative for \(t=5,4,3\). With the other six roofs fixed, the root's allowed ranks are a nonempty initial interval. The first term is 171, and the whole interval \(R=1,\dots,5\) sums to 18, by the hockey-stick identity for the binomial term; hence every nonempty allowed initial interval is positive.

### Special first with at least two required roofs

If \(d\ge2\), take \(p=8\). Here \(f_8(m+1)=(m+3)(m-2)(7-m)/2\). For \(m\ge4\) the correction is nonnegative in both modes; at \(m=3\) the base is 12 and covers it. The only deficit, \(k=1,m=R=2\), costs 3. Increase \(m\) to 3 and, if needed, increase \(s_3\) to 3 without changing \(\pi,\sigma\). Since \(s_4\ge6\), the target is legal, with at most two origins and \(E_2(3)=18\). The terminal group is positive, including when there is no ordinary label.

For \(d=1\), take \(p=131/20\). Fix a minimal one-roof ordinary point \(D\) and call its required roof's rank \(r\le5\). \(D\parallel C\): it cannot follow \(C\) with fewer roof predecessors, and it cannot precede \(C\) because \(Y<D\). Moving \(D\) to the front sends special-first sequences to \(DCT\) with at most three origins: \(D\) already misses six roofs and \(C\). For \(2\le m\le6\) the base \(f_p(m+1)\ge2.75\) by the concave quadratic in its expression, and the \(k=1\) correction is at least \(-1.55\). At \(m=7\), \(E_R\) for \(k=0\) is \(-21.75t+3\binom{t+3}4\), with change \(t(t+1)(t+2)(50.8-9t)/24\) for \(k=1\). Both are positive for \(t\ge4\) in the actual range \(t\le6\). For \(t\le3\) the lower bound is \(-28.5\) and at \(t=1\) it is \(-18.75\). Thus each \(DCT\) and its origins cost at most \(56.25\) against \(S_r(7)\): at \(R=7\) use \(3(18.75)\); at \(R=5,6\) the extra deficit \(3(28.5)-56.25\) is paid by \(S_r(6)\ge39.2\) in the genuine tuple \(s_2=6,s_3=s_4=7\). Lower \(R\) has no deficit.

Let \(n_i\) count roof words whose required root has rank \(i\). The roofs are two chains \(4<6<8<10,\ 5<7<9\), with \(4<9\) and (for \(q=247\)) \(6<9\). For root 4 the first three counts are \(\binom{7-i}3-[q=247]\), by fixing the opposite-chain prefix; for root 5 the first two satisfy \(n_1\le15,n_2\ge9\), and \(n_3=6\). In both cases \(n_5\le1\). Summing the original signed lower bounds for every roof order is legal for each fixed \(T\), since all exterior labels can be placed after all seven roofs. The resulting bound times twenty is
\[
82(2n_2-n_1)+230n_3+85n_4-242n_5\ge-82+690-242=366.
\]
It is important that this is a joint sum over roof orders, not a positive claim for each one.

### Special first with a zero-roof ordinary point

Choose the zero-roof minimum \(D\) used in the fixed-price rule. It misses seven roofs and \(C\), so at most one ordinary label \(B^*\) can be incomparable with it. Each fixed remaining ordinary order \(T\) collects \(DCT,CDT\) and, if it exists, \(CB^*DT'\) for \(T=B^*T'\). The first two at position \(m\) contribute \(W_R(m)=E_R(m)+S_0(m)\). For \(R=2,3\) and \(e=p-6\), the common bound
\[
E_3(m)\ge(m-2)\{f_p(m+1)+(m+1)m(m-1)/8-(1+e)(m-1)/2\}
\]
has a concave cubic bracket on \([3,6]\) with both endpoints at least 17 and is at least 1 at 7. Also \(E_2-E_3\ge9m-9-6e\). Hence the third order is nonnegative. For \(m=2,\ldots,6\), when unavailable \(m<R\) is filled by zero, valid lower bounds for \(W_R\) are \(-125/4,-25/2,20,58,94\); the \(m=7\) term is positive. The cumulative lower sums cross once, and summing these prefix bounds over the true fourth-gap carrier through 6 gives \(-5(125/4)-4(25/2)+3(20)+2(58)+94>0\). Any allowed upper suffix of third-gap positions at fixed fourth gap has a positive sum. For empty \(T\) use its terminal position 7 directly.

For \(R\ge4\), put \(a=e+2/3,b=7-R,z=m+1-R\). \(E_R(m)\ge e_m=z f_p(m+1)+3\binom{z+3}4\) in both modes. \(e_m+S_0(m)>0\) for \(m=4,5,6\); the third order can lose only at \(m=6,7\). At 6 it loses at most 3, only when \(b=1,a=0\), and there are at most three such positions of the later ordinary labels. At 7 all ordinary labels of \(T\) are late, a unique placement. Retain just that placement for the first two orders; its lower bound is \(L=13+25b+30\binom b2+30\binom b3+3a(1+b)\). Adding the third terminal lower bound gives
\[
L+e_7=-24-3b+48\binom b2+42\binom b3+18a(1+b).
\]
The whole sum is at least \(\min(L,L+e_7)-9[b=1,a=0]\). This is positive at \(p=27/4\), or with \(b\ge2\), or with no third order. At \(27/4\) every leftover ordinary order has second gap at least 4 by the definition of that price, so the \(M_{04}\) bound applies. At \(16/3\) the only outstanding costs are 36 at \(R=6\) and 24 at \(R=7\).

Here is the disjoint outer-word payment. If \(B^*\parallel C\), the words \(DB^*CT',B^*DCT',B^*CDT'\) give at least \(50-6-6=38\). If \(B^*\) is first and \(C\) is later than third, exchange the first two \(B^*,D\) while keeping \(C\)'s position; the resulting pair gives at least \(50-6=44\), outside the three just used. If \(C<B^*\), the price \(16/3\) ensures a point \(J\ne D\) incomparable with \(C\) waiting for at most three roofs; choose a minimal such label, with \(D<J\). Move it forward to \(DJC(T-\{J\})\). It misses at least four roofs and \(C\), and inverse placements must pass \(B^*\), so at most four origins charge that word. At \((s_3,s_4)=(7,7)\) its ordinary-first sum is at least 106 using the true first and second windows. At \(R=6\) the additional **always legal** \((6,7)\) sum is at least 56; \((6,6)\) is optional and is not counted in the guaranteed sum. These amounts follow by summing \(f_{16/3}(s_1)\) over the first two gaps with \(s_1\) starting at zero and \(s_2\) no lower than \(J\)'s release. The contribution for second gaps below six cannot reduce either bound: the prefix-sums \(S_0(y)\) for \(y=0,\dots,5\) cross from negative to positive once and their whole sum is positive, so each allowed upper suffix of those terms is nonnegative. Thus the guaranteed sums use \(S_0(6)=56\), \(S_0(7)=50\). They give \(106>4(24)\) and \(106+56>4(36)\). These charged words start \(D,J,C\), not with the special-first orders or the orders involving \(B^*\) incomparable with \(C\). The leftover ordinary-first cases retain the ordinary-first bound.

All sums and positivity arguments above use true releases and the two possible real roof orders, not a sign scan over a relaxation of gap vectors.
