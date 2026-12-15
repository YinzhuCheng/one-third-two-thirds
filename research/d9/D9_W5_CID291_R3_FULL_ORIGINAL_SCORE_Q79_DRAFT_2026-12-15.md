# W5 cid291/r3: the original score by head aggregation and a true q79 shift

**Status:** full mathematical proof in the stated native domain, pending independent review and source-grade acceptance. No native catalogue promotion. Frozen identification: phase 0/mode 0, width five, cid291/r3, ord1007, `records[290].rows[2]`, literal `012354678`. This proof extends the [one exceptional exterior with a genuine 103 roof](D9_W5_CID291_R3_SUPPORT103_ONE_S_FREE_EXTERIOR_DRAFT_2026-12-15.md) and does not use a historical finite score table.

## True model and statement

Let \(P\) be D9. Here \(D,U\) are complete strict predecessor and successor sets, \(<\) is the partial order, and \(\prec\) is order in a uniformly random full extension. In the lexicographically least whole predecessor-mask labeling of the lower ideal \(K_c=P\setminus U(c)\) with its prescribed first five labels fixed, the first nine labels and their complete zero-based masks are
\[
 (a,b,u,v,c,r,s,p,q),\qquad (0,0,1,1,2,7,7,47,79).
\]
Write
\[
 M=K_c\cap(U(r)\setminus U(s)),\qquad E=U(c)\setminus U(s),\qquad
 m=|M|,\quad k=|E|.
\]
Then the original score
\[
  R=3([c\prec r]+[s\prec c])-2
    =1+3[s\prec c\prec r]-3[r\prec c\prec s]
\]
has strictly positive sum over all full original extensions. The theorem does not need \(\Pr(b\prec a)<1/3\), a restriction on the relative order of members of \(E\), or exact width. The proof handles arbitrary compatible \(c\)-supported exterior and does not require an actual mask-103 roof.

There are already seven actual incomparable partners of \(c\) in the stated ideal, namely \(a,u,v,r,s,p,q\). Each extra \(K_c\) point is incomparable to \(c\), so there are at most two of them, and \(m\le3\). If one extra point waits both roots (in particular a mask-103 roof), \(m\le2\). Every extra point in \(K_c\) must wait for a root: the first canonical exception could only have its strict predecessors among \(a,b,u,v\), so its mask would be at most 15 and it would precede \(p\) in a smaller true labeling. Every roof waiting only for \(r\) must wait for \(v\): the first exception in the canonical order could not have \(p,q,c\) or any of the earlier roofs as predecessors, and would have mask 39, preempting \(p\)'s mask 47. The same argument for the \(s\)-only side uses mask 71 preempting 79. In particular every point of \(M\) genuinely waits for \(v\).

## Counting on a full \((r,s,c)\)-erased word

Freeze a real complete word after erasing \(r,s,c\). Let \(L\) be the last rank of \(a,b,u\), and \(P_r,P_s\) the first actual successor ranks of \(r,s\). These successors exist (at least \(p,q\)), and neither is \(c\). Insert \(c\) only in its legal interval between \(b\) and its first true successor. For that held \(c\)-word, the root slots have common left endpoint and lengths \(A,B\) up to their true cutoffs. There are \(AB+\min(A,B)\) completions, counting both orders in a common slot. On common slots the two directed terms cancel by swapping \(r,s\). For \(P_r\ge P_s\), any exclusive slot gives a nonnegative residual for the score and that entire \(c\)-word group is strictly positive.

Suppose \(P_r<P_s\). Write \(A_0=P_r-L\ge1,\ n=P_s-P_r,\ B_0=A_0+n\) in the skeleton **before** inserting \(c\). The real interval \([P_r,P_s)\) can contain only points of \(M\cup E\) and possibly \(v\). The physical bound \(m+k\le6\) is proved below. Any other roof depends on \(r\) or \(s\); if it is not in \(M\) it follows \(s\). All other exterior points likewise follow \(s\). The common support \(a,b,u\) is before \(P_r\).

