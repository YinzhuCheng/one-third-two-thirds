# W5 native #229: all relative placements of 5 when 1 is late and 6 early

**Paper result.** Fix the real exterior tape and assume the actual labels \(0,2,3,6\) are before the first exterior point, with 1 after it. Then the entire signed score \(T=N_{32}+N_{43}+N_{54}-N\) of these held accounts is nonnegative, with strict surplus for every nonempty family containing actual debt. The result only uses this real positional condition; it does not assume it is inherited by other native routes. Both genuine twin deadlines are retained.

Fix the retained word after deleting \(4,5,7,8\); in particular keep 1 and 6 in their actual positions. If 5 is in an earlier exterior gap than 1, then every true 4 is later than 5 and 3 and the score is \([3<2]\ge0\). These words are not charged or reused. For all other 5 placements, pair the retained word with its exchange of 2 and 3. This is legal: both are before the whole exterior, after 0, and before 6; the movable 5 stays later than both. Their joint releases to the returned labels are unchanged. Each account is indexed by the two-element exchange orbit, the true tape, and the held word including 1. The earlier theorem for late 6 supplies no donors to this account.

Let \(i\ge1\) be the number of exterior points before 1, and let \(t=h_4\le2\) be 4's genuine exterior cutoff (or the full exterior length if no successor). If \(t<i\), the late-1 account has no legal completion. Put 5 into the same true exterior gap as 1; the named orders \(5<1\) and \(1<5\) are both legal whenever some late-5 source is legal. If the corresponding two twin intervals have lengths \(a,b\) and the same first hole, write
\[
m=\min(a,b),\qquad C_0=ab+m,\qquad E_0=a+b+2.
\]
Here \(C_0\) is the return multiplicity before the shared release; \(C_0+E_0\) applies to an eligible 4-hole within both intervals, including the very first one. Since two twins are left out of the held spine, their D9 caps \(h_7,h_8\le6\) give \(a,b\le7-i\le6\).

The only possibly negative relative placements have \(1<5\), and the paired score is weight of 4-holes after 5 minus weight of those before it. If 5 is delayed by \(r\ge1\) real exterior gaps from 1, the total source weight per before-release 4-hole is \(C_r=(a-r)(b-r)+(m-r)\), or zero if the delayed return is impossible. In any true source \(r\le h_5-i\le4\). One has the strict common bound
\[
\sum_{r=1}^4 C_r<C_0+2E_0.
\]
Indeed, on \(a\le b\) the positive part of the ratio for each \(r\) is \((a-r)(b-r+1)/[(a+2)b+3a+4]\) on \(r<a\), zero otherwise. Its ratio is nondecreasing in both \(a,b\), by expansion of the derivative or a direct fractional comparison; apply symmetry across the diagonal. The largest sum of ratios is \(68/70\) at \(a=b=6\). No separate configuration signs are required.

If \(t=i\), the same-gap order \(5<1\) pays \(C_0+E_0\) at the first true 4-hole after 1; \(1<5\) pays its net \(E_0\) across the two adjacent holes. Each positive-distance delay costs at most \(C_r\), so their entire joint account passes. If \(t=i+1\), necessarily \(i=1,t=2\). If there is any genuine farther 5 placement, its twin releases show that neither twin can be blocked by \(e_{i+1}\); both 4-tail holes after same-gap 1 and 5 then receive the full return weight. The two same-gap orders jointly pay \(3C_0+4E_0\), while all real further positions cost at most \(2\sum C_r\). The difference is strictly positive. If no farther placement is real, the first after-release hole alone pays the one before-release debt, and any remaining terms are nonnegative.

**Why moving late 1 by itself is not the mechanism.** With the retained true comparison \(2<3<5\), every extension has \(T\le0\) regardless of where 1 is moved. In a real width-5 D9 witness with appended masks \((77,639,1663,3711,639,639)\) the tape in numeric order gives a \(-42\) term; the true companion changing 2/3 and moving 4 to the other side of 5 has \(+56\). A different true width-5 D9 witness appending \((77,591,1663,3711,1663,1663)\) can keep 1 in the first late gap and 5 in the second, giving \(-18\) even after exchange. The same-gap retained 5 positions are needed as an actual budget. Keep 1 fixed, and restore 5 on that same ledger: mixing these with already spent early-1 banks would change the disjointness statement.

**Scope.** All actual relative placements of 5 are covered in the stated late-1, early-\(\{0,2,3,6\}\) pattern. This is not the whole #229 sign proof, and 6-early source routing is a separate hypothesis of this note.


**Sharp real budget.** Append the exterior masks \((77,607,1631,607,607,15999)\) in numeric order to the same core. The true deadlines are \((0,1,0,0,1,5,0,6,6)\), and the true width and degree are 5 and 9. In the account holding 1 in gap 1, \(t=i=1\) and \(a=b=6\). The two same-gap orders pay 56 and 14 respectively, while the four subsequent 5 gaps give actual debits 30,20,12,6. The joint surplus is exactly 2; using just the first same-gap order would fail by 12.
