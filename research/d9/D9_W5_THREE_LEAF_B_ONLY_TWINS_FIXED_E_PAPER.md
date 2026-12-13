# A fixed signed comparison for two genuine b-children at width five

## 1. Statement and fixed reference

Let P have width five and maximum incomparability degree at most nine. Its only minima are a,b; all other elements are above a. The seven marked elements a,b,u,v,w,x,y form a true ideal with complete strict predecessor sets D(u)=D(v)=D(w)={a}, D(x)=D(y)={a,b}. Suppose the fixed original reference induces a,b,u,v,w followed by x,y in either original order. This reference cannot be the strong-majority reference of a poset with no balanced pair. All counts and probabilities refer to the full original set of uniform linear extensions. A balanced pair has both order probabilities in [1/3,2/3].

The true five-antichain {u,v,w,x,y} implies every exterior element succeeds at least one of these five. Exterior elements not above any of v,w,x,y form a lower ideal in the exterior order, and they are incomparable with all four marks. Two of their minimal elements would make a six-antichain with these four marks. Hence if nonempty this ideal has one true minimal element; its complete predecessor set is either {a,u}, denoted F, or {a,b,u}, denoted E. Conversely, a label with either exact predecessor set is such a minimal element, so these two types cannot coexist. If an actual exterior order starts outside the support of the quartet v,w,x,y, it starts with this actual F or E.

If E exists it follows u. If the reference puts E before v, the [six-mark before-v theorem](D9_W4_THREE_LEAF_TRUE_U_CHILD_ARBITRARY_TAIL_PAPER_2026-12-13.md) gives P(v<E)+P(w<v)>2/3. If it puts E between v and w, the [six-mark middle theorem](D9_W4_THREE_LEAF_MIDDLE_DOUBLE_SUPPORT_FIXED_GUARD_PAPER_2026-12-13.md) gives P(E<v)+2P(w<E)+P(v<u)>4/3. Both full-law statements use the actual D(E), with no ambient width-four hypothesis. The remaining reference puts w<E, so E<w is one fixed inverse. E is not assumed to precede all exterior labels.

Write δ(i<j)=3N(i<j)−Z, where N counts extensions with the specified order and Z is the total. Use the base signed comparison

S₀=1.38δ(v<u)+δ(w<v)+0.50δ(x<w)+0.50δ(y<w)+0.89δ(u<b)+0.38δ(w<u).

If there is no E use S₀; otherwise use S=S₀+0.10δ(E<w)+0.05δ(w<v) on the remaining reference. All events in the chosen expression are genuine inverses of the original reference. We prove strict positivity, unless x,y are already a fixed balanced pair.

**The fixed x,y exit and genuine rank caps.** If both strict successor-set differences of x,y have cardinality at most one, their equal strict predecessor sets give a fixed balanced pair. In an extension with x<y, swap the labels if no x-successor intervenes. Otherwise a unique intervening d belongs to the x-only successor set, and x A d B y maps to y A x B d. Moving x right crosses no actual x-successor in A. Moving y earlier crosses no predecessor. A successor of d in B would be a second x-only successor, so moving d right is also legal. The two branches have at most one preimage each, since the sole blocker is fixed in the original poset. Reverse the roles for the other direction. On the complementary branch, each child has four genuine marked incomparables, so each exterior tail has shape at most five. If both tails have shape at least four in any actual held exterior order, the same first four exterior labels already consume four of the five exterior incomparable places of each child; the successor-set differences would have size at most one. Therefore the short tail has shape at most three throughout the remaining argument. Both v,w have five marked incomparables and at most four exterior places.

## 2. The true exterior law and first unsupported label

For each actual full exterior order, let ξ be its first exterior coordinate (or the endpoint 1 if there are no exterior labels), and B,U,V,W,X,Y the true first exterior successor cutoffs for b,u,v,w,x,y, with true endpoint 1 if absent. Uniform integration on the order polytope gives equal mass to all original extensions. On a homogeneous integral one may replace simplex gaps by independent common-rate Gamma gaps, then suppress a single common positive radial factor. An unselected gap has shape one; products of sums of overlapping gaps retain their common increments.


