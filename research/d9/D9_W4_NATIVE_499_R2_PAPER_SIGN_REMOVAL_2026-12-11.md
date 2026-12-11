# Native W4 #499 r2: paper removal of the local sign check

**Result.** The original mode-0 reference 012345687 with entries [[6,1],[15,1]] has signed score \(3(N_{54}+N_{78})-2N\ge108\) on each fixed exterior order of its native entrance. This proof preserves the real new edge \(4<8\). It removes r2's use of the 5124-profile verifier, but not the independently shared r5/r9/r10 finite kernel.

For the source hash, native masks, legal exterior-tape construction, and real 3-return inverse, use the first two sections and the paper repair of [the earlier derivation](D9_W4_NATIVE_499_R2_DOUBLE_RELEASE_SHARED_RETURN.md); only its local sign claims need replacement here. We give a symbolic proof of every local fact used in that repair.

## Exact column and notation

Use lengths \(1\le a\le c\le7,\ 1\le b\le7,\ \max(a,b)\le d\le8,\ 1\le e\le6\) for roofs \(4,5,7,8,6\). In the iterated sum \(0\le i<a,\ i\le j<c,\ i+1\le t<D\), put
\[
 B=b+[i<b]+[j<b],\quad D=d+[i<d]+[j<d],\quad E=e+[i<e]+[j<e],
\]
\[
 U=\min(B,t+1),\quad J=\min(U,i+1),\quad V=E+[t<E].
\]
A column is exactly
\[
 (3[t\ge j+2]-2)(VU+\min(U,E))+3(VJ+\min(J,E)).
\tag{1}
\]
It counts the actual orders including the real \(4<8\) lower cutoff \(t\ge i+1\); this is not a score for the relaxed #498 source. Write \(Z(a,b,c,d,e)\) for the signed sum, not an extension mass.

## Increasing the deadline of 8

We claim
\[
 Z(d+1)-Z(d)\ge 5(e+3+[d<e])
\tag{2}
\]
when \(d+1\le8\) with the other coordinates fixed. At \(d=3,a=1\) the factor 5 can be replaced by 6. All old slots remain. A good new column has \(t=d+2,j\le d\); a bad new column has \(t=d+1,j\ge d\). For each row \(i\), if \(c\le d\) only the good columns occur. Otherwise set \(E_0=e+[i<e]+[d<e]\), \(V_0=E_0+[d+2<E_0]\), \(W=V_0+1\), \(B_0=b+[i<b]\), \(J_0=\min(B_0,i+1)\). We have \(E_0\ne d+2\): for \(e\le d\) it is at most \(d+1\), and for \(e>d\) it is at least \(d+3\). Thus the two new \(t\)'s have the same anchor \(V_0\); good columns dominate that anchor and bad columns are at most it. All new columns have \(U=B\). A bad column owes at most \((2B_0-3J_0)_+W\), by bounding \(2\min(B_0,E)-3\min(J_0,E)\). A good column is at least
\[
 (B+3J)W-(B-E_0)_+-3(J-E_0)_+.
\tag{3}
\]
The exact positive \(i=j=0\) reserve is at least \(6(e+3+[d<e])\) for \(d\ge3\), by \(B\ge3,E=e+2\) in that column.

Here is the row grouping; the counts are the actual ranges of \(i,j\), so distinct positive columns are used for distinct charges.

- \(d\ge5\): two goods at \(B_0,J_0\) pay a bad, since the surplus when it owes is at least \(12J_0+8-2B_0>0\). In row zero, after setting aside \(j=0\), there are \(d\) good columns and at most \(7-d\) bad. For \(d=5\) and \(i=1,2\) there are at least four goods; \(i\ge3\) has no debt. For \(d=6\) there are at least two goods wherever any bad exists; \(d=7\) has none.
- \(d=4\): one good pays a bad by (3), because \((6J_0-B_0)W-(B_0-E_0)_+-3(J_0-E_0)_+\ge0\). For \(J_0=1\) the only nontrivial \(i=0\) case has \(E_0\ge2,W\ge3,B_0\le5\). Row zero reserves \(j=0\), row one has enough goods, row two has debt coefficient at most 1 and one good covers all at most three bad, and row three has no debt.
- \(d=3\): row zero reserves \(j=0\). For \(b=1,2,3\), the other three goods contribute at least \(15W,19W-4,23W-8\), while the bad suffix owes at most \(4W,12W,20W\), respectively. Row one either has no debt or \(B_0=4,J_0=2\), in which case three goods each at least \(10W-6\) cover at most \(8W\). Row two has no debt.
- \(d=2\): row one has no debt. Row zero with \(b=1\) reserves \(j=0\) and two goods pay the at most \(5W\) debt. With \(b=2\), the \(j=0\) credit, combined \(j=1,2\) credit, and total debt cap are, respectively, \((27,36,35)\) for \(e=1\), \((35,51,60)\) for \(e=2\), and \((7,13,15)(e+4)\) for \(e\ge3\). These follow directly from (1) at \(t=3,4\); at \(e=1\) each bad has \(E=2\) and the exact two-unit reduction from its template debt. The net bounds \(28,26,5(e+4)\) imply (2). If \(c\le d\) the omitted suffix is absent and the first positive column alone suffices.
- \(d=1\) forces \(a=b=1\). At \(e=1\), \(j=0\) contributes 24, \(j=1\), if present, contributes 12 after its paired good/bad, and each subsequent column costs 3, at most five such columns. Thus at least 21, or 24 without \(j=1\). At \(e\ge2\) the corresponding coefficients are at least \(6,4,-1\) times \(e+4\). This implies (2).