If \(c\) is put before \(L\), both roots are after \(c\) and the score is 1 per word; if \(c\) is after the \(P_s\)-letter the same is true because both roots precede it. Otherwise the two real families of \(c\) slots have the following exact scores:

| \(c\) slot | Indexing | Score |
|---|---|---|
| After \(L\) and before \(P_r\) | \(i=1,\ldots,A_0\), starting immediately after \(L\) | \((A_0+1)(A_0+n+2)-3ni\) |
| After \(P_r\) and before \(P_s\) | \(j=1,\ldots,n\), starting immediately after \(P_r\) | \(A_0(A_0-2n-1+3j)\) |

Indeed for \(A<B\) the common-slot cancellation gives \(A(B+1)-3\rho\eta\), where \(\rho\) counts \(r\)-slots before \(c\) and \(\eta\) counts \(s\)-exclusive slots after \(c\). For the early row \((A,B,\rho,\eta)=(A_0+1,B_0+1,i,n)\), for the late row it is \((A_0,B_0+1,A_0,n-j+1)\). When all early slots really exist their total is \(A_0(A_0+1)(A_0+2-n/2)\). No sum assigns score to a \(c\)-slot after its actual successor cutoff.

## Close the true cutoffs before grouping heads

If an exceptional exterior occurs strictly before \(P_r\), then \(c\) must come before that exterior and before \(P_r\). The interval length satisfies \(n\le6\), since at least one of the \(m+k\) labels is already excluded from it and at most \(v\) can be added. If \(c\) is before \(L\), its group is positive. Otherwise \(c\) and that earlier exceptional exterior both occur before \(P_r\), with \(c\) before the exterior, so \(\rho\le A-2\) and \(\eta=n\) in the held \(c\)-word. Its score is therefore at least
\[
 A^2+(1-2n)A+6n>0.
\]
For \(A\le2\) this is immediate; for \(A\ge3\) its minimum in \(n\le6\) is bounded by \(A^2-11A+36>0\). This also covers early-slot truncation by any such exterior.

Suppose no exceptional exterior occurs strictly before \(P_r\), but the \(P_r\)-letter itself is in \(E\). Now \(c\) still has no late slot, and **all** early slots after \(L\) are legal because any other \(c\)-successor before \(P_r\) would have to be another exceptional exterior. If \(v\) has not appeared before \(P_r\), the only preceding letters are \(a,b,u\), since all other labels would be a true \(r\)- or \(s\)-successor or an earlier exception. Thus \(A_0=1\) and \(n\le7\). The sole early slot scores \(6-n\), which can be negative when \(n=7\). To cover it, freeze the entire suffix starting at \(P_r\) and combine the three legal head orders \(aub,abu,bau\). Their numbers of true \(c\)-slots before \(L\) are \(0,1,2\), respectively. Each such slot contributes \(n+2\) original words of score one; the three after-\(L\) early slots contribute \(3(6-n)\) in all. The sum is \(3(n+2)+3(6-n)=24>0\), without touching any slot after \(P_r\). If \(v\) is already present, the four preceding letters are \(a,b,u,v\), so \(A_0=1\) or 2 and \(n\le6\). For \(A_0=1\) the early score is again \(6-n\ge0\); for \(A_0=2\) the two early slots together score \(6(4-n/2)>0\). It is unnecessary to require each early slot separately positive.

## Group the eight true four-head orders once

In the only remaining case \(P_r\) is a true \(r\)-only \(K_c\) roof, and no exceptional exterior precedes it. Precisely \(a,b,u,v\) precede it: \(v\) is a genuine prerequisite of this roof, every other roof would force an earlier \(r\)- or \(s\)-successor, and every other exterior would be an earlier \(s\)-successor. Thus \(n\le m+k\le6\). Freeze the **entire** suffix beginning at the \(P_r\)-letter, including the true \(c\) cutoff. Count all eight lawful orders of the four true head labels together. Permuting the head subject to \(a<u,v\) does not change a single external support requirement, because these are precisely the same four labels present before the frozen suffix.

