# Phase 2 cross heads, three r2 keys: keep the true \(T\) position, then restore \(z\)

## 1. Source and main statement

Let \(H_7=(a,b,u,v,W,R,S)\) be a true lower ideal with complete strict predecessor masks \((0,0,1,1,3,7,7)\). In the primary result the two additional real labels \(T,z\) give a true nine-head; their complete masks in common roles are \(47,79\) or \(47,111\). Thus \(T\) waits for \(a,b,u,v,R\) but not \(W,S\), and \(z\) for \(a,b,u,v,S\) and possibly \(R\), not \(W,T\). Assume D9 and that all exterior points truly wait for \(a,b,v\). Keep all other true relations and the entire original law. Write \(\delta(AB)=3N(A\prec B)-Z\) and \(Y=\delta(WR)+\delta(SW)\). For every fixed complete original nine-point exterior word \(E\),
\[
\boxed{Y(E)\ge124>0.} \tag{1}
\]
The bound does not use a canonical first-support condition. The fixed reverse comparisons do not depend on \(E\) or on the position of \(T\).

The source is the frozen 085 `singleton_two_leaf/independent/packet.json` SHA-256 `31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1` and companion `PROOF.md` SHA-256 `6562a0340e9cbaaa4e423b3f35d5acf37f2adc339b2252df5afd4b6d7e2e3bc9`. Phase 2 is `fixed=[3,1], pivot=4`, so \(b,v\) are exhausted and the current pivot \(W\) is open. The exact native references in mode 0 are:

| Source | Literal | Physical tail | Original colex and price | Actual score |
| --- | --- | --- | --- | --- |
| cid8/r2 | 012354687 | 47,79 | \((10,1),(15,1)\): \(\delta(SR)+\delta(Tz)\) | fixed reverse replacement \(Y\) |
| cid9/r2 | 012354687 | 47,111 | \((7,1),(9,1)\): \(Y\) | retains \(Y\) |
| cid13/r2 | 012364587 | 79,111 | \((7,1),(9,1)\): \(Y\) after fixed role renaming | retains \(Y\) |

For cid13, \(R,S\) are physical slots 6,5 instead of 5,6. This is a fixed true renaming, not a different canonical reduction. In the r2 reference order the normalized masks have the common prefix \((0,0,1,1,7,3,7)\), followed by \((79,31)\), \((95,31)\), \((95,31)\). The fixed physical-role positions are \((0,1,2,3,5,4,6)\) for cid8/9 and \((0,1,2,3,5,6,4)\) for cid13. All three have their own single original alias. The frozen tagged-key / full-source SHA-256 (numeric key order, compact JSONL with final LF) are `c92804fd90e42a3a247bb421a60f55b8bc964febfcf7084a3704426ecafd780d` / `54a4801b23ad19953eb96e9c6bcb03cbab5bb5777aee8e5a7268a41abfa32031`. The original tail is \(S,z,T\); the price is not that of r1. Each of \(WR,SW\) is reverse to the actual reference. If that reference were a strict majority order without a balanced pair, both would have probability \(<1/3\).

## 2. A seven-label signed insertion estimate

Leave \(T\), \(z\) and every other exterior point in a **single complete genuine seven-label exterior word**. All its elements are above \(a,b,v\), including \(T,z\). Let \(w=h_W\le5,\ s=h_S\le6\) be the last true holes of \(W,S\) (the number preceding the first true exterior successor, or full exterior length in its absence). These bounds follow from the number of already incomparable head labels. Every corrected word has score
\[
3[WR]+3[SW]-2=1+3[SWR]-3[RWS],
\]
where juxtaposition indicates relative order only. When \(W,S\) are both late relative to \(R\), and their available slots are the first \(x,y\) actual slots after \(R\), their sum is
\[
B(x,y)=xy+k-3\left(ky-\binom{k}{2}\right),\qquad k=\min(x,y).
\tag{2}
\]
The count \(xy+k\) includes two true orderings when both share a slot. The count of the negative order \(RWS\) is the last parenthesis, obtained from the weakly increasing slots; the positive extra \(SWR\) does not occur in this late case.

