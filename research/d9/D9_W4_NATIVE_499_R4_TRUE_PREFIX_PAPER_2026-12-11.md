# Native #499 reference r4: true insertion-prefix settlement

**Accepted scope.** The original reference is \(\texttt{012346578}\), mode 0, rows \(\texttt{[[4,1],[8,1],[9,2]]}\). The score on each true word is \(3[4<3]+3[6<4]+6[5<6]-4\). Retain the actual #499 core masks \((0,0,1,1,7,7,7,23,55)\), actual \(4<7,4<8,5<8\), the true core-ideal gate, and one fixed actual exterior word with its true caps \(h_i\). This settles this original reference, not ambient width four.

A genuine four-antichain \(\{3,4,5,6\}\) forces at least one of its points below the first exterior point, hence \(\min(h_3,h_4,h_5,h_6)=0\); every member is above 0 so \(h_0=0\). Write \(v\le h_3\le2\) for the actual exterior gap of 3, \(s\) for the latest exterior gap of 012, \(x=h_4,p=h_8,H=h_6\). The core incomparabilities give \(h_5\le5,H\le4,p\le6,h_7\le5\), and \(x\le h_7\), \(h_5\le p\). If \(h_5>0,H>0,v>0\), the width gate forces \(h_4=0\), hence \(s=0\) and only the first possible rank for 4 remains. In any \(h_5>0\) room \(s>0\) cannot occur with 3 postlatest: if \(h_4=0\) or \(H=0\) then \(s=0\); otherwise \(h_3=0\) forces \(v=0<s\). Thus no postlatest high-\(s\) family is missing.

## True rank identity

Fix the exterior word, the locations of 0 and 3 in the word with 1 and 2 erased, and a true arrangement of 012 and 3. The genuine live lengths for labels \(4,5,7,8,6\) are \(a,b,c,d,e\). They are \(h_i-s+1\) when 3 is prelatest, and gain \([v\le h_i]\) when 3 is postlatest. Let \(i\le j\) be the holes of 4 and 7, \(t>i\) the rank of 8. Set
\[
 B=b+[i<b]+[j<b],\quad D=d+[i<d]+[j<d],\quad
 E=e+[i<e]+[j<e],\quad n=\min(B,t+1),\quad t<D.
\]
The rank \(r\) of 5 varies over \(0,\dots,n-1\); label 6 has actual length \(E+[t<E]+[r<E]\). Keep all distinct same-hole orders. The \(43\) payment flag \(A\) is zero if 3 is prelatest and \([i\le v-s]\) otherwise. The exact signed sum \(R\) over \(5,6\) is \((2+3A)U+3W-6V\), with
\[
\begin{gathered}
 F=E+[t<E],\quad m=\min(n,E),\quad u=\min(n,i+1),\quad c_0=\min(m,u),\\
 U=nF+m,\quad V=m(m+1)/2+(n-m)F,\\
 W=c_0\min(F+1,i+2)+(m-c_0)\min(F+1,i+1)\\
 \quad +(u-c_0)\min(F,i+2)+(n-m-u+c_0)\min(F,i+1).
\end{gathered}
\]
Indeed one sums the actual length, its initial segment cut by 5, and its initial segment cut by 4, respectively. If \(n>E\) then \(t\ge E\). The generator has no arbitrary ties or weights.

For hand arithmetic write \(P_i(T)=\sum_{t=i+1}^T R\). Split at \(t=E\) (where \([t<E]\) changes) and \(t=B-1\) (where \(n\) saturates), then at the clipping thresholds displayed in the rank identity; on each interval the sums are quadratic, affine or constant in \(t\). Increasing a genuine cap \(p\) by one adds the last eligible \(t\) only, except the indicator at the true \(j\) boundary can add two. For distinct \(v,j\) the resulting sets of restoration words are disjoint.

## Real donors

At each fixed exterior and \(v\), the three early orders \(012,021,102\) in gap 0 followed by 3 in gap \(v\) are genuine. These donors have \(s=0\), and their roofs weakly extend every same-\(v\) source roof. Thus whenever a source \(j,t\) exists, its ordinal \(j,t\) exists for donor \(i=0\); this is not a wordwise move claiming the other labels' physical holes remain fixed. A prelatest source with fixed \(v,s\) has at most \(2s+5\) true arrangements, retaining order of the two potentially late marks 1 and 2. Only one is latest in \(s\), or both are; the old order on each same-gap block is retained. Every purchase below is made once in the listed donor family.

## \(h_5\le2\)

