# V439: the short exclusive arm with genuine early private gates

## Result and actual source scope

In the D9 singleton-minority branch, the private ideal has a true ordinal stem a1<q and seven tail labels H. The singleton b is incomparable with the whole ideal, and every real exterior label is above a1 and b. Write F for the first tail point in the original strict-majority reference, and let X be a different actual tail minimum. Use the original no-balanced-pair entry: b<q is minority, while b<F and F<X are strict majority. These are consequences of the native entry in the original extension law, not probabilities read from a certificate.

Suppose exactly two true nonminimal tail labels have only X as a minimal ancestor. They and X are a three-label arm. Each of the two other nonminimal labels Q,R has at least one non-X minimal ancestor; unlike V438, they are allowed to succeed X and any true arm labels, as well as to depend on each other. Allow all actual exterior dependencies. Then the original fixed pair b,X is balanced, eliminating the proposed native reference order. This closes the remaining same-parent twice and two-plus-one groups in the seven-tail index.

## A monotone upper surrogate survives the early gates

Use the V438 original bank
```
S=U(b<X)+3L(b<q)+L(X<F)+U(b<F),
L(a<b)=3[a<b]−1, U(a<b)=2−3[a<b].
```
All three added terms have negative original expectation by the native hypotheses. It suffices to prove S positive and L(b<X) nonnegative. A true exterior before q gives exactly two actual b positions, both before q,F,X, hence S≥6 and L(b<X)=4 for that word.

Otherwise fix a literal internal arm word and a literal base word on the two other roots y,z, the labels Q,R, and every exterior. There can be no incoming base constraint to the arm: the other roots or Q,R would carry a non-X ancestor into an X-only label, and no actual exterior precedes a private label. Thus every cross requirement is a true upper cap on the three weakly increasing arm gaps. Let d≤5 be the first exterior base rank (or 5 if no exterior), f the actual rank of F in this base, A the number of base labels preceding X, J the number of arm labels before the first exterior, and J_f the number before F. Every original merged word has J+d+2 positions to restore b, exactly two b<q hits and 3+min(A,d−1) b<X hits.

The last actual arm label has at least the genuine incomparable neighbor b. All base labels before its first true successor are also incomparable with it (none can be below it). Thus the actual prefix before that successor has length M≤8. All three arm labels must precede the successor. If it has no base successor, the whole base has length at most eight. In either case use that effective reference grid and the actual decreasing cutoff event in the uniform weak-gap lattice.

If f≥d all restorations hit b<F, and the exact signed sum remains
```
S/3 = 3−min(A,d−1)−(d+2)[A≥f].
```
It is decreasing in the arm gaps. If f<d, then exactly f+2+J_f restorations hit b<F. The original sum is
```
S/3 = 1−f−J_f−min(A,d−1)+(J+d+2)[A<f]
    ≥ 1−f−min(A,d−1)+(d+2)[A<f].
```
Indeed J_f=0 when A≥f, and J_f≤J in the other branch. The lower expression is decreasing in the arm gaps **even if Q or R restricts the early allocation**. Use this monotone surrogate, not a false uniform early allocation in the upper proof. Positive association on the uniform weak-gap lattice now gives a genuine lower bound on the actual mean after all caps.

In the free reference let G_j=binom(M−j+3,3)/binom(M+3,3), zero when j>M. A≥j has exactly that probability; each G_j increases with M. At the worst M=8, G_1 through G_5 are (120,84,56,35,20)/165. When f≥d the bound is worst at f=d and is T_d=3−sum_{j<d}G_j−(d+2)G_d. Its consecutive differences have the sign of 5d−13, so its minimum is T_3=1/15. When f<d the surrogate mean is d+3−f−sum_{j<d}G_j−(d+2)G_f. If f=1, consecutive differences in d are 3/11−G_d, so its minimum at d=4 is 2/33. For f≥2 its increments in d are positive since G_d+G_f≤G_3+G_2<1; at d=f+1 the lower bound is 12/55 for f=2, or at least 29/165 for f≥3. This is a uniform binomial bound, not a sign test over actual profiles. Thus the original S is positive.

## Lower bound: two possible genuine base debts per donor

The original b-restoration sum of L(b<X) is
```
7−d−J + 3 min(A,d−1).
```
It is already nonnegative except possibly when d=5 and J=3. Then all private labels precede the first exterior. In this actual subset every exterior gate on them is already satisfied; only genuine Q/R gates are relevant. Donors and debtors below finish with the same literal exterior suffix and the same literal internal arm word, counting all genuine admissible placements.

If the base starts with y,z (in either order), fix the number s of arm labels in the first three gaps and all later gaps. Q,R can only gate at or after rank three, so these first three gaps are truly uniform weak compositions of s given those data. If s>0 the expected number of initial empty gaps is 2/(s+1)≥1/2; if s=0, then A≥3. The mean lower signed sum −1+3 min(A,4) is at least +1/2.

If the second base point is Q or R instead, condition on the number s of arm labels in the first two gaps and all later gaps. These two gaps are now truly uniform under that conditioning, giving expected A at least 1/(s+1)≥1/4 if s>0 (at least two if s=0). Hence this real base has mean at least −1/4. Move its late root to the second base slot. This yields a legitimate first-two-roots base. The two nonminimal labels keep their original order and move only later, so every genuine arm gate weakly relaxes on the same true gap grid. The donor admits at least as many actual placements as each debtor. There are at most two possible old slots for that late root, hence at most two original debtors per actual donor. Its +1/2 pays both −1/4 lower bounds. No donation is assumed to preserve full original multiplicities. Combining with all other original words proves L(b<X)≥0, and the fixed b,X is balanced.

A width-four, degree-nine control with both Q,R truly requiring arm labels, in order (a1,q,X,y,z,U1,U2,Q,R,b,E1,E2), has transitive masks (0,1,3,3,3,7,39,47,255,0,519,1023). Its actual counts are N=2390, b<X=1084 and b<q=630. The control checks real geometry, not proof of the table-free inequality or of the native majority-entry signs.

## Exact source effect

The immutable V438 roster has exactly 4,376 previously uncovered original seven-tail references matching this structural predicate and the original native entry. They are all remaining (2,0) (3,690 refs) and all remaining (2,1) (686 refs): 140 raw shapes and 1,506 original shape-bank pairs. No old structural or literal overlap is credited. The analytic proof is independent of the source replay, which binds original identities and distinguishes native-reference counts from distinct posets.

| Seven-tail metric | V438 | V439 |
|---|---:|---:|
| Original references | 84,147 | 84,147 |
| Original literal-weight ledger | 22,871 | 22,871 |
| Structural analytic coverage | 75,912 | 80,288 |
| Union of literal and structural coverage | 77,684 | 82,060 |
| Outside the union | 6,463 | 2,087 |

The entire remaining seven-tail source residue is (1,1), with one actual single-parent exception on each of the two other roots. Other D9 branches and the original literal-weight ledger do not change. This is not an internal pure proof of all D9.
