# D9 W5: the full native r4 of #239 and #240 by shared signed returns

## Native scope

Pinned v22 two_chain member (unpacked SHA256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83), zero-based #239 and #240. Masks are respectively (0,0,1,1,2,5,15,47,79) and (0,0,1,1,2,5,15,47,111). Same reference 012354687, original mode 0, one-based r4. Original weights are [[9,1],[10,1],[16,1]] and [[9,1],[10,1],[15,1]]. The dictionary is the source verifier's order of incomparable pairs (i,j), increasing i then j, with j<i; orient each against the one fixed literal word. In both accounts the exact score in divided units is
\[
S=[4<5]+[6<4]+[7<8]-1.
\]
The additional true relation in #240 is \(5<8\). Its proof below does not assume score monotonicity when positive words are removed.

Let \(c=4\), \(a=0,b=1,u=2,v=3,x=5,y=6\). Within Q, \(D(c)=\{b\}\), \(D(x)=\{a,u\}\), \(D(y)=\{a,b,u,v\}\); 7 requires all of \(a,b,u,v,x\), and 8 all of \(a,b,u,v,y\), also x in #240. Fix the complete true exterior order; \(h_i\) is a true original deadline (largest number of exterior points allowed before i). The marked set is a true ideal, so no unmarked predecessor exists. Early means before the first actual exterior point (every marked point early if there is no exterior). D9 and the complete native core give \(h_7\le6\) in both rows since 7 has three true incomparable core labels. Point 8 has three in #239 and two in #240, so its actual caps are respectively 6 and 7. The proof needs only \(h_7\le6\) and true \(h_6\le h_8\) from \(6<8\); in the one-sided case \(h_7>h_8\) this implies \(h_8\le5\). No bound that fails for the longer actual 8 is used.

Only the true order \(5<4<6<8<7\) has negative score, and it has weight −1. All other words have nonnegative score.

## 1. Actual 4 late

When 4 is late, the true first exterior point \(e_1\) is in \(K=P\setminus U(4)\). If it is above actual 8, it is above actual 6. Otherwise, since it is first exterior its strict predecessors are in Q, and it is eligible for the native ninth place in the smallest canonical predecessor-mask order **within the true ideal (K=P\setminus U(4)), not in the whole poset**: no predecessor is 8 (by the alternative), or 4 (it is in K). A mask less than the recorded 79 (or 111) would contradict the true canonical prefix. Omitting both 6 and 7 as well as 4 would yield at most 47. Thus \(6<e_1\) or \(7<e_1\). In the former case 6 is early, ensuring [6<4]; in the latter 7 is early, so the unique negative order is impossible. The late-4 account is nonnegative; no mode-1 exhaustion is invoked.

## 2. Actual 4 early, common returned-slot account

Any bad word necessarily has actual 5 early. Fix all actual later positions of 6,7,8, all exterior names and, if it is late, the actual position of v. In a bad word the early marked portion before 6 contains \(a,u,5,b,4\) and also v if early. The allowable orders of this block with \(5<4\) can be injected into the orders with \(4<5\). If v is late, the early block is the shuffle of the literal chains \(a<u<5\) and \(b<4\); the two counts (good/bad) are 6/4. If v is early, the true first chain-side stems after a are \(u5v,uv5,vu5\). For an ambient four-letter stem with actual 5 in position k, the ordered pair \(b,4\) can occur before 5 in \(\binom{k+1}{2}\) choices of slots. Here it gives \(6+10+10=26\) good and \(45-26=19\) bad. Moving the early names in this block crosses no exterior letter and does not change their true legal deadlines.

If \(8<7\) and actual 7's true later slot is legal for 8 (in particular whenever \(h_7\le h_8\)), exchange 7 and 8. Both actual later positions are after 6 and after the reshuffled early 5, so all true lower prerequisites, including any additional \(5<8\), remain satisfied. The earlier of the two positions is legal for 7 by its upper deadline. Each fixed later-position block therefore sends at most 4 or19 negative words into 6 or26 distinct positive words: the image has \(4<5<6<7<8\) and score +1. The early ranks are taken in one fixed combinatorial order to choose this injection; no path or scored labels change. The two real later positions can be recovered (exchange them again); different late/early statuses of 6 and v or actual outer positions cannot collide. Shared same-hole orders are literal distinct words both before and after the exchange.

This is the true common-slot cancellation for the crossing with right end \(h_7\le h_8\). It also explains exactly which bad words are left when this condition fails: 7 must land in its own true right-exclusive strip beyond the actual deadline of 8. If the whole direction \(h_7\le h_8\) holds, the surplus is strict whenever any bad word exists; when no bad word exists, a genuine all-early word with \(4<5<6<7<8\) contributes strictly.

