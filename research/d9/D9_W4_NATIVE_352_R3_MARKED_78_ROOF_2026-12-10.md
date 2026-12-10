# Native width four #352 ref. 3: the marked 78 roof guard

**Source and scope.** Original Fathi v22 length-two bank #352 r3, reference 012345687, mode 0, colex [[10,1],[16,1]]. Both named events are \(65\) and \(78\), so \(S=3(N_{65}+N_{78})-2N\). Core predecessor masks (0,0,1,1,2,7,15,15,79). This is a true fixed exterior word with actual maximal gaps \(h\), not an equally weighted collection of outer words. We obtain the sharp \(S\ge1068\). The uniform guard is finite; the stated subcases below are analytic.

**One real insertion law serves this and the preceding reference.** Keep labels 0–5 and the actual exterior word. Labels 6,7,8 open after the last of 0–3; 8 also requires 6. Let \(L\) be the common opening hole and \(H_7\) the last genuine 7 hole. For fixed lawful holes \(i\le j\) of \(6<8\), put \(b=H_7-L+1\), and \(c(i)=1\) if hole \(i\) precedes 5. The contribution from all genuine placements of 7 is
\[
B=b+[i\le H_7]+[j\le H_7],\qquad N_{65}=c(i)B,\qquad
N_{78}=\min(b,j-L)+[i\le H_7]+[j\le H_7].
\]
The indicators are the equal-hole corrections: when all three share the same allowed hole, there are three actual orders and exactly two have \(7<8\). Reuse the count, not the former reference's signed coefficients.

* If \(h_6\ge h_7\), every actual ordering \(6<8<7\) can be paired with both earlier-7 orders on exactly the same roof slots. In the starting ordering all slots lie before the 7 deadline; the deadlines for 6 and 8 are no smaller. Thus \(3N_{78}\ge2N\) on the corresponding orbits. The invariant all-early block contributes a strict 1248 by itself.
* If \(h_6=0\), a late 5 always pays 65. For early 5 and early 4, the early-8 bank is \(1248-36h_7\ge1068\); each fixed late-8 hole has a 7-early donor of 696 against at most five debts of 66. If 4 is held late in a specified slot, the early-8 bank is at least \(192-6(h_7+1)\ge156\); each fixed late-8 hole has a donor 126 and debts 14 each. When 4 ties with 8 the donor doubles and costs are at most \(2\cdot5\cdot14\); otherwise at most one cost doubles. Equal 7/8 holes give positive combined balance. These counts follow from the eight actual orders of 0–3 and the stated roof-hole correction, with the positional constraints \(1<4,0,1,2<5\). This is a fixed small signed insertion argument, not a cutoff scan.
* On the native canonical route, \(h_4>0\Rightarrow h_6=0\) or \(h_7=0\) by the same first-exterior eligibility condition as for r2. Thus the only residual in the true canonical route is \(h_4=0,\ 0<h_6<h_7\); it still uses the finite guard.

**Common finite guard and independent audit.** Bound the true gaps by \((0,6,6,5,2,4,6,5,6)\) and impose \(h_i\le h_j\) for every core relation \(i<j\). A six-spine count with the formula above, plus coordinate prefixes, was independently reproduced by a direct predecessor-mask dynamic program on (number of exterior letters emitted, set of core labels emitted). Each transition emitting 5 awards three iff 6 is already present; emitting 8 awards three iff 7 is already present. Emit core labels only with actual prerequisites and before their deadlines, and advance on the real exterior word only once all expiring deadlines are met. Subtract two per final complete order. Any exterior suffix after the last relevant deadline restores uniquely. Even dropping both additional canonical gates the wider finite check covers 21,888 signatures:

| cut class | signatures | minimum raw \(S\) |
|---|---:|---:|
| base condition and \(h_4=0\) | 4158 | 1068 |
| base condition, \(h_4>0,h_7=0\) | 280 | 1440 |
| base condition, \(h_4,h_7>0,h_6=0\) | 350 | 1224 |
| base condition, remaining unfiltered | 12657 | 1404 |
| removed base condition \(\min(h_1,h_2,h_3)=0\) | 4443 | 9712 |

Sharp true width four, D9: attach a chain of five exterior elements, each with the same core predecessor mask 383. For its true tape \((N,N_{65},N_{78})=(1437,856,458)\), hence \(S=1068\). Note the actual \(g_7=0\) bank contributes 1248, and its five real late slots each contribute \(-36\). This is why literal per-slot positivity would fail even at the native sharp example. It is not a failed fixed-exterior guard. The result covers this reference, not the entire native bank.
