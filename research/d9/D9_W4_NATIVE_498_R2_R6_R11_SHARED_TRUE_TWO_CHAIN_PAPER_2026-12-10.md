# Width four §5.1 #498 refs 2, 6 and 11: one paper comparison for two actual chains

## Pinned native source and what is covered

Original Fathi v22 member singleton_two_leaf/independent/packet.json SHA-256 31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1, phase0 native record [498], p=(0,0,1,1,7,7,7,23,39), true pivot3. These are siblings of the earlier proven exact-width4 r1, not inherited modes. The retained core has 0<2,0<3; all roofs 4,5,6,7,8 follow 0,1,2; the two comparable roof chains are 4<7 and 5<8, and 6 is independent of the other roofs. Core upper degree caps for the four roofs are5, for 6 is4, for 3 is2; original h0=0. The literal mode0 rows read:

 r2 012345687 [[6,1],[16,1]] pays 54,78.
 r3 012345867 [[6,1],[15,1]] pays 54,68.
 r4 012346578 [[8,1],[9,1]] pays 64,56.
 r5 012346587 [[8,1],[9,1]] pays 64,56.
 r6 012354678 [[6,1],[16,1]] pays 45,87.
 r7 012354687 [[1,3],[5,1],[6,2],[8,3],[15,2],[16,2]] pays 21×3,53,45×2,64×3,86×2,78×2.
 r8 012354867 [[5,1],[15,2]] pays 53,68×2.
 r9 012358467 [[14,1]] pays 48.
 r10 012364578 [[6,1],[8,1]] pays 54,46.
 r11 012364587 [[6,1],[16,1]] pays 54,78.

For decoding, the true colex order of missing pairs is 01,12,13,23,34,35,45,36,46,56,37,57,67,38,48,68,78. Reverse the relative orientation of a listed pair in its literal reference. Only r2/r6/r11 are proven by this note. r11 is pointwise the same formula as r2 without relabeling. r6 transfers r2 by the actual whole-incidence automorphism (4 5)(7 8), fixing 0,1,2,3,6 and moving all exterior attachments/cutoffs with the marks. Core edges, exterior tape, degree and true width are preserved. The real width gate when h3>0 is min(h6,h7,h8)=0, invariant under swapping the two actual top marks; canonical numbering need not transfer and is not used by the target proof. This is not a formal sign swap on old hats.

## Fixed real scaffold and two marked comparable holes

Fix an actual exterior word and an actual complete tape of 0,1,2,3,6, retaining true in-gap order. The four uninserted roof marks are released after the latest 0,1,2. Let (a,b,c,d) be the numbers of actual holes for 4,5,7,8 between this release and their own true upper cutoffs. Empty admissibility contributes zero; otherwise 1≤a≤c≤8 and 1≤b≤d≤8. Each hole count includes the positions around actual 3/6 if after the release and before the named cutoff. The actual 4<7 pair occupies holes 0≤i<a, i≤j<c, with one true order in the same hole. It increases the two real prefix lengths of 5 and8 to B=b+[i<b]+[j<b], D=d+[i<d]+[j<d]. Put X=i+1, J=j+2, Y=min(X,B). The two paid counts for r2/r11 and true mass in this fixed genuine chain placement are
 N=BD−B(B−1)/2,
 E54=YD−Y(Y−1)/2,
 E78=sum_{J≤t<D} min(B,t+1).
Indeed true 5<8 placements have smaller/equal hole r≤t with exactly one order on ties; 5 before4 iff r<X and 7 before8 iff t≥J after inserting the two fixed named chain marks. Score K=3(E54+E78)−2N.

## Positive rows and complete classification, without a local table scan

If i≥b then E54=N and K≥N>0. Otherwise i<b, X≤b and formulas for j across the three consecutive ranges are:
- j<b: B=b+2,D=d+2 and K=N+3E54−3J(J+1)/2.
- b≤j<d: B=b+1,D=d+2 and K=BD+3E54+B(B−1)−3BJ.
- j≥d: B=b+1,D=d+1 and K=(3X−2B)D+B(B−1)−3X(X−1)/2.
These show K nonincreasing in j. When b<d the first boundary jump drops D+2(b+1) (D=d+2), and the second drops 3X+B. When b=d the coincident boundary drops 3X plus the old B=b+2. Thus for fixed i the partial row total over j=i,..,c−1 is a concave prefix sum, with minimum at its first term or at the full last j=7. The first term is at least X(X+11)/2>0: insert N≥(X+2)(X+3)/2, E54≥X(X+5)/2 and J=X+1 into the first-range expression.

