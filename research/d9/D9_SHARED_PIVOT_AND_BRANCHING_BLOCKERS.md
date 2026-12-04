# D9: a shared-pivot pair without equal arm deadlines, and branching exterior blockers

These independently audited sufficient conditions use the original ambient extension law. Part I proves a fixed pair throughout a true one-sided return, and identifies a failure of a different pair only conditionally. Part II allows actual neutral-to-blocker precedence, without assuming the external shape from a private certificate. Neither part assigns new source-key coverage.

## I. A true one-sided private return


### Geometric scope and the selected X,Y pair

Keep singleton-minority a, genuine opposite stem b<q, and the three true private minima X,Y,Z with complete lower set {b,q}. There are precisely three true nonminimal private payloads d,D,W. The two true minimal payloads d,D have exact root support {X,Y} and {X,Z}, respectively, and are incomparable. W lies above d but not D; it may or may not also lie above Z. There are three distinct genuine minimal common specials e_X,e_Y,e_Z above a and precisely their own named root and no nonminimal private payload. Every other genuine common point waits for at least two distinct actual payloads. This last condition forces **every ordinary common point above d**: any two from d,D,W include d or W, and W is truly above d. It does not force such a point above D. No bound on original degree is needed for the analytic implication, though the real controls below are within D9.

Select the true original comparison **X,Y**, whichever arm eventually opens first. In the uniform original order polytope condition on all the real labels except X,Y,d,D,e_X,e_Y; in particular W, Z, a, q and all ordinary common points are held at their actual coordinates. Let p be the true earliest retained successor coordinate of d (i.e. the actual minimum of W and the applicable ordinary common coordinates). For X and Y the common d-pivot now has the interval [max(x,y),p], because d's only lower roots are X,Y and the stem. Neither D nor the specials are related to d except through the retained points; d,D really are minimal distinct payloads. The other shared upper obligations of X,Y are never earlier than p. Let v be the true upper deadline of D, with endpoint 1 if it has no genuine successor. Then v≥p: W is incomparable with D and all its possible ordinary common successors are above d. The fixed Z makes D's true interval [max(x,Z),v]. Likewise the two real special intervals are [max(a,x),u_X] and [max(a,y),u_Y], with u_X,u_Y≥p by the ordinary common guard. Each interval here is taken inside the actual unit cube, not created by adding a dummy element.

Fubini on the original order polytope therefore gives the true conditional joint density for (x,y), on [q,p]^2, proportional to
    (p−max(x,y)) f(x) g(y),
where
    f(x)=(u_X−max(a,x))(v−max(Z,x)),   g(y)=u_Y−max(a,y).
The conditional exterior is fixed only where genuine volume is positive. Thus the relevant factors are nonnegative on their support, and each is nonincreasing. The factor p−max(x,y) is the true d insertion volume, not a newly postulated symmetric law.

### Exact shared-pivot inequality

For a joint law proportional to L(max(x,y)) f(x)g(y) with L(s)=p−s and positive nonincreasing factors f,g, the conditional chance of x<y for fixed x is
    Q_g(x)=Tail_g(x)/(L(x)∫_q^x g + Tail_g(x)),
    Tail_g(x)=∫_x^p (p−y)g(y)dy.
This is nonincreasing in x. Indeed Tail_g(x)/L(x)=(p−x)∫_0^1 (1−t)g(x+(p−x)t)dt decreases in x, while ∫_q^x g increases. Similarly the chance of x<y for fixed y is nondecreasing in y. This permits bona fide monotone likelihood-ratio reweighting **of one coordinate at a time** even though the shared pivot couples them: the modified marginal differs by exactly that coordinate's factor ratio while its conditional law of the other coordinate stays the same.

Each actual hinge factor B(x)=u−max(A,x) with u≥p has B(x)/(p−x) nondecreasing. If A≤p, write the ratio as (u−p)/(p−x)+(p−max(A,x))/(p−x), each term nondecreasing; if A≥p the numerator is constant. Therefore the earliest allowed f is bounded by the comparison envelope (p−x)^2 and its latest envelope is constant. The earliest allowed g is bounded by p−y and its latest envelope is constant. Applying the preceding monotone conditional comparisons sequentially gives an upper bound from f=(p−x)^2,g=1 and a lower bound from f=1,g=p−y. For the reference envelope E_m with density L(max)(p−x)^m, after the common affine rescaling (u,v)=(1−x,1−y) on the unit interval, the two integrals are
    x<y: 1/[2(m+3)],    y<x: 1/[(m+2)(m+3)],
