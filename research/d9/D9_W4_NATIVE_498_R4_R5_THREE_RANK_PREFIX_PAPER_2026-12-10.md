# Native width4 §5.1 #498 r4/r5: exact three-rank prefix and true signed repair

## Source and common score

Pinned Fathi v22 singleton_two_leaf/independent/packet.json SHA-256 31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1, phase0 record498, predecessor masks (0,0,1,1,7,7,7,23,39). Native r4 literal 012346578 mode0 [[8,1],[9,1]], r5 literal 012346587 mode0 with same literal slots. Both pay actual 64+56; they have the same true score on every marked word without a relabeling or a different pivot. Signed contribution per true extension is 3([6<4]+[5<6])−2 = 1+3([6<4]−[6<5]). Keep real pivot3, both comparable roof chains 4<7 and 5<8, actual independent-to-roofs mark6, all original exterior incidences/cutoffs. Maximum true holes without 6 after latest012: a,b,c,d≤7 for roofs 4,5,7,8, with a≤c,b≤d; e≤6 for true6. These bounds use source D9 marked degrees and only the possible extra hole at actual retained3 besides the real exterior. No score from r2/r6/r11 imported.

## Real three-rank formula

Fix the actual exterior word and the actual named 0,1,2,3 scaffold (real same-gap order retained). Start the original spine immediately after latest012. If no roof/6 can be inserted, its bank is empty. Otherwise insert actual 4<7 at original holes i≤j (zero-based), with i<a,j<c. The actual prefix lengths for 5,8,6 now are
 B=b+[i<b]+[j<b], D=d+[i<d]+[j<d], E=e+[i<e]+[j<e].
Thus 1≤B≤D≤9, 1≤E≤8; there are I=min(E,i+1) original eligible6 holes before the retained4. Insert actual 5<8 at real holes 0≤r<B and r≤t<D, with exactly one true order when r=t. For each such pair, the number of true 6 placements is E+[r<E]+[t<E]. Its number before the actual4 is I+[r<I]+[t<I]; its number before the actual5 is min(E,r+1) because 8 cannot precede 5, even when the two share the old hole. This is not counting two top variables independently.

Write W=BD−B(B−1)/2, R(s)=sum_{r<s,r<B}(D−r), T(s)=sum_{t<s,t<D}min(B,t+1), C(s)=R(s)+T(s). Then the scored complete (i,j) bank is exactly
 J(B,D,E,I)=(3I−2E)W+C(E)+3C(I)+3sum_{s=1}^{E−1} R(s).
This follows by summing the true multiplicity indicators and observing that the number of 6 slots before actual5 sums to E W−sum_{s=1}^{E−1} R(s). Because both prefix lengths refer to the same real hole list, their comparison is signed and no outside slot weight is selected separately.

## Pure symbolic sign bound on the small ordinal kernel

Increasing I by one increases J by at least 3W, since C is nondecreasing. It suffices first to take I=1. At E=1 each underlying (r,t) contribution is exactly 1+4[r<1]+4[t<1]>0. At E≥B, for fixed r,t the term min(E,r+1)=r+1 is constant, while E+[r<E]+[t<E] strictly increases with E; hence when B<E we may lower E to B. Positivity in the B=E case follows below (and any empty genuine pair would have zero mass, but B,D positive here).

Thus B≥E≥2. Here C(E)=E(D+1), C(1)=D+1, and sum R(s)=D E(E−1)/2−E(E−1)(E−2)/6. Hence
 J(B,D,E,1)=(3−2E)W + (E+3+3E(E−1)/2)D + E+3−E(E−1)(E−2)/2.
For fixed D, this decreases with B (W increases and 3−2E<0); minimum at B=D. There it is concave in D between E and9. At D=E it equals 3(E+1)(E+2)/2; at D=9 for E=2,...,8 it gives 32,3,−5,5,30,67,113. Only E=4 needs further attention: on D≤8 its other endpoint is also +15 (D=8), and on D=9 the cases B=9,8,≤7 give respectively −5,0,≥10 by the exact W difference. Hence J is never negative except at I=1,B=D=9,E=4, and the only local zero is I=1,B=8,D=9,E=4. Any I≥2 makes all these banks strictly positive by the added 3W per increment. This is a quadratic endpoint calculation, not an enumeration of roof/user cutoff profiles.