For \(h_5\le1\), \(b=1\) is nonnegative directly from the clipped sum. If \(b=2,e\ge2\), the only negative initial row shape is the genuine \(e=2,i=0,j=0,1,t\ge4\) case, owing at most 5. It is paid by the same \(j\)'s actual \(t=1,2,3\) scores \(15,12,3\); there are at most six later \(t\). For \(h_6=0\), true \(s=0\), and the only debt-bearing prelatest slice has \(b=2,e=1\). The \(i=0\) liability is at most 9 per true \((j,t)\), at most five prelatest arrangements. One corresponding demand can meet all three real postlatest early-012 arrangements, each giving at least 36, disjoint for different \((v,j,t)\). Other rows nonnegative or part of their own prefix payment.

For \(h_5=2\), keep the reserve at the same true \((v,j,t)\). At \(H\ge2\), donor \(b=4,e=H+2\) gives at least 52 each when a debt exists; \(s=0,1\) owe at most \(5\cdot12+7\cdot5=95\), \(s=2\) has \(b=1\). At \(H=1,v=0\), keep a real \(i=1\) debit of at most 10 from each donor. For \(j\le2,t\ge4\), \(i=0\) contributes at least 76, paying \(5\cdot18+7\cdot9\); at \(t=3\) it is at least 95 and at \(t=2\) prelatest \(s=1\) owes at most 2 with no donor \(i=1\) debit. For \(j\ge3\), the source asks at most \(5\cdot9+7\cdot2=59\), against \(3(33-10)\). At \(H=0,v=0\), the \(i=0\) donor contributes at least 50 for \(j\le1,t\ge3\), otherwise 33 when there is debt; its \(i=1\) debit is at most 10. The only prelatest \(s=0\) debt is \(i=0\), at most 18 for \(j\le1\) and 12 otherwise. At \(t=2\) that debt is at most 2 and there is no donor \(i=1\) debt. Remaining \(v>0\) cases are either simpler by the real width gate or have no prelatest sources; own real \(i=0\) positive pays the at most two unpaid single-unit rows. Independent review verified the tight \(H=0\) bucket still has positive reserve.

## \(h_5=3\)

