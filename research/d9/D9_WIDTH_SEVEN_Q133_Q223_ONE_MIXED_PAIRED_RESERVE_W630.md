# W630: mixed q133 with one D11/D21, true two-crossing paired reserve

**Result.** In a genuine width-seven, Δ≤9 q133 fixed-side-order block with exactly one mixed label of profile (1,1) or (2,1), the other six labels pure axes on both sides, the original six backward adjacencies sum to more than 2. The conclusion is conditional on the separated-tape backward sum being at least 109/50 on the same fixed reference; the transfer across the two genuine crossings below is analytic and preserves the literal reference and all full block multiplicities. True dual gives q223 with one (1,1) or (1,2). This is not q133 with one (1,2), multiple mixed labels, any external q233/023/other shape, or a source grade. No source-profile census.

## Real windows and axis projection retaining the real mixed measure

Use W629 notation: S separates all three lower from all three upper points; C1=LLULUU and C2=LULLUU are the only other actual q133 exterior tapes. Write respective ordered gaps (a,b,c,Z,d,e,f) in ranks0..6 (so (c=g_2,Z=g_3,d=g_4)). A mark (ℓ,v) has true release L_(3−ℓ) and stop U_(v+1), including boundary ranks. q133 excludes (1,0),(0,0); pure lower axes are 20/30, pure upper axes 01/02/03. Let n be the number of actual lower axes, 6−n upper. Both sides are present because L3 truly precedes some A and U1 truly succeeds some A: these require ℓ0 and v0, which only pure axes have here. Let D denote the single actual mixed label.

On C1 lower-axis widths are b+c or a+b+c, on C2 b or a+b. Upper-axis widths on both tapes are (d,d+e,d+e+f). All cross pure-axis comparisons are deterministic lower-before-upper, since the former stop at U1 and the latter start at L3, genuinely later. The mixed label D has width:
- D11: (c+Z+d) on C1, (Z+d) on C2;
- D21: (b+c+Z+d) on both.
After returning to S, each pure width gains exactly Z. D's own width agrees on S and C1, since the first swap only changes axes. The C2→C1 swap adds c to every lower width, and additionally to D11, not to D21.

Inside each actual crossing law, retain the exact D width in the product of all mark widths, expanding only that **one** positive linear factor. In each component the genuine original mass is one unit gap factor times the six axis widths; these are true positive mixtures with their own volume normalizers. A component that changes the lower-side ratio contributes only in the common narrow span (b,c on C1, b on C2); on the upper side only the **shortest** common gap d is changed. Any other component is outside that side. Therefore the W629 pure-side Beta comparison bounds persist in each component. Explicitly:
- Lower ranks 20,30 have common-width ratio with Beta(shape of their common span + number of narrow actual labels,1); a component can only increase the first shape. Their signed two-type potential has range ≤1/3 whenever both occur.
- Upper ranks 01/02/03 retain independent nested ratios with respective first shapes (1+n_1+\epsilon,2+n_1+n_2+\epsilon) and second shape1, where \(\epsilon∈\{0,1\}\) according as the component uses d. Thus (delta_1≤1/3) if both sides of cut1 occur, and when all three occur (delta_2≤1/5); with just two types the range ≤1/2. With all three, the additive scalar potential has range≤8/15 and the only positive residual is an actual 3→1 edge, at most (1/15). Every true within-side doubled forward bias has magnitude ≤1/2. No point is physically deleted from the original order-polytope law.

## The literal six-axis path and putting the mixed label back

Temporarily delete D **only from the fixed reference**, not the original measure. For any fixed original date configuration write a doubled forward bias as (F=2P(\text{forward})-1). On the shortened five-edge pure-axis path between six labels, exterior crossings are +/-1 and telescope to at most1. A lower run has total ≤1/3. An upper run has total ≤2/3: with just two types it is pure potential of range ≤1/2; with all three add the range≤8/15 plus at most two positive reverse-long residuals (each uses a distinct 3 and 1), ≤2/15. These assertions apply after averaging each true mixture component above.

The whole five-edge pure path has total F≤2. For endpoint crossing +1 and only one run of each side, use the lower+upper run bounds. If there are additional runs then at least three crossing edges, and at most two internal edges of magnitude≤1/2 give the same result. If endpoint crossing≤0, either at least two cross edges leave ≤3 internal edges, or exactly one negative cross subtracts one from at most four internal edges. If one pure side is a singleton (n=1 or5), favorable endpoints require only a single crossing, and only the other side has a run; other endpoints give ≤3/2 by the preceding argument. Thus in the singleton cases the shortened F bound is **5/3**.

