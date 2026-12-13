# Two actual roof roots with common predecessor b

**True entrance and claim.** Let P obey D9 with only minima a,b and \(D(u)=D(v)=\{a\}\). Let the actual v-incomparable roof H in the ideal \(K_v=P\setminus U(v)\) have exactly two true minima W,S, where complete strict \(D(W)=\{a,b\}\), \(D(S)=\{a,b,u\}\). Every true roof nonroot is above at least one of these, and all actual exteriors above v. No extra true comparabilities are imposed: a W-private roof may fail to be above u, both private branches may occur, and exterior points need not be after every roof. The fixed original reference has \(a\prec b\prec u\prec v\prec W\prec S\). Put \(U=[u<b],\ V=[v<u],\ A=[W<v],\ B=[S<W]\). Then
\[
 \sum_{\pi\in \mathrm{LE}(P)}\bigl(3(2U+20V+12A+7B)-41\bigr)>0 .
\]
This rules out all four original directions exceeding 2/3. It applies purely structurally, independently of width if genuine entrance verified. Precise source coverage is recorded separately in the two width ledgers. Unlike the [two roots with different lower support](D9_V_FIRST_TWO_OPPOSED_PRIVATE_ROOTS_FIXED_COMPARISONS_PAPER.md), S now also truly requires b, so every roof requires b, and both positive root placements force b before them; this replaces the former b-late pointwise proof by one cubic exact sum.

## Actual exterior word and true bounds

Delete the six named labels and hold an actual literal retained word τ of the remaining points. Every retained point is above a. True marked predecessor sets are contained in the six labels; for each mark its last legal positive physical gap h_i is earliest actual τ successor rank minus one (or the end if none). Actual interval 0,…,h_i is subject to all core relations, with real same-gap label orders counted separately. v is incomparable with b,u and all H, so |H|≤7, remaining at most five roof names in τ, and \(h_v≤5\). W is already incomparable with u,v,S so \(h_W≤6\). S is already incomparable with v,W so \(h_S≤7\). Each preceding retained point at its cutoff is an actual incomparable label independently of the sampled word. The common b predecessor gives \(h_b≤\min(h_W,h_S)\).

If first retained τ label is exterior, v is forced initial (gap 0). If a nonroot roof, b is forced initial (both roots truly above b), and at least one genuine W or S ancestor is forced initial. If S is forced initial, u also is. For first roof with W forced, b forced, and u genuinely late, S is necessarily late. For v first gap and u late, V always true and its score 40 pays the other losses at most21 pointwise. The empty τ has all forced initial.

For W forced and u late, hold genuine positive u,S placements. The initial a,b,W core has two orders; with v also initial there are five actual first-gap orders respecting a<v. This gives U false,V true,B false, and A exactly in two of five; their exact raw score \(5(-2+40-7)+12=167\). For v late, A true, U and B false, V can be false; per actual initial a,b,W order score at least \(-2-20+24-7=-5\). At most five positive physical v gaps, split by the genuine two fixed later u,S names, give at most seven places, with two initial a,b,W orders each: loss ≤70, paid strictly by the same held positive u,S block. Thus in all computations remaining u initial. If W or S forced then b also initial as above.

## First exterior v0 and u0: preserve b's genuine late states by a cubic

Put \(x=h_b,\ e=\min(h_W,h_S)=x+y,\ z=\max(h_W,h_S)-e\). Thus \(y,z≥0\), \(e≤6\), \(x+y+z≤7\). When b early and both roots late, the true first-gap a,b,u,v orders are 8 with U count3 and V count4, giving initial signed constant −70 if W<S, or 98 if S<W (A false because W late). If b late, both roots late and b precedes them; two initial a,u,v orders, U true, V once, A false, B as determined, giving −10 for b,W,S and 32 for b,S,W. If only W late and S early, true core a,b,u,v,S has 11 orders, core weighted hit sum88; its initial centered −187 receives \(3·11·7\) from the genuine S<W, making +44. If only S late then a,b,u,v,W has 18 orders, weighted hit sum272, giving +78. All initial marks give 37 orders and hit sum558, hence margin157. These are elementary counts in the one core: with Z(∅)=1 and K(∅)=0, for each true available j add \((Z(T),K(T)+Z(T)\sum_{i\in T}w(i,j))\) at \(T+j\) and take centered \(3K-41Z\). For clarity the five genuine initial subsets of \(\{b,W,S\}\) with \(\{a,u,v\}\) initial have \((Z,K)=(2,20),(8,86),(18,272),(11,88),(37,558)\) for ∅, b, bW, bS, bWS, respectively (the cross-comparison additions above are separate from these K values).

For a fixed chronological order among late marks, their same-gap sequences count by weak ordered slots, not independent emplacement. For two late roots in the common e gaps there are \(\binom{e+1}{2}\) choices per chronological order; if the longer-cutoff root is later, add \(ez\). Similarly let
 \[
 T=\binom{x+2}{3}+y\binom{x+1}{2}+x\binom{y+1}{2},
 \qquad L=z\big(\binom{x+1}{2}+xy\big).
 \]
