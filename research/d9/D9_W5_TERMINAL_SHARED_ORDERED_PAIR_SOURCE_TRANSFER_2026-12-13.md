# Terminal two-chain comparisons from one ordered-pair insertion identity

This note checks three existing, detailed paper proofs against the frozen width-five original catalog. Their common identity is stated once; three different sign arguments stay distinct. The actual terminal predicate \(h_4=0\) remains a source hypothesis, not a consequence of a local score: it puts both 1 and its true successor 4 in the original zero gap. In every application fix the true exterior order, the true set of labels in gap zero, and all original positions and labelled orders in the other gaps.

## Common counting step

In a fixed retained word let there be \(B\) positions, numbered from 1, for a true final pair \(1<4\), where 4 is maximal in the zero-gap ideal. If 1 is allowed in the first \(t\) positions, its exact two-label insertion count is
\[
U_B(t)=\sum_{i=1}^t(B-i+1)=t(2B+1-t)/2.
\]
The \(B-i+1\) counts the shared position once, with the real order \(1<4\). If a fixed marker \(y\) has rank \(s\) in this retained word, the count of \(4\prec y\) is \(U_s(\min(t,s))\); the count of \(y\prec1\) is \(U_B(t)-U_B(\min(t,s))\). These exact counts belong to the same real word and the same allowed positions.

## Three sign applications

**Two comparisons \(2\prec1,\ 4\prec5\).** If 5 is in a positive gap then \(4\prec5\) is true, so even without the other event the score of each extension is at least \(3-2=1\). If 5 is in gap zero, its true predecessor 2 is there. Denote their ranks in the word after removing 1,4 by \(a,b\). Here \(a\le b-1\), \(b\ge3\), and \(B\le7\). Every marked successor of 1 apart from 4 is above 5, so \(t\ge b+1\) (all \(B\) positions are allowed if no such successor remains). The two-event score \(S=3N(2\prec1)+3N(4\prec5)-2N\) satisfies
\[
2S=2U_B(t)-6U_B(a)+3b(b+1)
 \ge 2U_B(b+1)-6U_B(b-1)+3b(b+1).
\]
The bound is affine decreasing in \(B\), so use \(B=7\), giving \(5(b-3)(b-4)+2>0\). The full source analysis is the old detailed T12 proof under the actual \(h_4=0\) guard. The actual (h_4=0) guard is necessary for both parts.

**One comparison \(4\prec3\).** If 3 is outside gap zero there is nothing to pay. Remove 1,3,4 from gap zero, leaving an ordered word of \(m\) markers beginning at 0. Write \(C\) for the first true retained successor index of 1 in zero-based order, or \(m\) if absent. Given a legal insertion position \(j\) of 3 after 0, its resulting rank is \(j+1\), while for 1 the available prefix has length \(C+1+[j\le C]\). Apply the common identity with \(B=m+2\). If 3 has no successor in the retained word, sum \(j=1,\ldots,m\), splitting at \(C\). Writing \(c=C,\ b=m-C\), twice the resulting score \(3N(4\prec3)-N\) is
\[
b^2c+b^2+3bc+5b+c^2+5c>0.
\]
For the one additional original reference #149/r7, actual 7 can cut off 3. When 7 is zero, the retained marked masks are \(p_5=p_6=7,\ p_7=47\); the required 0,2,5 are present, and 6 is optional. Then \(C=2\). If 6 is absent the true cutoff is 3 and the score is \(+3\). If 6 follows 7 it is \(-8\); move 6 just before 7 in the same true zero-gap word. Both fixed labels retain all their actual relations, since 6 and 7 do not require one another. After the move the score is \(+10\). The move is injective since 7 was necessarily the last label in the negative case. The two real words have the same true zero set and the same nonzero positions, and no positive word is used twice.

**Fixed two-to-one score \(2N(3\prec2)+N(4\prec3)-N\).** First remove 1,2,3,4 from gap zero. Use the common identity after restoring the two named incomparable heads 2 and 3. In their common legal prefix, exchange their names: one of the pair earns \(3\prec2\), and the combined score is the sum of the two nonnegative \(4\prec3\) counts. An excess position for 2 always earns \(3\prec2\) too. In the eight source rows only an excess position for 3 after a retained word starting \(05\) can create a debt: the cutoffs for 2,3,1 are respectively \(1,2,1\), since 5 requires 2 but not 3 and all further labels require both. For \(m\) retained names, the complete group score is \(12-3m\). This is negative only at \(m=5\), where every original marked label is in gap zero. Among labels 6,7,8 at least one genuine relation holds, so there are at most three such words with prefix \(05\), each owing 3. The same true zero set has the legal donor \(06578\), in which both heads have just their common first position and the score is \(9\). The donor is distinct from all debtors and pays at most nine points, exactly once. The original strict-majority reference is excluded by nonnegativity; some true configurations reach equality.

