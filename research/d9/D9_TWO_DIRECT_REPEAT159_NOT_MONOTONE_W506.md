# Repeating an exterior gate reverses the effect of tightening another gate

This is a fixed-exterior result, not a proof of the full native two-direct key. The same marked score and the same added precedence have opposite effects in two genuine degree-nine windows. A shared positive lower bound nonetheless covers all four windows.

Label the ten marks 0 through 9, with predecessor masks `(0,0,1,1,7,7,23,23,39,119)`. The original signed score of a labeled extension is

`F = -10 + 12[2<1] + 3[4<3] + 3[7<5] + 6[6<7] + 6[8<6]`.

The outside points form a true chain with marked prerequisite masks `(11, 159 repeated 1+k times, M, 511, 511)`, where k is 0 or 1 and M is 223 or 255. All four parent posets have width 4 and maximum incomparable degree at most 9. A third mask 159 is impossible under the same outside pattern: mark 9 already has three internal incomparables and all outside labels omit it. Switching from M=223 to 255 adds only the prerequisite mark 5 to that gate.

## Exact restoration and a positive bound

Retain one 159 and delete the other k, if present. Let r be the number of marks in the strict interval between the retained 159 and M. Restoration is a shuffle of the r marks and k extra points with each internal order held fixed, hence a binomial factor `choose(r+k,k)`. The marked score does not change. For reduced M=223, the signed bins are `16579,1158,-1952,-1001,-189` with counts `14456,7830,3431,1085,180` for r=0 through 4. They can be reproduced by ideal recursion: when adding j to an ideal I, accumulate each bank weight whose right endpoint is j and whose left endpoint already lies in I; subtract ten per complete word. Track r only when a mark is added after the retained 159 and before M. This finite calculation is explicitly part of the bound.

If S(k) denotes the restored raw sum, S(k)/(k+1) has a decreasing weight at r=0, constant weight at r=1, and increasing weights on the negative bins thereafter. Thus S(k) is at least `4045(k+1)` throughout the physically allowed range, since S(1)=8090.

## The same precedence removes a different signed layer

Put H=2+k and p=H+1. With M=223, adding the mark 5 prerequisite deletes exactly the words where 5 follows M. These have 5 and 8 in exterior gap p; 6 must be earlier because M already requires 6. The placed suffix 5,8,9 has four distinct orders/slots: 9 can be in one of the two later gaps or contemporaneous with 8 in either literal order. The original head score per suffix has the four disjoint contributions below. “Initial” means before the first exterior element.

| Actual head group | Raw score per suffix |
|---|---:|
| 7 initial | 62−20H |
| 7 in gap 1, 4 initial | 110−20H |
| 7 in gap 1, 4 late, 2 initial | 28−20H |
| 7 in gap 1, 2 late | −3−21H |

For the first row, initial 6 contributes +62, then H positive gaps contribute −20 each. In row two, initial 6 contributes +64; the H+1 legal cuts through gap H contribute −20 each, plus +66 on the sole cut before 7. Row three uses the same cuts after 4, with increment +48 on the one cut before 7. In row four, the three eligible initial orders of (0,1,3) give −21 per cut and +18 on the cut before 7. The total deletion is `4(197−81H)=140−324k`. Consequently tightening the gate decreases the whole score by 140 when k=0, but increases it by 184 when k=1. With epsilon 0 or 1 for the tightening, all four raw sums are bounded below by `4045(k+1)−140 epsilon+324 k epsilon>0`.

| Copies of 159 | M=223 count and raw | M=255 count and raw |
|---|---:|---:|
| 1 | 26982, +14595 | 26414, +14455 |
| 2 | 45649, +8090 | 44937, +8274 |

This separates the two assertions: an appropriately normalized restoration bound proves positivity, but tightening a real outside gate is not monotone for the original signed score. No cross-exterior averaging or unweighted reassignment is used.
