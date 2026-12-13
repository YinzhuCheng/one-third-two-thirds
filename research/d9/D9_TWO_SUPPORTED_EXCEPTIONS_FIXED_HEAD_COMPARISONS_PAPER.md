# Two genuine supported exceptions: common fixed head comparisons

**Exact structural scope.** Use the saturated degree-nine seven-roof family \(a,b,u,v,H\) with true exterior \(X\) and its unique exterior incomparable \(Z\). Assume \(Z\) has exactly two further incomparable exterior elements \(Y_1,Y_2\), both genuinely above \(u\) and \(X\). All remaining exterior labels \(C\) are truly above \(X,Z\), and none precedes either \(Y_i\) (as either would imply \(Z<Y_i\)). Both \(Y_i\) have full predecessor sets consisting of all four heads, \(X\), and their actual roof predecessor ideals. The full \(Z\)-predecessor set consists of the four heads and an actual **nonempty** roof predecessor ideal: with empty roof ideal \(Z\) would be incomparable with all seven roofs and with \(X,Y_1,Y_2\), exceeding degree nine. Thus the true latest roof predecessor rank \(p\) is always defined. The claim is the nonnegativity (and in several branches strict positivity) of \(kP(u<b)+P(v<u)-(k+1)/3\) in the full real linear-extension law, with \(k=8\) when both \(Y_i\) are roof-free and \(k=11\) otherwise. The two heads are fixed inverse events of the original \(b\prec u\prec v\) reference. This is exactly the both-supported case; neither the proof nor the source count covers a genuinely unsupported \(Y_i\).

Proof uses the [single-supported exterior theorem](D9_ONE_SUPPORTED_EXCEPTION_FIXED_HEAD_COMPARISONS_PAPER.md) and its exact signed count for a held \(Y\) slot. A “signed margin” below is multiplied by 3, with counts on actual complete words, not normalized separately.

## Earlier Y has a genuine roof predecessor

