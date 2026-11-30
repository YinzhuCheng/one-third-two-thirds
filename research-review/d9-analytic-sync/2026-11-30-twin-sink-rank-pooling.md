# D9 analytic review: preserving both neutral completion weights

Two original records, `7ac3e14b` and `22a17b23`, now have whole analytic replacements. Their original directed score, after dividing by three, is `2[2<1] + [5<4] - 1`. The proof is applied directly to the actual external order of each record, rather than assuming that switching the two unscored sinks preserves its canonical route or its deadlines.

Removing both sinks leaves an exact multiplicity `(B-r+1)(G-r+2)`, where `r` is the last middle rank and `B <= G` are the two true sink cutoffs. The extra factor counts distinct orders when both sinks share a rank. Initial sinks also change the head count, so their initial correction is counted separately. Bare signed prefixes can be negative and are not used as positivity premises.

Partition by the actual rank of label 4. When 4 is initial, sum over the actual ranks of 6, then the outer rank of 7 and 8. The two axes and the literal diagonal give uniform bounds with the exact sink multiplicity. When 4 is positive, hold 6 and 8 and bound the consecutive literal slots of 7, keeping the order within a tie. With 4 at rank one, the latest two ranks of 8 may genuinely lose. The earlier mandatory ranks of 8 pay at least 85 times the rank-three sink weight, versus at most 77 times that weight in losses within the same external order.

The strict index of the two-successor branch stays at 3,466 of 3,469 records. The independently reviewed whole-analytic tally for this branch increases to 2,048. The original theorem for all D9 posets remains computer-assisted.
