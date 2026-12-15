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