## Exact deduplicated source joins

These are zero-based original record numbers with one-based reference indices in the original terminal two-chain packet. All have actual mode 1, \(h_4=0\).
- T12: #133/r2, #137/r4 and r5 (one canonical key), #138/r4 and r5 (two keys), #139/r2, #140/r2: 6 keys / 7 original aliases. #133/r2 and the r5 aliases have literal \(\texttt{01235476}\); the other references have \(\texttt{01235467}\).
- T8: #149/r7 with literal \(\texttt{01234567}\): 1 key / 1 original alias.
- T8 two-to-one: #174/r6, #180/r6 with literal \(\texttt{01234567}\); #341/r2, #342/r2, #353/r6, #364/r5, #366/r3, #367/r3 with literal \(\texttt{012345678}\): 8 keys / 8 original aliases.

The old detailed T12, T8 and T8 two-to-one proofs were read individually and use no finite sign verification. The original packet “154 of 160” contains mixed proof grades and is not itself a 154-key paper result. The selected 15 keys / 16 aliases have zero intersection with the current 125,739 accepted papers and fifteen verified structured replacements; normalized SHA-256 \(\texttt{7a137b753cbb249a27c9c04e0524cbca9a43aeed563d596b872d4fda7333b7d4}\), full alias payload \(\texttt{f5277a1897e3e34fde519e1cf18eb9648d40114b063a7c2f0b1b6212be49c280}\). This transfer replaces exactly these named score inequalities, not the original terminal routing.

## Four later original receipts, with the same two-label counting formula

The 2026-12-09 proofs for #170/r2, #112/r5, #121/r5 and #373/r2 have now been read in full and matched to the actual mode-1 source masks (zero-based record and one-based reference). Their fixed original literal references are \(01234567\) for the first three, and \(012345678\) for the last. Put \(A=[3\prec2], B=[4\prec3], C=[5\prec4], J=[6\prec5]\). The actual extension scores, before summing, are respectively
\[
3(A+B+C)-3,\quad
3(2A+2B+2C+J)-7,\quad
3(2A+3B+2C+J)-8,\quad
3(2A+2B+C)-5 .
\]
In particular, an older #373 attachment used an extra \(J\) with a different total weight. It is not used here.

All four proofs use the same ordered-pair insertion count \(W(s)=U_s(\min(t,s))\) with the true first 1-successor index. Their sign arguments, not the source checker, are responsible for the bounds:

- **#170:** with fixed positive actual slot of 7, keep the two labelled orders when 5 and 6 share a positive slot. The exact remaining normalized score is \(15-2u+6v-uv-\min(u,v)\), where \(u,v\le6\) are the two capped true lengths. For \(u\le5\) it is at least 5; for \(u=6\) it is at least \(-3\). Only three positive slots of 7 can be in the latter range. Actual zero placement of 7 yields at least 15 from the same original exterior order, so it pays every possible loss once.
- **#112 and #121:** the positive 5/6 part retains true tied 6/7 order rather than giving an artificial independent factor. For #121, the exact same-word lower polynomial is \(72+15M+30r^2+(36-19M)r\), where \(0\le M\le7\); square completion and endpoint concavity give a positive bound. For #112, the corresponding initial polynomial is \(105+3M+30r^2+(28-26M)r\). The exact restored-3 slot increments lower its bound by at most 26, after removing the individually nonnegative slots beyond \(r=3\). For \(M\le5\) the polynomial is greater than 33, and at the remaining possible \(M=6\) its integral lower bound is \(-13\). The additional sixth slot requires a genuine tie and restricts the 7 position to \(k\le5\). The common zero-7 mass therefore supplies at least \(216-5(13+26)=21\) and is used only once.
- **#373:** with both heads fixed in the true zero group, and 7 at a positive slot, the correctly oriented score has exact joint lower expression \(42-2u+34v+14(uv+\min(u,v))\), \(u\le6\), at least 30. The coefficient of the common diagonal retains both named orders of 5 and 6. With actual 7 in zero the analytic reserves are 52 or 62, depending on whether 8 is also truly zero. None of these numbers use the misidentified score from the old attachment.

