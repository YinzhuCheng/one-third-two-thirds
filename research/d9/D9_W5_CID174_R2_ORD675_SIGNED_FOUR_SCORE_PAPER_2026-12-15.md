# W5 ord675 / cid174 r2: sharp original-score bound for W13/T39

**Independently checked paper proof of the complete original score.** Every real exterior is kept under its own original restoration counts. This note fixes the historical reference and prior finite binding; it records no change of present source status or directory counts.

## 1. Original reference, actual first supports, and real holes

The physical marked points \(a,b,u,v,c,R,W,T\) are labels \(0,\ldots,7\) of a true lower ideal. Their complete strict predecessor masks, with low bit zero, are \((0,0,1,1,2,7,13,39)\). Thus \(W\) truly waits for \(a,u,v\), **not \(b\)**, and \(T\) waits for \(a,b,u,R\), not \(v\) or \(W\). In particular \(R<T\) is a true relation and \(W\parallel T\). The fourth hit below is the actual extension comparison, not a poset relation. Here \(<\) denotes the poset and \(\prec\) a linear extension.

The frozen 085 source is \(\texttt{two_chain}\), phase 0 / mode 0, cid174/r2, one-based ord675, zero-based \(\texttt{records[173].rows[1]}\). The only original alias has literal \(\texttt{01235476}\), with original colex prices \(\texttt{[[7,1],[8,3],[13,2],[14,2]]}\). In this order the fixed inverse directions are \(R\prec v,c\prec R,T\prec c,W\prec T\). Use their original prices:
\[
\mathcal S=3\bigl([R\prec v]+3[c\prec R]+2[T\prec c]+2[W\prec T]\bigr)-8 .
\]
The native normalized key is
\[
\texttt{["two\_chain",[0,[0,1,2,3,5],[0,0,1,1,7,2,23,13],0]]}.
\]
Its tag SHA-256 is \(\texttt{8c1a22fe98301586a5388e1965926551449ad7782d8df51cfc2b109c6b352004}\) and its full singleton source-group SHA-256 is \(\texttt{108eaaffa9fded5f7c2b2e547c3dc1f1870ea8665b4e15306dc08ffb291b7475}\). The frozen native \(\texttt{length_two_certificates.json}\) member SHA-256 is \(\texttt{7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83}\). The historical V315 \(\texttt{NEW_NATIVE_BINDS.json}\) holds the same literal at one-based item **156**, held255, \(\texttt{original-positive}\), \(\texttt{q8_positive}\); its sweep149 line 8 reports \(\texttt{[675,255,0,36.083333333333336]}\) and the independent 59-item audit includes it. Those historical computed signs are not used.

**Theorem.** Under D9 and the stated native complete canonical \(K_c=P\setminus U_{\mathrm{strict}}(c)\) prefix and two-chain premise \(P\setminus\uparrow a=\{b,c\}\) (where \(a\in\uparrow a\)), the total original score on each fixed genuine complete exterior word is at least \(102\). This bound is attained. No assumption on the probability of \(b\prec a\) is needed.

Fix one genuine exterior \(E=(e_1,\ldots,e_n)\), meaning a complete order of the actual points outside the marked ideal, and retain all original extensions giving exactly that exterior order. If \(n=0\), the 192 original core words have the four hit counts \((54,88,52,112)\), hence score \(402\).

Otherwise call a mark early if it precedes \(e_1\) and late if it follows it. The full true first support must contain at least one of masks **19,39,77**. In fact, \(e_1\) must wait for at least one of \(c,R,W\): if it waited for none it could not wait for \(T\) either (as \(R<T\)), so its full support would lie in \(a,b,u,v\), of mask at most 15. This available label in \(K_c\) would preempt the selected raw 39 in the full canonical word. If it waits for \(c\), it also waits for \(a\) by the native premise and for \(b<c\), giving 19; waiting for \(R\) gives 39, and waiting for W13 gives 77. The full support need not equal any of the three minimal masks. Support 77 can genuinely omit \(b\), so late \(b\) must be kept.