Fix an actual exterior extension, integrate its ordered coordinates. ξ is first outside coordinate, A=ξ−a, M=A+p=V−a, N=A+e=W−a; pure child cutoffs are X=ξ+z,Y=ξ+h, where names x,y can be interchanged for calculation because their coefficients are equal. p,e,z,h here denote lengths; in shape polynomials they denote the corresponding gamma shapes. All gaps from origin have the same gamma rate after radial homogenization of the true integral. Put f(r)=r/2 for r≤1 and 1−1/(2r) otherwise. Then f(M/N) is the genuine conditional v,w comparison. q_z=min(e,z), q_h=min(e,h). For b≤ξ let R=ξ−max(a,b) and define
P0(R)=A{L(z+R)(h+R)+0.75M[(h+R)(2e q_z−q_z²+2eR+R²)+(z+R)(2e q_h−q_h²+2eR+R²)]},
L=2.07AN+3 f(M/N) MN+.57AM−3.76MN.
For E first replace 3 f→3.15 f, −3.76→−3.91 and add .30 e M to L (the true E<w overlap). Then full b≤ξ integration is
a[P0(A)−.89AMN(z+A)(h+A)] + ∫₀ᴬ[P0(R)+.89(2A−3R)MN(z+R)(h+R)] dR.
Integrate A from 0 to ξ, with a=ξ−A. This is the whole true E-first contribution; no late E insertion is needed.

If F first with D(F)={a,u}, let c be the first true post-ξ exterior increment. As X,Y,V,W,B>ξ, c≤all those tail lengths and the whole b interval (ξ,ξ+c) is real. On it add
A[(L+1.78MN)I+.75M(J(h,z)+J(z,h))],
I=zhc−(z+h)c²/2+c³/3,
J(other,k)=other·e²c−(2other·e+e²)c²/2+(other+2e)c³/3−c⁴/4−(e−k)_+²(other·c−c²/2).
The early b contribution plus the first actual late b interval gives the F-first polynomial. The positivity proof for that polynomial and the E-first one is in §3.

**Other true b-late slots at F-first.** For every remaining real b slot, keep true child factors (X−b)(Y−b), u-length A and K=(W−b)_+. The new u<b term is certain. Before multiplying 3/100, when M≤N a workable lower kernel is 69AN+50M²+19AM−66MN+γKM, and when M≥N it is 69AN−16N²+γKM. Take γ=25 for W≥X. If W<X and b<W, exact short child area is K²/(2N(X−b)); true gamma monotone tilt gives a lower γ=25/3 since K⊆X−b and moment shape ratio (r+1)/(j+1)≥2/6 under the M/Y-tail factors. For b≥W, K=0 and W tail shape≤2. With true A tilt E A≥2, E A²≥6 and m,n shapes of V,W tails, k shape of K, common lower expressions are 50m²+(52−66n+γk)m+6n+2γk+318 and −16n(n+1)+74n+318+γk(n+3). When relevant k≥n−3, n≤7 for W≥X and n≤5 for W<X. Quadratic endpoint bounds give positive throughout (first expression at least 79.5 when γ=25, n≥4). The selected first b slot is never charged here.

## 3. The common normalized bound for both first-label laws

Use shape p,e in [1,4], 1≤z≤3, z≤h≤5 and let Q denote 100/3 times the raw exact gamma moment of the relevant integrated polynomial. At first unsupported exterior label E, true D(E)={a,b,u} forces U=B=ξ. At F, true D(F)={a,u}, U=ξ, B>ξ; use just the first real b-late gap c of shape 1. The formal Q is continuous across all true order ties: equal p,e gives same f(M/N), and equal q-min cut endpoints agree with zero common increment in the gamma formula.