The combined four normalized keys and four literals are disjoint from all previously credited paper keys. #112/r5 moves from the verified structured category to paper and is not counted in both. Their normalized digest is \(\texttt{001ff8f097f6fc0fe26ec7143918f646a6812213624a2be3499f2e19a80e3b4b}\), full alias digest \(\texttt{e92d68e7df59f80585a842412be2dfed2219a58372d7e0d5882a54a75d6eb269}\). Grouped with the earlier fifteen, the net paper increase over 125,739 is 19 original obligations and 20 raw aliases. This changes the proof grades of the listed original scores, not the validity of their native terminal guard.

## Five more original terminal scores with a common late-pair calculation

The complete 2026-12-09 proof of the five original records #116, #123, #173, #177, #179 uses the same true \(1<4\) zero-gap count above. They have actual mode 1, literal reference \(01234567\), and fixed score \(2[3\prec2]+2[4\prec3]+[5\prec4]+[6\prec5]-2\) (before a common factor of three). The true premise \(h_4=0\) is retained; whenever 2 or 3 is outside the zero gap the corresponding first or second term pays the constant.

Let \(\alpha=[1<_P5]\), \(\beta=[1<_P6]\), and \(\gamma=[6\parallel_P7]\). The zero-gap count applied to the actual fixed remaining order gives a combined both-zero contribution \(Z_0=21+2\alpha-3\beta+\alpha\beta\) when 7 is at a positive slot. The only-5-zero contribution is \(-3+\alpha\) per positive position of 6, the only-6-zero contribution is \(18\) per positive position of 5, and both positive give \(-2+20[6\prec5]\) for each actual relative order. Those numbers are explicit evaluations of the same rank identity on the fixed legal zero words, not a grid of cutoffs.

At a true positive slot \(t\) of 7, let \(v\) count the nominal real positive positions of 6 before or eligible along with 7; when 6 is incomparable with 7 retain the genuine extra same-gap order where applicable. Denote their total by \(M\le7\). At true 5-position \(x\le v\), the numbers of orders with 6 before 5 and 5 before 6 are \(x\) and \(M-x+1\), including the shared-gap order of each kind. The additional score for that 5-position is therefore \(16+20x-2M\ge22\); for \(x>v\) only the favorable order is possible and the contribution is positive. Thus the lower base is \(Z_0+(-3+\alpha)M\).

If \(\gamma=1\), the source guarantees \(\alpha=1\); the positive-7 base is at least \(23-2\beta-2M\ge7\), while the true zero-7 reserve is at least \(22-4\beta-2\cdot6\ge6\). If \(\gamma=0\), only \(M=7\) can create a loss, no more than 3, and only \(t=7,8\) can have it. The true zero-7 term is then at least 21, so the two potential losses are paid once. The proof preserves actual labelled orders, and does not use original scored cutoffs as input. The differences between these five literal rows and #373 are kept; in particular (unlike #373) these rows really do have the \(6\prec5\) term.

The five literal sources jointly have normalized key SHA-256 `e3cafff5d8634295cafb6e90a1dd15dec629d9d275ab3975c906b1f49a7c94c6` and original-alias SHA-256 `13879e8afe5c9d15d747a69ff2a1d55d89d82bb9bc7a3d1ba30b8381ea5250cd`. Each is disjoint from the 125,758 prior paper keys and remaining verified structured substitutes. This makes 24 retrospectively verified paper keys added in this audit, through 25 original aliases; it is not a new theorem about the original terminal routing.

## Four short original tails: the same triangular count

The true terminal references #27/r2, #28/r2, #35/r2, #188/r2 have fixed score \([3\prec2]+[4\prec3]+[5\prec4]-1\); their raw tails after masks \((0,0,1,1,2)\) are \((5,45),(5,47),(7,47),(7,47,111)\), respectively. The first three references are \(0123456\) and the last \(01234567\). Take the actual terminal mode, and fix an original exterior word. The groups where 3 is positive, or 2 positive and 3 is zero, are pointwise nonnegative. In the remaining groups both heads are zero. Use \(W(r)\) from the common formula to count restores of the true pair \(1<4\) preceding an actual retained label's rank.