Write \(h_j\) for the number of exterior letters before the first true exterior successor of a mark \(j\), or \(n\) if it has none. Its actual allowable late exterior holes are \(1,\ldots,h_j\), beginning immediately after \(e_1\), retaining the terminal hole, with marked relations still imposed. Put
\[
x=h_c\le3,\qquad y=h_W\le5,\qquad z=h_T\le6,\qquad h=h_v\le y .
\]
The three numerical caps follow from respectively six, four and three marked incomparable partners under D9; the final inequality is the real \(v<W\) release. The analogous inequality \(h_R\le h_T\) follows from \(R<T\). On inserting a mark at an actual hole \(d\), an incomparable remaining mark with an initial interval of \(p\) legal holes gets one extra precisely when \(d\le p\). Thus \(c,v,T\) insertions may genuinely split holes, and the two legal common-hole orders are not identified.

## 2. Fixed core early-word moments

For a fixed compatible ordered late marked queue \(\sigma\), \(N_\sigma,H_\sigma,B_\sigma\) are the genuine early-word count, four hit counts, and sum of \(\mathcal S\) with that queue appended. They are evaluated on the fixed core. For each early ideal \(I\), use
\[
N(I)=\sum_{j\in\max I}N(I-j),\qquad
H_{pq}(I)=\sum_{j\in\max I}\bigl(H_{pq}(I-j)+[j=q,\ p\in I-j]N(I-j)\bigr)
\]
with \(N(\varnothing)=1,\ H_{pq}(\varnothing)=0\). Cross comparisons and comparisons inside the queue use the actual early/late assignment and its literal order. Each actual late placement uses its own matrix row once. The following coefficients, with queues written in the physical numbers, are enough:

| Actual late queue | \(N_\sigma\) | \(H_\sigma\) | \(B_\sigma\) |
| --- | ---: | --- | ---: |
| none | 192 | \(54,88,52,112\) | 402 |
| 4 | 35 | \(9,0,35,21\) | 83 |
| 6 | 66 | \(30,32,17,0\) | \(-48\) |
| 46, 64 | 14 | \(6,0,14,0\) | \(-10\) |
| 7 | 91 | \(15,56,0,91\) | 367 |
| 67 | 40 | \(12,26,0,40\) | 190 |
| 76 | 40 | \(12,26,0,0\) | \(-50\) |
| 47 | 21 | \(3,0,0,21\) | \(-33\) |
| 74 | 21 | \(3,0,21,21\) | 93 |
| 467, 647 | 11 | \(3,0,0,11\) | \(-13\) |
| 476 | 11 | \(3,0,0,0\) | \(-79\) |
| 674 | 11 | \(3,0,11,11\) | 53 |
| 746, 764 | 11 | \(3,0,11,0\) | \(-13\) |
| 36 | 12 | \(12,6,3,0\) | 12 |
| 367 | 9 | \(9,6,0,9\) | 63 |
| 376, 736 | 9 | \(9,6,0,0\) | 9 |
| 457 | 10 | \(0,10,0,10\) | 70 |
| 547 | 10 | \(0,0,0,10\) | \(-20\) |
| 574 | 10 | \(0,0,10,10\) | 40 |
| 1457 | 2 | \(0,2,0,2\) | 14 |
| 1547 | 2 | \(0,0,0,2\) | \(-4\) |
| 1574 | 2 | \(0,0,2,2\) | 8 |

With \(R\) early and \(v,c,W\) all late, there are three bare early orders (whether \(T\) is early or late). With \(T\) early the moment is 3; with \(T\) late the four possible score classes are:
     
| Actual \(W,T\) order | \(c\prec T\) | \(T\prec c\) |
| --- | ---: | ---: |
| \(W\prec T\) | 3 | 21 |
| \(T\prec W\) | \(-15\) | 3 |

For this last table \(R\prec v\) is guaranteed and \(c\prec R\) is absent; applying the actual two remaining hit indicators to three early orders proves the entries directly. None of these fixed prefix moments is an exterior cutoff sign calculation.

