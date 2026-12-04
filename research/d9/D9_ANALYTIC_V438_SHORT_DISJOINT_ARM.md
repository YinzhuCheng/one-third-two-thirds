# V438: a shorter exclusive arm and the native first-root comparison

## Scope

In the register of the native D9 singleton-minority branch, take the actual private ideal a1<q<H with seven private tail labels. The singleton b is incomparable with the ideal, and every real exterior label is above a1,b. The original native no-balanced-pair entry has Pr(b<q)<1/3 and a first tail root F in the true strict-majority order. The audited native entry also gives Pr(b<F)>2/3: if any tail were minority against b, the original move-earlier rank injection, together with the seven-tail degree cap and the majority of the other six, would force another tail comparison below 2/3 despite it having to be majority. This is an original entry fact, not a probability recorded in the source data.

Suppose H has three minima and there is a structural root X distinct from F with exactly two nonminimal labels above X alone. The remaining two nonminimal labels miss X, and hence are incomparable with the whole three-label X-arm. They may have arbitrary real private relations with each other or the other roots. Every true exterior dependency on the X-arm is allowed. Then a fixed true pair b,X is balanced. The marked root F is only used through the native entry; no pair is chosen differently by exterior order.

## Original slots and mixed signs

For a comparison p<r write L(p<r)=3[p<r]−1 and U(p<r)=2−3[p<r]. Form the fixed original signed sum
```
S = U(b<X) + 3 L(b<q) + L(X<F) + U(b<F).
```
The last three terms have strictly negative expectations in the stated native entry. A positive total S therefore forces a positive total U(b<X). We will also obtain a positive lower total.

Delete b. A word with an exterior before q has only two true b insertions; both hit b<q, b<X, and b<F. Its original S is at least 6. In other words fix an actual X-arm word and actual base word of the other private labels and all real exterior. Let d be first exterior base rank (1≤d≤5; if none, use sentinel d=5), and f the base rank of F. Let R count the arm labels before this first exterior and A the number of base labels before X. A true merged word has N=R+d+2 b positions, exactly two b<q hits and 3+min(A,d−1) b<X hits. If f≥d, all b restorations hit b<F. Otherwise they hit it at exactly f+2+R_f positions, where R_f is the number of arm labels preceding F. The comparison X<F holds precisely when A<f.

If f≥d, cancellation gives the exact signed sum
```
S/3 = 3−min(A,d−1)−(d+2)[A≥f].
```
In the last term R is actually zero when A≥f. This expression decreases with the ordered X-arm gaps.

If f<d, fix R and the actual late-gap allocation. The R early arm labels distribute uniformly among their first d gaps, since no real arm gate is before the first exterior. Write G_j(d,R)=binom(d−j+R−1,R)/binom(d+R−1,R). The exact conditional mean is
```
S/3 = 1−f−fR/d−sum_{j<d} G_j(d,R)+(R+d+2)(1−G_f(d,R)).
```
This is increasing in R. To see it, group the linear term with slope 1−f/d; each G_j decreases, and the product (R+d+2)G_f decreases: its successive ratio is (R+d+3)/(R+d+2) times (R+d−f)/(R+d), at most one. Thus the early-averaged signed sum also increases as the arm moves earlier.

## Uniform reference bound and analytic sign

There is no incoming relation from base into arm. The last label of the actual three-point arm is incomparable with b, and every base label before its first true successor is incomparable with it. Therefore that prefix has length M≤8. If there is no successor, the entire base has length at most eight. All arm labels precede its first successor and every remaining actual gate only places upper caps on the ordered weak gaps in this reference. Uniform weak-gap positive association improves the mean of a decreasing-gap score when conditioning on those caps. For f<d, apply this to the early-averaged function of R just proved monotone. If the first exterior is beyond the effective prefix, R is already all three labels, which only helps the increasing mean. Each original total still uses the genuine labelled words and actual b positions.

Here are analytic bounds at the largest effective M=8. On an ordinary free M grid put G_j=binom(M−j+3,3)/binom(M+3,3), zero for j>M. For f≥d the bound is worst when f=d; the reference mean of S/3 equals
```
T_d=3−sum_{j<d}G_j−(d+2)G_d.
```
Each G_j increases with M, so use M=8. Then T_(d+1)−T_d has the sign of 5d−13, by G_(d+1)/G_d=(8−d)/(11−d). Its minimum for d=1,…,5 is T_3=1/15.

For f<d on a free reference whose first exterior is within or immediately after its prefix, insert E[R]=3d/(M+1) and E[R_f]=3f/(M+1). Conditional on A≥f, the arm avoids the first f base slots, so E[R|A≥f]=3(d−f)/(M−f+1). This yields
```
E[S/3]=d+3−f−sum_{j<d}G_j−(d+2)G_f
        +3(d−f)(1−H_f)/(M+1),
H_f=(M+3−f)(M+2−f)/((M+3)(M+2)).
```
It decreases in M since each G and H increases. If the effective prefix is shorter, the case R=3 is at least this reference mean by the earlier monotonicity. At M=8 the increment in d is 1−G_d−G_f+(1−H_f)/3. If f=1 this is 1/3−G_d and the minimum is at d=4, with value 8/33. For f≥2 the increment is positive because G_2+G_3<1, so minimize at d=f+1. For f=2 retain the lower bound 4−G_1−6G_2=12/55. For f≥3 use 4−sum_{j≤4}G_j−6G_3=29/165 (7G_4≤6G_3). This proves positivity from closed rank formulas and inequalities, without a table weighing admissible source cutoffs.

For the original L(b<X) mean, the same true early allocations give 7−d−R+3(d−1)/(R+1). Its smallest value with d≤5,R≤3 is 2. Early-exterior words also contribute positively. Therefore b,X is balanced in the entire original poset.

The native majority hypotheses matter: a width-four degree-nine example with the shorter arm entirely disjoint and low b<q has totals N=28930, b<q=9570, b<X=20033 and b<F=18150. The direct b<X upper fails there, but the example does not meet the strict native F comparisons and already has a balanced pair.

## Exact source effect

On the immutable V437 index, exactly 519 new original seven-tail references satisfy the structural selector with X distinct from the native first root F. They are 318 in (2,0), 171 in (2,1), and all 30 remaining in (2,2). The last 30 each admit two structural choices, but the original key is counted once. Across the 519 there are 12 raw shapes and 203 original shape-bank pairs. The exact reference binder counts identities, not inequality signs. Both the paper proof and native entry are separately checked.

| Seven-tail metric | V437 | V438 |
|---|---:|---:|
| Original references | 84,147 | 84,147 |
| Original literal-weight ledger | 22,871 | 22,871 |
| Structural analytic coverage | 75,393 | 75,912 |
| Union of literal and structural coverage | 77,165 | 77,684 |
| Outside the union | 6,982 | 6,463 |

The remaining groups are (1,1), (2,0) and (2,1). This does not claim an all-D9 pure analytic proof.
