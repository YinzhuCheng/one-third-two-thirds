# D9 author node 559: exact first gate 31, arbitrary second, full-body tail

Use the original unconditioned bank from [the complete finite proof](D9_TWO_DIRECT_AUTHOR559_EXHAUSTED_B_COMPLETE_ORIGINAL_W521.md), on marked ideal (Q=(0,0,1,1,7,7,23,39,119,503,503)) and actual degree at most 9. Every real gate contains 0,1 by scope and 3 by actual degree saturation. Here the first gate is exactly 31, the second can be any of the 15 eligible literal gates, and all subsequent actual gates, if any, are among (511,1023,1535,2047). This is a short fixed-cut sign calculation for that family, independently reviewed, not a table-free proof on arbitrary later nonterminal gates.

The nine real orders of labels 4 through 8 are `45678 45687 45768 46578 46587 54678 54687 54768 57468`. Labels 9 and 10 must succeed those five labels, and their actual relative order is retained. Fix that terminal orientation and the real cuts of all labels after the second gate. A first such cut (D) is at least 5, or put (D=7) if there is none. Each literal gate requiring all nine nonterminal marks admits a cut at 5 or later; testing only the earlier terminal raises this to 6, and testing the later terminal (or both) raises it to 7. Thus fixing an actual later vector does not restrict any of the nine body orders at its cuts.

Write (d) for the second gate cut and (j) for the first gate cut in the body followed by terminals. The first admits (j) from the real rank of 4 up to (d). The three true backbones 012, 021 and 102 admit (j+3,j+3,j+2) placements of 3. Exactly (j+3) placements satisfy (2<1). For each allowed body and first cutoff the exact original net score is
[
12(j+3)+(6[5<4]+3[8<7]-7)(3j+8).
]
For each (d), sum this over those nine-body prefixes actually containing every bit of the second gate and over original allowed (j). The list below gives columns (d=1,2,3,4); all non-full-body seconds share (+463,+655,+865) in columns 5,6,7.

| Second gate | 1 | 2 | 3 | 4 | Sum through 5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 11, 15, 31 | −79 | −5 | 133 | 289 | 801 |
| 47, 63 | 0 | 54 | 133 | 289 | 939 |
| 95 | 0 | −59 | 91 | 289 | 784 |
| 127 | 0 | 0 | 91 | 289 | 843 |
| 175, 191 | 0 | 0 | 42 | −61 | 444 |
| 255 | 0 | 0 | 0 | −61 | 402 |
| 383 | 0 | 0 | 0 | 350 | 813 |

Summing through the actual (D) cannot reduce the last column. Each original labeled second gate position, including ties, counts once. Equal cut columns for different literal masks are a consequence of earlier requirements in this fixed exterior order, never a change in actual poset edges. At 383 and (d=4), the only bodies are 45687, 46587, 54687, so all hit (8<7). If the second gate is itself full-body 511/1023/1535/2047, hold its cut as part of the later vector. The legal columns 5,6,7 are separately positive (+463,+655,+865); enforce the precise terminal requirements before summing. This keeps both genuine orientations at their original, potentially unequal, weights.

Physical fixed-order replays include exact second 383 on actual mixed terminal suffix (respective terminal orientation totals (8435/+6895) and (5730/+4614)), exact second 1023 with mixed suffix ((3084/+2175) and (1202/+865)), and two true 31 gates ((7784/+4642) over both orientations). The independent audit reproduced these counts as well as each literal gate column. No tally changes.