Partition by their actual original order, naming the earlier label \(A\) and the other \(B\) within each orientation. Use the same weight 11 throughout this category. In the sector \(Z<B\), that additional comparison defines a genuine poset slice. The label \(B\) is now among the exteriors above \(X,Z\); the single-supported theorem applies to \(A\), whose actual roof ideal remains nonempty (or could be empty; \(Z\)'s true roof ideal is nonempty). In the sector \(B<Z\), keep both \(A,B\) at their actual literal positions relative to the same roofs and other true exterior labels. Because all heads and \(X\) precede \(A\), the valid positions of \(Z\) after \(B\) are a true fixed multiplier, with its actual roof lower bound retained. Only \(X\) is inserted before \(A\) in the head count. With \(n\) roofs before \(A\), the head factors are \(F_e=n-e+1,E_0=1\), so the signed margin at weight 11 is
\[
A_{11}(n)=-12+\tfrac{27}{2}n-\tfrac32 n^2\ge0
\quad(1\le n\le7).
\]
This applies to both orientations if both roof ideals are nonempty, and to the one orientation with nonempty earlier ideal in the mixed case.

## Both roof-free: fixed weight 8 pays on a single retained word

Partition by actual order \(A<B\), retaining all \(C\) and roof letters in their original relative order. Let \(K\) denote the first real \(C\) or terminal boundary, \(n\) the number of true roofs before it, \(p\le n\) the latest \(Z\)-ancestor roof rank, and \(L=n+1-p\). (All \(C\) genuinely follow \(Z\).) Split by the number of \(A,B\) that precede \(K\).

If both are early, \(X<A<B\) is a true chain and \(Z\) is independent of it, with its actual cutoff \(p\). For \(v\) after \(e\) roofs put \(m=n-e+1,a=(p-e)_+\); then the exact common mass is \(F_e=(m-a)\binom{m+3}{3}\) and the extra early-\(X\) mass is \(E_0=L\binom{n+3}{2}\). Head score is \(12F_0-18E_0-3\sum_{e=1}^n F_e\). Hockey-stick summation gives its exact value divided by \(L\):
\[
\binom{n+3}{2}\frac{-n^2+11n-12}{4}
 +\binom{L+3}{4}\left(\frac35+\frac{12}{5L}\right).
\]
For \(n=1,p=1\) this is zero; for \(n\ge2\) it is positive by the endpoint bounds of the concave quadratic. In particular it is at least \(162\) for \(n=6\) and \(180\) for \(n=7\).

If exactly \(A\) is early, hold each legal late \(B\) placement; its availability is independent of the early heads because \(K\) follows \(X,Z\) and \(A<K<B\). The \(A\)-before-\(K\) formula uses \(A_8(y)=-6+21y/2-3y^2/2\). The possible gap \(y=0\) owes \(6L\); when \(n=1,p=1\), \(y=1\) pays \(15\). Otherwise \(y=1,2\) pay at least \(12L\). Gaps 3,4 each pay at least \(12L\); gap 5 is nonnegative, since \(A_8(5)=9\) and the bracket is at least \(-3\); at gap 6 the bracket is at least \(-3\) when \(d\ge1\), and if \(d=0\) then \(r=1,L\le2\), so that gap is nonnegative as well. The only additional possible debt is at \(y=7\) (if \(n=7\)), where its formula is bounded below by \(-15L-6\). The same actual earlier gaps 1–4 give at least \(36L\ge6L+15L+6\). All the named gap choices are genuine because \(A\)'s roof ideal is empty and no \(C\) precedes it.

If both are late, first suppose \(Y_1\parallel_P Y_2\). Each is incomparable with all seven roofs, \(Z\), and the other \(Y\), so no other exterior can be incomparable. It cannot precede either \(Y\); therefore every \(C\) is after both, making this late sector empty. If the original \(Y_1,Y_2\) are comparable, each has at most one additional incomparable \(C\). Both late implies the first \(K\) is incomparable with both, and every later \(C'\) is above both. Thus the number of ordered late placements is at most \(\binom{7-n+2}{2}\), even if the actual cutoff before \(C'\) is earlier. Before \(K\) the X/Z two-role signed margin at weight 8 is at least \(L[6+15n/2-3n^2/2]\). Only \(n=6,7\) can owe, respectively at most \(3L,15L\) per late placement. The actual total debt is at most \(9L\) or \(15L\), paid by the two-early margin at the same true retained word. The latter is always available for roof-free \(Y_i\); no required true later predecessor was dropped. Different words' stock is not used.

## Mixed: roof-free A occurs before roof-supported B, fixed weight 11

The opposite order falls in the first case. Fix the same true \(H,C\) word and its first other exterior \(K\). If both \(Y\) are after it, the two-role head margin with \(p\ge1,k=11\) is positive per genuine late ordered placement. If only \(B\) is after it, the usual roof-free \(A\)-before-cut term with \(p\ge1,k=11\) is nonnegative, times the real number of admissible late \(B\) slots. Thus only the both-early sector remains. Let \(q\ge1\) be the physical rank of the last true roof predecessor of \(B\), so a \(B\)-gap \(y\) must satisfy \(q\le y\le n\). Fix actual \(B\)'s gap.

In the part \(B<Z\), the \(X<A\) chain must be before \(B\) and \(Z\) has a true count \(W(y)=n+1-\max(p,y)\) (including the named order after \(B\) in a shared gap). Direct binomial count of \(X,A\) and the one earlier \(X\) gives
\[
W(y)(y+1)\big((15-y)(y+2)/2-27\big).
\]
In the part \(Z<B\) available if \(p\le y\), the same three-role formula with terminal count \(y\) and \(r=y+1-p\) gives
\[
r\left((y+2)\big((y-3)(8-y)+12\big)/2
       +(r+1)(r+2)(r+3)/8\right).
\]
The order of \(Z,B\) when genuinely in the same physical gap is counted in its own term. From \(y\ge3\) both terms are positive, and the first factor at \(y=1,2\) is \(-12,-3\). The second term at \(y=2,3\) is respectively at least \(15r,33r\).

For \(n\ge3\), the only possibly deficient prefix \(y=1,2\) can be paid in the same genuine suffix: if \(p\ge4\), use \(y=4\) with the same \(W\) and positive coefficient 30; if \(p=3\), the \(y=3\) term adds at least 33 against at most \(3L\) jointly; if \(p=2\), the \(y=2,3\) terms give aggregate at least \(69-3L>0\); if \(p=1\), at least \(108-3L>0\). When \(q\ge2\), omitted \(y=1\) is nonpositive or both potentially negative terms are absent. For \(n=2\), \(p=1\) gives \(12\) over both slots, and \(p=2\) gives zero; dropping \(y=1\) only helps. For \(n=1\) the only possible \(p=q=1\) gives \(-12\) exactly. This proves all books nonnegative except that true small prefix, whose other time sectors are still nonnegative.

Finally pay that small-prefix debt by a genuine bounded-multiplicity map on retained words. In that case the only roof predecessor of either \(Z\) or \(B\) is \(\rho\); \(A\) has none. Keep the internal \(H\) and \(C\) orders and move all six remaining roofs before every \(C\). This is legal because no exterior point precedes a roof inside the true lower ideal. The resulting word has \(n=7,p=q=1\). Its \(y=7\) both-early term alone is \(72+1134=1206\), while earlier \(y=1,2\) are already paid by \(y=3\) as above. Every later roof in a debtor interleaving is actually incomparable with \(v,X,Z,A,B\) (five), so by D9 it can have at most four \(C\) points before it. Every debt interleaving with the same donor is therefore uniquely coded by a weakly increasing six-tuple of counts in \(\{1,2,3,4\}\), at most \(\binom{9}{6}=84\). The donor pays at most \(84\cdot12=1008\), with surplus 198. Donors are not debtor words and each debt word has one such donor. This uses original masses and same literal \(Y\) orientation. No key-level source claim is inferred.