Fix the genuine \(R\) hole. If it is the first one, \(a,b,u,v,R\) are all first-hole labels. The five possible exact late suffixes of the seven-head topology, with integer score accumulated at the true cut, are
\[
\begin{array}{c|rrrrr}
\text{late suffix}&\varnothing&W&S&SW&WS\\\hline
\text{counted score}&124&28&-5&11&-22.
\end{array}
\]
For example these constants are obtained by taking each seven-head topological order and each cut with \(a,b,u,v,R\) left of the cut, and assigning its full single-word score once. A late \(WS\) shares a hole as one ordered word; \(SW\) is the other. Hence the first-hole original sum is exactly
\[
P_0(w,s)=124+28w-5s+11B(w,s). \tag{3}
\]

Now let \(R\) have an actual later hole \(r\ge1\). If either \(W\) or \(S\) cannot reach this hole, each word already hits at least one of the two reverse comparisons, so its score is positive. Otherwise put \(x=w-r+1,\ y=s-r+1\), including the remainder of \(R\)'s hole in the late slots. For a fixed true prefix after deleting \(W,S\), let \(n,m\) be the numbers of early \(W,S\) slots. Early \(S\) slots form a suffix of early \(W\) slots, since \(D(S)\supseteq D(W)\). The complete sum is
\[
(n+1)m+3\binom{m+1}{2}+ny+mx+B(x,y). \tag{4}
\]
Both early give \((n+1)m\) recoveries and \(\binom{m+1}{2}\) hits of \(SWR\). Exactly one early gives \(ny\) or \(mx\), and no signed triple event. All fixed-prefix counts are actual integers, not average conditional probabilities.

If \(u\) is first-hole, the eight orders of \(a,b,u,v\) at \(r=1\) give \(\sum n=26,\sum m=19\) and sum of the first two terms \(181\). One way to see this is to add one late-before-\(R\) slot to each of the eight \((n_0,m_0)\) pairs \((3,2),(3,1),(1,1)\) each twice and \((2,2),(2,1)\) each once. For \(r\ge1\) the actual \(n,m\) are at least these values, and the total is at least \(181+19x+26y+8B(x,y)\ge181\). If \(u\) is later, fix its true hole. The three early orders of \(a,b,v\) give pairs at least \((3,1),(4,1),(4,1)\), so the total is at least \(23+3x+11y+3B(x,y)\ge23\).

For the two last inequalities, \(x\le5,y\le6\); for fixed \(x\), \(B\) is discretely concave in \(y\), since
\[
B(x,y)=\begin{cases}
xy-(3y^2+y)/2,&y\le x,\\
-2xy+(3x^2-x)/2,&y\ge x .
\end{cases}
\]
Its consecutive differences are \(x-3y-2\) for \(y<x\), then \(-2x\), with a downward jump at the change. The endpoint \(y=0\) is immediate; at \(y=6\) the two lower bounds are \(337+12x^2-81x\ge181,\ 89+(9x^2-69x)/2\ge23\) for integers \(1\le x\le5\). Thus every genuinely present later \(R\) group has strictly positive sum. The same reasoning uses any actual \(u\) hole; summing over those holes does not reuse a prefix.

If \(h_W,h_S,h_R\ge1\), we may retain the first later \(R\) hole with \(u\) first (counts just above) in addition to the first-hole group. Their lower bound is
\[
P_1(w,s)=305+47w+21s+19B(w,s).
\]
In the following table \(L_0(s)=\min_{0\le w\le5}P_0(w,s)\) and \(L_1(s)=\min_{1\le w\le5}P_1(w,s)\) (used only for \(s\ge1\)). Evaluate by the convex quadratic in \(w\le s\), with vertices \((22s-45/2)/33\) and \((38s-75/2)/57\) respectively, then the increasing affine part for \(w\ge s\).
\[
\begin{array}{c|rrrrrrr}
s&0&1&2&3&4&5&6\\\hline
L_0&124&119&109&82&39&-15&-86\\
L_1&-&354&337&320&274&209&116
\end{array}
\tag{5}
\]
Both rows are nonincreasing in the permitted domain, and \(L_1(s)\ge L_0(s)\) when they are both defined. If \(h_W,h_S,h_R\ge2\), there is also the disjoint second later \(R\) hole with \(u\) first. Increasing the eight base pairs by another slot gives lower bound \(323+27x+34y+8B(x,y)\) for this hole. Here \(1\le x\le4,1\le y\le5\); the concave endpoints \(y=1,5\) are \(341+35x\) and \(493+12x^2-57x\), both at least 376. Thus a true second early reserve gives the common integer lower bound \(116+376=492\) across the selected disjoint groups. No late-hole grid is used.

