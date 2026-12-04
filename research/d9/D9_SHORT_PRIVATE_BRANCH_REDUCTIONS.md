# W442: short private branches and the proof/route distinction

This note separates analytic stop inequalities from the route that shows all genuine parents reach one. It does not add any reference identity to the completed two-point-stem index.

## Minority-private fork and diamond: closed sums in place of cutoff checks

Use the two-minimum reduction of the original degree-nine argument, with a,b the actual minima and B the full private ideal of b. Assume b begins with probability S<1/3. In the nonchain cases B is either b<s,t or b<s,t<z. Fix a genuine exterior word and count actual extensions by inserting the indicated labels. The siblings are incomparable so their exterior cutoffs are at most eight; a top z has cutoff at most nine. If several marked labels share a gap, b is first, z is last where present, and both genuine sibling orders count separately.

Write m=1+min(h_s,h_t), n=1+max(h_s,h_t). At actual b gap i the total sibling count is D_i=(m−i)(n−i+1), and the smaller of the two named direction counts is E_i=(m−i)(m−i+1)/2. For either fixed direction this is a lower bound; we do not choose directions on exterior words. The b-first numerator is D_0.

**Fork.** Since D_i−E_i>0, extend the worst debit to all i≤m−1. Summing j and j² with j=m−i gives
```
sum (D_i−E_i) = m(m+1)(3n−2m+2)/6.
```
To prove twice the b-first numerator pays it requires (m+1)(3n−2m+2)≤12(n+1). For m≤3 the linear bounds suffice. For m≥3 the difference is maximized at n=9; completing the square, the integer maximum of (m+1)(29−2m) is 120, attained at m=7. Thus 2S+R≥1 for either fixed sibling direction R.

**Diamond.** Now fix the actual top z gap j and truncate n,m to n'=min(n,j+1), m'=min(m,j+1). Sum the same real counts with z last in a shared gap. Each (2/3)D_i−E_i is positive, so extending to all i≤m'−1 bounds the debit. The b-first numerator minus that debit is at least
```
m'(n'+1) − m'(m'+1)(6n'−5m'+2)/18.
```
It is nonnegative for n'≤8: the small m' cases are direct, and the worst integer quadratic at n'=8 is at most 150 versus the required right bound 162. At n'=9 only m'=5,6 are negative and neither deficit exceeds 5/3. There are at most two such gaps because h_z≤9. In any of these cases the genuine first two z gaps have reserve 5/3+14/3, paying those possible deficits without crossing an exterior word. Hence S+R≥2/3 for each fixed sibling direction. This bound need not reproduce the sharper original constant: S<1/3 already implies both directions strictly exceed 1/3.

Both proofs retain original insertion multiplicities, then average over exterior orders using their true mass. They replace the fork/diamond sign tables by short sums; they do not replace the earlier reduction to these actual shapes.

## One genuine private stem label

If B is the true singleton {b} and a is the other minimum, every other point is above a. Hence every true extension begins either with a or with b,a. Deleting a gives each deletion word weight 1 plus another unit exactly if the deletion begins with b.

For a immediate fork with three private leaves, b and the three leaves are genuine minima after deletion. For any fixed reference order's adjacent backward-unit bank, use the four-prescribed-minima bound on the unconditional deletion law. If b were not first among the four in the original reference, the same bank gets an extra forced backward hit on every true b-first word. The actual weighted expectation is at least one, contrary to strict majority in the original order. This gives one original comparison route for the old three initial placements of b and leaves the genuinely b-first case to its existing next proof. It does not add an artificial second stem or treat the two-leaf and three-leaf trees as a common index.

## Two entrance inequalities for the minority three-chain

For b<c<d opposite at least three genuine immediate leaves, the two source entries with a fixed comparison of a leaf before d use the same inequality S+Pr(leaf before d)>2/3, with S=Pr(b before a). A useful direct substitution fixes the actual b,c,d/exterior word first. With a at each genuinely allowed early gap, the three nested leaf windows count by the product K1(K2+1)(K3+2) in increasing window order. Shortening the counted leaf window from K to T preserves at least the fraction min(1,T/K). Only four true marked-chain placements can incur debt. In the same actual exterior word, the unique chain placement fully before the exterior has an exact positive reserve that covers the sum of those debts. This treats both fixed named-leaf comparisons without changing weights. The other twelve three-leaf entrance rows are not claimed by this argument.

## What is still a routing dependency

After the native two-point private stem is analytically closed, earlier short-chain steps and other branches need their own proof audit. In particular the 3,469 two-direct stops have analytic exclusions, including exact equality-safe boundaries, but the original finite adaptive route still certifies that every actual path hits an applicable stop. A proof of the stop signs alone is not a proof of that route. The three-global-minimum second-layer catalogue is a different object from the 174-row three-leaf tree: its already replaced probability signs and remaining canonical coverage checks must be kept separate.
