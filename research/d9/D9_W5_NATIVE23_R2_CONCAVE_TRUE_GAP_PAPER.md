# Native zero-based #23/r2: a paper proof of the remaining positive-c gap

**Exact mathematical scope.** True Fathi D9 two-chain entrance, including the canonical naming of the full genuine \(K_c=P\setminus U_P(c)\) after fixed five heads, with strict \(U_P(c)\). Original zero-based case #23, one-based cid24, r2/ordinal111: actual lower-ideal masks \((0,0,1,1,2,5,13)\) for labels \(0,\ldots,6=(a,b,u,v,c,R,W)\), literal \(0123654\), phase0/mode0. The raw original bank is unchanged:
\[
\mathcal S=3\bigl(2N(u<b)+N(c<R)+N(R<W)\bigr)-4Z .
\]
The previously independently audited true \(h_c=0\) disjoint prefix payments remain valid, without requiring terminal mode. We prove strictly positive aggregate on every genuine \(h_c>0\) retained word by an analytic concavity and prefix estimate. This replaces the only 371-profile finite kernel in [the existing r2 local closeout](https://github.com/YinzhuCheng/one-third-two-thirds/blob/research/d9-analytic-sync/research/d9/D9_W45_NATIVE_23_R2_AND_LOCAL_CLOSEOUT_2026-12-10.md), not its fixed score or its zero-cutoff proof.

## Actual carrier and signed R-gap formula

Fix a genuine complete retained order on \(0,2,3,6\) and the exterior; remove \(1,4,5\). Because the true \(h_c>0\), the first exterior \(E\) is not above c and so is in \(K_c\). The canonical entrance forces \(u<E\): otherwise \(R,W\) cannot be below E (both follow u), no earlier exterior predecessor exists, and E's complete mask is in \(\{a,b,v\}\), at most 11. Name it before raw5 if its mask is smaller than 5 (it cannot equal 5 without u); otherwise retain raw5, name it before raw6's 13, and strictly improve the complete canonical tuple. Thus, with \(t,u_0\) the actual one-based retained ranks of labels 2,6, we have \(t\in\{2,3\}\), \(u_0\ge4\), because a must precede u,v and both u,v precede W.

Let \(A,B,C\) be the **numbers of legal positive-or-zero physical gaps** up to first excluded true successor, for 1,4,5 respectively. The bound of the caps on the seven marked labels, then retaining four marks, gives \(B\le9,\ C\le10\); 4 has five marked incomparables, 5 has four. True \(1<4\) gives \(A\le B\), and the first exterior is strictly after 2, giving \(A\ge t+1\). Also \(C\ge t+1\) for any nonempty lift. The first excluded label for 1 is a real exterior name or the endpoint, never the actual core W, so \(A\ne u_0\). All gaps below are indexed from zero and the endpoint is counted only if genuinely available. The allowed actual gaps \(i,j,k\) for \(1,4,5\) satisfy
\[
0\le i<A,\qquad i\le j<B,\qquad t\le k<C .
\]
Multiplicities are \(m=1+[k=i]+[k=j]\); if all agree this is the three genuine orders interleaving 5 with \(1<4\). The original signed contribution is
\[
m(6[i\ge t]+3[k>j]+3[k<u_0]-4)+3[k=j].
\]
This is exactly the real chronological interpretation: at \(k=j\) just one allowed order counts c<R. There is no fake six-permutation tie.

Write \(N=AB-\binom A2,\ P=N-tB+\binom t2\), and \(Q(k)=\sum_{0\le j<\min(k,B)}\min(A,j+1)\). Put \(I=[k<u_0]\). Sum over i,j for this fixed actual R gap:
\[
F_I(k)=6P+(3I-4)N+3Q(k)
 +(2+3I)(B-k)[k<A]
 +\bigl((3I+5)\min(A,k+1)-6t\bigr)[k<B].
\tag{1}
\]
Indeed the ordinary \(i\le j\) terms give the first three terms; an \(i=k\) coincidence gives the fourth, and a \(j=k\) coincidence together with its one c<R chronological hit gives the fifth. All variables occur in the same held word. The total is \(\sum_{k=t}^{C-1}F_{[k<u_0]}(k)\), nondecreasing in \(u_0\) directly in the individual lift formula. Thus a lower bound uses \(u_0=4\) except \(A=4\), which uses \(u_0=5\). This is a monotone underestimate, not a change of actual label positions.

## Analytic reduction: concavity in the c deadline

Keep \(t,A,C,u_0\) fixed, and regard the exact algebra from the preceding formula as a function \(S(B)\) of integer \(B\ge A\). Extending B to \(B+1\) appends one c gap \(j=B\); no old lift or chronology is lost. Since \(j\ge A\), every \(i<A\) can enter. Let
\[
D_*=\sum_{k=t}^{C-1}\big((2+3[k<u_0])(A+[k<A])-6t\big),
\]
independent of j. The signed increment of the extra j layer is exactly
\[
D_j=D_*+3A\,|\{k\in[t,C-1]:k>j\}|
             +\big((5+3[j<u_0])A-6t\big)[j<C].
\tag{2}
\]
The last factor is the true \(j=k\) coincidence plus its single paid c<R chronology. Its coefficient is strictly positive because \(A\ge t+1\), and decreases (or stays constant) with j. The first variable term is also nonincreasing. Hence \(D_j\) is nonincreasing, so \(S\) is discretely concave in B. For any genuine \(A\le B\le9\) its value is at least the smaller of the two formal endpoints \(S(A),S(9)\) on the same algebraic carrier. No endpoint needs to occur as an actual continuation.

## Analytic endpoint estimates

Denote \(T_*=6P-N=(5A-6t)B-5\binom A2+6\binom t2\). For \(k<u_0\), (1) becomes
\[
F_1(k)=T_*+3Q(k)+5(B-k)[k<A]+(8\min(A,k+1)-6t)[k<B].
\]
All non-\(T_*\) terms are nonnegative. In fact \(F_1(k)>0\): at \(B=A\), \(T_*\) is \((A-3)(5A-4)/2\) for \(t=2\), and \((5A^2-31A+36)/2\) for \(t=3\); by its positive B slope the only possible negative values are \(t=3,A=4,B=4\) or 5, where \(T_*\ge-4\), \(Q(k)\ge Q(t)=6\). Thus even an early-ending prefix before \(u_0\) is strictly positive. For \(k\ge u_0\), \(F_0(k)=T_*\) on \(k\ge B\), and on \(k<B\) the two exact forms are
\[
\begin{array}{ll}
k<A:&(2A-6t)B-A(A-1)+3t(t-1)+2B+\tfrac32 k(k+3)+5-6t,\\
A\le k<B:&(2A-6t)B-\tfrac52 A(A-1)+3t(t-1)+3Ak+5A-6t .
\end{array}\tag{3}
\]
Thus a lower bound on a prefix is obtained by keeping the genuine pre-\(u_0\) reserve that necessarily occurs before any negative k, and subtracting the total possible post-\(u_0\) debts. We bound those directly as follows.

**Endpoint \(B=A\).** The inner formula \(k<A\) becomes \(A^2+(3-6t)A+\tfrac32 k(k+3)+3t(t-1)+5-6t\). At \(t=2,k\ge4\) it is positive by \(A^2-9A\ge-81/4\); the tail \(k\ge A\) has \(T_*\ge0\). At \(t=3\), the inner formula is positive at \(k\ge5\) by \(A^2-15A\ge-225/4\); only possible inner \(k=4\) owes less than 10. That case has \(A\ge5\) and \(F_1(3)\ge T_*+18+14\ge35\). For \(A\ge5\) the tail \(T_*\) is positive. The exceptional \(t=3,A=B=4\) has lowered \(u_0=5\); its true \(k=3\) score is 33, and the constant negative \(T_*=-4\) may occur only for \(k=5,\ldots,9\), so owes at most 20. (The \(k=4\) score is pre-\(u_0\) and nonnegative.) This closes \(B=A\).

**Endpoint \(B=9\).** Inside \(k<A\), equation (3) is \(-A^2+19A+\tfrac32k(k+3)-91\) for t=2, and the same with \(-139\) for t=3. On \(A\le k<9\) it is \(-\tfrac52 A^2+(25.5+3k)A-114\) for t=2, and with \(-162\) for t=3. In both cases \(T_*\ge0\) at this B endpoint.

- At \(t=2,A\ge4\), all post-\(u_0\) terms are positive: for \(k<A\), \(A\ge5,k\ge4\), so monotonic \(-A^2+19A\) on \(A\le9\) suffices. For \(A=4,k\ge5\) the outer formula is positive at \(k=5\), and for \(k\ge A\ge5\) use the increasing lower polynomial \(\tfrac12 A^2+25.5A-114\). At \(A=3\) only \(k=4,5,6\) can owe, with amounts \(24,15,6\); the actual earlier \(k=2,3\) base pays \(74+48\). Thus the whole possible debt is only 45.
- At \(t=3,A=4\) the lowered \(u_0=5\) gives exactly possible debts \(40,28,16,4\) in outer \(k=5,6,7,8\), while \(F_1(3)+F_1(4)=68+50=118\) pays their total 88.
- At \(t=3,A\ge5\), the formulas bound any post-\(u_0\) debts by \(27\) at \(k=4\), \(22\) at \(k=5\), and \(7\) at \(k=6\); all \(k\ge7\) are nonnegative. To see these bounds, the inside-A form increases in A for \(A\le9\) and in k. The outer form uses \(A=5,6\) at \(k=5,6\), or \(k\ge A\ge6\) where \(\tfrac12 A^2+25.5A-162>0\); for \(A=5,k\ge7\) the outer slope \(15\) gives positivity directly. At \(k=3\), one has \(T_*\ge T_*(5)=31\) since B=9 and the A-step is \(5(9-A)\), and the other pre-\(u_0\) contributions are \(18+30+14\). Thus there is at least \(93\) before the at-most-\(56\) total debt.

This completes both endpoints, hence every true B by (2). C has not been minimized over a table: each legal prefix is covered by keeping its necessarily present reserve and at worst the entire algebraic tail debt.

## The existing true zero-c branch remains paper

When \(h_c=0\), the previously audited disjoint complete-prefix payments in the linked old r2 proof apply unchanged. They group the only owing early ideals 18,19,27 by literal late words, restore actual 2,5 with their real same-gap order, and use the distinct reserves +26 (paying the combined 18/19 debt at most 19) and +123 (paying 27's at-most-18 debt). The small scalar bound \(7\) for mask18 can itself be seen without a search: for \(L+H\le7\), when \(H\le4\) only \(L=1,2\) can positively contribute and their sum \(\le4\); when \(H\ge6\) only \(L=1\) may occur and pays at most4; \(H=5\) gives exactly \(3+4=7\). No other shape or terminal reference is transferred. Together these two genuine branches prove the full original r2 score positive. The active source receipt is below.


## Native source and independently reviewed grade

The full frozen 085 replay identifies only one original alias in this key: phase-0/mode-0, cid24/r2 (zero-based #23, ordinal 111), literal `0123654` with complete masks `(0,0,1,1,2,5,13)`. Its three original inverse terms decode from `[[1,2],[9,1],[12,1]]` to weight 2 on `2<1`, weight 1 on `4<5`, and weight 1 on `5<6`. The mathematically proved score is the literal original score, not a substitute.

Normalized tag `('two_chain',(0,(0,1,2,3,6),(0,0,1,1,13,5,2),0))`; tagged/grouped SHA-256 `4ff2675ce56a0d37f6d132f9680e8bfe30709d462b689ac6b99ab423344d4c6c` / `27e2d7ee23b883fd0e7283660676abee716ac08ab0de5603522e6e980fe92fc6`. The immediately preceding active ledger blob `40407f55fa0f35c9a50317a59b8a46d80e8e5345` classifies this as F (the old 14-key complete cohort), not P. The nearby accepted cid24/r1,r3,r4,r5 are different exact references and do not count again. The [old whole-reference local closeout](D9_W45_NATIVE_23_R2_AND_LOCAL_CLOSEOUT_2026-12-10.md), blob `becdece28eb40bfb9f13a5aef9e1d7ce1bb3d90e`, required the 371-profile aggregation on the positive-c branch. The symbolic proof above replaces that check.

Independent review recovered the signed R-gap formula and the exact appended end gap in (2), including the chronological same-gap correction. For every genuine C prefix the conservative endpoint lower bounds can be taken as 26 at t=2 and 30 at t=3; ending before a debt requires none of its later supply. The actual zero-c donors remain disjoint and the all-early surplus remains unused. Thus no exterior cap sign verifier is required. This source transfer adds one F→P key and one alias in width five; no other normalized key or width is credited here.