## 3. Reverse right-exclusive strip, actual 4 early and \(h_7>h_8\)

Only count words with actual 5 also early; all omitted actual 5-late words satisfy \(4<5\), hence are nonnegative. Then \(a,b,u\) are early, and any early 6 also forces v early. Count directly by 6 and v's true early/late status, without using Section 2's reserves again.

### A. Actual 6 early (hence v early)

On the seven-label early base \((0,1,2,3,4,5,6)\) the true mass is 96. A hand derivation: order the four actual names \(a,b,u,v\), of which there are eight orders satisfying \(a<u,v\); let \(B,U\) be true ranks of b,u therein, and \(\alpha=5-B,\beta=5-U\). For the unconstrained same-gap orders of c,5 their total return mass is \(\alpha\beta+\min(\alpha,\beta)\); returning 6, which must follow all four common names, adds \(\alpha+\beta+2\) for the same-gap choices with 6. In the order of rank pairs \((1,3),(1,4),(2,3),(2,4),(3,2),(3,4),(4,2),(4,3)\) the eight masses are \(18,12,15,10,15,8,10,8\), totaling 96. The base sum \([4<5]+[6<4]-1\) is \(8-19=-11\): the only positive early order type \(6<4<5\) has eight common initial shuffles, and the only negative one \(5<4<6\) has 19 from the three real early stems above. The type \(4<5<6\) has 26.

- Both returns late. Each legal true named pair of slots with 7<8 contributes \(96-11=85\), and with 8<7 contributes −11. Equal-gap placements have both literal orders. For \(q=h_8(h_8+1)/2\), the two directional placement counts are \(q\) and \(q+h_8(h_7-h_8)\). Their combined score \(74q-11h_8(h_7-h_8)\) is nonnegative and is at least 19 if \(h_8\ge1\): divide by \(h_8\), using \(h_7\le6\), to obtain at least \(48h_8-29\).
- 7 early, 8 late. Each word is nonnegative. For #240, each actual late 8 slot has a bank of at least 52 positive counts: for each of the 26 early base words of type \(4<5<6\), place 7 just before 6 or just after it in the early gap. All genuine predecessors of 7 are already before 6, and 8 is late after actual 5 and6. This bank is allowable for #239 as well, but is only needed in #240.
- 8 early, 7 late. For each actual late 7 slot the only negative sources have \(5<4<6<8\), with 19 early words (8 must be after 6, which is the last base name). For #239 the true \(6<4<5\) base supplies \(3\cdot8=24\) strict positive counts by inserting 8 in any of the three slots immediately after6, after4, or after5. For #240 those early placements of 8 before5 are no longer legitimate, so use the conservative lower bound \(-19+8=-11\): the slot after5 remains legal and earns +1 in each of the eight bases.
- Both returns early. Negative count is exactly 19, with order \(5<4<6<8<7\). Two disjoint positive groups of 26 place returns in \(4<5<6<7<8\) or \(4<5<7<6<8\), respectively (in the latter 7 follows all common parents before 6). The eight \(6<4<5\) bases each supply score at least five in #239: 8 uses one of the two slots before5 (7 after5, each score1), or the shared slot after5 (two orders, scores1 and2), for a total five. Thus #239 all-early reserve is at least \(26+26+40-19=73\). In #240 those same \(6<4<5\) bases still have the shared terminal slot after5 giving score3, so supply 24. Additionally, the eight \(6<5<4\) bases supply at least 24, from the three literal orders \(7,8,4\), \(7,4,8\), \(4,7,8\) appended after 5, all of score +1 and all satisfying the new \(5<8\). Thus #240 all-early reserve is at least \(26+26+24+24-19=81\).

### B. Actual 6 late, v early

Fix its true gap \(k\ge1\) and actual gap \(i\ge k\) of 8, with 8 within \(h_8\). Ranges may be arbitrarily restricted by genuine deadlines, so no invented late slots are needed. Early common words have exactly 26 arrangements with \(4<5\) and 19 with \(5<4\), as counted above. An early 7 has at least the slot after all six early names; if \(4<5\), this gives its score +1 and supplies 26. When 7 is late, the exact number of placements before actual 8, with ties counted physically, is \(i+1\), independent of k: the i gaps up to i contribute, and the shared position of 6 creates one additional before-8 choice. The placements after 8 number \(h_7-i+1\), including the true order at 8's gap. Thus a lower bound on the score is
\[
26+26(i+1)-19(h_7-i+1)=33+45i-19h_7.
\]
This argument also applies with \(5<8\), since 5 is early and 8 late. For \(h_7\le6\) the only negative possible \(i\) is 1, then necessarily \(k=1\); the total negative part is at most 36.

