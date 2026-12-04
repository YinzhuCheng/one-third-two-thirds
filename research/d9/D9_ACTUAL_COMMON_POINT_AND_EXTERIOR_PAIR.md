# D9 analytic repairs: integrate the real common point or change the fixed pair

These are statements about full original posets, not additions to the native certificate ledger. Counts below are reproducible controls, not premises of the proofs. D9 means maximum incomparability degree nine.

## One actual common point can repair unequal arm deadlines

Let b<q be the true private stem. The private minima X,Y,Z have complete lower set {b,q}; the singleton a precedes the three special common points e_X,e_Y,e_Z, each privately supported by only its named root. The only nonminimal private points form the two arms d<W and D<V with exact root supports {X,Y} and {X,Z} respectively, and no cross-arm relations. Beyond the specials there is one actual ordinary common point C, possibly followed by a true ordinal suffix above the whole retained core. C can wait for any actual prefix of either arm, its root, or any of the specials.

**Claim.** The fixed original pair Y,Z is balanced even if the real arm deadlines differ. The key is to integrate the actual position of C, not to demand balance after its position is fixed.

In the original uniform order polytope, condition on a,b,q,X,e_X but do not fix C. With C removed temporarily, the two arms are independent and identically distributed. Their root density on [q,1] is proportional to F(s)=h(s)²j(s), where h(s)=1−max(X,s) and j(s)=1−max(a,s). Conditional on a root s, the two arm points are the order statistics of two uniforms on [max(X,s),1], and the special is an independent uniform on [max(a,s),1]. The release γ of C from retained predecessors is fixed.

For any candidate c≥γ, each arm gate has unconditional probability p_i(c) increasing in c. Conditional on the root, a first-arm-point requirement contributes [1−((1−c)/h(s))²]_+; a second-point requirement contributes [(c−max(X,s))/h(s)]_+². A special requirement contributes [(c−max(a,s))/j(s)]_+; a direct root requirement is the appropriate indicator. At fixed c these gates push the root earlier, since each likelihood decreases in s. Increasing c weakens the gate in likelihood-ratio order, pushing the gated root later. This follows from the ratios of the displayed factors on their shared positive support, and any newly permitted root values are to its right.

To bound Z<Y, compare with omitting the Y gate while keeping the actual Z gate. At fixed c restoring the Y gate makes Y earlier, so Z<Y cannot increase. Restoring that gate also tilts the distribution of c by the increasing likelihood p_Y(c), hence makes c later. But the Z-only chance that Z precedes baseline Y decreases as c grows. The integrated Z-only-gate value is therefore an upper bound. Reverse the roles for Y<Z.

After integrating the single actual C under the one-sided comparison, its remaining length tilts the gated root by G(s), the expected minimum of 1−γ and the residual distances of the actual branch prerequisites. These distances, when present, have the forms h(s)A, j(s)B and 1−s, with the normalized A,B distributions independent of s. Every entry divided by 1−s is nondecreasing, so the entire root tilt is stochastically later than the envelope density F(s)(1−s). In percentiles v of the baseline F, the envelope density is proportional to 1−H^−1(v), where H is its concave baseline CDF. This is concave and nonincreasing. Its likelihood ratio against the triangular density 2(1−v) is increasing by concavity and value zero at 1, so its mean percentile is at least 1/3. Its chance of preceding independent baseline Y is at most 2/3. This proves both required directions under the true joint measure and then after averaging the retained labels.

The actual control (a,b,q,X,Y,Z,d,D,W,V,e_X,e_Y,e_Z,C) has transitive masks (0,0,2,6,6,6,30,46,94,174,15,23,39,1711), width five and maximum incomparability degree nine. Both candidate conditional methods fail on open sets: one true conditioning of X,Y tends to 5/7; for fixed (b,q,X,a,e_X,C)=(.05,.10,.11,.12,.14,.16), the true conditional Z<Y is at least (14/15)^4>2/3 since Z<C and the unrestricted Y tail above .16 has that lower bound. Yet after actual averaging, N=193584 and Y<Z=90622. With two unrelated C points the scalar tilt argument does not automatically transfer.

## One genuine blocker and one neutral: use their original comparison

Let the private ideal be a1<q<H, with n actual tail labels and true minimum x of H. The singleton b is incomparable with that ideal. The entire nonterminal exterior consists of actual e,g above a1,b, then a true ordinal common suffix. The blocker e waits for x and misses all other H; the neutral g misses all H and may or may not directly wait for q. Transitivity excludes e<g.

If e and g are incomparable, fix an actual x-deleted tail word. The true x slots have ranks 1 through K, stopping before its first actual successor. If e comes after i of n private tail labels, there are min(i,K) x choices. Put g in genuine gap v among the merged H and e after q. The actual number of b positions is 3+min(i,v), so the masses at each i are
```
G_i=(i+1)(i+6)/2       for g<e;
E_i=(n+1−i)(i+3)       for e<g.
```
If g truly misses q, the extra earlier frame has exactly two actual b positions and adds c=2 to G_i; otherwise c=0. The odds (G_i+c)/E_i strictly increase with i, since 2(G_i+c)/(i+3)=i+4+(2c−6)/(i+3) increases while E_i/(i+3) decreases. Weighting by min(i,K) gives a ratio bracketed by K=1 and K=n, by monotone covariance. At K=1 the numerator exceeds the denominator of the odds (even for c=0). At K=n the sign for probability strictly below 2/3 reduces by summing powers to n²+5n+6−12c>0. Thus g,e is strictly balanced for n≥1 if q<g and for n≥3 otherwise. For n=7 the respective bounds are [9/17,23/37] and [203/371,511/805].

When g<e, use the different fixed pair b,q for n=7. For fixed i the lower signed score is (i+1)(3−i/2), times min(i,K); only i=7 is negative (−4). The first three positive contributions alone pay this deficit for every K. The upper score sums 2v over genuine frames 0≤v≤i. If g is allowed before q, that frame adds +4 lower and −2 upper, still covered by the real frames. Thus both actual exterior relations have a specified fixed pair. One width-four degree-nine control, in order (a1,q,x,y,z0,z1,z2,z3,R,b,e,g,t), has masks (0,1,3,3,3,19,51,115,255,0,519,515,4095). The old root probability is only 2430/7460<1/3, but the correct original pair gives Pr(g<e)=4570/7460. Removing q<g or adding g<e gives respectively original counts 7730/4840/2700 and 4570/4570/1600 (total, g<e, b<q).

## Two distinct lessons

One method preserves the fixed pair and changes the conditioning; the other changes the fixed pair once for the whole poset and preserves the original insertion multiplicities. Neither selects a pair after observing a linear extension. Each still requires certifying its actual exterior hypotheses before claiming any native source coverage.
