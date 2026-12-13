# A fixed comparison when exterior labels have a common first successor

The criterion below concerns a finite poset and its uniform linear extensions. It makes no use of a classification by width. It applies only when the indicated successor relations hold in the original poset.

## The weak-slot inequality

Let \(\mathcal A\) be any coordinatewise downward-closed family in
\[
 0\le x_1\le\cdots\le x_k\le M
\]
with integer coordinates. Suppose \(f(t)\) has one sign change at most, from nonnegative to nonpositive as \(t\) increases. If the sum of \(f(x_1)\) over all such tuples is nonnegative, the sum over \(\mathcal A\) is also nonnegative.

To see this, write \(r_t\) for the proportion of tuples with \(x_1=t\) that belong to \(\mathcal A\). The conditional remaining tuple is uniform over the weakly increasing \((k-1)\)-tuples in \([t,M]\). Adding the offsets \(0,1,\ldots,k-2\) gives a uniform \((k-1)\)-subset of \([t,M+k-2]\). To increase the lower end by one, keep the subset if it misses \(t\); otherwise replace \(t\) by a uniformly chosen unselected entry greater than \(t\). Symmetry gives the uniform law on the new interval, and every ordered coordinate can only increase. Downward closure gives \(r_t\ge r_{t+1}\). The case \(k=1\) is immediate. Comparing \(r_t\) with its value at a sign cut then bounds the restricted sum below by that common ratio times the unrestricted sum. This proves weak nonnegativity, not automatic strictness.

## Poset hypotheses and signed quantity

The only minimal elements are \(a,b\). The full strict predecessor sets of \(u,v\) both equal \(\{a\}\). The actual lower ideal \(Q=P\setminus U(v)\), where \(U(v)\) is the strict upper set, consists of \(a,b,u,v\) and a set \(H\) whose members are above \(b,u\) and incomparable with \(v\). Every exterior element is thus above \(v\). Partition the exterior into
\[
 D=\{x\notin Q:x\parallel u\},\qquad G=\{x\notin Q:u<x\}.
\]
Let \(d=|D|\ge1\). Choose a nonempty set \(J\subset G\), of size \(k\), satisfying:

1. Every element of \(J\) succeeds every element of \(D\), and has no strict predecessors outside \(a,b,u,v,D,J\).
2. Every successor of any element of \(D\) that lies outside \(J\) is above at least one element of \(J\).

There are no restrictions on the internal induced orders of \(D,J,H\). Let \(M\) be a common upper bound for the actual slots of the removed \(J\)-labels against the retained \(H\cup(G\setminus J)\) words. Write \(\delta(A)=3N(A)-|\mathcal L(P)|\), and set \(\alpha=(4+6d)/(3d-1)\).

**Theorem.** If \(S_{d,k}(M)\ge0\), then
\[
 \alpha\,\delta(u\prec b)+\delta(v\prec u)\ge0,
\]
where, with the convention that binomial coefficients outside their index range vanish,
\[
\begin{aligned}
S_{d,k}(M)={}&(\alpha+4)\binom{M+d+k}{d+k}\\
 &-\frac{\alpha+4}{d}
 \left(\binom{M+d+k}{d+k-1}-\binom{M+k}{k-1}\right)
 -3\binom{M+d+k}{d+k+1}.
\end{aligned}
\]
Both comparisons are fixed on \(P\) and are the inverses of \(b\prec u\prec v\) in that reference. The theorem rules out both original comparisons having probability strictly above \(2/3\); it does not require strict positivity for every retained word.

## Proof

Fix actual internal orders of \(D\) and \(J\), and a true retained \(H\cup(G\setminus J)\) word. For \(J\), there are only retained successor cutoffs; the actual internal order accounts for its internal relations and counts each order of labels in a tied slot separately. Its weak-slot family is therefore downward closed. If its first label is in slot \(t\), that label is the first true successor of every member of \(D\): an outside successor must wait for at least one member of \(J\). No element outside \(D\) and the four heads can precede a member of \(D\), because it would lie above \(u\). Thus the actual \(D\)-slots, for the fixed internal order, are exactly
\[
 0\le y_1\le\cdots\le y_d\le t .
\]
No equality of multiplicities between different retained words is used.

For a fixed full exterior and roof word after inserting these slots, let \(q\) count the \(D\)-labels at zero, and let \(m\le y_1\) count roofs before the first exterior label. First put the four heads before all the retained labels. There are eight orders, with \(N(u\prec b)=3\) and \(N(v\prec u)=4\), yielding the pair \((1,4)\) of signed counts. When \(u\) is late, \(v\) must still precede all exterior labels; \(u\) may pass the initial \(D\)-labels but cannot pass a roof or a member of \(G\). With \(b\) early there are three extra orders per position, contributing \((-3,6)\). When \(v\) is late it may pass the initial roofs, but no true exterior; the other three heads must precede those roofs. Each such position contributes \((0,-3)\). These three groups give the base score \(\alpha+4+(6-3\alpha)q-3m\).