Never sum negative parts over independent \(t\) values before verifying their true common cutoff. At fixed \((v,j)\) donor \(b=5,e'=H+1+[v\le H]\) has largest \(t\), \(T=p+2+[j<p+2]\in[5,9]\); source \(s\le2\) has \(b=4-s,e=H-s+1,T_s\le T-s-1\). Shift its liability by the true ordinal delay \(t\mapsto t+s+1\). Later \(s=3\) has \(b=1\), no debt. At \(v=0\), for the first five \(t\)'s the lower donor \(i=0\) row is at \(E=H+3\). The five vectors (before the own \(i=1\) debit) are
\[
(41,51,36,36,36),\ (51,66,75,54,53),\
(61,81,95,103,76),\ (71,96,115,128,135),\ (81,111,135,153,165).
\]
Here i=0 row is increasing in E; each existing early rank gains at least five and each late rank loses at most three. Only \(i=1\) can cost on this warm part, at most \(10,10,8,0,0\) at \(t=5\). Usual clipping formula gives shifted prelatest warm debt at most \(145,212,171,10,0\), including the multiplicities \(5,7,9\). Thus warm reserve at least \(425,655,1053,1625,1935\). Each later step can cost at most \(39,133,256,0,0\). For \(H=0,1\) apply the exact \(j\) transition in \(B,E\), not competing maxima; for \(H=2\) retain the actual \(i=1\) debtor only once per bucket. For \(H\ge3\), \(e\ge b\) controls prelatest costs directly: \(E\ge n+(e-b)\), so \(R_{i=0}\ge n(2+2(e-b)-n)+3\) while higher ranks are nonnegative on these sources. The full prefix retains at least \(269,123,29,1625,1935\), respectively.

## \(h_5=4\) and 5

Use the complete signed \(P_i\) for every *actual* donor rank, including \(i=1,2,3\). For each prelatest layer, take the negative part **after** its full true \(t\)-prefix at that \(i\). The three-copy donor prefix then pays prelatest \(s\) with at most \(2s+5\) copies. For \(h_5=4\), \(b=6\) on the donor and \(5-s\) on genuine prelatest; for \(h_5=5\) these are 7 and \(6-s\). The donor always has exact \(T=p+2+[j<p+2]\), the source has exact \(T_s=p-s+1+[j<p-s+1]\) (both are upper *ranks*, not interval lengths). Donor rank ceiling is \(\min(x+[v\le x],j)\), prelatest \(\min(x-s,j)\); omit an inadmissible source rather than assuming it is present. The formulas for \(B,E,n,R\) give the following conservative bounds by the small scalar regimes; these are not original-signature checks.

For \(h_5=4\) at \(x=0,1,2\), lower values at \(p=4\), followed by one-increment lower deltas when \(p\) increases, are
\[
\begin{array}{c|r r r|r r r}
H&\multicolumn{3}{c|}{p=4}&\multicolumn{3}{c}{\Delta_p}\\
0&515&575&565&-116&-116&-126\\
1&787&759&921&-207&-331&-331\\
2&1389&1562&1870&-202&-431&-440\\
3&2211&2607&2844&-38&-235&-278\\
4&2898&3456&3486&384&432&459
\end{array}
\]
Here \(p\le6\). For \(x\ge3\) compare with \(x=2\); newly legal donor \(i\ge4\) is nonnegative by \(W=L\) for \(E\le4\), otherwise \(W\ge5n+\min(n,5)\) and clipped endpoint \(n\le8\). Extra ordinary prelatest costs are at most 70 for \(H=0\), 42 for \(H=1\), zero for the other ordinary groups. A genuine \(s=3,H=3\) with \(b=2,e=1\) has cost at most 16 on its whole allowed \(t\) prefix and at most eleven copies, paid by the same group's original 2288 reserve. At \(H=4,s=3\) the complete \(b=2,e=2\) prefix pays itself; \(s=4,b=1\) pays itself. Resulting uniform reserve is at least 97. A legitimate \(s=3\) example may itself score negatively; it is included, not treated as implicitly unavailable.

For \(h_5=5\), \(p=5,6\). The same folded prefix for \(H=0\) at \(x=0,1,2\) is at least \(317,335,295\). Larger \(x\) adds debts at most \(36+135\), leaving at least 124. At \(H=1,x=0\) the floor is 397. At \(x=1,p=6\), in genuine \(j=0,\ldots,6\) order before deleting the impossible source at \(j=5\), the lower values are \(458,174,457,-149,-149,-79,190\). At \(j=5\) the \(s=1\) prelatest requires \(j<h_7\le5\), impossible; its deletion raises that bound to 376. Hence real \(j=2\), guaranteed whenever a later debtor exists, pays the two possible \(j=3,4\) debits once, leaving at least 159 there. For \(x=2,p=6\) the bounds are \(458,160,443,35,35,119,388\). At \(x\ge3\) the \(j=2\) reserve is at least 408 and extra costs at \(j=3,4\) total at most 105 after the original reserve. Other true columns remain positive; the clipped bounds have overall minimum at least 7 in this lane. At \(p=5\) all same-column bounds are already positive.

For \(H=2,3,4\), the ordinal houses \(x=0,1,2\) give respectively \((939,59,125),(1877,1385,1661),(3355,3688,4106)\). Newly legal ranks at \(x\ge3\) cost at most 54 for \(H=2\) (only \(s=2,b=4,e=1\), at most three \(i\)'s and two real late \(t\)'s per copy). For \(H=3,4\) the additional ordinary costs from new donor ranks, \(s=0\), and \(s=2\) are respectively \((324,450,180)\) and \((324,625,180)\). Now add the actual high-\(s\) layers: for \(s=3\), \(t\le5\), use the same \(P_i\) after summing all native \(t\)'s. Only \(i=0\) can owe; its worst whole prefix is −28, at most eleven copies. For \(s=4\), \(t\le4,b=2,e=1\), worst index \(j=1\), the whole prefix owes at most 9, at most thirteen copies. The resulting higher-\(H\) lower bounds are at least 59,399,2552, respectively.

For \(H=0,v>0\) no prelatest source exists. If any high-rank rows owe, paying true \(i=0\) has \(n\ge6,E\ge2\), giving at least 22 against at most five unpaid rows at four each for \(h_5=5\); the \(h_5=4\) bound is easier. For \(H>0,v>0\), use the genuine width gate already stated: only \(i=0,s=0\) remains. Smaller cap cases and empty optional columns use the same nonnegative clipping. A real early \(012\) with \(j=0,t=1\) provides strict positivity where all optional debt sets are empty.

**Conclusion.** All true native cutoff values \(0\le h_5\le5\) are covered under the literal original reference and the actual exterior. Independent review checked both same-column truncation and the unique cross-column payment, including the previously missing real high-\(s\) layers. No original word/signature enumeration decides the sign, and the old native fallback for this reference can be retired. Other references sharing its former finite source bank do not inherit this result.
