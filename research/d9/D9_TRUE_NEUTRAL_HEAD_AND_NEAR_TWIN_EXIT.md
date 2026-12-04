# D9: actual neutral releases and a near-twin exit

These two tests address the same true head geometry with different fixed comparisons. Exact counts below establish nonvacuity or boundaries; the proofs do not need finite sign checks.

Let a1<q be below the private tail H of n labels; a singleton b is incomparable with the private ideal. The head contains L labels, all above b and a1. Each blocker is above one chosen true minimum x of H, and incomparable with H excluding x. Each neutral is incomparable with all of H, but may or may not be above q. Keep true internal head relations and any edges from neutrals to blockers. A terminal ordinal part is above all these labels. At least one blocker is present.

## The upper sign of the original b,q pair

Fix the actual head order and actual private word, and delete b. Let r be x's rank in the private word, m the first blocker index in the head, and d the number of consecutive head labels at the front that miss q. In particular d<m. The words with q before the entire head correspond exactly to weak gaps 0≤z1≤...≤zL≤n satisfying z_m≥r. Write c0 for the number of initial zero gaps. For one such word, reinserting b gives z1+3 positions, of which two precede q. For the upper sign 2−3[b<q], their contribution is 2z1. All remaining words are exactly those obtained by moving q after the first t head labels, t=1,...,min(d,c0). Each has two actual b positions, both before q, and contributes −2. Thus the true total for the fixed pair of actual words is
```
2 sum_{z_m≥r} (z1−min(d,c0)).
```
Using the total number of q-free labels in place of d is invalid.

The summand is coordinatewise increasing. At fixed z_m=c, the prefix is a uniform weak tuple in [0,c], and the suffix independently in [c,n]. These tuples increase stochastically with c: adding successive offsets turns them into uniform strict subsets; when changing an endpoint by one unit, replace a selected removed endpoint by a uniform unused point of the remaining interval. This coupling is coordinatewise and preserves uniformity. All tuples at c=0 have summand −d. Delete only the all-zero tuple, then truncating at c≥r can only increase the average. The numerator of the reference average is
```
B(n,L,d) = binom(n+L,L+1) − sum_{j=1}^d binom(n+L−j,L−j) + d.
```
Here the first term is the total of z1 by symmetric gap composition, and the sum counts the events z_j=0. Thus B≥0 suffices for the upper endpoint, and the reference is sharp when m=L and r=1. In particular n≥L gives strict positivity: the original average z1 is n/(L+1), while the average c0 is L/(n+1), and min(d,c0) has strictly smaller mean than c0 since d<L. For the separate lower sign, original words with all head labels after q retain the prior blocker proof under its hypotheses; any head-first word has b<q and contributes only positively. The previously identified q-required one-blocker/one-neutral lower-sign residual should not be counted as covered.

## Use another fixed pair when the original root upper sign fails

Assume H has exactly three true minima x,y,z and maximum incomparability degree at most nine. If L≥5, the original y,z comparison is balanced regardless of n or d. Both have the same complete predecessor set and are incomparable to each other, x, b, and every head label. Thus L≤6, and for L≥5 each strict successor set can have at most one element not in the other. If L=6, they are true twins and fair. If n=3, the pair is also fair because there are no nonminimum private labels.

In any full extension with y<z, swap their actual slots unless the unique possible y-only successor u lies in between. In that case the original triple y,u,z becomes z,y,u. Moving z earlier respects the shared predecessor set. Moving u later respects its successors because all are other y successors, hence z successors and originally after z. No other y successor can have been between y and z. Each map has at most one inverse of its own type, giving at most two preimages per target in total. Repeat with y,z interchanged. Both counts are at most twice each other, which proves balance and does not require strictness.

Fully specified width-four degree-nine examples (transitive predecessor bitmasks) show the distinction:
- Label order (a1,q,x,y,z,u,b,g0,g1,g2,g3,e,t): (0,1,3,3,3,15,0,65,193,451,963,1991,4095). N=5004, b<q=3404 (>2N/3), and y<z=3152 (balanced but not fair).
- Change only mask 15 to 11 at u. N=6654, b<q=4494, and y<z=4436 (exactly 2N/3). Thus the near-twin interval is sharp.
- Label order (a1,q,x,y,z,u,v,b,g0,g1,g2,g3,g4,e,t): (0,1,3,3,3,27,31,0,129,385,899,1923,3971,8071,16383). N=32808, b<q=22140, and y<z=16404 (exactly 1/2).

These are original whole-poset statements for actual head hypotheses, not new native source keys. In particular the degree-budget argument uses the same actual head labels globally; a private source mask by itself does not imply this incidence.
