# Width five #230 r1: the genuine K entrance, with the original 87 payment

Keep the true native source core \(p=(0,0,1,1,2,5,13,47,77)\), reference 012345678, mode0 and original score \(T=[3<2]+2[4<3]+2[5<4]+[8<7]-2\). Fix one genuine exterior word with first point in \(K=P\setminus U(4)\). The [source entrance](./D9_W5_NATIVE_230_R1_INSIDE_K_FIRST_MASK_GUARD_2026-12-10.md) gives its true first predecessor mask at least 77, \(h_4\in\{1,2\},h_5\le4,h_8\le5\). The high mask implies that 6 or 7 is actually forced early (8 forces 6, and all masks without 6,7,8 are at most 63). All actual marked orders and exterior multiplicities below are preserved.

## Early 4 or a true early roof

The subset with actual4 early is exactly obtained on the same true exterior order by adding \(4<e_1\). This changes no core relation or count in that subset, and the real above-4 paper proof applies to it. It is nonempty because the marked core is an ideal. No such word is spent again.

For actual4 late and actual7 early, 5 is early as its genuine predecessor, so \(T=[3<2]+[8<7]\ge0\). On any nonempty actual early set with 7 early, 2 and 3 are early, incomparable in the core, and an early order with 3 before 2 is legal with the rest fixed. Thus there is strict positivity in this room, independently of whether 8 is early. No counting step replaces the original 87 by 78.

For actual4 late, 7 late and 8 early, also actual6,0,2,3 are early. Fix the same true late4/7 slots and actual late1 if applicable; if 1 is early, sum its genuine base positions. With 5 early the seven true orders of 0,2,3,5,6,8 have three hits of 32, and each pays 54 and the true 87, so their score sums to +10. If 1 is also early it has seven unrestricted positions in these words before both actual successors 4,7, multiplying to +70. With 5 late the early base has two orders and one hit of 32; an actual 5 slot before4 scores +3 or after4 costs 1 (multiply by six if 1 is early). At most four after-4 slots are possible, by \(h_5\le4\) and actual 5 before7, whether or not a gap is tied. This is strictly positive with the true early5 salary, even before any charge from before4 slots.

## Both roofs late, with 4 late and true 6 early

This last room still has 0,2,3,6 early. Fix the actual 4 and 7 positions and actual late1 when it is late. Remove 5 and 8 temporarily. Let \(a,b\) count real late5 ordinal holes before and after 4, respectively; all these holes precede actual 7 and lie in the true 5 cutoff. In the early5 case, the five actual early stems \(02356,02365,02536,03256,03265\) have two hits of 32. In the late5 case, the two early stems \(0236,0326\) have one hit. Early1 inserts independently six or five times respectively (its only labeled successors 4 and7 are late).

Fix one real late8 position. If \(8<7\), the early5 score plus the basal late5 contribution is \(7+3a-b\) when 1 is late, or \(42+15a-5b\) when 1 is early. When that true 8 position is also a legal 5 hole there is exactly one additional literal order of 5 and 8; this adds \(+3,-1\) or \(+15,-5\) according as the common hole is before or after 4, respectively. With \(7<8\), 87 is not paid, and the corresponding scores are \(2+a-3b\) or \(12+5a-15b\), with **no** shared holes: all legal 5 must be before 7. These four exact signs come solely from the original \(T\) on the two early stems and five early stems, not from the r2 scoring.

If no actual late8 after 7 is possible, all before7 accounts individually have positive scores: \(b\le4\), and the worst extra coefficient is −1 or −5. This settles that room. If after7 positions are possible and \(b=0\), no late5 term is negative; the early5 account is itself positive. Otherwise \(b>0\), which gives \(4<7\). Put \(y=g_7\) and \(B=h_8\). True after7 positions require \(B\ge y\), and are at most \(B-y+1\le6-y\). All eligible late5 holes before7 are then also eligible late8 holes before7, by true cutoff \(B\ge y\) and the fact that 6 is early. Thus every extra shared-hole score is counted once as \(3a-b\) or \(15a-5b\).

When 1 is late, there are exactly \(y+2\) before7 positions for late8: one per true preceding gap through y, and one extra each for actual 1 and actual 4 (both before7). There are at least two legal before4 holes for 5 if \(b>0\), since 1 precedes 4 and 5 has only earlier predecessors. When 1 is early, there are exactly \(y+1\) before7 positions and at least one before4 hole for 5. Always \(b\le y\), because 1 is not after 4 and the only late fixed mark beyond 4 is 7; there is at most one 5 hole after4 in each gap up through 7. The case y=1 has positive after7 score from \(b\le1\) already. For \(y\ge2\), these bounds give total real score at least
\[
\begin{array}{ll}
(y+2)(13-y)+(6-y)+(6-y)(4-3y)=2(y-3)^2+38,&1\text{ late},\\
(y+1)(57-5y)+(15-5y)+(6-y)(17-15y)=10(y-3)^2+84,&1\text{ early}.
\end{array}
\]
The negative linear lower bound for the after7 contribution is legitimately multiplied by the upper bound \(6-y\); all actual shared contributions are already in their separate middle terms. This is a joint payoff within the fixed true 4/7/1 skeleton and does not borrow from another value of y, from 8 early, or from actual early4.

## True control and rejoin

Use the actual width-five, maximum-degree-nine exterior from [the r2 K control](./D9_W5_NATIVE_230_R2_INSIDE_K_FULL_PAPER_2026-12-10.md), with masks (77,607,95,2143,383,383) and genuine numeric exterior order. The original **r1** score, independently recalculated on that same real word, is 4493 over 13860 labeled words. Among actual1 early, actual4/7/8 late, and actual7 in gap3, the \(7<8\) subpart owes 56, while the same literal 7 gap with both orders retained leaves 112. This verifies why pricing the unfavorable roof direction separately fails, and it is not used to establish the proof.

All genuine words whose first exterior is in K now have a paper route from the true source entrance and within-tape argument, with no 750-vector sign guard. Together with the independent above-4 paper proof this closes the complete original #230 r1 reference. It does not promote other source references or determine a width-five percentage.
