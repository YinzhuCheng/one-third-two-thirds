# W5 cid291/r3: shared payment with up to four relevant roof and exterior labels

**Status:** mathematical subfamily proof; no native catalogue promotion. Frozen identification: phase 0/mode 0, width five, cid291/r3, ord1007, `records[290].rows[2]`, literal `012354678`. This proof extends the [one exceptional exterior with a genuine 103 roof](D9_W5_CID291_R3_SUPPORT103_ONE_S_FREE_EXTERIOR_DRAFT_2026-12-15.md) and does not use a historical finite score table.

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
Assume \(m+k\le5\). Then the original score
\[
  R=3([c\prec r]+[s\prec c])-2
    =1+3[s\prec c\prec r]-3[r\prec c\prec s]
\]
has strictly positive sum over all full original extensions. The theorem does not need \(\Pr(b\prec a)<1/3\), a restriction on the relative order of members of \(E\), or exact width. In particular, it covers every single \(s\)-free \(c\)-successor, with or without 103, every pair even without 103, and three such successors if there is a genuine mask-103 roof.

There are already seven actual incomparable partners of \(c\) in the stated ideal, namely \(a,u,v,r,s,p,q\). Each extra \(K_c\) point is incomparable to \(c\), so there are at most two of them, and \(m\le3\). If one extra point waits both roots (in particular a mask-103 roof), \(m\le2\). Every extra point in \(K_c\) must wait for a root: the first canonical exception could only have its strict predecessors among \(a,b,u,v\), so its mask would be at most 15 and it would precede \(p\) in a smaller true labeling. Every roof waiting only for \(r\) must wait for \(v\): the first exception in the canonical order could not have \(p,q,c\) or any of the earlier roofs as predecessors, and would have mask 39, preempting \(p\)'s mask 47. The same argument for the \(s\)-only side uses mask 71 preempting 79. In particular every point of \(M\) genuinely waits for \(v\).

## Counting on a full \((r,s,c)\)-erased word

Freeze a real complete word after erasing \(r,s,c\). Let \(L\) be the last rank of \(a,b,u\), and \(P_r,P_s\) the first actual successor ranks of \(r,s\). These successors exist (at least \(p,q\)), and neither is \(c\). Insert \(c\) only in its legal interval between \(b\) and its first true successor. For that held \(c\)-word, the root slots have common left endpoint and lengths \(A,B\) up to their true cutoffs. There are \(AB+\min(A,B)\) completions, counting both orders in a common slot. On common slots the two directed terms cancel by swapping \(r,s\). For \(P_r\ge P_s\), any exclusive slot gives a nonnegative residual for the score and that entire \(c\)-word group is strictly positive.

Suppose \(P_r<P_s\). Write \(A_0=P_r-L\ge1,\ n=P_s-P_r,\ B_0=A_0+n\) in the skeleton **before** inserting \(c\). The real interval \([P_r,P_s)\) can contain only points of \(M\cup E\) and possibly \(v\). Any other roof depends on \(r\) or \(s\); if it is not in \(M\) it follows \(s\). All other exterior points likewise follow \(s\). The common support \(a,b,u\) is before \(P_r\).

If \(c\) is put before \(L\), both roots are after \(c\) and the score is 1 per word; if \(c\) is after the \(P_s\)-letter the same is true because both roots precede it. Otherwise the two real families of \(c\) slots have the following exact scores:

| \(c\) slot | Indexing | Score |
|---|---|---|
| After \(L\) and before \(P_r\) | \(i=1,\ldots,A_0\), starting immediately after \(L\) | \((A_0+1)(A_0+n+2)-3ni\) |
| After \(P_r\) and before \(P_s\) | \(j=1,\ldots,n\), starting immediately after \(P_r\) | \(A_0(A_0-2n-1+3j)\) |

Indeed for \(A<B\) the common-slot cancellation gives \(A(B+1)-3\rho\eta\), where \(\rho\) counts \(r\)-slots before \(c\) and \(\eta\) counts \(s\)-exclusive slots after \(c\). For the early row \((A,B,\rho,\eta)=(A_0+1,B_0+1,i,n)\), for the late row it is \((A_0,B_0+1,A_0,n-j+1)\). When all early slots really exist their total is \(A_0(A_0+1)(A_0+2-n/2)\). No sum assigns score to a \(c\)-slot after its actual successor cutoff.

## Close the true cutoffs before grouping heads

