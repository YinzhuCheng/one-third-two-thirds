# Width five #230 r2: all true 3-late words with first exterior above 4

Keep the original named core p=(0,0,1,1,2,5,13,47,77), reference 012345687, mode 0, and signed native score \(S=3(N_{43}+N_{54}+N_{65}+N_{78})-4N\). Fix one true exterior word whose actual first point is above 4. For each core mark \(i\), \(h_i\) is its actual exterior cutoff. This note proves strictly positive total score in every nonempty room where actual 3 is late (after the first exterior), regardless of the true cutoffs of 5 and 6. Nothing here selects a different reference or uses a 3-early word as a supplier.

## Three disjoint actual domains

When 5 is early, [the previous chain-shuffle argument](./D9_W5_NATIVE_230_R2_INSIDE_K_SIGNED_GAP_GUARD_2026-12-10.md) gives mean score at least \(1/5\) on its own actual words; the early blocks and their fixed tails are unchanged.

For 5 late, the score of an individual true word is
\[
 -1+3([6<5]+[7<8]).
\]
When the actual gap of 6 is at most \(h_5\), use the prior signed swap locally on just that domain. In a negative word with \(3<5\), exchange 5,6. In a negative word with \(5<3\), rotate the literal order \(5,3,6\) to \(3,6,5\) in the three exact occupied positions. Then 5 can occupy the old true slot of 6; new 6 lies no later than its old slot and is still in a gap at most \(h_5\); new 3 precedes the new 6 and actual 7, with 2 preceding the new 6. No exterior entry or roof is moved. Each resulting score +2 pays at most two true preimages scoring −1, distinguishable by the original two literal orders. A true word with 78 paid is outside the image: keep any admissible early set in this nonempty domain and place all late marks in gap 1 in a legal native order with 7 before 8. This is legal because all actual late cutoffs are at least 1, and its 6 gap is at most \(h_5\). This gives strict positivity of the nonempty domain without a second payment.

## Every extra true 6 gap closes on its own tape

Now fix the real gap \(g\) of 6 with \(g>h_5\) and \(g\ge2\). Fix the order and exterior slots of all retained names after temporarily omitting 3,7,8; the real 5 lies in some \(j<g\) and the real 2 precedes 5. Both are kept at their actual ordinal positions relative to the retained skeleton. The early labels 0,1,4 are already fixed. No true source will be sent back to a different 6 gap. Every word here has \(5<6\), so its score is \(-1+3[7<8]\).

Put \(A=h_7\le6,\ B=h_8\le5\), the original D9 core degree caps. If \(A<g\), every admissible 7 pays because \(7<6<8\). We have \(B\ge g\) whenever this same tape has any completion, by the actual relation \(6<8\). Otherwise \(A\ge g\), and write
\[
 a=A-g\le4,\qquad b=B-g\ge0,\qquad m=\min(a,b),\qquad W=\sum_{r=0}^b\min(a,r).
\]
Fix one ordinal insertion of 3 that is actually late and before 6. Given this insertion, the allowed slots of 8 are the slot after 6 in gap \(g\) and one per gap from \(g+1\) to \(B\). The 7 release is after the actual last of 2,3,5 (the other predecessors are already earlier); let \(e\) count its ordinal slots strictly before the first 8 slot. Its remaining slots overlap the 8 list from gap \(g\) onward up to \(A\). Thus the exact mass and paid count are
\[
 N_e=(a+1+e)(b+1)+m+1,\qquad F_e=(e+1)(b+1)+W.
\]
The \(m+1\) term in the mass counts one extra literal order in each shared slot, and exactly one of the two literal orders pays 78. The corresponding signed score is
\[
 S_e=(2e+2-a)(b+1)+3W-m-1.
\]
Since \(W\ge m\), any \(e\ge2\) gives \(S_e\ge b+1\), while \(e=1\) gives \(S_e\ge-1\).

If actual 3 is in a gap smaller than \(g\), both its position and the actual 5 precede the extra gap. There is at least one permissible 7 position after the last retained predecessor in that earlier gap and a distinct one in gap \(g\) before 6; therefore \(e\ge2\). There is only **one** possible ordinal insertion of 3 in the extra gap itself, before the retained 6: 2 and 5 are already earlier. This gives \(e=1\). If that last insertion is legal then \(h_3\ge g\), and the two true ordinal positions immediately before and immediately after the actual 5 in the earlier gap \(j\) both permit 3: its predecessor 0 is early, it is genuinely incomparable with 5 and 2, and it precedes the retained 6 and the later legal 7/8 insertions. Each supplies at least \(b+1\). They pay the potential unit debt of the single insertion in gap \(g\) once, within the same retained skeleton. If the insertion in gap \(g\) is not legal, there is no such debt. Every nonempty skeleton has strict surplus. These rooms are disjoint for different retained words, \(g\), and the earlier domains. This completes the absolute 3-late branch over the real exterior word.

## Actual D9 control and scope

One real width-five example adjoins names 9–14 with predecessor masks (19,567,1919,383,383,383) and fixes their numeric exterior order. Five chains cover it: (1,4,9,10,11), (0,2,5,7), (3,6,8,12), (13), (14); the five marks {7,11,12,13,14} are an antichain. Direct incomparability counts give maximum nine. In its extra-gap room \(g_5=1,g_6=2,A=6,B=2,h_3=2\), the actual 3-in-gap-2 choice can score −1 per retained skeleton. Independent complete-word counts with 2 early give (mass,score)=(48,6),(48,6),(42,−6), partitioning by earlier 3 before actual5, earlier 3 after5, and 3 in gap2. For 2 in gap1 the analogous values are (48,6),(24,3),(21,−3). These demonstrate real debt in a single 3 slot and strictness only after legal pooling; the fixture is not needed for the proof.

This exhausts 3 late in the above-4 exterior branch of this **one native reference**. It does not cover 3 early with long 5/6 tails. The separately proved 3-early short-tail room has a different, disjoint reserve. The first exterior in K and other original references retain their previous proof grades.
