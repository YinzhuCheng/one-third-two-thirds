# Width five #229 ref 3: paper replacement in the tight both-early slot rooms

Retain the [native core, actual exterior tape and score](./D9_W5_NATIVE_229_R3_SOURCE_AND_TWO_PAPER_ROOMS_2026-12-10.md), \(F+2[6<8]-1\), \(F=[5<4]\). This note replaces the shared ordinal guard only when actual \(g_1=g_4=0\) and \((m,j)=(h_8,g_7)\) is \((2,3),(2,4)\), or \((3,4)\), with \(m<h_6\). For the score lower bound set \(h_6=4\); added slots are after 8 and nonpositive. Since 7 is fixed after gap \(m\) and within gap 4, it supplies exactly one adverse ordered insertion boundary under this cap. All real pre-8 insertion slots are retained.

The stem on \(0,2,3,5\) has exactly three true orders, \(0235,0325,0253\). All following sums keep \(1<4\) at true early slots. Let \(U,V\) be the actual available 6 slots before and after 8 (with the stated adverse cap only): a named stem with 8 inserted contributes \(2U\) if \(F=1\) and \(U-V\) otherwise. At fixed stem, if 8 is at gap \(z\), any actual 2,3,5 must have occurred; hence \(V=6-z\) except that an early 4 following an early 8 adds another slot. No true cap on 2,3,5 is promoted: for debt we only use upper bounds on negative contributions, and mandatory all-early placements are genuine under every cap.

## Debt by three real stem families

**5 late in a stem ending in 5.** Write \(k=g_5>0\), \(\ell\) for the gap of the later of 2 and 3, and \(r\) for the number of the early pair \(1,4\) after that later mark. Here \(F=0\). With \(z\in[k,m]\), \(U=2+z-\ell+r\), so summing 8 yields
\[
 (m-k+1)(k+m-4-\ell+r).
\]
For \(\ell=0\), there are ten true placements of the ordered \(1,4\) on the three early stem names, with total \(r=5\). Keep the sign only after this whole early placement sum. For \(\ell>0\) there are \(6+3\ell\) placements after summing the earlier of 2 and 3: gap 0 gives six, each positive gap through \(\ell\) gives three, and \(r=0\). In these sums feasibility of an earlier positive gap is decided by its true cap; when the displayed coefficient is negative, charging every such optional placement only enlarges debt. The per-stem late-\(k\) upper debt bounds are \((46,33)\) for \(m=2\), and \((27,24,15)\) for \(m=3\). If 5 is early in a stem ending in 5, all four stem marks are early, treated below.

**5 late in the stem \(0253\).** With \(s=g_3\ge k=g_5>0\), \(U=1+z-s\), \(F=0\), and \(z\in[s,m]\). The sum is \((m-s+1)(m-5)\). There are at most \(6+3k\) real interleavings of the early pair, using the same split for \(g_2\in[0,k]\). Thus the per-\(k\) debit is at most \((81,36)\) for \(m=2\) and \((108,72,30)\) for \(m=3\).

**5 early, 3 late in the stem \(0253\).** Set \(s=g_3>0\). The three early stem marks \(025\) allow ten ordered placements of \(1,4\), four with \(F=1\). Here \(U=1+z-s\) and \(V=6-z\), shared by all ten placements. Summing first \(14U-6V\) and then \(z=s,\ldots,m\) gives \((m-s+1)(10m-4s-22)\). Thus the extra debit is at most 22 when \(m=2\) and 4 when \(m=3\). Positive sums are not used. The combined negative allowance of the three families is at most \(2(46+33)+81+36+22=297\) or \(2(27+24+15)+108+72+30+4=346\), respectively.

## Mandatory supplier on the same tape

With \(0,2,3,5\) all early, let \(d\) be the position of the later of 2 and 3 in the four-mark stem and \(b\) the position of 5. Insert ordered \(1,4\) in slots \(i\le k\) among \(0,\ldots,4\), each slot after the corresponding number of stem marks. When 8 is placed after both 1 and 4, put \(U_0=5-d+[i\ge d]+[k\ge d]\), so \(U=U_0+z\) and \(F=[k\ge b]\). Summing over \(z=0,\ldots,m\) gives
\[
 (m+1)\bigl(2U_0+m\bigr)\quad(k\ge b),\qquad
 (m+1)\bigl(U_0+m-6\bigr)\quad(k<b).
\]
There is one more early-8 slot before 4 precisely when \(k=4\); since \(F=1\) there, it contributes \(2(U_0-1)\) with no debit. These triangular sums with \((d,b)=(3,4),(4,3),(3,4)\) give \((111,102,111)\) for \(m=2\), and \((200,192,200)\) for \(m=3\). Thus the compulsory same-tape supplier pays the three disjoint accounts with margin at least \(324-297=27\) or \(592-346=246\).

This is a symbolic case grouping by three actual stem orders, with no load-bearing atom sign table for these specific slots. It does not require each atom to be nonnegative. The [general finite guard](./D9_W5_NATIVE_229_R3_LATE_H8_ORDINAL_ATOM_GUARD_2026-12-10.md) remains for other \((g_1,g_4)\) and \(j\); no whole-reference or whole-width proof-grade upgrade is claimed.