Here T is the actual count for either true order b,W,S or b,S,W in the first e gaps (b in first x). A later longer-cutoff root additionally contributes L, with b and earlier root in common prefix blocks. All true ties are counted with their given chronological order; entire opposite root permutations are separate.

Consequently the signed raw score in the W-shorter case is the exact polynomial
\[
 P=157+122e+28\binom{e+1}{2}+22T
   +z\bigl(78-70e-10\binom{x+1}{2}-10xy\bigr).
\]
For S-shorter the same positive common part is supplemented by \(z(44+98e+32\binom{x+1}{2}+32xy)\), all nonnegative. For W-shorter, affine in z, it suffices to check the analytic endpoints z=0 (obvious) and z=7−x−y. The latter expands exactly to
\[
 703-348y+168\binom y2-386x+172xy+42x\binom y2
   +182\binom x2+52\binom x2y+52\binom x3 .
\]
As a polynomial in nonnegative y:
- x=0 gives \(703-432y+84y^2>0\);
- x=1 gives \(317-281y+105y^2>0\);
- x=2 gives \(113-78y+126y^2>0\).
All three follow by completing squares. For x≥3 the y coefficient is \(-432+151x+52\binom x2≥177\), the quadratic coefficient is positive, and the constant \(703-386x+182\binom x2+52\binom x3\) is ≥143: at x3 equals143, and its finite increment \(-386+182x+52\binom x2\) is positive thereafter. This proves every genuine first-exterior carrier without evaluating profiles.

## First roof: exact two-mark positive-gap moments

After the true removal of u-late blocks here, b,u are initial and at least one root forced initial. For uniform comparison formula one may also allow v forced initial when b has already been fixed there, though these words were covered by the cubic. Each other mark among \(v,W,S\) is independently late (all needed marked predecessors are initial) with its actual positive-length cutoff. With at least one forced mark F, sort the two potential late lengths as x and x+y. For initial subset E of (v,W,S), its exact \((Z_E,M_E)\) on core a,b,u plus E are
\[
 Z_E=(3,8,5,18,3,11,8,37), \qquad
 M_E=(-117,-70,-199,78,-117,-187,-253,157),
\]
in numeric subset mask of (v,W,S). They use the same fixed induction of eligible initial label above. In particular e6 is the initial pair W,S without v, with eight real orders rather than the nine in the different (3,5) core.

For any genuine ordered late pair, if both occupy the common x slots, count \(\binom{x+1}{2}\) in each actual chronological order; the only extra is xy for shorter then longer. A unique late short or long counts x or x+y. Multiply these true counts by the \((M_E+3Z_E\cdot \text{real score of cross/late inverse events})\) appropriate to its actual order. The following exact or coefficientwise lower values follow from this two-label expansion (basis \(1,y,x,xy,\binom x2\)):
 
| forced root and actual short→long | coefficients |
|---|---|
| W; v,S | (157,78,75,−19,−38) |
| W; S,v | (157,35,75,−19,−38) |
| S; v,W | (157,44,79,−54,0) |
| S; W,v | (157,35,79,54,0) |

For W forced take lower row y coefficient 35; x≤5 because v is active, and x+y≤7. If y coefficient \(35−19x\) nonnegative, drop y and \(157+94x-19x^2>0\) by concavity/endpoints. Otherwise use y≤7−x, gives \(402-74x≥32\). For S forced take envelope y coefficient \(35−54x\), x+y≤6. If nonnegative drop y; otherwise y≤6−x gives \(367-280x+54x^2>0\) by square completion (discriminant −872). Thus each first-roof carrier positive. The chosen forced root is an actual cutoff convenience for the exact same fixed bank, not a changed original comparison. Restoring proven nonnegative u-late parts and summing all genuine \(\tau\) gives the stated strict original inequality.

**Source-shaped calibration, not used for proof.** The displayed core \((0,0,1,1,3,7,19,19)\) has two W-private real roofs with strict mask19, both genuinely incomparable with u. Its four count vector is \((N,N_U,N_V,N_A,N_B)=(316,56,108,210,40)\), signed margin2260. For the complete legal continuation \((0,0,1,1,3,7,19,19,39,15,527,1551)\), the actual S-only roof mask39 may be first in some retained \(\tau\), even though W-only mask19 is first in the canonical displayed source. The full count vector is \((18440,4760,7600,6840,5264)\), signed margin85304; true width4 and max degree8. This explicitly illustrates why the analytic proof branches on the real first retained letter of each genuine \(\tau\), without changing the fixed score and without inserting any nonroot-u relation. Source denominator joins and all genuine full continuations remain separately auditable; these two small calibrations are not proof inputs.
