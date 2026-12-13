# Width five, native #229 r3: a paper replacement for the late-8 ordinal guard

**Candidate for independent review, not yet credited.** This is an elementary signed counting argument. Its intended scope is exactly the remaining late-8 room of the original mode-0 reference, not all of width five. No optimization or check of the atom sign table is needed.

## 1. Statement and source correspondence

Use the conventions in D9_W5_NATIVE_229_R3_SOURCE_AND_TWO_PAPER_ROOMS_2026-12-10.md. In the v22 member continuation_085/verification/degree_nine/two_chain/length_two_certificates.json (SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83), this is record 229 (zero-based, bytes [43537,43712)), third reference [43672,43710), tape 012345867, mode 0. These identifiers are from the existing source note; this proof is not a new archive audit.

On the nine named marks \(0,\ldots,8\) the strict predecessor masks are
\[
 (0,0,1,1,2,5,13,47,47).
\]
Thus the order on the first six marks interleaves \(1<4\) with one of \(0235,0325,0253\); 6 requires \(0,2,3\); 7 and 8 each require \(0,1,2,3,5\). All three of 6,7,8 are maximal in the marked ideal. Fix a genuine exterior word. Mark \(a\) occupies gap \(g_a\), the number of exterior letters before it. Because the marks form an ideal, the only exterior restrictions are upper caps \(g_a\le h_a\) from actual successors. Assume the source entrance \(h_0=0\). Every order within a gap counts literally. In D9, \(h_6\le4\) and \(h_8\le6\) by the five and three internal incomparable marks, respectively.

**Proposition.** In the room \(m=h_8\in\{2,3\}\), \(m<h_6\le4\), the sum over the genuine completions of this exterior word of
\[
 T=F+2[6<8]-1,\qquad F=[5<4],
\]
is strictly positive. In particular this is one fixed comparison score, not a choice of score depending on the exterior order.

The finite account D9_W5_NATIVE_229_R3_LATE_H8_ORDINAL_ATOM_GUARD_2026-12-10.md fixes \(j=g_7\), \(i=g_1\), \(k=g_4\). If \(k>m\), then \(5<8\) forces \(F=1\), so all such words are nonnegative. Otherwise \(0\le i\le k\le m,\ i\le j\). Its remaining indices are \(g_2\le g_5\le m,\ 0\le g_3\le m\). The crude atom count, including impossible pairs, is
\[
 6(6\cdot18+10\cdot40)=3048,
\]
with six regimes of \(j=0,1,2,3,4,\ge5\). We keep the very same domains, caps, named words, and true score. We do **not** need the stronger old guard in which every negative atom could be selected independently of every optional positive atom. A cap admitting a late mark also admits it earlier. We use that implication in just one case. This proves the original obligation, not the numerical entries of the old guard. The rooms \(h_6\le h_8,\ h_8=0,\ h_8=1\) are separate and not used here.

## 2. A common signed insertion comparison

Fix any admitted \(j,i,k\) as above with \(k\le m\). For a lower bound only, extend the cap of 6 to gap 4. All added placements are after 8 and contribute \(F-1\le0\). If the exterior word ends before gap 4, the missing gaps are merely extra debit slots for 6 at the end; no other mark moves into a fictitious gap.

Delete 6,7,8. A stem is the literal interleaving of 0 through 5 with the fixed exterior word. Put \(d=\operatorname{later}(2,3)\), \(a=\operatorname{last}(1,3,5)\) in this stem. Thus \(d\) is no later than \(a\). We sum over all stems with the true caps on 1 and 4 and prescribed gaps \(i,k\), and with
\[
 g_b\le\min(h_b,m,j)\quad (b=2,3,5).
\]
These are exactly the additional cutoffs needed to let 7 and 8 follow their predecessors. The conditions on 1 are already accounted for. Every all-\(235\)-early placement remains admitted, including when \(j=0\). All caps in this proof are on gaps, not on relative positions within a gap.