In each of the 12 ordered chambers of p,e,z,h with z≤h, Q has degree at most two in each of z,h separately, with nonpositive squared coefficient. Its formal constant term Q|z=0 and Q|h=0 is strictly positive throughout each chamber. Therefore for fixed other coordinate its divided polynomial is decreasing:
On a given chamber keep its formal concave one-variable polynomial f. For 0<s<t in the actual chamber interval, the formal chord from 0 to t gives f(s)/s ≥ f(t)/t +(1/s−1/t)f(0). The last term is strictly positive. This proof does not require a derivative and never uses a physical zero slot.
It is crucial that Q|t=0 below is evaluated only as a FORMAL coefficient of the current chamber's polynomial, not as genuine gamma data or a donated exterior order. First increase h to 5, then z to 3, both preserving z≤h; continuation through true ties follows by continuity. Thus the one overall inequality
Q(p,e,z,h)/(zh) ≥ Q(p,e,3,5)/15
holds on both actual laws. No chamber interior needs any sign verification of the full primitive.

### 3.1 Formal coefficient bounds

Form Q from the preceding note's exact integrated polynomial. In any fixed formal order replace each nested shape-length by the cumulative sum of independent gamma increments in that order; include the size-one gap c as first increment in the F law. Replace ξ^j by j!, and each independent increment moment of exponent k by its rising factorial. Multiply by 100/3. This fixes all substitutions, including analytic extensions and tie handling. For example the resulting E-law order p≤e≤z≤h is affine in both tail variables; the coefficients of zh,z,h,1 are respectively
(-722ep−762e+315p²−449p+966)/2,
75e²p+200e²−1269ep−764e+735p²−593p+2225,
(150e²p+400e²−1816ep−766e+1155p²−737p+3484)/2,
700e²p+1700e²−2232ep+2640e+2730p²+1158p+13320.
This sanity check uses the normalization of Q, not Q/2.

Every nonzero second derivative is −50 times one of the explicit positive linear forms below; the entries list (z-derivative form, h-derivative form). In E-law:
pezh, epzh, ezph, ezhp: (0,0).
pzeh: (3hp+8h+14p+34,0);
pzhe: (3hp+8h+14p+34,3pz+8p+8z+18);
zpeh and zeph: (3hp+14h+14p+62,0);
zphe: (3hp+14h+14p+62,3pz+5p+11z+18);
zehp: (3hp+17h+11p+62,0);
zhpe and zhep: (3hp+17h+11p+62,3pz+5p+17z+28).
In the F law the three distinct z forms in the same order (8h group, 14h group, 17h group) are respectively 4hp+11h+17p+40, 4hp+19h+17p+74, 4hp+23h+13p+74. Replace the three h forms by 4pz+9p+11z+18, 4pz+5p+15z+18, 4pz+5p+23z+28; the zeros stay zero.

Each axis polynomial is therefore concave in its remaining child variable too. It suffices to bound the three formal endpoint coefficients Q(0,0), Q(3,0), Q(0,5) in the last coordinates; we need not enumerate p/e ranks. Take u=min(p,e)−1, v=|p−e|, so u,v≥0 and u+v≤3. Below are common monomial coefficient LOWER ENVELOPES simultaneously for both laws and all eligible formal orders. Each polynomial on the right is coefficientwise at most the corresponding substituted axis polynomial; the moment rule above reproduces every coefficient using cumulative gamma increments. For the only delicate formal extension (0,5), display the elementary split by the original order of h and e (not by the substituted outside value h=5).

p≤e:
  (0,0): Q≥17138−1048uv.
  (3,0): Q≥12332−1858uv.
  (0,5) in original order h≤e: Q≥11098−2188uv.
  (0,5) in original order e≤h: Q≥24459−3091uv−3057v.
e≤p:
  (0,0): Q≥17138;
  (3,0): Q≥12332;
  (0,5): Q≥11098−58u².

For transparent verification of the split, the p≤e formal h≤e endpoint lower coefficient arrays, with nonnegative terms discarded, satisfy const≥11098, mixed uv≥−2188, all other coefficients nonnegative. The p≤e formal e≤h array has const≥24459, mixed uv≥−3091, linear v≥−3057, all other coefficients nonnegative. For the two p≤e axes at h=0 mixed terms are the only potentially negative coefficients. On e≤p the quadratic u² term of the third axis is the only negative coefficient. No selection using the actual cut is made. Combining uv≤9/4, v≤3, u²≤9 gives the joint formal-axis floor 6175, from 11098−2188(9/4). This establishes both formal positive constants and the continuous monotonicity without any continuous-box subdivisions or profile signs.