Write P_i=sum_{j=i}^7 K(i,j). For i+1<b and fixed j≥i+1, K increases on replacing i by i+1 by exactly 3(D_j−i−1), where D_j=d+1+[j<d]. Hence for i+2<b the second forward difference of P_i is 12i−6d−15≤−3, using i≤d−3 and d≤8. One way to see the difference is to use P_{i+1}−P_i=−K(i,i)+3 sum_{j≥i+1}(D_j−i−1) and the diagonal increment K(i+1,i+1)−K(i,i)=3d−6i−6. Thus over 1≤i<b the minimum full row is at i=1 or i=b−1. For the latter, first j=i is positive by the preceding inequality; for j≥b put X=b,B=b+1,D≥b+1, and omit nonnegative E78. The term left is at least
 (b−2)D+b(5−b)/2 ≥ (b+4)(b−1)/2>0
for b≥2, as required.

To compute only i=0,1, when d is increased by one the old columns j<d gain D slope B+3X, the one formerly j=d gains 6X−(b+1), and later columns gain 3X−2(b+1). Hence
 P_i(b,d+1)−P_i(b,d)=(b+1)(3d−i−15)+(b−i)+3(i+1)(9−i).
For i=0 or1 this is positive throughout the relevant b≤d≤8 (i<b). At d=b, summing the first range by telescoping (j+2)(j+3) and then the constant last range gives
 P_0(b,b)=b³−11b²/2+5b/2+8,
 P_1(b,b)=b³−6b²+21b+5 ≥31 for b≥2.
The latter is increasing at integer b≥2. For P0 the values at b=1,..,5 are 6,−1,−7,−6,8, and the polynomial is increasing from b=5. The positive first-d differences show exactly four nonpositive full i0 rows (b,d)=(2,2),(3,3),(3,4),(4,4), with full K totals −1,−7,−1,−6. On removing the last j=7, these become 2,1,12,9, respectively, and earlier genuine prefixes stay positive by row concavity. Therefore the sum over all actual i,j is positive except the four mathematical envelope tuples a=1,c=8 in those exact (b,d); when a≥2 the i=1 full row (if c=8) is at least31 and more than pays the possible −7. This conclusion is elementary in the genuine chain-hole variables, not a finite cutoff table.

## True source exclusion, strict fibre margin, and a real negative atom

In a genuine nonpositive bank c=8 forces g_latest012=0, h7=5, and both actual 3 and 6 after the base and within the true 7 cutoff. Then a=1 forces h4=0 and both actual 3 and6 to have positive exterior gaps (otherwise at least one extra hole would occur for4 after the basis in gap0). So h3,h6>0. For true exact width4 the four core maximum antichains are {3,6,a0,b0}, a0∈{4,7}, b0∈{5,8}; the first exterior, incomparable with 3, must be above 6 or7 or8. Thus min(h6,h7,h8)=0 forces h8=0 in this purported source. But both 3/6 are actually late and base latest in gap0, so this makes d=1, contrary to every listed envelope. No genuine width4 fixed scaffold has these four bad complete banks. This is what closes the sign; no fabricated donor or calculation on h3=0 as a terminal mode.

A common strict raw fibre lower bound is 66. Take the eleven genuine all-gap0 tapes of 0,1,2,3,6: five choices of 3 before latest012 with 6 after the base, and three base orders times the two genuine 3/6 orders when both follow the base. Mark6 necessarily follows all of 0,1,2; in gap0 it creates an extra eligible hole for each real roof, hence a,b≥2 for every one of these tapes even when h4 or h5 is zero. They include the i=1 row, at least 13 by the first/full row endpoints above, while the i=0 row is at least −7. Thus each of eleven tapes gives ≥6, with all other true tapes positive or empty. This is a paper lower bound, not a sharp extremum.

A genuinely nonterminal width4 D9 fixture validating the need to distinguish a bad individual hole from a whole bank: take exterior E1<...<E4 with full masks (31,831,1855,3903), then a separate F with full/core mask375, incomparable to the exterior chain. True h=(0,0,0,0,0,1,4,5,1) on that exterior order. F is incomparable with the pivot and above6/8; it is only jointly incomparable to old7 among the old points incomparable with any E_i, so no width5 is introduced. Each actual outsider hits all four core maximum antichains. Maximum degree9; F's actual 8 predecessor does not disturb the native canonical marked prefix. The whole true fibre has (N,E54,E78)=(6540,3162,1695), signed +1491; separately counted by the exact marked-word recurrence only on this fixture. Fix early012, 3 before the latest base, and 6 in gap1. Then true (a,b,c,d)=(1,3,7,3); row scores for j=0,...,6 are (21,12,0,−8,−8,−8,−8), and the complete true bank is (85,31,26), raw +1. Thus a real −8 slot is paid only within its own actual real row; the hypothetical four nonpositive whole-bank envelopes are excluded by the separate actual width gate. 

No native cutoff sweep is used. The bound has been audited by exact calculations with the true physical holes and, for the fixture, by a separate ranked-word recurrence. Other #498 references remain outside this proof, as do width five and width four as a whole.