For each head order let \(d=L-\operatorname{ord}(b)\). There are \(d\) legal slots for \(c\) **after \(b\) and before \(L\)**, because there is no earlier \(c\) successor. Each has score \(A_0(A_0+n+1)\), since every full restoration of such a slot scores one. The eight heads split as follows:

| \(A_0\) | True head orders | Sum of \(d\) |
|---:|---|---:|
| 1 | \(auvb,avub,avbu,abvu,bavu\) | 6 |
| 2 | \(aubv,abuv,bauv\) | 3 |

All the early slots after \(L\) are also real. Let \(\ell\) be the number of genuine late \(c\) slots before \(P_s\), with the true first \(c\) successor stopping the list when applicable. This number is the same for all eight heads since the suffix is held. It is at most \(m\le3\): if an exceptional exterior appears in the interval, only roofs before the first such point can yield a late slot; if not, the interval consists solely of roofs. Aggregating the \(c\)-slots before \(L\), the early family after \(L\), and the late family separately gives
\[
 \begin{aligned}
    &\underbrace{12n+30}_{c\ \mathrm{before}\ L}
    +\underbrace{102-14n}_{\mathrm{early\ after}\ L}
    +\underbrace{\ell(6-22n)+\tfrac{33}{2}\ell(\ell+1)}_{\mathrm{late}}\\
    &\hspace{14mm}=132-2n+\ell(6-22n)+\tfrac{33}{2}\ell(\ell+1).
 \end{aligned}
\]
For any fixed \(\ell\) this decreases with \(n\). At \(n=5\) its values for \(\ell=0,1,2,3\) are \(122,51,13,8\), all strictly positive. The case \(n=6\) is handled by the \(q\)-shift next. Any legal \(c\)-slots after \(P_s\) only add positive original words. The old two bad head orders are now paid by exactly one full head family, rather than by reusing either head's early slots on separate tours.

These head permutations are disjoint once their complete suffix is fixed. The following step further combines some such head families, without reusing any of their slots.

## The last cutoff: shift the fixed roof of mask 79

The physical budget needed above holds with 6, not necessarily with 5. Labels \(v,c,r\) are three genuine incomparable partners of \(s\), and every label in \(M\cup E\) is also genuinely incomparable with \(s\): a label below \(s\) in \(M\) would force \(r<s\), and one below \(s\) in \(E\) would force \(c<s\), both impossible. Neither kind lies above \(s\) by definition, the two sets are disjoint, and none is \(v,c,r\). Thus D9 gives
\[
                             m+k\le6 .
\]

For a first \(r\)-successor in \(K_c\), with no earlier exception, only \(n=6,\ell\ge2\) can still be negative. In fact the full eight-head formula at \(n=6\) yields \(120,27,-33,-60\) for \(\ell=0,1,2,3\) before including any positive \(c\) slots after \(P_s\). In this case keep the entire tail fixed **after also erasing the specific roof \(q\) of mask 79**. Group all possible \(q\) insertions into this same real word before charging any of its head scores.

In any bad \(q\)-position, its \(s\)-support makes \(q\) the first \(s\)-successor or later. The first six letters from the fixed first \(r\)-successor through the bad interval thus precede \(q\). The identity of this first \(r\)-successor does not change when deleting \(q\), since \(q\) is not an \(r\)-successor. The six letters have to be incomparable with \(q\): they cannot be successors because they precede it in a real word, and its complete predecessor set other than erased \(s\) consists only of the four earlier heads \(a,b,u,v\). Also \(q\) is incomparable with the erased \(r,c\), a further two true incomparable labels. Therefore there is at most **one** remaining incomparable label with which \(q\) can interleave. With all four of its retained predecessors already present, every actual bad \(q\)-slot must be after the sixth letter and either immediately there or after at most one additional incomparable label, before the first true \(q\)-successor. So there are at most **two** bad \(q\)-slots in this carrier. This counts the union of possible bad slots, not two formal position labels for each original word.

