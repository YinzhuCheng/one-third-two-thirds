# Native #112 reference 4: an early-rank paper transfer from #108

Pinned zero-based original core (0,0,1,1,2,5,13,47), in the source member two_chain/length_two_certificates.json. Native ref r4: 01235746 mode0 [[13,1]], paying only 4<7, score 3N47−N. This exact bank is structurally related to [#108's 4<7 bank](D9_W45_NATIVE_108_R2_R4_SHARED_PAPER_2026-12-10.md) but the added true predecessor 5 of label7 removes its sole negative retained tape.

Fix any genuine exterior order and retain a word after deleting the actual chain 1<4. Because the original core is a true lower ideal, label1 has no predecessors and label4 has only predecessor1. Their permitted positions are the first a or b real gaps respectively, with a≤b. For each insertion of1 in gap i<a, insert4 in a gap j with i≤j<b, retaining the unique genuine relative order when tied. The true word multiplicity is \(N=ab-\binom a2\). Let u be actual held rank of 7. Then a≤u since 1<7; the strict original required predecessors 0,2,3,5 are all present and before7, hence u≥5. Original label4 has six incomparable core points, and thus at most three exterior incomparable points in D9. With six retained core labels and these at most three exterior positions, b≤10.

If b≤u, all insertions pay 4<7. Otherwise the paid count is \(au-\binom a2\) and the same retained tape has score
\[
3N_{47}-N=a(3u-b-a+1)\ge a(2u-b+1)\ge a>0 .
\]
Thus there is no paid donor or finite guard to construct in this particular sibling. This argument uses neither mode-1 terminality nor an extra canonical gate, and retains the integer multiplicity for the tied 1/4 slot. Aggregation over actual tapes proves only this original bank.

Physical check: append three incomparable real outside points above masks (19,19,19). Exact width 5 is witnessed by {6,7,8,9,10} and by the five chains (0,2,5,7),(3,6),(1,4,8),(9),(10); max incomparability degree is 7. Direct ideal-DP gives (N,N47)=(20694,20064), score39498. This demonstrates ambient width-five structural scope, not strict-majority/no-balance reach. Other original #112 references are not included.
