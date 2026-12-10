# Width 4 #498 r1: alternate root early, h4=0

Keep the native source #498 r1, original core masks (0,0,1,1,7,7,7,23,39), actual pivot3, reference 012345678 mode0, and its original paid score \(3(21\cdot3+43+54\cdot2+65\cdot3+76\cdot2+87\cdot2)-13N_{\rm words}\). Here each arrow is the signed native hit count. Fix the actual exterior word. Treat the remainder \(h_3=0,\ h_6,h_7,h_8>0,\ h_4=0\), allowing \(h_5\) to be positive. This is not a relabeling of the [root5 paper proof](./D9_W4_NATIVE_498_R1_TRUE_ROOT5_EARLY_PAPER_2026-12-10.md).

All words with actual 5 early retain the already positive [both-roots-early room](./D9_W4_NATIVE_498_R1_BOTH_ROOTS_EARLY_PAPER_2026-12-10.md). It only used the actual positions, not an extra condition that 5 has no later cutoff. When 5 is late and actual 7 is early, then 8 is late by 5<8. This is the true early {4,7}, late 5<8 case of the [old h7=0 proof](./D9_W4_NATIVE_498_R1_H7_ZERO_PAPER_2026-12-10.md), case t=2 at h3=0, whose signed estimate is nonnegative on each such skeleton. We need only actual late 5,7,8 with 4 early.

## Three signed orders, the same true three-hole skeleton

Write \(h=h_6\le4,\ q=h_7\le5,\ p=h_5,\ r=h_8\), and let \(a\le b\le c\) be the three actual late gaps (each at most 5). Tied gaps keep their separate literal orders. The genuine late orders are 758,578,587 (because 5<8). Define
\[
 N=2+h+[a\le h]+[b\le h]+[c\le h],\quad
 X=\min(N,2+a),\ Y=\min(N,3+b),\ Z=\min(N,4+c).
\]
Let \(A,B,C\) be the scores for the respective full roof words 4758,4578,4587 on this skeleton. Then
\[
 A=-32N+99Y-66X+3,\qquad
 B=-32N+99X-66Y+3,\qquad
 C=34N+99X-66Z+39.
\]
For verification, in the insertion identity of the original early-roof proof the after-base 3 has exactly two ordinal holes, \(M=2\), \(L_4=1\), and both of the other roof positions are late. The one-roof score from that identity reduces to \((45+11Q)N+99L_5-66L_7+45+6Q\). For these three roof orders the corresponding \((Q,L_5,L_7)\) are \((-7,Y,X),(-7,X,Y),(-1,X,Z)\), respectively. In particular \(C\ge48>0\) by \(Z\le N\le9,\ X\ge3\).

The two flows A and B may never independently spend C. If \(c>r\) then A and B are absent and C alone is nonnegative. Otherwise if \(a>p\) neither negative term is possible. For \(c\le r,\ a\le p\), B occurs whenever \(b\le q\), C occurs whenever \(c\le q\), and A is optional (it requires \(a\le q,\ b\le p\)). Thus a common upper bound on the true combined debit is
\[
 D(h,q)=\sum_{1\le a\le b\le c\le5}
 \big(-[b\le q]B-[c\le q]C-[a\le q]\min(0,A)\big)_+ .
\]
The optional A term can only worsen this bound; the same positive C is used before the negative part. This formula has removed the individual \(p,r\) cutoffs entirely. The following constant sums follow by grouping the three indicator intervals \(a,b,c\) relative to \(h\) and \(q\) and substituting the linear formulas above.

| \(h\) \ \(q\) | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|
| 1 | 496 | 648 | 616 | 400 | 0 |
| 2 | 679 | 1612 | 1777 | 1394 | 463 |
| 3 | 972 | 2147 | 3186 | 3073 | 1970 |
| 4 | 1319 | 2822 | 4034 | 4611 | 3609 |

These charges sum one common three-gap polynomial envelope; they are not a sign table on source cutoff vectors or hypothetical exterior words.

## The old unspent one-roof bank

Inside the earlier room with actual 5 early, the positive slice with only actual 7 late was **discarded** in the both-roots-early lower estimate. Recover it now exactly once. For each true late7 gap \(k=1,\ldots,q\), sum the genuine early shuffles \(4587,5487,5847\). The insertion identity has
\[
 M=4,\quad N=4+h+[k\le h],\quad L_7=\min(N,4+k).
\]
Across the three words the sums of \(Q,L_5,L_4\) are \(9,4,6\), respectively. Their exact joint score is therefore \(369N-306L_7+774\). For each \(k\) this is at least \(1026+63h\), and at \(k=1\) it exceeds that common bound by \(63+306h\). The resulting *one* proof reserve has size at least
\(q(1026+63h)+63+306h\), larger than each debit in the table. It cannot be used twice: all its actual 5 positions are early, while the debt has actual 5 late, and the earlier lower bound paid other old debt without using this positive slice. This proves paper positivity of the complete true root4-early room, even when 5 has many admissible late slots.

## True countercontrol and remaining boundary

Take actual exterior masks (31,543,1567,3615,215); the first four points form an exterior chain, and the last is incomparable with that chain. The true numeric exterior order has cutoffs (0,0,0,0,0,5,4,4,5). The exterior chain is incomparable with old {5,6,7,8} where 5<8; the final external point is incomparable with old {3,5,8}, sharing only {5,8} of width one with the first set. Thus exactly width four with the core maxima; the maximum incomparable degree is nine. The latest external point remains incomparable with the pivot even though the true \(h_3=0\).

At gaps (4,4,5), literal 758 gives +44, 578 gives −121, and 587 is inadmissible by the true 7 cutoff, so that isolated merged tuple still owes 77. Independent named-word replay gives overall score −1600 for all actual 5,7,8 late, actual unspent one-roof subtotal 8424, and the full score 15480 over 22395 real words. The construction validates the need for a common reserve; it is no input to the proof.

Together with the original true h3>0 gate, the one-zero h6/h7/h8 proofs, and the h5=0 room, the outstanding part of this one reference now has h3=0 and all h4,h5,h6,h7,h8 positive. No completion of that all-roots-variable branch or the other original references is claimed here.