The fixed zero-gap words when all tail labels are positive are 023 and 032; their score sum is \(-4+3=-1\) for each real positive slot of 5. When 5 is zero and 6 is positive the possible fixed zero-gap words are 0325, 0235, 0253. The \(W(r)\) formula gives \(8,-4,4\) when 1 is not a predecessor of 5, and \(7,-4,3\) when it is. For fixed positive \(g_6=k\), adding all legal placements of 5 thus gives \(8-\min(h_5,k)\) in #27/#28 and \(6-\min(h_5,k)\) in #35/#188. Only one same-gap order is real because \(5<6\). If 6 is zero it appends to the three words (it must follow 5 and both surviving heads); the true first successor of 1 is either absent, 6 at rank 5, or 5. The appended sums are respectively 14, 13 and 10. For #188, a zero 7 appends after 6; only the 03256 word has \(3\prec2\), and its free ordered-pair count increases by four, so this joint sum is 14.

The degree-nine bounds give \(h_5\le6\) for #27/#28, and \(h_5\le7,\ h_6\le8\) for #35; any negative #35 group owes at most one at \(k=7,8\), paid once by the actual zero-6 sum of 10. For #188 also \(h_7\le8\). Only the three pairs \((g_6,g_7)=(7,7),(7,8),(8,8)\) can owe, each at most one, and the true zero-6/zero-7 sum 14 pays at most three. This total is inside the original full exterior word, as a sum of disjoint original groups; no positive group is reused. The four literal and normalized keys coincide one-to-one. The normalized digest is \(\texttt{377945aca5dd1b86ef131f11f106ba74eb6348d61c8201010d1bd1ea23b33038}\) and alias digest \(\texttt{ddef2f37e9368cd9f95fdb83ff5b7a2c7d6bd8cc652c814a7b2525390f9b6750}\).

## Fifteen original equal-weight terminal scores with the finite scope scan removed

## Source and fixed hypotheses

Use Fathi v22's pinned research-session-20261106-0758-fathi-v22-delta9-audit.zip, continuation_085/verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83. Coordinates are zero-based raw record and one-based reference; all are phase 0, **mode 1**, genuinely exhausting the ideal \(K=P\setminus U(c)\). Raw label 4 is the same c in every alias, not a new pivot. Every complete predecessor list begins (0,0,1,1,2), in the source roles (a,b,u,v,c), so labels 2 and 3 have the same full sole predecessor 0, 1 is minimal, and 4 has just predecessor 1. The full marked ideal Q is K; 4 has no successor in Q. No input assumes that a cutoff accidentally zero in one exterior word implies true exhaustion. Ambient width four is not used.

All the following original literal references give the same two actual reverse events \(3\prec2\) and \(4\prec3\), with unit weights. The suffix column appends to the five initial masks, and therefore gives each full raw mask list.

| Original record / reference | Literal | Raw suffix masks |
|---|---|---|
| 22 / 6 | 0123456 | 5,11 |
| 24 / 5 | 0123456 | 5,15 |
| 30 / 5 | 0123456 | 7,9 |
| 31 / 5 | 0123456 | 7,11 |
| 32 / 4 | 0123456 | 7,13 |
| 32 / 6 | 0123465 | 7,13 |
| 33 / 4 | 0123456 | 7,15 |
| 33 / 6 | 0123465 | 7,15 |
| 166 / 5 | 01234567 | 7,11,39 |
| 167 / 5 | 01234567 | 7,11,47 |
| 172 / 12 | 01234567 | 7,13,15 |
| 178 / 9 | 01234576 | 7,15,15 |
| 178 / 12 | 01234567 | 7,15,15 |
| 181 / 4 | 01234567 | 7,15,79 |
| 182 / 3 | 01234567 | 7,15,111 |
| 316 / 2 | 012345678 | 7,11,47,239 |

The two #178 literal orders are one normalized obligation, because the two tail labels have identical full masks and no marked successor. Here an identical normalized source key is not used to infer equality of their upper sets in the actual parent: the proof holds separately for each true original alias, with all actual exterior cutoffs unchanged. The exact old formulas are in the 137-of-160 nested packet's T34 Proof.md; the following charge and scope audit do not depend on its accompanying finite zero-occupancy enumeration.

## Exact conditional count

Fix the genuine complete exterior order, the actual set I of labels in gap zero, and the positions and relative orders of all labels in positive gaps. The symbol \(\prec\) in probabilistic events is the order in an actual completion, whereas \(<\) denotes a true poset relation. The raw signed score is \(3[3\prec2]+3[4\prec3]-2\). The native entrance forces \(h_0=0\) and genuine exhaustion forces \(h_4=0\), hence \(h_1=0\). If 3 is positive, or if 3 is zero and 2 is positive, the relevant fixed reverse event already holds and every such word is nonnegative. Otherwise all five head labels are in I.

