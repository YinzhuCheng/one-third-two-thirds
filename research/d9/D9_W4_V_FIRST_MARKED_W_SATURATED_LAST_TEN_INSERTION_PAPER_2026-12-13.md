# Width four: pure paper for the remaining saturated marked-W references

## Mathematical statement

Let the eleven-point order ideal be Q={a,b,u,v,W}∪R. The complete strict predecessors of u,v are {a}, of W are {a,b}; there are only two minimal elements a,b. Every point of R is above b,u and incomparable with v. Write M=R∩Inc(W). If M={r}, or M={r,s} with the two points incomparable, require every member of M to have complete predecessor set {a,b,u}. Thus every point of R outside M is above W and every point outside Q is above v, since v has exhausted its nine incomparable points in Q.

Use the uniform measure on all original extensions. Let [xy]=3N(x before y)−Z. On the fixed original reference u before v before W before r (before s if present), the respective scores are 23[vu]+13[Wv]+8[rW] and 13[vu]+8[Wv]+6[rW]+3[sr]. Fix any retained extension of (R outside M) together with the entire exterior of Q. Summed over its legal completions, the first score is at least 44, and the second at least 42.

## Why the two finite sign checks are no longer needed

The deleted labels form an ideal; the first retained true successor gives each deleted label its last permitted gap. Count every distinct legal order inside a gap.

* If the first retained point belongs to R outside M, it forces a,b,u,W to the first gap. The singleton case reduces to the first-gap term 190+32j and the positive-r-gap contribution k(102−25j)−25 min(j,k), where j,k are the v and r caps. In the two-root case, pair the two root labels inside the common positive initial segment without changing the count of v insertions. The excess segment is compared separately; keep the same strength for either true root orientation. For the adverse orientation, with j the v cap and k the shorter root cap, the lower polynomial is (66+30j)k²−(201+156j)k+264+165j, plus 6 min(j,t)+24 min(j,k), where t is the longer cap. The negative discriminant is 6831+(4−j)(5616+4536j). This gives the bound 42 using j≤4, k≥1 in this subcase, and the fact the score is divisible by three. The j=0 and k=0 cases are covered by the other nonnegative terms.
* Otherwise the first retained point is exterior and forces v into the first gap. All u-positive-gap terms have positive score. For u in the first gap, let A denote the terms having b and at least one of W or the roots in that gap. If the vector of upper gap caps of W and the roots is λ, the remaining joint sum is 4G(λ)+Σ_{d=1}^{C_b} G(λ−(d−1)1). Here G is the exact positive-gap signed sum after adding the two legal initial a,u,v orders with a positive b gap. Changing b subtracts the same value from all caps. A single sign change in the common length reduces the bound to the empty or full prefix. In the double-root case, count the two shared sections and the final exclusive section without symmetrizing the exclusive section. When W is shortest, the adverse orientation's full-prefix expression decreases in its longest-only length; at the capacity endpoint its twice-value is a binomial basis polynomial in h−1 (h is W's cap). The constant coefficient is 252(x−2)²+666, where x is the length of the two-label shared section; the remaining coefficients are 108(x−25/6)²+75, 18(x²+15x+96), 6(19x+134), and 120. All are nonnegative. These are symbolic inequalities, not a sign scan of cap tuples or Bernstein cells.

The submitted paper proof was independently reviewed. The review checked the joint insertion multiplicities, paired root region and asymmetric tail, the one-change prefix argument, and the polynomial identities. This note summarizes the checked paper argument; the earlier exact finite certificate is historical, not a dependency.

## Exact original-source mapping

Pinned continuation 085 v-first, mode 0, one-based cid. The raw reference order of the relevant incomparable labels is fixed for every alias below. In the singleton class s is a different R-minimum and is above W; it is not the r used in the first score.

| CID range | Exact M | Formal keys | Literal aliases |
|---|---|---:|---:|
| 887–892 | {r} | 6 | 9 |
| 883–886 | {r,s} | 4 | 6 |

Exact anti-join with the current paper set is empty for both normalized keys and literal aliases. Increment digest: keys `236d9fa1d607773902763904f1422a14f5781968e0e4249e64af3f068b1d9829`; aliases `0fd64e76c64b0d81be822439ba98ee02b0334444f4c38908e4b5712bf2b8b6bc`. The new active v-first paper union is 824 / 1,067 (key digest `5cb80024e83bc695fd37474e02ab25868025a5b379f2eabfd6e59a729c4f372c`; alias digest `6f3247564b3c773f88602728d294022fa97b4a718d112a398e1b172fd8397b37`). The two classes close the remaining saturated cases of this specific eleven-point marked-W entrance, not all width four.
