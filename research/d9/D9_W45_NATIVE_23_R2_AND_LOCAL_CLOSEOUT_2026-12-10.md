# Native #23: reference 2 and local closeout

This is the original shared width-four/five core (0,0,1,1,2,5,13), mode-0 reference 0123654, paid 2·21+45+56. Use S=3(2N21+N45+N56)−4N. It is not a width-five-only source node. For this reference the h4=0 part is paper and the h4>0 part is a common finite calculation on local insertion gaps.

## Positive h4: true cutoff geometry

Use the same original canonical gate as r1, h4>0 ⇒ 2 before the first true exterior letter. Hold a complete real exterior/0,2,3,6 word and delete the three actual labels 1,4,5. Let a,b,c count their allowed gaps before their first actual exterior successors (or all gaps if none); 5 also follows 2. Let t,u be the one-based retained ranks of 2,6. Every lift is specified by gaps i,j,k, for 1,4,5 respectively:
\[
0\le i<a,\quad i\le j<b,\quad t\le k<c.
\]
The exact lift multiplicity is m=1+[k=i]+[k=j]. If all three gaps agree this counts the three orders interleaving 5 with the true chain 1<4, not six. For 45, all m orders pay if k>j, one pays if k=j, and none otherwise. All other paid comparisons depend only on the actual gaps. Thus the exact increment to S is
\[
m(6[i\ge t]+3[k>j]+3[k<u]-4)+3[k=j].
\]

There are four retained core labels, so b≤h4+5≤9 and c≤h5+5≤10; a≤b follows from 1<4. The true first-exterior gate gives t∈{2,3} and a≥t+1. The 6 rank is at least 4 because 0,2,3 precede it, and a≠u because 1's first excluded letter is an exterior letter or the endpoint. The expression is nondecreasing in u, so evaluate u=5 if a=4 and u=4 otherwise. Independent integer iteration of just the 371 allowed aggregate combinations (a,b,c,t), with a=t+1,…,9, b=a,…,9 and c=t+1,…,10, gives the following minima over b,c in successive a:
- t=2: 26,39,57,80,108,141,179.
- t=3: 30,37,55,75,102,136.

This is neither a proof by enumerating posets nor an analytic bound without local finite arithmetic.

## Zero h4: disjoint complete-prefix payments

Hold a true exterior order. Then 1,4 precede its first exterior letter, or every core label is early if the exterior is empty. A core prefix is an ideal containing 1,4; independently counting only its true early orders, the possible minimum prefix totals, by bitmask, are:

|Mask|18|19|23|27|31|55|63|95|127|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Minimum S with one fixed late word|−1|−3|0|−6|4|26|123|24|189|

These small integer counts can be read from the orders of the actual early ideal. In the only negative masks 18={1,4}, 19={0,1,4}, 27={0,1,3,4}, the paid 21 is absent, 45 always pays and 56 pays precisely when 5<6 in the suffix. Hence each original early order has score −1 if 6<5 and +2 otherwise.

First fix the retained late word after deleting 2,5, keeping the position of 0 for now. Feasible negative insertions use a gap for 2 before 6 and a gap for 5 after 6. Let L count the feasible gaps for 2 in the late word and H count the feasible gaps for 5 after 6. A nonempty debt implies the actual cutoff of 5 is after 6, so 2 and5 can instead be inserted in the same L initial gaps, including their one true 2<5 tie order. There are then at least L(L+1)/2 donor suffixes. A prefix with p actual early orders has net debt at most pL(H−L−1). The true 5 cutoff leaves at most five exterior letters; with 3,6 held in the late word this gives L+H≤7 for mask19, and with only 6 late L+H≤6 for mask27. Their positive residual debts are bounded by 12 and 18, respectively.

For mask18, also delete 0 to identify the same holding word as for mask19. Each legal late position of 0 before 2 yields a distinct positive L, since the allowed interval now begins just after that actual 0 and ends by the earlier of 6 and the actual 2 cutoff. H stays fixed. Again L+H≤7: the first exterior letter is already before 0, leaving at most four other exterior letters before the 5 cutoff, plus held 3 and6 and the last gap. Here p=1, and the sum of positive debts over all positions of 0 is at most
\[
\max_{1\le H\le6}\sum_{1\le L\le7-H}[L(H-L-1)]_+=7.
\]
Thus masks 18/19 together owe at most 19. Move 2,5 before the first exterior letter and also 0 if needed, retaining the same real late word without those labels. The resulting true early mask55 has total +26. Mask27 similarly uses early mask63 of total +123. The two donor families differ in the fixed early status of 3. A donor is used once: erase the moved labels to recover the common retained word, and charge both 18/19 to the same +26, not twice. Other prefix ideals are already nonnegative. The all-early ideal is distinct and gives +189. No assumption h0=0, no reweighting external order, and no use of a mode-1 terminal gate.

All six original references of shared #23 now have independently checked local replacements. Five are paper proofs on their own original scope; this reference is hybrid as detailed above. The original outer recursion and any whole-width denominator remain separate.