### 3.2 The two-variable endpoint

The exact Q(p,e,3,5) polynomials are listed with six actual p/e orderings from p/e relative to 3. Those are true algebraic orders for min, not independently profiled ranks.

p≤e≤3:
 E: 1300e²p+3300e²−15994ep−7282e+10185p²−5831p+35950.
 F: 2(825e²p+2100e²−9277ep−5201e+5850p²−1653p+24548).
p≤3≤e:
 E: 425e²p+1050e²−8920ep+5637e+10185p²−19178p+17443.
 F: 525e²p+1275e²−9757ep+6232e+11700p²−19572p+25519.
3≤p≤e:
 E: 350e²p+1275e²−7446ep+1215e+7140p²−3951p−833.
 F: 425e²p+1575e²−8135ep+1366e+8000p²−2019p+6160.
e≤p≤3:
 E: 1300e²p−4285e²+1776ep−14391e+1278p+35950.
 F: 2(825e²p−2100e²+773ep−9453e+2599p+24548).
e≤3≤p:
 E: 1225e²p−4060e²+1955ep−14928e+1367p+35683.
 F: 1550e²p−3900e²+1718ep−19422e+4307p+51769.
3≤e≤p:
 E: 350e²p−5165e²+6134ep+559e−3295p−833.
 F: 425e²p−5575e²+7015ep+806e−1459p+6160.

In the first E case, p=1 gives a positive complete square 4600e²−23276e+40304. For p≥2 the e derivative is at most 12518−8194p<0 up to e=3, so lower by 10185p²−42113p+43804 at e=3; this is 318 at the genuine p=2 and increasing for p≥3 with value 9130 at 3. In the second E case the only integer p in [1,3] is 1,2 or 3. The p1 polynomial 1475e²−3283e+8450 is increasing on e∈[3,4]; p2 after e=3+t is 318−803t+1900t²≥318−803²/7600>233; p3 is covered by the next case. This small actual-integer restriction is essential at the present fixed price: the corresponding fractional shape interpolation can be negative, but no true shape is lost.

For F in those two cases write Q=ap²+bp+c. The two discriminant inequalities are proved below.

In each remaining order both laws are increasing in p on the actual interval, from their displayed derivatives (for 3≤p≤e use p≥3,e≤4 and drop only positive derivative terms). Put p=3,e,3,e, respectively. For E the reduced e-polynomials are
2325e²−21123e+51574,
1300e³−2509e²−13113e+35950,
−385e²−9063e+39784,
350e³+969e²−2736e−833.
For F they are
2850e²−23039e+72103,
2(825e³−1327e²−6854e+24548),
2(375e²−7134e+32345),
425e³+1440e²−653e+6160.

Here are direct signs for the four reduced polynomials in each law (subscript in displayed order), and for the two F discriminants. These need no coefficient sign rows.

- E1 at e=4−t (0≤t≤1): 4282+2523t+2325t².
- E2 at e=3−t (0≤t≤2): 9130−6933t+9191t²−1300t³ ≥9130−6933t+6591t²>0 by completing the square.
- E3 at e=3−t (0≤t≤2): 9130+11373t−385t² ≥9130+10603t.
- E4 at e=3+t (0≤t≤1): 9130+12528t+4119t²+350t³.
- F1 at e=4−t (0≤t≤1): 25547+239t+2850t².
- F2 at e=3−t (0≤t≤2): 28636−14918t+12196t²−1650t³ ≥28636−14918t+8896t²>0 by completing the square.
- F3 at e=3−t (0≤t≤2): 28636+9768t+750t².
- F4 at e=3+t (0≤t≤1): 28636+19462t+5265t²+425t³.

The two F discriminants 4ac−b²:
- First interval [1,3], at e=3−t: 659894076+71047944t+267257684t²−28558200t³−2722500t⁴. For t≤2 the last three terms are at least 199251284t².
- Second interval [3,4], at e=3+t: 659894076+66702348t+62341451t²+6937350t³−275625t⁴. For t≤1 the last two terms are nonnegative.