For completeness, the remaining head placements cannot decrease this base total. If \(b\) is beyond the first retained label but \(u,v\) are both before the first exterior, the first retained label is exterior and all roofs are later than \(b\). Interchanging \(u,v\) is legal and the two placements contribute \(4\alpha+1\). In the other remaining group \(u\) is after the first exterior, which is necessarily in \(D\). If \(b\) preceded that first \(D\) the placement was already counted. Otherwise a negative placement must have \(b\prec u\), with individual score \(2-\alpha\). Move \(u\) immediately before \(b\): its only predecessor \(a\) is earlier, and moving it earlier cannot cross a successor in the wrong direction. The new placement is still in this group, has score \(2\alpha+2\), and has at most \(d\) inverse positions, since only further labels from \(D\) can separate \(b\) from the old \(u\) before the first roof or \(G\). The inequality \(2\alpha+2>d(\alpha-2)\) completes the comparison. The paid placements do not belong to the base or swap groups.

Replace \(m\) by \(y_1\) only in the lower bound. For the true \(D\)-slots with first successor at \(t\), there are \(C_t=\binom{t+d}{d}\) choices. The exact mean of \(q\) is \(d/(t+1)\) by occupancy symmetry, and the exact mean of \(y_1\) is \(t/(d+1)\) by the symmetry of the \(d+1\) nonnegative spacings between \(0,y_1,\ldots,y_d,t\). Hence the signed lower bound summed over those slots is
\[
 f_d(t)=C_t\,t\left(\frac{\alpha+4}{t+1}-\frac{3}{d+1}\right).
\]
It has a single sign change from nonnegative to nonpositive. The weak-slot inequality applies on each genuine \(J\) family. Summing \(f_d\) over unrestricted \(J\)-slots is exactly the \(k\)-fold discrete prefix sum through \(M\). The generating function of \(f_d\) is
\[
 \frac{\alpha+4}{(1-z)^{d+1}}
 -\frac{\alpha+4}{d}\frac{(1-z)^{-d}-1}{z}
 -\frac{3z}{(1-z)^{d+2}} .
\]
Multiplication by \((1-z)^{-k}\) and taking the coefficient of \(z^M\) yields the displayed formula. The true retained classes partition the linear extensions, proving the theorem.

## Degree bounds, examples and the actual boundary

If the maximum incomparability degree is \(\Delta\), the safe bound is \(M\le\Delta\): each retained point before the first retained successor of a given \(J\)-label is incomparable with that label. For a true antichain \(J\), the other \(k-1\) labels consume incomparable slots, so \(M\le\Delta-k+1\). For a true chain \(J\), one may use \(M\le\Delta-1\) **only with the extra assumption** that every outside successor of any element of \(D\) lies above the last member of \(J\), or with another proof of the bound. Under that assumption all \(J\)-labels can share any genuine slot of the last member. Every retained point in that initial segment is incomparable with a member of \(D\), which is also incomparable with \(u\).

- For \(d=1\), \(\alpha=5\), and \(f_1(t)=3t(5-t)/2\). The unrestricted \(k\)-fold sum is \(6\binom{M+k+1}{k+2}-9\binom{M+k}{k+2}\), nonnegative for \(M\le2k+5\). In degree 10, \(H\) has at most eight elements, as \(v\) is already incomparable with \(b,u\). Keeping this actual bound improves \(f_1(9)\) by \(3\). Thus two true successor slots with common upper cap \(9\) retain a nonnegative prefix, with unrestricted values \(90,3\) at the caps \(8,9\).
- For \(d=2\), \(\alpha=16/5\), and \(f_2(t)=t(t+2)(31-5t)/10\). A single true successor slot with cap at most \(8\) suffices. Two slots with cap at most \(9\) also suffice, including the unrestricted \(M=9\) value \(297\). These are local transfers, not completeness statements at degree 10.
- The stronger chain bound cannot be inferred from the chain order alone. In a genuine width-four, degree-nine example take the heads above, roofs \(r<R_1,R_2\) and \(s<S\) with roofs above \(b,u\); take \(b,v<F_1<F_2\) with \(F_i\parallel u\); take \(G_1\) above \(F_2,u\), \(G_1<G_2\); and put a four-element retained chain \(z_1<z_2<z_3<z_4\) above \(G_1\) and all five roofs. Apart from the head relations take precisely their transitive closure. For \(J=\{G_1,G_2\}\) the hypotheses hold, but a retained word with the five roofs and then the four \(z\)'s gives the last member \(G_2\) nine possible steps after the initial slot. Its nine actual incomparable points are these five roofs and four \(z\)'s. Width four follows from antichain \(\{R_1,R_2,S,G_2\}\) and the four chains \((a,u,r,R_1),(b,s,S),(R_2,z_1,z_2,z_3,z_4),(v,F_1,F_2,G_1,G_2)\). This contradicts the stronger cutoff without the additional assumption, not the signed inequality.

