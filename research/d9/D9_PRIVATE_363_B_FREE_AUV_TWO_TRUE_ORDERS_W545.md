# D9 #363: exact b-free auv and abux holes in both true orders

These two literal support orders have been independently verified. If the auv hole comes second, the actual first x gate already forces u before the second hole in every original word of that selected exterior order; the true ambient cover may not be deleted globally. If it comes first, it has an actual dual u/v floor and b's exterior cutoff occurs only at the second hole. The two analyses preserve original weights, and neither asserts a source count or other support.

## W544: #363 exact h2 mask39→13, {a,b,u,x} then {a,u,v}

Author proof for this one actual exterior direction, original bank [u<b]+[c<x]. No reverse, other b-free supports, source grading, tally or publication.

Inherited source binding: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83. Original #363 zero-based flag0, masks (0,0,1,1,2,5,13,77) on (a,b,u,v,c,x,p,q), reference 01235467 and literal [[1,1],[9,1]], unit weights. The original continuation requires a and at least one of b,u,v. The actual candidate {a,u,v} is downward closed on these native masks, since u and v share the only predecessor a. Its true b-free native geometry is realized below, not presumed from the formal mask alone.

### Genuine cover redundancy on the specified E only

Fix real E=(e,f,E') with h_c=2 and D_Q(e)={a,b,u,x}, D_Q(f)={a,u,v}. A true e<f would force b,x before f, contradicting the exact f mask; a true f<e would force v before e, contradicting the exact e mask. Thus the holes are genuinely incomparable, even before conditioning on this outside chronology. f has no other true exterior predecessor (none can occur later than f in a legal E), and u,v are incomparable in Q. Therefore u<f is a true cover: the only possible old intervening vertex could be v or a, neither lies above u, and no exterior point can intervene.

The relation u<f is already satisfied by every original extension of the fixed E using u<x<e and e before f. If desired, erase that single true cover comparison, keeping every other actual relation. The relaxed order is transitive because no intermediate path through a third point forced the erased cover. The complete labeled fixed-E extensions before and after this removal are exactly identical, preserving both original hits and N. The removal is not needed in the proof, and one must not suppose that it preserves an ambient degree bound or all other E classes. This exact conditional identity explains why the following direct rank formula agrees with that for mask39→9, although the stronger original support is real.

### Direct proof in the unmodified parent

The actual set Q+e+f is an ideal. If E' is nonempty its first actual point succeeds c, so b,c,e,f occur before that point. Temporarily erase those four labels, keeping the remaining tape, its entire suffix and exterior E. Write k for the old early block length and r,t,s for its ranks of u,v,x. All a,u,v,x are early: u<x<e and v<f are true, so 4≤k≤6. The exact hole slots are
s≤i≤j≤k, j≥t,
with e then f on a tie. The first true x cutoff is i≥s; the second's true u condition is already automatic by j≥i≥s>r, but second v requirement still imposes j≥t. The real b,c gaps are 0≤B≤C≤k+2 and B≤i (b then c on equality). This last cut is only the real b<e, not a fictitious parent b<f. Both holes follow u and x, so the literal hits are B≥r and C<s.

For the triangle s≤i≤j≤k, temporarily without j≥t, set q=k−s, W=binom(q+2,2), T_z=z(k+3)−binom(z,2). The slot sums are N−U=WT_r, U=W(T_s−T_r)+3binom(q+4,4), and X=W binom(s+1,2). The U tail is the sum of (k+3−B)binom(k−B+2,2) over B≥s; for C<s all B≤C are admitted. Thus the original triangle raw quotient is
S_r/W=(q+4)(q+3)/4+(s−3r)(s+q+3)+s(s+2)+3binom(r,2).

If x<v in the retained word, (r,t,s)=(2,4,3) because both roofs truly require v. The actual f gate j≥4 rules out exactly the triangle slot (i,j)=(3,3), of exact (N,U,X)=(4k+6,2k+1,6) and raw 9−2k. Subtract this signed item, which is not always positive. At k=4,5,6 the exact resulting score is 5,10,18 respectively. In particular v is not silently required before the first hole.

If v<x then s≥4 and (r,t) is (2,3) or (3,2); j≥t is automatic and the triangle is the true domain. A sole r=2 old group is positive since its quotient increases in s≥3 with fixed q, and at s=3 equals [(q−2)(q−3)+6]/4≥3/2 for integral q. Pair any r=3 retained word with its uniquely determined true adjacent u/v switch after a, preserving the original suffix, exact early set, outside word and x rank. Both roots already precede x, so their original u and v constraints for f remain met in both partners. Original N and X are unchanged, and the partner with r=2 gains exactly W(k+1) first hits from B=2. No reduced measure is used. The paired quotient is
(S_2+S_3)/W=(q+4)(q+3)/2+4s²+(2q−5)s−15q−33.
It increases in s≥4 and is (q²−7q+34)/2≥12 at s=4, since q≤2. Thus every true fixed-E cohort is accounted for by a positive singly kept word or a positive original adjacent-root pair. This proves strict original positivity in the exact stratum.

### Actual b-free mask13 fixture

Use predecessor masks (0,0,1,1,2,5,13,77,39,13,1023) on (a,b,u,v,c,x,p,q,e,f,T). The parent genuinely has u<f,v<f but b∥f and x∥f; e misses v, with e,f truly incomparable. The width is 4 by antichain {c,x,p,f} and chains (a,u,x,e),(v,p,q),(b,c,T),(f); maximum degree exactly 8. On the actual E=(e,f,T), true labeled traversal gives (N,U,X)=(1089,526,306), raw +318, 261 b-first, and 90 real words having e<v. In this same E the original a,u,x,v,p,q cohort counts (315,162,54), raw +18; the v-first/u-first pair in the x-later cohort gives −27,+99 with N225 each. All are original counts of this mask13 parent.

---

## W545: #363 exact h2 mask13→39, first {a,u,v}, second {a,b,u,x}

Author proof for the exact original ordered pair. Strict original sign for each true E, no reverse assertion or claim about other h2 gates, grade, tally or publication.

Original source binding inherited from W513: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83. Native zero-based #363 flag0, Q=(0,0,1,1,2,5,13,77) on (a,b,u,v,c,x,p,q), reference 01235467, literal [[1,1],[9,1]] for unit [u<b]+[c<x]. The native requirement a plus at least one of b/u/v holds for {a,u,v}, a marked ideal because both u,v require only a. Native geometry and genuine width4 degree8 parent are given below.

### Exact dual first gate, second x cut and late real b stop

Fix actual E=(e,f,E') at h_c=2 with D_Q(e)={a,u,v}, D_Q(f)={a,b,u,x}. A true e<f would force v<f, and a true f<e would force b,x before e; both contradict exact supports. Thus the holes are truly incomparable. Q+e+f is an ideal. If E' exists its first real point is a c successor, so b,c,e,f must all precede it, regardless of later E' comparisons.

Temporarily remove b,c,e,f and keep the entire residual tape. The old early block of size k contains a,u,v,x: the first hole requires both u and v, and the second requires x. Thus 4≤k≤6. Let r,t,s be old ranks of u,v,x and m=max(r,t). The genuine hole slots after i,j old labels satisfy
m≤i≤j≤k, j≥s,
with e before f if tied. Both first u/v requirements really hold; the first need not require x, hence i can be below s. Unlike a first hole that requires v alone, this first hole cannot change u's actual old-tape rank by preceding it.

After both holes, the true b,c gaps are 0≤B≤C≤k+2, with b then c at equality. The first hole genuinely misses b; the second f is the actual first exterior b successor. It sits at actual rank j+2 in this hole tape, so b requires B≤j+1, not B≤i. If c is earlier, the true b<c remains accounted for by B≤C; no other retained marked label requires b. These are exactly the original restorations inside the true E.

### All original fixed-j cohorts strictly positive

Write M=k+3, T_z=zM−binom(z,2). For each actual (i,j), N_ij=T_(j+2) and U_ij=N_ij−T_r because u precedes both holes and all gaps B<r are actually allowed. x's actual rank is s+[i<s], since f must occur after it. For C below that rank, the available b gaps are exactly 0,…,C, automatically within B≤j+1. Thus X_ij=binom(s+[i<s]+1,2).

For fixed actual j≥max(m,s), group all j−m+1 real first-hole choices. The original raw total is
S(j)=(j−m+1)F_j+3(s+1)max(s−m,0),
where F_j=T_(j+2)−3T_r+3binom(s+1,2).
The correction counts the genuine first-hole-before-x hit shifts and has no u-rank penalty because the first hole must wait for both u and v. F_j is nondecreasing up to j=k and
F_s=(s+2−3r)M+s²−1+3binom(r,2).

* If x is before v the old ranks are (r,t,s)=(2,4,3), because no roof can precede v. Then m=4 and j≥4, F_j≥F_4=6 by F_3=11−M and the increment M−5. Thus S(j)≥6.
* Otherwise both old roots precede x, m=3 and s≥4. If r=2, F_s=(s−4)M+s²+2≥18. If r=3, F_s=(s−7)M+s²+8, nonnegative unless s=4,k=6, and at least15 for s≥5. In the one exceptional bin, F_4=−3 gives S(4)=2(−3)+15=9. At j≥5, F_j≥F_4+(M−6)=0, so the same correction is ample. In all r=3 subcases the positive correction is at least15 even where F_j is zero.

Thus every genuine fixed-j same-tape cohort has raw at least6. This is a direct original count, not an assertion that removing the first-hole positions i<r from a different original mask necessarily improves every conditional raw. No root swap or donor from a different E or j is used.

### True ambient fixture

Take original masks (0,0,1,1,2,5,13,77,13,39,1023) on (a,b,u,v,c,x,p,q,e,f,T). e genuinely waits for a,u,v but b∥e and x∥e; f genuinely waits for a,b,u,x but v∥f; e∥f in the real parent. Width4 witnessed by {c,x,p,e} and chains (a,u,x,f),(v,p,q),(b,c,T),(e); exact maximum degree8. Direct original label traversal at true E=(e,f,T) gives (N,U,X)=(1971,1049,714), raw +1347, with 414 b-first words and 858 real e-before-x words.

In the old a,v,u,x,p,q tape at j=4, the two actual first-hole i=3 and4 have original (N,U,X) (39,15,15) and (39,15,10), raw +12 and −3, total +9; i=2 genuinely disallowed because e must wait for u. The separate a,u,x,v,p,q tape at j=i=4 has (39,22,6), raw+6, realizing the universal bound without borrowing those earlier deposits.