## 3. Finish the three native r2 references by fixing the real \(T\) position

In a fixed complete nine-point exterior word \(E\), restore \(T\) at a permissible hole relative to \(E\) and fix this actual sequence. This is just the projection of the full words onto \(E\cup\{T\}\), not assuming \(T\) has a single global position. Then \(z\) can be restored at every true hole \(j=0,\ldots,J\), ending at its first successor in that actual sequence, because all of its true predecessors lie within \(H_7\). There is no \(T\)-\(z\) constraint. The degree bound on \(W\) gives \(J\le8\) since \(z\parallel W\), and each such \(j\) gives \(h_S\le\min(j,6)\) since \(S<z\). For the resulting seven-head exterior word use (5) and omit only later \(R\) groups already proved nonnegative. The lower bound in order of increasing \(j\) is
\[
124,\ 119,\ 109,\ 82,\ 39,\ -15,\ -86,\ -86,\ -86.
\]
Its actual nonempty initial sums are bounded below by
\[
124,\ 243,\ 352,\ 434,\ 473,\ 458,\ 372,\ 286,\ 200.
\]
The valid universal bound is **124**, not 200. The last value applies to the full nine-hole prefix. Different placements of \(T\) in the same original exterior are disjoint, so recombining them proves (1). The previously known canonical first-support gate is not a proof input. The candidate scans of 5,740 and 6,552 unrestricted vectors (including respectively 2,062 and 2,217 canonical vectors) are only calibration; they are not an active dependency retired here.

Two full-code calibrations distinguish the original and replacement prices. With physical \(T=47\) and \(m=79,111\), attach absolute complete masks \((367,879,1903,3967,8063,16255)\). The whole-word tuples \((Z,N(ba),N(WR),N(SW),N(SR),N(Tz))\) are \((2819,847,943,2026,1702,367)\) and \((2131,646,607,1499,1014,367)\). The \(SR,Tz\) score is \(569,-119\), whereas the fixed \(Y\) is \(3269,2056\). For the 79 head with \((175,703,1727,3775,7871,16127)\), \(Z=3374,N(ba)=1030,N(WR)=1253,N(SW)=1251,Y=764\). Its \(z\)-hole scores are \(578,187,88,39,-10,-59,-59\); in the first original hole \(z\prec T\) or \(T\prec z\) gives respectively \((Z,N(WR),N(SW),Y)=(289,121,193,364)\) and \((289,96,168,214)\). The unit scores use both actual same-hole sequences, not an artificial average.

## 4. Separate extension: true extra predecessors incomparable with \(R\)

This section advances no original native key. Start with the true eight-head \(H_8=(H_7,T)\) with mask \(47\) at \(T\). All exterior points truly wait for \(a,b,v\), and we work in D9. Let \(z\) have true predecessors among \(H_8\) exactly of mask 79 or 111, while **each point of \(D(z)\setminus H_8\) is incomparable with \(R\)**. The exterior predecessors need not form a chain. We prove the same \(Y>0\) under these hypotheses.

Choose \(z_*\) minimal among points of the exterior part of \(D(z)\cup\{z\}\) that truly wait for \(S\). There is at least one since \(S<z\). Let \(I=D(z_*)\setminus H_7\). Each member is outside \(H_8\): neither \(T\) nor any point waiting for \(T\) can precede \(z_*\) because \(T\parallel z\) and \(z_*\le z\). In particular \(T\notin I\cup\{z_*\}\). Since \(I\) consists of true exterior predecessors of \(z\), the hypothesis gives \(I\parallel R\) elementwise. Each is incomparable with \(S\), by minimality of \(z_*\) and the true lower-ideal condition on \(H_7\); also each is incomparable with \(W\) since \(W\parallel z\), and none can lie below a point of \(H_7\). Similarly \(z_*\parallel W\). The true degree count for \(W\) has four head incomparabilities plus \(T,z_*,I\), so \(k=|I|\le3\).

