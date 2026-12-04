# True-cut calculations for the nine-gate theorem

The following calculations use the same marked ideal and original raw throughout. The predecessor masks in tests are actual physical masks. Reduction of a gate is only inside a fixed actual exterior order and never creates ambient comparabilities. The base six-gate argument is [available separately](https://github.com/YinzhuCheng/one-third-two-thirds/blob/5bf1891d5bb8b0c4c2340e2b167c4184cb6f39bd/research/d9/D9_TWO_DIRECT_FULL_LITERAL_GATE_ALPHABET_W514.md). The displayed endpoint coefficient sums are the only finite sign tables used in these early-mark arguments. The larger repeated-gate sign scan does not enter the proof.

## Exactly one literal 31 anywhere in the low/medium/C alphabet

Use original marked ideal Q with closed masks (0,0,1,1,7,7,23,39,119,503,503) and score 3(2[2<1]+[5<4]−1). The original poset has width four/five and Δ≤9. Exactly one outsider has exact gate31; all others have exact gates from {11,13,15,191,255,383}. We sign each actual E individually. No repeated31 claim.

Degree budgets: original mark7 misses four marks, every 11/13/15, the sole31, and every C383, so L+#C≤4. Original mark9 misses marked labels 3,10 and every outsider in this alphabet, so there are at most seven outsiders. The actual 31 gate misses six marks; each low after it in genuine E must be incomparable to it because the low does not require 4 and cannot precede it in P in this orientation. Thus at most three lows follow 31 anywhere in the same E.

If the sole31 follows an A/B/C, the earlier gate has already required all roots and 4: on this genuine E the literal 31 adds no legality constraint beyond effective late15. Keep its own true cut. The six-gate packet proof then applies verbatim: the effective low budget plus actual Cs is ≤5 (the count includes 31), and no reordering or external dependency is changed. More explicitly, 31 can only be among the retained cut coordinates; if it shares an initial cut4 C run moved to5, its requirement 4 remains satisfied. All root restores and body sets are identical for each cut.

Otherwise let h be the number of literal lows before 31 and k between 31 and the first A/B/C. Keep every true cut starting from that first body gate, including later lows, and literal 9/10. Write d for its cut, or d=7 if absent. Degree gives h+k≤4 and k≤3. For each eligible body, j=cut31 lies in [rank(4),d]. The k actual later low placements up to d contribute exactly binom(d−j+k,k), independent of roots since 31 already forced all roots, and the h earlier lows have distinct weak cuts in [0,j]. Summing the original root scores over the latter yields adverse lower coefficient A_h(j)=−6 binom(j+h,h)−3 binom(j+h,h+1)−9 binom(j+h,h−1) and favorable F_h(j)=18 binom(j+h,h)+6 binom(j+h,h+1). Index −1 gives zero. Indeed first cut expected j/(h+1) (h0 gives s=j), while the first11 adverse loss is at most 9 times the mean number of cut0 low labels h/(j+1), from exactly three late-2 choices per leading literal 11 at cut0. First13 late-1 words all hit 2<1 and only add positive weight. First15/31 has no late root.

The actual suffix body rank4 lists (adverse/favorable) are [1]/[2,3] for first medium d3 (if B shares cut3, empty, as all require rank6=4); [1,1,1]/[2,2,3] for first medium d4 (any B fits and later C requires cut≥5); [1,1]/[2] for first C d4; and [1,1,1,1,1]/[2,2,2,3] at d≥5. The short C admits exactly 45687,46587,54687 and any ensuing medium requires cut≥5, while its low/C ties may persist at cut4. The short medium permits 45768,54768,57468 at d3 and adds 45678,46578,54678 at d4. All five prefix elements are present at d≥5; no remaining gate tests terminal 9/10. Multiply each A_h(j) or F_h(j) by binom(d−j+k,k), and sum j from each actual listed rank4 to d. Exact sign-bearing small table; columns medium d3, medium d4, C d4, all-nine d5,d6,d7:
  (0,0)   66 132 0 219 315 420
  (0,1)   66 162 −36 345 660 1080
  (0,2)   57 135 −120 360 1020 2100
  (0,3)   39 24 −270 114 1134 3234
  (1,0)   177 378 −30 690 1128 1671
  (1,1)   165 405 −168 927 2055 3726
  (1,2)   129 252 −450 729 2784 6510
  (1,3)   69 −153 * −348 2436 8946
  (2,0)   345 741 −180 1443 2763 4626
  (2,1)   297 648 −570 1521 4284 8910
  (2,2)   201 135 * 372 4656 13566
  (3,0)   564 1140 −600 2262 5304 10209
  (3,1)   447 711 * 1497 6801 17010
  (4,0)   819 1395 * 2517 8205 18798
Asterisks excluded by degree. Table entries use the original support and unnormalized weights, not a scan of actual parents.

For eligible C d4 debts except (0,3), raise every initial tied suffix cut4 to 5; only low/C labels can occur in that block. Each original preimage is specified by the run length raised. The size of the pool of late lows plus Cs is at most 4−h−k, so multiplying each C debt by that bound is strictly below its d5 stock in the table. For (0,3), the C is unique by mark7 and there is no later low by the physical six misses of 31. At most two media follow C by mark9's exterior bound. Their true cuts belong to {5,6,7}, yielding at most six initial debt vectors for each literal tail and same E. Send each to the single true all-7 vector, charging ≤6·270=1620 from its stock ≥3234. This is disjoint from any ordinary d5 loan, because (h,k) is fixed by E and this row uses no ordinary loans.

The only surviving medium exception is (1,3); the candidate (0,4) is physically impossible by the budget of 31. Here h+k=4 implies no C or later low and at most two media by mark9. At d4 the subsequent medium, if present, has at most four cuts, and at d5 at most three. Send all such real debts to the true all-7 vector, with liability ≤4·153+3·348=1656 against ≥8946. This donor is disjoint from the C route. Empty body suffix uses d7 and no transfer. Every admissible E is positive; in the two exceptional rows the all-7 packet is strictly positive even after paying all debts. All transfers preserve exact E, all non-cut data and literal orientation.

Physical (1,3) control: append (11,2079,2063,10255,26639,63679,129279), in literal E p,31,q,r,t,A,B. Original width4 Δ9 by degrees (1,3,3,9,7,8,9,9,9,9,9,8,9,8,8,8,4,3), antichain {9,10,31,q}, and chain cover {0,2,4,6,8,9},{1,5,7,10},{3,p,q,r,t,A,B},{31}. Exact true E gives (438012,146724,152856,+24876). For original 9<10, the actual suffix cuts (4,4),(5,5),(7,7) give respectively (4830,1602,1575,−153),(17872,5962,5832,−348),(69594,23436,25704,+8946).

Physical (0,3) control: append (31,15,4111,12303,31103,30911,96511) in literal E R,q,r,t,C,A,B. Original width4 Δ9 by degrees (1,3,2,9,6,7,8,9,8,9,9,9,8,8,8,5,5,4), an antichain {9,10,R,q}, and chains {0,2,4,6,8,9},{1,5,7,10},{3,R,A,B},{q,r,t,C}. Exact true E gives (216712,77206,66100,+11400). On 9<10 actual cuts (4,5,5),(5,5,5),(7,7,7) give (1124,403,228,−270),(6622,2364,1932,+114),(23114,8204,7784,+3234). In particular the ordinary cut5 donor really is insufficient here. Both physical replays are exact ideal DP under original labeled transitions and stated actual cut conditioning. Author-stage, not publication or native grade.

## Exactly one literal 47 anywhere, no 31

The actual marked ideal Q has masks (0,0,1,1,7,7,23,39,119,503,503). Use original integer raw score 3(2[2<1]+[5<4]−1). The original parent has width four/five and Δ≤9. Outside it has one exact gate47 and arbitrary labeled 11/13/15/A191/B255/C383. The claim signs every actual E individually and says nothing about coexistence with 31.

Mark7 misses four internal labels, the literal47, every low and C, so L+#C≤4. Literal47 misses six marks and every low after it in a genuine E: 47 requires 5, the low does not, and the opposite comparison would contradict E. Thus at most three actual lows follow 47. If 47 is after any A/B/C, the earlier gate already required all roots and 5. For this E the exact word constraints agree with treating 47 as a late15, retaining its true cut; 47 counts in the same mark7 budget, and moving its cut from4 to5 never removes 5. The previously established six-gate packet proof applies without changing original weights.

Otherwise h lows precede 47, and k lows lie between 47 and the first A/B/C; h+k≤4, k≤3. Fix all true cuts from that first other body gate onward, including any late lows, and literal 9/10. Let d be its cut or d=7 when absent. The true j=cut47 ranges from rank(5) in the chosen body to d. The k subsequent lows admit binom(d−j+k,k) distinct weak lists, since all roots are already required. For the h earlier lows, summing over their actual weak lists gives lower adverse and favorable values
 A_h(j)=−6 binom(j+h,h)−3 binom(j+h,h+1)−9 binom(j+h,h−1),
 F_h(j)=18 binom(j+h,h)+6 binom(j+h,h+1).
Indeed the baseline early first cut has mean j/(h+1) (h0 means s=j); for leading literal11 its genuine late-2 multiplicity is three per leading literal11 in cut zero until the first stopper (body, another literal gate requiring 2, or the true47), at most three times the mean zero-cut occupancy h/(j+1). Only adverse loses raw, at most 9 per such gate. A leading13 gives only positive late1 extras; leading15 or first47 no extras. No changed weights or terminal permutation counts.

The exact body orders are as under the literal A/B/C cuts. Medium first d3 gives 45768,54768,57468, or empty if B also cuts at3 (all require rank6=4). Medium d4 adds 45678,46578,54678, each fitting any actual B cutoff≥4; subsequent C needs cut≥5 because prior 7 and own 8. C first d4 gives only 45687,46587,54687; Cs may tie there and subsequent media need cut≥5. At d≥5 all nine body prefixes are possible. Their adverse/favorable rank5 lists are [2]/[1,1]; [2,2,3]/[1,1,1]; [2,3]/[1]; and [2,2,2,3,3]/[1,1,1,1] respectively. For each pair h,k, sum the above coefficients with binom(d−j+k,k), from each listed actual rank5 to d. Exact sign-bearing small table, columns medium d3, medium d4, C d4, all-nine d5,d6,d7:
 (0,0) 153 273 54 414 510 615
 (0,1) 297 684 168 1266 1776 2391
 (0,2) 489 1377 372 3015 4791 7182
 (0,3) 729 2424 690 6129 10920 18102
 (1,0) 357 684 96 1122 1560 2103
 (1,1) 633 1521 300 2943 4503 6606
 (1,2) 993 2880 666 6489 10992 17598
 (1,3) 1437 4887 * 12612 23604 41202
 (2,0) 645 1281 60 2223 3543 5406
 (2,1) 1065 2592 306 5121 8664 14070
 (2,2) 1605 4671 * 10572 19236 33306
 (3,0) 1011 1992 −195 3519 6561 11466
 (3,1) 1578 3744 * 7242 13803 25269
 (4,0) 1440 2646 * 4398 10086 20679
Asterisk means C physically excluded (not omitted arithmetic). The computed suppressed C entries are respectively +1236,+780,−21,−894.

The sole possible liability is (3,0) with first C cut4. Mark7 then forces exactly one C and no later low. Every later medium cut is ≥5. Raise only the actual first C cut to5, leaving all other cuts and literal terminal both fixed, in the same E. This is injective at the level of original packets, pays ≤195 from ≥3519, and does not borrow from any other orientation. Empty suffix uses d7. All groups are strictly positive apart from paid debt and empty feasibility, yielding the claim.

A true late-2 control attains both bounds: append closed masks (11,2059,6155,14383,31103,30911) on p,q,r,R,C,A, with literal E this order. There is a real chain p<q<r<R below both incomparable C,A. Width4 by antichain {9,10,C,A} and chains {0,2,4,6,8,9},{1,5,7,10},{3,p,q,r,R,C},{A}; original degrees (1,3,5,9,7,6,8,9,7,8,8,8,8,8,6,4,5). True E totals (N,H21,H54,raw)=(276528,87528,124512,+69120). At literal 9<10, true suffix vectors (4,5)/(5,5) have respective original (2397,728,876,−195)/(14047,4374,6472,+3519). Exact ideal replay counts actual labeled transitions and true cuts. Author-stage only; no publication/grade.

## One true 31 and one true 47 in the literal low/medium/C alphabet

The actual marked ideal Q has closed masks (0,0,1,1,7,7,23,39,119,503,503), and original raw score 3(2[2<1]+[5<4]−1). Assume original width four/five and Δ≤9. There is exactly one actual outsider of each gate 31 and 47; every other exact gate is 11/13/15/191/255/383. We sign each true E individually, not hypothetical exterior orders.

Mark7 misses four internal marks, both special labels and every low or C, so L+#C≤3. Mark9 misses marked 3,10 and every outsider, so there are at most seven outside labels. If either special follows an actual A/B/C, its actual requirement (4 or 5 and all roots) has already been forced, so it is an effective late15 preserving its own cut on E. Apply the sole-other proof or the baseline six-gate proof if both are late. Counts of effective lows use the same mark7 budget; ordered legality is unchanged. For any bound on lows after the remaining special, the effective late special is also originally incomparable to the remaining early special: their exact marked requirements are opposite. Thus all degree bounds used for the reduced E still hold, and if a late special is shifted from4 to5 its prior condition stays satisfied.

If both specials precede the first A/B/C, let h,k,m be the actual numbers of lows before the first, between them, and between the second and first other body gate, respectively. These are fixed by E. We have h+k+m+#C≤3. The first special has six marked misses and is genuinely incomparable to the other special and to every later low (missing its marked requirement and lying later in E). Hence k+m≤2; the same bound counts even later true lows where relevant. Fix true suffix cuts and the literal terminal orientation; d is its first cut, or d=7 if the suffix is absent. For each eligible body let (u,v) be actual positions of marked (4,5) or (5,4) in the order appropriate to the two specials. Their true cuts j,l satisfy u≤j≤l≤d and v≤l. The intermediate and post-special early lows have exactly binom(l−j+k,k) and binom(d−l+m,m) true weak lists. The root restoration before the first special, after summing earlier h lows, gives adverse lower weight A_h(j)=−6 binom(j+h,h)−3 binom(j+h,h+1)−9 binom(j+h,h−1) and favorable F_h(j)=18 binom(j+h,h)+6 binom(j+h,h+1), negative-index convention zero. This follows from baseline first-low cut mean j/(h+1) and literal leading11 late2 loss at most 9 times mean zero-cut occupancy h/(j+1); leading13 extras are positive and no omitted root remains after the first special.

The true prefix orders in column classes are: medium d3 = 45768,54768,57468 (empty only if a B cuts simultaneously at3, all require rank6=4); medium d4 adds 45678,46578,54678, which fit any B cap≥4; C d4 = 45687,46587,54687; d≥5 all nine. A later C after any medium needs cut≥5, and a later medium after C at4 needs ≥5. Low gate cuts impose no extra body constraint. In each row sum the relevant A/F coefficients over j,l and multiply by the exact two list-count factors above. Integer table columns medium d3, medium d4, C d4, all-nine d5,d6,d7. These are the sign-bearing endpoints, not a parent census. In each table the row key is hkm; C column when h+k+m=3 is physically excluded and shown as *.

31 then 47:
000 75 210 3 432 747 1167
001 84 306 15 753 1500 2667
002 93 420 36 1209 2709 5376
010 66 192 −72 465 1125 2205
011 66 222 −108 579 1704 3909
020 48 90 −213 237 1257 3357
100 189 537 −60 1167 2295 3966
101 201 720 −78 1809 4104 8070
102 213 927 * 2652 6756 14826
110 153 408 −318 1017 3072 6798
111 141 387 * 924 3996 10794
120 93 27 * −12 2772 9282
200 345 924 −342 2025 4788 9414
201 345 1107 * 2628 7416 16830
210 249 459 * 972 5256 14166
300 528 1200 * 2394 7698 17907

47 then 31:
000 195 558 144 1116 1626 2241
001 237 927 276 2319 3945 6186
002 279 1380 450 4149 8094 14280
010 363 1227 348 2841 4617 7008
011 429 1902 594 5337 9954 16962
020 579 2250 666 5931 10722 17904
100 435 1281 258 2661 4221 6324
101 513 2034 498 5193 9414 15738
102 591 2943 * 8952 18366 34104
110 753 2598 624 6165 10668 17274
111 873 3915 * 11148 21816 39090
120 1155 4563 * 12246 23238 40836
200 753 2220 246 4689 8232 13638
201 861 3375 * 8604 16836 30474
210 1233 4239 * 10080 18744 32814
300 1134 3222 * 6642 13203 24669

For each adverse C d4 packet, raise the entire initial cut4 suffix run of C/low labels to5. No actual medium can share it. Original E, later cuts and terminal orientation remain. Preimages are indexed by actual shifted run length and number at most 3−h−k−m: this is all eligible late lows plus Cs by mark7. In all seven debt rows, multiplying the C debt by that bound gives strictly less than its indicated d5 stock, including 020 with liability 213 versus stock 237. Only other debt is 31-first row 120 at d5. Degree forbids C and later lows there; mark9 leaves at most two actual media. Send each true suffix vector with d5 to the all-7 suffix vector, keeping actual E and terminal order. A second medium has three possible cuts (5,6,7), so liability ≤36 versus stock 9282. No overlap with C payment because these parameters exclude C. Empty suffix uses d7 directly. There is always strict retained reserve, even when the all-7 packet is used.

Physical 020 near-reserve parent: append closed masks (31,15,4111,12335,31103,30911) on R,q,r,S,C,A in that literal E. Width4 Δ9 (original degrees 1,3,2,9,6,6,8,9,7,8,8,9,8,8,7,4,5); chain cover {0,2,4,6,8,9},{1,5,7,10},{3,R,C},{q,r,S,A}, antichain {9,10,R,q}. Exact E tuples (N,H21,H54,raw)=(142190,50608,44936,+11886). On literal 9<10, actual suffix (4,5) has (1055,378,228,−213), donor (5,5) has (6473,2310,1932,+237).
Physical 120 parent: append (11,2079,2063,10255,26671,63679,129279) on p,R,q,r,S,A,B in that literal E. Width4 Δ9 (degrees 1,3,3,9,7,7,9,9,9,9,9,8,9,8,8,7,4,3); cover by the same two marked chains, {3,p,q,r,S,A,B}, {R}, antichain {9,10,R,q}. Full true E (432724,145024,152856,+30540). On 9<10 the literal (5,5) packet is (17558,5861,5832,−12), all-7 donor (69280,23335,25704,+9282). Counts are original labeled ideal transitions under exact E and cuts. Author-stage only, no repeated-scope or source-grade claim.

## Eight literal gates, arbitrary multiplicities: fixed original weight

Let Q be the actual eleven-label ideal with predecessor masks (0,0,1,1,7,7,23,39,119,503,503). The original raw score is 3(2[2<1]+[5<4]−1). Assume original width four/five and Δ≤9; every exterior label has exact marked gate in {11,13,15,31,47,191,255,383}, with arbitrary multiplicities and genuine outside comparabilities. Then every actual E has strictly positive original raw. This is an analytic reduction with finite explicit coefficient rows, not an assertion from the larger W516 dynamic-programming census. No native source-grade claim.

**Effective constraints on one genuine E.** A true 31 occurring after an earlier 31 adds no marked condition beyond all four roots, since the earlier one already enforced 4; analogously for 47 and 5. Any 31 or 47 after a true A/B/C is also redundant in this sense, because every A/B/C already enforced both 4 and 5 and all roots. On the fixed literal E, keep only the earliest occurring 31 and/or earliest occurring 47 if before the first A/B/C as active special gates. Treat each other occurrence as an effective gate15, retaining its exact position, identity and cut. This is equality of allowed original words: unchanged earlier active requirements imply every removed constraint at its own later labeled position. If the earlier stopper was another now-effective special, the earliest active occurrence or earlier A/B/C still supplies the needed original predecessor. This equality holds for every candidate cut vector, including donor vectors, and does not assert any equality of original comparabilities or degrees. Root scores are unchanged. In particular one must not infer that an effective low originating as a repeat is incomparable with an active special. The short-cut donor maps below and in predecessor cases operate on those same actual labeled words.

Original mark7 misses four other marks and every actual gate except A/B; thus effective-low count plus active-special count plus C count ≤5. Original mark9 misses marks3,10 and every actual exterior, so ≤7 exterior labels. These bounds apply unchanged after effective cut re-typing. With no active special, use the mathematically identical six-gate weak-cut proof: its budget is exactly the first bound. It signs all true E, including literal repeats after a body gate.

**Coefficient interface.** For one active special or two, use the original cut-sum derivations of the sole31, sole47 and coexistence cases. Fix literal terminal 9/10 and every later cut from the first A/B/C onward (if absent d=7). Let h effective lows be before the first active special. At its actual cut j, summing over the weak h-list gives
  A_h(j)=−6 binom(j+h,h)−3 binom(j+h,h+1)−9 binom(j+h,h−1),
  F_h(j)=18 binom(j+h,h)+6 binom(j+h,h+1).
Here A/F denote 4<5 and 5<4. The baseline first-cut mean is j/(h+1); the only adverse extras arise when the first literal low is 11, three genuine late-2 placements per leading 11 at zero, with count bounded by mean zero occupancy h/(j+1). First13 adds positive late-1 words. Effective special repeats are 15s, not 11s; they cannot supply a late-2 gap. These formulas remain valid without any original special-to-low incomparability assumption. For one active special, multiply by binom(d−j+k,k), where k counts effective lows between the special and the first A/B/C, and require j at least the rank of the special marked gate (4 for 31, 5 for 47) in this body. With both active, retain j,l and require each cut to be at least its own true rank, j≤l. Multiply by binom(l−j+k,k) binom(d−l+m,m), with k intermediate lows and m after second special before first A/B/C. These weights count actual typed lists, preserving every literal label.

Use the same exact suffix body classes for both formulas: medium d3 = 45768,54768,57468 (empty if B also cuts3 since all need rank6=4); medium d4 adds 45678,46578,54678; C d4 = 45687,46587,54687; d≥5 = all nine. The rank limits use the actual position of 4 or 5 in each listed body, not a swapped bank. Neither true terminal point is tested by these gates.

**One active special.** The previous coefficient rows and donor arguments cover all h+k≤4,k≤3. They depend only on the stated mark7/9 budgets, with one exception to explicitly reproduce: if (h,k)=(0,3) and C exists, no other late low can occur, now by L+#C≤4 (three already before C plus one C). Hence the same exceptional all-7 map and its six inverse cut-vector bound are valid even if some lows are repeats. Likewise saturated medium row (1,3) has no C/late low by the mark7 budget. The only new row is (h,k)=(0,4), with no C or late low and at most two actual media (seven-exterior bound). Independently evaluating the indicated integer sums gives raw lower bounds in columns medium d3,d4,all-nine d5,d6,d7:
  active31: 12, −198, −588, 546, 3780;
  active47: 1017, 3897, 11172, 22092, 40194.
For the active31 debts, send all medium cuts to 7 in the same E and literal 9/10. There are at most four actual d4 vectors and three d5 vectors, since the second medium's cut is ≥d and ≤7. Charge at most 4·198+3·588=2556 against 3780. These rows cannot contain C. Empty suffix takes d7.

**Two active specials.** The previous coexistence rows cover all h+k+m≤3 with k+m≤2. Their sole ordinary C loan, raised from a cut4 run to5, uses only the size of the actual pool late lows plus Cs ≤3−h−k−m, not original incomparabilities. The exceptional medium row 120 is saturated and uses only the seven-exterior budget. New rows have h=0 and k+m=3, so C and any later low are impossible and ≤2 actual media. Exact same typed sums, columns medium d3,d4,all-nine d5,d6,d7:
  31 before47:
   (k,m)=(0,3): 102,552,1827,4536,9912;
   (1,2): 66,252,687,2391,6300;
   (2,1): 39,27,−51,1206,4563;
   (3,0): 21,−123,−447,687,3921.
  47 before31:
   (0,3): 321,1917,6732,14826,29106;
   (1,2): 495,2709,8952,18906,35868;
   (2,1): 669,3303,10284,21006,38910;
   (3,0): 843,3699,10950,21870,39972.
Same all-7 donor for the negative rows, retaining literal terminal order: charge ≤3·51=153 against 4563 and ≤4·123+3·447=1833 against 3921, respectively. Since E fixes its row, no donor is shared across rows or the prior cases. These and the earlier rows all retain strict positive stock after charges. Every physical E, and hence the original total, is strictly positive. The coefficient tables used by this reduction are small sign-bearing arithmetic, not an unqualified table-free theorem.

**True repeated-gate controls.** First E=(31,11,11,11,31,255,191) in the physical Δ9 width4 parent with appended exact masks (31,11,4107,12299,30751,63743,63679); its full actual tuple (N,H21,H54,raw) is (280504,100102,81844,+4632). With literal 9<10, actual medium cuts (4,4),(5,5),(7,7) have (2835,1017,735,−198),(11172,3997,2982,−588),(47208,16800,14868,+3780). This realizes the new sole-active31 row. The second E=(31,31,15,15,47,255,191), in width4 Δ9 with appended masks (31,2079,15,8207,24623,63743,63679), realizes both active and (k,m)=(3,0). Full true E (277724,99094,81844,+6924). With literal 9<10, medium vectors (4,4),(5,5),(7,7) give (2744,984,735,−123),(11001,3935,2982,−447),(47037,16738,14868,+3921). Both widths were checked by enumerating genuine antichains on the closed original masks; degree vectors respectively (1,3,5,9,6,8,9,9,9,9,9,9,9,9,9,6,4,5) and (1,3,2,9,6,7,9,9,9,9,9,9,9,9,9,8,4,5). Raw counts are independent exact ideal DP, conditional on original labeled E/cuts, used only as controls. 

## One literal 63 alongside the previously signed six gates

The actual marked ideal Q has closed masks (0,0,1,1,7,7,23,39,119,503,503); retain original raw 3(2[2<1]+[5<4]−1). Assume width four/five and original Δ≤9. There is exactly one literal63 (all four roots plus marks4,5), other gates only 11/13/15/191/255/383. This signs each genuine E, not coexistence with 31/47 or repeated63.

Mark7 misses four internal labels and the literal63 as well as every actual low and C, giving L+#C≤4. If 63 follows any actual A/B/C, the earlier body gate already needs 4 and 5 and all roots; on this literal E its exact word constraints are therefore those of effective late15 with original cut/label retained. Apply the six-gate proof (its actual budget includes the effective 63). Any cut4-to-5 donor still satisfies both requirements.

Otherwise write h for the number of true lows before 63 and k for those between 63 and first A/B/C, h+k≤4. Fix all original suffix cuts and 9/10 order. Let d be its first cut, or 7 with no such suffix. Within a body the lower bound on j=cut63 is max(rank4,rank5), not one of those ranks in isolation. The k following lows have exactly binom(d−j+k,k) weak lists. Sum the true h preceding lists by the usual root coefficients
 A_h(j)=−6 binom(j+h,h)−3 binom(j+h,h+1)−9 binom(j+h,h−1),
 F_h(j)=18 binom(j+h,h)+6 binom(j+h,h+1).
These are adverse 4<5 and favorable 5<4. For clarity the baseline mean of first low cut is j/(h+1), and an initial run of literal 11s at cut zero creates exactly three true late-2 gaps per gate in that run. Their adverse loss is at most 9 times the mean zero occupancy h/(j+1); first13 extras all positive. h=0 sets first cut=j. No low after 63 alters root release.

In the usual body classes (medium d3, medium d4, C d4, all-nine d≥5), adverse/favorable lists of the actual joint rank max(rank4,rank5) are [2]/[2,3]; [2,2,3]/[2,2,3]; [2,3]/[2]; [2,2,2,3,3]/[2,2,2,3]. Specifically medium d3 gives 45768,54768,57468 (or empty if B cuts simultaneously at3, as all require rank6=4); medium d4 adds 45678,46578,54678, which fit B cutoff≥4; C d4 gives 45687,46587,54687. Later C after a medium requires ≥5; after short C all later media require ≥5. All nine are free at d≥5. No listed gate tests terminal 9/10. Summing the coefficients times the actual list multiplier from these lower cuts to d gives the exact lower table; columns medium d3, medium d4, C d4, d5,d6,d7:
 00 75 171 30 288 384 489
 01 93 306 72 666 1050 1539
 02 111 477 132 1275 2325 3864
 03 129 684 210 2169 4494 8358
 04 147 927 * 3402 7896 16254
 10 201 486 54 882 1320 1863
 11 237 801 132 1815 3135 4998
 12 273 1188 246 3249 6384 11382
 13 309 1647 * 5292 11676 23058
 20 393 969 0 1851 3171 5034
 21 441 1476 66 3393 6564 11598
 22 489 2079 * 5652 12216 23814
 30 645 1548 −273 2997 6039 10944
 31 690 2178 * 4842 10881 21825
 40 942 2052 * 3708 9396 19989
Asterisks denote the impossible h+k=4 with C, excluded by real degree, not by a sign assumption. These are small sign-bearing arithmetic sums on true body types.

The sole negative possibility is C-first d4 in row30. The real budget then implies exactly one C and no late low. All later medium cuts are ≥5. Send d4 to genuine d5 keeping all later cuts and literal terminal order; this is injective at packet level, paying ≤273 from ≥2997. Empty suffix uses d7. The all-7 suffix vector is untouched by the donor map and strict. Thus every genuine E in the stated narrow scope is positive.

Physical Δ9 width4 control: append exact closed masks (11,2059,6155,14399,31103,30911) in literal E p,q,r,R,C,A. True low chain p<q<r<R below incomparable C and A. Four-chain cover {0,2,4,6,8,9},{1,5,7,10},{3,p,q,r,R,C},{A}, anti {9,10,C,A}; original degrees (1,3,5,9,6,6,8,9,7,8,8,8,8,8,5,4,5). True E original (N,H21,H54,raw)=(272166,86406,120150,+62388). With literal 9<10, true suffix (4,5) gives (2344,715,823,−273) and same-E (5,5) gives (13710,4287,6135,+2997). Independent ideal recurrence uses only original eligible labels and imposed literal E/cuts.

