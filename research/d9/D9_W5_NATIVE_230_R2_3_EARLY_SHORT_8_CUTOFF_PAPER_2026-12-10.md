# Width five #230 r2: all true 3-early words when h8≤2

Use the same native core p=(0,0,1,1,2,5,13,47,77), source reference 012345687 and score \(S=3(N_{43}+N_{54}+N_{65}+N_{78})-4N\). Fix an actual exterior word with its first point truly above 4. This note concerns all actual 3-early words, with no short-tail hypothesis on 5 or 6 except what follows from \(B=h_8\le2\). Let \(A=h_7\le6,\ C=h_5\le4,\ D=h_6\le B\); the last inequality is the true edge 6<8. The old \([h_5,h_6\le1]\) branch is a special case on this B range; its supply is never added separately.

## Whole reserve and two parts with at least one of 5,6 early

The joint 3-early reserve \(595+477B\) is the all-early-0-through-7 slice including *all* 8 positions in the same actual word. Use the fixed true early-stem identities from [the short-tail room](./D9_W5_NATIVE_230_R2_SHORT_TRUE_TAIL_SHUFFLE_PAPER_2026-12-10.md). In particular EE with 7 late costs at most 258,384,195 for B=0,1,2; its arithmetic does not depend on late 5/6 gap bounds.

For EL hold the actual gap \(x\) of 8 and actual gap of 6 at most \(x\). Their literal order if tied is 68. If \(x\le A\), the number of positions for late 7 before 8 is always \(x+1\), wherever 6 occurs: there is one per earlier gap, one additional due to the slot split by actual 6, and one before 8 in its own gap (if 6 and8 share a gap the two last possibilities before 8 are before 6 and between 6 and8). The number after 8 is \(A-x+1\). Early7 contributes the same 99 for this fixed late pair. Hence the signed total for each pair is \(102+135x-66A\), and it is positive for \(x>A\). Since there are at most \(x\) choices of true 6 gap, debt is at most 0,159,207 for B=0,1,2.

For LE hold actual late5 in gap \(j\). Its real successor 7 must have gap at least \(j\). Put \(u=A-j+1,\ m=(\min(A,B)-j+1)_+\), and \(F=\sum_{r=j}^{\min(A,B)}(B-r+1)\). If \(j\le B\), the exact signed subtotal is \(90F-3u(B+6)-3m\): the late7/8 order count is \(u(B+1)+m\), the actual paid count of 78 is \(F\), and early8 contributes \(-15u\). The extra \(u\) includes the actual two orders of 8 with 5 in its own gap; the \(m\) term is the genuine 7/8 tie. If \(j>B\), late8 always precedes 7, so the formula is \(-3u(B+5)\). For B=0 sum \(15u\) over \(1\le j\le4\) to bound debt by 270. For B=1 the j=1 debt is at most 39 and the three later ones add at most \(18(5+4+3)=216\). For B=2 the j=1 subtotal is nonnegative (if \(A\ge2\), \(F\ge3\), and otherwise \(F=2\)); the j=2 debt is at most 33, and later positions owe at most \(21(4+3)=147\). This gives 270,255,180 respectively.

## Real LL slots, with late 2 charged here only

Let \(j,k\) be the actual gaps of 5,6. This includes 2 early plus all admissible 2-late slots; 2 late can occur only here. For \(f=[6<5]+[7<8]\), fixed actual late words of 5,6,7,8 have score \(60f-53\) over the 20 true early2 shuffles, or \(18f-15\) over the six true late2 shuffles for each admissible ordinal position of 2. These are the original 43-hit counts 9 and 3. In the second case, 2 is before both 5 and 6 (and their roof successors), so its real positions are the true positive gaps before the earlier of 5,6, including exactly one position in its own gap before both. They can only duplicate the same signed count up to \(\min(j,k,h_2)\).

If \(j>B\) or \(j>k\), then \(6<5\) is paid and these blocks are positive. If B=0, LL is empty. For B=1 the only potentially negative block is \(j=k=1\), which has the same real room calculation as the prior short-tail proof and debt at most 180 (including late2).

For B=2, keep the actual pair of gaps; only three types of unresolved blocks remain, regardless of wider real cutoffs.
* \(j=k=1\): the short-tail LL calculation applies to exactly this actual pair of gaps, with at most one late2 restoration, and gives debt at most 264.
* \(j=1,k=2\): 8 is in gap2 after 6. When \(A\ge2\), the actual roof mass is \(A+2\), of which three pay 78; 65 is false. Therefore the early2 score is \(74-53A\), and the sole possible late2 restoration contributes \(24-15A\). The combined debt is at most 310. When \(A=1\) every feasible 78 is paid and the block is positive.
* \(j=k=2\): both roof names in gap2 contribute six actual orders with sum of \(f\) equal to six; each possible later gap of 7 contributes three orders of 5,6,8 with sum of \(f\) equal to two. For early2 this is \(42-39(A-2)\), and for each of the at most two actual late2 restorations it is \(18-9(A-2)\). At \(A\le6\) the whole debit is at most 150.

The aggregate LL debts are therefore at most 0,180,724 for B=0,1,2. Each real floor-inscription and literal tied order is used once, and the cases use the same original reference.

## One payment

Subtract the stated EE, EL, LE and LL bounds from the disjoint true reserve \(595+477B\). For B=0,1,2 the resulting lower bounds are **67, 94, 243**, respectively. These are three arithmetic bounds grouped by actual 8 cutoff, not signs computed over the possible source cutoff vectors. The true 3-late branch on the same exterior order is already paper [on its own reserve](./D9_W5_NATIVE_230_R2_ALL_TRUE_3_LATE_PAPER_2026-12-10.md), and is disjoint. This leaves only B≥3 with actual 3 early, except for the already proved short 5/6-tail room. No statement about other references or whole-width percentages is inferred.