The shared divided-polynomial bound now proves both whole unsupported-first kernels on their actual laws.

## 4. Genuine quartet support at the first exterior label, or no exterior

Partition by the number of children before u. Their two equally weighted comparisons can be interchanged in the algebra without changing the fixed score. On the both-after-u piece adjoin u<x,u<y to represent this exact conditional region, retaining the true upper sets of x,y,v,w and the actual exterior orders and recomputing the true u cutoff. Use the [double-support conditional integral identities](D9_W4_THREE_LEAF_TWO_DOUBLE_SUPPORT_CHILDREN_PAPER.md) on this region, with the true quartet support just specified. This is a use of their conditional formulas, not of their ambient width-four hypothesis or their original-law balanced-pair exit. With no E they already prove the aligned pieces using the stronger original z≤3,h≤5 caps.

With E present the surcharge is −0.15Z+0.15N(w<v)+0.30N(E<w) on the same real density. If v is late but u early, the case of a child cutoff at ξ is handled on the whole actual v range below. In the other such cases W=ξ by true first support, and the surcharge cancels because w<v is certain and E<w impossible. It likewise cancels if both v and u are late. If u is late and v early, the zero-, one-, and two-child-before-W real conditional bounds for true double-support children give base-score ratios at least 0.15, >0.24, and 0.318. They pay the −0.15Z surcharge floor, strictly in the first case because N(w<v)>0. It remains to give the actual early comparisons.


### 4.1 Both children after u: E-present early sections
Use the same actual W4 symmetric two-child integration by summing real earlier/later clauses with true later caps h and z (or h and 0 at X=ξ). These coefficients apply only when both children actually follow u. On a common raw term replace 3 f(M/N)MN by 3.15 f(M/N)MN and subtract .15MN; the remaining +.30M(W−E)_+ is preserved where needed, otherwise omitted. The M/N shape uses the true clipped v density; no false late terms added.

**A child cutoff equals ξ.**
Let t be the actual earlier child, t=σξ, a=τt, L=t−a, s=ξ−t. Base da dt factor tL becomes ξ⁴/8 times independent Beta(4,1), Beta(1,2) σ,τ. The exact term, without the nonnegative E/w numerator, for later tail h is
(h+s)[2.07LN−2.43LM+(.89(.5−1.5τ)−.91)MN+3.15 f MN]−.75 M(2h min(e,h)−min(e,h)^2+2hs+s²);
sum it with h=0 for the other true child order. After Γ moments and scaling by 200/3, coefficients are:
peh: 150e²p+550e²−482ehp−604eh−878ep+574e+315hp²−61hp+468h+1260p²+1446p+2672;
phe: −182ehp+496eh−546ep+628e−150h²p−550h²+315hp²−393hp+414h+1260p²+1446p+2672;
eph: −315e²h+150e²p−410e²+148ehp−771eh+1342ep+806e+106hp+468h+1214p+2672;
ehp: same as eph with −623eh+1194ep+574h+1108p in place of −771eh+1342ep+468h+1214p;
hpe: −182ehp+314eh−364ep+628e−150h²p−850h²+315hp²+537hp+486h+630p²+1374p+2672;
hep: −315e²h−630e²+448ehp+447eh+896ep+894e−150h²p−850h²+404hp+486h+1108p+2672.
Here p,e in [0,4], h in [0,5]. These functions are affine or concave between h endpoints 0,p,e,4,5; when p,e≤4 each indicated piece is considered only where appropriate. On p≤e, h=0,p triangle coefficient row minima are (2672,5020,14936) and (2672,5736,5576,15808); at h=e,4 use the discriminant of the displayed quadratic in p, which is positive by its degree-four Bernstein coefficients on e∈[0,4]:
h=e: (11375964,22709952,37028428,43266816,2143196);
h=4: (44358716,32536980,40623844/3,840420,2143196).
The e≤p triangle minima at h=0,e,p,5 are (2672,6676,14936), (2672,17968/3,32192/3,15808) twice, and (5012,3272,6148/3,10944). Triangle substitution p=4u,e=4(u+v), or its exchange, and coefficient u^k v^l to i falling k times j falling l divided by d falling k+l. Exact fixed polynomial coefficients, not rank configurations.