hence Pr(x<y)=(m+2)/(m+4). With m=2 for the upper bound and the mirrored m=1 for the lower, we conclude
    2/5 ≤ Pr(X<Y | real exterior) ≤ 2/3.
No uniform conditional reweighting of exterior samples occurs. Averaging the exact original law proves the same bound for the **entire parent**, without using a<q or a guessed harmonization of d and D.

### What can still be proved for the original Y,Z pair

If W misses Z and the two true arm deadlines coincide at the actual p (for example every ordinary nonspecial common is above both d and D), there is also a direct proof for Y,Z despite its asymmetric extra payload. Now retain X,a,q and the actual ordinary/e_X coordinates and integrate the two branches. W's own true upper deadline r≥p may differ, and the true u_Y,u_Z may be unequal. The two roots are conditionally independent on [q,p]. Let h(y)=p−max(X,y). Integrating d and W in their true ordered branch, the Y-side law is proportional to
    h(y) [(r−p)+h(y)/2] [u_Y−max(a,y)],
while the Z-side law is proportional to h(z)[u_Z−max(a,z)]. All upper constraints here are actual; no branch requiring the other root is omitted, since W is assumed to miss Z.

The latest envelope for either candidate is the common h-law. The earliest envelope for Y is h(y)^2(p−y), by the nondecreasing ratios [(r−p)+h/2]/h and [u_Y−max(a,y)]/(p−y). The earliest envelope for Z is h(z)(p−z); W426's hinge lemma compares it against the h-law with balance bound. For the other direction normalize q=0,p=1 and set b=1−X∈(0,1]. With reflected coordinate v=1−y the h-law weight is min(b,v), and the earliest Y weight is min(b,v)^2 v. Their normalizers are b(2−b)/2 and b²(2−b²)/4. The unnormalized mass of Y earlier than Z is
    ∫_0^1 min(b,v)^2 v · (∫_0^v min(b,w)dw)dv = b³(4−3b)/12.
It falls short of (2/3) times the product of the normalizers by b⁴(1−b)^2/12≥0. Thus Y,Z is balanced on every true shared-deadline exterior in this slice, allowing W's actual extra asymmetry and distinct real special ceilings. This is a conditional result; it also gives whole-parent balance when that shared-deadline premise holds across the true exterior.

### True unequal-deadline obstruction is conditional, not a whole-Y,Z counterclaim

Use labels (a,b,q,X,Y,Z,d,D,W,e_X,e_Y,e_Z,C) with true transitive masks
    (0,0,2,6,6,6,30,46,94,15,23,39,1375).
W is above d only and misses Z; C requires d,W and e_Y but genuinely misses D,Z,e_X,e_Z. Thus D and e_Z may keep the actual cube limit 1 while Y's arm ends at C. Width is exactly 5 by antichain (d,D,e_X,e_Y,e_Z) and chain partition (b,q,X,e_X),(Y,d,W,C),(Z,D),(a,e_Y),(e_Z); the true degree vector is (8,1,1,5,6,8,6,8,6,8,7,8,4).

In the Y,Z conditioning used above, retain b=.05, q=.10, X=.11, a=.12, C=.20, e_X=.40 (all ambient relations hold and there is positive conditional volume). Y must occur before .20; Z has genuine density proportional to (1−max(.11,z))(1−max(.12,z)) on [.10,1]. Its probability of exceeding .20 is at least (0.8/0.9)^3=512/729>2/3: on that upper interval the density is exactly (1−z)^2, and on the entire interval it is at most (1−z)^2. This persists on an open set of true exterior coordinates. Thus the uneven-deadline fixed Y,Z bound **cannot** be extended pointwise merely by transplanting the common horizon argument. Exact original counts in this control are N49232, Y<Z29360, X<Y25388, a<q16256; the complete original Y,Z comparison still balances here, so no whole-parent failure of that fixed pair is claimed. The unconditional X,Y analytic theorem above handles this parent and all other truly one-return parents within its stated scope.


## II. Actual branching blockers and neutral-to-blocker edges

Neither a repeat W426 audit nor an assumption that the private source arrays determine actual common exterior edges.

True private ideal S starts with two-point ordinal stem a1<q=a2 and n actual private tail points, 1≤n≤7. The singleton opposite b is genuinely incomparable with all S and below every exterior point. Fix a real tail minimum x; its other private successors arbitrary. The whole exterior is the ordinal sum of the following genuine head and a common upper remainder T, all of T genuinely above all of S as well as the head and b. The head has h≥1 blockers B and ℓ≥1 neutrals G. Every head label is truly above q. Each blocker is above x and incomparable with all other private tail points. Each neutral is incomparable with the entire private tail. Blockers and neutrals may each have **arbitrary actual internal poset**, e.g. a genuine fork of blockers. Actual cross relations **neutral below blocker** allowed arbitrarily; blocker below neutral is impossible under these incidence guards, by x below blocker and x incomparable with neutral. No equality of first exterior caps is asserted; no degree bound n+h≤9 is needed after these cross edges.