## The base \(d=\max(a,b)\)

For \(a=1,d=b\), a fixed \(j,t\) has \(E=e+1+[j<e]\), \(U=t+1,J=1\) and \(t=1,\ldots,b+[j<b]\). In (1) the two quantities \(VU+\min(U,E),VJ+\min(J,E)\) are \(((E+2)(t+1),E+2)\) if \(t<E\), and \((E(t+2),E+1)\) otherwise. This gives the following short symbolic sums.

- \(b=1\): the \(j=0\) contribution is \(5(e+4)\); each \(j\ge1\) contributes \(-(e+3+[j<e])\). At \(c=6,7\) this gives \(6-e,3-2e\), and all shorter prefixes are positive.
- \(b=2\): at \(e=1\) the row is \(52,8\), then repeatedly \(-11\). For \(e\ge2\) the first two sum to \(15(e+4)\); each later term is \(-4(e+3+[j<e])\). The only possible nonpositive prefixes are \(c=6,7\), with \(20-5e,8-9e\) where nonpositive.
- \(b=3\): at \(e=1,2\) the first three sum to 110,160 and each later term is \(-22,-38\), respectively. Shorter prefixes are positive by the first two positive terms. For \(e\ge3\) the first three sum to \(30(e+4)\); later terms are \(-9(e+3+[j<e])\). Only \(c=7\) can be nonpositive, with \(39-15e\).
- \(b=4\): writing the \(j\)-dependent \(E=e+1+[j<e]\), the terms for \(j=0,1,2,3,\ge4\) are \(29(E+2)-10(6-E)_+\), \(20(E+2)-10(6-E)_++12[E=2]\), \(8(E+2)-10(6-E)_++15(4-E)_+\), \(-7(E+2)-10(6-E)_++18(5-E)_+\), and \(-16(E+2)+9(5-E)_+\). First three are positive, the rest negative. At \(c=7\) the sum is \(64-14(e-4)_+\ge36\); prefixes of length one to three are positive.
- \(b\ge4\) grows jointly in \(b,d\) with \(d=b\), preserving all old columns since \(U=t+1\). The new columns are a good \(t=b+2\) for \(j\le b\), and a bad \(t=b+1\) for \(j\ge b\). With anchor \(E_0=e+1+[b<e]\), \(W=E_0+[b+2<E_0]+1\), good is at least \((b+6)W-(b+3-E_0)_+\), bad owes at most \((2b+1)W\). For \(c\le b\) no bad exists; otherwise for \(b=4\) the five goods cover at most three bad (net \(\ge23W-25>0\)); \(b\ge5\) has six or more goods and at most two bad; two goods cover one.

Thus all nonpositive boxes are exactly \(a=1,b=d\):
 
| b | c | e | score |
|---:|---:|---:|---:|
|1|6|6|0|
|1|7|2–6|\(3-2e\)|
|2|6|4–6|\(20-5e\)|
|2|7|2–6|\(8-9e\)|
|3|7|3–6|\(39-15e\)|

The positive step (2) clears the entire debt of one step above \(b\) (use the factor 6 at \(b=3,a=1\)), so there are no other nonpositive boxes with \(a=1\).

For \(a\ge2\), first check \(a=2\). The case \(b=1\) comes from lifting \(d\) to 2 in the already positive \(a=1\) sum and adding a nonnegative new row. At \(b=2,3,4,d=b\), sum (1) over \(i=0,1\). For \(e=1\) the sequences of \(j\) contributions are respectively \((52,23,-10,\dots)\), \((82,59,14,-22,\dots)\), \((115,98,53,-1,-40,\dots)\), with minima over \(c\ge2\) of 25,67,145. For \(e\ge2\) these same sums at \(c=6,7\) are:
 