Restoring D to its literal reference position can increase F by at most **1**, pointwise in actual dates, with no deletion of its true weighting. Indeed L→D bias (A_i=1-\lambda^2/(W_iW_D)\) is nonnegative, where λ is the actual common overlap from D release to U1 (zero if disjoint); it increases with lower width W_i. This holds because the lower interval starts no later than D and ends before D. D→U bias (B_j=1-d^2/(W_DW_j)\) is nonnegative and increases with upper width W_j; D starts before all upper axes and actually ends at U2, the earliest of the upper stops. In each assertion the reverse-order event is the overlap triangle, not a uniform re-draw of offsets.
- Insert D between lower axes i,j: the two-edge new bias (A_i-A_j) has the same sign as their old same-side bias, and both lie in [−1,1], so the increase is at most1. The upper analogue is (B_j-B_i).
- Between opposite sides, new local bias is (\pm(A_i+B_j)) in the same crossing orientation; old bias is \(\pm1\); difference≤1.
- At a reference end only one edge of magnitude≤1 is added.
These compare placements pointwise without selecting a reference by exterior word. Thus each C tape has backward sum at least (2-1/2), sharpened to (2-1/3) when n=1 or5. They need not be individually positive for purposes of the transfer.

## Original volume ratios with one mixed factor retained

Let (N_S,N_1,N_2) be genuine original labeled masses of S,C1,C2. Group the ordered simplex by (G_L=a+b+c, Z, G_U=d+e+f). Every C1 pure lower/upper width is bounded by its group total. When comparing S to C1 the ratio of actual pure products is therefore at least ((1+Z/G_L)^n(1+Z/G_U)^{6-n}), with D width unchanged. C1 exact weighting can be viewed as a mixture over which of the three aggregate groups supplies D's one gap factor. In a component, aggregate Dirichlet shapes are
[
L=3+n+mathbf 1_{\mathrm{left}},quad Z_0=1+mathbf 1_{\mathrm{central}},quad R=3+(6-n)+mathbf 1_{\mathrm{right}}.
]
The actual internal fractions carry the appropriate pure and D shape terms; homogeneous aggregation removes them without pretending the groups independent after normalizing their total. Exact positive expansion gives lower ratio
[
\sum_{i=0}^n\sum_{j=0}^{6-n}\binom ni\binom{6-n}j
\frac{(Z_0+i+j-1)!}{(Z_0-1)!}
\frac{(L-i-1)!}{(L-1)!}
\frac{(R-j-1)!}{(R-1)!}.
]
The three aggregate moments for n=1,2,3 are respectively (25/6,14,15/4), (126/25,301/15,24/5), and (529/100,1129/50,529/100), with n=5,4 obtained by swapping left and right. These are three fixed-dimensional explicit moments, not a candidate or profile scan. Their uniform minima give (N_S/N_1≥15/4) for a singleton side, and ≥24/5 otherwise.

From C2 to C1 all lower pure widths gain c and the D width cannot decrease. Write (H=a+b), bounding every C2 lower width. In the C2 genuinely D-tilted moment, the worst shape for ((H,c)) in taking a lower bound for (E(1+c/H)^n) is (n+3,1): the extra D factor lies in H (only possible b for D21). If it lies in c it increases numerator shape and omitting that increase only weakens the lower bound; if elsewhere H has shape n+2, also stronger. For D11 its own increase by c may be discarded safely only in the volume numerator. Hence
[
N_1/N_2≥\sum_{i=0}^n\binom ni i!(n+2-i)!/(n+2)!=(n+3)/3.
]
This is exact amplification accounting for D's true width and possible tilt, not reweighting by separate marked comparisons.

The genuine whole margin above 2 is at least the S margin (9N_S/50) minus the bounded crossing deficits. If n=1 or5, those deficits are at most ((N_1+N_2)/3≤(7/12)N_1), while (9N_S/50≥(27/40)N_1). Otherwise deficits ≤((N_1+N_2)/2≤(4/5)N_1) while (9N_S/50≥(108/125)N_1>4N_1/5). Strict whole sign follows for the one old fixed reference. Only the stated separated-tape premise is required. The proof of that premise is separate.

## Physical width7 Δ9 controls, no roster

Take natural labels (L1,L2,L3,P,Q,R,S',T,V,D,U1,U2,U3), exact closed masks
[
(0,1,3,0,1,7,7,0,7,M,153,1983,4031)
]
where M=3 for D11 or M=1 for D21. The actual caps of other labels (P,Q,R,S',T,V) are (30,20,01,03,30,01), and actual cross profile is q133 (U1 misses L2/L3; U2/U3 stop them genuinely). Marked antichain has size7; exact original degree vectors (2,4,5,9,8,7,9,9,7,8,6,1,1) or (2,5,5,9,8,7,9,9,7,9,6,1,1). Direct labeled check gives width7 in each. For fixed actual reference (P,Q,R,S',T,D,V), genuine three-tape original (N, backwards summed hits minus 2N) are:
- D11: S (62620,+35102), C1 (2740,+140), C2 (552,+28).
- D21: S (75200,+42256), C1 (3640,+350), C2 (1072,+4).
These are literal embedding controls and small-C2 margins with a truly mixed label, not the method for sign. The local transfer and both controls were independently checked. No original D9 ledger change.
