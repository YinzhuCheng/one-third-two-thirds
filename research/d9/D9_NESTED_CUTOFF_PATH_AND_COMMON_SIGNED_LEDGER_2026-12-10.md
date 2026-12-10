# D9: two proof interfaces replacing individual insertion arguments

This note distinguishes a new paper lemma, its native application, and a shared recurrence whose positivity checks remain finite. It does not claim full width-4 or width-5 coverage.

## M1. Common opening, nested deadlines (paper, at most five labels)

Fix an actual skeleton word. Let m incomparable named labels share a common opening; label i can occupy any of the first k_i skeleton gaps after that opening. Sort the names for analysis only, so 1≤k_1≤...≤k_m. Conditional measure is uniform on all complete named extensions of the skeleton. Insertion in sorted deadline order is a bijection between assignments of insertion positions and these words: at stage i there are exactly a_i=k_i+i−1 legal positions (the preceding i−1 labels all lie inside this label's allowed prefix). Inverse deletion in reverse deadline order is unique; tied skeleton gaps retain their actual internal orders.

For i<j one has
\[
2\Pr(j<i)=\rho_{ij}=\prod_{t=i}^{j-1}\frac{k_t+t}{k_{t+1}+t}.
\]
Indeed the mean rank of label i inside the admissible insertion prefix, just after its own insertion, is (a_i+1)/2. At each subsequent stage t, its rank increases with conditional probability equal to its current rank divided by a_t; before inserting j this gives the displayed formula. Equal deadlines give factor one for the corresponding adjacent pair.

Now independently cut the sorted list between t,t+1 with probability \(1-\rho_{t,t+1}\). The signed comparison between sorted labels i<j is the expected signed comparison of their two consecutive block numbers (equal blocks contribute zero): they are separated with probability \(1-\rho_{ij}\). These auxiliary cuts represent signed pair means, not a claimed distributional identity for full orders.

For **m≤5**, every fixed path through the m labels has ascents minus descents at most b−1 in each deterministic partition with b blocks. For b=1 or 2 this follows from telescoping along block numbers. For b≥3, with no descent there are at most b−1 ascents; with one or more descents the net is at most m−3≤2≤b−1. The forward sorted path attains b−1 in each partition; reversal is therefore a minimizer of the original, unweighted, directed comparison sum. For any fixed paid path the per-word forward edge probabilities satisfy
\[
\sum_{i\to j\ {\rm paid}}\Pr(i<j)
\ \ge\ \frac12\sum_{t=1}^{m-1}\frac{k_t+t}{k_{t+1}+t}.
\]
No paid path is chosen again inside a conditioned fiber; the extremal order is only used to bound it.

**Native #226 r1.** Source singleton-two-leaf stage 0: predecessor masks (0,0,1,1,7,7,7,7), reference 01234567 mode0 [[6,1],[9,1],[13,1]], which pays y<x, f<y, g<f. Its marked core has the five-element antichain {v,x,y,f,g}, so it is excluded from width 4 by the induced core alone, irrespective of hats. It is also provable on its native mode0 scope: condition on the actual word of a,b,u,v and exterior points. The four paid roofs share the opening after their common predecessors a,b,u, and have nested actual prefixes. Before a roof's deadline at most five incomparable exterior points and at most the one skeleton point v appear after that opening; hence \(k_4\le7\). No claim of v-neighborhood exhaustion is needed.

The lower bound is sharp for k=(1,3,5,7). To verify without relying on finite window-profile computation, enlarge the denominator k4 to 7 and decrease k1 to 1. Write i=k2, j=k3; the sum of adjacent ratios becomes
\[
\frac2{i+1}+\frac{i+2}{j+2}+\frac{j+3}{10}.
\]
Its AM–GM lower bound \(2/(i+1)+2\sqrt{(i+2)/10}+1/10\) exceeds 141/70 at i=1,2,4 (square the positive isolated radical threshold); its derivative is positive for i≥4 since \((i+1)^4>40(i+2)\). For i=3 put z=j+2: the function is \(3/5+5/z+z/10\); consecutive differences \(1/10-5/[z(z+1)]\) give the unique integer minimum z=7, yielding 141/70. Thus \(\sum_{\rm paid}\Pr\ge141/140\), native score at least \(3Z/140\). True conditional check: append exterior chain masks (23,279,823,1919,3967), giving width 5 and max incomparability 9. On the skeleton a,b,u,e1,e2,e3,v,e4,e5, (Z,N_yx,N_fy,N_gf,S)=(280,70,100,112,6).

**The six-label extension is false.** Take two ordered skeleton points \(e_1<e_2\) and six pairwise incomparable roofs, with roofs 1,2 before e1, 3,4 before e2 only, and 5,6 with no relation to the skeleton. True prefix sizes are (1,1,2,2,3,3). The auxiliary partition has two nontrivial cut opportunities of probabilities 1/4,1/7. On the joint event of both cuts, the blocks along path (1,3,5,2,4,6) are 1,2,3,1,2,3, giving three net ascents against two of the sorted path. On the other events the two paths tie. So its expected signed score is larger by 1/28. This is a genuine obstruction to using the same extremizer for six roofs, not an obstruction to the D9 balanced-pair theorem.

## M2. Shared signed true-cutoff recurrence (finite positivity, not paper universal positivity)

Fix a literal induced core and the actual ordering of exterior points in an upper extension. Define h_i as the number of exterior points before the *first* true exterior successor of i (or the exterior length if none). The counts are equivalent to requiring i before all exterior positions after h_i: later actual nonrelations impose no further constraints once the exterior word is fixed. Exterior positions after the last h all occur as a forced suffix. Appending the next exterior point to an ideal S is permitted exactly when S contains \(\{i:h_i\le j\}\), with j the number of exterior labels already in the word. Appending core i requires its actual core predecessors. A paid edge i→j contributes precisely on appending j when i was already present. Therefore two table entries per state (mass, sum of paid scores) count the original signed ledger, with actual words and correct shared multiplicity. Coordinate caps come from the actual exterior incomparabilities and are monotone on real core relations. This is one recurrence template; positivity must still be checked on the stated caps for each paid score.

- **#107 r2** (shared source, actual width-5 structural examples). Fixed masks (0,0,1,1,2,5,13,13), reference 01235746 mode0 [[1,1],[14,1]], score \(3(N_{21}+N_{47})-2N\), caps (7,3,6,5,3,4,5,5). Independent ideal DP verifies 16,940 monotone caps with minimum 404 at (0,0,0,0,3,0,0,0), N=686; min relative 335/1319. Aggregated N and S cross-checks 405,828,176 and 511,266,113. Cutoffs of marked twins 6,7 need not agree: appending chain masks (15,399,911) gives an actual retained subword of score −5 after deleting 1,4, and \(7<9\) prevents the proposed twin swap, but the very same complete exterior tape has (N,S)=(5246,2411).
- **#352 r1** (source-native width-4 lane). Fixed masks (0,0,1,1,2,7,15,15,79), reference 012345678 mode0 [[3,2],[6,1],[8,1],[10,1],[13,1]], score \(3(2N_{32}+N_{43}+N_{54}+N_{65}+N_{76})-6N\) (slot 10 pays 65). Caps (0,6,6,5,2,4,6,5,6), including h6≤h8. Independent recurrence checked 21,888 monotone cap vectors. Minimum 342 at (0,0,0,3,0,0,3,5,5), N=11220 and weighted paid count 22554. Neither the base-zero condition \(\min(h_1,h_2,h_3)=0\) nor the source canonical disjunction \(h_4,h_7>0\Rightarrow h_6=0\) is needed for this score. Width-4 true sharp check uses a chain of exterior points with full masks (55,567,1591,3711,7807); the original reference's routing is not asserted for the broader cap vectors.

The same two-accumulator proof is also the shared finite mechanism for the relevant #108 rows; the already-established paper replacements there remain stronger on their exact subcases. Do not add counts of original local references and interpret them as a whole-width denominator.

## M3. Relation to width 7 and width 6

M1 shares the principle “keep the true occupants and their insertion multiplicities before averaging,” not the hypothesis “all windows have one opening and nested closing deadlines,” with the [wide-window anchor ledger](D9_W8_TO_W7_MECHANISM_LEDGER_2026-12-10.md). That ledger removes 510/1303 real-00 profile checks with a different sufficient condition (true central reserve and overlap moments). Do not apply M1's extremizer to weighted six-point paths; even the unweighted six-label case above fails. For width 6, it is safer to reuse the signed account and test which actual cuts form disjoint solvable blocks than to sort all windows by one endpoint.


## #352 r1: two early-gate arms now paper

This is a partial proof upgrade, not a change to the scope or margin of the all-cap certificate above. When h6=0 or h7=0, real predecessors force 0,1,2,3 before the first exterior point. If 5 is late, exchange the two early labels 2,3 before that point; their swap is legal (any early 4 depends only on 1; labels 6,7,8 compare symmetrically with 2,3). Averaging \(2[3<2]-1\) gives zero; the remaining unit is forced by \(6<5\) when 6 is early, or by \(7<6\) when 7 is early and 6 late.

If 5 is early, condition on the actual ideal of named early labels. For each permitted ideal count ordinary early extensions and bound S/3 below by dropping unpaid late comparisons, retaining true forced cross comparisons. For h7=0 the six ideals (bitmasks 175,191,239,255,495,511) give 16,45,45,138,90,315. For h6=0 and 4 late, the four ideals (111,239,367,495) give 5,45,13,90. These are counts on a fixed at-most-nine-letter early core rather than separate exterior-case computations. One direct hand count strips early 4 and writes 1 freely inserted into 023 or 032. Label 5 either takes its place in the short roof tail after 0,1,2,3, or appears immediately before the final 3 of that skeleton; count 4 by its legal holes after 1. The counts were independently reproduced by early-ideal counting.

In the remaining h6=0 arm with 4 and 5 early, the coefficients when both 7 and 8 are early, only 7 is early, only 8 is early, and neither is early are 315,138,16,−6 respectively. In the last case the two distinct named late roofs give \(h_7h_8+\min(h_7,h_8)\) assignments after retaining their true same-gap order. The complete signed sum is
\[
315+138h_8+16h_7-6(h_7h_8+\min(h_7,h_8))>0
\]
for h7≤5, as is immediate by bounding the minimum by h7. Thus those arms no longer require a cutoff-profile sweep. The sharp h4=0 arm still has a finite part and negative individual layers. Dropping the actual D9 cap h7≤5 altogether is unsafe: with a chain of six exterior labels with complete masks (23,567,1591,3639,7735,15999) there is a genuine width-four D10 tape, h=(0,0,0,5,0,1,5,6,6), with raw S=−2742. That is not a D9 or native routing counterexample.


## #352 r2: silent insertion into the same true kernel

Same literal source core and cap family as r1, but r2 literal reference 012345768 mode0 [[12,1],[13,2]] pays \(75+2\cdot67\), giving \(3(N_{75}+2N_{67}-N)\). Relative order for the marked core is literal, not transported from another row. Deleting 4 and 8 and then inserting them into their own actual legal hole sets \(J_4,J_8\), the weight is \(m_4m_8+|J_4\cap J_8|\). These labels are silent in this score, so multiply that exact weight by \([7<5]+2[6<7]-1\) in the retained word. The two true same-hole orders are not optional. Independent direct ideal recurrence on the full core confirms the seven-active finite kernel. Four regions (h4=0; h4>0,h7=0; h4,h7>0,h6=0; remaining) with the base-zero source condition have counts 4158,280,350,12657 and minimum raw margins 786,444,2484,216 respectively. If base zero is removed, 4443 extra profiles still give raw minimum 14040. Hence the genuine canonical-zero union has sharp margin 444; the broader D9 cap set also passes. No universal paper positivity is asserted.

Physical width-four source-compatible cap control appends six consecutive exterior labels with respective named-core predecessor masks (175,175,191,191,191,191) and all earlier exterior points as predecessors. It gives h=(0,0,0,0,2,0,6,0,6), N=6344, N75=2740, N67=1876, S=444. Core frontier and width remain as in r1. Keeping exact source entrance, append a seventh exterior at core mask255: only h8 rises from6 to7, producing max incomparability10 and count (7540,3248,2080) with signed margin −396. Thus r2 depends on a different true degree boundary than r1; this D10 control does not refute D9. The direct same-score finite check, rather than the geometry exemplar alone, proves the row.


### R2 analytic arms: true h7=0 and h6≤h7

When h6≤h7, swap 6 and 7 in each negative word (5<7<6). Their genuine earlier core constraints coincide; shifting 6 earlier preserves its actual successor 8, and shifting 7 later remains inside its true deadline. The images have 5<6<7 and score at least +1 in units S/3, and are disjoint from an all-core-first witness with 6<7<5, so the result is strict.

When h7=0, labels 0,1,2,3 are early. All layers with 5 late have nonnegative S/3, so retain only 5 early. Every layer where 6 is now late is nonpositive; loosening h6 up to H=h8 can only worsen the lower bound. For fixed g4=0, early/late patterns of chain 6<8 give base coefficients 541,132,−51 (both early, only 6 early, both late). For fixed g4=x=1 or2 the coefficients are 83,24,−11 before same-gap corrections. These small marked core counts were independently checked by literal orders. The sums are
\[
f_0(H)=541+132H-51\binom{H+1}{2}\ge262,\quad
f_x(H)=83+24(H+[x\le H])-11\{\tbinom{H+1}{2}+(H+1)[x\le H]\}\ge-57.
\]
The tie with 8 when 6 is early gives one extra order. If both 6 and 8 are late, choosing the 4 hole x gives H+1 extra orders when x≤H: distinct ties each add one, and the triple tie has 3 legal orders preserving 6<8. Bounds follow by concavity on each interval cut by H=x with 0≤H≤6. Since h4≤2 the total is at least 148, and raw score at least 444, sharp in the earlier true example. Under actual canonical zero, only h4=0,h6>h7 with h7>0 needs the finite arithmetic for now. The equality-case physical negative layers do not disappear under this paper arm.
