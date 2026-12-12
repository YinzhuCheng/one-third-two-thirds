# Native #1092/#1099: exactly three exterior nonK names, all W positions together

This is a paper proof of the late-W subfamily **after** simultaneously paying the boundary states with W earlier. It does not prove positivity for the late-W part alone. It has no fourth variable nonK name and gives no whole-key credit.

## Precise entrance and disjoint original partition

Let P have width four and incomparable degree at most nine, with a true lower ideal of masks (0,0,1,1,7,7,23,39,87,183,343) or (0,0,1,1,7,7,23,39,87,247,343), using the original labels a,b,u,v,r,s then 6,7,8,9,10. These are native 085 phase-0 records[1092], [1099] (zero-based) and the original fixed inverse events on all literal references are \(q=[u\prec b]\), \(v_0=[v\prec u]\). The seven roof names form two actual chains (r,6,8,10),(s,7,9), with the genuine cross relation r<9 or 6<9. The actual exterior points incomparable with the entire roof form a set K; assume for this subfamily that it is a two-name true chain K1<K2, both incomparable to u. There are exactly three other true exterior points (the nonK points). One is W, the genuine unique one incomparable to K2, and two are actual K2 successors. In this theorem W is incomparable to each of these two successor points. (If W is a true predecessor of either, there are no late-W words and the first-two theorem applies separately.)

The original distribution is uniform over complete extensions. Disjointly partition by the actual relative order of the two K2 successors, naming them D then F in each such part, and by the actual full roof order. **Do not partition by W's relative position for the inequality:** all three legitimate W positions are counted in one inner sum. If D,F are already comparable, use their genuine order alone; otherwise the two literal orders give disjoint original classes. Every roof order obeys the actual cross relation; no two such orders are assigned equal normalized probability. The proof is nonnegative in unnormalized true counts on each of these complete classes, hence sums to the full P. The same conclusion extends when any other exterior points form an actual terminal set, all genuinely above every retained name, so that their real ordered word is an exact common suffix and the counts factor by its original number of extensions. A fourth name with a variable earlier slot is not such a suffix.

## Root and K counts

The named root v is saturated in the marked ideal, so it is below all actual exterior names. Every roof point is above a,b,u; every nonK has a roof ancestor and so also lies above those three roots. After deleting the four roots, let t count the initial roof points and U count the legitimate positive u slots with b held in slot zero. The original root-completion count in this part is \(8+3t+3U\); its raw excesses \(Q_q=3N_q-Z,\ V=3N_{v_0}-Z\) are
\[
   Q_q=1-3U,\qquad V=4-3t+6U.
\]
Indeed the four-root common zero slot contributes eight orders (three q, four v0); each actual positive v slot contributes three orders (one q, no v0); each actual positive u slot contributes three orders (no q, all v0). An additional legitimate positive b slot adds nonnegative Qq,V: with u in zero it adds (4,1); with u positive earlier, tied, or later than b it adds respectively (2,2), (1,4), or (-1,2), and there are at most two positive u slots here. Thus the b-zero sum suffices for the fixed comparison inequality \(8Q_q+V\ge0\).

The actual K chain has a unique order in a common slot, so each legitimate weak pair of slots carries its full genuine count once. Use the following b-zero signed kernels:
\[
\begin{split}
 S(n)&=(n+2)(-n^2+11n-24)/2,\\
 L(n)&=(12-3n/2)(n+1)-18,\qquad J(n)=12-3n,\\
 H(j,d)&=S(j)+(d-j+1)L(j)+\epsilon\binom{d-j+2}{2}J(j),\quad
 \epsilon=[W\parallel_P K_1].
\end{split}
\]
Here S(n) is the sum over both K before the first nonK when that point is at roof gap n, L(n) is the sum where only K1 is early with the second at one available later slot, and J(n) is the value when both K are late in specified order. These are obtained by summing \(12-3t-18U\), with t the first K slot when it is early and U the number of leading K in slot zero. If W comes first at j and D at d≥j, the genuine late K2 slots are exactly the d−j+1 positions after W and before the real successor D; a late pair is possible precisely for \(\epsilon=1\). That gives H, retaining the exact same-slot order and factor. If D comes before W, both K are necessarily before D; W's extra ancestry causes no clipping of those K slots. Hence S suffices in D-first words.

## Common terminal gap, then full true contraction

Fix a real roof word. Let h be D's actual lower roof gap, w W's actual lower gap, and f the maximum of D,F's lower gaps; all are at least1, and f≥h. Denote \(B_h(k)=\sum_{d=h}^k S(d)\), zero if k<h. On the common last gap k of the three named nonK, the exact contracted score is zero if k<max(f,w) and otherwise
\[
 A(k)=
 \underbrace{\sum_{b=f}^k B_h(b)}_{D\prec F\prec W}
 +\underbrace{\sum_{j=w}^k B_h(j)}_{D\prec W\prec F}
 +\underbrace{\sum_{j=w}^k\sum_{d=\max(h,j)}^k H(j,d)}_{W\prec D\prec F}.
\]
For the first term an actual F gap b has D gaps d=h,…,b; for the second W is at j and F at k; the third uses the real first W cutoff through D. Common-gap ties have the indicated named order fixed, and are recognized once under each legitimate relative order, never multiplied a second time. These formulas are valid because the roof belongs to a true lower ideal, so every exterior condition on roof gaps is a genuine lower threshold, and because W has no actual relation with D or F. The target is the **sum** over k of this signed quantity on the real orthant, not a bound chosen at any W state.