| b | c=6 | c=7 |
|---:|---|---|
|2|\(60+5e\)|\(48+e\)|
|3|\(178+44(e-2)-28(e-3)_+\)|\(134+22(e-2)-17(e-3)_+\)|
|4|\(370+101(e-2)-57(e-4)_+\)|\(290+64(e-2)-42(e-4)_+\)|

These expressions are obtained by summing the two \(t\)-ranges \(t<E,t\ge E\) in (1); for row one the same formulas as for row zero apply with \(J=2\) instead of 1. Explicitly the correction to the \(V=E+1,\min(U,E)=U,\min(J,E)=J\) template at \(t\ge E\) is \(E-2t-2\) for \(VU+\min(U,E)\) and \(-J\) for \(VJ+\min(J,E)\), with the respective signs from (1). The first two \(j\)'s sum to \(25(e+4)\) for \(b=2\), at least 282 for \(b=3\) and at least 426 for \(b=4\). Until the negative suffix (starting at \(j=2,3,3\), respectively) the later terms are positive. Thus \(c=2\) or \(c=7\) bounds all these prefixes. The sum is always positive and at least 50 for \(e\ge2\).

For completeness, new \(i\)-rows with \(i\ge1\) are positive on \(d=b\ge i+1\). Set \(m=i+1\). At \(b=m\) the first column with \(j=i,t=i+1\) and all later single negative-sign columns are nonnegative because \(3m\ge2(m+1)\) when \(m\ge2\); the additional \(j=i,t=i+2\) column has positive sign. Grow \(b,d\) jointly. As above all old columns stay (\(U=t+1\)); with \(E_0=e+[i<e]+[b<e]\), \(W=E_0+[b+2<E_0]+1\), each new good is at least \((b+3+3m)W-(b+3-E_0)_+-3(m-E_0)_+\), and each new bad owes at most \((2b+4-3m)_+W\). For \(c\le b\) only goods. Otherwise, \(b=2,i=1\) has two goods \(\ge22W-14\) jointly versus at most \(10W\); \(b=3,i=1\) has three \(\ge36W-24\) versus \(16W\), and \(b=3,i=2\) has two \(\ge30W-22\) versus \(4W\). At \(b=4\), \(m=2,3,4\) have respectively at least four, three, two goods and debt per bad at most \(6W,3W,0\), with at most three bad; the stated good bound suffices. At \(b\ge5\), two goods cover a bad. There are enough goods: \(b=5,i\le2\) has at least four, \(i=3\) has three with debt only \(2W\) so even a single good covers one, \(i=4\) has no debt; \(b=6\) has at least two versus at most one bad, \(b=7\) none. This establishes the positive added rows and the extension of the \(a=2,b=4\) floors to \(b\ge5\) (row zero grows by the previous same-\(b,d\) comparison). If \(a>b\), first lift \(d\) for the old \(a-1\) by (2), then insert the new \(i=a-1\) row; \(J=U\) for that row because \(B\le i+1\), so its terms are nonnegative. Hence the full base with \(a\ge2\) is positive, with uniform floor 50 when all lengths are at least two. Step (2) proves the same for all larger admissible \(d\).

## Actual return, with paper bounds only

The genuine return from the previous proof preserves the true exterior and fixed 012 scaffold. Any nonpositive box has \(a=1,b=d\), so moving actual 3 immediately after the latest 012 in its actual gap gives the unique donor \(a'=2,\ b'=d'\in\{2,3,4\},\ c'\in\{6,7\},\ 2\le e'\le6\). Earlier sources are only possible in gap zero (\(h_7\le5\)); there are at most two places after 0 and before the latest 012. Late sources occupy at most two admissible exterior gaps by \(h_3\le2\). No second exterior tape shares this donor. The table above implies:
- \(b'=2\): earlier debt is zero, and late debt only when \(c'=7\), at most \(2e'-3\) each. The donor leaves at least \(48+e'-2(2e'-3)\ge36\).
- \(b'=3\): earlier debt at most 5 each. Late debt at most 37 each if \(e'\le5\), and 51 each if \(e'=6\). The donor is at least 134 and 171, respectively, leaving at least 50 or 59.
- \(b'=4\): at most four debts of 51 each; the donor at least 290, leaves at least 86.

An uncharged after-latest scaffold with all lengths at least two leaves at least 50. The three disjoint genuine 012, 021, 102 placements in exterior gap zero admit such a real after-latest 3 and yield at least \(3\cdot36=108\) per fixed exterior. This is now a paper proof: the small row/column sums arise from (1), and no profile sign computation is assumed. Independent symbolic review confirms the increment, base, donor and original source match. Other r2 notes and the original certificate remain archival.
