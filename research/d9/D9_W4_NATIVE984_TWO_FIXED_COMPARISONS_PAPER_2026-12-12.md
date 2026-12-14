# Native width-four #984: a fixed-comparison theorem for the genuine two-root ideal

## Theorem and scope

Let P be a finite partially ordered set of width four and incomparability degree at most nine. Suppose it contains a lower ideal Q with the following transitive predecessor sets. The numbers are zero-based native labels; a mask has a one exactly at each strict predecessor.
\[
\begin{array}{c|rrrrrrrrrrr}
\text{label}&a=0&b=1&u=2&v=3&r=4&s=5&6&7&z=8&9&10\\
\text{mask}&0&0&1&1&7&7&23&23&39&119&215
\end{array}
\]
With uniformly chosen original linear extension of P, it is impossible that both
\[
 \Pr(b\prec u)>2/3,\qquad \Pr(u\prec v)>2/3.
\]
Thus this genuine marked entrance rules out the two prescribed consecutive strict comparisons in the three native #984 references. No alternate comparison is chosen from a sampled word. This scope is the exact ideal above; it does not include the other four two-root keys.

Use \(<_{P}\) for original comparability and \(\prec\) for a linear extension. Let \(R=Q\setminus\{a,b,u,v\}\) be the seven-name roof, and \(E=P\setminus Q\). A name of E that is incomparable to every roof name belongs to \(K\); the remaining exterior names form \(E'=E\setminus K\). Define the two fixed inverse events \(q=[u\prec b]\), \(v_0=[v\prec u]\), and their raw excesses \(Q_q=3N_q-N,\ V=3N_{v_0}-N\), where \(N\) is the original extension count. We shall obtain a nonnegative positive linear combination of these two excesses, contradicting both prescribed strict majorities. Its coefficients are chosen once from the true cardinalities of K and of its portion incomparable to u, never from a sampled completion.

## The genuine exterior entrance

The named point v has nine incomparables within Q, so every actual exterior point is above v. It cannot be below v because Q is a lower ideal. All roof points succeed a,b,u, and every point of \(E'\) succeeds some roof point, so also succeeds a,b,u. The set K is a lower ideal in E: a predecessor in E of any K point cannot have a roof ancestor. Since \(6,7,z\) form an actual roof antichain, two incomparable K would create an antichain of size five. Thus \(K_1<_{P}\cdots<_{P}K_k\) is an actual chain. In native roof order \(r,s,6,7,z,9,10\), the remaining incomparability budgets are respectively \((6,4,5,4,3,5,5)\). In particular \(k\le3\), and any actual last roof point has budget at most five (r cannot be last).

There is a true exterior point above b and incomparable to u. Otherwise every successor of b is a successor of u: that is true in the marked ideal, and exterior points cannot be below u. On each word with b before u and not a between them, exchange b,u; there is no crossed successor of b and no crossed predecessor of u. If the word has b, then a, then u, rotate those same named positions to a,u,b. This is legal: a is a true minimum, u's only predecessor is a, and no successor of b is crossed because any such successor is above u. Each operation is injective within its case, giving \(N(b\prec u)\le2N(u\prec b)\), contrary to the assumed first strict comparison. Therefore the claimed point exists. It cannot have a roof ancestor since every roof point is above u, hence is in K. Write m for the number of actual K incomparable to u, so \(1\le m\le k\le3\). These are the initial m points of the true K chain. Each of these has at most one incomparable in \(E'\) (seven roof plus u already use eight places), and each remaining K point has at most two.

## Root reinstatement and genuine insertion laws

In a word after deleting \(a,b,u,v\), let t count initial roof names before the first E, and let U count the legal positive positions for u when b is held in slot zero. The exact b-zero raw excesses for this fixed word are
\[
 Q_q=1-3U,\qquad V=4-3t+6U. \tag{1}
\]
With all four roots in slot zero there are eight orders satisfying \(a\prec u,v\); three have \(u\prec b\) and four have \(v\prec u\), giving 1 and 4. For each of t positive v slots, a,b,u are in slot zero, giving three orders with one occurrence of u before b and none of v before u. For each of U positive u slots, a,b,v are in zero, with three orders, no u before b and all v before u. These are exhaustive: v is before all E and u is before all roof names and all \(E'\). In particular U is the number of the first m K names in the initial exterior run (and is zero if a roof point occurs first).

All extra genuine positive b slots add nonnegative values to both excesses. In such a slot with u zero, there are two orders of a,u,v, both with u before b and one with v before u; thus the contributions are \(4,1\). A positive u slot preceding b's contributes \(2,2\); in the same gap the two orders contribute \(1,4\); later it contributes \(-1,2\). There are at most three positive u slots, so the total for each extra b slot has \(Q_q\ge 4-3>0\) and \(V\ge1\). Thus it suffices throughout to prove the b-zero bounds.

After deleting K as well, fix one actual word of the entire roof and \(E'\), and let n be the number of roof names before its first \(E'\) (or 7 if \(E'\) is empty). Its genuine K insertions are weakly increasing gaps \(i_1\le\cdots\le i_k\) with \(0\le i_j\le A_j\), where \(A_j\) is the genuine final legal slot before the first actual successor in \(E'\), or the terminal slot when none exists. No predecessor lower restriction arises because K is an exterior ideal; in a common gap the K order is fixed, so these tuples label distinct complete retained words once each. Also
\[
 n\le A_1\le\cdots\le A_k,\qquad A_j\le8\ (j\le m),\quad A_j\le9\ (j>m).
\]
The second inequalities follow by counting at most seven roof names and at most one or two actual nonK incomparables before the respective successor. In (1), \(t=\min(i_1,n)\) and \(U=\min(m,\#\{j:i_j=0\})\). This conditional equality is about original words, not equal weights on a family obtained by independently forgetting relations.

## One exterior K point

Here m=1. Use \(11Q_q+V\), with raw value \(15-3t-27U\) from (1). On its n+1 actual slots \(0,\ldots,n\) the sum is \((15-3n/2)(n+1)-27\). Its values for n=1,…,7 are \(0,9,15,18,18,15,9\). At any actual slot past first \(E'\), the score is \(15-3n\). These later scores are nonnegative if n≤5; for n=6 or 7 there are at most 8−n of them and the total loss is at most six. The early sum pays that loss.

## Two exterior K points with only K1 incomparable to u

Use \(8Q_q+V\). Write A,B for the actual last slots of K1,K2. Sum (1) over the second insertion for each first insertion i. The exact signed count after reinstating b-zero roots is
\[
 \sum_{i=0}^A(B+1-i)(12-3\min(i,n)-18[i=0])
 =F_n+(B-n)P_n+(12-3n)\sum_{i=n+1}^{A}(B+1-i),
\]
where \(P_n=-6+12n-3n(n+1)/2\), and \(F_1,\ldots,F_7=(-3,6,18,30,39,42,36)\) is the same sum at A=B=n. For n≤4 the two additional terms are nonnegative, and the sole negative possibility is n=A=B=1, owing three, since \(P_1=3\). At n5 the tail sum is at most \(3(B-5)\) and \(P_5=9\) pays it. At n6 the tail sum is at most five, giving \(F\ge42-30=12\). At n7 the tail sum is at most two and \(P_7=-6\), giving \(F\ge36-12-18=6\).

In the deficient word, its first E' point D is before z and is incomparable to it: Q is a true ideal, and z is not before D in this word. It is the unique actual E' point incomparable to z, because K1,K2 already spend two of z's three remaining places. Every other E' requires z. Thus the name immediately after D is an actual roof point, incomparable to D (a roof point cannot have exterior predecessor, and would otherwise have been before D). Exchange those adjacent positions. The resulting true word has n=2, which has signed sum at least six; the unique possible preimage is the same exchange of positions two and three. The words of these two classes are disjoint and each supply is charged once.

## A genuinely bounded exterior prefix

For k=2,3 let \(b_k=6-k\). A last actual roof point has incomparability budget at most five, of which K consumes k. In any original word at most \(5-k\) nonK labels can precede that point. If there are at least \(b_k\) nonK labels, retain the first \(b_k\) actual nonK labels as an unordered set and fix the exact ordered suffix of later nonK. Every such suffix is after all roof points. It is also after all K: each K has at most two nonK incomparables, and among the first \(b_k\ge3\) there is therefore a true successor of each K. The retained nonK set is a genuine lower ideal in \(E'\); Q is an ideal, and K is an ideal in E. Thus removing this ordered common suffix gives a bijection onto all extensions of the induced retained poset, with original comparisons preserved. Summing back only uses each such true suffix's actual completions. When fewer points exist, retain them all. We shall additionally fix any indicated relative orders of retained nonK, partitioning these genuine completions again, always with the same score within the original k,m branch.

## Two exterior K points, both incomparable to u

The score remains \(8Q_q+V\) over every subcase. If there is a retained nonK W incomparable to K2 it is unique; all other retained nonK are true K2 successors. For a fixed roof word, let
\[
\begin{aligned}
 S(n)&=(n+2)(-n^2+11n-24)/2,\\
 L(n)&=(12-3n/2)(n+1)-18,\qquad J(n)=12-3n. 
\end{aligned}\tag{2}
\]
When first nonK is at roof gap n, S is the sum of (1) with both K ahead of it: one sums over a weak pair of slots in 0,…,n, with t as the first slot and U the number of zero slots. L is the sum when K1 is early and K2 is at any fixed genuinely late slot: sum first slot 0,…,n with U=[first slot=0]. J is the point value when both K are late. These descriptions also follow directly by summing the linear expression in (1). If W comes first at j and the first K2 successor comes at d≥j, the score summed over all genuine K slots is
\[
 H(j,d)=S(j)+(d-j+1)L(j)+\epsilon\binom{d-j+2}{2}J(j),\qquad
 \epsilon=[W\parallel_P K_1]. \tag{3}
\]
There are d−j+1 late slots for K2 before its true first successor, and a weak late pair is legal exactly if W is incomparable to K1. A sole W uses d=7 as the terminal cutoff. Write \(B_h(k)=\sum_{d=h}^kS(d)\), with empty sum zero. Useful single-variable values are \(S(1..7)=(-21,-12,0,12,21,24,18)\), \(B_1=(-21,-33,-33,-21,0,24,42)\), \(B_2(2..7)=(-12,-12,0,21,45,63)\), all immediately from (2).

### No retained W

If at least three retained nonK all succeed K2, fix their genuine order D,F,G,(I). A fourth I, when present, is at the forced final slot by the exterior-prefix bound. Define h,f,g as the running maxima of the true roof predecessor ranks of D,F,G. At most one nonK is incomparable with z, so \(f\ge\mathrm{rank}(z)\). The roof point 7 has exterior budget four, and two of those are used by the K. With three retained nonK at least one actually follows 7, and with four at least two do, so \(g\ge\mathrm{rank}(7)\) in either case. For the fixed true roof word the exact signed count is
\[
 \sum_{k=f}^7(8-\max(g,k))B_h(k). \tag{4}
\]
Indeed D is inserted at d=h,…,k and F at k; G has 8−max(g,k) available roof gaps. Co-gap order is fixed and the K must precede D.

For h≥3 all terms of (4) are nonnegative. At h2,f2, if g≤6 then the k2,k3 debt is at most \(12(6+5)\) and k5,k6,k7 pay at least \(2(21+45)+63\); if g7 the literal sum is105. At h2 and f respectively 3,4,5,6 the same expression is at least 69,129,129,108 (keep k5,k6,k7 with unit coefficients, subtract at most 60 if k3 is present). At h1,f4 the sum is at least \(−4·21+2·24+42=6\) if g≤6 and is45 if g7. At h1,f≥5 it is positive. Therefore a potentially deficient word has h1,f≤3. Its first roof names are precisely r,s,z, and \(g\ge4\). As the only negative \(B_1\) terms then have coefficient at most four, while k6,k7 contribute at least \(2·24+42\) if g≤6, the debt is at most258 if f2 and at most126 if f3. The g7 amounts are better directly.

Fix the true order of the four roof points \(6,7,9,10\). Keep r before all four, and insert the genuine s<z in its actual allowed positions; the true relation \(s<_{P}9\) must be retained. If any word in this class owes, D's actual unique roof predecessor is r or s and the actual roof predecessor union of D,F lies within r,s,z and includes z. If D>s the two possible debt words start s,z,r or s,r,z, and their total debt is at most384. In the same true class take s in position2, r first, and z in positions3,4,5,6: these four legal words have h2 and f=3,4,5,6 and supply at least \(69+129+129+108=435\). If D>r, only the word starting r,s,z owes, at most126. Take s first and z in positions3 or4, giving h2 and f=3,4, and hence at least \(69+129\). In all these explicit words s is before 9; z is incomparable to all four fixed roof names. Every true roof word is counted with its own actual nonK insertions. This covers the expression (4).

When there are just two nonK successors and no W, fix their true order D,F and use \(\sum_{k=f}^7B_h(k)\). Its sole possible debt is h1,f2, owing21. The roof starts s,z,r, with D>s and genuine D,F predecessor union contained in r,s,z. The same true class just described supplies the word with s@2,z@3, having h2/f3 and reserve \(−12+21+45+63=117\). With one such point use \(B_h(7)>0\); with none use \(S(7)=18\). 

### Exact two-successor calculation with W

First suppose the retained nonK are W and two genuine successors of K2. Fix the actual order D,F of the latter. Their effective roof lower gaps are h,f with h≤f, and f≥rank(z)≥2; W's true lower gap is w. W cannot be originally above either actual successor of K2. Within this conditioned order its required position, if any, is therefore W before F or before D. Fix its actual roof gap j, and F's gap k.

If W is not required before D or F, the exact count from (2)–(3) is
\[
 (1+[j=k])B_h(\min(j,k))+\sum_{d=\max(h,j)}^k H(j,d). \tag{5}
\]
The first term counts D before W, the two F/W orders in their shared slot being legitimate; the second counts W before D. If W<F keep only k≥j and remove the extra diagonal factor. If W<D, the entire D-first term is absent and only k≥d is allowed.

For j≥2, first treat (5). If h≥3, all entries are nonnegative directly from (2)–(3): in particular j2 implies d≥3 and \(H(2,d)\ge6\). For h≤2, take h1 as the lower bound. The k=2,3 terms are nonpositive (they use \(B_1(k)=-33\); with j≤k the exceptional values are \(−69+6\epsilon,\ -30+24\epsilon,\ -54+3\epsilon\)). For k≥5 the terms are nonnegative: for j≤4 their k5 lower bounds are 9,39,39 at j2,3,4 and the further H increments are positive; the other cases use nonnegative \(B_1\) and \(H\) directly. The sum starting k=2 is the single slot polynomial
\[
 \sum_{k=2}^{j-1}B_1(k)+(9-j)B_1(j)
 +\binom{9-j}{2}S(j)+\binom{10-j}{3}L(j)
 +\epsilon\binom{11-j}{4}J(j).
\]
At j=2,…,7 its lower bounds are 21,189,189,84,39,24, using the sign of J for \(\epsilon\) (any single-term value follows from (2)). Therefore every actual terminal sum k≥f is nonnegative: f3/4 remove only nonpositive terms, f≥5 keeps nonnegative terms. For W<F when h≤2 it again suffices to take h1, and when j≤4 the removed earlier k<j terms and the removed extra diagonal \(B_1(j)\) are nonpositive; when j≥5 every remaining term is nonnegative. When h≥3 every retained term is nonnegative. For W<D the only possible negative \(H(j,d)\) at j≥2 is −3 at j=d=2. If that d is available, so is d3 where \(H(2,3)\ge6\), and its actual F multiplicity \(8-\max(f,3)\) is at least half the d2 multiplicity. This proves all j≥2 cases.

Now consider an actual roof word with w=1. W cannot then succeed z, so D succeeds z and h≥2. At j1 there is no D-first term. For \(\epsilon=1\), \(H(1,d)>0\) for d≥2 and no new debt. For \(\epsilon=0\), group the actual j1 and j2 slots in the same roof word. The sum of their W-first terms for each k is \(\sum_{d=h}^k(12d-42)\), since \(H(1,d)+H(2,d)=12d-42\). At h≥4 this is positive; at h3 the first two k3,k4 values are −6,0, and k5 already supplies 18, so the whole actual terminal sum is positive. At h2, the additional D-first term is \((1+[k=2])S(2)\); the k2,…,7 values become \(−42,-36,-30,-12,18,60\). Only full f2 can owe, at most42. In that case also use actual j3, which supplies at least189 by the preceding polynomial. If W<F or W<D, the omitted D-first terms only improve these lower bounds: in j1/2 the only potentially removed same-gap D-first term is the negative j=k=d=2 term; in auxiliary j3 with h=f=2, every removed D-first term has \(B_2(\min(3,k))=-12\), and removal of the k2 or extra k3 diagonal improves the sum. This completes the exact two-successor calculation for all actual W and F cutoffs.

### Three actual successors and W

Here four retained nonK are W and true K2 successors D,F,G in their fixed genuine relative order. Set h,f,g to the effective running-maximal real roof thresholds as before. By z's budget f≥rank(z), and by the budget of original point 7, \(g\ge\operatorname{rank}(7)\). The true last roof point forces \(w=7\) or \(g=7\): after the two K it admits at most three incomparable nonK out of four. Each restriction W<D,F,G, or none, is interpreted after fixing the true D,F,G relative order; no other W relation is possible because it is incomparable to K2.

If W is required before F, then G is the true greatest point in the conditioned retained order. In fact for each actual maximal roof point one of W,D,F,G truly succeeds it by capacity, and in this conditioned order all those names are at or below G. Therefore the final G can be removed bijectively, leaving exactly the two-successor calculation. Otherwise W and D,F are not required to be in either order. If g7 and j≤6, the fixed terminal G slot has no interaction with the W,F diagonal, so the preceding two-successor calculation applies for those j. At j7 its exact contribution is \(2\sum_{k=f}^6B_h(k)+3B_h(7)+H(7,7)\) if \(W\parallel G\); the coefficients are 1 and 2 if W is required before G. For h≤2, use h1, whose sum over k=f,…,6 is at least −63 if f≤6; at f=7 it is empty. Since \(B_1(7)=42,\ H(7,7)\ge3\), the two cases leave respectively at least 3 and 24. For h≥3 all terms are nonnegative. This also handles any auxiliary j1/2/3 group, which never interacts with G at j7.

The remaining case is w7,g<7, so W and G are not required in either order. All W are at j7. The genuine signed count is
\[
 \sum_{k=f}^6(9-\max(g,k))B_h(k)+3B_h(7)+H(7,7). \tag{6}
\]
For k≤6, G's slot has \(8-\max(g,k)\) positions; at its final position W can appear either before or after it. At k7, the orders of W relative to F,G give three D-first orders and the single W-first contribution. For h2 bound (6) below by \(192-12(7+6)=36\); h≥3 has no negative term. For h1,f≥4 use \(129-5·21=24\).

Potentially deficient words have h1,f≤3. Their actual initial three roof points are exactly r,s,z. Fix the remaining genuine four roof names' order, and use all three genuine prefixes r,s,z; s,r,z; s,z,r. They retain the real relation \(s<9\) and the actual W latest predecessor, so w7 persists; G's gap is also unchanged and in [4,6], because G's effective predecessor set includes original point 7. D's actual sole roof predecessor is r or s, and the actual D,F roof predecessor union is inside the first three and includes z. If D>s, the worst (h,f) pairs across the three words are (2,3),(1,3),(1,2); if F also requires r, it only removes a negative k2 entry. At k2,…,6 the combined \(B_h(k)\) values are then \(−33,-78,-42,21,93\), and the combined terminal reserves are at least450. The negative coefficients in (6) are at most five and the positive at least three, giving \(450-5·153+3·114=27\). If D>r, the three pairs are (1,3),(2,3),(3,3), giving k3,…,6 values \(−45,-9,54,126\) and combined terminal amount at least549, hence at least \(549-5·54>0\). Every potentially deficient word is in exactly one of these true roof classes, each participant using its own actual exterior insertions.

### At most one successor and W

With exactly one successor D, a fixed actual W gap j has count \([W\not< D]B_h(j)+\sum_{d=\max(h,j)}^7H(j,d)\). At j≥2 and h≤2 compare to h1; the lower bounds for the latter sums at j2,…,7 are 117,180,168,87,33,3 from (3), paying all \(B_1(j)\) debts. For h≥3 every actual entry pays. At w1 necessarily h≥2. If \(\epsilon=1\) j1 pays directly. Otherwise combine actual j1 and j2; the W-first sum is \(\sum_{d=h}^7(12d-42)\ge42\). At h2 it is72 and pays the only possible D-first debt, \(B_2(2)=-12\); at h≥3 there is no D-first debt. If W is the sole nonK, its literal W-first sum is \(H(j,7)\ge0\) at every actual j.

This completes k2 with both K incomparable to u. The exterior-prefix bijection ensures the same score sums across all literal suffixes and across the cases containing or not containing the genuine W.

## Three exterior K points: smallest slot under genuine upper cutoffs

When k=3, z has no remaining incomparable place in \(E'\), so every nonK genuinely follows z and n≥2. We use the following elementary conditional monotonicity. In the uniform weakly increasing triple \(0\le i\le j\le l\le M\), the expected first coordinate is \(M/4\) by symmetry of the four nonnegative parts \(i,j-i,l-j,M-l\). Restricting to \(i\le A,j\le B,l\le C\) can only reduce that expectation. Indeed, conditional on i, the pair \(j,l\) corresponds bijectively to the uniform two-element subset \(\{j,l+1\}\) of \(\{i,\ldots,M+1\}\). Give all these actual integers independent continuous priorities and choose the pair of smallest priorities. If the lower available integer i is removed, the pair stays put or replaces that smallest available integer by a larger one, and both increasing order statistics weakly increase. Thus \(\Pr(j\le B,l\le C\mid i)\) is nonincreasing in i; multiply by \([i\le A]\) to see that the conditioned law of i is the original law tilted by a nonincreasing weight. Its expectation is no larger: the covariance of the variable with that weight is nonpositive, by applying the product-of-differences identity to two independent copies. This proves the monotonicity without an external association theorem.

If m=3 use \(2Q_q+V=6-3t\) in (1). All true cutoffs are≤8; take M=8 and use \(t\le i\), whose expectation is≤2 by the lemma. If m=1 take \(5Q_q+V\), which is identically zero when i=0 and is \(9-3t\) when i≥1. Within the latter genuine conditional set subtract one from each slot; all shifted cutoffs lie in [0,8], including the original A≤8 and B,C≤9. Again the expected shifted i is≤2, so the original i is≤3 in expectation. Both signed sums are nonnegative for every fixed original retained word. Empty positive-first-slot sets contribute zero.

## Three exterior K points, exactly two incomparable to u

Use \(20Q_q+3V\) uniformly. 
Apply the genuine bounded-prefix lemma with \(b_3=3\). Continue inside each class with the **actual relative order** D,F,G of the three retained nonK fixed; this is merely conditioning on their real order, not a new relation of the original poset. If only two nonK, fix their actual order D,F. If three, G's genuine slot is forced after the full roof and both other nonK; it has no variable insertion and may be represented by this terminal position.

Fix one true seven-name roof word. The first nonK D enters at roof gap d≥h; the second F enters at k≥f with d≤k. Here h is D's true roof predecessor rank, and f is the maximum of D,F's true roof predecessor ranks; if both in the same gap their genuine conditioned D,F order is fixed. Since every nonK follows z, h≥rank(z)≥2. The roof point with original index 7 has genuine outside budget four. After the three K, it admits only one incomparable nonK; with three nonK at least two of them are above point 7, with two nonK at least one is. Thus if d≤3, D cannot follow 7 (first d roof names must be among r,s,z), so in either case F genuinely follows 7 and k≥f≥4.

For each of the two or three actual ordered nonK names, its position relative to the roof produces the genuine final cutoff of a K whose first true successor is that nonK. Consequently the coordinate upper cutoffs A≤B≤C of K1,K2,K3 are respectively entries of (d,k+1,9), according to the position of their first true successor in the fixed nonK order; a missing K3 successor when just D,F are retained gives sentinel 9. Both K1,K2 have at most one nonK incomparable and so cannot have first successor position3. The seven possible triples of these indices are 111,112,113,122,123,222,223. This is a symbolic decomposition by the role of a cutoff, not a source-case enumeration.

### One exact nested-slot formula

Temporarily use the b-zero baseline for the four initial roots. Each true completion is counted with its original full multiplicity; actual extra b slots add nonnegative \(Q_q,V\), as proved with (1). In a given retained word the genuine K placements are precisely the slot triples 0≤i≤A, i≤j≤B, j≤k'≤C. They have unit weight, including shared-slot placements because the three K have fixed true order. Put t=min(i,d); the number U of genuine positive u slots in root reinstatement is [i=0]+[j=0], since only K1,K2 are incomparable with u. The b-zero root reinstatement gives \(Q_q=1-3U, V=4-3t+6U\). Thus its signed \(20Q_q+3V\) count at each triple is \(32-9\min(i,d)-42([i=0]+[j=0])\). Sum out k', then i:
\[
 {\cal F}_d(A,B,C)=\sum_{j=0}^B(C+1-j)\left[L_d(\min(A,j))-42[j=0]\right],\qquad
 L_d(x)=32x-10-9\left(\binom{\min(x,d)+1}{2}+d(x-d)_+\right).
\]
Write \(S_d={\cal F}_d(d,d,d)\), \(P_d=\sum_{j=0}^d(L_d(j)-42[j=0])\), \(l_d=L_d(d)\), \(c_d=32-9d\). On \(d=2,\ldots,7\) direct evaluation of the quadratic and its elementary sums gives
\[
 S=(-103,-83,-35,28,84,102),\quad
 P=(-12,20,48,63,56,18),\quad
 l=(27,32,28,15,-7,-38),\quad c=(14,5,-4,-13,-22,-31).
\]
These are single variable scalar polynomial values, not verification of posets or full assignments. With \(p=k+1-d\), the six other forms are
\[
\begin{array}{c|l}
112&S_d+pP_d\\
113&S_d+(9-d)P_d\\
122&112+l_d\binom{p+1}{2}\\
123&113+l_d\sum_{v=1}^p(10-d-v)\\
222&122+c_d\binom{p+2}{3}\\
223&113+\sum_{v=1}^p(10-d-v)(l_d+c_d v).
\end{array}
\]
They follow by inserting the additional j terms and using \(L_d(d+v)=l_d+c_d v\).

### Six nonconstant-cutoff forms

For 112 and h≥4 every term is positive. If h≤3 then f≥4. At h2, summing d=2,…,k for k=4,5,6,7 gives respectively −169,−22,237,532 by the first displayed linear formula. Their every terminal sum is positive. If h3, removing the negative d2 term only increases each sum. For 113, d≥3 entries are positive; any d2 entry necessarily has k≥4, and within the same k row, d3 and d4 give 37+205, paying the d2 debt187. Thus these forms both close with a common true k sum.

For 122 and d≤5 the formula is increasing in p (for d2 its step is −12+(p+1)27>0). At d2,3 check the genuine lowest k=4, giving 23,53; at d4,5 the genuine minimum p=1 gives 41,106. At d6 it is concave with possible p between1 and2, whose endpoint values are 133,175. At d7 the only value is 82. For 123 and d≤5 the added terms are positive; its minimum at p=1 is already positive, including d2 where −187+7·27=2. For d6,7 use the largest allowed p (the added terms are negative), giving 217,62.

For 222 the c term is nonnegative at d2,3, so reuse 122. At d4,5,6 group the correction into
\[
 \binom{p+1}{2}\left(l_d+\frac{c_d(p+2)}3\right).
\]
At d4 its parentheses are at least20; at d5 the correction is at least −40; at d6 at least −109; the common S_d+pP_d more than pays these (p≥1). At d7 the exact result is51. For 223 again d2,3 are positive by 123. At d4 all added terms beyond 113 are positive because p≤4 and \(28-4v\ge12\). At d5 the only possible negative terms cost at most \(3·11+2·24=81\) against baseline280. At d6 the two cost at most \(3·29+2·51=189\) against baseline252. At d7 the exact result is \(138-2·69=0\), which is sufficient under the original strict-majority contradiction. All are direct finite-degree inequalities; no assumption that additional conditioned states have equal full extension weight.

### The 111 form: genuine z insertion supplies the low part

A fixed roof word contributes
\[
 \sum_{k=f}^7\sum_{d=h}^k S_d .
\]
Using the displayed six values of S, its possibly negative words have h2 or h3. If any is negative then the actual first h roof names are within r,s,z; the true roof predecessors of D are contained there and include z. Point 7 is absent from that triple and F actually succeeds it as above.

Fix the actual roof word with z deleted. Only reinsert genuine z (all other roof comparisons stay fixed, including true s<9). The true roof point z is maximal and its only actual roof predecessor is s, so all slots after s are legal. A class with a potential debt therefore has either s first or r,s first in the z-deleted word. If s first, z can have rank2 through7; if r,s first, it can have rank3 through7. When z has rank≥4, h equals that rank because the other possible required predecessor r is then earlier. When z rank2/3 we have h in {2,3}, possibly h=3 at z@2 if D also requires r. For these two ranks the effective f is ≥4. The lower bounds, by rank2 through7, are respectively
\[
 -530,\ -118,\ 179,\ 214,\ 186,\ 102.
\]
For explicit arithmetic these are the least terminal sums using \(S=(-103,-83,-35,28,84,102)\), with h2/3 requiring f≥4 and with h=4,5,6,7 requiring simply f≥h. For h2,f=4 the sum is −530, and the terminal cutoffs f=5,6,7 remove negative terms or improve it; for h3,f=4 the sum is −118 and the later cutoffs improve it. For h≥4, the k partial sum first increases (in the h4 row it may start negative) and its least terminal total is bounded below by the final k7 amount; these are the four listed positive numbers. If z@2 actually has h3 its displayed pessimistic bound remains valid. The two negative allowances and four positive reserves add to 33. If z@2 is unavailable, only its negative allowance disappears. Every potentially deficient roof word belongs to exactly one such real class; all others pay independently. This is a true retained-word comparison with the same other six roof labels and not a change of q,v0 score.

### One or zero nonK

With one nonK, put d for its actual insertion gap and h≥rank(z) for its lower cutoff. Any K before this point has upper cutoff d; any K incomparable to it has sentinel8. For zero, one, or two coordinates constrained to d, the score agrees with 222,122,112, respectively, at the same d and k=7. The first two are already nonnegative. For 112 only d2 can owe and if h2 the same actual sum over d≥2 gives \(-175+17+157+217+196+120=532>0\); h≥3 is termwise positive. If all three cutoffs are d, the only possibly negative first cutoff is h2, with sum −7; then the true roof predecessors of the one nonK are s,z. In the same actual z-deleted roof word, delaying z from rank2 to rank3 gives h3 with reserve96, and no other rank in that class owes. With zero nonK the raw score per true roof word is \(S_7=102\).


## Conclusion

All actual possibilities \(1\le m\le k\le3\) have nonnegative signed count for a fixed positive combination of the two original inverse excesses, after reinstating every genuine positive b slot. This contradicts both prescribed strict majority comparisons. Nothing in the proof uses which of the other majority comparisons occurs. The hypotheses are the actual fixed induced lower ideal and real width/D9, not a cutoff read from one sampled fiber.

Source boundary: the native row is records[984] (cid 985), with the exact literal masks at the head of this proof. Only its three genuine marked references with this ideal and the original fixed pair q,v0 are intended; do not infer the other four two-root-family keys or any broader width-four rate from this manuscript. The source join and proof-grade update are separate.


## Frozen source coverage

Theorem scope is the actual marked 11-point lower ideal with masks (0,0,1,1,7,7,23,23,39,119,215). Width at most four and degree-nine are real hypotheses; both original comparisons b≺u and u≺v cannot simultaneously have probability strictly above 2/3. The fixed weights are chosen by an invariant of the original poset ((k,m)); not by a word or restored block. In particular s<9 is retained on each reinsertion. Independent review checked the precise entrance and all six actual branches.

Pinned source packet SHA-256 `31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1`. Phase 0 native records[984] is cid 985, with actual ri 1,2,3; all three original sign obligations are mode 0. Regenerating the frozen index verifies 52,234 canonical keys (60,238 occurrences; digest `277fbf6032807f788542e57c95555199a7b04ea7348173e58ea297f598c30d64`). The three matching canonical records have singleton aliases and digest `0b6425297f2194ee3d4930789efa065c45fbcddf25075e11f88d9160a3141150` (one compact JSON record per LF):

```jsonl
{"family":"v_first","key":[0,[0,1,2,3],[0,0,1,1,7,7,23,23,39,119,215],0],"sources":[[0,985,1,[0,0,1,1,7,7,23,23,39,119,215],[0,1,2,3,4,5,6,7,8,9,10],0,[[1,1],[4,1],[11,1],[15,2],[18,1],[22,1]]]]}
{"family":"v_first","key":[0,[0,1,2,3],[0,0,1,1,7,7,23,23,39,215,119],0],"sources":[[0,985,2,[0,0,1,1,7,7,23,23,39,119,215],[0,1,2,3,4,5,6,7,8,10,9],0,[[4,1],[11,1],[22,1]]]]}
{"family":"v_first","key":[0,[0,1,2,3],[0,0,1,1,7,7,23,23,215,39,119],0],"sources":[[0,985,3,[0,0,1,1,7,7,23,23,39,119,215],[0,1,2,3,4,5,6,7,10,8,9],0,[[4,1],[21,1]]]]}
```

## Width-free lift under D9 by conditioning on the actual K order

### Statement

Let \(P\) be a finite poset of maximum incomparability degree at most nine, with the fixed lower ideal \(Q\) on eleven physical marks
\[
(a,b,u,v,r,s,6,7,z,9,10),\qquad
(0,0,1,1,7,7,23,23,39,119,215)
\]
as complete strict predecessor masks, in zero-based physical order. There is no ambient width hypothesis. In the original uniform linear-extension law it is impossible that both \(\Pr(b\prec u)>2/3\) and \(\Pr(u\prec v)>2/3\). The fixed inverse comparisons will always be \(U=[u\prec b]\), \(V=[v\prec u]\), with signed raw masses
\[
Q_U=3N(U)-N,\qquad Q_V=3N(V)-N,\qquad N=|{\cal L}(P)|.
\]
No endpoint, comparison or price is chosen from a sampled extension.

Write \(R=Q\setminus\{a,b,u,v\}\) for the roof, \(K\) for the exterior labels with no roof ancestor, and \(G=(P\setminus Q)\setminus K\). Because \(Q\) is a true lower ideal, no exterior can precede a roof label, so \(K\) is equivalently the set of exterior labels incomparable with every roof label. Each G point succeeds some actual roof label, and therefore succeeds \(a,b,u\). The point v has exactly nine incomparables in the marked Q, so every exterior point genuinely succeeds v. Also \(K\) is a true lower ideal in the induced exterior poset: an exterior predecessor of a \(K\) point cannot have a roof ancestor. The genuine exterior incomparability allowance of \(z\) is three in the marked Q, so \(k=|K|\le3\). Let \(m\) be the number of points of the **original** \(K\) incomparable with \(u\). Since \(Q\) is an ideal, every other \(K\) point is above u.

If \(m=0\), every successor of b is already a successor of u. In a word with \(b\prec u\), exchange the named b,u positions if a is not between them; otherwise replace the physical positions \(b,a,u\) by \(a,u,b\). Both operations are legal: u's only strict predecessor is a, a is a true minimum, and no strict successor of b can be crossed before u. Each operation has at most one preimage within its own case. Thus \(N(b\prec u)\le2N(u\prec b)\), which gives \(Q_U\ge0\). This single original argument handles \(k=0\) as well.

### Partition and price selection before any word

For \(m>0\), choose the following bank solely by the invariant \((k,m)\) of the original \(P\):
\[
\begin{array}{c|c|l}
k&m&\text{fixed raw bank}\\\hline
1&1&11Q_U+Q_V\\
2&1,2&8Q_U+Q_V\\
3&1&5Q_U+Q_V\\
3&2&20Q_U+3Q_V\\
3&3&2Q_U+Q_V.
\end{array}
\]
Partition the original extensions by the actual internal word \(\pi\in{\cal L}(P[K])\). In the given class, adjoin the chain edges of \(\pi\) within K and take transitive closure to make \(P_\pi\). Exactly the original words in this class extend \(P_\pi\); hence raw masses of the same original events add over the classes, with their actual original multiplicities. No conditional majority is asserted. This operation only turns incomparabilities into comparisons, so D9 continues to hold. It does not change the full ideal Q: there is no exterior-to-Q path. Nor does it create a roof ancestor of any K point, because no path into \(K\) from another exterior label can enter from \(G\); both the original exterior ideal property and the new edges, all inside K, preserve this. All existing G roof ancestors remain. Thus the topological objects R,K,G are genuine and unchanged in each class.

In \(P_\pi\) the actual missing-u points of K are exactly the initial \(\pi\) labels before the first **originally** u-supported point; write their number \(m'\). Any originally supported point passes \(u\) to all later K. Conversely a new path from u to a K point can first enter the chain only through an originally supported K point: a route via G into K is impossible and no new Q edge was added. Thus \(0\le m'\le m\) with the complete list of possible nonmatching values being
\[
(k,m,m')=(2,1,0),\ (3,1,0),\ (3,2,0),\ (3,2,1).
\]
For \(k=1\) or \(m=k\) there is no nonmatch.

### Precise use of the published chain proof

Use the chain-domain calculations of [D9 W4 Native #984: two fixed comparisons](https://github.com/YinzhuCheng/one-third-two-thirds/blob/e565966706bb34623c2500c16f15cafcac30f7d4/research/d9/D9_W4_NATIVE984_TWO_FIXED_COMPARISONS_PAPER_2026-12-12.md), pinned audited blob \(4a970b4cc6de965a66b4c5f375a85495f49774e4\). The dependency is its score nonnegativity proof on a **genuine K chain**, not its outer contradiction phrased for width four. More precisely:
- “The genuine exterior entrance” uses ambient width only for the step chaining K via the actual roof antichain \(\{6,7,z\}\). The original direct exchange there is only used to avoid \(m=0\) in the remaining cases; its conclusion is not a conditional-majority hypothesis for the ensuing score calculations.
- “Root reinstatement and genuine insertion laws” uses only the true ideal, \(v\) below every exterior, the roof and G above b,u, the initial \(m'\) missing-u points of a true K chain, and the actual cutoff/degree bounds. The genuine positive-b contributions remain valid.
- The single-K, two-K mixed, and two-K all-missing sections give the banks \(11Q_U+Q_V\) and \(8Q_U+Q_V\) when applicable, using the actual roof budgets and literal nonK order, not ambient width.
- “A genuinely bounded exterior prefix” uses only the actual last roof point's available degree budget (at most five), consumption by K, and the actual K-to-G bounds: at most one missed G when a K point misses u, and at most two otherwise. Its suffix argument does not require width.
- The three-K all-missing and one-missing sections use the nested true slots and the minimum-coordinate argument; their banks are \(2Q_U+Q_V\), \(5Q_U+Q_V\). The separate three-K/two-missing calculation uses \(20Q_U+3Q_V\), including the native roof compensation: every G genuinely follows z after K uses z's three exterior allowances; predecessor relations, including \(s<9\), are never weakened in a roof-word reinsertion.

All of these hypotheses hold in \(P_\pi\). For \(m'=m\) the selected original bank is exactly the bank whose nonnegativity is proved by those chain calculations. We only need the nonmatching overlaps below, using the same original bank.

### Common head-reinstatement formula in every true K-chain class

Hold an actual roof/G word after deleting the heads and K. Let n count the leading roof names before its first G, with n=7 if no G. The true K slots are weakly increasing and have only genuine upper cutoffs after deleting heads, since \(K\) is an exterior ideal and no roof predecessor restricts it. Fix one such actual K-slot restoration. Let \(t\) be the number of leading roof names before the first genuine exterior in the resulting word, so \(t=\min(i_1,n)\) if \(i_1\) is the first K slot. Let \(h\) be the number of initial missing-u K names at the zero gap; \(h\) is the number of genuine positive u placements with b in the zero gap. For b in the zero gap the true contribution is
\[
Q_U=1-3h,\qquad Q_V=4-3t+6h. \tag{1}
\]
Indeed, with all heads at zero there are eight real orders with \(a\prec u,v\), three U hits and four V hits. Each of the t genuine positive v gaps yields three head orders, with one U hit and no V hit; each of the h genuine positive u gaps yields three, with no U hit and three V hits. These are exhaustive: v precedes every exterior and u precedes the roof, G and the supported terminal part of K.

With b in a genuine positive gap, the earlier retained points are initial K (no roof or G can be earlier than b); a,v must be zero, since v precedes all exterior. With u at zero there are two actual head orders contributing \((4,1)\) to \((Q_U,Q_V)\). An allowed positive u before b contributes \((2,2)\), at b's gap the two allowed same-gap orders contribute \((1,4)\), and after b it contributes \((-1,2)\). The same-gap statement concerns allowed orders; when b and u are incomparable both are real, as here. There are at most k≤3 positive u gaps. Thus every literal positive b gap adds nonnegative \(Q_U,Q_V\) on aggregate, and every bank in the price table preserves this. Only (1) needs to be controlled below.

### The m′=0 overlaps

If \(m'=0\), \(h=0\) in (1). All actual K-slot upper cutoffs are at most 9: each supported K point is incomparable with the seven roof labels and at most two genuine G labels; before its first successor in the held word there can only be such incomparable labels. The terminal case obeys the same count. For the uniform weak ordered k-tuple in \(\{0,\dots,9\}\), the first slot has mean \(9/(k+1)\), because the k+1 spacings are uniform over nonnegative integer compositions of 9. Imposing genuine upper cutoffs on the coordinates cannot increase that mean. To see this, condition on the first coordinate \(s\). The remaining k−1 weak ordered coordinates, after adding offsets \(0,\dots,k-2\), are a uniform \((k-1)\)-subset of \(\{s,\dots,9+k-2\}\). Give the available integers independent priorities and choose the k−1 smallest-priority integers. Removing the smallest available integer either does not change the chosen subset, or replaces that integer by a larger point, so the resulting ordered coordinates are componentwise nondecreasing as s increases. The acceptance probability of all remaining upper cutoffs is thus nonincreasing in s. Including the first upper cutoff continues to give a nonincreasing tilt. The covariance inequality implies the conditional mean cannot increase. This works for any actual nested cutoffs (and, equivalently, their suffix minima).

In the true held family \(t=\min(i_1,n)\le i_1\). Thus \(8Q_U+Q_V=12-3t\) averages at least \(12-3\cdot3=3\) for k=2. For k=3 the bank \(5Q_U+Q_V=9-3t\) averages at least \(9/4\); the bank \(20Q_U+3Q_V=32-9t\) averages at least \(47/4\). These are true per-held-family averages with their own restorations; multiplying back the nonzero number of actual tuples gives the corresponding raw sum. Add the positive b-gap terms as above.

### The k=3, m=2, m′=1 overlap

Keep \(20Q_U+3Q_V\), rather than choosing the k=3 one-missing bank anew in this class. Because \(z\) spends its entire exterior allowance on the three K points, every G is genuinely above z; since \(s<z\), \(n\ge2\) (including n=7 if no G). The true weak three-slot restorations satisfy
\[
0\le i\le A,\quad i\le j\le B,\quad j\le l\le C,\qquad
n\le A\le B\le C\le9.
\]
The relation \(n\le A\) is because no K is comparable with any roof point; the increasing actual upper cutoffs come from the true K chain. Only its first member can lack u, so \(h=[i=0]\) and the b-zero form is
\[
32-9\min(i,n)-42[i=0].
\]
For fixed j and \(M=\min(A,j)\), summing over i has lower bound
\[
F(M)=32M-10-\frac92M(M+1),
\]
because \(\min(i,n)\le i\). The multiplicity for this true j from the final slot is \(C+1-j\). At \(j=0,1\) the values are \(-10,13\). For \(2\le j\le9\), \(2\le M\le j\), so concavity gives minimum at least \(\min(F(2),F(j))\). These fixed scalar values in order \(j=2,\dots,9\) are
\[
27,\ 27,\ 27,\ 15,\ -7,\ -38,\ -78,\ -127 .
\]
The first three j terms contribute at least \(30C-37>0\), and all subsequent terms through j=5 are nonnegative. If a negative tail exists (\(B\ge6\)), the positive subtotal through 5 is \(99C-232\). At C=6 this is 362 against at most 7; at C≥7 it is at least 461. The latter against the worst possible tail at C=9 (all j=6,7,8,9) is at most \(4\cdot7+3\cdot38+2\cdot78+127=425\). Thus the overlap is strictly positive without a scan over profiles or using an untrue conditional majority. Reinstating all actual positive b gaps cannot hurt.

### Summing and source boundary

For every actual \(\pi\) the **same original** bank in the table is nonnegative, by the pinned genuine-chain calculations if \(m'=m\) and by the above two overlap arguments otherwise. Raw signed masses add across the disjoint \(\pi\) classes; the original full law therefore has a nonnegative bank. Both desired strict original forward majorities would give both inverse signed masses negative, impossible for these positive weights. Width has not been used anywhere in the lift; D9 and the exact genuine ideal are retained.

The exact mixed nonchain width-five control appends physical masks \((11,2059,15,14639)\) to Q. The missing-u pair is a true chain, the supported K is incomparable with both, and the last point truly succeeds all K and z. Independently replayed exact original counts are
\[
(Z,N(U),N(V),N(b\prec a))=(843177,286476,297909,239171),
\]
with score \(20Q_U+3Q_V=476670\). This is a control, not a source assertion.

For W5 source application, independently verify at each actual literal alias: phase/mode and canonical entrance are those intended, the full original marked labels realize this exact true lower ideal and mask role mapping, and the literal original reference requires **both physical forward comparisons \(b\prec u\), \(u\prec v\)**. Check all complete aliases per key and keep their true identities; do not infer orientation from a width-four homonym or from name permutations alone. The width-four pinned file lists its own cid985 phase-zero mode-zero ri1,ri2,ri3 references; that is not a W5 alias anti-join. No grade or source count is asserted here.

### Optional distinct bank, not used in the umbrella

The separately checked thin W5 branch with original \(K=\{x,y\}\), \(x\parallel y\) and both missing u, both \(>b,v\), admits \(6Q_U+Q_V\ge0\) by the native roof/gap donor proof. Its bare \(+(11,11)\) calibration has equality for that price (\(Q_U=1638,Q_V=-9828\)). That is an independently useful sharper fixed bank for that geometric subcase, not a replacement for \(8Q_U+Q_V\) inside this width-free conditioning argument and not a second ledger credit.