Use just one recipient \(q\)-slot: put \(q\) immediately after the four heads, before the fixed first \(r\)-successor. This is legal in the genuine erased word: its retained predecessors are all present and moving it earlier crosses no genuine predecessor. It changes the first \(s\)-successor to \(q\), before the first \(r\)-successor, so every held \(c\)-word group now has score at least its restoration count by the same common-slot cancellation. Within this recipient retain only the \(A_0\) \(c\)-slots after \(L\) and before \(q\), and the single slot between \(q\) and the now immediately following first \(r\)-successor; here \(A_0=5-L\) is 1 or 2 for the four-head prefix. All these \(c\)-slots are real: \(b\) is already present, no \(c\)-successor was before the first \(r\)-successor in the bad carrier, and \(q\) is incomparable to \(c\). The corresponding root hole counts, written as \((\#s,\#r)\), are respectively \((A_0+1,A_0+2)\) and \((A_0,A_0+2)\). Thus for \(A_0=1\) the selected earlier and later groups give 8 and 4 restorations per head; for \(A_0=2\) they give \(2\cdot15=30\) and 10. The reserve across the eight heads is at least
\[
                       5(8+4)+3(30+10)=180.
\]
These are *aggregate* lower bounds on the scores of distinct held groups, not claims about each constituent score. They cover at most two costs of 60, with strict remainder at least 60. All other valid \(q\)-slots in the same carrier are independently nonnegative by the preceding cut analysis: if \(q\) is before the first \(r\)-successor the cutoff orientation is reversed; otherwise the full-head formula is nonnegative for \(n\le5\) and for \(n=6,\ell\le1\). The same suffix fixes membership in \(E\), the identity of the first \(r\)-roof, and all actual head supports. Hence a carrier that contains any bad \(q\)-slot may be counted once with **all** of its legal \(q\)-slots and eight-head orders, including the recipient, and none of its words is also used by a different carrier or a separate nonnegative group.

If a carrier with a bad \(q\)-slot exists, its net is strictly positive and every other group is nonnegative. If not, the previous cutoff and head calculations already give nonnegative totals and the real prefix \(b,c\) supplies positive mass (whenever it is included in a head aggregate already, that aggregate is strictly positive). Thus the original sum is strictly positive without any extra restriction on the \(c\)-supported exterior.

## Physical checks, without a new counting kernel

In the base masks \((0,0,1,1,2,7,7,47,79)\), append \((103,175,1215,3263,7359,15551)\). This is D9, with degree vector \((2,3,3,6,9,4,9,4,9,9,4,3,3,3,3)\). It has a true mask-103 label, two \(r\)-only roofs, and four \(s\)-free \(c\)-successors in a true chain. Its \(K_c\) is canonical: switching the roots and then the two first roofs preserves the mask tuple through 103 but makes the final \(K_c\) mask 335 instead of 175. Its width four can be raised to exactly five by a terminal ordinal-sum antichain. Independent small original-word counting gives \(Z=21023,\ N(c\prec r)=7910,\ N(s\prec c)=9718\), hence score \(10838\).

Delete \(q,r,s,c\), fix the suffix \((7,10,11,12,13,14,9)\) in zero-based labels, and include all eight true head orders. The actual restoration counts and scores for successive \(q\)-slots are
\[
 (300,375),(300,225),(384,201),(396,105),(458,59),(520,13),
 (582,-33),(582,-33).
\]
Thus two distinct bad \(q\)-slots can occur in one carrier, and both debts must be counted. The recipient is the first \(q\)-slot. This calibration is not used to certify the proof.

This mathematical argument treats the designated original score throughout the stated canonical native domain. Independent review and original-source matching are separate; no repository index, live grade, or coverage fraction is changed by this manuscript.