**Conclusion.** b,q are strictly between 1/3 and 2/3 in the entire original extension law, except the old h=ℓ=1,n=7 **no-cross** geometry (which had a genuine fixed-root obstruction). If h=ℓ=1,n=7 and the actual cross neutral<blocker is present, strict balance is restored. A branching module and arbitrary true cross with a single or multiple actual neutrals are all covered. The hypothesis q below the head is used here; no extension to several earlier neutrals is inferred.

### Raw score depends on the actual neutral prefix, not its name

Fix a full actual tail order with x at true rank r. Also fix literal internal extension words of B and G. A true merged head word preserves both orders. Let a be the **number of actual leading neutral symbols before the first blocker**. Fix this head word. Since every blocker needs x and no other tail label, all legal head/private merged words are exactly the nondecreasing gap tuples
`0≤z1≤…≤z_{h+ℓ}≤n` with (z_{a+1}≥r), where (z_j) is the number of actual private-tail points before the jth head symbol. The first blocker after x implements all cross S↔head relations, because subsequent head blockers then follow x as well. The neutral and blocker head order already retains all their genuine cross relations. Constant actual T multiplicity may be restored afterward.

The actual first exterior follows z1 private tail labels, so b has z1+3 real slots, two hit b<q. Thus exact raw (3[b<q]-1) from this b-deleted word is (3-z_1). Let (Phi_r(a)) be the genuine signed sum under the head word. It depends on a only. Increasing a by one adds only tuples with (z_{a+1}<r≤z_{a+2}) (h≥1 ensures indices exist whenever a<ℓ). For every fixed actual suffix after (z_{a+1}), the extra prefix runs over **all** weak (a+1)-tuples in [0,r−1]. Its actual mean first coordinate is ((r-1)/(a+2)): successive nonnegative differences plus final slack form all compositions of r−1 into a+2 parts. Since r≤n≤7, the mean is ≤3. Thus the added actual raw mass is nonnegative and (Phi_r(a)) is nondecreasing. This is a count identity for the original root mass, not a uniform ambient approximation.

For a full genuine private word with x deleted, actual allowable x ranks are the initial segment 1…L determined by its earliest genuine private successor (or all n). Consequently (Psi(a)=\sum_{r=1}^L\Phi_r(a)) is also nondecreasing, keeping all real private-word extensions. r or L is not averaged externally.

### Real cross caps move the head toward more initial neutrals

In the fixed literal B and G words, encode a head merge by (0≤v_1≤⋯≤v_ℓ≤h), with v_i the number of blockers before the ith neutral. All actual cross constraints are exactly upper caps (v_i≤c_i), where c_i is the position immediately before its first true blocker successor, or h if none. These are derived from actual relations, not an assumed container: all neutral→blocker edges are satisfied precisely by these caps, and no opposite edges exist. The head has a=#zero coordinates. All-neutral-first satisfies caps, so each set compared has positive size.

Compare **only as an auxiliary inequality** to the uncapped weak-tuple counts. Conditional on a zeros in that reference, the m=ℓ−a positive entries form a uniform multiset of size m from labels 1,…,h. To couple to a+1 zeros, delete a uniformly chosen positive occurrence, put back an extra zero, and sort. The resulting multiset of positive entries is uniform at size m−1: for any target multiplicity vector d of total m−1, its preimages d+e_j give deletion weights (d_j+1)/m; their sum (m−1+h)/m is constant. At the same time every resulting sorted coordinate weakly decreases from its coupled source. Hence probability (alpha(a)) of passing all actual cross caps is nondecreasing in a under the reference. The scalar phase counts give
```
sum_valid Psi(a) / count_valid >= sum_reference Psi(a) / count_reference
```
because (alpha,Psi) both increase, and their covariance under the reference a-count law is nonnegative by the two-independent-draw product of differences. Only the inequality uses reference weights; the left mass counts actual allowed head words and their actual signed extension contributions. No new equiprobability is imposed on original interleavings or b placements.

### Positivity of the reference; final edge case

For fixed h, the uncapped **one-neutral** rank-prefix proof of W426 remains strictly positive without assuming a bound on n+h. Indeed let N=n+h. Its endpoint factors are proportional to (3-N/(h+2)>0) when n≤7, and to
`4h²+16h+18−(2h+3)N = 2h²+(13−2n)h+18−3n`.
For h≥2,n≤7 this is ≥2h²−h−3>0; for h=1,n≤6 also positive (≥3). The two endpoint derivation in W426 used only literal internal blocker order, not that the ambient blocker module itself was a chain. Thus applies to each fixed actual blocker word.