Before inserting 7, the possible slots of 6 run from after \(d\) through the end of gap 4; those of 8 from after \(a\) through the end of gap \(m\). The latter interval is nested in the former. Write \(L,C,D\) for the numbers of left private, common and right private slots. Then
\[
 L=\operatorname{pos}(a)-\operatorname{pos}(d)+g_a-g_d,\quad
 C=1+m-g_a+[a<4],\quad D=4-m,
\]
where positions count marks only, the comparison \(a<4\) refers to the order in the stem (only 4 can follow \(a\) among its marks), and \(C\ge1\). For any such nested slot counts the number of ordered insertions is \(C(L+C+D+1)\); the signed difference between \(6<8\) and \(8<6\) is \(C(L-D)\). Indeed distinct common slots cancel in pairs, and coincident slots have both orders. The common part has mass \(C(C+1)\). This formula also holds after inserting 7 with the slot counts changed accordingly.

**Late benchmark.** A mark 7 in any gap \(m<j\le4\) has one slot and splits a right-private slot of 6. Define for every stem, even if no such 7 is available,
\[
 B=C\{F(L+C+D+2)+L-D-1\}.
\]
This is a polynomial comparison on that very stem, not a transfer from a second exterior order. For genuine \(m<j\le4\) it is the exact score sum at the enlarged cap; for \(j>4\) the actual sum is \(B+C(1-F)\), because 7 does not split a slot of 6.

**Early 7.** If \(j\le m\), there is always a slot at the end of gap \(j\) after the required predecessors. A second slot exists only if 4 lies in that gap after \(a\); in that case \(F=1\). Each such slot splits one common slot. Per slot the contribution is
\[
 A=(C+1)\{F(L+C+D+2)+L-D\}.
\]
An extra slot contributes nonnegatively. When \(m=3\), \(A-B=F(L+C+D+2)+L-D+C\ge0\). When \(m=2\), we have \(3A-4B\ge0\), since
\[
 3A-4B=(3-C)\{F(L+C+D+2)+L-D\}+4C.
\]
For \(F=0\) one has \(C\le3\), so this is at least \(4C-2(3-C)\ge0\). For \(F=1,C\le3\) it is immediate; \(C=4\) requires \(g_a=0,\ a<4\), hence \(L\le2\) (at most five marks through \(a\) and at least three through \(d\)). The expression is then \(16-(2L+6)\ge0\).

Consequently the true sum for fixed \(j,i,k\) is at least \(\sum B\), or \(\tfrac43\sum B\) if \(m=2,\ j\le m\), **on exactly the clipped stems above**. The multiplier is independent of the stem sign. No positive contribution from a stem excluded by the early-7 cap has been used. It remains to prove \(\sum B>0\) for arbitrary such caps. With \(\delta=5-m\),
\[
 B=\begin{cases}C(2L+C+1)&F=1,\\ C(L-\delta)&F=0.\end{cases}
\]

## 3. At least one of 1,4 is late: \(k\ge1\)

First suppose \(0<1\) in the stem (automatic for \(i>0\)). In any potentially negative term \(4<5\); let \(t=g_5\ge k\). We upper-bound the total debit without using any optional credit.