On p≤e and h=5 the only needed polynomial is
2835p²+(150e²−3288e+1141)p+550e²−2446e+5012.
For p=0 the e quadratic discriminant is negative. For all p≥1 derivative in e is ≤1954−2088p<0. For p≥3 evaluating e=4 gives a quadratic increasing for p≥3, positive at 3. For p=1,2 and e≤2 evaluate e=2, positive. This leaves precisely p=1,2 with e=3,4; their unscaled signed values are −28.71,−41.22 at p1/e3,4, and −11.73,−57.81 at p2/e3,4.
At h=5 actual E is before Y since E∥Y and Y has exactly five available exterior misses. Remove E, hold every other exterior label in its true order, and restore E after first exterior G but before Y. Legal restoration slots l=1..L≤4 are a genuine prefix since E has no actual exterior predecessor; E-first and E-after-Y are not charged. Let bottom shapes be p0,e0. Then p=p0+[l≤p0], e=e0+[l≤e0]. Write g=(e−l)_+, s0=min(g,(p−l)_+). Both overlapping gaps sit within the genuine h tail. Exact E numerator increment in unscaled units is .30[27(pg+s0)+94g], obtained from E[pgh]=(h+2)E[pg], E[gh]=(h+1)E[g], and Beta moments for A,s. Only bottom pairs (1,2),(1,3),(2,3) can give an uncorrected negative slot: this follows by reversing p=p0+[l≤p0], e=... on the four possible negative pairs. For (1,2) the potentially negative slots are l1,2 and become 85.17 and 7.59. For (1,3) and (2,3) the full sequences are (83.49,31.38,−4.92,−28.71) and (184.35,123.75,−13.41,−11.73); each actual initial prefix is strictly positive. Bottoms with no contributing words are not asserted positive.

**Both child cutoffs exceed ξ, with u,v early.**
Here M=A because true v is clipped at ξ. Use the previous early kernel at p=0 on both clauses; late score at base true b cutoff ξ adds a change −(.01875ξ⁵+.05eξ⁴) times the genuine I=hz−z²/2 on each clause. This follows directly by integrating −.15(Z−N(w<v)) at the actual clip. Summing gives, in shape coordinates and scaling by 200/3:
e≤z≤h: 400e²h+400e²z+2700e²−922ehz−1126eh−2048ez+276e+966hz+468h+1434z+2672;
z≤e≤h: 400e²z+550e²−122ehz−604eh+1452ez+574e−400hz²+444hz+468h−1350z²+1136z+2672;
z≤h≤e: 678ehz+496eh+1174ez+628e−400h²z−550h²−400hz²+722hz+414h−1350z²+1136z+2672.
The last is concave in h; others affine. First order at h=z has positive reversed e-discriminant on z∈[0,3], Bernstein coefficients (28781424,51914460,85478298,110831760,40476864). At h=5 its half is 200e²z+2350e²−3329ez−2677e+3132z+2506; physical integer e=0,1,2,3, yielding positive except e=2,z=3. In that actual branch the only deficits are h=4 and 5, unscaled −6.51,−48.78. E must precede the first child cutoff X: if later, moving E to just before X is legal (no exterior ancestor), and then both child tails have shape at least four, forcing the fixed original balanced pair already discharged. Since E cannot be true first G and is incomparable to w, W at rank 3 implies E is exactly rank 2. Thus K=W−E is one common real gap. The true earlier-child two-clause increment is .3[11(E(Kh)+E(Kz))+28]≥38.1; the true late-child base increment is 2.4E(Khz)=2.4(hz+h+2z+2)≥57.6. These settle the identical real carrier.