Fix an actual internal order \(y_1,\ldots,y_k\) of \(I\) and the actual rest of the seven-head exterior word after deleting \(I,z_*\). Restore the true insertion holes \(0\le i_1\le\cdots\le i_k\le j\), where \(j\) is for \(z_*\). The exterior subset \(I\cup\{z_*\}\) is a true lower ideal of the exterior, not just a chosen sequence of labels, so the only remaining restrictions are each label's actual cutoff from its successors in the rest of the word. Any point of the fixed rest exterior preceding an inserted label is incomparable with it, since the inserted subset is a true exterior ideal. Thus each \(i_l\le6\) (the label also misses \(W,R,S\)), and \(j\le8\) (also misses \(W\)). For each admissible tuple the recovery is unique: initial holes may coincide, but the fixed internal order and \(I<z_*\) prescribe the actual same-hole orders.

Let \(r=\#\{l:i_l=0\}\). The first \(r\) restored ancestors occur before the first point of the base exterior and are incomparable with \(W,R,S\), so \(h_W,h_R,h_S\ge r\). The true \(z_*\) waiting for \(S\) implies \(h_S\le\min(6,j+k)\). Thus the integer score of that recovered exterior has lower bound \(L\) given by \(L_0(\min(6,j+k))\) if \(r=0\), \(L_1(\min(6,j+k))\) if \(r=1\), and \(492\) if \(r\ge2\). This \(L\) is decreasing in the coordinate order, by (5) and the reserve bounds.

The full finite order set
\[
\Omega_k=\{(i_1,\ldots,i_k,j):0\le i_1\le\cdots\le i_k\le j\le8,\ i_l\le6\}
\]
is closed under componentwise meet and join, a finite distributive lattice. The actual domain is a nonempty down-set cut by each true successor deadline. Uniform count on \(\Omega_k\) is log-supermodular, so finite FKG for the two decreasing functions \(L\) and the actual domain indicator gives
\[
\frac{\sum_{\rm actual}L}{|\rm actual|}\ \ge\ \frac{\sum_{\Omega_k}L}{|\Omega_k|}.
\]
This comparison involves lower bounds for each exterior's **full signed sum**; original head-word counts have already been included in \(P_0,P_1\), not normalized away.

For \(q=\min(j,6)\) and \(k\ge1\), the numbers with zero, one, or at least two early ancestors at hole 0 are respectively \(\binom{q+k-1}{k},\binom{q+k-2}{k-1},\binom{q+k-2}{k-2}\); the third term is 0 if \(k=1\), and when \(q=0\) the unique all-zero choice goes directly into its proper column. These follow by counting weak sequences in the respective positive holes, or dropping the first two zeros. For \(k=0\) use the first-column score for each \(j\). The four exact short sums are
\[
\begin{array}{c|rrrr}
k&0&1&2&3\\\hline
|\Omega_k|&9&42&140&378\\
\sum_{\Omega_k}L&200&310&1596&12410 .
\end{array}
\]
All are positive. Sum first over the genuine recovery of each fixed rest and internal order, then over the mutually disjoint original exterior words; this proves the extension without a grid over real exterior cutoffs.

The condition on the extra predecessors cannot simply be omitted. The following two complete 17-point width-five D9 models use the physical list \((a,b,u,v,W,R,S,T,y,z)\) then seven chain points. Their complete masks are
\[
(0,0,1,1,3,7,7,47,n,367,47,1215,3263,7359,15615,32255,65023),
\quad n=15\text{ or }47 .
\]
Here \(n\) is the **mask of \(y\)**, not a size. Only the true relation \(R<y\) changes; the listed other masks are already transitively closed in both models. For \(n=15\) the four exact counts \((Z,N(ba),N(WR),N(SW))=(54130,16236,19480,17852)\) give \(Y=3736\). For \(n=47\) they are \((47134,14274,15976,15222)\), giving \(Y=-674\). Thus adding a true predecessor wait can remove the \(h_R\ge r\) reserve; the number of extra predecessors alone does not determine the signed conclusion. These are full original-law counts, not a claim about a catalogue key with extra predecessors. The 120-vector extension for the distinct phase-3/4 score and the r1 cross-head admissions do not change here.