* For \(0253\), put \(s=g_3\ge t\). Then \(L=0,\ C=m+1-s\). Before inserting 2, there are at most \(t+3\) slots between 0 and 5: \(t+1\) from the exterior boundaries and two from 1 and 4. Thus the debit is at most
\[
 D_1=\delta\sum_{t=k}^m(t+3)\binom{m-t+2}{2}.
\]
* For \(0235\) or \(0325\), let \(\ell=g_d\) and let \(r\) count the marks 1,4 after \(d\). Now \(C=m+1-t,\ L=1+t-\ell+r\). The main debit occurs at \(\ell=t,r=0\); deleting the earlier of 2,3 leaves at most \(t+3\) ways to put it back before \(d\) and after 0. Only for \(m=2\) can there also be a unit debit from \(\ell=t-1,r=0\) (requires \(t>k\)) or \(\ell=t,r=1\) (requires \(t=k\)). These are mutually exclusive for fixed \(t,k\); each gives at most \(t+2\) insertions of the earlier mark. The entire debit from both stems is at most
\[
 D_2=2\sum_{t=k}^m(m+1-t)\{(\delta-1)(t+3)+[m=2](t+2)\}.
\]
If \(i=0\), we allow twice these bounds: the reverse placement \(1<0\) fixes 1 before the necessary initial 0 and cannot increase the insertion-slot count in either estimate (and \(r=1\) then still means only 4 after \(d\)). By summing at most three consecutive terms, \(D_1+D_2\) for \(k=1,\ldots,m\) is \((123,43)\) at \(m=2\), and \((146,74,24)\) at \(m=3\).

**Mandatory credit.** Put \(g_2=g_3=g_5=0\). Here \(F=1\). For \(i=0\), each of the three stems has five positions for 1, with 4 later. Thus \(C=m+2\) and the credit is at least \(15(m+2)(m+3)>2(D_1+D_2)\). For \(i>0\), there are exactly three placements, with \(C=m+2-i,\ L=i+1+[\text{5 last among }0,2,3,5]\), giving
\[
 S=(m+2-i)\{3(m+i+5)+4\}.
\]
For \(m=2,k=2\) this is at least 62; for \(m=3,k=2,3\) it is at least 102,74 respectively, all strictly enough.

**Only \(i=k=1\) remains.** Now \(S=84,124\) for \(m=2,3\). If the clipped cap on 5 is zero, no debit is possible. If the clipped cap on 2 is zero, replace \(t+3\) by 1 in \(D_1\), since 2 must occur immediately after 0 in the \(0253\) stem. Only one of the two stems in \(D_2\) can have debt: if the later of 2,3 is 2, then \(r=2\) and \(L\ge3\). Thus the total debit is at most \(12+36=48\) or \(20+28=48\).

Otherwise the clipped caps on 2 and 5 are both at least one. The two stems
\[
 03\mid2154,\qquad 03\mid2514
\]
use gaps 0 and 1 on either side of the first exterior letter. Both have \(F=1,\ L=2,\ C=m+1\), thus each contributes \((m+1)(m+6)\). These stems have \(g_2=g_5=1\), so neither belongs to the mandatory all-early credit. They are distinct literal orders, not two copies of the same insertion mass, and neither is in the \(F=0\) debit. They remain available for early 7 since \(j\ge i=1\); in each the actual 7 may follow all marks of its gap. Thus the credit is at least \(84+48>123\) or \(124+72>146\). This completes all \(k\ge1\) accounts.

## 4. Both 1 and 4 early: \(i=k=0\)

We include the small triangular sums from D9_W5_NATIVE_229_R3_LATE_H8_BOTH_EARLY_ROOT_PAPER_2026-12-10.md to make explicit why the same argument applies after clipping. The benchmark \(B\) can equivalently be computed by inserting 8 at gap \(z\) before inserting 6, with one adverse post-\(m\) boundary for 7. Write \(U,V\) for the slots of 6 before and after 8; the score sum per placement of 8 is \(2U\) if \(F=1\), and \(U-V\) otherwise. Unless an early 4 follows 8, \(V=6-z\). This is the same \(B\), with the order of counting reversed.

