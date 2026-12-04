# D9 analytic replacements: true return arms and a joint root rotation

These are proofs about the original uniform linear extension distribution. The numerical examples below are independent replays of fully specified physical posets, not steps in the proofs or newly credited source rows. D9 means maximum incomparability degree at most nine.

## One-sided and balanced two-sided returns

Use the original stem b<q, the singleton a, and three incomparable private roots X,Y,Z with complete predecessor set {b,q}. The special common elements e_X,e_Y,e_Z are above a and exactly the indicated root, with no nonminimal private predecessor. Let the two minimal private payloads d,D have root supports {X,Y} and {X,Z}. An ordinary common element is a common element other than those three specials.

**One-sided return theorem.** If every additional private payload is above d, and every ordinary common element is above at least two distinct nonminimal private payloads, then 2/5 ≤ Pr(X<Y) ≤ 2/3. The additional private payloads need not be mutually incomparable or share deadlines. Retain all actual coordinates except X,Y,d,D,e_X,e_Y in the order polytope. Since D is the only nonminimal private label not on or above d, every ordinary common and every retained successor of D is above d. Write p for the actual d deadline, v for the D deadline, and u_X,u_Y for the special deadlines (with cube endpoint 1 if no held successor). Then v,u_X,u_Y≥p. On [q,p]² the original joint density is proportional to
```
(p−max(x,y))(u_X−max(a,x))(v−max(Z,x))(u_Y−max(a,y)).
```
No extra payload is deleted or replaced. Normalize [q,p] to [0,1]. Every non-pivot hinge is decreasing and its ratio to (1−s) is increasing. Thus X's two hinges interpolate in likelihood-ratio order between (1−x)² and 1, and Y's between (1−y) and 1. This interpolation is valid with the symmetric pivot still present: for any other decreasing weight g, the odds of Y>x given X=x are proportional to (1−x) times the integral of (1−t)g(x+(1−x)t) over [0,1], divided by the integral of g over [0,x]. These odds decrease. For one earlier weight (1−s)^m against the constant later weight, the pivot order integrals are 1/[2(m+3)] and 1/[(m+2)(m+3)], giving (m+2)/(m+4). Apply this with m=2 and m=1 in opposite directions and average the original conditioned measures.

**Two-sided return theorem.** Let there be one return W on the d arm (missing Z,D) and one V on the D arm (missing Y,d). Any additional private payload and any ordinary common element is above both arm pivots. Retain all labels outside the two arms (Y,d,W,e_Y) and (Z,D,V,e_Z). Both pivots have the same actual deadline p. Their returns and specials can have different deadlines r_i,u_i≥p. The two original conditionally independent root densities are
```
h(s)((r_i−p)+h(s)/2)(u_i−max(a,s)),     h(s)=p−max(X,s),  q≤s≤p.
```
The factor beside h decreases, and its ratio to h(s)(p−s) increases. Thus each root is squeezed between the early law h(s)²(p−s) and the late law h(s). In reversed normalized coordinates v, write H(v)=min(B,v), B=1−X_normalized. Their masses are B²(2−B²)/4 and B(2−B)/2. For the extreme comparison the order integral is B³(4−3B)/12, hence the reserve against 2/3 is B⁴(1−B)²/12. This proves a fixed balanced Y,Z pair. Independence is conditional on retained actual coordinates, not an assumption about original root orders.

**Unequal principal cutoff is a real boundary of these fibre proofs.** In an actual width-five degree-nine parent with one return each, an ordinary common can wait for D,V,e_X while missing d,W. There is an open set of true conditional X,Y fibres with the X<Y probability arbitrarily close to 5/7: the rescaled density tends to (1−max(x,y))(1−x)^3. In the same parent a different true conditioning of the two arms also gives Pr(Z<Y)>2/3 on an open set (take b,q,X,a,e_X,C = .05,.10,.11,.12,.145,.17). Then Z≤.17, while the probability Y>.17 is at least (.83/.90)^4. Both original whole-parent comparisons are nevertheless balanced. This disproves fibrewise transfers, not the conjecture.

Original examples, in label order (a,b,q,X,Y,Z,d,D,W,V,e_X,e_Y,e_Z,ordinary labels...), are given by transitive predecessor bitmasks:
- Two returns on d: (0,0,2,6,6,6,30,46,94,350,15,23,39,2911); N=111548, X<Y=57274.
- Shared pivot deadline, unequal true return deadlines: (0,0,2,6,6,6,30,46,94,174,15,23,39,3583,4863); N=321924, Y<Z=159610.
- Unequal pivot deadline: (0,0,2,6,6,6,30,46,94,174,15,23,39,1711); N=193584, X<Y=114425, Y<Z=90622.

## Twisted supports: rotate actual labels, not conditional probabilities

Consider three roots x,y,z with identical complete stem, and four incomparable private payloads p,r,u,v with respective exact supports y,z,xz,xy. Assume U(p)=U(u), U(r)=U(v) for full actual successor sets. Every nonbare common label is above all three roots. A bare common label has no private payload predecessor. If every bare label is above x exactly when it is above y, then 1/2≤Pr(p<u)≤2/3. No symmetry between the two nonbare successors is needed.

From u<p exchange x with y and p with u. Because z preceded u, the new u is after z. The identical successor sets, the paired bare profiles and v's joint x,y support make this an injection into p<u. For p<u, use those same swaps when z<p. Otherwise z lies strictly between p and u; swap x with y, and replace the old (p,z,u) slots by (z,u,p). The earlier z retains all predecessors, u is after z and the new x, and p is after the new y. Any successor of either payload originally followed both and still does. All genuine bare and nonbare relations are preserved. Each reverse case has one possible inverse, so the map into u<p has multiplicity at most two, even when the two cases have overlapping images. Interchange y,z for the corresponding r,v result.

The actual width-five degree-nine control uses (a1,a2,x,y,z,p,r,u,v,b,e0,e1,f,g) with masks (0,1,3,3,3,11,19,23,15,0,543,1567,3775,863). Here e1<f and e1 is incomparable to g: the two roofs are not twins. Original counts are N=95888, p<u=52511, r<v=53183. The two inverse cases overlap in 9134 images, and no image has more than two preimages.

## Signed shuffle boundary

The [optional pin rule](D9_OPTIONAL_CORNER_OVERLAP_FOREST.md) dualizes to a lower bound when both the endpoint and pins favor the negative sign. It cannot be used unchanged when the endpoint is negative but the pins favor the positive sign: a width-five degree-eight actual packet with two A and three B labels has an optional positive pin after slot 2 and a mandatory true tie after slot 4. The unrestricted pinned packet has first-A proportion 4/7, while restoring the actual tie gives 3/5. A true fixed tie still permits applying the rule to its prefix while keeping the genuine suffix and its actual weights. This limitation concerns the cap-deletion argument, not the original whole-poset balance.

There is no native seven-tail ledger addition here. Actual exterior relations required by the proofs are not implied by the private source masks alone.
