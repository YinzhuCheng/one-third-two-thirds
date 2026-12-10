# One central-anchor topology theorem at ordinary true weight

## The theorem

Take a genuine separated antichain-window model with \(w\) distinct labels and \(e\) true outer points on each side. Each interval contains the common gap of length \(c\) and permits at most \(e\) wing gaps. Suppose \(p\ge2\) **actual** named labels have window 00, so they lie in the common gap and retain their own true length factors; put \(m=w-p\). Fix the original path with endpoint weights \(w-1\) and internal weights \(w\). Then, for \(w\ge3\),
\[
\boxed{\frac{H}{Z}\le wm\,\frac{e}{p+e+1}.}
\tag{1}
\]
If \(m=0\), every marked comparison is neutral under its true same-gap order and (1) is immediate. This result is ordinary true-weight separation only; it does not claim arbitrary tilted or interleaved measures. A real 00 forces this separation cut in the original window model.

### The true anchor probability bound

Fix one real center anchor \(s\), and denote by \(d_i=M_{is}/Z\) its normalized actual potential against \(i\). With \(\ell_i=c+\sum_{g\in I_i}g\), the joint true mass for the \(i\)-th name outside the center is
\[
N_i=\sum_{g\in I_i}\mathcal L(c^p g\,P),\qquad
Z=\mathcal L(c^{p+1}P)+N_i,
\]
where \(P\) is the product of the other non-center window lengths. Here \(\mathcal L\) is integration against genuine independent unit exponential gaps, equivalent to the ordered simplex times the common factorial. For a fixed real wing gap \(g\), condition on \(c+g=y\) and all other gap lengths. If a factor of \(P\) contains \(g\), it also contains \(c\) and is constant in that split. Every other factor is affine with nonnegative coefficients in \(c\). In each resulting monomial \(c^k\) the ratio of the integrals of \(c^{p+1+k}\) and \(c^{p+k}(y-c)\) on \([0,y]\) is exactly \(p+k+1\). It follows under the same genuine measure that
\[
 \mathcal L(c^p gP)\le\frac{\mathcal L(c^{p+1}P)}{p+1},
 \qquad
 \Pr(i\text{ outside true center})\le b:=\frac{e}{p+e+1}.
\]
In particular \(|d_i|\le b\) and the row-potential range is at most \(2b\).

For the residual \(E_{ij}=M_{ij}/Z-d_i+d_j\), compare the actual pair sign with the difference of the left/center/right potentials \(+1,0,-1\). If exactly one mark is outside, those two contributions agree; if both are central their difference averages to zero by the actual same-gap order. If both are outside, the difference has absolute value at most one, including opposite wings. Thus \(|E_{ij}|\le\Pr(i,j\text{ both outside})\le b\). Any edge touching a true 00 has zero residual. This kept all original weights even where an in-gap sign cancels.

### Real path topology, not repeated edge budgets

The potential on the true path telescopes to
\[
(w-1)(d_{\rm first}-d_{\rm last})+d_{\rm second}-d_{\rm penultimate}.
\]
- If both actual endpoints are noncentral types, the \(m\) noncentral labels form at least two segments: at most \(m-2\) edges can carry a residual. Potential costs at most \(2wb\) and residual at most \(w(m-2)b\).
- With one noncentral endpoint, if all noncentral marks form one segment, it reaches that endpoint; the other endpoint and its neighbor are actual centers because \(p\ge2\). For \(m\ge2\), the potential costs at most \(wb\), while the real segment has residual weight \(w(m-1)-1\) from its genuine endpoint edge. For \(m=1\) the same conclusion is immediate with no residual. If the noncentral marks split into two or more segments, the potential costs at most \((w+1)b\) and residual at most \(w(m-2)b\).
- With two central endpoints the potential costs at most \(2b\), and residual at most \(w(m-1)b\) if \(m>0\).

Each bound is at most \(wmb\), yielding (1) without spending a labeled degree twice.

## Width-six consequence and disjoint keys

For real width six, \(e=4\) and \(p\ge3\) gives \(H/Z\le6\cdot3\cdot4/8=9<28/3\), the largest RHS on this range. Thus every true admissible window multiset with at least three 00 marks has a paper guard on its only possible original cut q4444. The same theorem covers W7 \(p\ge3\) with \(H/Z\le12\), the W8 four-anchor regime (in fact \(p\ge3\) suffices there), and the easier wide cases whenever the displayed numerical bound is strict. It does not claim that every original high-width fiber supplies the anchors.

The width-six count is independent of the sign proof. With \(p=3,4,5,6\), the remaining \(m=3,2,1,0\) marks are chosen from 14 nonzero types. Multiplicity/full-capacity exclusions leave \(474,100,14,1\) valid profiles: with three remaining marks, 70 have a repeated full type, and, disjointly, each of the four \(n_a,f_a,f_{a+1}\) capacity bands excludes four triple patterns (three near-full, two near-full plus either full, or one near-full plus both full). With two remaining, only the five identical full doubles are excluded. This counts 589 native q4444 keys.

The old paper buckets already contain \(106,49,14,1\) of those respectively. Among three nonzero names, the old at-most-one-deep count is \(\binom53+11\binom42=76\), plus 30 of the old exact-two-deep quartet (types 20,21,02,12). Among two names, those contributions are \(\binom42+11\cdot3=39\) and 10 respectively. Recent C02 and both-shoulder updates contain no 00 and cannot overlap. Therefore **419** original full native keys (368 with three real centers, 51 with four) join the strict paper ledger. This credit is independent of width seven's already completed selected proof.
