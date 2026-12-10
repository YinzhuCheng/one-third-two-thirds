# Native #23 r6: strict paper replacement at the real terminal

The pinned two-chain original certificate (SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83) has core ancestor masks (0,0,1,1,2,5,13). Its sixth row is 0123546, mode 1, [[9,1]]. Incomparable pair index 9 is {4,5}; the reference puts 5 before 4, and payment reverses it. The per-extension score is 3[4<5]−1.

Use actual terminal equality Q=K, where K is the complement of the strict successors of the pivot 4. Every exterior letter is then strictly above 4, and above 1 because 1<4. Fix its actual exterior order. Call a core label early if it precedes the first exterior letter (all are early for the empty exterior). The late word and early set are held fixed. If 5 is late, every word gives +2. If 5 is early, 0 and 2 are early by 0<2<5. These are the only extra statuses used; there is no assumption h0=0.

Remove the early chain 1<4. Neither member has other relations to the remaining early labels. The early active lists have sizes 3,4,5, according as 3 is late (forcing 6 late), 3 is early and 6 late, or both are early. All true remaining words in these three classes are:

- 025, rank of 5 = 3.
- 0235, 0325, 0253, ranks 4,4,3.
- 02356, 02365, 02536, 03256, 03265, ranks 4,5,3,4,5.

In a list of length n with 5 of rank r, insert the real ordered chain 1<4 in binom(n+2,2) ways. In exactly binom(r+1,2) of these, 4<5. Early reorderings preserve the fixed late word and all original exterior constraints, so no fictitious copies or weights occur. The three (mass, paid count, score) triples are (10,6,8), (45,26,33), (105,56,63); independent reduced extension enumeration agrees. Together with the late-5 case all nonempty terminal tapes have positive score.

Optional physical control: append three incomparable exterior leaves with full old ancestor mask 19={0,1,4}. This is genuinely terminal, reaches ambient width five, and does not assert reach under the strict majority/no-balance hypotheses. The proof is for a shared native reference, not a width-five-only denominator.