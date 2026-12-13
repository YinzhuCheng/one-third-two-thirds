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
