# Native width4 §5.1 #498 r3: positive true top columns, paper proof

## Original source and genuine cuts

Pinned Fathi v22 singleton_two_leaf/independent/packet.json SHA-256 31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1, phase0 record498 third reference, same native core p=(0,0,1,1,7,7,7,23,39), original pivot3, literal 012345867 mode0 [[6,1],[15,1]]. Actual paid edges are 54+68: 5<4 and 6<8, raw score three times both hits minus two per actual extension. This is not r2 score. Fix one actual ordered exterior and actual positions/order of 0,1,2,3 (including same-real-gap orders). The remaining actual comparable chains are 4<7,5<8. Actual 6 is independent of the roofs and follows only the 0,1,2 base among these labels; in particular 4 is not imposed as a true predecessor of6.

After latest012, let a,b,c,d,e be the genuine prefix hole counts of 4,5,7,8,6 before their respective real exterior deadline, with a≤c,b≤d. All empty banks are omitted; otherwise the five lengths are positive. Actual 6 has in-core incomparable degree5, hence h6≤4 in D9. Its original hole length e≤6 (at most five original exterior-gap positions, plus one extra slot at the real retained mark3 if applicable). This is the only cap used for the column sign below. It is unnecessary to assume h6≤h7 or h6>h7, and no pivot exhaustion or additional true width-wide gate is required.

## One real top column, exact slot arithmetic

First place actual 4<7 at original allowed holes i≤j (zero-based, i<a,j<c) with their unique real order when tied. After those two marks are placed, genuine prefix lengths for 5,8,6 are
 B=b+[i<b]+[j<b], D=d+[i<d]+[j<d], E=e+[i<e]+[j<e]≤8.
Fix a genuine top8 hole t in 0..D−1. Its genuine 5<8 choices use r=0,..,u−1 where u=min(B,t+1). For r=t the named order 5<8 is counted exactly once. Now consider all real holes for6:
 total = E+[r<E]+[t<E],
 count of 6 before8 = min(E,t+1)+[r<E].
The second extra term is from actual 5 before8, not a second order of the already comparable pair; inserting 8 adds only an after8 slot. Score 54 is paid exactly if r<i+1, independently of the 6 position on this same scaffold.

Temporarily retain only r=0 as a 54 payer, which is safe because i+1≥1; this only decreases the bank (all true 6 completions have nonnegative 54 increment). Summing the r slots for this fixed t then gives the single shared signed lower bound
 S_t=(3−2u)(E+[t<E])+3u min(E,t+1)+3+min(E,u).
Indeed the r-indicator terms combine as (3−2min(E,u))+3min(E,u), and the one guaranteed r0 payer gives the initial3. This is a real column of one actual exterior/body placement, not independent worst charges for the two directions.

There are only three elementary regimes. If t=E−1, u≤E and S_t=3E+6+u(E−1)>0. If t≥E, S_t=3E+3+uE+min(E,u)>0. If t≤E−2 put L=t+1, so u≤L<E and
 S_t=3E+6+u(3L−2E−1).
If the last coefficient is nonnegative, the column is positive. Otherwise take u≤L. For L=1 its value is E+8. For L≥2 use E≤8, since its coefficient in E becomes 3−2L<0, to bound it below by
 3L²−17L+30>0
(the discriminant is −71). Thus every genuine top column is strictly positive under the original cap. In particular there is no need to swap actual6 with7 or borrow the r2 signed account.

## Strict true margin and one physical diagnostic

Every nonempty 0123 scaffold carries at least 30 raw score, with no finite box calculation: in its actual i=j=0 pair, B,D,E≥3. The first three genuinely present columns t=0,1,2 have I=i+1=1, so the above column formula is exact there. Their scores are E+8, 16−E, and (30−3E if E≥4, otherwise 21 when E=3). Sum is ≥30, and other columns are positive. Equality occurs for the formal one-slot roof prefixes a=b=c=d=1 and e=6, but no real minimum is claimed. For each real exterior choose the eight actual all-gap0 named orders of 0,1,2,3, all valid. In the five where 3 is before the last base, e≤5 and each gives ≥33 (E≤7); the three where 3 is after the base each give ≥30. Thus the whole genuine exterior fibre is uniformly at least 255 in raw signed units. This is a conservative paper lower bound.

A physical small nonterminal example: take the actual marked core and one exterior E with real predecessor mask151 (0,1,2,4,7), incomparable with3,6,5,8. True h=(0,0,0,1,0,1,1,0,1), width4 (E above both 4,7 hits the old four-maxima; core still width4), D9. h6>h7, and a direct real-word recurrence gives (N,N54,N68)=(1560,624,1040), raw 1872. In this true tape pick early base 012, 3 immediately afterward in gap0, then real i=j=0 so marked4<7 precede 3 in gap0. Here B=D=E=5. In the actual top column t=1, taking only r=1 (both 5 and8 between 4 and7, their true order 5<8) already gives a genuine negative subaccount: mass7, N54=0,N68=3, signed −5. The other true term r=0 shares the same column and brings its net to +11. This illustrates why the single true top-column guard works even though an individual named hole pair can fail. The proof above does not rely on this diagnostic nor on scanning 4704 boxes.

This replaces only the original third reference; no original cutoff sweep is used. Derivation uses just genuine D9 6 cap and marked comparability; the routed statement here is only the assigned original exact-width4 r3.