Delete 1,2,3,4 from the zero gap, and fix any actual retained order there. Call this ordered list the retained zero-gap word; its length is \(m\), it begins with 0 and has at most four other members. Let \(A,B,C\) be the zero-based retained zero-gap word positions of the first actual successors of 2,3,1 respectively; set a missing position equal to \(m\). Restoring 2 and 3 restricts their positions to the first \(A,B\) slots after 0, respectively. Both are permitted orders when they share an allowed slot. After restoring those two heads at retained zero-gap word slots \(g_2,g_3\), label 1 has exactly
\[
t=C+1+[g_2\le C]+[g_3\le C]
\]
available positions, starting before 0. There are \(D=m+3\) ordered opportunities to insert 4 once both heads are back. Choosing the \(i\)-th available slot for 1 permits the \(i\)-th through the \(D\)-th slots for 4, with the genuine order \(1<4\) if both occupy that same gap. The total and the number with 4 before rank \(r\) of the restored-head list are
\[
N(t)=\frac{t(2m+7-t)}2,\qquad W_t(r)=\frac{d(2r+1-d)}2,\quad d=\min(t,r).
\]
Consequently the contribution after fixing the two head positions and their true order is
\[
(3[3\prec2]-2)N(t)+3W_t(r_3).
\]
The inverse insertions do not impose artificial positive-gap restrictions: all four restored names are in the same true zero gap for this group, and each order of its marked names records a distinct genuine extension.

### The common head positions and the only possible residual shape

Pair the assignments in the common shorter head window by interchanging the two heads. This keeps \(t\) fixed and preserves the true orders with the retained retained zero-gap word; even a tied retained zero-gap word slot has the two opposite actual head orders. If \(r_E,r_L\) are the early and late ranks of those two heads, the signed pair sum is
\(3(W_t(r_E)+W_t(r_L))-N(t)\).
Here \(r_E\ge2,r_L\ge3\); for \(t=1,2\) the two \(W\)'s sum to at least 5,8, while \(N(t)\le8,15\). For \(t\ge3\) the sum of the \(W\)'s is at least 9. For \(m\le3\), \(N(t)\le21\). At \(m=4\), the listed masks show \(C\le2\), so \(t\le5\), \(N(t)\le25\); at \(m=5\) only record 316 is possible and \(C=1\), so \(t\le4\), \(N(t)\le26\). To see the \(C\) bounds directly, all nonhead masks require 1 except p6=13 in record 172 (the two short p5=5 exceptions have \(m\le3\)); if 172's exceptional label comes first, the next retained zero-gap word label requires 1. Thus all paired scores are positive. If \(A\ge B\), an unmatched slot places 2 after 3, so that score is nonnegative too.

For \(A<B\), the first retained tail label must actually be 5. Indeed the labels 6 in all listed masks require 3. Any displayed later label which does not require 3 already has a true predecessor among the earlier tail labels, so cannot be the first retained tail when its predecessor is absent or later. In record 172 both alternatives 6 and 7 require 3; in 178 they both require it too. This checks the only way for the first tail to miss 3: it is label 5, and it really waits for 2. So \(A=1\) then. With \(p_5=7\) it also waits for 1, hence \(C=1\). The paired assignment contributes \(27-N(4)=21-4m\); each extra 3 position \(j=2,\ldots,B\) has real rank \(j+2\), \(t=3\), and contributes \(9j-6m-3\). The exact total at a retained zero-gap word beginning 05 is therefore
\[
D(m,B)=21-4m+\sum_{j=2}^{B}(9j-6m-3).
\]
If \(m\le3\), every such total is positive: \(m=2\) gives at least 11 and \(m=3\) at least 6. For \(m=4\), the only negative totals are \(B=2,3\), in both cases −4. For \(m=5\) in this source, the only such retained zero-gap words have \(B=2\) as verified below, giving −14.

### Complete list of structural debt cases

All donations in each row of the following list take place inside the same fixed zero set I and the same fixed positive positions/order. They are specific different actual retained zero-gap words, not abstract terms from another cutoff group.

