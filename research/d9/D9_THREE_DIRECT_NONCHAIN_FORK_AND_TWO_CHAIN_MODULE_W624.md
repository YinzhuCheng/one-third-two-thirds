# W624: a real fork defeats the direct anchors; a true two-chain module still gives one

**Result.** The W623 direct alternate-anchor rule cannot be carried from an exclusive chain to a general fork. A genuine width4 Δ9, free-b/three-leaf parent has both fixed v–exclusive pairs and the original u,v outside [1/3,2/3]; a different fixed pair e,f actually balances. The exact original stable-inverse formula survives for arbitrary exclusive sets. It yields a quantitative two-fork sufficient test and a structurally pure two-chain alternative with no least label and no length bound. These are not counterexamples to the conjecture and do not alter any historical source ledger.

## 1. Original rank/depth law without a chain

Let actual incomparable u,v have the same complete strict downset D, and nested complete uppers (U(v)=C\subseteq U(u)=C∪S). The genuine exclusive set S is allowed any finite order. For a true u<v word, take the literal list of exclusive labels before v, in their actual order, and rotate the occupied positions of u, that list, and v to v,u, then that same list. True predecessors of the earlier v are respected; moved S labels move later stably, and their unmoved strict successors are other S after v or shared C after v. Thus the whole-word map is genuine.

For any fixed actual target v<u, write x_1,…,x_m for the order of S in that full word. For each k the only possible inverse uses first k of this order, on occupied sites v,u,x_1,…,x_k. Send those positions to u,x_1,…,x_k,v. Its true lower tests are, for each moved x_i, that every genuine predecessor outside {u,x_1,…,x_{i−1}} is before its target destination (old u for i=1, old x_{i−1} thereafter). Its true upper test is all C after old x_k. These tests are necessary and sufficient, including when several moved S labels are incomparable. The (k=0) swap is always valid; maximal legal k is a depth (d_\tau), with all smaller lengths legal as the tests nest. The entire true probability law is therefore compressed into the exact joint distribution of depths and original exclusive ranks over words (\tau) with v<u:
$
N=\sum_\tau (d_\tau+2),\qquad
\#(v<x)=\sum_\tau\bigl[1+\min(d_\tau+1,\operatorname{rank}_{S,\tau}x)\bigr]quad(x∈S).
$
The 1 is the target word itself. Inverse widths k=0,…,d put v before x exactly when k is less than x's true rank in the unchanged S order. This preserves every actual weight, and makes explicit why bounding just the number of inverses per target is not enough to deduce a fixed-pair alternate without controlling the rank of its label.

For the two-point exclusive fork S={e,f}, let A be the true target count, B_e,B_f the width-one inverse counts whose respective first exclusives are e,f, and (C_2) the total width-two inverse count. Then N=2A+B_e+B_f+C_2, and
$
\#(v<e)=2A+B_f,\qquad \#(v<f)=2A+B_e.
$
In particular both quotients are ≥1/2 because N≤4A. At least one of these two fixed pairs is balanced iff (2A+\min(B_e,B_f)\le2N/3), an exact whole-mass test. The simple sufficient numerical criterion (P(u<v)≥11/15) follows since the smaller numerator is at most (2A+(B_e+B_f)/2≤5A/2). No assertion that this numerical threshold is optimal among all physical forks. A genuine equality instance is given below.

## 2. Exact Δ9 width4 genuine three-direct countercontrol

Labels (a,b,u,v,w,e,f,g,h,r,T), full closed predecessor masks
$
(0,0,1,1,1,21,5,61,77,125,1023).
$
a is genuinely before everything except free minimum b; b has only actual upper T. u,v,w have exactly the lower set {a}, and u,v,w,b is a real antichain. The four true chains (a,w,e,g,T), (u,f,h), (v,r), (b) cover it, so width4. Max incomparable degree is9 at b; full degree vector (1,9,3,5,5,4,5,4,5,3,0). e,f are the two genuine incomparable exclusive u-uppers over v. Their real tests are e above u,w; f above u; g above e,v; h above f,v; r above e,f,v; T full. Thus C={g,h,r,T} and neither exclusive is least. No artificially imposed exterior chain.

A short exact target calculation after removing only the genuinely free b gives all counts. Removing b is harmless here only because T is its sole upper: it has exactly 10 pre-T sites in each reduced full word. In the reduced targets v<u all of e,f,g,h,r follow both roots, while w may be anywhere after a but before e. Thus consider relative order of the five-point tail e,f,g,h,r:
- **e first** gives six orders with f second (then g,h,r arbitrary), and two with g second (then f and h/r). e has tail rank1, so w has three sites before e: before v, between v/u, or after u. This gives (A_e=24) target words.
- **f first** gives six with e second (four w sites before e) or two with h second (e third, five w sites). This gives (A_f=34).
- **one-label inverse:** when e first, its additional true lower w must already be before u; two allowed w sites per tail, (B_e=16). When f first there is no such additional test and (B_f=34). All actual common uppers follow the first exclusive in either case.
- **two-label inverse:** the tail begins e,f or f,e, six orders in each case. For e first w must be before u, giving (C_e=12); for f first w must be before target f, giving (C_f=18). These are the exact original true lower tests, not equalized coefficients.