In an uncapped fixed blocker frame (private x placed and the genuine blocker word inserted), adding more neutral labels cannot worsen the **normalized** root sum of that frame. Indeed, weak placements of an ordered neutral word are uniform multisets of size ℓ in its N+1 literal gaps for this auxiliary comparison. Deleting a uniformly chosen occurrence gives the same uniform multiset law at size ℓ−1 by the preceding multiplicity argument. The earliest neutral can only stay or move later when deleted, so (3-k), (k=min(i,	ext{first neutral gap})) at real first-blocker gap i, cannot increase. Neutral placement count (inom{N+ℓ}{ℓ}) is the same for each fixed blocker frame and x rank; hence signed sums scale by this count while comparing, and strict positivity of the one-neutral reference extends to all ℓ. This avoids the former physical assumption n+h≤9 even in the reference.

When h=1,n=7 and ℓ≥2, N=8 independently; the actual uncapped frame formula (f_{N,ℓ}(i)=\binom{N+ℓ}{ℓ}(3-N/(ℓ+1))+\binom{N+ℓ-i}{ℓ+1}) has positive first term, so reference positive. In the remaining h=ℓ=1,n=7 case a genuine cross forces neutral first, rather than requiring comparison to the old negative no-edge reference. With this actual order, at fixed first blocker after i tail labels the neutral has i+1 genuine before-blocker gaps, giving raw ((i+1)(3-i/2)). For i=1,…,7 values 5,6,6,5,3,0,−4 have only one sign crossing. The same tail-sum sign argument as W425 yields rank-prefix minimum at endpoints: (F(1)=21), (sum_rF(r)=42). Hence >0 for all actual x ranks after true private-word grouping. This special edge cures the old true −170 comparison.

Upper endpoint: q below all head means every actual b-deleted word has exactly two root hits in z1+3 slots, so (2-3[b<q]) sums to (2z_1≥0); some actual all-private-first frames with n≥1 give strict >0. All actual T words only multiply. This proves a strict balanced pair under the stated ambient guard without any source promotion.

### Direct exact physical controls

1. **Actual branching blocker and one real cross.** Labels (a1,a2,x,y,z0,z1,z2,R,b,e0,e1,e2,g,t), true strict closure masks `(0,1,3,3,3,19,51,127,0,263,775,4871,259,8191)`. Blockers are a genuine fork e0<e1,e2 with e1||e2; g truly below e2 and misses e0,e1. True head all above q, all blockers wait x alone among private tail, t greatest. Width4 by {b,x,y,z0} and chains (a1,a2,x,e0,e1),(y,R),(Z chain),(b,g,e2,t). Actual Δ9. Independent original ideal-DP (N=35844,root=13976), root raw **+6084**. The same whole parent without true g<e2 (4871→775) has N52872/root20000/raw+7128; absolute masses differ; in this fixture the original ratio rises .3783→.3899 under the true cross. The general covariance proof controls average raw count per head word, not monotonicity of the original probability after changing the ambient poset. No fictitious identity of counts.
2. **Cross genuinely exceeds the old n+h≤9 bound.** Labels (a1,a2,x,y,z0,z1,z2,z3,R,b,e0,e1,e2,g1,g2,t), true masks `(0,1,3,3,3,27,59,123,255,0,519,26119,26119,515,515,32767)`. n7,h3,ℓ2; g1||g2 and both really below both fork arms e1,e2 but incomparable with e0. The true head N=n+h=10 (that number is a parameter, not extension count); actual Δ9, whole width5 via antichain {y,z0,e0,g1,g2}, chains (a1,a2,x,e0,e1),(y,z1,z2,z3,R),(z0),(b,g1,e2,t),(g2). Original exact total extensions 210224, root87984, raw **+53728**. The formal uncapped reference need not have Δ9; no loss of actual cap/order multiplicity.
3. **Old n7,h1,ℓ1 negative cured by true cross alone.** Actual width4 Δ9 W426 model masks `(0,1,3,3,3,19,51,115,255,0,519,515,4095)` gave N7460/root2430/−170. Add only actual g<e (blocker mask519→2567 with true closure); g still misses every private tail and q<g remains true. Exact N4570/root1600/raw **+230**; physical chain (b,g,e) replaces the two head orders by genuine neutral-first. This affects the actual ext count, not an invented conditioning. All calculations are original exact whole-ambient ideal counts, no raw bank or ledger promotion.
