# Width 4 #498 r1: true root cutoffs h4=h5=1

Keep the exact native #498 r1 core, named directions and signed count from the [true-root paper proofs](./D9_W4_NATIVE_498_R1_TRUE_ROOT5_EARLY_PAPER_2026-12-10.md): core (0,0,1,1,7,7,7,23,39), pivot3, actual payments 21×3,43,54×2,65×3,76×2,87×2, original score three times paid weight minus 13 per word. In the present remaining h3=0 room assume \(h_4=h_5=1\) and \(h=h_6>0,\ q=h_7>0,\ r=h_8>0\); all are genuine cutoffs on one fixed exterior word. This permits both roots to be truly late, at the first actual exterior gap. There is no extra bound on h beyond its true D9 cap 4. We show no proof-bearing cutoff scan is needed for the entire short-root-cutoff room.

## Glue the two old actual-root rooms without spending the same word twice

If actual5 is early, the old root5-early account already paid all of its actual4-late subgroup and the old both-roots-early debts. It kept a margin at least 78 and did not spend the bank with both roots early and only 7 late. If actual4 is early but actual5 is late, [the alternate true-root proof](./D9_W4_NATIVE_498_R1_TRUE_ROOT4_EARLY_PAPER_2026-12-10.md) requires only this latter bank, with withheld conditions and actual room cutoff independence as in that proof. Its genuine total \(T(h,q)\) and the new charge \(D(h,q)\) are the previously verified
\[
 T(h,q)=\sum_{k=1}^{q}(369N_k-306L_k+774),\quad N_k=4+h+[k\le h],\quad L_k=\min(N_k,4+k).
\]
The values of the common debit \(D\) (depending only on h,q, not h5/h8) are those of the alternate-root envelope. Thus the actual union of words with at least one early root retains at least \(78+T-D\). This uses the all-early supplier and the only-7-late supplier once each in different actual skeletons. For \(h=4,q=1\) it retains at least \(2179+T-D\): the original early-all supplier 3612 loses at most 1088 on the old doubly late pairs and at most 345 with only 8 late; the new late4/early5 debit is zero at these caps (use the root5 unpaired envelope with q=1,h=4). None of these estimates assumes that a true later root position is illegal.

## Both roots at the true gap 1

The remaining actual words have 4 and 5 in gap1, true 3 early, and 7,8 either in gap1 or later. Their actual order after both 1,2 is constrained only by 4<7 and 5<8. Native 0 is earlier; the true cutoffs for base1 and base2 are at most 1 because both precede both roots. Hold the literal roof order and true actual roof gaps; never alter the exterior order. Let \(N\) be the number of real 6 holes after the first exterior (and after the most recent base when it is in that gap), \(L_5,L_7\) those before the named roofs, and \(Q=6([5<4]+[8<7])-7\).

If 0,1,2 are all early, the actual early 0,1,2,3 words number eight, three of which pay 21. If 6 is early, the exact additional count is three (extra slot after 3 when it is after the base, including one extra 21-payment): hence its early account is \(11(Q+3)+36\). If the latest base is in gap1, 6 must come after it; there are \(n\) extra admissible early-base-plus-gap1-prefix arrangements, with \(m\) hits of 21, according as neither 1/2, only 1, only 2, or both may be late: \((n,m)=(0,0),(2,2),(3,0),(7,3)\). In particular when both can be late there are two literal orders of 1,2 if both actually occupy gap1, 21 paying once. All s1 choices precede the held root positions and preserve exactly the same actual later 6 slots. Throughout, 43 is false. Thus putting \(u=8+n,\ v=27+9m\), the genuine formula is
\[
 u(QN+9L_5-6L_7)+vN+11(Q+3)+36.
\]
There are only four coefficient pairs \((u,v)=(8,27),(10,45),(11,27),(15,54)\) of this common identity, not four exterior laws.

When both roofs 7,8 also lie in gap1, its six genuine roof shuffles give
\[
 J_0=6(v-u)(4+h)-30u+348 .
\]
When only 7 is later in actual gap \(k\in[2,q]\), put \(N=3+h+[k\le h]\), \(L=\min(N,3+k)\); the three roof shuffles give
\[
 J_7(k)=(9u+3v)N-18uL+36u+306.
\]
This is positive for every possible \((u,v)\), e.g. its common lower bound with \(L\le N\) is positive for \(N\le8\). When only 8 is later at actual \(l\), its three shuffles instead give
\[
 J_8(l)=(3v-15u)(3+h+[l\le h])+6u+42.
\]
These follow from the sums of \(Q,L_5,L_7\) of the same true three-/six-word roof shuffles, preserving actual first-gap ties.

When both roofs are later, consider real \(2\le k\le l\), put \(N=2+h+[k\le h]+[l\le h]\), \(A=\min(N,2+k)\), \(A'=\min(N,3+l)\). In the 78 direction and its true reversed 87 direction, respectively, the signed score after summing the genuine 45/54 shuffles is
\[
 U=(2v-8u)N-12uA+27u+50,\qquad
 V=(2v+4u)N-12uA'+27u+182 .
\]
The true second order is available as a companion to the first if \(l\le q\); it uses the same two ordinal slots, including the distinct literal order when tied. An unpaired 87 alone is positive, since \(A'\le N\le8\) and the displayed four pairs give \(V>0\). Hence we may drop only its unused positive remainder. The sum of the two true directions belongs to one room before taking the negative part.

## Common scalar bound and the residual payment

For each h,q and coefficient pair, take \(J_0+\sum_{k=2}^{q}J_7(k)\); add \(\min(0,J_8(l))\) over \(2\le l\le5\), and \(\min(0,U+[l\le q]V)\) over \(2\le k\le q,\ k\le l\le5\). This is a conservative extension only of nonpositive terms from the actual \(r\) cutoff. The two sums have the exact same real origin for all four pairs. The following lower envelope is found by substituting the four coefficient pairs into these few explicit one-/two-position sums; the minimizing pair is \((11,27)\) in each entry.

| \(h\) \ \(q\) | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|
| 1 | −414 | −237 | 242 | 1023 | 2106 |
| 2 | −738 | −999 | −712 | 209 | 1764 |
| 3 | −1062 | −1279 | −1344 | −857 | 422 |
| 4 | −1386 | −1559 | −1402 | −1029 | −104 |

These arithmetic sums are on the common formula, not tests over true exterior cutoff vectors. Adding \(78+T(h,q)-D(h,q)\), with the indicated 2179 replacement for h=4,q=1, gives minimum strict margins over q of \(626,488,240,521\) respectively for \(h=1,2,3,4\). Each supplier is part of the same real fixed exterior word, and its actual root placements make it impossible to share a paid word with the new both-roots-late debt.

## True control and remaining scope

Append actual exterior masks (11,703,1727,3775,247), with the first four forming a chain; the last is incomparable with the chain. The numeric exterior order gives real cutoffs (0,0,1,0,1,1,4,1,5). The core contributes width four; the outside chain meets only a width-three incomparable core set at its first point (the named relations 2<4,5,6,7,8 and 4<7,5<8 bound this), and its common incomparable core with the last exterior is just one mark, 8. Exact maximum incomparable degree is nine, and the last actual point is incomparable with 3. The two-roots-late subaccount alone is **−1386** over 1749 real words. The both-early balance is 5698, with actual one-root-late contributions −1044 and +2330, giving true total 5598 over 10083 words. This one diagnostic is not a proof-bearing sign check.

Only the real \(h_4=h_5=1\) subdomain of the both-roots-variable remainder is closed here. At least one larger root cutoff, and other original references, are outside this extension.