For z≤e≤h at h=e the negative half of the polynomial is
−139e²z+27e²+200ez²−948ez−521e+675z²−568z−1336.
Use (200z−139e)ez≤183ez since z≤e, z≤3, then 675z²−765ez≤−90z² and 27e²−521e≤−413e. At h=5 its negative half is
−200e²z−275e²−421ez+1223e+1675z²−1678z−2506.
For z=0,1 the e-quadratics have negative discriminant. At z≥2 its derivative in e is negative on e≥z; evaluate e=z, giving −200z³+979z²−455z−2506, increasing to −460 on [2,3] (the concave derivative positive at endpoints). For z≤h≤e, the h=e edge is shared. At h=z the negative half is bounded above by 61z³−246z²−1089z−1336<0 using e≥z and z≤3. The genuinely added late b interval m=min(B−ξ,r) in either true child order has lower coefficient m(h−r)(.52125ξ⁴−.02eξ³+.10Kξ³) by keeping E positive term and dropping only nonnegative child overlaps. The .52125 coefficient pays the .02 coefficient with the actual e-tail Gamma shape upper 7 even after the two other positive tail prizes. No pointwise sign is asserted, and this positive reserve is not used above.


### 4.2 Exactly one child before u

Exactly one child, x, before u: In u-early put T=u−a, s=ξ−u, q=min(e,h). The genuine b/x area and x first moment about a are R=aT+T²/2 and K=aT²/2+T³/3. Retaining the true y interval [u,Y], the raw expression with surcharge floor is [R(4.14TN+3.15f(M/N)MN+1.14TM−3.30MN)−1.5MK](h+s)+.75MR(2eq−q²+2es+s²). This is the [b-child/double-support fork conditional moment](D9_W4_THREE_LEAF_B_CHILD_DOUBLE_SUPPORT_FORK_PAPER.md) on the exact split where the earlier child is before u and the other after u. Only the conditional formulas are used, not a width-four inference. Use actual p,e≤4,h≤5 and beta s/t uniforms with Jacobian σξ² as in the old note. In 100/3 units the six resulting polynomials by true order are:
peh: 50e²p+175e²−220ehp−80eh−410ep+245e+105hp²−110hp+1508h+315p²−45p+1753;
phe: −120ehp+270eh−240ep+150e−50h²p−175h²+105hp²−280hp+1603h+315p²−45p+1753;
eph: −105e²h+50e²p−40e²−10ehp−195eh+120ep+100e+5hp+1508h+100p+1753;
ehp: replace −195eh+120ep+1508h+100p by −205eh+130ep+1513h+95p;
hpe: (h+1)(−120ep+150e−50hp−275h+105p²+80p+1753);
hep: (h+1)(−105e²+90ep+135e−50hp−275h+95p+1753).
They are affine or concave in h on each indicated true interval; suffice h=0,p,e,5. Reproduce using the triangle conversion already described. For p≤e the four row-minimum tuples are (1753,1553,2433), (1753,11951/3,2741,2665), (1753,3825,1285,2665), (27259/3,3693,393,1573); for e≤p at h=0,e,p,5 the tuples are (1753,2213,2433), (1753,12091/3,5721,2665) twice, and (9293,8293,4653,1573).

For this same x<u region with u late, if u≥V real weighted probability sum is at least 1.76 (or ≥1.88 if W>u by the genuine x conditional mean bound). This is stronger than the surcharge threshold 1.6. If W≤u<V, the same exact fork conditional ratio T/M≥3/10 averaged under the M-prefactor gives weighted sum ≥1.38+.88(3/10)>1.6: x early uses the entire F(a)=A²/2+aA and Y−u, x late requires W=ξ since otherwise quartet support forces X=ξ. Both real slots are retained in the latter part; V-tail shape≤8. For u<V,W, quartet support again forces X=ξ. With true F(a), Y−u, and fixed genuine u slot, common Γ EA=c≥2, EA²=r≥6, actual j=shape(u−ξ)≥1 and m,n=shape V,W tail≤6. The lower kernels, in 100-multiplied units before MN normalization, are
414TN+157.5M²−330MN+114TM−100AM (M≤N),
414TN−157.5N²−15MN+114TM−100AM (N≤M).
The normalization uses 3×weighted probability and the surcharge fixed across actual slots. Their r coefficient is 511/2, c coefficient 528j−m+84n>0, and residual j coefficient positive, so insert j=1,c=2,r=6. Exact lower polynomials are
157.5m²−(330n+60.5)m+582n+3117,
3117+409.5n−157.5n²+(112−15n)m.
First by completing the square is strictly positive between n=0 and 6 by concavity; the smaller endpoint returns 119/2520. Second put m≥n with positive coefficient; resulting 3117+521.5n−172.5n² is positive by its endpoints. 