If an exceptional exterior occurs strictly before \(P_r\), then \(c\) must come before that exterior and before \(P_r\). The interval length satisfies \(n\le5\), since at least one of the \(m+k\) labels is already excluded from it and at most \(v\) can be added. If \(c\) is before \(L\), its group is positive. Otherwise \(c\) and that earlier exceptional exterior both occur before \(P_r\), with \(c\) before the exterior, so \(\rho\le A-2\) and \(\eta=n\) in the held \(c\)-word. Its score is therefore at least
\[
 A^2+(1-2n)A+6n>0.
\]
For \(A\le2\) this is immediate; for \(A\ge3\) its minimum in \(n\le5\) is bounded by \(A^2-9A+30>0\). This also covers early-slot truncation by any such exterior.

Suppose no exceptional exterior occurs strictly before \(P_r\), but the \(P_r\)-letter itself is in \(E\). Now \(c\) still has no late slot, and **all** early slots after \(L\) are legal because any other \(c\)-successor before \(P_r\) would have to be another exceptional exterior. If \(v\) has not appeared before \(P_r\), the only preceding letters are \(a,b,u\), since all other labels would be a true \(r\)- or \(s\)-successor or an earlier exception. Thus \(A_0=1\), and \(n\le6\) (at most \(v\) and the five possible \(M\cup E\) labels). The sole early slot scores \(6-n\ge0\), including the case \(n=6\). If \(v\) is already present, the four preceding letters are \(a,b,u,v\), so \(A_0=1\) or 2 and \(n\le5\). For \(A_0=1\) the early score is again \(6-n>0\); for \(A_0=2\) the two early slots together score \(6(4-n/2)>0\). It is unnecessary to require each early slot separately positive.

## Group the eight true four-head orders once

In the only remaining case \(P_r\) is a true \(r\)-only \(K_c\) roof, and no exceptional exterior precedes it. Precisely \(a,b,u,v\) precede it: \(v\) is a genuine prerequisite of this roof, every other roof would force an earlier \(r\)- or \(s\)-successor, and every other exterior would be an earlier \(s\)-successor. Thus \(n\le m+k\le5\). Freeze the **entire** suffix beginning at the \(P_r\)-letter, including the true \(c\) cutoff. Count all eight lawful orders of the four true head labels together. Permuting the head subject to \(a<u,v\) does not change a single external support requirement, because these are precisely the same four labels present before the frozen suffix.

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
For any fixed \(\ell\) this decreases with \(n\). At \(n=5\) its values for \(\ell=0,1,2,3\) are \(122,51,13,8\), all strictly positive. Any legal \(c\)-slots after \(P_s\) only add positive original words. The old two bad head orders are now paid by exactly one full head family, rather than by reusing either head's early slots on separate tours.

These groups partition the original words: either the full \((r,s,c)\)-erased skeleton is retained, or precisely its four leading labels are allowed to permute with the full suffix fixed. The criterion for that permutation depends on the frozen suffix and the identity of its first roof, not on the head order. No retained word belongs to both group types. If any of the four-head groups occurs the total is strictly positive already. Otherwise the true prefix \(b,c\) supplies positive mass within a fixed skeleton: the \(c\) slot before \(L\) is added without subtracting it in any other family. This proves the strict total in all cases.

## Calibration at \(m+k=5\) and scope

Use the zero-based base masks \((0,0,1,1,2,7,7,47,79,175,175)\), with three \(r\)-only roofs (the last two wait for \(p\)). The actual full labeling of \(K_c\) is canonical: exchanging \(r,s\) and the first roofs preserves masks through 79 but changes the two 175 masks to 335, and exchanging the equal 175 roofs leaves the mask word unchanged. Append the following genuine \(c\) successors, neither waiting for \(s\); in each row the two new labels are comparable and the second waits for the first.

| Additional masks | Extensions | \(N(c\prec r)\) | \(N(s\prec c)\) | Original score sum |
|---:|---:|---:|---:|---:|
| \((55,2103)\), both wait for \(r\) | 41316 | 20436 | 13820 | 20136 |
| \((18,2066)\), both incomparable to \(r\) | 58570 | 37690 | 15288 | 41794 |

The counts are direct ideal-recurrence calibrations, not part of the proof. Both are D9, with incomparable degree vectors respectively \((2,3,3,7,9,4,8,5,7,6,6,6,6)\) and \((4,3,5,7,9,6,8,5,7,6,6,9,9)\), and have width four. A terminal five-point antichain raises the width to exactly five without changing the score sign or \(K_c\). The first model has a genuine case \(P_r=e_1\), \(n=6\): the erased word \(a,b,u,e_1,v,p,z_1,z_2,e_2,q\), with \(z_1,z_2\) the two 175 labels, extends after placing \(c\) after \(b\) and restoring \(r,s\) in their true slots.

The theorem now includes all single exceptional exteriors, the no-103 two-exception case, and the genuine-103 three-exception case (subject only to the displayed roof/exterior budget). It does not claim that this budget holds for all native completions or that the original finite kernel is retired.