## 3. All groups with late \(R\)

Then \(T\) is late. If \(c\) is early, \(c\prec R\) alone gives at least \(9-8=1\) per word. If \(c\) is also late, the first support forces \(W\) early, hence \(a,u,v\) early, but \(b\) may still be late. Fix the actual \(R,T\) positions in this exterior; if \(b\) is late fix its actual position too. Restore \(c\).

If there is a negative contribution with \(R\prec c\prec T\), move \(c\) immediately before \(R\), still after \(b\); this is one legal late hole because \(b<R\), \(c\) only waits for \(b\), and moving \(c\) to an earlier location respects its exterior cutoff. This remains valid when these marked positions share an original exterior hole. There are at most \(x\le3\) actual positions strictly between \(R,T\) for \(c\): each original hole can have at most one usable position between the two fixed labels, and a fixed late \(b\) is before \(R\), so cannot add another one. The contributions with \(T\prec c\) are all positive.

If \(b\) is early, the two directions \(c\prec R\) and \(R\prec c\prec T\) have moments 70 and \(-20\), giving \(70-3\cdot20=10>0\). For actual late \(b\), the moments are 14 and \(-4\), giving \(14-3\cdot4=2>0\). In the latter subdomain the early \(a,u,v,W\) order has two possibilities, and the late queue really keeps \(b\) before \(c,R\). These payments invoke the single \(c\)-hole only once per actual fixed retained word. If no negative hole occurs no donor is needed. No other group will reuse this positive contribution.

## 4. Early \(R,v\): the sharp 102 bound

Here \(a,b,u\) are early. If \(T\) is early, \(c,W\) may be inserted in their actual late intervals. Including both orders of the incomparable \(c,W\) in a common hole gives the exact subtotal
\[
402+83x-48y-10(xy+\min(x,y))\ \ge\ 162+23x.               \tag{1}
\]

Now fix late \(T\) in original hole \(k\le z\). If \(k>y\), all late \(W\) precede \(T\). Each late \(c\) position before \(T\) can cost at most \(33+13(y+1)\le111\), and there are at most three of them. Keeping the early \(c,W\) 367 yields \(367-3\cdot111=34>0\).

If \(k\le y\), use \(p=\min(x,k)\) and \(q=(x+1-k)_+\), the actual \(c\)-holes before and after the inserted \(T\). These include the separate \(cT\) and \(Tc\) orders when the original hole is common. The contributing bounds are:

* \(c\) early: \(367+190k-50(6-k)=67+240k\). There are \(k\) late \(W\)-holes before \(T\), at most \(6-k\) after it.
* Each late \(T\prec c\): \(93+53k-13(7-k)=2+66k\). Inserting \(c\) after \(T\) may add a real after-\(T\) \(W\)-hole, hence \(7-k\).
* Each late \(c\prec T\): \(-33-13(k+1)-79(6-k)=-520+66k\). Inserting \(c\) before \(T\) increases the before-\(T\) count to \(k+1\).

Consequently the fixed \(T\) level has lower bound
\[
D_k\ge 67+240k+q(2+66k)+p(-520+66k).                     \tag{2}
\]
For \(x=0\) all levels are positive. For \(x=1\) only \(k=1\) has a negative lower bound, \(-79\); for \(x=2\) the only two are \(-11,-95\) at \(k=1,2\). For \(x=3\) the first three bounds are \(57,39,21\), all positive. For \(k\ge4\), use \(p\le3\) directly. If a layer is not actually available its negative bound need not be charged. Combined with (1) the early-\(R,v\) subtotal is at least
\[
\min(162,\ 185-79,\ 208-11-95,\ 231)=102.                \tag{3}
\]

## 5. Early \(R\), late \(v\): bound the complete band, not each fixed \(v\)-slot

In this band \(a,b,u\) are early and \(W\) must be late. It is empty for \(h=0\). Otherwise let \(M=\sum_{j=1}^y\min(j,h)\). In this section use **score divided by 3**; all the moments here are multiples of 3.

