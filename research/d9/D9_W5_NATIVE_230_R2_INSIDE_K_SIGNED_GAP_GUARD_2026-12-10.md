# D9 width 5 #230 r2: exact first-exterior-in-K guard

**Scope and grade.** The scored core and native source gate are the same objects as in [r1's inside-K entrance](./D9_W5_NATIVE_230_R1_INSIDE_K_FIRST_MASK_GUARD_2026-12-10.md). The scoring is **different**. For #230 r2 the original word is \(\texttt{012345687}\), mode 0, certificate \(\texttt{[[6,1],[9,1],[12,1],[18,1]]}\), on the marked ideal with predecessor masks \((0,0,1,1,2,5,13,47,77)\). Its signed score is
\[
 S=3(N_{43}+N_{54}+N_{65}+N_{78})-4N .
\]
In particular the \(78\) direction cannot be inherited from the \(87\) edge in r1: the two names have distinct real predecessor sets and cutoffs. We prove the \(e_1\in K=P\setminus U(4)\) portion by a shared finite guard, not the complementary \(e_1>4\) portion or a whole-width count.

## Proof and validation

Fix the genuine exterior order. The first exterior mask \(m=\sum_i2^i[h_i=0]\) is at least 77 by the original lexicographic rule, as proved for the same marked core in the linked entrance. This rule concerns the original canonical chronological *labels*, not the order of the reference word. Also \(h_0=0,\ h_4\ge1\), \(h_i\le h_j\) on every native edge \(i<j\), and \(h\le(7,3,6,5,2,4,5,6,5)\). These are conservative true upper bounds, inherited from the same original marked ideal and D9, not from the scored directions. Truncate the fixed exterior after \(g=\max h_i\); the extra names form a forced suffix at that stage and can be restored uniquely.

Use the exact marked-slot recurrence with prefix \((M,g)\), where \(M\) is the set of already emitted original names and \(g\) is the number of outside names emitted. Store mass \(n\) and signed score \(s\), initialized by \((n,s)=(1,-4)\). The next exterior name, when present, leaves score unchanged. Emitting an original \(i\) is allowed when its predecessor mask is contained in \(M\) and \(g\le h_i\); add mass \(n\) and signed score \(s+3n\) for each paid edge whose second omitted endpoint has now just appeared (equivalently add \(s+3cn\) once for \(c\) newly paid comparisons). For the actual list, mark \(i\) pays precisely when it is the second label in \(43,54,65,78\) and the corresponding first label is already in \(M\). Discard paths with an unfilled original deadline. This recurrence counts both legal orders of any comparable-to-neither pair in a common actual gap separately; there is no averaged score substituted for an unknown residual label.

Terminal mass and signed score were independently recomputed by iterative state propagation and direct legal-word replay with first-successor deadlines. Both give the following values, over the same native cover as r1:

| True first mask | Vectors | Min signed score |
|---:|---:|---:|
| 77 | 265 | 1842 |
| 79 | 180 | 1559 |
| 109 | 85 | 1815 |
| 111 | 60 | 1712 |
| 175 | 30 | 1674 |
| 239 | 10 | 1485 |
| 333 | 53 | 480 |
| 335 | 36 | 425 |
| 365 | 17 | 778 |
| 367 | 12 | 743 |
| 495 | 2 | 756 |

Totals: 750 shared vectors, summed true masses \(4{,}986{,}803\), summed signed scores \(5{,}141{,}935\). The minimum is \(S=425\), at \(m=335\) and \(h=(0,0,0,0,1,4,0,6,0)\), with mass 3169.

**Real cutoff control.** Append six names 9–14 of true predecessor masks \((335,863,1887,351,383,383)\) and choose their numeric exterior order. The old-mark predecessor masks on that tape are \((335,351,351,351,383,383)\); the chain \(9<10<11\) is exterior. The actual set \(\{7,9,12,13,14\}\) is an antichain, while the poset has the five-chain cover \((0,2,6,8,9,10,11),(1,4,12),(3,7),(5,13),(14)\). The maximum incomparable degree is 9. The exact same tape scores \(S=425\). This certifies the source-compatible cutoff and true width of the control, not that all hypothesized strict majority arrows coexist on that control.

The late-arrival proof for r1 cannot be applied to r2 without rechecking its own paid edge terms; the untouched \(e_1>4\) branch is independent of this guard.