Thus (before multiplication by the ten literal b sites) A=58, A_1=50, A_2=30, N=196, #u<v=138, #v<e=150, #v<f=132. The genuine original probabilities are **69/98, 75/98, 33/49** respectively, all >2/3. The other fixed pair (e,f) is actually balanced: the rotations preserve their relative order, so (#(e<f)=2A_e+B_e+C_e=76) in the reduced family, giving **19/49** in the whole original parent. Independent full labeled predecessor DFS replay (1960,1380,1500,1320,760) for (N,u<v,v<e,v<f,e<f). This falsifies directly transferring the exclusive-chain shortlist ((u,v),(v,e),(v,f)), not balance existence or any unrelated fixed pair.

For an unskewed physical control, use the true symmetric fork with labels (a,b,u,v,w,e,f,g,h,r,T), masks (0,0,1,1,1,5,5,45,77,17,1023), where g requires e,v; h requires f,v; r is above w only, apart from a. This is width5 Δ9, with e,f and g,h exchanged by an actual automorphism. In each reduced active v<u target the two genuine chains e<g and f<h interleave in 6 ways, four with both e,f leading. Thus A=6,A_1=6,A_2=4 per unscored interleaving, B_e=B_f=3. Exact (P(u<v)=8/11), (P(v<e)=P(v<f)=15/22) both fail, while genuine e/f is exactly half. N6160 after 28 independent merges of w<r and ten genuine b sites.

Equality at the above sufficient threshold 11/15 occurs in a different genuine symmetric width5 Δ9 parent: keep e,f pure, g requires e,v, h requires f,v, and r requires e,f,v. Closed masks (0,0,1,1,1,5,5,45,77,109,1023). In the true v<u targets the tail e,f,g,h,r has 16 orders, of which 12 begin with both exclusives. A_1=16 and the first inverse split 8/8, so active N60, u<v44, v<e=v<f40. The original neutral w and free b multiply by 8·10, giving N4800 with exact probabilities 11/15 and 2/3 respectively. This is not used to establish the countercontrol or any asserted extremal optimality beyond equality attainment.

## 3. No-least two-chain module, safe fixed alternate for arbitrary size

A useful true support strengthening is that S itself is a module **with these exact exterior incidences**: every s has all strict external predecessors exactly (D∪\{u\}), and all strict external successors exactly C. This is stronger than “same release level” on a selected outside tape. Under this condition all stable inverse lengths k=0,…,m are legitimate in every genuine v<u target: each moved S label's predecessor outside S is D or the earlier-moved u; any earlier true S predecessor is already earlier in the moved prefix; C actually follows all S. Further, condition on the actual stationary outside tape and the occupied S sites. Replacing the internal S order by any of its true linear extensions keeps every actual outside relation because these incidences are identical. Thus the induced law within S is uniform for each occupied pattern and also unconditionally, and the same holds inside the v<u target class. In particular any already known balanced pair within S lifts unchanged (and in a hypothetical minimal counterexample a true proper nonchain S is therefore impossible). This is a structural module consequence, not a new general balance claim on unconstrained S.

For the requested alternate involving v, let S be the disjoint union of two nonempty true chains of lengths r,s, with no cross comparabilities in S, m=r+s. It has no actual least. Choose the i-th element E_i of either chain of length r (i=1 is its first), where i=floor((r+1)/2) is the lower median. The uniformly interleaved other chain gives a uniformly weighted weak composition of s among r+1 genuine gaps. Hence (mathbb E\operatorname{rank}_S(E_i)=i(m+1)/(r+1)). With all inverse depths m, §1 gives the exact original
$
\Pr(v<E_i)=\frac{1+i(m+1)/(r+1)}{m+2}.
$
For every r≥1, (1/3≤i/(r+1)≤1/2), so this probability lies between ((m+4)/(3(m+2))>1/3) and ((m+3)/(2(m+2))≤5/8<2/3) for m≥2. This is a fixed true alternate even for long independent chains, with no re-selection on exterior tape. The fork controls in §2 deliberately break the identical external successor guard (e and f launch their own genuine common tester), so they do not contradict this module law.

Independent review checked the complete stable-inverse formulas, module law, and original labelled counts of all three controls. No overall conjecture counterexample, literature novelty claim, or native-grade change.