If \(T\) is early, there are \(M\) legal placements of the ordered pair \(v\prec W\), including their true shared-hole order. With \(c\) early each contributes 4; with \(c\) late there are at least the original \(x\) holes, each contributing 1. The subtotal is at least
\[
(4+x)M.                                                   \tag{4}
\]

Fix a late \(T\) original hole \(k\). If \(k>y\) then \(W\prec T\) is forced and all its moments are nonnegative. Otherwise insert \(T\), then insert the actual ordered pair \(v\prec W\), and only then restore \(c\). Set
\[
U=\sum_{j=1}^k\min(j,h),\qquad
F_*=\sum_{j=k+1}^{y+1}\min(j,h+[k\le h]),\qquad
G=(y+1-k)\min(k,x,h).
\]
Here \(U\) counts true \(v,W\) pairs before \(T\), and \(F_*\) counts the pairs with \(T\prec W\). The real insertion of \(T\) increases the \(v\)-cutoff count to \(h+1\) exactly if \(k\le h\), which is why that indicator cannot be dropped. The before-\(T\) positions of \(v\) inside the real \(c\)-hole allowance are at most \(\min(k,x,h)\) per after-\(T\) \(W\)-choice. Only these choices can create an extra *costly* \(c\)-hole before \(T\), so their total is bounded by \(G\).

Use \(p,q\) as in (2). With \(W\prec T\), each ordered pair gives at least \(21+p+7q\), and if \(k\le x\), inserting both \(v,W\) before \(T\), within the \(c\)-cutoff, provides two additional real legal before-\(T\) \(c\)-holes, each at least one. With \(T\prec W\), each ordered pair gives at least \(3-5p+q\), except that a real additional \(c\) hole split by \(v\) before \(T\) costs 5. All additional after-\(T\) \(c\)-holes are nonnegative. Thus
\[
L_k\ge (21+p+7q+2[k\le x])U+(3-5p+q)F_* -5G .           \tag{5}
\]
These counts keep rather than average genuine same-hole orders of \(v,T\) and of \(c\) with each inserted label. In particular a \(v\) before \(T\) in its common original hole can split a legal \(c\)-hole there, while a \(v\) after \(T\) in the same original hole cannot create a before-\(T\) cost.

The following direct estimates provide a sign proof for the entire band, including missing layers.

* \(x=0\): (5) is positive.
* \(x=1\): at \(k=1\), \(F_*=M+y\), giving \(L_1\ge1-M\). At \(k=2\) the lower bounds in the two ranges \(h=1\) and \(h\ge2\) are \(44-8-20\) and \(66-36-20\), respectively. For \(k\ge3\), \(p=1,q=0\): if \(h=1\), use \(U\ge3,F_*\le3,G\le3\); if \(h\ge2\), use \(U\ge5,F_*\le15,G\le3\). Both make (5) positive. Thus (4) covers any first-layer loss and leaves at least \(1+4M\) when that first layer exists.
* \(x=2\): at \(k=1\), \(L_1\ge13\). At \(k=2,h=1\), the lower bound is \(64-24-20>0\). At \(k=2,h\ge2\), \(F_*=M+y-2\), giving \(L_2\ge38-6M\), paid by (4). At \(k=3\), the bounds for \(h=1,2,\ge3\) are respectively \(69-21-30,\ 115-42-30,\ 138-105-30\), nonnegative.
* \(x=3\): at \(k=1\), \(L_1\ge20\). At \(k=2\) the lower bound is \(-13\) (for \(h\ge2\) use \(117-90-40\); for \(h=1\) the bound is positive). At \(k=3\) it is \(-12\) (use \(198-165-45\) for \(h\ge3\); smaller \(h\) is positive). If any of these later layers exists so does the first one. Together (4) and that first layer give at least \(7M+20\), more than 25.