* **Short exceptions 22 and 24:** \(p_5=5\); both favor the same structural partition. If 05 begins the retained zero-gap word and \(m=2\), then there is no true successor of 1 there, \(C=2,B=2\), and the formula gives +12. If 05 begins the retained zero-gap word and \(m=3\), the only such retained zero-gap word is 056; label 6 actually requires 1 and 3, so \(C=B=2\), and the formula gives −3. The distinct 065 is legal: 6 depends on some heads and not on 5. For 22 it has \(A=2,B=C=1\), paired stock 9 and unmatched stock 24, giving +33. For 24 it has \(A=B=C=1\), giving paired stock +9. In either case 065 is possible only when its members are exactly the required 0,5,6 in zero, so the donor belongs to the same I.
* **Records 30,31,32,33:** \(p_5=7\), total marked size seven, so \(m\le3\); there is no debt.
* **Records 166 and 167, and record 316 with \(m=4\):** the relevant zero-tail set is exactly \(\{5,6,7\}\). In 316 this follows from true 5,6,7<8. At most the two retained zero-gap words 0567 and 0576 start 05; each can owe no more than 4. The donor 0657 is legal: \(p_6=11\) omits 5 and 2; 7 may require 5 but not 6. It has \(A=2,B=C=1\). Its paired stock is \(27-N(4)=5\); the unmatched 2 placement gives \(N(3)+9=27\), total 32. It is used just once for both possible debts.
* **Record 172, \(m=4\):** all three tail points 5,6,7 are mutually incomparable in the original marked ideal. The only 05-start debts are 0567,0576 and each is at most 4. The distinct legal 0657 and 0675 have \(A=B=1,C=2\), hence each gives \(27-N(5)=2\). The distinct 0756 and 0765 have \(A=B=C=1\) and give \(27-N(4)=5\) each. All four donor tails use the same three names, so the sum 14 pays at most 8.
* **Record 178, \(m=4\):** the same possible debts cost at most 8. Both 0657 and 0756 are legal because p6=p7=15, with no tail-to-tail constraint. \(A=B=C=1\) for each, hence each gives 5. This argument treats both literal aliases independently.
* **Records 181 and 182, \(m=4\):** raw \(6<7\), so only 0567 can owe. The same-set donor 0657 is legal: 6 does not require 5, 7 follows 6 and may also follow 5. It has \(A=B=C=1\) and pays 5 for a debt of at most 4.
* **Record 316, \(m=5\):** raw 8 requires 5,6,7, so it must be last in the retained zero-gap word. The only 05-start retained zero-gap words are 05678,05768; their next tail is 6 or 7, each of which really depends on 3, so \(B=2\). Their signed deficits are each 14. The donor 06578 is legal, since 6 does not need 5 and the remaining tail is placed after its required predecessors. It has \(A=2,B=C=1\) and paired stock \(27-N(4)=1\); the one unmatched position of 2 gives \(N(3)+9=30\), total 31, paying at most 28.

These cases exhaust the possible negative contributions: below the described full or forced partial zero-tail sets \(m<4\), except for the two explicit short exceptions. Every donor has the same I and same fixed exterior and positive placements as its debts, contains no missing required zero predecessor in the deleted order, and is a distinct positive retained zero-gap word. Its exact restoration formula enforces any predecessor among the deleted heads. The debts and donations are combined only once in their real conditional sum, including tied gaps. Thus for every full exterior word the original signed total is nonnegative. Under the no-balanced-pair majority hypothesis both actual inverses would have probability strictly below \(1/3\), so non-strict nonnegativity suffices.

## Frozen source anti-join

All 16 raw aliases are above. There are 15 normalized keys, with only the two #178 aliases coalescing. The compact sorted family-key JSONL SHA-256 is 10a4d01b81d9c204cbca11368024bed87db62b1a7d615e7dcb90dada9bd8ff52 and full original alias payload SHA-256 is eae4540a0b7c5d5b713ed88610b2d8bedfb2c453ed02a7fed39bfda7b8756545. Compare key and literal-alias intersections separately against the active 125,763 paper keys and the accepted 15 structured finite alternatives. Both are empty. This source normalization only selects and deduplicates the originals and their raw fixed comparisons; it does not check any inequality by computation.

The two additions supply 19 normalized keys / 20 original aliases, disjoint from one another and from both earlier paper and structured sets. The combined normalized ID digest is `e4e527be364d9238d5ccc539c61e91a6fd0dec0feab7eec5b1a6a596613bb186`, the full literal alias digest is `1d63caedf6013048892713d4a482c27fa2c28546b0e3c82f5ff89de3c05f1d75`.
