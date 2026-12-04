# D9 two-successor: nine literal gates, arbitrary true multiplicities

**Claim.** The actual marked ideal on labels 0 through 10 has closed predecessor masks
`(0,0,1,1,7,7,23,39,119,503,503)`.
Assume the physical ambient poset has width 4 or 5 and maximum incomparability degree at most 9. Each exterior label has one of the literal marked predecessor masks
`11,13,15,31,47,63,191,255,383`.
They may repeat and appear in any actual exterior order which the ambient poset permits. Then every such exterior order has strictly positive total of the original score
`6[2<1]+3[5<4]-3`.
This is a structural replacement using short finite coefficient tables. It is not a whole original-key count, not a full-D9 proof, and not based on the earlier census of admissible repeated-gate orders.

## 1. The invariant is the union of requirements already met

Fix a real labelled exterior order E. For any position in E, a word that has reached that point has already met the literal marked requirements of all earlier exterior labels. Keeping every exterior label and its actual position, one may therefore express the requirement at each cut as the union of the literal marked requirements up to that position. Equal prefix unions give exactly the same original labelled words and comparison scores, not just the same marginal distribution. This is true also when several exterior labels share a cut: their genuine E order remains fixed.

The three gates 31,47,63 require the four roots (0,1,2,3) and respectively mark 4, mark 5, or both. The gates 191,255,383 each already require both 4 and 5. Before the first of those three latter gates, track which of 4,5 were already forced in the actual E:

* When 31 or 47 adds its mark for the first time, keep that single-mark gate.
* If 63 adds both marks at once, retain one joint gate. If it adds only one, count it as the corresponding single-mark gate for this E.
* When a 31,47,63 adds neither mark, its four root requirements have also been met earlier. Count it as an effective 15, retaining its actual exterior label, cut and order.

After the first 191/255/383, all 31/47/63 are of the last kind. Thus the fixed-order calculation has either no active early-mark gate, at most one 31 and one 47, or one joint 63. It never has a separate active 63 together with an active 31 or 47.

There is no claim that a gate acquires new predecessor relations in the ambient poset. For example a true 63 after a true 31 can be counted as active 47 without making those physical labels incomparable. Similarly a true repeated 31 need not be incomparable with an earlier 31. The degree budgets are evaluated on the original marked ideal and literal masks only.

## 2. The two original budgets and the signs of the reduced cases

Mark 7 has four internal incomparables (3,4,6,8), and misses each literal 11,13,15,31,47,63 or 383 gate. Hence the total of these labels is at most five. Mark 9 misses 3,10 and every exterior gate in this alphabet, hence there are at most seven exterior labels. These bounds are unchanged if a fixed-order calculation re-types some gates. All sign proofs below use those original bounds, not stricter claims about new effective labels.

With no active early-mark gate, use the [six-gate proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/5bf1891d5bb8b0c4c2340e2b167c4184cb6f39bd/research/d9/D9_TWO_DIRECT_FULL_LITERAL_GATE_ALPHABET_W514.md): count the genuine initial low cuts, bound the mean number of zero cuts, and pay the short C-cut debt within the same E. For one or two single-mark gates, the [companion derivation](https://github.com/YinzhuCheng/one-third-two-thirds/blob/898abd3a6a1661180550558b85c6b8d56396f8a8/research/d9/D9_TWO_DIRECT_EARLY_MARK_SLOT_CALCULATIONS_W516.md) gives the same root counts multiplied by the counts of weak cut lists between the active gates. The lower limit of the relevant cut is the actual rank of 4 or 5. With one active 63 it is instead the maximum of those ranks. A cut of an effective late 15 is still a real position; its weak-cut multiplicity is counted and can never be silently deleted.

For reference, if a real active gate cuts at (j) after (h) initial low labels, the adverse and favorable original signed coefficients, summed over those initial low cuts, have lower bounds
[
 -6 {j+h\choose h}-3{j+h\choose h+1}-9{j+h\choose h-1},
 \qquad
 18{j+h\choose h}+6{j+h\choose h+1},
]
with the term having lower index −1 interpreted as zero. The (-9) term pays the late-2 words created by initial literal 11 gates; there is no analogous loss for initial 13. The other low cuts supply exact binomial factors between the real endpoints. The arithmetic checks on the nine possible body orders are small finite sign-bearing sums; they do not enumerate whole candidate parents.

Short first-C packets are paid by true later-cut packets inside the same E and terminal order, moving all genuine tied cut labels when necessary. In saturated cases with repeated 31/47, negative groups at cut 4 or 5 can require the genuine all-7 suffix packet. The largest relevant aggregate liabilities in the added repeated rows are 2556,153,1833, bounded respectively by actual packet reserves 3780,4563,3921. There can be at most two medium labels in these cases, so the number of inverse cut vectors is bounded before charging any donor. The joint-63 calculation has only a single possible short-C loss of at most 273, paid by the same-E cut-5 stock of at least 2997. Every label remains in its original E and every rank comparison uses the original score.

The prefix-union identity preserves legality of every donor tuple, not just of the original debtor. Therefore the reduced-case signs hold for the unmodified original word counts.

## 3. Physical gates behind the reduction

All the following are width-four, degree-nine original examples before any fixed-order reduction. The exterior order is the order of the listed appended masks.

| Appended closed masks | What it tests | Whole selected E raw |
|---|---|---:|
| (31,2111,15,14591,14527) | A real 31 followed by a real 63; the latter contributes only the not-yet-forced mark 5 | +18,300 |
| (63,2111,15,14591,14527) | Repeated true 63, the second adds no requirement | +28,494 |
| (31,11,4107,12299,30751,63743,63679) | Repeated true 31; short packets −198 and −588 each require real cutoff stock | +4,632 |
| (31,2079,15,8207,24623,63743,63679) | 31 repeated together with a true 47; selected −123 and −447 go to a later packet | +6,924 |
| (11,2059,6155,14399,31103,30911) | Joint 63; true short-C packet −273 and a real cut-5 donor +2997 | +62,388 |

Exact replay checks these labelled examples, including selected actual terminal-order packets. The proof does not assume that a synthetic ambient poset formed from the reduced gate names is a physically admissible poset.