A convenient regrouping for proving that sum is to fix F's actual gap k instead and write it as the sum over j≥w of
\[
 C_{jk}=(1+[j=k])B_h(\min(j,k))
      +\sum_{d=\max(h,j)}^k H(j,d),
 \qquad k\ge f.
\]
The two terms are D-first (W and F can have two real orders only if their actual gap agrees) and W-first. This is the same actual count as \(\sum A(k)\), by a change of summation order only; it permits no shared state to use a completion from a different roof word.

### True lower bound for each fixed roof word

For h≥3, \(B_h\ge0\). At j≥2 and d≥h, H is nonnegative; the only negative at j≥2 would be j=d=2 with \(\epsilon=0\), which is excluded. If w=1 and \(\epsilon=1\), j1 also has positive H for d≥3. If w=1 and \(\epsilon=0\), combine the actual j1,j2 terms (both allowed): for k≥f≥h the D-first portion there is zero, and the H sum is \(\sum_{d=h}^k(12d-42)\). At h≥4 it is nonnegative; at h3 the k3,k4,k5 values are −6,0,18 and then nondecreasing. Thus the genuine terminal sum over k≥f is nonnegative. If h=2, compare with h1: deleting d1 removes only negative S1 and, when it occurs, negative H(1,1). No positive term is deleted. So it suffices to use h1 in what follows.

In h1, the anchor partial sums are \(B_1=(-21,-33,-33,-21,0,24,42)\). For each fixed F gap k=1,2 the full j sum is nonpositive: if j>k use B1(k); the possible j≤k entries follow from H(1,1)≤−9, H(1,1)+H(1,2)≤3, H(2,2)≤3. At k3, j2 and j3 give respectively at most −6 and −51 (use H(2,2)+H(2,3)≤27 and H(3,3)≤15); any j≥4 has −33. Only j1 can give a positive amount, at most24, and if it is allowed, so is j4 and its −33 pays it. Thus if f≤4, the total starting at f is at least the f1 total.

For k≥5 every j≥2 term is nonnegative. For j2,3,4 this follows from their k5 lower bounds 9,39,39 and positive subsequent H increments; at j≥5 it follows directly from \(B_1(j)\ge0\) and H≥0. If j1 is present it has nonnegative contribution when \(\epsilon=1\). When \(\epsilon=0\), its k5,k6,k7 values are −81,−84,−84, from the H1 row. The very same sum over actual j includes j2,3,4; at k5 their bounds \(9+39+39\) pay, at k6 \(42+87\) from j2,3 pay, and at k7 the j2 bound84 already pays. Hence any f≥5 total is nonnegative.

It remains to evaluate f1 with h1. Sum each C_{jk} over all k at the same fixed genuine W gap j. The elementary scalar polynomial is
\[
 \sum_{k=1}^{j-1} B_1(k)+(9-j)B_1(j)
     +\binom{9-j}{2}S(j)+\binom{10-j}{3}L(j)
     +\epsilon\binom{11-j}{4}J(j).
\]
The first two terms count the D-first prefix and the diagonal; the binomial coefficients sum the H contributions over real d and k. Substitution of (S,L,J) gives, from j1 through7, \((-504,0,168,168,108,48,12)\) for \(\epsilon=0\) and \((1386,756,378,168,63,18,3)\) for \(\epsilon=1\). Every terminal sum starting at actual w is nonnegative; the only negative entry in the first list is exactly paid by the full remaining list if w=1. This uses a fixed one-variable polynomial, not a test on different posets or arbitrary weights. All cases therefore satisfy the same \(8Q_q+V\ge0\) after reinstating any genuine positive b slots. The original two strict majority directions consequently cannot simultaneously hold in this subfamily.

## Why W-third alone is false

Append masks (11,2059,175,6175,22559), denoting K1,K2,W,D,F in that order. This is genuine D9 max9 and width4: \(\{K_1,W,9,10\}\) is an antichain and (a,u,r,6,8,10),(b,s,7,9),(v,K1,K2,D,F),(W) is a four-chain cover. W's actual roof ancestors are s,7, and it is incomparable with both K and D,F. D<F are genuine K2 successors and their only actual roof ancestor is r. Counting complete literal extensions with exact ideal-frontier counts gives:

| Source | True order of nonK | Z | Nq | Nv | 8Qq+V |
|---|---|---:|---:|---:|---:|
| #1092 | D,F,W | 288753 | 93649 | 116016 | −3153 |
| #1092 | D,W,F | 238659 | 78081 | 92496 | 3501 |
| #1092 | W,D,F | 342063 | 115475 | 111048 | 25977 |
| #1099 | D,F,W | 262671 | 85169 | 105609 | −3156 |
| #1099 | D,W,F | 213657 | 69921 | 82659 | 3168 |
| #1099 | W,D,F | 293277 | 99035 | 94662 | 21333 |

Equivalently these counts are obtained by enumerating actual roof ideals with the source cross gate, the three true exterior order states in the displayed formulas, and the explicit root counts. The late-W class genuinely owes even after every roof word is included. It is the finite sharing of actual W order states, not the availability of a lower bound on asymptotic tensor rank, that cures the deficit. This table is a countercontrol only, not an input to the proof.

## Audit boundary

Independent review checked the three real named orders, tied-slot reindexing, the small-gap compensation including h≥3, and both true late-W countercontrols. The result is paper for this subfamily. The extension to a common terminal ordinal-sum tail is valid; the proof does not cover any fourth variable external element or count either whole native key as paper.