## Assembly, true width gate, and one identified real move

Consider the full fixed 0123 scaffold, integrating all real placements of 4,5,6,7,8. A negative J forces b=d=7, e≥2, and i=0. If a≥2, the actual i=j=1 pair is available and has B=D=9, I=2 (because E=e+2≥4); its signed bank ≥−5+3·45=130. There are at most seven negatively contributing i=0,j choices (c≤7), each owes only5. Thus any such a≥2 scaffold is strictly positive, with ≥95 if it had a deficit at all. If no deficit, other nonnegative J banks can simply be left as they are.

When a=1, b=d=7 forces h5=h8=5, latest012 in gap0 and actual3 after it within the cutoffs. Since a=1, h4=0 and that actual3 must be later than gap0 (else it would add a hole within the true4 cutoff); hence h3>0. A negative local J also needs e≥2, forcing h6>0 because 3 is genuinely late. For exact width4 the actual first exterior E1 incomparable with3 must be above real6 or7 or8, as real maximum antichains of the marked core are {3,6,r,s}, r∈{4,7},s∈{5,8}. Therefore min(h6,h7,h8)=0, and here h7=0. Thus c=1 and i=j=0. The necessary E=4 becomes e=2; this happens here only when h6=1 and actual3 is in gap2 (h3≤2 and 3 supplies no hole before the actual6 cutoff). This is the only physically negative complete 0123 scaffold, score −5 and mass220.

Retain the true exterior and actual order/placement of 0,1,2, and move the actual mark3 immediately after latest012 in gap0. This does not disturb the only actual marked predecessor0 of 3 or any actual exterior constraint (earlier movement remains before its first exterior successor). There is precisely one source location of actual3 in gap2 once the same real base and true exterior are fixed; 3 is the sole fixed non-base scaffold mark here, with none of 4,5,6,7,8 fixed in that scaffold. Thus each destination is assigned to at most one source, even for the base order 102 or 021 rather than literal 012. Its new true (a,b,c,d,e)=(2,7,2,7,3) has the three banks (i,j)=(0,0),(0,1),(1,1) with actual signed 5,5,170, mass825 in total. It is strictly positive itself and never another negative source. The genuine pair pays with net175. Zero scaffolds are left nonnegative, not used to prove strictness.

For a quantified strict remainder: choose each of the three true orders of 012 in gap0, and put 3 immediately after it, also in gap0. In every such scaffold the four roof lengths and e are at least2, due to the extra actual3 hole, regardless of their true cutoff possibly zero. The true i=j=1 bank has B,D≥4, W≥10, I=2. Without a negative I=1 contribution it is ≥3W≥30; if some other bank of the scaffold is negative, the previous proof gives whole scaffold ≥95. A scaffold that is used as the special source-paired recipient has net175 and still satisfies this bound. The three distinct actual early scaffolds thus certify raw remainder ≥90 in every true width-four exterior fibre. This is a nonsharp paper bound, no global finite sign calculation.

## True source fixture

Use original core plus actual ordered exterior chain full masks (151,727,1759,3807,7903), whose core portions are (151,215,223,223,223). True h=(0,0,0,2,0,5,1,0,5). First exterior (mask151) lies above7 and was eligible after the native marked prefix; it does not force native pivot exhaustion. All exterior points lie above7, so width is genuinely four (every four-core antichain meets 4 or7); maximum incomparable degree nine. Keep real 012 early and actual3 in gap2: true bank gives N220 and signed −5. Move it after latest012 in gap0: N825 and +180, as above. Independent whole actual extension tally (N,N64,N56)=(4860,1215,2230), signed615. The earlier isolated −5 is a real source, not an apparent impossible enlarged box. A complete zero scaffold may also occur with b=6,d=7 in the early-root-length-one source geometry; strictness is certified separately, not assumed.

This closes only exact-width-four native r4/r5. The score proof uses a symbolic endpoint bound and a genuine disjoint transfer, not a proof-bearing cutoff scan.
