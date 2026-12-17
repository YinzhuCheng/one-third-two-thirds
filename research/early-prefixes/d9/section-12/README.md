
# Early Prefixes §12 under D9: a rank-window replacement and a separate tail inequality

This is a proof about specific branches of the external paper [*Early prefixes and conditional insertion*](https://hexagonmath.org/2612.02085v1), not an increment to the native D9 catalogue and not part of the unrestricted B.6 ledger. Section 1 replaces **91 of the original 148 certificate rows in the stated D9 subdomain**. Section 2 changes **no certificate row**.

## 1. True witnesses make 91 original §12 rows paper in the D9 subdomain

Use the paper's original reduction from a strict counterexample: there are exactly two true minima, labels are in increasing original mean rank, \([9]\) is a true ideal, and A.6 provides the original reverse comparison budget. Write \(f(i)\) for the actual rank of label \(i\) in a uniformly random **complete** linear extension and \(h_i=\mathbb E f(i)\). For a genuine witness \(y>9\), let \(D=D(y)\) be its complete strict predecessor set, \(d=|D|\), \(k=\nu(y)\), and \(M=\mathbb E\max_{u\in D} f(u)\).

The original nine-point parents furnish the following genuine relations, checked directly in the twelve parent words. Here \(m\) is the number of points in \(D(9)\) whose complete predecessor set contains \(D\).

| Fifth code and witness code | \(D\) | \(m\) | Real rank information |
|---|---|---:|---|
| fifth 7; witness 2 or 3 | \(\{2\}\) or \(\{1,2\}\) | 5 | \(2<5<9\) |
| fifth 3; witness 2 or 3 | \(\{2\}\) or \(\{1,2\}\) | 6 | \(2<5\), four mean-rank gaps from 5 to 9 |
| fifth 3; witness 5 | \(\{1,3\}\) | 6 | \(D(3)=\{1\}\), \(3<6<9\) |

Every row has \(D\subseteq D(9)\) and \(m\ge1\). An external witness cannot be below 9 because \([9]\) is an ideal, nor above 9 since the witness code omits 9. Hence the pair is genuinely incomparable, and its true reverse probability \(\Pr(y\prec9)<1/3\) can be used in [§8(16)](https://hexagonmath.org/pdf/2612.02085v1#page=22). In the fifth-3 branch the real mean-rank gaps suffice; no true chain between consecutive other labels is inferred just from their numbering.

**Original recovery law.** Delete \(y\) and fix a true retained word. Its first possible \(y\)-rank is one after the last true predecessor; its last is at most \(d+k+1\), since only predecessors and incomparable labels can come before \(y\). The real holes are an interval and contribute the midpoint. Mix with the true number of holes as weight, not uniformly over retained words. The last predecessor's rank is unchanged by reinstating \(y\), so its weighted mean is exactly \(M\). Consequently \(h_y\le(M+d+k+2)/2\). The second part of the source equation (16) supplies
\[
h_y-h_9\ \ge\ \tfrac14(h_9-M)+\tfrac13+\tfrac{5m}{24}.
\]
The \(m/24\) from eliminating the auxiliary adjacent-event factor and \(m/6\) from the other term add to \(5m/24\). Now \(m\ge1\) gives
\[
\boxed{h_9\le \tfrac35M+\tfrac25(d+k+2)-\tfrac{13}{30}.}
\]

For codes 2 and 3 use \(M=h_2\) or \(M=h_1+h_2-1\), since the earlier of the two true minima is first. The actual midpoint reconstruction of the minimum 2 gives \(2h_2\le h_5\) (5 is a true successor). By \(h_1\le1.5\) and the original four gaps of at least \(0.6666\), \(M\le h_9/2-0.8332\). For code 5 use \(M=h_3\); the true unique predecessor 1 and successor 6 give \(2h_3\le h_1+h_6\). The three original gaps give \(M\le h_9/2-0.2499\). With \(d\le2\) and \(k\le9\) the two resulting upper bounds (rounded upwards) are \(6.095353,6.595324\), both strictly smaller than \(9-1.79301=7.20699\). Only the **selected witness** needs the asserted degree bound; no degree condition is used on the other exterior points in this estimate. The same two bounds at \(k\le10\) are \(6.666781,7.166753\); at \(k=11\) the corresponding bounds are \(7.238210,7.738181\). The first \(k=11\) case also contradicts the stronger \(h_9\ge9-1.688\) when that independent displacement hypothesis is retained. The D9 result does not need that strengthened displacement.

### Frozen coverage and remaining dependencies

The fixed source is [cert.txt](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt) (blob `72bae346f12ce1f61f54427fef0b233b6c9afe9a`), [roots.txt](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/roots.txt) (12 distinct nine-point parents), and the source [verify.py](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/verify.py) branch structure. Static independent reconstruction by displayed prefix and type visits each original row once; six parents terminate at nine points with 9 rows, and the other six have 136 genuine ten-point displayed continuations with 139 rows. No original sign kernel is rerun to establish the new bound.

| Frozen rows | Rows | Why a real witness is available |
|---|---:|---|
| Fifth 7, type 0, no displayed 2/3 | 72 | 3 nine-point and 69 ten-point rows; the source's global \(b=\#\{j:d_j\in\{2,3\}\}>0\) condition forces a genuine later witness |
| Fifth 7, L1–2, L146–148 | 5 | the original type supplies the later real code 2 or 3 |
| Fifth 7, L10–11, L32–33, L51–52, L71–72 | 8 | the actual tenth label has code 2 or 3 |
| Fifth 3, L87–89, L115–117 | 6 | the actual tenth label has code 2, 3 or 5 |
| Fifth 3, type 5, L7, L9, L143, L145 | 4 | the original type forces a real later code 5; same proof, separately shown as a repeat, with no separate historical acceptance inferred |
| All others | 53 | not newly covered |

Thus the eight fifth-7 parents have all their actual certificate continuations covered (\(2,1,1,22,21,21,1,16\) rows in `roots.txt` order, totaling 85). The four duplicate rows are not included in 91. In particular a displayed code 5 cannot serve as the global \(b>0\) witness of an ordinary fifth-7 row. A full-prefix absence of code 2/3 really puts that witness beyond the displayed labels; this is not merely an absence in a projected mask.

For these 91 rows only, one can bypass the source's §7 finite \(h_2,M(\{1,2\})\) caps, §12.1's finite delay bound, §12.2's tight caps and their final insertion sign tests in this degree-restricted replacement. Still used: the original strict counterexample reduction, the mean-rank order, gaps and displacement, \(h_1\le1.5\), the A.6 reverse probabilities, §8(16), and the **global** \(b>0\) gate for fifth 7. In particular the parent proof still needs its own §5 treatment of \(b=0\). The 148/91 counts are certificate rows, not old internal polynomial leaves. Nothing here withdraws the unrestricted external proof for other degrees or for the 53 unresolved rows of this replacement.

### Native 085 is a different classification

The already-paper [width-four mode-1 true D5/D7 terminal group](../../../d9/D9_W4_TERMINAL_V_FIRST_EXISTING_THEOREMS_SOURCE_BINDING.md) has **15 native keys / 19 aliases**. On its strict-counterexample interface, real exhaustion gives \(Q=K_v=P\setminus U(v)\); all exterior labels wait for \(v\), and every other nonminimal label besides \(u,v\) waits for one of the two leaves. There can therefore be no full mask 2 or 3, so this *whole* group can be routed to [the paper's §5](https://hexagonmath.org/pdf/2612.02085v1#page=14). This is a crosswalk, not new native proof credit, and the §5 finite conditions are not retired. The independently read normalized-key / grouped-alias digests are `d51d59a0b459afa04e63d16995258458e41d4170619df2c967e4aae8e882f07d` and `5a80021f962e78032f857919354ce59640ec49483bd0ae0e685406dbec53b365`.

The separately accepted 3 true D3/D5/D7 keys (3 aliases) cannot be assumed to give a whole mean-ranked seven-label prefix merely from their marked reference. In a true calibration from cid24/r10, add an exterior mask 9: the 456 original extensions give physical rank sums \((576,1184,1514,1752,2704,2809,2949,2928)\). The added external label can precede the actual \(R\) in mean rank without changing the marked order. In the strict original premises, however, the paper's \(d_5\in\{2,3,5,7\}\) cannot use an exterior waiting for \(v\), so the marked true D3 must give \(d_5=3\); the only marked D7 is actually after D5 in this reference. Thus \(d_6=7\) is not possible, and these three keys do not enter the §12 \((3,7)\) parent. None of the 91 external rows is added to the native 085 catalogue.

## 2. Replacing a minimum missing-predecessor count by its mean: what is true

This paper tail bound is independent of the preceding source-row replacement. Fix any finite true \(P\), real \(x\parallel y\) with \(D(y)\subseteq D(x)\), \(0<p=\Pr(y\prec x)\le1/3\), and \(q=1-p\). Let \(a=\Pr(y\text{ immediately precedes }x)>0\): in a genuine \(x\prec y\) word slide \(y\) left to just after \(x\), then swap the incomparable neighbors. In a genuine \(y,x\) consecutive word let \(J\) count the \(D(x)\setminus D(y)\) labels appearing between the last real \(D(y)\)-point and \(y\); if \(D(y)=\varnothing\), start at the beginning. Put \(t_i=\Pr(J\ge i\mid y\text{ immediately precedes }x),\ t_0=1,\ \eta=\sum_{i\ge1}t_i\).

For each \(i\) the adjacent words with \(J\ge i\) map by moving \(y\) left \(i\) positions into real reverse-distance \(i+1\) words; this is legal and injective for fixed \(i\). With reverse-distance masses \(c_j=\Pr(f(x)-f(y)=j)\) and tails \(s_j=\sum_{d\ge j}c_d\), this gives \(c_{i+1}\ge at_i\), and hence \(a\le a_*=p/(1+\eta)\). For each fixed positive forward distance (the \(x\prec y\) orientation), sliding \(y\) left to \(x\) and swapping similarly injects into the reverse-adjacency words. Its mass is therefore at most \(a\). Packing total mass \(q\) into the earliest distances with this capacity gives a lower bound \(P(q,a)\) on the positive forward-distance mean contribution:
\[
P(q,a)=a\,r(r+1)/2+(r+1)(q-ra),\qquad r=\lfloor q/a\rfloor .
\]
For the reverse direction only, the [Kahn–Saks distance log-concavity used in §8](https://hexagonmath.org/pdf/2612.02085v1#page=23) gives nonincreasing \(s_j/c_j\) on the positive support. Equivalently, the remaining tail has geometric upper bound \(\sum_{j\ge k+1}s_j\le s_{k+1}^2/c_{k+1}\); contiguous support also follows by moving along the adjacent-swap graph after requiring \(y<x\). For \(V_k=\sum_{i<k}t_i,\ U_k=\sum_{i<k}(k-1-i)t_i\) (indices begin at zero), the known first \(k\) distances give \(\sum_{j=1}^k s_j\le kp-aU_k\), \(s_{k+1}\le p-aV_k\). Thus
\[
h_y-h_x\ \ge\
\max_{k:t_k>0}\Bigl\{P(q,a)-kp+aU_k-\frac{(p-aV_k)^2}{at_k}\Bigr\}. \tag{1}
\]
It uses both the original adjacency probability and the complete true tail of \(J\), with no uniform assumption on a deletion marginal.

If eliminating \(a\) is useful, set
\[
A_k=q^2/2-p^2/t_k,\qquad
L_k(z)=A_k/z+q/2-kp+2pV_k/t_k+z(U_k-V_k^2/t_k).
\]
The exact packing correction \(P-q^2/(2a)-q/2\) is \(a\{q/a\}(1-\{q/a\})/2\ge0\), so (1) is at least \(L_k(a)\) for each \(k\). Let \(\lambda_k=1\) if \(A_k\ge0\), else \(A_0/(A_0-A_k)\), where \(A_0>0\). The combination \((1-\lambda_k)L_0+\lambda_kL_k\) has a nonnegative \(1/z\) coefficient and a nonpositive \(z\) coefficient (use \(V_k\ge k t_k\) and \(U_k\le(k-1)V_k\) for \(k\ge1\)). It is nonincreasing in \(z>0\), so
\[
h_y-h_x\ \ge\
\max_{k:t_k>0}\{(1-\lambda_k)L_0(a_*)+\lambda_kL_k(a_*)\}. \tag{2}
\]
The \(k=0\) estimate is at least \(2/3+\eta/3\), minimized over \(p\le1/3\) at \(p=1/3\). If every adjacent word instead has \(J\ge m\), the \(k=m\) estimate recovers \(2/3+m/2\). A mean \(\eta\) does not substitute for that pointwise \(m\) in the latter formula.

**Exact failure of the mean-\(\eta/2\) strengthening.** Take the true nine-point complete masks \((0,0,3,2,0,31,63,127,27)\) in one-based order with \(x=6,\ y=9\). Here \(D(y)=\{1,2,4,5\}\subsetneq D(x)=[5]\) and \(x<7<8\). Deleting \(y\) gives 25 words: use the five actual four-label orders \(1234,1243,2134,2143,2413\) and insert 5 in one of five slots; 12 words end that five-label segment with 3. The full \(Z=112\) has reverse-distance counts \(25,12\), forward counts \(25,25,25\), and adjacent \(J=0,1\) counts \(13,12\). The true rank sums of \(x,y\) are \(709,810\), so \(p=37/112,\eta=12/25\) and \(h_y-h_x=101/112\), below \(2/3+\eta/2\) by \(41/8400\). Formula (1) at \(k=1\) is exact here: the forward distance packing fills three bins, and the residual reverse tail has only its first bin. This model has width three and degree four; a serial upper antichain of size 4 or 5 gives exact width four or five and preserves the tested probabilities and rank difference. It is a counterexample only to the mean-strengthening, and adds no external or native certificate row.
