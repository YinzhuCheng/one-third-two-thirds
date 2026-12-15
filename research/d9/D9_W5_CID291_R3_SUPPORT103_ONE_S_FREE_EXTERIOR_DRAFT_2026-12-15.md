# W5 cid291/r3: a genuine 103 roof and one s-free c-successor

**Status: paper proof of a specified subfamily.** Frozen native identification: phase 0/mode 0, width five, cid291/r3, ord1007, `records[290].rows[2]`, literal `012354678`. This is not a whole-key promotion. The preceding [s-supported exterior result](D9_W5_CID291_R3_SUPPORT103_COMMON_S_EXTERIOR_DRAFT_2026-12-15.md) covered a different exterior condition.

## Statement and true supports

Let \(P\) be D9, with uniform linear extensions. Write \(<\) for true order and \(\prec\) for extension order. The full canonical labeling of the lower ideal \(K_c=P\setminus U(c)\) (strict successors), with the prescribed first five names fixed, begins
\[
 (a,b,u,v,c,r,s,p,q),\qquad (0,0,1,1,2,7,7,47,79).
\]
Here bits are zero-based and masks are complete strict predecessor sets. Assume there is a further label \(t\) with complete mask 103, hence \(D(t)=\{a,b,u,r,s\}\). Assume \(U(c)\setminus U(s)=\{e\}\). In particular \(e\parallel s\): \(e<s\) would force \(c<s\). The often-stated extra restriction \(U(e)\subseteq U(s)\) is automatic by transitivity and uniqueness of \(e\). Other predecessors of \(e\), including whether \(r<e\), are unrestricted as compatible with these assumptions.

Then the total original score
\[
 R(\sigma)=3[\,c\prec r\,]+3[\,s\prec c\,]-2
          =1-3\bigl([\,r\prec c\prec s\,]-[\,s\prec c\prec r\,]\bigr)
\]
is strictly positive. Thus the two designated comparisons cannot both have original probability below \(1/3\). The argument does not require exact width five or the auxiliary bound on \(\Pr(b\prec a)\).

The eight labels \(a,u,v,r,s,p,q,t\) are incomparable to \(c\); D9 leaves at most one further \(K_c\) point \(z\). If \(z\) follows neither root, its only possible predecessors are among \(a,b,u,v\), so its mask is at most 15 and it could have taken the position of \(p\). This contradicts full canonical labeling. If \(z\) follows exactly one root but not \(v\), it has completion mask 39 or 71, respectively, and can take the position of \(p\) or \(q\) before any later label. Here a predecessor \(p,q\) or \(t\) would force \(v\) or the other root, so cannot hide that smaller complete mask. These moves preserve the fixed head and leave the true earlier masks unchanged. Consequently there are at most two \(r\)-only roof points in \(K_c\), and both wait for \(v\). The fixed \(q\) waits for \(s\), and \(t\) waits for both roots.

## Exact scores on one complete real skeleton

Freeze a whole real word after deleting \(r,s,c\). Let \(L\) be the last rank of the common predecessors \(a,b,u\), and \(P_r,P_s\) the first true successor ranks of \(r,s\) in this word. All these are literal ranks in the frozen word. Reinsert \(c\) only in its genuine slots after \(b\) and before its first true successor. For any resulting held word, let \(A,B\) be the available numbers of slots for \(r,s\), with common left endpoint after \(L\) (shifted if necessary). There are \(AB+\min(A,B)\) legal restorations, counting both orders in any common slot. In the common part, exchanging \(r,s\) cancels the two terms \(r\prec c\prec s\) and \(s\prec c\prec r\).

If \(P_r\ge P_s\), this cancellation leaves a nonpositive residual for their difference: any extra \(r\)-only slot can only contribute through \(s\prec c\prec r\). Every held group is positive. Suppose then \(P_r<P_s\), and put \(A_0=P_r-L\ge1,\ n=P_s-P_r,\ B_0=A_0+n\). For each fixed restoration of \(c\), the exact held-group score is \(A(B+1)-3\rho\eta\), where \(\rho\) counts \(r\)-slots before \(c\) and \(\eta\) counts \(s\)-only slots after \(c\). This is the same common-slot cancellation, with the remaining positive difference \(\rho\eta\). Inserting \(c\) before \(L\) or after \(P_s\) gives score 1 on every restoration; those slots need no payment.

