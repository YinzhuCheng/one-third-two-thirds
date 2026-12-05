# W625: a fixed rank-window anchor in nonmodule exclusive sets

**Result.** The least-exclusive alternate rule extends past four even when the genuine exclusive set is branched and not a module. The new guard is a bounded true rank window for one fixed exclusive label, with exact original full-word weight. For an abstract exclusive set of size at most seven, if a true least exists and one other fixed exclusive is structurally among the first three, a fixed balanced pair is guaranteed. Genuine three-direct Δ9 has the narrower native size bound six. A real width4 Δ9 control with five exclusive labels, a genuine extra lower test and an immediate fork makes both the least and an arbitrary fork child fail; the rank-window child balances. Not an overall conjecture counterexample or source-grade change.

## 1. Original depth law implies a useful stationary rank bound

Take true incomparable u,v with the same entire strict downset (D) and (U(u)=C\cup S, U(v)=C) with (S\cap C=\varnothing). Write (m=|S|). Let (A) count original full words with (v<u), (p_0=A/N). W623/W624's stable rotation maps every original u<v by moving the occupied u, the original prefix of exclusive labels before v, and v to v,u, then that exclusive prefix stably. Every width-k inverse is unique if legal and is legal exactly when (i) each moved exclusive's actual stationary predecessors remain earlier and (ii) the shared strict uppers are after its last moved site, the new v location. These tests nest with k, including k0 always. If (A_k) counts true target words admitting the k-inverse, then (A=A₀≥A₁≥⋯≥Aₘ) and (N=A+\sum_{k=0}^{m} A_k). Equivalently, a target (τ) with maximal true inverse depth (dτ) and actual rank (rτ(x)) of a fixed (x∈S) contributes exactly
[
1+\min(dτ+1,rτ(x))
]
whole words to v<x (its target plus inverse widths k smaller than that rank). Every original word appears once; the rank is not replaced by a uniform reduced leaf draw.

If the fixed x has a true internal rank window (L≤rτ(x)≤R) in those targets, immediately
[
\frac{L+1}{m+2}\;\le\;\Pr(v<x)\;\le\;(R+1)p_0.
]
Indeed the lower numerator includes (A+\sum_{k=0}^{L-1}A_k), the first (L+1) terms of the very same nonincreasing denominator list, and this prefix average is no smaller than the full average. For the upper bound each original target contributes at most (R+1). An unconditional **structural**, tape-independent sufficient window is
[
L=1+|D_S(x)|,qquad R=m-|U_S(x)|,
]
counting genuine strict S-predecessors and successors only. More restrictive exact target windows also work. Thus whenever (3(L+1)≥m+2) and ((R+1)p_0≤2/3), the single globally fixed comparison v,x is balanced. Actual ambient label degrees, windows and the original entire probability weights are the data; no per-exterior pair decision.

## 2. If the actual exclusive set has a least member

For genuine least e∈S, the exact whole-word involution swaps u,v in
({v<u}\leftrightarrow\{u<v<e}).
All exclusive uppers follow e or are e, hence actually after both roots in these words. Thus (P(v<e)=2p_0). The primary pair has (P(u<v)\ge1/2); if it fails, (p_0<1/3). If (p_0≥1/6), use the fixed least e. If (p_0<1/6), that least truly fails; still any fixed x with (R≤3) and (3(L+1)≥m+2) balances by §1 (upper strictly below 2/3). This is a sufficient choice based once on the whole law, not selected per E. The familiar m≤4 least case follows because (p_0≥1/(m+2)≥1/6), directly from the same inverse table; a chain is not needed there.

For genuine three-direct free-b Δ9, v is already incomparable with the distinct genuine labels u,w,b, and with all m exclusives, so (m≤6). Every x≠e belongs to a true strict successor of e, so L≥2. Therefore a fixed x≠e with internal rank always ≤3 suffices for the second case. A useful branched version is: x genuinely covers e within S and is incomparable to at most one other S label (equivalently in this situation it has at least m−3 real S-successors). Such x may physically occupy rank2 **or** rank3, and its external predecessor/successor sets may differ from the other branches. This is not the pure two-chain module W624 or the fixed second label of a strict exclusive chain. The rank bound is deliberately not inferred merely from x being a child of e.

## 3. Original nonmodule degree-nine boundary with five exclusive points

Take true labels ((a,b,u,v,w,e,x,y,r,s,T)) and full closed predecessor masks
[
(0,0,1,1,1,5,37,53,101,357,1023).
]
a is genuinely below all except global minimum b, whose only upper is T. u,v,w have their exact common strict lower set {a}. The genuine strict exclusive set is (S=\{e,x,y,r,s\}): e below everything in S, and the remainder is the actual chain (x<r<s) incomparable to y. The real input w<y is an additional **external lower test on y** absent from x,e,r,s. It makes S not a module; neither common-arm purity nor uniform permutation weights on the exclusive labels are available. x has actual rank2 or3 (depending on y), whereas fellow fork child y can have rank5. Actual degree vector (1,9,3,8,7,3,4,5,4,4,0). Width4 by antichain {b,u,v,w} and the true chains (a,u,e,x,r,s,T), (w,y), with v,b singleton.

Exact labeled original count: remove b momentarily but keep all constraints; a is first, and use the true chain u,e,x,r,s before T. y must follow e: if j is the number of these chain marks before y then j=2,3,4,5. w must precede y and has exactly j+1 actual sites, so there are 3+4+5+6=18 reduced skeletons. v has eight actual pre-T sites after a in each, and the original free b has ten true pre-T sites in each restored word, including before a. Thus N=1440 with no uniform resampling of exclusive orders. Specifically:
- For each y gap j, there is exactly one allowed w site before u, moving u rank from 1 to 2. Thus v<u count (10\sum_{j=2}^5(j+2)=220), so **P(u<v)=61/72** and **P(v<e)=11/36** by the exact least involution. Both pairs fail.
- At j=2, all three w positions and y precede x, so the sum of x's actual ranks is 15. At j=3,4,5 y is after x, and exactly three w positions before x increase its rank from 3 to 4, giving rank sums 15,18,21. Thus v<x count (10(15+15+18+21)=690), and the fixed alternate **23/48** is balanced.
- The same genuine fork's y always has actual rank j+2 because w is before it. Thus v<y count (10\sum_{j=2}^5(j+1)(j+2)=1040), probability **13/18**, also outside balance. So blindly choosing any immediate fork child is not a valid weakening of the rank-window guard.

Independent literal predecessor DFS reproduced N1440, u<v1220, v<e440, v<x690 and v<y1040. This example verifies the rank-window extension precisely where the least-only size threshold and a plausible weaker child-only shortcut break, without refuting balanced-pair existence. The argument does not assert that every unrestricted m≤6 nonchain with a least but no such geometric rank-window anchor closes. No original ledger change.
