# W627: true least plus a four-child star, terminal-only b, and the middle-depth tax

**Result.** A native-shaped degree-nine m=5 exclusive set with true least e and four genuinely incomparable children is analytically resolved when the only skew on those children is one actual outside w gate and b genuinely has **only the final top** as its strict successor. With k=1,2,3 w-gated children, any specified **untested** child provides an original fixed balanced pair with v; the least itself fails. With all four children w-gated, the least is exactly 1/3. There is no small first block or fixed nonleast rank≤3. A genuine width6 Δ9 parent adding a true b,w-test q (so b is still a global minimum but **not** terminal-only) breaks every candidate v–exclusive pair and the root pair, though a fixed pair of children is exactly 1/2. Both displayed witnesses have width six: they verify this degree-nine geometry, not membership in the width-four/five stage of the original three-direct tree. No conjecture-counterexample claim or native credit.

## 1. General middle-depth budget, exact on original targets

Use W624's whole-word stable rotation for actual u,v with identical strict lower set D and (U(v)=C⊆U(u)=C\cup S), m=|S|, and a genuinely least e∈S. Let (τ) range uniformly over all original words with v<u, (A) their count, (N) the true total, (p_0=A/N), and (d_\tau) the maximal legal inverse length (0…m). Its true inverse widths are 0,…,(d_\tau). Hence (1/p_0=2+\mathbb E d_\tau), and for a fixed x∈S each (τ) contributes (1+\min(d_\tau+1,\operatorname{rank}_{S,\tau}x)) original words to v<x. The true least satisfies (P(v<e)=2p_0) as before.

For the average (\bar q) of the fixed original probabilities P(v<x) over all nonleast x, summing ranks 2,…,m before taking expectations gives the exact identity
[
\bar q=\tfrac12+p_0+\frac{p_0}{2(m-1)}\mathbb E[d_\tau(m-d_\tau)].
]
Indeed truncation removes (\binom{m-d_\tau}{2}), and (\binom{m-d}{2}=\binom{m}{2}-((m-1)d+d(m-d))/2). Thus the stationary average succeeds when the least fails and
[
\mathbb E[d_\tau(m-d_\tau)]\le\frac{m-1}{3}(\mathbb E d_\tau-4).
]
For m≤7 every nonleast already has original lower bound (3/(m+2)≥1/3), so this upper-average condition is enough to select a fixed alternate once from the complete original weights. In particular a true bimodal depth law supported on 0 and m suffices whenever the least fails, without a rank cap. Intermediate depths need not meet this budget even when some fixed label balances: the next proof uses genuine rank–depth correlation on one chosen untested child, not the all-branch average.

## 2. Pure final-top b geometry with one real child-gating leaf

Fix actual labels a,b,u,v,w,e,x_1,…,x_{m-1},T: a below all except b, u,v,w have complete lower set {a}, b has **only** T above it, T genuine top. The sole exclusive u-uppers over v are (S=\{e,x_1,\ldots,x_{m-1}\}), with u<e below all genuine antichain children, no extra predecessor of e, and each child has its common a,u,e lower set plus w exactly on a specified k-subset W. There are no other actual labels or unrecorded testers. w has no further restriction. Since b genuinely has just T above it, b has degree m+4, so this actual family within Δ9 forces m≤5. Here the next difficult m=5 is the only case not already closed by the least-only size bound. The following counting identities also make sense abstractly for larger such posets, but we only use the genuine m5 degree scope.

Remove b temporarily; it later reinserts with the same exact number of pre-T sites in every complete reduced word. In each target v<u, the skeleton without w after a is v,u,e followed by a literal permutation of h=m−1 children. For k≥1 let J denote the first rank of any w-tested child in that permutation. Since w really must occur before that child, its exact number of slots is (J+3). Of them (J+2) have w before the previous skeleton mark, giving every inverse (d=m), while the last places w immediately before the first w-tested child (necessarily after its previous S mark or after e), blocking precisely the next rotation after the preceding J old exclusives. Its exact depth is (d=J). Any later tested child in a deep target has w already safely before all relevant destinations. All actual common upper tests are at T. Therefore per fixed child order
[
A_\pi=J+3,qquad N_\pi=(J+2)(m+2)+(J+2)=(m+3)(J+2)
]
in units before the common b-insertion factor. Here (A_\pi) counts full target words with that actual child order and (N_\pi) includes their genuine inverses, whose child order is retained. This is the original weighted law rather than resampling the target child permutations uniformly after w has already been inserted.

