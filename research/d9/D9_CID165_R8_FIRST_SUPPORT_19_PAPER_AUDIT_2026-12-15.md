# cid165/r8: first exterior support containing 19

**Status (2026-12-15): C-first mathematical branch independently checked.** The original key and its complete support domain must be matched separately. This note gives no grade promotion for either width.

D9 means at most nine incomparable points per point. The true initial ideal is \(Q=(a,b,u,v,c,R,S,T)\), with zero-based strict predecessor masks
\((0,0,1,1,2,7,11,13)\). The original bank is \(4\delta(v\prec u)+\delta(R\prec c)+\delta(S\prec R)+3\delta(T\prec S)\), where \(\delta=3N-Z\). The per-extension bank is three times the score
\[
g=4[v\prec u]+[R\prec c]+[S\prec R]+3[T\prec S]-3.
\]
Here we fix one complete genuine exterior word, whose first point \(F\) truly waits for \(a,b,c\) (support containing 19). No weight is shared across exterior words. Freeze the exterior word; a core point is low if before \(F\), high otherwise. Fixed legal high labels and insertions give every legal low order exactly once. Support points beyond \(a,b,c\) impose additional true deadlines; a high insertion stops at the first such external successor.

## R low

The low set contains \(a,b,c,u,R\). The possible relevant ordered high tails and their low-core-score sums are
\[
\begin{array}{c|rrrrrrr}
\text{high labels in order}&\varnothing&T&S&TS&ST&vTS&vST\\
\sum g&447&-15&187&70&-50&3&-24.
\end{array}
\]
The remaining possible orders with \(v\) high and \(T\prec v\) or \(S\prec v\) are ruled out by the strict masks. The table is only for the fixed marked initial ideal. It is reproducible by choosing the initial low ideal and recursively inserting one marked label whose required bits are already present, then appending the listed high order and summing \(g\). It is not a numerical test over exterior cutoffs.

The label \(T\) has at most five high holes: its four incomparable partners already in \(Q\) are \(b,c,R,S\). Before the first true exterior successor, every exterior point is incomparable with \(T\). The same bound of five applies to the relevant \(S\)- and \(v\)-hole counts used in this case (each has at least four incomparable points in \(Q\)). A high hole shared by distinct labels permits both true internal orders unless restricted by the strict masks.

Let \(L\) be the number of true high holes for \(T\). If \(S\) is low, the contribution is at least \(447-5\cdot15=372\). If \(S\) is high in hole \(i\le5\) and \(L<i\), no \(T\)-late loss occurs. Otherwise let \(r\le i\) be the number of high \(v\) holes that can lie before \(S\). The \(v\)-high part is bounded below by
\[
3\sum_{k=1}^{i}\min(k,r)-24r(6-i).
\]
This is nonincreasing in \(r\), so \(r=i\) is worst. The layer with \(S\) in hole \(i\) is at least
\[
187+70i-50(6-i)+\tfrac32i(i+1)-24i(6-i).
\]
Only the first two holes are negative, with bounds \(-110,-56\). They are paid once from the \(S\)-low layer of this same exterior word. Its \(R\)-low total is at least \(206\) in \(g\)-units.

## R high

Fix \(R\)'s actual original high hole \(d\le5\). Insert it into the fixed exterior word, calling this the base word. There are now at most six relevant holes for \(S,T\) and the relevant \(v\) positions. \(S\) in base hole \(i\) is before \(R\) precisely when \(i\le d\) (the insertion convention distinguishes the slots immediately before and after the inserted \(R\)). Sum separately in each fixed \(d\).

* **\(u\) low.** \(S\) low contributes \(150+24L\), with \(L\le6\) the actual high-hole count of \(T\). If \(S\) is high in hole \(i\), only a feasible late \(T\) can cause a loss. For \(S\prec R\), the \(v\)-low contributions with \(T\) low, high-before-\(S\), high-after-\(S\) are \(90,60,0\); the late-\(T\), high-\(v\) loss is at most 12 per word. The layer is at least \(90+60i-12i(7-i)\ge78\). For \(R\prec S\) these low contributions are \(60,40,-20\) and the late-\(T\) loss with \(v\) high is at most 18. The lower bound \(60+40i-20(7-i)-18i(7-i)\) is negative only at \(i=2,3,4\), where it is \(-140,-116,-56\). If any of these losses is actually feasible, \(T\)'s true cutoff reaches \(S\)'s hole, the first \(S\) hole is present and contributes at least 78, and at least one loss layer gains \((20+18i)(6-L)\ge56(6-L)\) over its bound. The net is at least \(150+24L+78-312+56(6-L)\ge60\). If none is feasible no payment is needed.