For the \(x=2,3\) levels \(k\ge4\), when \(h\ge2\) use \(U\ge7,F_*\le11,G\le6\). The worst \(x=3\) has \(24\cdot7-12\cdot11-5\cdot6=6>0\); at \(x\le2\) the negative coefficient of \(F_*\) has absolute value at most 7. If \(h=1\), \(U\ge4,F_*\le2,G\le2\) suffice. This proves that the full early-\(R\), late-\(v\) band is nonnegative. It is not necessary, and generally is not valid, to require each fixed \(v\) hole or \(T\) layer to be nonnegative.

The three bands (late \(R\); early \(R,v\); early \(R\) and late \(v\)) are disjoint. Sections 3 and 5 are nonnegative and (3) provides the asserted lower bound \(102\). Within each band restorations only pay other members of the same actual exterior. No mixed exterior weights, revised price, or exterior cutoff sign table is used.

## 6. True calibrations, sharpness, and the late-\(b\) boundary

**Exact equality.** Append complete masks \((47,47,959,1983,4031)\). The first two outside points are incomparable and precede the remaining chain, so there are two true complete exterior words. Each has 2010 original completions, hits \((612,672,669,714)\), and exact score \(102\). Here \(x=2,y=5,z=2,h=0\), and \(R,v\) are forced early. The \(T\)-early subtotal is 208; its two late-hole subtotals are genuinely \(-11,-95\). Thus (3) is attained; the negative components are not merely analytic placeholders. Each exterior has \(645<2010/3\) words with \(b\prec a\). This is width-five D9: \(\{c,W,T,e_1,e_2\}\) is an antichain, a five-chain cover is \((a,u,R,T,e_3,e_4,e_5),(b,c),(v,W),(e_1),(e_2)\), and the maximum incomparable degree is 9.

**True support 39 without minority.** Replace the first two 47s by 39, retaining \((959,1983,4031)\) for the other three complete masks. Each actual exterior has 2874 original words, hits \((1476,906,984,810)\), and score \(354\), with \(972>2874/3\) words satisfying \(b\prec a\). Thus support 39 is a genuine native branch here, including models not satisfying a \(b\)-minority condition.

**True 77 can allow late \(b\).** On the same original core, append \((77,77,77,1919,4095)\) or \((79,79,79,1919,4095)\). The first three outsiders are an antichain and precede the final chain, and each variant's six exteriors have equal counts within that variant.

| Complete added masks | Original words per exterior | Four hits | Score | Late \(b\) |
| --- | ---: | --- | ---: | ---: |
| \(77,77,77,1919,4095\) | 1796 | \(186,792,413,1674\) | 5840 | 130 |
| \(79,79,79,1919,4095\) | 1666 | \(186,742,383,1544\) | 5470 | 0 |

Both models have maximum incomparable degree 9 and width five: use the antichain \(\{c,R,e_1,e_2,e_3\}\) and chains \((a,u,R,T,e_5),(b,c,e_4),(v,W,e_1),(e_2),(e_3)\). Moving the first supports from actual 77 to 79 deletes exactly the 130 genuine late-\(b\) restorations per exterior, with hit vector \((0,50,30,130)\) and score \(370\). As an explicit such word, \((0,2,3,6,8,9,10,1,4,5,7,11,12)\) has \(b\) after the first three actual outsiders. Replacing W13 by a roof that also requires \(b\) would affect these words and require updating true supports by transitivity; the proof did not do that.

Mathematical review checked the original four directions and prices, the genuine first-support exhaustion, the fixed early moments, same-hole factors, the signed late-\(b\) payments, both late-\(v\) insertion counts, and equality. The verified result concerns this original price and reference, not a neighborhood of prices or an automatic transfer to W11 or W15.

## 7. Native width-five transfer: ord1141 / cid330 r3, with one unmarked true point