There is an additional safe improvement for **any** internal order of \(J\). The first genuine slot satisfies \(x_1\le\Delta-1\): the preceding retained labels are incomparable with each member of \(D\), and \(u\) is one more incomparable. The later slots still need the general cap \(\Delta\). In the weak-slot proof we may therefore use the reference set \(x_1\le\Delta-1\), \(x_k\le\Delta\). Its fibers for \(t<\Delta\) are unchanged, and it removes just the singleton tuple \((\Delta,\ldots,\Delta)\). The sufficient unrestricted test becomes \(S_{d,k}(\Delta)-f_d(\Delta)\ge0\). In particular, for \(d=2,\ k=2,\ \Delta=10\), the two terms are \(-66\) and \(-228\), giving \(162\) for this genuine reference domain. For additional marked successors this nonnegativity persists by repeated prefix sums, since the ordinary two-slot prefix is nonnegative at all smaller caps. This uses the real bound on the first slot and does not falsely impose it on the last one.

## Additional retained common successors

The closed-form criterion \(S_{d,k}(M)\ge0\) also applies if hypothesis 2 is replaced by the following: each retained element succeeds either every member of \(D\) or none of them. There is no requirement that a retained common successor come after a member of \(J\). In a fixed retained word let \(s\) be the number of labels before its first actual common successor, or the true terminal cap if there is none. Given the first \(J\)-slot \(t\), the common actual \(D\)-cutoff is precisely \(\min(t,s)\), counting \(J\) before the next retained label in its slot. The head calculation therefore yields the same \(f_d\) at \(\min(t,s)\). If \(s\) lies at or before the sign change, this lower bound is pointwise nonnegative. Otherwise \(f_d\) is decreasing on its negative part, because it is the product of the increasing positive \(tC_t\) and the decreasing negative bracket. Thus \(f_d(\min(t,s))\ge f_d(t)\) wherever clipping occurs, and the same unrestricted test suffices. For \(d=1\) the incidence requirement on retained successors is vacuous.

In this extension the degree cap \(\Delta-1\) belongs to the actual \(D\)-cutoff \(\min(t,s)\), not necessarily the first \(J\)-slot \(t\). Accordingly one retains the general \(J\)-cap \(M\le\Delta\) or the antichain improvement when it applies; one does not automatically subtract the last \(t=\Delta\) fiber.

This theorem consolidates the common-first-successor subcases; it does not replace proofs for distinct first successors or assert that any original source mask forces this geometry.

## The same comparison by the number of zero slots

There is a companion form of the weak-slot inequality which uses the same proof, with the direction reversed. Let \(\mathcal A\) be a coordinatewise downward-closed subset of the weakly increasing integer \(k\)-tuples in \([0,M]\), and let \(q\) count their zero coordinates. In the unrestricted domain the layer \(q\) has size
\[
 B_q=\binom{M+k-q-1}{k-q}\qquad(M\ge1).
\]
The acceptance proportion \(r_q=|\mathcal A\cap\{q\}|/B_q\) is nondecreasing in \(q\). To couple the consecutive layers, choose a uniform weak multiset of \(k-q\) positive coordinates, delete one uniformly chosen occurrence, and pad with a zero. A target multiset of size \(k-q-1\), with multiplicities \(m_1,\ldots,m_M\), has total inverse deletion weight \(\sum_{j=1}^M(m_j+1)\), independent of the target. Thus the decreased tuple has the required uniform law, and every coordinate weakly decreases.

If \(f(q)\) is nonpositive before a single crossing and nonnegative afterwards, then \(\sum B_q f(q)\ge0\) implies \(\sum B_q r_q f(q)\ge0\). Compare \(r_q\) with its value at the crossing. This does not by itself give strict positivity, nor does it allow replacing a true prefix by an independently chosen cap in the score. Both the signed lower bound and the acceptance event must be for the same held word and the same literal label order.

For example, the four-roof restoration with six positive slots has \(B_0=126\), \(B_1=56\); the two charges \(-4,+9\) exactly cancel in the unrestricted domain. With seven positive slots these numbers become \(210,84\), and the two charges no longer cancel. This is a boundary of that estimate, not a counterexample in a larger incomparability degree. It separates the degree-free monotone comparison from the degree-dependent ability to pay for the negative layer.

The position constraints used here are standard. For two chains with their actual internal orders fixed and with additional cross relations, the corresponding stochastic comparison can also be read from [Graham, A. C. Yao and F. F. Yao, Theorem 1 and Corollary 2](https://mathweb.ucsd.edu/~ronspubs/80_06_partial_orders.pdf#page=4); the ordered-position lattice appears in [Shepp, equations (2.1)–(2.4) and Lemma 2.5](https://faculty.wharton.upenn.edu/wp-content/uploads/2012/04/Fkg-inequality-and-some-monotonicity-properties-of-partial-orders.pdf#page=3). Establishing the true joint insertion domain is separate. In particular, a varying extra label cannot be left unconditioned in an application of the two-chain statement (Graham–Yao–Yao, §4, Figure 4).