* **\(u\) high.** \(T\) must be high. A negative word requires \(S\) high and \(u\prec v\prec S\prec T\). Fix the actual \(S\) hole \(i\) and the \(u\) hole \(j\le\min(i,d)\), releasing \(b=i+1-j\) choices for \(T\) after \(u\) but before \(S\). If there is a negative word, these choices and the \(j\) earlier high-\(v\) positions before \(u\) are allowed by the true deadlines. The fixed low-core contributions per early \(T\) hole are at least \(24+12j\); per late \(T\) hole the \(v\)-low and \(v\)-before-\(u\) contributions are at least \(6+3j\), and up to \(b\) other \(v\) positions can cost at most 9 each. Thus the layer is bounded below by
\[
\min(0,6+3j-9b)(7-i)+(24+12j)b
\ \ge\ -9(b-1)(7-b)+36b
\ = 9((b-2)^2+3)>0.
\]
The reduction uses \(1\le b\le i\le6\) and \(j\ge1\); the author's preliminary claim that the minimum always occurs at \(j=1\) is not used. If there is no negative word, retain nonnegativity directly.

The \(R\)-high strata are nonnegative and are disjoint from the positive \(R\)-low stratum; the latter is always present for an allowed full exterior word (all of \(Q\) can be placed before its first exterior point). Thus each fixed complete exterior word in this support branch has original bank at least \(3\cdot206=618\). This proof concerns support containing 19 only. Status on 15,39,75,141 and the exact historical finite admission is separate.


## Added: independently checked first exterior support containing 39

Here \(F\) waits for \(a,b,u,R\). When \(c\) is low, the low stratum and the marked high tails are exactly the R-low strata above and give at least 206. When \(c\) is high, freeze its actual high hole and use the resulting base word. If \(S\) is low its contribution is \(125+11L\), where \(L\le6\) is the true number of high holes for \(T\) in that base word. Let \(S\) be high in hole \(i\), and \(0\le r\le i\) the number of available high holes for \(v\) before \(S\). Also \(i\le6\). If \(L<i\) no negative late-\(T\) term occurs. Otherwise the exact marked low-core sum is
\[
57+27i-6(1+r)(L+1-i)+3\sum_{k=1}^i\min(k,r).
\]
The same-hole terms with early \(T\) require \(v,T,S\) in that order; with late \(T\) they require \(v,S,T\). Both are counted once. Replace \(L\) by 6; the resulting expression is concave in \(r\), and the endpoint values are \(15+33i\) and \(15+15\binom{i}{2}\). Both are at least 15. The marked coefficients and the physical-hole logic were independently recomputed. The total original score is at least \(618\) for each complete genuine exterior word in this support branch.

The source audit has matched ord625 exactly to both W4 and W5, one historical alias each. The V315 held255 proof's finite Bernstein step is load-bearing on supports 13,19,39. Thus 19 and 39 now have signed paper replacements; support 13 is the outstanding historical gate, and native admission additionally needs the precise entry and current per-key grade. No net change is recorded.


## Added: independently checked first exterior support containing 13

Here \(F\) waits for \(a,u,v\); \(b\) need not be low. Fix \(H\subseteq\{b,c,R,S\}\) to be the actual high labels, and freeze their named interleaving with the complete exterior word. Sum over the low-core orders and over the true positions of \(T\). Let \(\delta\) count the two original comparisons \(R\prec c,\ S\prec R\) whose endpoints are both high and whose direction is attained.

With each tuple \((N,A;n,C)\) denoting the number and \(g\)-sum of words for \(T\) low, then the number and \(g\)-sum for a single high hole later than \(S\), all omitting the high–high contributions, the fixed core moments are:
\[
\begin{array}{c|c|c}
H\cap\{c,R\}& b,S\text{ low}&b\text{ low},\ S\text{ high}\\\hline
\varnothing&(348,447;102,-15)&(91,187;40,-50)\\
\{R\}&(91,150;40,24)&(30,60;20,-20)\\
\{c\}&(64,125;22,11)&(21,57;11,-6)\\
\{c,R\}&(21,36;11,6)&(10,20;8,-8).
\end{array}
\]
When \(b\) is high all four labels in question are high, and the tuple is \((2,4;2,-2)\). These are moments on the given eight-point ideal only. They follow by deleting possible last labels of each low ideal, keeping a comparison's sign only while its endpoints are still present, or directly by conditioning the 348 core orders on the indicated high suffix. For example \(H=\{S\}\), \(T\) high and late, gives 40 low words and 14 successes in each of \(v\prec u,R\prec c\), hence \(C=4\cdot14+14-3\cdot40=-50\).

Low \(T\) is always legal. High \(T\) needs no further core predecessor and has no core successor (all its core predecessors \(a,u,v\) are low); its true high holes are stopped by the first exterior point that waits for it. There are at most \(5+|H|\) high holes because \(T\) is incomparable to \(b,c,R,S\) in \(Q\), so at most five exterior points can precede \(T\). Same exterior holes with several high labels are counted by their actual possible orders. The low contribution is \(A+N\delta\); a high hole contributes \(C+n\delta+3n[T\prec S]\).