The original \(\texttt{two_chain}\), phase-0 mode-0, cid330/r3 (one-based ord1141; zero-based \(\texttt{records[329].rows[2]}\)) has nine physical labels \(a,b,u,v,c,R,W,t,q\), complete strict masks \((0,0,1,1,2,7,13,39,39)\), and its single original literal is \(\texttt{012354867}\). The original colex array is \(\texttt{[[8,1],[14,1],[16,1],[17,1]]}\), i.e. the four unit directions \(c\prec R,t\prec W,q\prec c,W\prec q\). We use a **fixed alternative**, not an identity of the two scores:
\[
\mathcal S'=3\bigl([R\prec v]+3[c\prec R]+2[q\prec c]+2[W\prec q]\bigr)-8.
\]
All four pairs are genuinely incomparable in the original poset, and reverse this original literal \(a,b,u,v,R,c,q,W,t\). In particular this is not the W-before-both order of the separate r1+r7 key.

**Mark a smaller ideal without deleting a point.** Unmark \(t\) and retain \(H'=(a,b,u,v,c,R,W,q)\) with its complete strict predecessor masks \((0,0,1,1,2,7,13,39)\). It is a true lower ideal since none of these eight points waits for \(t\). The actual \(t\) remains in the full poset and is now part of each applicable enlarged exterior word. The complete D9 bounds and the actual private two-chain \(P\setminus\uparrow a=\{b,c\}\) remain as before. The marked relations are exactly those of Sections 1–6, with \(q\) in the role of \(T\). We do **not** assume this eight-point marking is the canonical prefix of the original poset.

**Obtain the necessary first support from the original nine-point canonical choice.** Fix an actual full enlarged exterior word \(E'\). If its first point \(F\) is \(t\), its support is exactly 39. Otherwise \(F\) has all its true predecessors in \(H'\), because it is first in \(E'\). Waiting for \(c\) forces support containing 19 (it really waits for \(a\) by the complete two-chain premise and for \(b\) through \(c\)); waiting for \(R\) or \(q\) forces support containing 39; waiting for \(W\) forces support containing 77. If none of these waits holds, \(F\) belongs to the *original* \(K_c=P\setminus U_{\rm strict}(c)\) and its full support is a subset of \(\{a,b,u,v\}\), with mask at most 15. Keep the original physically numbered prefix through raw label 6; \(F\) is a genuine ready label in \(K_c\) there. The original canonical choice of raw label 7 with mask 39 would be preempted by this strictly smaller available support. This contradicts the original nine-label entrance. The canonical result is needed only for this first-support implication. In the eight-mark proof after that implication, every step uses the true support, the D9 caps and true relations; thus all the original moments and signed placements apply to \(H',E'\).

Consequently every actual enlarged exterior word gives \(\sum\mathcal S'\ge102\). A fixed original exterior word for the nine marks splits into enlarged exterior words by the actual position of \(t\). These pieces partition the original restorations without changing any weights; their integer sums are added, not averaged with equal piece weights. Thus every nonempty original group is positive and the full original law is excluded by the fixed four reversals. As a calibration on the original nine-label ideal alone, the enlarged exterior is the one-point word \(t\) and its 684 original completions give hits \((252,252,216,360)\), hence alternative score 1008. This is not a new claim of sharpness for the transfer.

The exact original key/alias digests are \(\texttt{50f0c427c77e3695186513c99b47224844cf87cd1bd121b5e52cee055dcf060e}\) / \(\texttt{8d52302b8d6f656bb8785dc2a0e2ad9740272b71e7637e776f317abde4ecec26}\). The prior W5 evidence is the V314 Q9 original binding 123 / held 511, four-23 audit line 21, minimum 46 (the source archive has SHA-256 \(\texttt{c2bdc97288397233aaf48132e0bee473e2fe28c0f20319b8974b254adc04520c}\)). That single finite score dependency is not needed for this paper transfer. The [separate width-four receipt](https://github.com/YinzhuCheng/one-third-two-thirds/blob/fd309d25236b4ed4d268b344f627bf09124c2c30/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L533-L538) already accepts the same key via its own five-comparison argument and receives no new credit. The r1+r7 key does not satisfy the same fixed reversal choice; no change to its W5 finite status follows here.