### 4.3 Both children before u

For u early the actual b/child volume and either child's unnormalized first moment above a are R=aT²+T³/3 and K=aT³/2+5T⁴/24, with T=u−a. The surcharge floor gives R[4.14TN+3.15f(M/N)MN+1.14TM−1.8MN]−3MK. Substituting u=σξ,a=τu with Jacobian σξ² and integrating gives 3/50 times:
- p≤e: −120ep+426e+105p²+256p+4239.
- e≤p: −105e²+90ep+411e+271p+4239.

The two agree at the true tie and are strictly positive for p,e≤4. For u late set X'=min(X,u),Y'=min(Y,u), let z'=X'−ξ, h'=Y'−ξ, and c=min(B,X',Y')−ξ. The true b/child volume is

R=a(A+z')(A+h')+(z'−c)(h'−c)(A+c)+[(z'−c)+(h'−c)](A+c)²/2+(A+c)³/3.

These are nonnegative products of real gap terms. If actual first support forces X=ξ, the same expression becomes (aA+A²/2)j+aA²+A³/3 where j=min(Y,u)−ξ.


In the late-u case u≥V again gives ≥1.76 if u≥W; if W>u use average child coordinate conditional mean ≤2T/3, giving weighted sum ≥1.38+1+(.38−2/3)T/N≥2.093. For W≤u<V, discard true nonnegative child inverse terms, so base excess after surcharge is bounded below under the M-prefactor by −.51+2.565·T/M. Real b/children volume is the positive-gap expansion in the earlier section. On each actual u slot and monomial, xi shape k+l+2 with four v exterior misses plus one actual u coordinate and at most three further gap factors, so V-tail shape ≤8 (the weaker ≤9 suffices). EA=l+1≥1; E(u−ξ)≥1, so ET/EM≥1/5>34/171. For u<V,W, quartet support X=ξ and y-cut min(Y,u), the same Gamma parameters c≥2,r≥6,m,n≤6 follow from the two genuine components of R shown earlier. The short child's conditional coordinate over a has mean≤2A/3; long child's mean≤2T/3. Indeed its one-dimensional density obtained by integrating sibling and b is nonnegative concave in the coordinate and has decreasing ratio to the linear density from a; true B just clips the integral of min(B,x,y). Thus average child comparison has Pbar≥1−(A+T)/(3N). This is ≥ the slightly weaker one-before-u kernel guard 1/2−A/(3N) with strict additive cushion at least 1/6, since T≤N. The exact joint moment lower formulas just above apply on this same new measure because only the proved moment parameter bounds entered (for aA², ξ has Gamma shape 5 and A/ξ has Beta(3,2), giving EA=3 and EA²=12; for A³ use Beta(4,1), giving EA=4 and EA²=20; for j(aA+A²/2), the two Gamma/Beta laws are those in §4.2). All b late weights and both child caps remain genuine throughout.

## 5. Conclusion

The true first-label cases in §§2–3 and the marked-order pieces in §4 exhaust the full original law. The repayment across exterior orders in §4.1 uses every qualifying genuine insertion slot of the same E into one retained exterior carrier, with no donation from another case. Strict positivity excludes the original strong-majority reference unless the proof already yields the fixed balanced pair x,y.

## Appendix. Native source and deduplication

The frozen native scope is three-leaf phase-0/mode-0 cid9/r3 and cid9/r5. Both aliases have true masks (0,0,1,1,1,3,3) and the stated fixed head with opposite literal orders of the two b-children. Their archived scores use opposite child comparisons; the common symmetric score is an alternate proof, not an identity with those original scores. The independent all-alias replay joined the two literals to one previously unclassified normalized original key, with no overlap with the prior paper union. This does not change the denominator or assert any additional native coverage.