If \(S\) is low, only \(H=\varnothing\) can lose mass; that group is unique and has at least \(447-5\cdot15=372\). If \(S\) is high and \(\delta\ge1\), then \(C+n\delta\ge0\): the only such high sets are \(\{R,S\}\), \(\{c,R,S\}\), or all four. If no late \(T\) hole is legal, there is also no loss. Otherwise assume \(\delta=0\) and a late hole is available. All early holes are then available. Any high \(R\) is before \(S\); if \(c,R\) are both high, \(c\prec R\); and any high \(b\) precedes all three. Thus the count \(i\) of early holes is at least
\[
1+[R\in H]+[\{c,R\}\subseteq H]+[b\in H].
\]
The total in this group is at least \(A+3ni+(5+|H|)C\); the four \(b\)-low lower bounds are \(7,40,48,28\), and the \(b\)-high bound is \(10\). All groups are disjoint. Thus each complete true exterior word has original score at least \(1116\) when the first support contains 13.

The bound is sharp on this containing-support domain: take an exterior five-point chain whose first point waits for all of \(Q\) except \(T\) (mask 127). Its completions are \(348+5\cdot102=858\), with total \(g=447-5\cdot15=372\). The construction is D9. This is the third signed mathematical branch of the historical 13/19/39 kernel. Whether the native entry has any other obligations, and whether it lies in the current grade ledger, remain distinct questions.


## Added: independently checked support 75, and the native four-support bridge

**Support 75 (mathematical subdomain, independent SIGN).** If \(F\) waits for \(a,b,v,S\), split by \(u\prec F\). On \(F\prec u\), \(v\prec u\) and \(S\prec R\), so \(g\ge2\) wordwise. On \(u\prec F\), impose the true edge \(u<F\) and close transitively. This does not change the eight-point ideal or the induced exterior partial order, cannot create new incomparabilities, and the new compatible words for the same fixed exterior order are exactly this part of the old words. Its first support contains 13, so its original score is at least 1116. The two parts are disjoint. An independent direct check with \(u\) low also gives the same bound: the only negative high suffix is \(T\) alone, with \(g\)-sum \(-15\) per exterior position, at most five such positions; the all-low \(g\)-sum 447 is used once. The containing-support bound 1116 is sharp (the five-point exterior chain with first support 127). If support equals 75, the one-exterior-point submodel has 879 words and exact original score 3096. All of those occur once with the remainder queued after \(Q\); the only possible extra negative positions are four further \(T\) positions, each scoring \(-45\). Hence the exact-support lower bound is 2916, attained by a five-point exterior chain with supports 75, then 127 for each remaining point.

**Native coverage bridge (independent SIGN).** The frozen native source is the public continuation archive's `continuation_085/verification/degree_nine/two_chain/PROOF.md`, lines 7, 9, 11, 13, SHA-256 `685e6196fce2bbd925026355ddd783447f6421b413bfb59c7fb6bf89a653945d`, with the conditional stop in `verify.py` lines 15–22, 33–40, 91–94 and arithmetic in `verify_counts.cpp` lines 38–45, 81. It takes \(K=P\setminus U(c)\), where \(U(c)\) is strict, and fixes the first five labels in the full lexicographically least predecessor-mask numbering of \(K\). \(Q\) comprises its first eight. The source entry has terminal flag 0, so one cannot assume \(Q=K\). Its two-chain setting ensures every actual exterior point is above \(a\) and above at least one of \(b,u,v\).

For a nonempty fixed actual exterior extension \(E\), its first point \(F\) has no predecessor outside \(Q\). Let \(m\) be this true support. If \(c\in D(F)\) then \(m\) contains 19, using \(a,b\) also. Otherwise \(F\in K\). If \(m<13\), its predecessor labels are all among the fixed first five; inserting \(F\) just before label 7 in the complete topological order of \(K\) leaves labels 0–6 unchanged and reduces the first differing mask from 13 to \(m\). This contradicts canonical minimality. If \(m\) contains \(R,S,T\) respectively, the ideal condition makes it contain 39,75,13 respectively. If it contains none of those and does not contain \(c\), then it uses only the first four labels: it is odd and at least 13, hence 13 or 15. Consequently the four physical gates are \(13,19,39,75\); choose the first contained gate in that order to avoid duplication. For an empty exterior word there are 348 extensions with original total \(1341\).

The archived V315 replay `replay/q8strict.cjs` SHA-256 `d3294fccbd69db4beb61884a06e0772ec26ba252d196f2e01bc0b72f01ee6924`, lines 8, 10, 17, lists these four minimum physical gates. Its intermediate negative-prefix intersection list is \(13,19,39,127\), so taking the minimal values there yields only \(13,19,39\). These are different lists. A genuine reached 75 endpoint is \(P=(0,0,1,1,2,7,11,13,75)\): \(K=P\), canonical with the first five fixed, width 4 and degrees \(2,4,5,4,7,5,4,5,4\). Its two \(u/F\) order counts are \(837,42\), with respective \(g\)-sums \(939,93\). This does not assert a universal positivity theorem over abstract unmatched outer cap parameters or any change to the current accepted grade.

**Result, superseding the branch-only statuses above.** Independent source audit matched the original bank and native conditions, including the terminal flag and canonical definition of K. The four gates and empty exterior word thus close the entire physical cid165/r8 (ord625) obligation in W4 and W5, with one confirmed original alias each. This is an analytic replacement of the native historical obligation, not of arbitrary abstract cap parameters; exact current ledger membership still requires separate evidence. No accepted numerator change is asserted.