* In \(0235,0325\) with \(t=g_5>0\), \(F=0,\ U=2+z-\ell+r\) in the notation above. Summing \(z=t,\ldots,m\) gives \((m-t+1)(t+m-4-\ell+r)\). At \(\ell=0\), the ten interleavings of 1,4 with the first three stem marks have total \(r=5\); they are all admitted together or all absent. At \(\ell>0\) one has \(r=0\), and at most \(6+3\ell\) placements (six when the earlier of 2,3 is early, three per positive gap through \(\ell\)). Hence for each such stem the debit at \(t=1,\ldots,m\) is bounded by
\[
 (m-t+1)\left((10(4-t-m)-5)_+
 +\sum_{\ell=1}^t(6+3\ell)(4+\ell-t-m)_+\right),
\]
namely \((46,33)\) or \((27,24,15)\).
* In \(0253\) with \(s=g_3\ge t=g_5>0\), \(F=0,\ U=1+z-s\), giving debit at most \((5-m)(6+3t)\binom{m-t+2}{2}\), namely \((81,36)\) or \((108,72,30)\).
* In \(0253\) with 5 early and \(s=g_3>0\), the ten placements of 1,4 on \(025\) have four with \(F=1\). They are admitted together whenever the given \(s\) is admitted. Summing \(14U-6V\) with \(U=1+z-s\) over \(z=s,\ldots,m\) gives \((m-s+1)(10m-4s-22)\). The extra debit is at most 22 or 4.

These disjoint debits total at most 297 or 346. No positive term in a gap excluded by the real or clipped cap has been used.

For the mandatory all-early credit, in the four-letter stem let \(d_0,b_0\) be the one-based positions of the later of 2,3 and of 5. Insert 1,4 after \(p,q\) stem letters, \(0\le p\le q\le4\). Write \(U_0=5-d_0+[p\ge d_0]+[q\ge d_0]\). For 8 after both 1,4, summation over \(z=0,\ldots,m\) gives
\[
 (m+1)\begin{cases}
 2U_0+m,&q\ge b_0,\\
 U_0+m-6,&q<b_0 .
 \end{cases}
\]
If \(q=4\), add \(2(U_0-1)\) for 8 immediately before 4. The sum over \(p\le q\) uses \(\sum_{p=0}^q[p\ge d_0]=(q+1-d_0)_+\). The stem types \((d_0,b_0)=(3,4),(4,3)\) occur twice and once, respectively, giving \(2(111)+102=324\) or \(2(200)+192=592\). The benchmark therefore leaves at least \(324-297=27\) or \(592-346=246\), as required.

Every admitted \((j,i,k)\) with \(k\le m\) is strictly positive, and \(j=i=k=0\) is always admitted. The other words were nonnegative. Summation over the genuine exterior words preserves the same fixed score. This proves the proposition.

## 5. Interpretation, not a citation dependency

The useful idea was to preserve the common interval and its two complementary pieces under refinement. An analogy is the simultaneous treatment of two flags in OpenAI, *Monodromy and algebraic relations among periods*, §9.2, and the valuation discussion in *Adelic comparison for tensors and Hodge filtrations*, §D7, Proposition “Lattice of objects”, equation (D6), at openai/math revision 0a7d702ba75db81ba09de7600adeefcd637588c1. Those results are not hypotheses or proofs of the proposition. The actual bridge here is the exact finite signed identity \(C(L-D)\), the uniform comparison for a real extra mark, and the use of predecessor-closed cap admissions for the two additional positive stems. The existing project already used private/common slots for \(h_8=0\); the new point is the comparison with a single late benchmark on the clipped stem domain and the structural settlement of the remaining \(k\ge1\) cases.

## Independent verification and scope

Mathematical review confirmed the shared clipped domain, whole-layer multiplier, disjoint true donors, and both positive margins. Source replay identifies a single native mode-0 key, zero-based (229,2), literal `012345867`, byte range [43537,43712), normalized digest `13b832f725a9c8e91fe2d3416bc2b521269f7e7b84511b050373d113e8f6dd68`. The exact late domain consists of (h8,h6) = (2,3), (2,4), (3,4); the previously proved complement is unchanged. The marked core has width 4. This replacement is not a count of ambient width-five coverage, and the old 3,048 formal combinations were not source keys.