### C. Actual 6 and v late

Fix true positions \(\ell=g_v\le k=g_6\le i=g_8\), with their real chain \(v<6<8\) fixing same-gap order. Early prefixes now give six \(4<5\) and four \(5<4\). Late 7 after v has exactly \(i-\ell+2\) true placements before 8 (the gaps from \(\ell\) to i, plus one from actual 6 sharing an allowed gap; 7 always after v in v's own gap), and \(h_7-i+1\) after 8. The score is
\[
6(i-\ell+2)-4(h_7-i+1)=10i-6\ell+8-4h_7.
\]
At worst \(h_7=6\), the only negative pairs are \((i,\ell)=(1,1),(2,1),(2,2),(3,3)\), with true possible k counts \(1,2,1,1\), respectively. Their loss is at most \(12+4+8+4=28\). This is a signed bound on the triangular prefix, not a scan of true cutoff configurations.

### D. Sum

For #239 the 6-early contribution gives at least 73; the other two parts can lose at most 36+28, leaving strict 9. For #240, when \(h_8=0\) there is no 6-late group and the lower bound is \(81-11h_7\ge15\). When \(h_8\ge1\), add to the all-early 81 the early-7 bank ≥52, double-late reserve ≥19, and pay the 8-early bill at most 66. Thus the 6-early minimum is at least 86 even before other positive balances, giving at least 22 after the same 64 cap on the other two parts. Every count is in the original fixed exterior law, with strict margin and no re-use of an early supplier across different statuses. Consequently both original r4 keys are paper over their full mode0 entrances.

## Real crossing fixture and migration boundary

The same true signed middle principle used in the width-6 and width-7 shell work applies when two actual returned labels are incomparable: on an original retained word, with common C, only-left and only-right L,R on opposite actual windows, the signed difference is \(C(L+R)+LR\) in that orientation. The crossed product tracks the real left-private/right-private placements and cannot be dropped. In #239 r4, 7 and 8 have distinct lower release sets (5 and 6 provide opposing true prerequisites). The width-8/7/6 maximum-antichain exterior budgets 2/3/4 do not enforce nesting at width 5; D9 gives budget 5, while the r4 proof additionally uses the real new relation \(1<6\) and the actual canonical next mask (or its 240 variant) to constrain the c-late entrance. The fixed named comparison 78 remains the same in both families. In #240 the extra genuine \(5<8\), not a new choice of scores or price, clips also some positive early words; the replacement above pays exactly that change.

For an exact local witness in true #239: strict closed masks
\[
(0,0,1,1,2,5,15,47,79,19,191,531,531,531,16063).
\]
The first nine form the original Q and all six exterior points are above 4; K=Q. The width-five antichain is \(\{7,8,11,12,13\}\); the incomparability degrees are \((2,4,7,8,7,9,9,7,9,7,6,9,9,9,2)\). A five-chain cover is (0,2,5,7,10,14), (1,4,9,11), (3,6,8), (12), (13). After deleting the actual 7 and8, fix the true retained word (0,1,2,3,5,4,9,6,10,11,12,13,14). The windows for 7 and8 are integer gaps [5,8] and [8,13], so \(C=1,L=3,R=5\), \(Z=25\), signed mass \(23\), and comparison counts \(24:1\). Dropping only \(LR=15\) in this true fixed fiber gives a spurious \(33/50<2/3\) for \(7<8\), replacing the actual strongly paid comparison. The original directed score on the full P is positive (355,974 in the above units). This is a specific local transfer countercontrol to dropping the product, not a negative full-original witness.

## Independent mathematical and source verification

The ordered mask keys are respectively \((0,(0,1,2,3,5),(0,0,1,1,5,2,15,79,31),0)\) and \((0,(0,1,2,3,5),(0,0,1,1,5,2,15,95,31),0)\) in two_chain. Replaying the pinned source normalization with exposed width at most five gives each exactly its single named raw alias. Sorted compact tuple JSON/LF family-key union digest 65216977e2c4d795d667539a3b6b61bb19bf69b53a681eb529a4b8bb2ebbb05c. No credit to #239/#240 sibling references or alternate width-five keys.

Independent mathematical review confirmed the fixed oriented score, all genuine shared-slot orders and the signed right-arm debit. Independent source replay confirmed two new normalized keys and two original aliases, disjoint from the preceding 109,425 keys. New sorted union SHA-256 `e24be2240844d675f21568080438b5d1b7e66a7e143ef218e0eff4ff3e49adf5`. The lower bound is now 109,427/129,695. The two exposed cores have width three; the proof applies on their genuine original continuations in the formal route, not to all width-five posets.
