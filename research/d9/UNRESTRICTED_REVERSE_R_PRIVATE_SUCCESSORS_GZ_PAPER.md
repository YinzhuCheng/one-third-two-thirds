# Private successors of \(r\) in the reverse \((g,z)\) exit

**Independent SIGN.** Start with the [complete one-private-successor reverse model](UNRESTRICTED_PRIVATE_SUCCESSOR_REVERSE_FINITE_AUDIT.md), \(p>2/3,\ X,M<1/3,\ R\le M^2,\ W\ge1/3\). Enlarge \(U(r)\) by a nonempty family of points \(d\), each with \(D(d)=D(r)\cup\{r\}\), \(U(d)\subseteq B\), and incomparable to the other marked labels \(i,j,a,b,x,z,g,h\); no other change to the complete true relations. Then on the original uniform law the same fixed pair satisfies
\[
1/3<Z=\Pr(g\prec z)<5/9.
\]
No conclusion for the neighboring exits or for D9 grade counts.

For the upper end use the established disjoint \((g,z)\) swap and the rotation \(agrz\mapsto rz ag\) on their four actual positions (the image is \(r,z,a,g\), in order). In the former \(r\) is fixed; in the latter it only moves earlier, so none of its new successors obstructs. The same inverse separation and \(R\) correction give \(Z\le(1+R)/2<5/9\).

For the lower end use the same original-word score as in the signed old proof:
\[
\sigma=9+6[g\prec z]-9[g\prec x\text{ or }g\prec b]
-15[x\prec z]+3[x\prec a]+2[a\prec b]+3[a\prec \max_\prec S].
\]
Freeze the actual outside words and all the positions of the new points. Only the earliest such point matters to \(r\)'s highest legal slot. If \(r\) is before the last \(S\), it remains in the frozen prefix in the old argument, so its payments are unchanged. Otherwise cut at the last \(S\), freeze the actual slots of the remaining \(r,x,z,h\) and the unplaced \(a,b,g\), and retain the true lower bounds of \(x,g\). A late \(g\) after a \(B\) point remains a fixed late slot in the score. At least one of \(a,b\) is unplaced, since the last \(S\) is a predecessor of one of them. Relative to the old group the new constraint is simply that \(r\) occupies one of the first \(m\) active slots.

If \(a\) is already out, freeze \(r,b,g\) as applicable and three slots for \(x,z,h\). Their permissible sequences are a prefix of \(zxh,xzh,xhz\) because \(x<h\), and \(x\)'s cutoff only deletes earliest \(x\) options. Only two combined scores can be negative: all three sequences when \(g,b\) are in that order between the first and second slots (total \(-3\)), and the first two sequences when they are in that order between the second and third slots (total \(-5\)). Swap \(b,g\) in their actual slots. \(g\) only moves later and \(b\)'s predecessors are already in the fixed prefix. The new totals are \(15,13\), respectively, with unique inverse and \(b\prec g\), hence cannot recur as negative groups. If \(b\) or \(g\) is already left the same calculation has no deficit.

If \(a\) is active, \(r\) can be at most third if \(b\) is already seen, and fourth if both are active. If the cutoff only deletes the last possible rank of \(r\), then the deleted words have all the participating \(a,b,g\) before \(r\). For each such head the three \(x,z,h\) continuations sum to \(-12\) or \(-6\) when all are available. If any such word is feasible but the \(x\) lower bound allows only \(zxh\), then \(x\) must occupy the penultimate slot and every allowed word is pointwise nonnegative. Thus either the old nonnegative group can be restricted by deleting only a nonpositive subtotal, or the surviving group is already positive termwise. A truly earlier cutoff leaves only the tails after \(r\), \(br\), or \(ar\).

For these remaining tails remove \(z\). In a fixed bottom order, let \(u,v\) be the ranks of \(x,g\) and \(\lambda,\mu\) their first allowed tail ranks. Insert \(z\) after \(k\) elements. The inequalities \(u+[k<u]\ge\lambda,\ v+[k<v]\ge\mu\) cut out an initial range \(0\le k<\ell\). Let the part of the score independent of the \(z\) slot be \(c_0=9-9[W]+3[x\prec a]+2[a\prec b]\), with the early-\(a\) term absent here. The entire range contributes
\[
\ell c_0-15(\ell-u)_++6(\ell-v)_+.
\]
It suffices to compare the four breakpoints. With \(b\) already out, including the \(br\) case, only bottom order \(agxh\) can cost, at worst 12; in its admissible negative regime \(\lambda\le3,\mu\le2\), the orders \(axhg,axgh\) pay at least 18. With \(r\) first and both \(a,b\) active, permute \(x,a,b\), append \(h\), then insert \(g\) after \(a\). Only \(xagbh,axgbh,agxbh,bagxh\) can be negative, with losses at most \(27,30,9,12\). Any such loss gives \(\lambda,\mu\le4\). The four distinct orders \(abxhg,abxgh,baxhg,baxgh\) then supply at least 96 if \(\lambda\le3\), or 120 if \(\lambda=4\). The payers are disjoint from the negative orders.

For \(ar\), the bottom orders \(xbhg,xbgh,xgbh,bxhg,bxgh,bgxh,gxbh,gbxh\) have unconstrained contributions \(1,7,-32,16,22,-2,-11,4\), totaling 5. With \(\lambda=1,\mu=2\), only actually \(g\)-first words in the two \(g\)-first bottom orders are removed, retaining their \(z\)-first positive subwords; the net deleted score is \(-11\). For \(\lambda\ge2,\mu\le2\) only \(gxbh,bgxh\) can lose, at most 11,2, and \(bxhg\) then pays at least 16. If \(\mu\ge3\), only \(xgbh\) at \(\mu=3,\lambda=1\) or \(xbhg\) at \(\mu=5,\lambda=1\) can lose, at most 11 or 1, with \(bxhg\) contributing at least 14. Each claim follows by the displayed slot sum; the independent check corrected the distinction between a bottom order starting with \(g\) and a restored word actually starting with \(g\). Scores are added only in their own frozen original groups.

Therefore the prior lower score remains nonnegative under the extra cutoff; the original strict signs and \(W\ge1/3\) give \(Z>1/3\). The proofs for one or many such points are identical after freezing their actual positions; no mixing of projected uniform laws is used.
