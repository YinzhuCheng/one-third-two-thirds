# D9: five-mark reserve, interval reflection, and C77 donor separation (V298)

The main two-successor source ledger now has **3,213 of 3,469** whole analytic exclusions. The existing strict index remains 3,466. Of those, 253 are not yet wholly analytic; three other source references retain separate equality witnesses. The 71 additions below are fixed backward comparison banks with a strictly positive signed sum, not claims that the 71 native weighted sums were re-proved. Banks are fixed before the exterior order is chosen. Separate ledgers: original-weight private-chain 520/1,731 at V296; three-successor 174/174.

## A five-mark initial reserve (+18)

Use a lower ideal on labels 0,1,2,3,4 with predecessor masks (0,0,1,1,3). This means 2,3 require 0 and 4 requires 0,1. Put omitted marks in their actual positions in the exterior, never deleting their placement multiplicities. The first exterior letter, if any, needs 3 or 4. Against reference 01243 the divided signed score for the fixed alternate is 2[4<2]−[4<3]. Fix a genuine exterior word E.

If 3 is forced before E, a negative completion has 2<4<3 entirely in the initial gap. Swapping 2 and 3 is a legal injection to a positive completion: they share the sole predecessor 0, neither has a retained successor, and they remain before every exterior letter. The completion with initial marked order 01432 is an unmatched positive. If 4 is forced initial, 0,1,4 are initial. Group by whether 2 or 3 is additionally initial. For neither, only 2, only 3, or both, the pooled initial-word scores are respectively +2, −1, +8, +7; the initial-word counts are 2, 5, 5, 18. These counts follow by interleaving 2 and 3 after 0 with 4 after both 0 and 1. Only the −1 group can hurt. It puts 3 alone after the first outside letter. Every exterior letter before the first exterior successor of 3 is incomparable with 3, and there are three other marked points incomparable with 3, so there are at most six positive gaps. The all-marked-initial group pays at least 7−6 > 0 within the same E.

This single proof binds 13 occurrences of prefix family C319 and 5 of C323; it needs only the same five retained points, not the different sixth marks.

## Midpoint reflection (+1)

Keep the full marked ideal with masks (0,0,1,1,7,23,23,55,119). Use x=4, y=3, z=5 and divided signed score 2[y<x]+[z<y]−1. Fix a genuine order R after deleting only x,y, and let [a,b] be the legal integer insertion gaps for x and [c,d] the legal y gaps clipped to before z. The score after z is zero. The marked predecessor 2 lies after 0 and below x, so a−c≥1. All native legal exterior letters await y or z (the largest native ideal avoiding both has mask 87, less than 119). At most one marked label (6) can occupy the extra interval after the first x successor and before the y cutoff, so d−b≤1. In a nonempty clipped interval, reflecting both gap positions yields a legal injection of negative completions into positive ones because a+b≥c+d. With tied gaps, use the reflected positive literal order if still tied. For each E, R starting 0215678 then E gives [3,3] and [1,3] and a strictly positive remainder. Thus the extra unit of opening room can pay for a later obstructed slot, without a literal transposition being legal.

## Hold or move a donor according to the first exterior release (+52)

The three structural polynomial scopes below count complete original labelled words. A mask describes the required marked predecessor ideal of the first real exterior letter. The integer bank is listed for the displayed backward events in order.

| Retained masks | Initial required mask contains one of | Events and bank | New rows | Minimum signed count |
| --- | --- | --- | ---: | ---: |
| (0,0,1,1,5,5) | 9, 21, 37 | (2<1,3<2), 1:1 | 10 | 4 |
| (0,0,1,1,7,7,23,39) | 9, 55 | (2<1,3<2,4<3,5<4,6<5), 51:25:12:6:1 | 9 | 90 |
| (0,0,1,1,7,7,23) | 9, 55, 87 | (2<1,3<2,4<3,5<4,6<5), 386:225:114:33:8 | 33 | 9 |

For reproducibility, along any fixed genuine exterior, take the cumulative marked predecessor ideals and group consecutive exterior letters with the same ideal. Pad the realized inclusion chain with zero-length blocks to a saturated flag. For a fixed marked word, if a block of length k receives j marked letters between its first exterior letter and the next block's first exterior letter, its ordered distribution factor is the rising factorial (k)(k+1)…(k+j−1)/j!, with value 1 for j=0. Check every block boundary against the required marked prefix; multiply these factors and sum the marked word's signed score. This gives a low-degree polynomial in the block lengths. Bound the sum of lengths while any fixed mark remains unplaced by its actual incomparable-degree allowance. The continuous bounds in the table follow by changing to Bernstein basis on the resulting simplices or product regions, applying exact rational arithmetic. The integer cutoff grid is not used to establish the signs. Gate checks include both marked points moved into the real exterior and genuinely unmarked first letters allowed by the original canonical rule.

The same six-mark contraction on the wider C77 guards does not admit a common fixed nonnegative reweighting on the seven available backward comparisons. Retaining a physical release point changes the score and retains the insertion multiplicities that the bare contraction cannot use. It does not justify transferring positivity to every remaining C77 row.