For the early \(c\)-slots **after \(L\) but before \(P_r\)**, index them by \(i=1,\ldots,A_0\), with \(i=1\) immediately after \(L\). Then \(A=A_0+1\), \(B=B_0+1\), \(\rho=i\) and \(\eta=n\). Hence a legal slot scores
\[
 (A_0+1)(A_0+n+2)-3ni .
\]
When every such slot is legal their sum is \(A_0(A_0+1)(A_0+2-n/2)\). For the slots **after \(P_r\) but before \(P_s\)**, index by \(j=1,\ldots,n\), with \(j=1\) directly after \(P_r\). Then \(A=A_0\), \(B=B_0+1\), \(\rho=A_0\), and \(\eta=n-j+1\). The score of such a legal slot is
\[
                          A_0(A_0-2n-1+3j).
\]
All sums keep the actual \(c\) cutoff. The estimates below need no illicit slot past \(e\).

## Nonnegative groups and the unique tight payment

If \(P_r\) is the position of \(e\), then \(c\) cannot use any late slot. This first \(r\)-successor can occur **before** \(v\). The interval from \(P_r\) inclusive to \(P_s\) exclusive contains at most \(e,v\) and the two \(r\)-only roofs, giving \(n\le4\). Thus each genuine early slot scores at least
\[
 (A_0+1)(A_0+n+2)-3nA_0
 \ \ge\ (A_0-2)(A_0-3)\ \ge 0 .
\]
The last step uses integer \(A_0\). This includes the possible difference-four case; it is not discarded.

If \(P_r\) is not the position of \(e\), the first \(r\)-successor before \(P_s\) is an \(r\)-only \(K_c\) roof, and \(v\) is already present. The interval contains at most the two \(r\)-only roofs and \(e\), so \(n\le3\). If \(e\) is **before** \(P_r\), or more generally any \(c\) successor cuts the range before \(P_r\), that cutter must be \(e\) (all other exterior labels follow \(s\)). Then \(n\le2\), no late slot is legal, and each surviving early slot scores at least \(A_0^2-A_0+4>0\). This case does not assume that all early slots survive.

In the other case all early slots after \(L\) before \(P_r\) are legal, because no true \(c\)-successor has appeared. For \(n=1\) all late terms are nonnegative. For \(n=2\) the only possible negative late slot has \(A_0=1,j=1\), of score \(-1\), against early reserve 4. For \(n=3\) the only possible negative slot is \(j=1\) with \(A_0=1,2,3\): the respective scores \(-3,-4,-3\) have early reserves \(3,15,42\). If the cutoff deletes this late slot, no payment is made. The equality case \(A_0=1,n=3\) pairs its sole early slot and its first late slot by moving \(c\) across the adjacent first \(r\)-roof. They contribute \(+3\) and \(-3\); the early slot is real and is used once. All other payments are within the fixed skeleton, and distinct skeletons are disjoint projections. Finally \(b,c\) can be the literal first two labels, since their set is a lower ideal. In that group \(c\) is before \(L\) and every restoration has score 1, independently of any of the early/late payments. Thus the total is strictly positive.

## Two physical calibrations

Starting with \((0,0,1,1,2,7,7,47,79,103,175)\), append the unique \(s\)-free exterior \(e\) with mask 18 or 55. Mask 18 is \(D(e)=\{b,c\}\), so \(e\parallel r\). Mask 55 is \(D(e)=\{a,b,u,c,r\}\), so \(r<e\), without imposing \(v<e\). Both retain the actual canonical \(K_c\), have maximum incomparability degree 9 and width four, and can be topped by an ordinal-sum five-antichain for exact width five. A direct original-law ideal recurrence gives:

| Mask | Extensions | \(N(c\prec r)\) | \(N(s\prec c)\) | Original score sum |
|---:|---:|---:|---:|---:|
| 18 | 20320 | 10765 | 8757 | 17926 |
| 55 | 17247 | 7692 | 8382 | 13728 |

Direct counting of the same full words additionally gives a real zero-score skeleton in both calibrations: \((0,2,3,1,7,10,11,8,9)\) has 24 full restorations and net zero. Its early slot pays its first late slot precisely. These counts are calibration only, not a numerical step of the proof. The proof leaves open the absence of a true 103 roof, or multiple \(s\)-free exterior points. It does not use the old four-flag Bernstein kernel or change the current native grade.
