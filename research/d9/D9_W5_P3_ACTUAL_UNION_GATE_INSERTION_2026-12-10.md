# Width-five P3-type fixed score: a true union gate, without a tail-order assumption

This is a scoped paper lemma about an actual width-five, maximum-incomparability-degree-at-most-nine poset. No canonical native interval or coverage denominator is asserted until the P3 source crosswalk is audited. It excludes the two named majority directions simultaneously; it does not claim the pair C,W itself is always balanced.

Take a true antichain of marks B,C,E,W,F, the three distinct actual lower points x,y,z with x,y<z, and complete strict predecessor sets D(B)=D(C)={x}, D(W)=D(F)={x,y,z}. Require x<E and the actual union-successor gate U(W)⊆U(E)∪U(F), with U strict. Let N be the number of full linear extensions, and let the original score be S=30N(C<W)+3N(z<B)−11N. Claim S≥N/4.

Delete C,W only, fixing a true retained complete word and preserving all real predecessor/successor constraints. The two removed labels have legal insertion-gap intervals, with C opening no later than W because x<z. If C's cutoff is no later than W's, the two intervals have coordered endpoints. Exchange C,W in each W<C completion; the reverse lies in a legal C<W completion, including distinct true orders at a common gap. Thus S≥4N on this fiber. W with no successor fits this branch.

Otherwise write n≥1 for the W interval, r for C's dedicated early gaps, s for C's dedicated late gaps, and ζ=[z<B] on the retained word. The exact completion counts are N=n(r+n+s+1) and N(C<W)=nr+n(n+1)/2; the +1 and /2 retain both named orders on a common slot. Hence
```
S/n=(19+3ζ)r+(4+3ζ)(n+1)−(11−3ζ)s.
```
Let v be the actual first successor of W. The union gate ensures at least one of E,F precedes v; that mark and z are distinct and both strictly between x and v, so r+n≥3, and r≥1. C is incomparable to the other four marks and y,z; all late C slots are introduced by distinct actual C-incomparable vertices, so at most three other identities can appear late. At most one of E,F is late and F or E is excluded by the true gate. If ζ=0, then x<B<z excludes B from late, gives r≥2, and s≤4. Hence (4S−N)/n=75r+15(n+1)−45s≥0. If ζ=1 then s≤5 and (3S−N)/n=65r+20(n+1)−25s≥0 by r+n≥3. Every fiber therefore has S≥N/4, so summing yields the claimed original score and does not change the selected pairs.

A concrete physical fixture uses name order x,y,z,B,C,E,W,F,p,g,h,j,u,t and transitive predecessor masks
```
[0,0,3,1,1,3,7,7,159,159,671,47,2159,479].
```
It has width exactly five and max incomparable degree nine; W has the incomparable successors u,t, with E<u but E∥t, F<t but F∥u. Neither single gate covers both successors. Independent counts are (N,N(C<W),N(z<B))=(139849,108667,85761), score 1978954. Counts of u<t and t<u are respectively 70907 and 68942; both gates are genuinely needed in this fixture. One actual retained word x,y,z,B,E,F,j,u,p,g,h,t has crossed cutoffs r=2,n=5,s=1 and ζ=1, score390 on its 45 completions. The theorem is not a takeaway about tail shape; its hinge is that at least one true mark is early in every retained word, even though its identity can change, with the other true comparison left fixed.