If (x) is a **fixed untested** child with permutation rank L among children, the corresponding full (v<x) count in this same literal order is
[
(J+2)(L+2)+2+\min(J,L).
]
Indeed its true S rank is L+1; the (J+2) deep target slots contribute L+2 each, while the one short-depth target contributes (1+\min(J+1,L+1)). Counting now uniformly over the **base literal child permutations** (pi) is just a sum over terms with these already-inserted exact weights. Required exact moments are
[
\mathbb E J=m/(k+1),\quad\mathbb E L=m/2,\quad
\mathbb E\min(J,L)=m/(k+2),\quad
\mathbb E[JL]=\frac{m^2}{2(k+1)}-\frac{k m}{2(k+1)(k+2)}.
]
For a short verification, put (h=m-1); k tested positions form a uniform k-subset of h before inserting w. Their gaps before/between/after form a uniform weak composition of h−k into k+1 parts, so the first rank is 1 plus the first part, of variance (k m(h-k)/[(k+1)^2(k+2)]). This variance follows by summing factorial second moments (2(h-k)(h-k-1)/[(k+1)(k+2)]) for that part (use (sum_{r≥0}r(r-1)z^r=2z^2/(1-z)^3) and the other weak parts). Conditional on J=j, the k tested positions have expected sum (j+(k-1)(j+m)/2); the specific untested x is uniformly distributed among the remaining h−k positions, giving the last displayed mixed moment. The min(J,L) is simply the first position among k+1 designated children.

Consequently for (1≤k≤m-2) the exact complete original probabilities are
[
p_0=\frac{3+m/(k+1)}{(m+3)(2+m/(k+1))},qquad
P(v<x)=\frac{m(m+5)/(2(k+1))+m+6}{(m+3)(2+m/(k+1))}.
]
For m5, (p_0=(3k+8)/(16k+56)) and the true untested child probability is **((11k+36)/(16k+56))**. For k=1,2,3 this equals respectively 47/72, 29/44, 69/104, all strictly between 1/3 and 2/3 (upper gap is equivalently k<4). The least anchor (2p_0) really is below 1/3 on all three. For k=4 no untested child remains; J=1 identically, p0=1/6, and least e exactly balances at 1/3. For k=0 all depths are full and the children are symmetric; their true probability is 9/14 and least 2/7. All pairs here are fixed labels chosen by the actual w support, never per E.

A genuine nonmodule **terminal-only b** k3 control is labels (a,b,u,v,w,e,x_1,x_2,x_3,x_4,T), masks (0,0,1,1,1,5,53,53,53,37,1023). Δ9 at b, width6 witnessed by {b,v,x_1,x_2,x_3,x_4}; a,u,e,one child,T and w,another child are chains and the remaining labels singleton as needed. All four genuine children realize all internal ranks2..5, so no fixed rank≤3 and no proper initial rank-block of three. Exact N6240, u<v5220, v<e2040, v<tested child4320 and v<untested x_4=4140. Here the three tested child pairs actually fail at 9/13, and the crude all-child mean-depth budget does not certify the alternate; the rank/depth count above handles this asymmetry. Genuine direct predecessor replay gave target depth masses d1=180,d2=60,d5=780, yielding 1080 tax versus only 160 budget in unnormalized §1 units.

## 3. True Δ9 countercontrol after a genuine test of b is added

Take labels (a,b,u,v,w,e,x_1,x_2,x_3,x_4,q,T), closed masks
[
(0,0,1,1,1,5,53,53,53,53,19,2047).
]
Here (D(q)=\{a,b,w\}) truly, q is incomparable with u,v,e and all four children, and all are before T. The extra b→q constraint is real, so there is no uniform number of b reinsertion sites after q has been positioned. b remains a true global minimum but its strict uppers are now q,T, **not terminal-only**. Exclusive set still e plus the four genuinely incomparable children and lacks a small first block. Degree vector (1,9,4,9,4,4,6,6,6,6,7,0) gives real Δ9. Width6 by antichain {v,x_1,x_2,x_3,x_4,q} and actual chain cover (a,u,e,x_1,T), (b,q), (w,x_2) plus v,x_3,x_4 singleton.

The exact target weights explain the break. Fix v<u, delete b,q only, and temporarily retain the sorted pre-T body a; v,u,e with w in one of four true sites before the children; then the four actual child orders. w has ranks r=2,3,4,5. Restore genuine q into a gap after j old letters, with j=r,…,9, because q requires w. Restore b before q, with j+1 actual possibilities including before a. Thus the true summed weights of the four w positions are (52,49,45,40) respectively (the sums of j+1). A=24·186=4464; the first three slots have depth5 and contribute (D_5=3504), while the last (w after e) has depth1 and (D_1=960). The q/b restoration changes these exact masses but adds no new old inverse constraint on S (q genuinely incomparable to it). Therefore (N=7·3504+3·960=27408), with exact original:
[
P(u<v)=478/571>2/3,qquad
P(v<e)=186/571<1/3,qquad
P(v<x_i)=777/1142>2/3\quad(\text{every }i).
]
For the last count the children are true twins, so their mean rank in the full-depth rows is 7/2, giving (3504·(9/2)+960·3=18648) original hits for each fixed child. Direct actual predecessor traversal independently gives (N=27408,,u<v22944,,v<e8928,,v<x_i18648). The true depth tax is 3840 versus budget 832 in the same unnormalized units. Thus every v–exclusive candidate of the old method genuinely fails once this q gate changes the original full weights. **Balance existence is not refuted:** each fixed child–child comparison is exactly 1/2 by a true full-parent automorphism.

Only the exact one-w-gate terminal-only family and the stated true-q obstruction are signed; there is no conclusion on all physically possible m5/m6 least forks, any original row tally, or conjecture scope. Independent review checked all five exact terminal-only cases and the genuine q/b pressure countercontrol.
