
# Early Prefixes §12 under D9: a rank-window replacement and a separate tail inequality

This concerns specific branches of the external paper [*Early prefixes and conditional insertion*](https://hexagonmath.org/2612.02085v1), not the native D9 catalogue or the unrestricted B.6 ledger. **Current D9-restricted coverage: 144 of 148 original certificate rows, 144 paper and 0 structured finite** ([last original key L142 in §25](#25-l142-the-last-counted-original-key), [twenty-two ten-point paper replacements in §24](#24-a-common-paper-proof-for-the-remaining-twenty-two-ten-point-rows), [L6 and L8 paper replacements in §23](#23-paper-closure-of-the-two-nine-point-type-4-rows), [nine paper rows in §17](#17-nine-fifth-code-3-paper-rows-by-true-holes-before-label-9), [ten finite rows in §19](#19-ten-fifth-code-3-rows-by-one-four-comparison-integer-kernel), [L100 and L128 in §20](#20-two-fifth-code-3-rows-by-a-six-comparison-kernel), [eight seven-comparison rows in §21](#21-eight-fifth-code-3-rows-by-a-seven-comparison-kernel), [nineteen paper rows in §22](#22-nineteen-remaining-type-0-rows-by-one-early-comparison-kernel), [L94 in §18](#18-l94-a-short-pre-10-kernel-and-arbitrary-true-late-tails), [L8 in §11](#11-l8-complete-structured-finite-replacement-on-the-original-d9-entrance), [L6 in §13](#13-l6-complete-structured-finite-replacement-on-the-original-d9-entrance)). Sections 1 and 3 record the previous 93-row baseline; earlier partial L8 results retain their own stated scopes. [§12 below](#12-l144-six-marks-one-common-tight-representative-proof-for-all-blocked-classes) [§14 below](#14-l144-five-marks-disjoint-support-classes-and-signed-tail-directions), and [§15 below](#15-l144-four-marks-the-complete-blocked-domain-and-the-single-existing-negative-axis) give the historical L144 six-, five-, and four-mark dependency replacements. The paper proof of L144 is now in §24.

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

Thus the eight fifth-7 parents have all their actual certificate continuations covered (\(2,1,1,22,21,21,1,16\) rows in `roots.txt` order, totaling 85). The four separate type-5 presentations are not included in 91; they are distinct frozen keys covered by the same witness argument. In particular a displayed code 5 cannot serve as the global \(b>0\) witness of an ordinary fifth-7 row. A full-prefix absence of code 2/3 really puts that witness beyond the displayed labels; this is not merely an absence in a projected mask.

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

## 3. Two new complete ten-point rows, still structured finite

The grading and coefficient tables in this section record the initial acceptance. [§24](#24-a-common-paper-proof-for-the-remaining-twenty-two-ten-point-rows) replaces the finite L144 score and [§25](#25-l142-the-last-counted-original-key) replaces the finite L142 score. The four-gate rank argument below remains a premise for the paper routes.

These are the exact type-4 [frozen rows L142 and L144](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L142-L144), originally among the 53 pending rows of §1. Their true head masks are respectively \((0,0,1,1,3,7,15,31,55,127)\) and the same tuple with ninth mask 63. This replacement applies in the original strict rank-ordered D9 entrance, not to all extensions of the published proof at arbitrary degree. Retain the original two actual minima, exactly two full code-1 labels, type-4 absence of complete future code 5, source rank caps/gaps/displacement and A.6 reverse comparison budget. The original scored type-4 branch uses gate labels \((2,9)\) and has no additional terminal event.

The original numerator score on a full linear extension is the displayed constant plus the stated absolute-rank contributions and inverse-pair hit terms. The nine first ranks have common weight in each row; the tenth rank has its own weight. The integer score is **not** recentered at the start of a held exterior word.

| Row | Weight of each \(f(1),\ldots,f(9)\) | Weight of \(f(10)\) | Constant | Weights of true directed hits |
|---|---:|---:|---:|---|
| 142 | 2094000 | 82095000 | −2995752672 | \(4\prec3:2305443000;\ 5\prec4:2255982000;\ 8\prec7:63162000;\ 9\prec8:566877000;\ 10\prec9:557583000\) |
| 144 | 1581000 | 107838000 | −3260229632 | \(4\prec3:3567648000;\ 6\prec5:278649000;\ 8\prec7:435315000;\ 9\prec8:619965000;\ 10\prec9:826353000\) |

These are reconstructed directly from the frozen [type-4 scorer and caps](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/verify.py#L12-L83). Both use the original rank caps in thousandths \((1500,2950,4428,5094,6524,7688,8688,9688,10688,11688)\). No paper proof of positivity follows just from replacing these caps.

### Four genuine exterior supports

In this entrance any exterior point that waits for 5 or 6 has a true head support containing respectively 19 or 39 (numeric values of complete predecessor bits). To handle a point not waiting for either, take a true exterior minimum among its ancestors and itself subject to that condition. The set is an exterior lower ideal, so that point has no exterior predecessor. If it does not wait for 4, its entire true support is within \([3]\), as each later marked label waits for 4 or for 5/6. The possible complete supports then are \(0,1,2,3,5,7\). Zero and 1 are excluded by the original true minima/leaf count, and code 5 by the type-4 assumption. Codes \(2,3,7\), and the possible late code 9 if it waits for 4 but neither 2 nor 3, are excluded as follows.
- For a genuine late code 2 or 3, \(D(y)\) is genuinely contained in \(D(9)\) and the actual predecessor 6 of 9 waits for \(D(y)\), so the integer \(m\) in §8(16) is at least one. The source §7 cap \(M\le 3.36\) and true insertion midpoint \(h_y\le(3.36+2+9+2)/2=8.18\) give \(h_9\le (4/5)(8.18+0.84-13/24)=6.782666\ldots<9-1.79301\). Use this common bound, not the single-\(d=1\) value.
- For late code 7, delete \(y\) and project the original law. It has at most ten genuine restoration holes. If the first true \(y\)-successor is before 9, every restoration has \(y\prec9\); otherwise the real slots just before 6 and 9 and before each actual 7/8 that precedes 9 are distinct legal hits. These slots are after all actual \(D(y)\). The result under the true number-of-holes weighting is \(10\Pr(y\prec9)\ge2+\Pr(7\prec9)+\Pr(8\prec9)>10/3\), contradicting A.6.
- For late code 9, the true \(D(4)=\{1\}\) and \(4<7\) give \(2h_4\le h_1+h_7\le10.188\) by the absolute-rank insertion midpoint with its real deleted-word weight. For \(D(y)=\{1,4\}\), \(h_y\le(5.094+13)/2=9.047<11-1.79301\).

Thus a true exterior-minimum support not waiting for 5/6 contains either 11 or 13 (it waits for 4,1 and at least one of 2,3). Every other actual exterior point inherits at least one of these four supports from such an ancestor or from its direct wait for 5/6. The inference applies to every true exterior word, not just a canonical minimum word. The masks \(11,13,19,39\) refer to required head subsets, not to a list of exact possible complete masks.


### Finite replacement on the full true-word domain

Hold a complete actual exterior word. Its cumulative head requirements are a nested chain of true head ideals, whose nonempty first support contains at least one of the four gates. Extend these nested ideals to a saturated true head-ideal chain beginning at a gate, setting the length of each added support run to zero. If several chains describe the same word this is only a cover: use one applicable certificate for the word, not a sum over competing descriptions. The exterior word gives a length \(z_s\) of genuine ordered external labels at each cumulative support run \(s\). For a specified list of marked labels, their choices in a run contribute \(\binom{z_s}{u_s}\).

Here is a direct Newton double count that keeps the **absolute** true ranks. For bare extension count and base score, in each occupied nonterminal core hole record only its **last** outside label. Unrecorded labels go uniquely to the same hole as the next recorded label, or to the final core hole if no such label remains. The base score uses core rank \(|I|+1\) when the next head point is placed after ideal \(I\), and adds actual named inverse hits there. For the extra rank contribution, mark one **contributing** actual exterior label in a nonterminal hole \(I\), of weight \(W(I)\) equal to the sum of the rank weights of the still-unplaced core. If this label is the last in its hole, record it once. Otherwise record the contributing label **first**, then the actual last label of that same hole; the two real supports are in their actual weakly increasing order. All other holes use the bare rule. This two-mark interpretation is essential: in the special two-mark hole the earlier marked label is not the last label of the hole.

To reconstruct the coefficients, carry a pair \((N,F)\) per true core ideal and marked-support multi-index; start \((1,C)\) for frozen constant \(C\). Using a snapshot at that ideal, keep the original state and append at most one legal nondecreasing support mark, carrying \((N,F)\). From the resulting first-phase states, append one legal nondecreasing support mark with contribution **only** \((0,N W(I))\). This last step cannot extend an already enhanced score a second time. Then insert a true available core label \(v\), carrying \((N,F+N g(I,v))\) to \(I+v\), where \(g(I,v)\) is its base absolute-rank weight times \(|I|+1\) plus the sum of newly decided original hit weights (use the actual prior-label condition at each named hit). In the final hole \(W=0\). By the marked-word count, the resulting \(F\)-coefficients multiply exactly the Newton basis \(\prod_s\binom{z_s}{u_s}\) for the score on the true original group. For arbitrary nonnegative run lengths, split on the earliest axis occurring in the largest number of negative-index terms: \(z_j=0\) or \(z_j=1+w\), disjoint actual domains. The second branch uses exact Pascal addition, retaining the old index coefficient and adding its coefficient to the index with that axis reduced by one when positive. A leaf passes when all its nonconstant coefficients are nonnegative and the constant is strictly positive. The original score is reassembled across real exterior words with their actual numbers of extensions.

| Row | Saturated chains by gate 11/13/19/39 | Certified leaves by gate | Minimum leaf constant |
|---|---|---|---:|
| 142 | 82 / 57 / 65 / 33 | 437 / 346 / 262 / 343 | 17242801464 |
| 144 | 82 / 57 / 62 / 30 | 130 / 89 / 104 / 51 | 62727114264 |

The independent full integer reconstruction has **468 genuine saturated chains, 1,294 binary splits and 1,762 proved leaves**. These were the **new finite dependencies of the initial replacement**; they are not a denominator of the external paper's original proof. The independent L144 supplement in §5 replaces its 374 variable-length leaves by fixed coefficient information and length inequalities; both rows remain structured finite. The original caps and reverse constraints still justify the upper bound on the normalized score; the new lower-bound computation makes it positive on the true model.

True calibration on each respective head: append complete masks \((11,1535)\), \((11,1791)\) to L142 and \((13,1535)\), \((13,1791)\) to L144. The masks include the first exterior bit \(1024\). If the first exterior insertion sees exactly core ideal 511, then the four genuine \((Z,\text{original score})\) totals are \((816,25109151648),(408,-4192804176),(784,18745802512),(392,-11763346744)\); their complete scores remain positive. This explicitly warns against arbitrary isolated-cut positivity. A single true outside mask 511 reaches the proved minimum on the four-gate certificate domain (\(Z=1288\) at L142 and \(1248\) at L144). That model does **not** attain the minimum under all strict A.6 conditions: e.g. L142 has hits \(513,443,553\) for \(4\prec3,5\prec4,9\prec8\), and L144 has \(513,513\) for \(4\prec3,9\prec8\), against the cited respective totals.

The row total at this stage was **91 paper + 2 structured finite = 93/148** in this D9-restricted account of the external §12; the four multiply presented rows are still not counted as new, and 51 original rows still lack a complete replacement here. For the historical L8 receipt see §11; the current count is in the introduction and §25. Neither native D9 nor unrestricted B.6 gains any row.

## 4. Nine-point rows L6 and L8: three proved paper subdomains, not complete replacements

The true heads from the same frozen type-4 source [L6/L8](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L6-L8) are \((0,0,1,1,3,7,15,31,39)\) and \((0,0,1,1,3,7,15,31,47)\). Keep the original score and its **absolute** rank contributions; no full-row or finite-kernel retirement is made. The original \(a_s\) are \(534\) for \(1\le s\le8\) and \(15841\) for \(s=9\) at L6, and \(365\) and \(38223\) respectively at L8, with frozen integer constants \(-2512398944,-3185418472\). For L6 the nonzero inverse weights before the factor 3000 are \(527032,400539,407735,245338,161617,187623\) on \(4\prec3,5\prec4,6\prec5,7\prec6,8\prec7,9\prec8\), respectively; for L8 they are \(1035909,203985,48206,271438,349315\) on \(4\prec3,6\prec5,7\prec6,8\prec7,9\prec8\). The three subdomains of a held complete true exterior word are those genuine restorations with: (i) all first six head labels before the first exterior point; or (ii) only 6 and/or 9 after that first point; or (iii) only 5, 8 and/or 9 after that first point. An actual zero-cutoff condition can force such a whole word, but the statements are about those real groups, not about fixing zero cutoff for all other labels across every exterior word.

For reconstruction, let \(g_s\) be the actual number of exterior points preceding head \(s\), and \(h_s\) the count before its first genuine exterior successor (or the full exterior length if none). A late head order \(\sigma\) with specified legal \(g_s>0\) has exact sum
\[
 K_\sigma=q_\sigma+3000 n_\sigma\sum_{s\in\sigma}a_s g_s .
\]
Here \(n_\sigma\) and \(q_\sigma\) are obtained by listing the true nine-head orders whose final projected suffix of positive-\(g_s\) names is exactly \(\sigma\): delete the fixed exterior word, count all earlier head orders, apply the frozen inverse hits and core absolute ranks with no exterior shift, then add the displayed actual rank shift to each extension. Thus one can reconstruct every coefficient from the specified true head and frozen score, not an oracle. The D9 cutoffs for case (i) have \(i=g_7\le5,\ j=g_8\le6,\ z=h_9\le5\) (L6) or \(6\) (L8); real holes of rank 0 are before the first exterior point. A shared positive hole retains every actual restricted head order.

Here are the signed one-dimensional payments in (i). For \(0<i<j\), sum the true orders into
\[
 F_{ij}=K_{78}+\sum_{k=1}^{\min(z,i)}K_{978}(k)
 +\sum_{k=i}^{\min(z,j)}K_{798}(k)
 +\sum_{k=j}^{z}K_{789}(k),
\]
where \(k\) is the \(9\)-hole, and \(K_{78}\) uses early 9. Endpoints in two of the sums are genuinely different head orders in one physical hole. For \(z<j\) all terms are positive. For \(z\ge j\), enlarging \(i\) to \(i+1\) switches \(K_{798}(i)\) to \(K_{978}(i+1)\) and adds a genuine shift of \(3000\cdot37a_9\) to the bare difference \(3000\cdot37(a_7-a_9)\). Thus the switched contribution increases by at least \(3000\cdot37a_7>0\), and the other terms gain absolute rank of 7. Hence \(F_{ij}\ge F_{1j}\). With this same fixed \(j\), the early-7 supply is genuinely available (7 is incomparable to 8 and 9; its predecessor labels are already early), and it contributes
\[
 F_{0j}=K_8+\sum_{k=1}^{\min(z,j)}K_{98}(k)+\sum_{k=j}^{z}K_{89}(k).
\]
It is counted just once; it pays all possible \(i<j\) in that group by \(F_{0j}+(j-1)\min(0,F_{1j})\). For \(z\ge j\ge2\) the actual exchanges as \(j\) increases by one give lower increments \(46,86\) on \(F_{0j}\), \(20,38\) on \(F_{1j}\), in units \(10^9\) for L6/L8 respectively. For \(j=2\) the lower supplies are \(66,110\) and the maximal debts \(45,27\), by substituting the two endpoints of the one-variable \(z\) sums. With \(t=j-2\), the net is bounded by \(B+\gamma t-(t+1)(D-\beta t)_+\); on the debt part this is \(B-D+(\gamma+\beta-D)t+\beta t^2>0\) for either row. At \(j=1\) there is no such debt and \(F_{01}\ge18686626464,23432832960\), respectively.

For \(i>j>0\), only L6 has a negative \(K_{897}(1)\), debt at most \(1119781928\), paid by \(K_{87}\ge32173264472\) in that same true group. For \(j=0,i>0\), the L6 two signed \(97/79\) sums owe at most \(11054252760+4931956840\), paid by early 9's \(K_7\ge22874901552\); the L8 sums are positive. The \(i=j=0\) totals have minima \(14617747872,37997672000\). For \(i=j>0\), use early-9 \(P=K_{78}+K_{87}\), the two earlier-9 orders \(978,987\), all six real shared-hole orders \(B\), and the two later-9 orders \(C=789,879\). All sums are nondecreasing in \(i\), the earlier-9 orders are positive, and if \(z<i\) the early sum alone pays. For \(z\ge i\) keep \(P_1+B_1\) minus only the negative later-9 contributions at \(i=1\). L6 gives \(34087118944+1585662432\) to pay the four debts \(13382742856,9866040856,6349338856,2832636856\), leaving \(3242021952\). L8 gives \(48913826688+31943946216\) to pay \(11236000928,2750494928\); the total gain is at least \(48913826688\). This uses only the bare conditional formulas and a fixed short boundary arithmetic, with all donations confined to genuine disjoint groups.

In (ii), if 6 is actually late then 9 is genuinely later than 6 in the head order, so the only possible late head order is \(69\). Its bare contribution is \(3529806464\) for L6; for L8 the bare \(-3624170768\) is outweighed by the mandatory absolute-rank shift \(3000\cdot44(365+38223)=5093616000\). If 6 is early, use (i). In (iii), actual late 5 forces late 8. With 9 early, the true \(58\) group has bare \((q,n)=(13098604848,33)\) or \((16763589840,30)\), with positive true rank shifts. With 9 late, only \(958,598,589\) occur; the first two bare sums are positive, and the only residual negative is L8's \(589\) with all three exterior shifts 1, of size \(299345968\). With \(g_9\ge2\) it is positive. The fixed same-5/8 early-9 group is an actual single-use supply (9 waits for neither 5 nor 8) and dominates that debt; if 5 is early, apply (i).

Two complete L8 controls show why these are not claimed as complete-row paper proofs. On the true masks \((0,0,1,1,3,7,15,31,47,39,511,1535,3583,7679)\), hold the physical exterior word: only 4 late among the first six gives \((48,-45551272656)\); only 5 late gives \((252,141444826056)\); the actual \(45/54\) sum gives \((54,-31175116488)\). The whole held word has \((1834,310443979352)\). The true model has width 4, degree 9 and \(Z=3610\). On \((0,0,1,1,3,7,15,31,47,55,223,95,1279)\), an actual 8-first-late-hole group is \((1206,-3754328232)\); the same complete exterior word has \((2752,232744611056)\), and the full true width-four degree-seven model has \(Z=25036\). The \(h\)-profile of that held word is \((0,0,0,1,0,0,1,1,4)\). They are genuine negative partial groups, not negative full scores or failures of the paper's overall statement. Neither original row is upgraded by these subdomains; see §11 for the later complete structured-finite L8 route. Zero native keys and no B.6 change.

## 5. L144: six signed support coefficients instead of 374 variable-length leaves

This **reduces a dependency of the existing finite L144 replacement** in §3. It does not reclassify L144 as paper, change the 93/148 count, alter any native catalogue, or affect L142's 1,388 leaves. The old 374 leaves for L144 remain a reproducibility record; they are not used for the following lower bound. The original true gates and the **fixed coefficient certificate that the complete original-law expansion has only the six indicated negative support strings** still carry proof weight.

Use the same real support runs and the Newton expansion of §3. A support string records the actual support masks of its distinguished exterior labels, in their true order. Absent supports have length zero. The joint terms on supports 447 and 511, with \(a=z_{447}, b=z_{511}\), are exactly
\[
 P(a,b)=74490461008-224087888a-11763346744b
 +73799398856\binom a2+42272496000\binom b2+63732850856\,ab.
\]
For nonnegative integer \(z\), use \(z\le[z>0]+\binom z2\), paying each axis's quadratic part on that axis. The remaining possible debt is at most \(11763346744+224087888\,ab\): when both axes occur it covers the smaller additional loss by the true cross coefficient, and when not both occur it uses the larger single debt. Thus the constant is used once and \(P(a,b)\ge62727114264\). A single true outside mask 511 attains this value with 1,248 original words, in the same four-support certificate domain rather than in the complete strict A.6 domain (cf. §3).

The four remaining negative coefficients have disjoint intercept and second-degree donors in the actual supported-string expansion. In the table, multiply the one-axis bracket \(c_0-c_1z+c_2\binom z2\) by the product of the listed common lengths. A missing common support thus contributes zero, with no imaginary new word.

| Negative support string | Common support lengths | Axis \(z\) | \(c_0,c_1,c_2\) |
|---|---|---|---|
| \((55,63,639,767)\) | \(z_{63}z_{639}z_{767}\) | \(z_{55}\) | \(17677679792,762234496,3945555944\) |
| \((319,895)\) | \(z_{895}\) | \(z_{319}\) | \(49640737968,382727592,16780131616\) |
| \((23,319,895)\) | \(z_{23}z_{895}\) | \(z_{319}\) | \(159942628592,4117447584,38321086864\) |
| \((39,319,895)\) | \(z_{39}z_{895}\) | \(z_{319}\) | \(144512613672,2813457616,33626345816\) |

Each uses \(z\le1+\binom z2\), since \(c_0\ge c_1,\ c_2\ge c_1\). All eighteen terms (six in the joint bracket and three per remaining row) have distinct full support strings. Their coefficients were independently reconstructed from the real absolute-rank ideal/outer-pointer recurrence by integer differences; they are not inferred from sampled \(z_s\). This pays the six known negative strings with six fixed length inequalities. No claim is made about additional branch shortcuts based on a leading 39 support.

**An independent nine-point Hall obstruction, not a new negative row.** In the L8 head \((0,0,1,1,3,7,15,31,47)\) append the true chain with complete predecessor masks \((19,607,1791)\); the accumulated head supports are \(19,95,255\). The model has true width four, degree six, \(Z=5404\) and complete original score \(552216395312>0\). The genuine first-cut ideal 23 has 285 restorations of score \(-376677659520\). If two first-cut ideals are neighbors when either is obtained from the other by a single principal-ideal addition or principal-filter deletion, the positive actual neighbors \(31,95,159,223,319\) have scores
\[
 169722129168,\quad17495881104,\quad89698648536,\quad37716202160,\quad53879764032 .
\]
Their sum \(368512625000\) is short by \(8165034520\). In particular the neighbor 223 is reached **in reverse** (delete the upset of real label 4 from 223 to get 23); a directed-forward-only bound would omit it and owe \(45881236680\). Negative neighbors 19 and 55 do not supply anything; 2,5,7 have no admitted restorations. This is a true obstruction to that local Hall payment rule at a fixed genuine head and fixed exterior word, even with the undirected neighborhood, not a counterexample under all the original mean-rank entrance assumptions: the first exterior label has original rank sum 39872, strictly earlier in mean rank than physical head 9's 54177. The complete original score stays positive and L8 is not given a complete replacement. No catalogue count changes.

## 6. L8 late-4 domain: two-stage paper family, general fixed-coefficient certificate, and real neighborhood limits

All scores here use the frozen original L8 arithmetic. In particular the fifth rank cap in thousandths is **6524**, yielding constant \(-3185418472\), not a one-unit-wider cap (which would change each raw score by 1095). The true head is \((0,0,1,1,3,7,15,31,47)\). We keep the genuine D9 exterior support gates and the original meanings of complete exterior word and earliest cutoffs. Neither supplement below is an L8 full-row replacement; see §11 for the later acceptance.

### Six disjoint cutoff accounts

Fix a complete true exterior word with \(h_4>0\), and let \(I\) be the actual head ideal just before its first exterior label. The true external cut meets support 19 or 39 (it waits for 5 or 6 when it does not wait for 4). If 3 is actually late, its cuts are \(19,27\) and \(h_6>0\); if 5 is actually late, its cuts are \(39,47,111,303,367\) and \(h_6=0\) with 3 and 6 early. The two latenesses cannot coincide. Even if a cutoff permits late 3 or 5, an actual early restoration of that label is assigned to the early accounts, not those late slices.

When 3 and 5 are both actually early and \(h_6>0\), take these three mutually exclusive groups of genuine first cuts:
\[
 \mathcal A=\{23,31,95,159,223,319,511\},\qquad
 \mathcal B=\{55,63,127,191,383\},\qquad
 \mathcal C=\{255,447\}.
\]
When 3 and 5 are early and \(h_6=0\), use **instead** \(\mathcal D=\{55,63,127,191,255,319,383,447,511\}\). The actual late-3 and late-5 accounts are respectively \(\mathcal E=\{19,27\}\) and \(\mathcal F=\{39,47,111,303,367\}\), as above. Across the modes these exhaust the 21 possible true cuts. In the actual exterior word only the corresponding groups are used: the first three and \(\mathcal D\) are alternatives, even where the cut codes overlap. The earlier all-first-six-early supplies such as 511, 383 and 447 are already in these accounts. One may not use them again as separate supplies or assign the same real restoration independently to different first-blocker arguments.

### Two actual cutoff stages, paper

Assume the exact first support is 23 and
\[
 (h_1,\ldots,h_9)=(0,0,0,u,0,z,u,z,z),\qquad 1\le u\le z\le5.
\]
The accumulated true supports on the first \(z\) exterior labels are \(23\) for \(u\) labels then \(95\) for \(z-u\) labels. A further suffix is forced late in this fixed word after the actual requirements of its prefix; no true universal order relation is inferred for later labels elsewhere. Use only \(\mathcal A,\mathcal B,\mathcal C\). Set \(t=u-1,\ s=z-u\). In each actual first cut and bare late-label order \(\sigma\), compute its head count and its original score before external rank shifts, as in §4. Allocate the actual ordered late suffix to the two true intervals, allowing each named point only up to its own cutoff and preserving all genuine orders in a common hole. For \(m\) fixed ordered labels in an interval of \(L\) holes the count and the sum of the \(j\)-th hole over the choices are
\[
 T=\binom{L+m-1}{m},\qquad (1-j)T+j\binom{L+m}{m+1}.
\]
Indeed shift the \(j\)-th weakly ordered choice by \(j-1\) into a strictly increasing subset and use the symmetry of its \(m+1\) gaps. For the later interval add its real offset \(uT\). Multiply by the actual absolute-rank weight of the corresponding label; the head comparisons retain their original named order. The three grouped bare suffix populations are \(40,17,2\).

The following short coefficient certificate in \(\binom ti\binom sj\) displays the full nonzero rows, with \(i\) increasing down each group and \(j\) increasing within a row; trailing zeros are omitted. It follows by the displayed hole identity and bare original head count/score, without a test over each \((u,z)\).

~~~text
A:
80632062616 -8406994696 124303057296 144439946616 45486798000
37029983720 -8685374704 163251889800 126795683352 25992456000
77255208496 94428435024 142353775224 54588094920 4641510000
240785975088 196573185936 89059844120 12821640000
329316258648 138339863320 23399175000
196041152520 34004085000
44636370000

B:
70045353712 67659792264 74294370112 44106084000
141658402848 33091263576 54116523968 18406476000
168893741384 66289650280 26396656448 2778336000
154255583592 46766810896 7461456000
73855147344 12162096000
16880256000

C:
23232300952 769972568 20755089000
44100174952 20755089000
20867874000
~~~

Only \(\mathcal A\)'s coefficients of \(s\) and \(ts\) are negative. Since \(s\le4\), its own constant and first \(t\) term pay both losses, giving at least \(47004083832+2288484904t>0\), without taking any \(\mathcal B,\mathcal C\) supply. The latter are separately nonnegative apart from their positive constants. The total is at least \(140281738496+2288484904t\). These fixed arithmetic identities are a paper payment for this two-stage family, not a retirement of all late-4 coefficient checks.

### All late-4 cutoffs: fixed-coefficient F subdomain

For the six true accounts above, sort only the eligible named late cutoffs (with ties allowed) along an order respecting the corresponding true head comparabilities. The four active sets are \((4,6,7,8,9)\), \((4,7,8,9)\), \((3,4,6,7,8,9)\), and \((4,5,7,8,9)\), with respectively \(18,6,30,18\) legal orders. The first 18 orders are used separately for each of \(\mathcal A,\mathcal B,\mathcal C\); thus 72 orders give 108 distinct account/order evaluations, not 108 original rows. Write the first real interval's length \(1+t_1\) and the rest \(t_j\ge0\), so \(\sum t_j\le5\) under the actual D9 caps. The zero length represents a true tied cutoff, not a missing real restoration.

Reproduce the exact coefficients \(C_\alpha\) of each account in \(\prod_i\binom{t_i}{\alpha_i}\) by summing actual allowed weak hole sequences for each bare head order and first cut. The score is its bare original \(q_\sigma\) plus the true absolute rank shifts. One implementation uses the interval count and moment above, Vandermonde and \(t\binom tj=j\binom tj+(j+1)\binom t{j+1}\); an independent implementation extracts each sign using the forward difference \(\sum_{\gamma\le\alpha}(-1)^{|\alpha|-|\gamma|}\binom{\alpha}{\gamma}F(\gamma)\) for the same true aggregate function. Terms of degree 6 or 7 vanish on the domain. Put \(t_0=5-\sum_{i\ge1}t_i\). For \(|\alpha|\le4\), multiplying the Newton term by \(5-|\alpha|\) is the count of ways of extending its already chosen \(|\alpha|\) labels to four in a five-element pool. Equivalently,
\[
 (5-|\alpha|)\prod_{i\ge1}\binom{t_i}{\alpha_i}
 =\sum_{\substack{|\beta|=4\\ \beta\ge(0,\alpha)}}
 \binom{\beta}{(0,\alpha)}\prod_{i\ge0}\binom{t_i}{\beta_i}.
\]
Use this to raise all lower degrees to four and clear denominators with 60. The minima of the exact resulting coefficients in the six accounts \(\mathcal A,\mathcal B,\mathcal C,\mathcal D,\mathcal E,\mathcal F\) are \(425424231152,260197180224,278787611424,1863168663768,1323142960320,1204746675456\), over 15,792 fourth-degree entries. There are 16,968 fifth-degree entries, with minimum 0. At a real vector the quartic basis weights sum to \(\binom54=5\), so at least one strictly positive contribution occurs, and the fifth-degree part cannot subtract. This is the separately audited **structured finite** result on the full \(h_4>0\) subdomain; it is not a paper proof of the whole L8 row.

### Two additional true neighborhood controls, distinguished by direction and entrance

For an actual cut \(I\), distinguish (a) one directed operation adding a principal down-set or removing a principal up-set from \(I\), and (b) the undirected neighborhood, which also counts cuts that reach \(I\) by one such operation. These differ even over a true fixed exterior word.

- Append \((23,255,511)\) to the same head. Those are three incomparable actual outer labels, with true width four, degree seven, \(Z=7027\) and increasing physical mean ranks. Fix the true exterior word \((10,11,12)\) in one-based names. It has 2,698 restorations of original score \(114677899544\). The cut 23 has \(130\) words of score \(-168034006360\); its positive directed neighbors \(31,159,319\) sum to \(167961680280\), short by \(72326080\). The other directed cuts 55 and 95 have negative scores. But the genuine \(\mathbf{223}\) has score \(7984326464>0\) and reaches 23 by deleting the true principal up-set of head 4. Including it makes the undirected positive budget larger than the debt by \(7912000384\). Thus this is **only a directed** countercontrol. The original strict reverse condition also fails (e.g. \(N(4\prec3)=2794>7027/3\)).
- For an actual **undirected** obstruction with a mean-ranked head, append \((23,639,1791,447,4543,12735,511)\), all complete true predecessor masks. The full order has \(224134\) words and strictly increasing true mean ranks after ordering the exterior by their original means, with the printed nine head names in their original positions. In the fixed physical exterior word \((10,11,12,13,14,15,16)\), there are 4,483 words of total original score \(174323198024>0\). The genuine cut 23 gives \(240\) words of score \(-313758818280\); the genuine positive undirected neighboring cuts \(31,95,159,223,319\) have scores \(144681460632,17398584008,64902729528,19544643696,53879764032\). The total \(300407181896\) is short by \(13351636384\); it **includes** the real reverse-only 223. Cut 55 remains negative. This is a genuine geometric and mean-order obstruction, not a complete strict entrance counterexample: \(N(4\prec3)=86985>224134/3\), and the actual rank gap from the ninth head to the first exterior point is only \(2595/224134\). The earlier 12-point undirected obstruction of §5 has no correct full mean-rank labeling and is a separate example.

This section does not accept a full L8 row. See §11 for the later structured-finite acceptance. Neither native D9 nor B.6 changes.

## 7. L144 high-degree coefficients: a direct insertion proof, and the degree-one check

This replaces the degree-7 and degree-8 part of the fixed negative-support completeness check in §5 by paper. Degrees \(\ge9\) cannot occur. The degree-one calculation below is a fixed, independently reconstructed **26-cut** integer check, not a paper replacement. The degree-2 through degree-6 interval procedure is a separate candidate for compressing the remaining fixed check; it is not accepted here as a full replacement. L144 remains **F**, its historically retired 374 variable-length Pascal leaves remain retired, this step does not change the aggregate count, and neither D9 native accounting nor B.6 changes.

Keep the original L144 head, all four true gates of §3, and the true absolute-rank score. Its common head rank weight is \(e=1581000\), the extra rank weight of real label 10 is \(D=106257000\), and the score constant is \(-3260229632\). The frozen caps, including \(C_5=6524\), are unchanged. Fix a genuine bare head word \(\pi\), its full source score \(K_\pi\), and the real head rank \(r_{10}\) of 10. The suffix-rank weight of the gap after \(p\) head elements is
\[
 W_\pi(p)=e(10-p)+D[p<r_{10}].
\]
All admissible nonterminal gaps have \(3\le p\le9\) since any one of the true gates needs at least three core names; the terminal gap has zero rank weight.

For an ordered support string \(M_1,\ldots,M_d\), let \(r_\pi(M_i)\) be the earliest true gap containing its entire support. The exact coefficient is a sum of two kinds of weighted choices. For strictly increasing gaps \(p_1<\cdots<p_d\) with \(p_i\ge r_\pi(M_i)\), use \(K_\pi+\sum_iW_\pi(p_i)\). Also permit exactly one equality \(p_i=p_{i+1}\) in an otherwise strict gap string, under the same true release constraints, with weight \(W_\pi(p_i)\) alone. The first kind marks the last exterior label in each occupied nonterminal gap. For extra rank, mark the actual contributing exterior label as well, identifying it with the gap's last label when they agree. If they differ the earlier marked label contributes the extra weight and the later is the actual last label. This gives precisely the two kinds above, with the rest recovering in their actual order; the linear rank score admits just one such extra mark. This is the physical marked-slot interpretation of the binomial coefficients, not a modification of the frozen original score.

For \(d=8\) the strict choices are impossible, so only nonnegative extra-mark weight remains; for \(d\ge9\) both kinds are impossible. For \(d=7\) the only possible strict choice at each \(\pi\) is \(3,\ldots,9\). If present, delete its \(j\)-th gap and duplicate its \(i\)-th gap for each \(j<i\). Redistributing the original ordered support string across the new slots only delays marks, so each choice meets the actual support requirements. The missing gap and the duplicate gap determine \((j,i)\), hence these are disjoint donations to this one strictly occupied choice. The sum with these same-hole donations is at least
\[
 K_\pi+\sum_{i=1}^7 i\,W_\pi(i+2).
\]
Since \(D(10)=[7]\), \(r_{10}=8,9,10\). If \(r_{10}=8\), the true \(10\prec9\) hit earns \(826353000\); if \(r_{10}=9\), either that hit holds, or 8 is last and the true \(9\prec8\) hit earns \(619965000\). Dropping all other positive inverse-comparison rewards gives the three lower bounds
\[
 -3260229632 +139e+
 D\!\left(r_{10}+\frac{(r_{10}-3)(r_{10}-2)}{2}\right)
 +\begin{cases}826353000&r_{10}=8,\\619965000&r_{10}=9,\\0&r_{10}=10,\end{cases}
 \quad=\quad 229793368,\ 767204368,\ 997295368.
\]
A bare word without the strict choice has only nonnegative donations of its own. No degree-7 or degree-8 sign table is therefore needed.

At degree one, let \(P_I\) count **original scores**, not words, of the restorations that place one exterior marker exactly at the true nonterminal ideal \(I\). The coefficient of a true support \(M\) is \(\sum_{I\supseteq M}P_I\). To rebuild, enumerate the 856 true bare orders of the frozen ten-name head, accumulate \(K_\pi+W_\pi(p)\) at each real nonterminal prefix ideal containing a gate, and sum upward. The only negatives are \([447]=11539258856-11763346744=-224087888\), because 511 is its only strict nonterminal upper ideal, and \([511]=-11763346744\). Counts of actual supports, and smallest other coefficient, by support size are:

| Support size | Actual supports | Negative | Smallest remaining coefficient |
|---:|---:|---:|---:|
| 3 | 3 | 0 | 673692816720 |
| 4 | 4 | 0 | 294384753296 |
| 5 | 4 | 0 | 300172679360 |
| 6 | 4 | 0 | 234391047336 |
| 7 | 4 | 0 | 79435251512 |
| 8 | 4 | 1 | 58030415808 |
| 9 | 3 | 1 | 49640737968 |

**Remaining fixed-check boundary.** The same slot formula yields a valid grouped lower bound for \(2\le d\le6\). For \(L_i\subseteq M_i\subseteq U_i\), positive strict choices and nonnegative same-hole marks satisfying \(U\) certainly survive at \(M\), and all negative strict choices at \(M\) are contained among those meeting \(L\). Thus the coefficient at any \(M\) is at least \(\sum_\pi(P_\pi(U)-N_\pi(L))\), where \(P_\pi\) aggregates the positive contributions and \(N_\pi\) is the absolute value of the negative strict part. When \(L=U\) this is the exact coefficient. The proposed complete interval split (36,574 intervals / 5,106 exact singleton checks) is not independently signed in full here. The four known higher negative strings and their payments remain as in §5, and the corresponding completeness obligation is retained.

## 8. L6 first true support 47: two different opening groups

These are further **conditional subdomains** of the exact L6 score in §4. They do not replace the whole row, and they do not close the whole first-support-47 case. A separate signed one-sided deletion argument below adds \(h_7<h_5\) for \(12/21\). Use the frozen nine-head \((0,0,1,1,3,7,15,31,39)\), cap \(C_5=6524\), score constant \(-2512398944\), the frozen inverse terms and **absolute** ranks. For the held complete true exterior word the first point has exact full support \(47=\{1,2,3,4,6\}\). Its five predecessors must be early; hence only \(5,7,8,9\) may come after the first exterior point, with true cutoffs
\[
 1\le h_5\le4,\quad 1\le h_7\le5,\quad 1\le h_8\le6,\quad 1\le h_9\le5,\quad h_5\le h_8 .
\]
The equality \(h_5=h_7\) means a shared first true successor in this fixed word, or neither has one. The edge \(5<8\) remains a real same-hole order constraint as well as a cutoff inequality.

The possible two-label openings are \(12,21,13,14\). For \(13/14\), swapping 3 and 4 is legal from every \(14\) word, and from a \(13\) word exactly when 4 precedes 6. In \(12\), the corresponding \(3\prec4\) and \(4\prec3\) words pair except for \(3\prec6\prec4\), and the \(21\) result is identical by the actual swap of the first two minima which preserves the score. Neither later exterior labels nor 7 or 8 can intrude between the old positions in a harmful way: 7 and 8 wait for both 3 and 4, and the fixed first exterior point waits for both. The original \(4\prec3\) reward is \(3000(527032)\) and a 5 in the crossed interval can cost at most \(3000(400539)\). Thus every paired forward swap raises the score by at least \(379479000\); the unmatched \(6\)-first groups still require their actual signed mass.

For a fixed original naked head word and early ideal, name the actual late suffix \(\sigma\). There are 35 possible naked suffixes, **including the empty suffix**, by length \(1,3,7,12,12\). (The nonempty count is 34.) A consecutive segment of \(L\) true gaps used by \(m\) suffix labels in their own given order has
\[
 T=\binom{L+m-1}{m},\qquad
 R_j=(1-j)T+j\binom{L+m}{m+1}
\]
restorations and sum of gap numbers for the \(j\)-th label. These come from turning weakly increasing gaps into \(m\) strict positions by adding \(j-1\); a segment starting after \(B\) previous exterior points adds \(BT\) to the rank increment sum. Multiply by the other segments' actual counts, and apply \(3000a_i\) to the resulting rank sums and the naked frozen score to the original count. Equal gaps do not erase different genuine head orders. Split the coefficients by the genuine unmatched group and the legal pair groups, not by artificial equal external weights.

### The \(13/14\) union, including different true cutoffs of 5 and 7

When \(u=h_5=h_7,\ v=h_8,\ z=h_9\), the three cutoff orders \(z\le u\le v,\ u\le z\le v,\ u\le v\le z\) have 43, 37, 37 nonzero fixed coefficients. The only negative term is \(-20828546592(z-v)\) in the last order. On \(1,d,\binom d2\), \(d=z-v\), the unmatched and legal-pair coefficients are
\[
 (3778726728,-5033710656,1140552000),\qquad
 (60134117360,-15794835936,6843312000).
\]
The sum \((63912844088,-20828546592,7983864000)\) gives the sharp lower bound \(25378796312\) at \(d=3\); both other orders keep the positive constant whole. This is a one-variable payment, not a check for each actual cutoff.

For different cutoffs the twelve orders permitted by \(h_5\le h_8\) use a fixed coefficient check of 90 nonzero entries per order. Write \(t_1\) for the first cutoff less one and \(t_2,t_3,t_4\) for the successive cutoff differences. Sort the cutoffs, and distribute consecutive pieces of a physical suffix \(\sigma\) to segments of lengths \(1+t_1,t_2,t_3,t_4\) subject to each actual release; apply the preceding \(T,R_j\). Expand \(\binom{t+c}{r}=\sum_a\binom ta\binom c{r-a}\) and \(t\binom ta=a\binom ta+(a+1)\binom t{a+1}\). This reconstructs the fixed coefficient check, not a table of true outer cutoffs. Orders \(5789,5879\) have the same negative linear term in \(t_4\) and \(-389505328t_2t_4\); the latter is paid by \(124072885248t_2\), since \(t_4\le4\). Order \(7589\) has only the linear term. These three retain the same quadratic coefficient \(7983864000\binom{t_4}{2}\). Order \(5897\) has only \(-1899055928t_3t_4\), paid by \(7690332776t_3\). Orders \(5798,5978,5987,7598,7958,9578,9587,9758\) have no negative coefficients. Each has constant \(63912844088\), so the same lower bound holds on the entire \(13/14\) union. The fixed symbolic sign check is still load-bearing in the different-window argument.

The true chain tail \((47,767,1791,3839)\) with its actual exterior order attains \(25378796312\): the two real matched sides give \(496,-329810589224\) and \(496,363090134776\) (count, score), the unmatched side \(210,-7900749240\). For the three mutually incomparable actual exterior points with complete masks \((47,127,255)\), the true poset has 12,071 words, width four, degree seven and strict mean-rank ordering of the named heads. On the fixed physical exterior order the unmatched \(13\) group still has 264 words of total \(-17253324216\). Among true fixed bottom \(\texttt{1324789ABC}\) (outer labels \(A,B,C\)) the four real unmatched scores are \(-825402944,-803814944,-803814944,397802056\), of sum \(-2035230776\). Thus the unmatched group cannot always pay itself: do not drop the legal exchange donors. This control does not satisfy the full source A.6/A.7 gates: \(N(4\prec3)=4722>12071/3\) and the actual rank spacing \(h_6-h_5=5167/12071\) (here the \(h\)'s denote mean ranks, not cutoffs) is too small.

### The \(12/21\) union, only for a common true cutoff of 5 and 7

Keep \(u=h_5=h_7,\ v=h_8,\ z=h_9\). For \(12\), use the same three true cutoff orders and \(43,37,37\) nonzero fixed coefficients; the only negative term is now \(-3293995272(z-v)\) in the last order. The actual unmatched and legal-pair coefficients for \(1,d,\binom d2\) are
\[
 (-4889300592,-7951687320,1425690000),\qquad
 (77215380400,4657692048,5132484000).
\]
Their sum is \((72326079808,-3293995272,6558174000)\). The quadratic takes its minimum at \(d=1\), because the successive difference is \(-3293995272+6558174000d\); this gives \(69032084536\) for each of \(12,21\), and \(138064169072\) in the union. The first actual late hole supplies the constant once. This neutralizes all actual common-window lengths without testing each one, but the three small fixed coefficient checks still carry the sign assertion.

The complete masks \((47,767,511)\) with that **fixed** exterior word, \(u=v=1,z=2\), yield exactly \(706\) original \(12\) restorations with the sharp score \(69032084536\) in a true width-four degree-six model (4,587 complete original extensions). They split as \(198,-12840987912\) and a legal pair of groups \(254,-128620613776\), \(254,210493686224\). The true chain \((47,639,1791)\) supplies the separate \(12\) calibration of 1,156 words and \(111572529736\), using the frozen \(6524\) not a sensitivity value. These sharp conclusions are about the specified fixed-word geometric domain, not necessarily the strict upstream A.6/A.7 entrance.

At this point only the common-window \(12/21\) group has been used; a genuine one-sided reduction below extends it.

### One-sided deadline reduction for L6/L8: 7 waits for an earlier exterior point

Use first true support 47 and fixed opening \(12\) or \(21\). If \(h_7<h_5\), shorten \(5\)'s cutoff from \(k\) to \(k-1\) while \(h_7<k\), adding the true comparison \(5<e_k\) to the fixed complete exterior word. The deleted original words are precisely those with 5 in genuine exterior gap \(k\ge2\). The relation \(5<8\) gives 8's true gap \(\ell\ge k\), retaining the correct order in a shared gap. If 7 comes late its own true gap \(i\le h_7<k\). Now fix the gaps of 5,8, and 7 when late, and sum the early orders and all genuine positions of 9. This conditions less than fixing a particular full remainder word after deletion, but more than mixing different exterior words.

If 7 is early the possible late suffixes \(58,589,598,958\) have L6 naked sums \((2990619504,615145280,3199885280,2970280280)\) and L8 sums \((3821891224,-1005422360,3666432640,3098562640)\). L8 has only \(-1005422360\) for \(589\) (five naked words); the real added rank of 9 in gap \(\ge k\) pays \(3000\cdot5\cdot38223\cdot2=1146690000\) or more. If 7 is late, the two fixed naked rank-score columns are:
| Late suffix | L6 naked score | L8 naked score |
|---|---:|---:|
| 758 | 20339224 | 723328584 |
| 9758 | 444969168 | 723328584 |
| 7958 | 582732168 | 1064050584 |
| 7598 | 720495168 | 1404772584 |
| 7589 | −830348832 | −1398340416 |

For the last four suffixes the early real orders after \(12\) are \(346,364,436\), since the early ideal is exactly 47. If the only bad order \(7589\) occurs, 9 can actually occupy all holes \(1,\ldots,\ell\) before 8 and also the other side of 7 and of 5 in their holes. If \(k=\ell\) the latter extra order is between the true \(5<8\); no forbidden permutation is used. Thus at least \(\ell+2\ge4\) positive slots pay for at most \(h_9-\ell+1\) negative slots. The three naked orders receive \(142569000\) (L6) or \(344007000\) (L8) for each extra gap of 9. With \(h_9\le5,6\) the respective payments are at least \(4(587538168-545210832)=169309344\) and \(4(1067335584)-5(710326416)=717710256\), without the early-9 positive credit. A fixed 7/5/8 group pays itself once. For a true finer control L6 tail \((47,623,1791)\) has 3,970 complete extensions; a fixed full bottom word after deleting 5,7 has two such deleted restores of scores \(-702360944,-700758944\), although the whole actual exterior deletion group has \(56\) words and \(18390427136\) positive. That is a boundary of the finer payment, not a counterexample under all original A.6 and A.7 assumptions.

The new comparison does not change the complete exterior word or 7's true first deadline (7 is not a predecessor of 5). The first support 47 is preserved as \(k\ge2\). Distinct decrements remove disjoint original groups, by the actual gap of 5. At the end the first true successor of 5 is precisely the exterior point already waiting first for 7. Therefore L6 \(12/21\) with \(h_7<h_5\) reduces to the signed common-window lower bound above. For L8 this is a strictly positive signed deletion result, not a new common-window total bound. The other direction \(h_5<h_7\) (advancing 7) remains open, and the separate mixed-difference finite check with first support merely containing 4 is not admitted in this section. This step does not accept either full source row; see §11 for the later full L8 acceptance. Native/B.6 grades are unchanged.

## 9. L144 degrees 3–6: classify true first blockers before doing any sign sum

This is a partial retirement of the fixed coefficient completeness check discussed in §§5 and 7, not a new complete row or a change to the earlier 374-variable-leaf retirement. Keep the original coefficient meaning, rank weights \(e=1581000,\ D=106257000\), constant \(-3260229632\), cap \(C_5=6524\), genuine four gates, and separation between strict marked gaps and a pure nonnegative same-hole rank mark.

**Positive exchange.** In a strict marked restoration hold the marked gaps and swap 3,4; their real predecessors are the same. When legal, the swap preserves all other rank/weighted comparison terms except \(4\prec3\), and yields an inverse pair. If \(J\) denotes their common non-\(43\) comparison reward, their exact score sum is
\[
 2\{e\sum_{i=1}^9 f_i+(e+D)f_{10}+J\}-2952811264 .
\]
For \(10\prec9\) use its reward, for \(9\prec10\prec8\) use \(9\prec8\). The two pair bounds may conservatively be taken as 567589574 and 370489574. Otherwise 10 is last among the core; three genuinely distinct first gaps push at least \((2,1,0)\) non-10 core labels respectively, so \(f_{10}\ge13\) and \(\sum_{i=1}^9 f_i\ge48\). That gives the conservative positive sum 2749574. Any unpaired \(4\prec3\) word is already positive from its one frozen \(43\) reward. Degree two does not use this positivity; actual two-gap pairs can have negative sum.

**First blocker 6 or exterior.** In \(3\prec4\) the earliest true obstruction to the swap is either 6 or an actual exterior marker requiring 3 and not yet having 4. For a nested true support string \(M_1\subseteq\cdots\subseteq M_d\), set \(M_i^+=M_i\cup39\) when its bit set meets \(\{3,4\}\) (physical one-based), and \(M_i^+=M_i\) otherwise. Then a true strict word with first blocker 6 exists exactly when
\[
 |M_i^+|\le9-d+i\quad(1\le i\le d).
\]
Indeed in the auxiliary count order require \(3<6<4\) and ensure all markers requiring 3 occur after 6. Any marker requiring 4 already requires 6 in this auxiliary order; the nested \(M_i^+\) are exactly the necessary true ideals. The latest strict gap is 9. Conversely extend the nested true ideals and put each marker in the least available gap \(\max(|M_i^+|,p_{i-1}+1)\), which by the displayed bound is at most \(9-d+i\). These are actual original restorations selected by the auxiliary relations, not rescored words.

An exterior first blocker is instead forced into exactly core support 23 and gap 4: it requires 3 and passes before either 4 or 6, so the four original gates force 5 and thus all \(\{1,2,3,5\}\). The only possible earlier strict gap is 3 with mask 19. For ordinarily strict-feasible strings, the exterior blocker exists exactly if \(M_1=23\) or the first two supports are \(19,23\), since those placements leave room for the true nested remainder. No assertion that these are the only *negative full coefficients* follows from either existence test.

For a 6-first strict restoration the common-rank part is at most \(e(55+7+6+5+4+3+2)=129642000\), and \(4\prec3\) is absent. If the core rank of 10 is 8, 9 without \(6\prec5\), 9 with \(6\prec5\), or 10, respectively, the absolute bounds on \(f_{10}\) are \(13,15,14,16\). The third uses that 5 is late after 6 and the first strict gap cannot be earlier than 4. The original reverse-hit caps in those same cases are \(1724967000,1261668000,1540317000,1333929000\) (from the two successive tail directions and whether the \(65\) term can enter). The resulting whole word scores are strictly negative, bounded above respectively by \(-24279632,-275064632,-102672632,-96546632\). A first external blocker requires \(5\prec6\), so the applicable bounds without \(65\) also make that strict component negative. Pure same-hole rank-extension terms remain nonnegative and are counted separately.

Use ordinary strict feasibility \(|M_i|\le9-d+i\), the two blocker tests, and the usual recursive addition of a next containing allowed ideal to count true support strings. The state for this count need retain only the latest support and the blocker flags; no signed score at a variable cutoff is evaluated in the following counts.

| Degree | Strictly feasible | Neither blocker | Exterior only | 6 only | Both |
|---:|---:|---:|---:|---:|---:|
| 3 | 1239 | 7 | 0 | 1112 | 120 |
| 4 | 4147 | 139 | 7 | 3545 | 456 |
| 5 | 10114 | 1719 | 111 | 7178 | 1106 |
| 6 | 18130 | 12848 | 1533 | 2996 | 753 |
| Total | 33630 | **14713** | 1651 | 14831 | 2435 |

The 14,713 with neither blocker need no sign test: the strict part consists of positive pairs and positive unpaired reverse words, and same-hole rank additions are nonnegative. The other 18,917 contain at least one negative **strict component** and were left for compensated full-coefficient completeness at this stage. See the later six-mark replacement in §12 for the current residual old-call count. As a calibration (not a replacement for this remaining check), the true decompositions into positive strict, 6-blocked strict, exterior-blocked strict and same-hole terms for the already identified negative supports are:
- \(23,319,895:\ (126449385360,-100888365824,-47943067120,18264600000)\);
- \(39,319,895:\ (119225068960,-140200361576,0,18161835000)\);
- \(55,63,639,767:\ (15626533568,-30868892064,0,14480124000)\).

It is not enough to rearrange only within a fixed first blocker. For the actual tail \((39,1063,3111)\) on H144 (a real chain with cumulative head support 39), the whole true word count is 33,304 and score \(3506708423872>0\). The fixed real bottom word after deleting 5,6, \((1,2,3,g_1,4,g_2,7,g_3,8,9,10)\), gives eight allowed 6-first restores of total \(-12497570056\). The entire 6-first strict block has 2,400 true words and \(-2288411776800\); the corresponding double marking has 3,900 restores of extra rank score \(382968420000\), so the net is \(-1905443356800\). The strict marks' rank increase is already in the strict words, not added again. This opposes within-blocker payment in the genuine fixed outside word, not the full A.6/A.7 mean-rank source (e.g. \(N(4\prec3)=11192>33304/3\)). Degrees 2–6 are not certified in full by this classification itself; in particular the open interval-split audit in §7 is not being silently substituted. L144 stays F, with all catalogue counts unchanged.

## 10. L6/L8 first true support 15: tighten either later deadline in the signed subdomain

This is **not** the support-47 case of §8. Work with the same frozen L6/L8 scores, cap \(C_5=6524\), and the true fixed opening \(12\) or \(21\). Require that the first actual exterior point has exact full support \(15=\{1,2,3,4\}\), and that the **earlier** true first exterior successor of 5,7 actually waits for 6. For each fixed complete original exterior word, move the later cutoff in by one; the removed words are exactly those in which that later-release head name has \(k\) actual exterior labels before it, where \(k\) is its old cutoff, including the virtual no-successor deadline. The signed lower bounds below are for each one-step deleted \(12\) group; \(21\) has the same score by the real initial swap. They do not assert the positivity of a common-window total or of a full L6/L8 row.

| Original row | 5 first, tighten 7 | 7 first, tighten 5 |
|---|---:|---:|
| L6 | 30457470536 | 14669675792 |
| L8 | 69872481864 | 19098885840 |

The actual constraints are \(1\le h_6\le h_5<h_7\) in the first direction and \(1\le h_6\le h_7<h_5\) in the second, with \(h_5\le h_8,\ h_6\le h_9\) in both. The edge \(5<8\) remains a true condition within shared gaps. Delete the exterior names: the two heads have 149 and 138 real naked \(12\) orders. Within each naked suffix use its original signed score and add the actual rank shifts \(3000\sum_i a_i g_i\), using \((534,15841)\) or \((365,38223)\) for the ordinary/9 weights. No rank recentering is done.

To reproduce the fixed coefficient check, sort the five actual deadlines \(h_5,\ldots,h_9\), putting the late target before every other name tied to its cutoff. Cut the positive gap range at those deadlines. The first segment and the segment ending at the target have length \(x_i+1\), while all others have length \(x_i\); the two required ones come from the first positive hole and from the strict difference to the earlier deadline. Separate the last hole of the target segment and force the target to it. For every contiguous segment of the actual ordered suffix, use \(T,R_j\) from §8 on its real length; the target gap can still genuinely contain other names in their own orders. Expand the exact sum in \(\prod_i\binom{x_i}{\alpha_i}\) (total degree at most five), equivalently using the corresponding fixed finite differences at zero. This is a fixed coefficient check over a few chambers, not an enumeration of actual outside-word lengths.

For tightening 7 the possible eight ordered chambers have these exact constants and all negative coefficients (indices give exponents in the binomial basis); L8 has no negative coefficient.

| Order(s) | L6 constant | L6 negative coefficients | L8 constant |
|---|---:|---|---:|
| 65789 | 70453512176 | \(00001:-3259748008,\ 00010:-2509311384,\ 00011:-2976395600\) | 228127750944 |
| 65798 | 70453512176 | \(00010:-2509311384\) | 228127750944 |
| 65879 | 30616587728 | none | 106857586056 |
| 65897 | 32255826344 | \(00010:-1798355808\) | 69872481864 |
| 65978, 69578 | 63267240392 | none | 130927362552 |
| 65987, 69587 | 32255826344 | none | 69872481864 |

For the first two L6 orders, \(x_4+x_5\le4\) and \(x_4x_5\le4\) give remaining amounts at least \(45508937744,60416266640\). In 65897 retain the genuine \(00020\) coefficient \(2891439000\); combined with the one linear cost its integer minimum is attained at \(x_4=1\) and gives the first bound in the table of conclusions. For tightening 5 the four chambers are \(67589,67598,67958,69758\); all coefficients are nonnegative. Their constants are \(40772624144,40772624144,14669675792,14669675792\) in L6 and \(48987365016,48987365016,19098885840,19098885840\) in L8. Both directions preserve the actual earlier deadline: adding a true relation from the late name does not create any new successor of the other (incomparable) name. Consecutive removed groups are disjoint since they come from different actual gaps. This step does not certify a shared-cutoff base theorem by itself.

True complete tail masks achieving the one-step bounds for L6 and L8 tightening 7, then both rows tightening 5, are \((15,703,1983)\), \((15,959)\), and \((15,879)\) for each reverse case. The fixed \(12\) deleted groups have respectively \(206,138,32,30\) original words. In the true L6 tail \((15,703)\), keeping the same exterior word, the two \(6\)-late groups owe \(4678405296\) while the two \(6\)-early groups supply \(35294993024\); their net is \(30616587728\) in 263 words. In particular one cannot simply assert that the finitely many early choices are each positive when the real position of 6 is fixed.

**Do not omit the first gate.** The L8 true chain tail \((7,575,1663,3711,7935)\) has width four, degree eight, and the earlier successor still genuinely waits for 4,6. Nevertheless on the fixed physical outside word the removed \(12\) group has \(1779\) words of score \(-15044195688\), although all openings together yield \(469296740064\) for the deletion. The original first support 7 is excluded by the full type-4 entrance and this model also violates A.6/A.7; it is not a full upstream counterexample. This section signs only the stated first-15 subdomain, retaining its finite symbolic coefficients and not adopting the author's other proposed first-support expansions. This step does not accept either full row; see §11 for the later full L8 acceptance.

## 11. L8: complete structured-finite replacement on the original D9 entrance

**Historical D9-restricted finite acceptance.** [§23](#23-paper-closure-of-the-two-nine-point-type-4-rows) replaces the old L8 proof and now gives grade P. The finite receipt was precisely for [frozen `files/twelve/cert.txt` line 8](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L8), the nine-label complete head \((0,0,1,1,3,7,15,31,47)\) and type 4, not L6, type-5 L9, or a native 085 head. The frozen [generator and routing](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/verify.py#L12-L117) retain gate labels \((2,9)\), no terminal event, and the exact caps (including \(C_5=6524\)). We keep the original mean-rank reduction, §7 caps, rank gaps/displacement, A.6 reverse-comparison inequalities, and §8(16); only the subsequent positivity proof for L8 is replaced. Writing \(f_i\) for absolute ranks in the original extension, the frozen score is
\[
\begin{aligned}
 Q={}&-3185418472+1095000\sum_{i=1}^8 f_i+114669000f_9\\
 &+3000(1035909[4\prec3]+203985[6\prec5]+48206[7\prec6]\\
 &\hspace{32mm}+271438[8\prec7]+349315[9\prec8]).
\end{aligned}
\]
The original hypotheses make the mean score nonpositive. Below, the full restoration sum is strictly positive for every fixed admissible exterior word. No new cap or numerical approximation is used.

### The first true support is covered

The original type-4 entrance has exactly two genuine minima, exactly two labels of complete code 1 (head 3 and 4), and no genuine code 5. If a fixed exterior word is nonempty, its actual first point \(y\) has no exterior predecessor. Any support not containing one of \(9,19,39\) is included in \(\{1,2,3\}\); its possible complete masks are \(0,1,2,3,5,7\). The first three entrance exclusions just stated rule out 0, 1 and 5. For code 2 or 3, use the §8(16) midpoint bound of §1 with the actual 6 in \(D(9)\) that waits for this support. The source caps give \(M\le 1.5+2.95-1=3.45\), also bounding the singleton case. It follows that \(h_9\le 0.6(3.45)+0.4(2+9+2)-13/30<6.837<7.20699\), contrary to the original displacement lower bound.

For code 7, \(D(y)=\{1,2,3\}\) and \(y\parallel9\). After deleting \(y\) and fixing a true retained word, there are at most ten actual \(y\)-holes by its genuine incomparability budget. If a true successor of \(y\) is at or before 9, all holes precede 9. Otherwise there is a distinct legal hole just before each of 6 and 9, and also just before either of 7 or 8 that actually precedes 9, because all four head labels wait for \(\{1,2,3\}\). In the second case the fiber's pre-9 hole count is at least \(2+[7\prec9]+[8\prec9]\) and the total hole count is at most ten. In the first case the conditional probability is one. Thus in both cases ten times the conditional probability is at least that same indicator sum (at most four). Weighting these conditional inequalities by the actual restorations gives
\[
 10\Pr(y\prec9)\ \ge\ 2+\Pr(7\prec9)+\Pr(8\prec9)\ >\ 10/3,
\]
where A.6 and true incomparability with 9 give the two \(>2/3\) probabilities. This contradicts A.6 for \(y,9\). The first true support therefore contains \(9\), \(19\) or \(39\). An empty exterior word is separately included in the base.

### True-word reduction and integer checks

Fix the full actual exterior word. Adding the chain in that word's order and taking transitive closure preserves its restoration set bijectively; the exterior supports become cumulative true supports. For head \(i\), let \(c_i\) be the number of exterior labels allowed before \(i\), i.e. its last true hole (word length if it has no exterior successor). Use the lexicographic pair “number of non-full exterior supports, \(|c_5-c_7|\)”. Each step below either decreases that pair or reaches the base.

- **Common cutoff.** If \(c_5=c_7=k>0\), add \(5,7<e_k\) at the last exterior label which lacks both. The removed extensions are the union of those with 5 or 7 in hole \(k\), each counted once; alternatively subtract the two exact full sums. The new cutoffs both equal \(k-1\); the first support still contains a gate. If \(k=0\), the only potentially late labels are 6, 8, 9, with \(c_6\le c_9\). The other labels are genuinely required before the first exterior point. This base includes the empty exterior word.
- **Different cutoffs, first support not 23.** Let \(y\in\{5,7\}\) have the later cutoff \(k>0\). Add \(y<e_k\) and take closure. The removed set is exactly the set with \(y\) in its true last hole \(k\). Any ancestors brought into this support are accounted for by real precedence; the other pivot is incomparable to \(y\) and its cutoff does not change. If \(k=1\), the first support gains the previously missing later pivot, so an existing gate is preserved and support 23 cannot be newly created.
- **First support 23.** This support requires 5 but not 7, so \(c_5=0<c_7\). Do not tighten 7 directly. After fixing and completing the true exterior chain, delete its first label with support 23; all subsequent cumulative supports remain as before, including the actual prerequisites that came through the first label. This removes one non-full support. Reinstating that label adds one to each of \(c_4,c_6,c_7,c_8,c_9\) and preserves the other zero cutoffs. The score difference takes account of the actual change in absolute ranks, not just the number of extensions. For example, with complete exterior-chain masks \((23,607)\), the direct tightening can give \(-19,138,220,320\), but the length difference is \(+127,211,943,928\).

**Exact finite interface.** Generate the 444 bare head orders from the complete masks, evaluating the frozen score at their absolute head ranks. For any fixed cutoff vector put the head labels in weakly increasing true holes along their chosen bare order, respecting each individual cutoff and the marked-hole condition when present. Each such choice with a bare order is one extension: when head labels share a hole their true order is part of the bare word. Each label contributes an additional \(1,095,000\) (or \(114,669,000\) for 9) times its exterior hole index. This gives an independent coefficient check by exact finite differences. Equivalently, sort true cutoff breakpoints, split intervals between consecutive breakpoints, and assign consecutive blocks of the bare word to the segments. A segment of length \(L\) taking \(m\) head labels has
\[
 N=\binom{L+m-1}{m},\qquad
 R_s=(1-s)N+s\binom{L+m}{m+1}\quad (1\le s\le m),
\]
where \(R_s\) sums the one-based position of label \(s\) within the segment. Use bare score times product of segment counts, plus rank increment from \(R_s\) and preceding segment lengths. The specified actual hole is a singleton segment. Only the removed label is forced to occupy it in an asymmetric deletion; a head ancestor having that same actual cutoff can still occur earlier. Nonzero and zero variable-length segments preserve the same exact formula. For the 23 length difference take the first-axis forward difference, since its five indicated cutoffs all increase by one. In the Newton basis \(\binom{x_i}{j}\), this lowers the corresponding exponent by one. These checks use the fixed head and explicit degree bounds, not a scan of exterior word lengths.

| Proof component | Surviving fixed finite arithmetic | Uniform real sum or difference lower bound |
| --- | ---: | ---: |
| Both cutoffs zero | 3 weak cutoff orders \(689,698,869\); 84 nonzero coefficients | \(37,997,672,000\) |
| Common positive cutoff | 54 admissible breakpoint orders; 20,357 nonzero coefficients | \(129,090,734,336\) |
| Not 23, tighten 5 | 69 admissible breakpoint orders; 35,641 nonzero coefficients | \(16,829,289,840\) |
| Not 23, tighten 7 | 246 admissible breakpoint orders; 138,491 nonzero coefficients | \(10,422,463,200\) |
| First 23 length difference | 18 admissible orders of \(4,6,7,8,9\); 3,726 nonzero coefficients | \(76,680,227,544\) |

For the zero-cutoff base, take three successive nonnegative increments and compute total-degree-at-most-four Newton coefficients via the exact hole recurrence. In order \(698\) all coefficients are nonnegative. For \(689\) the only negative keys \((i,j,k)\) are \(001,011,101\); each is paid by the other terms with the same \((i,j)\). The worst \(00\)-block in the last variable \(z\) is \(57,982,788,432-19,985,116,432z+20,755,089,000\binom z2\), minimized at \(z=1\). In \(869\), the additional negative keys are \(010,110\) rather than \(011\). If \(z\ge1\) the positive last-variable linear terms pay both; when \(z=0\), group in the middle variable, using the constant and quadratic terms with the same first-variable index. All unmentioned terms are nonnegative. The lower bound is achieved by a single full-support exterior label.

Payment for the nonzero-cutoff cases uses the same integer test after subtracting the shown target lower bound: for a grouped block \(A+Bz+C\binom z2\) with \(B<0\), put \(N=-B\). If \(A\ge(m-1)N\) and \(2(m-1)AC\ge mN^2\) for some integer \(m\ge2\), the block is nonnegative. For \(z<m\) use the first inequality; for \(z\ge m\) use \(\binom z2\ge (m-1)z^2/(2m)\) and the discriminant. Multiply grouped blocks only by nonnegative products of binomial factors in the other variables.

For non-23 asymmetric differences the earlier cutoff is strictly before the designated singleton hole. True head order gives the usual cutoff inequalities; among equal cutoffs, use the singleton breakpoint for the changed pivot and the ancestors whose actual cutoff is that breakpoint, and assign the remaining equal cutoffs to the zero-length region immediately after it. The two directions have 1 and 33 negative coefficients before subtracting the bound, in 18 breakpoint orders. The other orders are coefficientwise nonnegative after subtracting the bound. In the negative orders use \(m=2\) except for the following refinements (asterisk means the designated singleton; the variables are the nonnegative segment increments in order):
- support 55, `*89` or `*98`: \(x_2=0,1,2,\ge3\); use \(m=2\) wherever necessary, and the last branch of `*98` is coefficientwise nonnegative;
- support 39, `5*89` or `5*98`: split \(x_3=0,\ge1\); use \(m=2\) for `5*89` where needed and coefficientwise positivity for `5*98`;
- support 19, `36*89` or `36*98`: split \(x_4=0,\ge1\); the two orders use respectively coefficientwise positivity then \(m=2\), and \(m=2\) then coefficientwise positivity.

For the first-23 case generate weak cutoff orders from \(c_4\le c_7,c_8,c_9\) and \(c_6\le c_9\). Eight orders are coefficientwise nonnegative after subtracting the bound, and six use \(m=2\) without further splitting. Of the other four, `47869` and `48769` use \(x_4=0,\ge1\), with \(m=2\) first and coefficientwise positivity second. Orders `46978` and `64978` use \(x_4=0,1,2,3,4,5,\ge6\), with coefficientwise positivity in the first five and \(m=2,8\) in the last two.

For the common positive cutoff use the same simultaneous-cutoff difference, holding one actual exterior word and counting the union once. Its only negative coefficients come from support 39 and the order \(c_5=c_7=k\le c_8\le c_9\). Write \(x=k-1,\ y=c_8-k,\ z=c_9-c_8\). Three groups containing those negative terms are
\[
\begin{split}
 &206192843280-20921065064z+24309828000\binom z2,\\
 &y\bigl(62469656160-11190719840z+10893555000\binom z2\bigr),\\
 &xy\bigl(74472901336-611170656z+5504112000\binom z2\bigr).
\end{split}
\]
The scalar quadratics have respective minima \(185,271,778,216\), \(50,981,771,480\), and \(73,861,730,680\), attained at \(z=1,2,1\); the complementary coefficients are nonnegative. The accepted uniform lower bound over all 54 common-cutoff orders is \(129,090,734,336\).

The exact differences were independently reconstructed from the head and real insertion interface. For the fixed D9 support words, the scans of 17,591 non-23 asymmetric differences and 3,187 common-cutoff differences were diagnostics only, not needed after these coefficient proofs. These are different units from the surviving coefficient counts, and the denominator of the author's old `check2` leaves for L8 alone has not been established.

### Source-grade receipt

The frozen source has 148 unique keys \((\text{head length},\text{complete head},\text{type})\). Independent membership reconstruction places L8 outside the 91 accepted P keys, outside the two previously accepted F keys L142/L144, and outside the four historically repeat-presented L7/L9/L143/L145. At this step exactly **one U→F** was accepted: **91 paper + 3 structured finite = 94/148**. The 54 frozen rows without a counted receipt comprise 50 still needing a full replacement here and the four repeat-presented rows. The later L6 receipt is in §13. No paper grade is newly claimed, no native D9 or unrestricted B.6 statistic changes, and the paper's unrestricted L8 proof is not being replaced outside D9.

## 12. L144 six marks: one common tight-representative proof for all blocked classes

**Dependency retirement within an already F row.** Keep [frozen L144](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L144), the same true ten-label head \((0,0,1,1,3,7,15,31,63,127)\), original rank caps including \(C_5=6524\), type-4 original entrance and the four actual support gates of §3. Keep the original reverse comparisons and A.6/A.7 status. This proves nonnegative six-mark coefficients for all three blocked classes in §9 by a common fixed integer kernel. It removes the older six-mark per-string sign calls, not all computational support of L144.

### Original-law marked words and the common partition

Use the 856 legal bare core orders. For \(\pi\), write \(K_\pi\) for the original score at bare head ranks and \(W_\pi(p)=1,581,000(10-p)+106,257,000[p<r_{10}]\) for the suffix-rank weight at the true cut after \(p\) core labels. A six-marker strict choice uses six different nonterminal holes in \(3,\ldots,9\): seven possible shapes. A same-hole choice uses five different holes among these seven, with exactly one hole duplicated: 105 possible shapes. Require every actual marker support to be contained in the actual prefix ideal at its hole. A strict term contributes \(K_\pi+\sum_i W_\pi(p_i)\); a same-hole term contributes **only** \(W_\pi(p)\) at the doubled hole. The one order of the exterior markers is fixed throughout. This is the original coefficient from §7, not a full-word score assigned to the pure rank term.

For each nested actual support string \(M=(M_1,\ldots,M_6)\), partition these terms into 60 possible projected bare cores \(G\): delete real 10, retain the relative order and positions of \(1,2,7,8,9\), and anonymize labels \(3,4,5,6\) at their actual positions. A term belongs to just one such group; in particular a same-hole shape reached by two possible strict omissions is counted once, not twice. If a group has no blocked strict term, use the positive exchange in §9. This exchange keeps the same \(G\), actual holes, and the positions of the non-anonymized labels. A group with no strict term consists only of nonnegative pure rank marks.

In an original group with a blocked strict term, let \(\mathcal T(M,G)\) be **all** its legal strict terms, including the positive ones. For each term \((\pi,p)\), write \(I_\pi(p_i)\) for its actual core ideal when marker \(i\) passes. Define the representative by
\[
 U_i(M,G)=\bigcap_{(\pi,p)\in\mathcal T(M,G)} I_\pi(p_i),\qquad i=1,\ldots,6.
\]
All these intersections are nested true core ideals and contain \(M_i\). Every originally legal strict term survives under \(U\) by construction; no formerly illegal one can become legal. Thus the strict part has exactly the same score. Same-hole contributions are nonnegative and some can be removed, but none can be created by this tightening. The original group sum therefore dominates the score of its one checked representative \((G,U)\). The comparison is between complete groups with the same strict set, not between individual negative terms and possible duplicate donors.

### Reconstruct and check the finite representatives

Generate the original support strings by nested true ideals, allowed source gates and exact ordinary strict feasibility \(|M_i|\le 3+i\) for \(1\le i\le6\). Classify by the two independent existence tests in §9, not by the sign of a sum. For every \(M,G\), enumerate the seven actual strict shapes satisfying their supports. An actual strict term is blocked when \(3\prec4\) and either 6 already precedes 4 or some actual exterior marker requiring 3 precedes 4. Form \(U\) only if the group contains a blocked strict term. For each resulting \((G,U)\), regenerate the strict terms and the 105 allowed one-equality shapes and sum their original coefficients as above. Positive-exchange groups are proved without checking their sign. Before the sign loop remove repeated representatives by the projected bare core and six actual ideal masks; the same verified inequality can serve different original groups without spending the same supply term twice.

| Original six-mark class | Original support strings that leave the old check | Original blocked \((M,G)\) groups | Representatives counted within this class | Minimum representative score |
| --- | ---: | ---: | ---: | ---: |
| Only real 6 blocks | 2,996 | 30,372 | 672 | 628,928,368 |
| Both blockers | 753 | 10,462 | 518 | 3,817,771,104 |
| Only an exterior marker blocks | 1,533 | 19,432 | 302 | 694,346,368 |
| Total | **5,282** | **60,266** | **1,492 class uses** | strictly positive |

The independently rebuilt class pairwise intersections have sizes \(20,20,12\), with empty triple intersection. Hence **1,440 unique \((G,U)\) sign sums** bear this common proof. Counts of old support strings, original affected groups, unique representatives and class uses are deliberately separate units. A collector can reproduce the table with exact integer arithmetic using the marked-hole formula and head above, and compare the three constant minima. The previous fine-group exterior-only route used 466 representatives for 32,132 blocked \((M,G_{\mathrm{fine}})\) groups (where \(G_{\mathrm{fine}}\) still fixed 5), and needed explicit compensations for ten fine negative groups. Other independent enlarged-group reconstructions used 90,056 groups for only-6 and 26,544 for both-blockers. Those are alternative audits and boundary evidence, **not additive dependencies** of the common 1,440-representative proof.

### True boundary, and the old amount still outstanding

The six-mark partition cannot be interpreted as positivity of arbitrary finer groups. On cumulative supports \((23,23,63,127,639,767)\), absolute chain masks \((23,1047,3135,7295,15999,32511)\) yield a true width-four degree-nine model. With 5 fixed in the finer projection, a group has two strict terms totaling \(-2,077,273,264\) and 48 same-hole terms of weight \(1,977,117,000\): net \(-100,156,264\). All 122,747 original extensions have positive score \(26,988,099,957,896\); the \(4\prec3\) count is 44,068, so this is not a counterexample under the complete entrance. Allowing 5 to move in just the one enlarged group makes the needed compensation available without counting a restored term twice.

In degree five, the genuine exterior chain \((23,1047,3135,7807,16127)\) with cumulative supports \((23,23,63,639,767)\) still gives a deficit \(1,129,849,592\) for the finer fixed projection \(1,2,*,*,*,*,9\), even allowing 7,8,10 to reinsert. The true width-four degree-eight model has 66,837 extensions and positive score \(12,892,100,918,016\). Its \(4\prec3\) count is 24,451, and \(h_5-h_4=18935/66837\); it fails the full A.6/A.7 entrance. The five-mark directional result on a 342-string subdomain receives no credit here.

This retires the **5,282 older six-mark per-string calls once**: the earlier 18,917 blocked-support obligations of §9 at this step left **13,635 older per-string calls in degrees three to five** (see §14 for their later five-mark subset replacement). The separate 26-cut degree-one check, the degree-two proof, and the earlier 374-variable-leaf retirement are not changed. The L144 row remains F, and this L144 step did not change the original external §12 tally (then **91P + 3F out of 148**; see §13 for L6). Native D9 and unrestricted B.6 are unchanged.

## 13. L6: complete structured-finite replacement on the original D9 entrance

**Exact external source and historical finite receipt.** [§23](#23-paper-closure-of-the-two-nine-point-type-4-rows) gives the current paper proof. This receipt concerns [frozen `files/twelve/cert.txt` line 6](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L6), the nine-name complete strict-predecessor head \((0,0,1,1,3,7,15,31,39)\), type 4, original comparison-gate labels \((2,9)\), and no added terminal event. It does not cover the other types on the same head or the unrestricted paper row outside D9. Keep the original §7 caps, the original mean-rank order and displacement, [§8(16)](https://hexagonmath.org/pdf/2612.02085v1#page=22), A.6 reverse comparisons, and the type-4 assumption excluding true code 5. From the [frozen scorer](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/verify.py#L12-L83), the cap vector in thousandths is \((1500,2950,4428,5094,6524,7688,8688,9688,10688)\) and the original integer score is
\[
\begin{aligned}
 Q={}&-2512398944+1602000\sum_{i=1}^8 f_i+47523000 f_9\\
 &+3000\bigl(527032[4\prec3]+400539[5\prec4]+407735[6\prec5]\\
 &\hspace{28mm}+245338[7\prec6]+161617[8\prec7]+187623[9\prec8]\bigr).
\end{aligned}
\]
Here \(f_i\) are absolute ranks in each complete original extension. The source inequalities give nonpositive original mean score, while the replacement gives a strictly positive sum for **every** actual fixed exterior word in this D9 entrance.

### The actual first support, and a bounded true normalization

The first actual exterior point has no exterior predecessor. If its complete support does not contain \(9,19,39\), it is included in \(\{1,2,3\}\) and has one of masks \(0,1,2,3,5,7\). This follows from the actual head relations: waiting for 4, 5 or 6 respectively forces \(9,19,39\), and waiting for 7, 8 or 9 already forces one of them. The original two genuine minima, exactly two complete code-1 names 3 and 4, and type 4 exclude 0, 1 and 5. For code 2 or 3, \(D(y)\subseteq D(9)\), and 6 is an actual predecessor of L6's 9 that also waits for this support. The §8(16) midpoint bound of §1, using the actual caps \(h_1\le1.5,\ h_2\le2.95\) for the mean ranks, gives \(M\le3.45\) and
\[
 h_9\le0.6(3.45)+0.4(2+9+2)-13/30<6.837<7.20699.
\]
This contradicts the original displacement lower bound. For code 7, \(D(y)=\{1,2,3\}\), \(y\parallel9\). Freeze each genuine \(y\)-deleted extension: the original D9 budget gives at most ten legal holes. If some actual successor is at or before 9 then all holes are before 9; otherwise there is a true slot just before each of 6, 9 and whichever of 7, 8 genuinely precede 9. All four require \(\{1,2,3\}\). In both cases ten times the conditional probability that \(y\) precedes 9 is at least \(2+[7\prec9]+[8\prec9]\). Mix by the actual recovery counts; since 7 and 8 are both truly incomparable to 9, A.6 gives \(10\Pr(y\prec9)>10/3\), which is impossible. This proof uses the true L6 relation \(6<9\); it does not transpose L8's extra \(4<9\) relation to this head.

Complete any fixed actual exterior word to a chain in its actual order and take transitive closure. The extensions having that word are unchanged, and the supports in the completed chain are the nested actual cumulative prefix ideals on the head. After the last non-full support, the remaining full-support labels are a single forced suffix once the exterior word is fixed. Drop that suffix: every head absolute rank is unchanged, and appending the fixed suffix back restores each original extension once. The empty normalized word is included.

The head-only incomparable degrees are \((1,3,3,5,5,4,4,3,4)\), leaving actual exterior budgets \(b=(8,6,6,4,4,5,5,6,5)\). If the cumulative support of a given exterior label omits core name \(i\), that label is genuinely incomparable with \(i\) in the original poset: it cannot be a predecessor since the head is an ideal, and it does not even wait for \(i\) after completing the exterior chain. The allowable normalized words are therefore covered by the following finite domain: nested sequences of true non-full head ideals containing \(9,19\) or \(39\), in which each \(i\) is omitted at most \(b_i\) times. Exact admissible support masks are
\[
 9,11,13,15,19,23,27,31,39,47,55,63,79,95,111,127,159,191,223,255,295,303,311,319,367,383,447.
\]
They all contain 1. Any label missing at the last non-full support was absent from the entire normalized exterior word; every budget other than that of 1 is at most six. Thus the normalized length is at most six. The bounding test may be applied to the whole objective domain; the claim only needs that it includes every actual word, not that it uniquely identifies the original poset.

### Direct fixed integer kernel and acceptance

Enumerate those support words in increasing weak inclusion, allowing a repeated support, and stop extending a word as soon as its next position \(t\) would omit any \(i\) with \(t>b_i\). For a support word \(E=(M_1,\ldots,M_m)\), use pair states \((I,t)\) with \(I\) an actual head ideal and \(t\) exterior labels placed. There are 32 nonempty proper head ideals, plus the empty and full boundary ideals. Start with count 1 and sum \(-2512398944\) at \((\varnothing,0)\). If \(t<m\) and \(M_{t+1}\subseteq I\), append that unique exterior label, carrying the count and score. Append a legal head label \(j\) whenever its complete head predecessors lie in \(I\); the score increment is the original \(3000a_j(|I|+t+1)\) plus the original inverse rewards for true hit terms with first endpoint \(j\) and second endpoint still absent. Multiply this increment by the count entering the transition. The counts and scores arriving at \(([9],m)\) are exactly the original restorations and their exact integer sum. This independent order-ideal dynamic program does not use the source's opaque sign check or enumerate a bounded selection of entire original posets.

| Normalized exterior length | Number of support words | Minimum original score sum |
| ---: | ---: | ---: |
| 0 | 1 | 35,967,730,600 |
| 1 | 27 | 20,991,907,736 |
| 2 | 225 | **14,617,747,872** |
| 3 | 1,042 | 16,845,251,008 |
| 4 | 3,465 | 27,674,417,144 |
| 5 | 8,420 | 47,105,246,280 |
| 6 | 3,878 | 261,944,254,072 |
| Total | **17,058** | **14,617,747,872** |

The minimum has normalized support word \((255,255)\), attained by genuine absolute exterior masks \((255,767)\). That true chain tail gives 837 original extensions and score \(14,617,747,872\); its head-plus-tail model has width three and maximum degree six. It calibrates the direct normalized minimum, not the existence of a model satisfying every strict upstream numerical inequality.

The checked set of 17,058 normalized words remains **load-bearing** for this accepted F route. Partial cutoff/difference compressions remain separate and are not taken as a full withdrawal of this check. The original per-row `check2` leaf denominator has not been established, so no ratio of old leaves to new words is asserted.

**Membership and grade.** Among the 148 distinct frozen \((\text{length},\text{complete head},\text{type})\) keys, L6 is absent from the 91 accepted paper keys, the three previously accepted structured-finite keys L8/L142/L144, and the four repeat-presented L7/L9/L143/L145. Accept **one U→F**, giving **91 paper + 4 structured finite = 95/148**. The 53 frozen rows without counted receipts comprise 49 still awaiting a complete replacement and four repeat presentations. No original native D9 or unrestricted B.6 grade or denominator changes.

## 14. L144 five marks: disjoint support classes and signed tail directions

**Separate retirement of the older five-mark calls.** The original ten-name head, D9 outer entrance, inverse rewards, rank caps, and original marked-slot coefficients of §§7 and 9 are unchanged. This step concerns only the 8,395 strictly feasible **five-marker** support strings with a genuine blocker. It is a structured-finite substitute for the previous per-string sign obligations and is not a paper acceptance or a new L144 source row. In particular it does not use or re-count the retirement of the six-mark calls in §12.

### Exact original support split

Generate five nested true support masks for the frozen ten-name \(H\), each containing one of \(11,13,19,39\), and with \(|M_i|\le 4+i\) for \(1\le i\le5\). Label the exterior blocker by the true initial supports \(23\) or \(19,23\). Label the 6 blocker if replacing each mask meeting bits \(\{3,4\}\) by its union with true mask 39 still satisfies the capacity. The underlying four disjoint counts are 1,719 without either blocker, 111 exterior-only, 7,178 only-6 and 1,106 with both. The original no-blocker proof remains §9.

The old signed directional domain is precisely \(M_4=639,\ M_5\in\{639,767\}\) **among the blocked strings** (the remaining \(767,767\) shape cannot produce a strict group). Its actual intersection with the three blocked classes is 4 exterior-only, 296 only-6 and 42 both. Removing this old exact mask predicate gives the two new disjoint ranges:

| Disjoint domain | Original blocked five-mark supports | How it is checked |
|---|---:|---|
| Old fifth/last-support domain | 342 | Directional check on original supports; 513 nonempty signed direction checks |
| New exterior-blocker domain | 1,171 = 107 exterior-only + 1,064 both | 1,496 distinct tight representative/direction/early-part checks |
| New only-6 domain | 6,882 | 4,564 distinct tight representative/direction checks |
| Total | **8,395** | **513** old directional checks plus **6,060** new distinct check identities, not additive with previous per-string checks |

The old 513 have no matching \((\text{support},\text{direction})\) among the 6,060 new checked identities even if the latter's early-part tag is ignored. The 6,060 identities use 4,623 different support vectors \(U\) after forgetting direction and early part; that is not the number of assertions. As always, these support counts describe coefficient obligations of the real L144 reduction, not the count of original posets.

### True marked slots and the tight-representative check

Retain the full original coefficient semantics: enumerate the **856** true bare ten-name orders. Five strict slots use \(\binom75=21\) possible shapes in holes \(3,\ldots,9\). The pure rank term uses four occupied holes, with one of them duplicated, giving \(4\binom74=140\) distinct shapes. At each position of a shape require \(M_i\) to be contained in the true core prefix ideal \(C_i(p)=I_\pi(p_i)\). With the frozen original bare score \(K_\pi\), the strict term contributes \(K_\pi+\sum_i W_\pi(p_i)\), the one-equality term only \(W_\pi(p)\) at its doubled hole, where \(W_\pi(p)=1581000(10-p)+106257000[p<r_{10}]\). In particular the double mark is not a second copy of the full strict score.

Keep the actual tail comparison \(8\prec9\) or \(9\prec8\) fixed. In a class specified by that direction and an early-part tag, intersect all upper vectors \(C(p)\) from the legal strict recoveries of an actual string \(M\), giving \(U\). In the exterior-blocker range keep the original fixed initial support \(23\) or \(19,23\) in \(U\). As in §12, \(M_i\subseteq U_i\); intersecting these nested actual ideals preserves every earlier legal strict word with its exact sign, and forbids any new strict word. A stricter support can only reduce the nonnegative same-hole weights. Therefore the original coefficient for that class is at least the checked integer coefficient at \((U,\text{direction},\text{early part})\). If a class has no strict recovery it needs no sign check.

For the new exterior-blocker range, both true first support patterns force actual 1 and 2 before any exterior label. The possible initial core parts ending with 2 are the two-minimum start \(12\) or \(21\), or \(132,142,1342,1432\) with real 2 late (in \(21\), both minima occur first). Exchange \(12\) and \(21\) only in the first group, keeping every actual occupied hole and its true projected tail direction; both halves have the same score because there is no exterior marker between the minima and all other named rank weights and hit terms are unchanged. Check \(12\) and the combined late-2 group separately. The two scopes below refer to the original last support; each displayed identity is deduplicated by actual representative and retained tags.

| New exterior-blocker case | Actual tail order | \(12\) representatives | Minimum | Late-2 representatives | Minimum |
|---|---|---:|---:|---:|---:|
| Last does not wait for 10 | \(8\prec9\) | 358 | 19,418,969,520 | 295 | 22,484,447,048 |
| Last does not wait for 10 | \(9\prec8\) | 224 | 20,180,133,944 | 173 | 20,686,102,576 |
| Last waits for 10, outside the old condition | \(8\prec9\) | 135 | 15,456,680,520 | 117 | 17,752,685,048 |
| Last waits for 10, outside the old condition | \(9\prec8\) | 108 | 6,224,922,136 | 86 | 11,652,293,048 |

For the new only-6 range impose no early-part split: keep **all** genuine early parts in each fixed tail direction. In direction \(8\prec9\), 5,542 words have a strict term, compressed to 2,557 representatives of minimum **14,336,607,944**; the other 1,340 have only nonnegative rank terms. In direction \(9\prec8\) the corresponding numbers are 5,221, 2,007 representatives of minimum **6,165,387,944**, and 1,661 with no strict term. Exact ideal/slot evaluation independently reproduced these counts and minima. The older 342 signed-direction checks have minima \(1,230,963,944\) and \(6,190,683,944\) for the 171 old strings ending 639 in the two directions \(8\prec9,\ 9\prec8\), and \(1,205,667,944\) for the 171 ending 767 in direction \(8\prec9\). Their opposite direction has no nonterminal restoration. In the old domain the early and late-2 parts are **not** independently asserted nonnegative.

### True earlier-release boundary and proof receipt

On the actual chain with masks \((23,1079,3135,7807,16127)\), cumulative support \((23,55,63,639,767)\), the complete exterior word has 55,634 restorations and original score \(10,521,355,379,312\). It is true width four and degree eight. Within direction \(8\prec9\), both \(12\) and \(21\) have score \(-50,080,744\), while the combined late-2 parts leave \(5,079,862,416\); the actual complete direction has positive coefficient \(4,979,700,928\). In this example the first part supports truly wait for 3 wherever they require 4, allowing the 70 strict or one-equality \(142\) terms to have distinct actual \(132\) partners without changing holes. Earlier-4 donors, not interchanging the two early minima, explain why the coarse early split fails. The \(4\prec3\) count is 20,332, so the model fails A.6 and is not a source-entrance counterexample.

**Formal dependency change:** the 8,395 older five-mark per-string sign obligations are retired once. After §12 had left 13,635 old calls over degrees three to five, the residual at this step was **5,240: 1,232 three-mark and 4,008 four-mark**; see §15 for the later four-mark replacement. The 513 directional checks and 6,060 tight representative checks remain genuinely finite. The earlier six-mark replacement stays as in §12, the older degree-one and degree-two work is unchanged, and **L144 remains F**. The external §12 tally stays **91P + 4F out of 148**. No native D9 or unrestricted B.6 statistic changes.

## 15. L144 four marks: the complete blocked domain and the single existing negative axis

**Dependency change in the existing F row only.** Keep the frozen L144 head, original score and complete true-source assumptions of §§3 and 7. This replaces all 4,008 older blocked four-mark support-string checks in §9, after the disjoint six-mark and five-mark retirements. The new proof uses a fixed four-mark representative kernel and the **existing** 55-axis payment of §5. It does not add any native D9 or external §12 accepted row.

### Exact four-mark representative kernel

On \(H=(0,0,1,1,3,7,15,31,63,127)\) enumerate the 856 genuine bare ten-name orders. For each, four strictly occupied nonterminal holes are one of \(\binom74=35\) shapes from holes 3 through 9. One doubled hole in an otherwise strict choice is one of \(3\binom73=105\) shapes: choose three distinct holes and designate the doubled one. Apply the true supports at the respective prefix ideals. Use the exact score of §7: each strict choice contributes \(K_\pi+\sum_j W_\pi(p_j)\); a doubled hole contributes only \(W_\pi(p)\) at that hole. For a bare order \(\pi\),
\[
\begin{aligned}
K_\pi={}&-3260229632+55\cdot1581000+106257000\,r_{10}\\
&+3567648000[4\prec3]+278649000[6\prec5]+435315000[8\prec7]\\
&+619965000[9\prec8]+826353000[10\prec9],\\
W_\pi(p)={}&1581000(10-p)+106257000[p<r_{10}].
\end{aligned}
\]
Here \(r_{10}\) is the actual bare head rank; every comparison is of those fixed real labels. A legitimate same-hole target is counted once, not once per possible strict choice leading to it.

Generate nested true masks \(M=(M_1,\ldots,M_4)\), each containing at least one of \(11,13,19,39\), with \(|M_i|\le5+i\) for the one-based marker \(i\). The exterior blocker flag is \(M_1=23\) or \((M_1,M_2)=(19,23)\). The actual 6 blocker flag is the ordinary capacity test after adjoining true mask 39 to each \(M_i\) containing 3 or 4 (see §9). Fix \(8\prec9\) or \(9\prec8\) as an actual tail direction. Intersect coordinatewise the four actual cut ideals of **all** its legal strict terms to obtain the tight support vector \(U\). Where the exterior flag is present, keep the original one- or two-mask prefix \(23\) or \(19,23\), and intersect backwards with the succeeding ideal if needed to maintain nesting. These adjustments never remove \(M\) from \(U\): \(M\subseteq U\subseteq C\) for each of the original actual strict cut vectors \(C\). The original strict set and all its signed scores are unchanged. Since tightening can only remove positive or zero pure rank contributions, the score of \((\text{direction},U)\) is a lower bound for the original direction. Without any legal strict term a direction is already nonnegative without checking.

| Original blocker flags | Original four-support strings | Original directions with a strict term | Unique tight direction/support checks | Minimum |
| --- | ---: | ---: | ---: | ---: |
| Exterior only | 7 | 7 | 3 | 126,903,174,120 |
| Exterior and 6 | 456 | 738 | 463 | 4,425,944,128 |
| Only 6 | 3,545 | 5,663 | 3,234 | −762,234,496 |

The independently reconstructed representative sets for the three flags are mutually disjoint. Thus the distinct new check count is **3,700**, not the number of original support strings and not the number of original nonempty directions. None of this uses numerical data from the native D9 catalogue.

### Track the only negative representative, then use the already paid Newton axis

The only negative representative is \(8\prec9,\ U=(55,63,639,767)\). It has the following four actual original support preimages. In direction \(8\prec9\), all four have the same 53 strict terms of total \(-15,242,358,496\); differences are entirely due to the genuinely different double-mark weights.

| Actual support \(M\) | \(8\prec9\) pure rank items | Their true weights | \(8\prec9\) signed coefficient | \(9\prec8\) signed coefficient |
| --- | ---: | ---: | ---: | ---: |
| \((55,55,639,639)\) | 820 | 15,561,006,000 | 318,647,504 | 33,148,334,504 |
| \((55,55,639,767)\) | 767 | 15,393,420,000 | 151,061,504 | 0 |
| \((55,63,639,639)\) | 812 | 14,647,710,000 | −594,648,496 | 32,235,038,504 |
| \((55,63,639,767)\) | 759 | 14,480,124,000 | −762,234,496 | 0 |

Support 767 truly waits for 8, unlike 639; if \(9\prec8\), no nonterminal hole remains once the support 767 can pass. When \(8\prec9\), the strict 53 choices still pass, but a move from 639 to 767 removes precisely 53 double-mark terms at the eighth hole of weight \(3,162,000\) each. By contrast moving the second mask from 63 to 55 opens eight valid double marks at the fifth hole, each contributing \(5\cdot1,581,000+106,257,000=114,162,000\). On the hardest two actual support strings \((55,63,639,639)\) and \((55,63,639,767)\), the complete genuine exterior-chain masks are \((55,1087,3711,7807)\) and \((55,1087,3711,7935)\). The complete original word counts are 20,658 and 17,769, and their full original \(J\)-scores are positive, \(4,275,151,509,144\) and \(3,284,888,206,992\). These are genuine width-four models of degree eight and seven, not counterexamples in the full strict A.6 entrance.

The sole remaining negative **complete coefficient** is \((55,63,639,767)\). Pay it by the *same actual global Newton terms* in [§5](#5-l144-six-signed-support-coefficients-instead-of-374-variable-length-leaves), not by another positive allocation: the full coefficient of \((63,639,767)\) in that expansion is \(17,677,679,792\), the four-mark coefficient is \(-762,234,496\), and the coefficient of \((55,55,63,639,767)\) is \(3,945,555,944\). Each coefficient here is the full marked-slot coefficient, including its actual same-hole terms. With \(z=z_{55}\), their sum in the supported expansion is
\[
 z_{63}z_{639}z_{767}\left(17,677,679,792-762,234,496z+3,945,555,944\binom z2\right)\ \ge\ 0 .
\]
The bracket's minimum on nonnegative integer \(z\) is \(16,915,445,296\). When a common true support is absent the factor vanishes. Those three support strings are disjoint from the other fifteen allocated signed terms in §5. The two positive donor strings are withdrawn once from the unallocated nonnegative remainder; neither a new copy of a donor nor a coefficient from another fixed outer word is used. An independent reconstruction by actual marked holes verifies these three full coefficients exactly.

**Formal residual:** retire **4,008** old four-mark support-string checks once, after the already archived five- and six-mark steps. From **5,240** residual older calls there remain **1,232** (three marks). The four-mark kernel consists of 3,700 unique direction/support checks plus its link to the already paid 55 axis, not a new use of that axis. The current §12 tally remains **91P + 4F out of 148**; L144 stays F. The separate three-mark result under equal waiting for 8 and 9 had no anti-join at this four-mark checkpoint; the later complete replacement is in §16. Native D9 and unrestricted B.6 statistics do not change.

## 16. L144 three marks: the remaining old per-string checks come out

**Existing F row only.** On the same frozen L144 head, unchanged original score and complete true-source assumptions, retire the last **1,232** old degree-three blocked support-string checks of §9. A fixed tight-representative kernel and the original two 319-axis payments of §5 replace them. No implication for the distinct degree-one check, the degree-two proof, or the native catalogue is made.

### Reproducible true-slot kernel

Use the 856 true bare words \(\pi\) for the same fixed head as in §15. There are \(\binom73=35\) shapes with three distinct marked holes in \(3,\ldots,9\) and \(2\binom72=42\) shapes with exactly one doubled hole. With true support tuple \(M=(M_1,M_2,M_3)\), accept a shape exactly when each \(M_i\) is contained in its genuine prefix ideal. Use \(K_\pi+\sum_i W_\pi(p_i)\) on a strict choice and \(W_\pi(p)\) on a doubled hole \(p\), with the same integer \(K_\pi,W_\pi\) explicitly given in §15. Reject a shape with no legal real insertion; no extra order is charged for a doubled-hole choice.

The \(M_i\) are nested true ideals, each contains one of \(11,13,19,39\), and \(|M_i|\le6+i\), one-based \(i\). Retain all tuples with a strict term; those with no strict term have only nonnegative doubled-hole terms. Use the two §9 flags: exterior blocker if \(M_1=23\) or \((M_1,M_2)=(19,23)\); 6 blocker if adjoining 39 to each support containing 3 or 4 stays within the respective capacity. There are exactly 1,239 strict-feasible original tuples, including seven with neither flag. The 1,232 genuinely blocked tuples are **1,112 only-6, 120 double, zero exterior-only**. Split them by whether the actual 8 and 9 membership bits agree at *every* support: **407+46=453** agree and **705+74=779** do not.

For each blocked tuple use the following lower-support normalization. All intersections are over true prefix ideals of the tuple's legal strict marked shapes:

- **Equal waiting for 8 and 9.** Group by the actual bare rank \(r_{10}=8,9,10\), take the coordinatewise intersection within each nonempty group, and delete 8 or 9 at any coordinate containing just one of them. These labels are maximal in the relevant strict prefixes, and the original tuple never contains just one. Intersect backwards to maintain nesting. Check the representative \((r_{10},U)\) once, summing actual strict and doubled-hole weights only at that rank.
- **Unequal waiting.** Form the coordinatewise intersection over all legal strict terms (all bare ranks and both actual orders of 8,9). In the double-flag case preserve the actual one- or two-mask exterior prefix \(23\) or \(19,23\). Intersect backwards to maintain nesting. Check \(U\) once over all bare words.

Each step leaves \(M_i\subseteq U_i\subseteq C_i\) for every original legal strict cut vector \(C\) in the specified group. The signed strict set is thus identical, and tightening only removes nonnegative doubled-hole score. This reduces signs without either admitting a fake strict term or borrowing a score from another exterior word.

| Check group | Original nonempty groups | Distinct tight representatives | Minimum representative score |
| --- | ---: | ---: | ---: |
| Equal waiting, \(r_{10}=8\) | 318 | 227 | 86,879,620,352 |
| Equal waiting, \(r_{10}=9\) | 303 | 254 | 104,178,550,352 |
| Equal waiting, \(r_{10}=10\) | 364 | 302 | 100,727,948,624 |
| Unequal waiting, all ranks | 779 | \(657+73=730\) | −4,117,447,584 |

The unequal-waiting sets for the two flags are disjoint. Thus the check identities are **783** rank/support representatives and **730** all-rank support representatives, **1,513** in total. The support strings and these new check identities are deliberately not the same units. An independent reconstruction of the complete marked kernel gives precisely the two negative all-rank representatives below, each with the unique original preimage \(M=U\).

### Use the already allocated 319-axis terms, once

The two negative coefficients (including the actual doubled-hole score) are \((23,319,895):-4,117,447,584\) and \((39,319,895):-2,813,457,616\). For \(b=23,39\), keep the common true run lengths \(z_b,z_{895}\), put \(z=z_{319}\), and use exactly the two already allocated brackets of [§5](#5-l144-six-signed-support-coefficients-instead-of-374-variable-length-leaves):
\[
\begin{array}{c|rrr|r}
 b&\text{coefficient of }1&\text{coefficient of }z&
    \text{coefficient of }\binom z2&\text{lower bracket}\\ \hline
23&159942628592&-4117447584&38321086864&155825181008\\
39&144512613672&-2813457616&33626345816&141699156056
\end{array}
\]
Multiply each row by \(z_b z_{895}\); the lower bracket follows from \(z\le1+\binom z2\), with the missing-common-support case automatically zero. The literal donor strings are \((b,895)\) and \((b,319,319,895)\) in each row. These six terms are disjoint from all other previously allocated terms of §5, and their exact coefficients follow from the same original-law strict/doubled slot calculation at degrees two through four. Take the two positive donors only as those original allocated terms: no second copy is available as an independent lower bound.

### A paper sign rule for adding the true predecessor 7 to support 319

This is a mechanism on the **original marked Newton coefficient**, not on the score of a whole exterior word. Write \(\mathcal H=(H_1,\ldots,H_k)\), \(k\ge1\), for nested true head ideals all contained in \([6]\) (mask 63), with \(H_1=23\) or 39. Let \(R(\mathcal H)\) be the coefficient of the support string \((\mathcal H,319,895)\) minus that of \((\mathcal H,383,895)\), so the actual change on adding 7 is \(-R(\mathcal H)\). Then \(-R\) is strictly positive for \(k=1,2\), strictly negative for \(k=3\), nonpositive for \(k=4\) with equality exactly when \(H_2=63\), and zero for \(k\ge5\).

Every removed term has 319 in hole 7 and 895 in hole 9: the first must wait for \([6]\cup\{9\}\) but not yet for 7, and the second must wait for \([7]\cup\{9,10\}\) in a nonterminal hole. Thus the bare tail is exactly \(9,7,10,8\), and only the genuine first six vary. On this tail the bare price is
\[
 K=-1596996632+3567648000[4\prec3]+278649000[6\prec5],
 \qquad (W_4,W_5,W_6,W_7,W_9)=(115743000,114162000,112581000,111000000,1581000).
\]
For a direct hand calculation, the first four ideals are 15, 23, 39, 27, with 8, 5, 3, 5 first-four orders. In ideal 15 the two \(3,4\) orders split 4 and 4. Completing the first six gives the following fixed pairs \((N,\sum K)\) keyed by the actual fourth and fifth ideals:
\[
\begin{array}{c|rr@{\qquad}c|rr}
(15,31)&8&1494618944&(15,47)&8&3723810944\\
(23,31)&5&-7984983160&(23,55)&5&-7984983160\\
(39,47)&3&-3955042896&(39,55)&3&-3955042896\\
(27,31)&5&9853256840&&&
\end{array}
\]
The fourth ideal follows from the two minimal predecessors and the true release of 5 and 6; the fifth ideal is 31, 47 or 55. These fixed prefix sums are not a cutoff sign table. Use \(K\) plus all occupied-hole weights on a strict shape and only the repeated-hole weight on a one-double shape, exactly as above.

- With one earlier mark, the strict shapes use its true available \(p=4,5,6\) and the shared-hole shape uses \(p=7\) with 319. This gives \(R(23)=-12,738,913,136\) and \(R(39)=-10,773,654,184\).
- With two earlier marks and second support 63, the shapes are strict \((p,6,7,9)\) for \(p=4,5\), or one double in \((6,6,7,9)\) or \((p,7,7,9)\) for \(p=4,5,6\), whenever the true predecessor test passes. Releasing the second earlier only adds \((4,5,7,9)\) strict or doubles in 4 or 5. For first 23 the four possibilities for the second support \(23,31,55,63\) give \(R=-8,466,593,072,\ -4,264,765,912,\ -5,406,385,912,\ -47,128,752\); for first 39, the choices \(39,47,55,63\) give \(-3,532,894,592,\ -2,213,063,696,\ -2,555,549,696,\ -541,260,800\).
- With three earlier marks, tightening the third to 63 keeps the only possible strict shape \((4,5,6,7,9)\), dropping only nonnegative double terms. With second support 63 the fourth/fifth holes available to the first mark each contribute \(W_6+W_7\), giving bases \(8,048,916,000\) and \(5,589,525,000\). Releasing the second earlier adds only the strict shape and the admissible doubles \((4,5,7,7,9),(4,4,6,7,9),(5,5,6,7,9)\). Substitution in the displayed fixed prefix sums gives minima \(1,865,261,680\) and \(3,939,377,208\) over the four choices of second support. Hence \(R>0\).
- With four earlier marks only a double can occur. If \(H_2=63\), the last three earlier marks and 319 must fit in holes 6 and 7 with at most one double, impossible. Otherwise the actual first two marks can use 4 and 5 (respectively ideal 23 or 39 followed by one of 31, 47, 55), the third can use 6, and the fourth may join 6 or 7, giving positive weight. With five earlier marks the holes \(4,5,6,7,9\) and one double cannot hold all seven marks.

**Original-law controls.** To the frozen ten-head append absolute masks \((23,1343,3967)\) and \((23,1407,3967)\), changing only the true edge \(7<\) the second exterior point. Both are width four and degree seven. The original \((N,\sum\text{score})\) are \((10731,1007677216008)\) and \((9920,958776270560)\). Although the entire score drops, the relevant three-mark coefficient increases from \(-4,117,447,584\) to \(8,621,465,552\). The lead-19 boundary is real: the width-four degree-eight pair with absolute exterior masks \((19,1047,3391,8063)\) and \((19,1047,3455,8063)\) has original \((N,\sum\text{score})=(36294,7215883050192)\) and \((34139,6798117222152)\); its four-mark coefficient changes by \(-10,098,431,496\). Here the 19 support can already occupy hole 3, which is excluded in the paper rule. No representative check is retired by the supplementary rule.

**Recorded dependency change.** The old blocked 3–6-mark support-string procedure started at **18,917** calls. The disjoint six-, five-, four-, and three-mark replacements retire **5,282 + 8,395 + 4,008 + 1,232 = 18,917**, so **zero old calls remain in that specific procedure**. New representative checks (including the 1,513 above), the true-support enumeration and the original Newton sign assembly still bear proof weight. This is a change of proof structure, not a claim that total check counts fell or that L144 is pure paper. The external §12 tally stays **91P + 4F out of 148**; native D9 and unrestricted B.6 are unchanged.

## 17. Nine fifth-code-3 paper rows by true holes before label 9

**Complete paper replacements on the original D9-restricted entrance.** Take the strict counterexample reduction with original mean-rank labels and its A.6 comparison law, exactly as in §1. The [frozen type-0 lines L90–92](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L90-L92) and [L118–122](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L118-L122) have true ten-head \((0,0,1,1,3,7,15,31,d_9,d_{10})\), with \((d_9,d_{10})=(55,7/9/11)\) or \((63,7/9/11/13/15)\). The head is a true lower ideal. In particular \(9\parallel10\), so A.6 gives \(\Pr(10\prec9)<1/3\). The proof below only uses the degree-nine budget on the actual label 10, together with the other original entrance hypotheses; it does not claim uniform positivity of the old scoring rows without those hypotheses.

Delete the physical label 10 and fix a complete true bottom word \(E\). Let \(H_E\) count its actual holes for 10, and \(L_E\) count those before 9. Only labels incomparable with 10 lie between the last true predecessor and first true successor; thus \(H_E\le\nu(10)+1\le10\). Retain only bottom words with \(H_E>0\). Their probability under deletion from the original uniform law is proportional to \(H_E\), and \(\Pr(10\prec9)\) is the resulting weighted mean of \(L_E/H_E\).

If no true successor of 10 occurs before 9, a listed point before or equal to 9 gives a legal hole just before that point whenever all true predecessors of 10 have already appeared. Distinct listed points give distinct holes. If some true successor of 10 occurs before 9, **every** legal hole is before 9: then \(10L_E/H_E=10\) already pays for all the indicators below. This second fact does not assert that the nominal listed holes remain legal or that their count is a lower bound for \(L_E\). The following lower bounds are for \(10L_E/H_E\) in both cases.

| Frozen rows | Distinct candidate holes, specified by the label immediately to their right and the event permitting that hole |
| --- | --- |
| L90, L118, \(d_{10}=7\) | always 6, 9; also 7 when \(7\prec9\), and 8 when \(8\prec9\) |
| L91–92, \(d_9=55,\ d_{10}=9,11\) | 9 when \(4\prec9\); 5 when \(4\prec5\); 6 when \(4\prec6\); also 7 when \(7\prec9\), and 8 when \(8\prec9\) |
| L119–122, \(d_9=63,\ d_{10}=9,11,13,15\) | always 9; 5 when both \(3,4\prec5\); 6 when \(4\prec6\); also 7 when \(7\prec9\), and 8 when \(8\prec9\) |

These predecessor tests follow from the complete head masks: \(D(5)=\{1,2\}, D(6)=[3], D(7)=[4], D(8)=[5]\); both 5 and 6 truly precede 9. For the first group \(D(10)=[3]\) so all four tests just require the listed order relative to 9. For the second, \(D(10)\) is contained in \(\{1,2,4\}\); 5 and 6 already wait for 1,2. In the third, \(D(10)\subseteq[4]\), and the simultaneous test at 5 furnishes the otherwise missing 3 and 4 (the test at 6 only has to furnish 4). The unconditional hole at 9 in that group uses \(D(9)=[6]\).

On the original law, every single forward indicator in the table has expectation \(>2/3\) by A.6 (or is forced by the poset). The simultaneous test at 5 has probability \(>1/3\) by the union bound on its two reverse events. Hence the respective weighted lower bounds are strictly greater than \(2+2(2/3)\), \(5(2/3)\), and \(1+1/3+3(2/3)\), all \(10/3\). This contradicts the A.6 upper bound \(10\Pr(10\prec9)<10/3\), with no generic recombination of independently conditioned words.

### L93: pay the one possible true short hole by recovering 3 as well

[Frozen L93](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L93) is type 0 with \((d_9,d_{10})=(55,13)\); \(D(10)=\{1,3,4\}\). Fix a complete bottom word after deleting **both** 3 and 10. Let \(K\) be the number of hits of \(4\prec9,4\prec6,7\prec9,8\prec9,4\prec5\); it is fixed in the group. For each of the \(n\) true 3-holes \(s\), let \(L_s,H_s\) again count 10's pre-9 holes and all its holes. The quantity \(H_s-L_s=B\) is independent of \(s\): \(3<9\), so moving 3 does not change the part from 9 onward, while every true successor of 10 other than 3 is fixed (indeed \(3<10\)). The signed score \(\Delta=10[10\prec9]-K\) thus sums on this group to
\[
 (10-K)\sum_sL_s-nKB.
\]
If the earliest genuine 10-successor is before 9, every 10 recovery hits the \(+10\) term, and the group is nonnegative.

Otherwise, the candidate holes for the first four events hold as before, since 6,7,8 and 9 all wait for 3. The fifth gives a hole at 5 unless \(4\prec5\prec3\), so \(L_s\ge K\) except possibly for a deficit of one. In that latter order \(K\ge3\): 5 is truly before 6 and 9. As 3 moves right one hole after 5, it is the latest of \(\{1,3,4\}\), so the actual left endpoint for 10 advances one position and \(L_s\) drops by one; \(L_s\ge K-1\) forces at most one deficit hole. If there is a deficit, 3 can also use the distinct earlier holes just before 4 and 5, since 1 is before 4 and no true successor of 3 can obstruct these moves. Thus \(n\ge3\).

Use the actual incomparable point 2 for the additional allowance on a deficit group. If \(4\prec2\), then \(4\prec2\prec5\) because \(2<5\). With 3 in its earliest hole it is before 4, so the additional 10-hole before 2 is real and distinct from all \(K\) listed holes. Therefore \(L_{\mathrm{early}}\ge K+1\) and \(B\le9-K\) by \(H_{\mathrm{early}}\le10\). If \(2\prec4\), point 2 is outside the real 10-window despite being incomparable with 10. This uses one degree-budget point without providing an interior slot, so \(H_s\le9\) and the earlier nondeficit recovery yields \(B\le9-K\) again. Consequently the deficit-group score is at least
\[
 (10-K)(nK-1)-nK(9-K)=nK-(10-K)\ge2.
\]
Without a deficit, each 3-recovery is nonnegative as \(10L_s-KH_s\ge0\), since \(H_s\le10\). All groups are disjoint true original-word groups. Thus \(\mathbb E\Delta\ge0\), whereas A.6 gives \(\mathbb E K>5(2/3)\) and \(10\Pr(10\prec9)<10/3\). This excludes L93 with only the bound on \(\nu(10)\) in the insertion step. L94 genuinely waits for 2, so the extra allowance is unavailable there.

**Acceptance.** D9-restricted external §12, length 10/type 0, nine frozen original rows above; complete independently audited paper replacements with original A.6. Static comparison with all 148 distinct frozen \((\text{length},\text{complete head},\text{type})\) gives no overlap with the 91 prior P rows (the previously included fifth-3 rows were L87–89, L115–117), the four F rows L6/L8/L142/L144, or the four previously repeat-presented L7/L9/L143/L145. The original row cap/sign checks are no longer inputs for these nine D9-restricted exclusions; no old internal leaf count is inferred. Net **9 U→P**: **100 paper + 4 structured finite = 104/148**. The 44 without counted receipts are 40 still awaiting a complete replacement plus the four repeat presentations. L94 is a different proof route and is not included in this paper batch. Native D9 widths and unrestricted B.6 are unchanged.

## 18. L94: a short pre-10 kernel and arbitrary true late tails

[§24](#24-a-common-paper-proof-for-the-remaining-twenty-two-ten-point-rows) now replaces this section's own finite proof of L94 with a complete paper proof. The earlier computations are preserved as checks.

**Complete structured-finite replacement in the D9 restriction.** [Frozen L94](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L94) has type 0 and true head \((0,0,1,1,3,7,15,31,55,15)\). Thus \(9\parallel10\), \(D(10)=[4]\), and label 2 is an actual predecessor of 10; §17's L93 deficit payment does not apply. The alternative comparison score is \(\Delta=10[10\prec9]-K\), with \(K=[4\prec9]+[4\prec6]+[7\prec9]+[8\prec9]+[4\prec5]\), exactly the five actual majority hits of §17. Positivity on whole true exterior words contradicts the original A.6 bounds. It is not necessary to prove positivity of the original rank-score row independently of the original entrance.

**True four-gate entrance.** Retain the strict mean-rank source premises, including the actual two minima and the two code-1 labels, the source rank bounds/displacement, A.6 and §8(16). For any exterior point not waiting for 5 or 6, take a true exterior-minimal ancestor with that property, possibly itself. It has no genuine exterior predecessor. If it does not wait for 4 its full code is one of \(0,1,2,3,5,7\). Codes 0 and 1 are excluded by the minima/code-1 conditions; codes 2,3,5 by the signed fifth-3 rank windows of §1, and code 7 by the true holes before 6/9 and the actual early 7/8 of §17. If it waits for 4 but neither 2 nor 3, its complete code must be 9. The actual \(D(4)=\{1\}\), \(4<7\) give \(2h_4\le h_1+h_7\le10.188\) by the original-weight deletion midpoint. Another midpoint then gives a late actual code-9 point \(y\) the upper bound \(h_y\le(5.094+13)/2=9.047<11-1.79301\), impossible since \(y\) is distinct from the first ten. As in [the earlier gate argument](#four-genuine-exterior-supports), waiting for 5 or 6 gives mask 19 or 39, and otherwise the exterior ancestor gives 11 or 13. **The exclusion of those late witness codes uses the relevant exterior labels' degree-nine bounds.** Only once the true four gates have been obtained does the following arithmetic need no degree constraint on other labels.

**Finite pre-10 computation.** In a fixed complete genuine exterior order, use the least ordered support through each exterior point, i.e. the union of the actual head predecessors demanded so far. These cumulative masks are genuine nested ideals. Stop just before the first exterior point whose mask contains 10. The retained pre-10 portion has length at most four, since 10 has five head incomparables and every pre-10 exterior label must be incomparable with it (by the true ideal and by omission of 10 from its predecessors). There are 24 possible non-10 masks containing a gate, and \(1,24,201,965,3335\) nested sequences of lengths \(0,\ldots,4\), total **4,526**.

For a reproducible exact recurrence, use the 47 true head ideals \(I\) and the ordered exterior pointer. Initialize \((N,F)=(1,0)\) on the empty state. Close with each legal head move \(j\), adding \(N\) to the next count and \(F+Nq(I,j)\) to its score, where \(q(I,j)\) is the sum of weights of the six named \(\Delta\) hits whose second label is \(j\) and whose first label lies in \(I\). To advance one exterior mask \(M\), copy only states with \(M\subseteq I\) to the next pointer, then close again by adding available head labels. This counts actual original extensions and prefixes once. On the full-head state, minima for lengths \(0,1,2,3,4\) are respectively **6227, 4756, 3285, 1814, 343**, attained by repetition of support 511. At the three non-full cut ideals \(831,895,959\), omit states with no legal prefix; minima are respectively **185,448,334**, attained by \(311^4,383^4,447^4\). The same values and all 4,526 sequences were reconstructed independently. The old 24,442 full exterior-word run is a cross-check, not a proof input.

**Why this covers arbitrary late tails.** Append one more exterior label after a fixed such word, at or beyond its first exterior marker demanding 10. If a restoration places the new marker after every head label, deletion gives exactly one old extension with the same \(\Delta\). For the additional restorations freeze the cut immediately when the first marker demanding 10 passes. If 9 has not appeared, all such completions have \(10\prec9\), so each contributes at least \(10-5=5\). Otherwise the cut includes \([6]\cup\{9,10\}\); optional 7 and 8 give the three non-full masks \(831,895,959\) (the full mask cannot yield an additional nonterminal restoration). All six hits are then already determined, even if 7 or 8 is absent. The number of legal future restorations with the new marker nonterminal depends only on the actual cut ideal and the remaining true exterior word, not on the internal prefix order. Multiplying that count by the corresponding **signed** prefix sum yields a nonnegative increment by the three finite bounds. Thus the score cannot decrease under any number of later exterior markers, all necessarily waiting cumulatively for 10.

**Controls and acceptance.** The true chain of four consecutive support-511 external markers has \(\Delta=343\), but a fixed genuine L94 bottom group after deleting 3 and 10 can have 39 completions with score \(-5\); the common-group compensation is essential. At support \(511^5\) the original word count is 4,200 and \(\Delta=-1128\); now 10 has degree ten, outside the allowed pre-10 budget. The frozen complete L94 key is disjoint from the 100 accepted P rows, the four previously F rows and the four historically repeat-presented rows. Accept **one U→F** with the 4,526 pre-10 prefix cases and three exact cut functions still load-bearing. The new external §12 total is **100 paper + 5 structured finite = 105/148**; 39 still await replacement plus four repeat presentations. Native D9 and unrestricted B.6 remain unchanged.

## 19. Ten fifth-code-3 rows by one four-comparison integer kernel

[§24](#24-a-common-paper-proof-for-the-remaining-twenty-two-ten-point-rows) now replaces this section's own finite proof of these ten original rows with a complete paper proof. The earlier computations are preserved as checks.

**Complete structured-finite replacements in the D9 restriction.** The frozen type-0 rows [L95–99](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L95-L99) and [L123–127](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L123-L127) share the complete first eight masks \((0,0,1,1,3,7,15,31)\). Their ninth and tenth masks are respectively \(r\in\{55,63\}\) and \(d\in\{19,23,27,31,39\}\), in the row order shown below. Use the fixed **alternative** score
\[
 G=3([4\prec3]+[8\prec7]+[9\prec8]+[10\prec9])-4.
\]
These are exactly four incomparable reverse directions already covered by the original strict A.6 hypotheses, and hence \(\mathbb E G<0\) on the original law. This route excludes the complete original branches with a fixed alternative score; it does **not** claim to prove positivity of their frozen rank scores without the entrance hypotheses.

### True four-gate reduction, then a bounded covering domain

Keep the original mean-rank order and original true two minima/two code-1 labels, the source rank caps/gaps/displacement and §8(16), and the degree-nine bound including every exterior witness used to obtain the gates. For both nine-point parents the actual late complete codes 2,3,5 are excluded by §1's fifth-code-3 rank windows: the required true relations \(D(y)\subseteq D(9)\), \(D(y)\subseteq D(6)\), \(6<9\) hold. Code 7 is excluded by the ten-hole bound and true holes before 6 and 9 and each early 7/8, as in §17. Code 9 is excluded by \(D(4)=\{1\}\), \(4<7\) and the original-weight midpoint: \(2h_4\le h_1+h_7\le10.188\) gives \(h_y\le9.047<11-1.79301\) for that exterior witness. Codes 0 and 1 are already excluded by the true minima/leaf count. These are the same upper-bound roles as in the earlier true-gate argument, and not cutoff-specific computations on the ten new heads.

A real exterior point waiting for 5 or 6 inherits all bits of 19 or 39. Otherwise choose a true exterior-minimal ancestor among such points, including the point itself. It has no exterior predecessor, and cannot wait for 8, 9 or 10, since each of those in these heads genuinely waits for 5 or 6. If its head support omitted 4 it would lie in \([3]\) and have one of the already excluded codes \(0,1,2,3,5,7\). If it waited for 4 but neither 2 nor 3, the code would be 9. Thus its support contains 11 or 13. This proves that every genuine exterior point, and therefore each cumulative support on a fixed exterior word, contains one of those four gates. It is an independently shown necessary condition, not an implicit default of the old rank-score certificate.

Fix a complete genuine exterior word and complete it to a chain for this one restoration problem, taking transitive closure. This does not add or remove any original extension with the fixed word. Let \(M_i\) be its cumulative complete head support after exterior label \(i\); these are nested true head ideals. Each omission \(j\notin M_i\) forces the actual exterior point \(i\) to be incomparable with head label \(j\): it cannot genuinely wait for \(j\) and it cannot be a predecessor of any head label since the head is a true ideal. Hence
\[
 \#\{i:j\notin M_i\}\le 9-\nu_{\rm head}(j).
\]
Drop the maximal terminal string of full masks 1023; those markers necessarily follow the entire head and have only one actual placement as a fixed suffix, changing no scored comparison. Each of the remaining masks omits at least one point, so the displayed miss budgets imply a finite covering family. It is safe to test the full family of nested proper true ideals with the four gates and these fixed budgets even if some sequences have no realization satisfying all other original hypotheses. The computed completion law uses the real count on the fixed exterior order, not an equal-weight mixture of supports.

### Exact recomputation of the new sign kernel

Use the state \((I,i)\) of a true head ideal and a pointer into one ordered list of masks. Keep \((N,F)\) and initialize with \((1,-4)\) on \((\varnothing,0)\). A true available head \(j\) sends \(N\) and \(F+3Nh(I,j)\) to \((I\cup\{j\},i)\), where \(h(I,j)\) counts the four scored hits whose second label is \(j\) and whose first is in \(I\). An exterior move preserves \((N,F)\) and is allowed exactly when \(M_{i+1}\subseteq I\). For reproducing the prefix search, close the head transitions in increasing mask order at the initial and every later pointer; a new mask \(M\) first filters out head states not containing \(M\), then starts a fresh such closure. From each prefix append each proper gated head ideal containing the previous mask and update all ten missing-label budgets. At every prefix, including the empty one, record the full-head state's score. This is an exact integer recurrence on the original words with the fixed exterior order. Nothing uses numerical coefficients of the historical rank scores.

| Frozen line | \((r,d)\) | True head ideals | Canonical exterior words | Minimum \(G\) | An attaining support word |
| --- | --- | ---: | ---: | ---: | --- |
| 95 | \(55,19\) | 48 | 17,892 | 3,224 | \(511^3\) |
| 96 | \(55,23\) | 46 | 22,012 | 2,655 | \(511^4\) |
| 97 | \(55,27\) | 44 | 21,412 | 2,580 | \(511^4\) |
| 98 | \(55,31\) | 43 | 26,923 | 1,775 | \(79,223,511^3\) |
| 99 | \(55,39\) | 44 | 19,246 | 840 | \(79,223,511^2\) |
| 123 | \(63,19\) | 46 | 22,801 | 3,063 | \(511^3\) |
| 124 | \(63,23\) | 44 | 27,996 | 2,500 | \(511^4\) |
| 125 | \(63,27\) | 43 | 27,198 | 2,524 | \(511^4\) |
| 126 | \(63,31\) | 42 | 34,209 | 1,775 | \(79,223,511^3\) |
| 127 | \(63,39\) | 42 | 24,059 | 741 | \(79,223,511^2\) |

All **243,748** normalized outer words and these minima were independently reconstructed. The tail support notation denotes repetition, not powers of mask values. The positive fixed-word scores, combined with the actual original numbers of completions, contradict A.6. This is the original direct-recurrence baseline, not a count of currently selected checks or of any historical certificate's internal leaves. In the active no-10 base route the old direct whole-word base signs are gone; The former selected bare affine endpoint check now has **zero direct uses**: the final 116 were discharged from existing moment evidence (including 14 literal template self-comparisons). The former low-support strict-moment uses have all been replaced: the last 30,830 keyed low-support requirements give way to the true waiting-for-7 prefix certificate below, but 506 shared keys still serve the older high-support kernel. The 779 bare states and 4,645 fixed-prefix evaluations are active finite inputs, separate from the already retired direct endpoints. True root moments, the replacement block/threshold and Newton kernels, and all source gates remain separate finite dependencies; the ten rows remain F.

**Why a bound only on 10 cannot be substituted here.** At L96, attach the complete real exterior chain with cumulative core supports \(311^4\,823^{57}\,895^{524}\) (each absolute mask is that support plus all earlier exterior labels). The four chains \(1<6<9<\text{all exterior labels},\ 2<5<8,\ 4<7,\ 3<10\) cover the order, and \(\{7,8,9,10\}\) is a true antichain, so the width is exactly four. Label 10 still has degree nine, but label 8 has degree 589. The original recurrence gives \(N=70,036,372\) and the four hit counts \((3,365,470,\ 2,832,830,\ 70,006,976,\ 17,174,572)\), giving \(G=-5,944\). The later genuine supports wait for 10 while allowing 8 to be last in the head. This is a countercontrol to a broader score/two-template assertion, not a D9 counterexample and not an example satisfying the A.6 budgets (in particular \(9\prec8\) is too frequent).

**Acceptance.** D9-restricted external §12, ten original length-10/type-0 rows and their complete frozen heads above, with disjoint independent source and mathematical checks. The new keys are absent from all 100 current P rows, all five current F rows, and all four historical repeat presentations in the frozen 148-row catalogue. Accept **ten U→F** on the fixed four-comparison recurrence: **100 paper + 15 structured finite = 115/148**. Of the 33 without counted receipts, 29 still require a full replacement and four are repeat presentations. Neither native D9 widths nor unrestricted B.6 change.

### High-support true tails as short integer blocks

This supplement keeps the same ten frozen length-10/type-0 rows, four true gates, D9 miss budgets, and original-word *alternative* score \(G\) from §19. It gives a structured-finite tail proof for one subfamily. It does not replace the pre-tail proof of \(G(E)>0\), delete the entire original outer-word kernel, or raise a row's grade.

Discarding the forced full-support end as before, split at the **first** cumulative support containing 10. The initial sequence \(E\) therefore omits 10 throughout. Use the following new route only if this first support \(U\) misses at most two head labels. If its only missing label is \(x\), the remaining proper tail is just \(U^a\), since the supports are nested. If it misses \(x,y\), the proper tail is either \(U^a\), or \(U^aV^b\) with \(V=U\cup\{x\}\) (or the other choice after exchanging the names), \(a,b\ge1\). **Retain \(V\) only if it is a true head ideal.** A point of \(U\) cannot be treated as an eventual parent of an earlier restored label, and one may not add \(x\) while still missing its genuine head predecessor \(y\). Omitting the ideal test would incorrectly add 496 blocks and 712 words. For two missing labels and residual miss budgets \(r_x,r_y\) after \(E\), a pure tail admits \(1\le a\le\min(r_x,r_y)\). In a mixed tail choose \(1\le a\le\min(r_x,r_y-1)\), and then \(1\le b\le r_y-a\); for a one-missing block the allowed repetitions are simply at most its residual budget. This uses the original ten per-label budgets, not a word-length cap substituted for them.

**Exact signed coefficients.** For fixed \(E\), let \(A_x\) be the original-score sum of \(E\)-restorations ending in head label \(x\), and \(B_{xy}\) the sum ending in the two consecutive head labels \(x,y\) (in that order, after the entire exterior sequence \(E\)). These follow from the same ideal recurrence with the indicated final one or two named head moves fixed. The one-missing tail gives \(G(EU^a)=G(E)+aA_x\). For two missing labels and \(V\) adding \(x\), the exact signed sum is
\[
 G(EU^aV^b)=G(E)+a(A_x+A_y)
 +\binom{a+1}{2}(B_{xy}+B_{yx})+bA_y+abB_{xy}.
\]
Use \(b=0\) for a pure two-missing tail. The extension in which all new labels follow the whole head contributes \(G(E)\) by deletion. Each eligible last head label opens one additional prelast slot. For a restoration ending \(x,y\), \(U\) can use two nonfinal slots plus the final slot; there are \(\binom{a+2}{2}=1+a+\binom{a+1}{2}\) placements. If \(V\) has a nonfinal placement on that same word, it must be after \(x\), and all \(U\) then lie before \(y\), contributing \(b(a+1)=b+ab\) more placements. In the reverse end \(y,x\), no such extra \(V\) placement is available. This is an exact disjoint count of original restorations with the actual identity and order of exterior points retained.

Generating the legal pre-10 sequences and then these budget-bounded blocks, rather than scanning full tail repetitions as separate proof arguments, gives the following independently reconstructed partition:

| First support containing 10 and proper tail | Original normalized outer words | Short integer blocks | Minimum full \(G\) |
|---|---:|---:|---:|
| One missing point, constant | 63,009 | 38,208 | 2,836 |
| Two missing points, constant | 20,558 | 13,988 | 4,005 |
| Two missing points, then one is filled | 33,311 | 16,431 | 4,780 |
| **This subfamily** | **116,878** | **68,627** | **2,836** |

The exact minima describe the full score; to prove positivity here use \(G(E)>0\) from the retained §19 base computation and prove only that the added-tail score is nonnegative. On the feasible blocks the minima of the one-miss \(A_x\), two-miss \(A_x+A_y\), \(B_{xy}+B_{yx}\), and mixed-tail \(A_y\) are, respectively, \(635,1027,224,635\). Only the mixed \(639\to767\) support change has a negative cross coefficient, in **510** blocks. These signs concern the eligible high-support blocks, not arbitrary single-hole tail additions with no 10 in their support.

**A common finite payment for the 510 blocks.** Here \(U=639=[7]\cup\{10\}\), \(V=767=U\cup\{8\}\), \(x=8,y=9\). Put \(c=|E|\). Each support in \(E\) is contained in \([7]\), since it precedes \(639\) and omits 10. Physical 8 has five remaining external miss slots before \(E\), and every element of \(E\) uses one; hence \(a\le5-c\). It suffices to prove \(A_9(E)+(5-c)\min(B_{8,9}(E),0)>0\). The relaxed pre-tail family uses all nested gated true supports in \([7]\) of length at most \(|D(10)|\) (at most five, by the genuine 10 budget), with no further miss filtering. This covers **9,842** such prefixes over the two ninth masks and five tenth masks.

To compress this payment, fix 9 last for \(A_9\), and 8,9 last for \(B_{8,9}\). The corresponding terminal fill ideals are 767 and 639. For each original recovery retain the last exterior label in each occupied **nonterminal** hole. The retained marked subsequence \(T\) then uses strictly distinct holes. An omitted label is restored in the same hole as the next retained label, or in the terminal fill hole if there is no next one. Nested supports imply that this reverse operation is legal and exact. Let \(\mathcal A(T),\mathcal B(T)\) be the original-score sums of the strict markings in these two respective cuts. Then \(A_9(E)=\sum_{T\subseteq E}\mathcal A(T)\) and likewise for \(B_{8,9}\); the sums are over actual subsequences, not just distinct support words. Since \(\min(\sum B,0)\ge\sum\min(B,0)\), and \(k=|T|\le c\), the sought payment is bounded below by
\[
 \sum_{T\subseteq E}\left(\mathcal A(T)+(5-k)\min(\mathcal B(T),0)\right).
\]
For exact reproduction use the original four comparison score on each head word ending in the stated suffix. For every strict marked sequence \(T\), count its placements in successively visited head-prefix ideals strictly before the corresponding fill ideal, with a placement allowed exactly when the real marked support lies in the current ideal. A strict slot is used at most once; a head word gives its actual score times that count. With 9 last, \(D(9)=55\) versus \(63\) cannot change either set of restorations, so the two ninth masks share the fixed coefficients. The five possible actual \(D(10)\)'s give:

| \(k=|T|\) | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| Nonempty fixed coefficient records | 5 | 75 | 370 | 1,140 | 2,104 | 917 |
| Lower bound for \(\mathcal A(T)+(5-k)\min(\mathcal B(T),0)\) | 635 | 324 | 40 | −120 | −127 | −40 |

The **4,611** fixed coefficient records initially replaced the 9,842-prefix payment scan, not the entire 68,627-block tail argument. The paper payment below now supersedes this coefficient dependency for the negative cross term; retain the numerical table here for replay only. Using the multiplicities \(\binom ck\), the payment bounds for \(c=0,\ldots,5\) are \(635,959,1323,1607,1564,780\). Thus \(A_9+aB_{8,9}\ge635\) whenever that signed cross term occurs; the exact 510-block budget-endpoint check has minimum 2174 and is a cross-check of the common bound. All other tail increments are already nonnegative by the separate coefficient signs above. The finite computation uses the exact prefix/slot recurrences, not the historical author verifier.

**Actual failure of a smaller local grouping.** For L99 with \(E=(39)\) (one exterior label \(g\) whose complete head support is 39), take \(a=3\) and the projected true bottom word \(2,1,6,g,10,5\) after removing the moving labels \(3,4,7\) and the relevant tail labels \(8,9\). In the \(B_{8,9}\) cut, restoring just \(3,4,7\) gives 20 actual words of score \(-5\); the corresponding \(A_9\) cut permits the true \(8\) positions, giving 26 words of score 10. Thus even \(A_9+3B_{8,9}\) on that fixed bottom is \(-5\). On the same projection, allowing actual positions of label 5 gives four disjoint parts (before 6; between 6 and \(g\); between \(g\) and 10; after 10). Their \((A_9,B_{8,9})\) score sums are \((264,1),(67,-5),(34,-5),(10,-5)\), hence the original combined scores are **267, 52, 19, −5**. This is a genuine obstruction to paying each such bottom word separately, not a negative full \(G\) or a D9 counterexample. It records a real release that a later paper proof would need to account for.

**Scope.** This option compresses the high-support tails of **116,878/243,748** existing words; **126,870** words are outside it. Positivity of \(G(E)\) still uses the existing finite prefix computation, and these new coefficient bounds still carry weight. The ten rows remain structured finite, external §12 remains **100P+15F = 115/148**, and no native D9 or unrestricted B.6 count is changed.

#### Paper payment across the true positions of label 5

For the 510 signed \(639\to767\) blocks above, the factor that remained to pay was \(A_9(E)+aB_{8,9}(E)\), multiplied by the positive repeat count \(b\) in the mixed-tail expression. In this subsection its positivity is proved on every genuine bottom-word group by allowing the real positions of head label 5. Thus the previous **4,611 fixed marked-subsequence coefficients** are no longer a proof dependency for that payment: they may still be used as an independent arithmetic check.

Both \(A_9\) and \(B_{8,9}\) have 9 last; the latter additionally fixes 8 next to last. Let \(E\) omit 10 and use only gated supports in \([7]\), let \(c=|E|\le |D(10)|\le5\), and freeze a genuine bottom word \(\rho\) after deleting \(3,4,5,8,9\). Its length is \(n=5+c\); write \(h=n+a\). The D9 budget of 8 imposes \(c+a\le5\), hence \(h\le10\). We also distinguish the larger local domain \(c+a\le10\), giving \(h\le15\). Use the ordinary nominal gaps of \(\rho\), numbered by how many retained points have already appeared. If label 4's true cutoff is no later than label 3's, transpose 3 and 4 from each \(3\prec4\) recovery. Their common lower release is just 1 and the transposition remains in the true windows, with all actual 5/8/exterior placement data retained. If \(H\) is the number of true 8-slots after releasing \([5]\), and \(L\) of these slots are before 7, the paired contribution is \(H+a+6L\); unpaired \(4\prec3\) terms are positive. It remains to consider the strict opposite cutoff order.

**A true three-window sum.** In this latter case \(\rho\) starts with \(12\) or \(21\). An exterior point before the second minimum would have to pass gate 13 and wait for both 3 and 4, making their cutoffs equal; the other retained head points wait for 1 and 2. With \(r=f_\rho(1)\in\{1,2\}\) the three true gap sets for \(3,4,5\) are
\[
 [r,u],\quad [r,v],\quad[2,w],\qquad 2\le u<v<P=f_\rho(7).
\]
The true \(w\le9\): length ten is possible only for \(c=5,D(10)=[4]\cup\{5\}\), so retained 10 already supplies a true cutoff for 5. Here \(f_\rho\) means the actual one-based rank on \(\rho\). For a fixed triple of gaps, \(j\) denotes their maximum and \(M\) the product of factorials of their same-gap occupancies. In the \(A_9\) count, 8 can be put in \(H=n+1-j\) actual positions, \(L=(P-j)_+\) before 7; in the \(B_{8,9}\) count, 8 is already fixed after 7. In the score \(G\), 9 follows both 8 and 10, hence the total for the triple is
\[
 3ML+(H+a)\Psi,\qquad
  \Psi=\begin{cases}
   -M&g_3<g_4,\\
   2M&g_3>g_4,\\
   M/2&g_3=g_4 .
  \end{cases}
\]
In particular the comparison is genuinely split in two when 3 and 4 share a gap. Reducing \(P\) to \(v+1\) can only lower the positive \(8\prec7\) contribution. Put \(C_j=h+1-j,\ f_j=3(v+1-j)_+\). After pairing 3,4 in their common window their per-unit contribution is \(P_+(j)=f_j+C_j/2\); the remaining \(g_4>u\) part contributes \(P_-(j)=f_j-C_j\).

**Actual right endpoint, not a fictitious slot.** Let \(S(w)\) be the resulting lower-bound sum over all 5-slots through \(w\), let \(\delta_k\) be the contribution of the 5-slot \(k\) alone, and write \(\ell=u-r+1,\ t=v-u,\ R=h-u\). For \(2\le k\le u\) the common-window cumulative multiplicity through maximum \(j\ge k\) is \((j-r+2)(j-r+3)\). Shifting \(k\) later moves common-window weight towards smaller \(P_+\) and leaves the remaining part fixed, so \(\delta_k\) is nonincreasing there. For \(u<k\le v\), direct real-gap counting gives
\[
 \delta_k=\ell(\ell+1)P_+(k)+
 \ell\left((k-u+1)P_-(k)+\sum_{j=k+1}^{v}P_-(j)\right),
\]
which is nonincreasing by the linear slopes of \(P_+,P_-\). At the join \(\delta_{u+1}-\delta_u=(t-2\ell-1)R-2t^2-(3\ell+7)t-\tfrac72(\ell+1)(\ell+2)<0\): if the coefficient of \(R\) is positive, then \(t\ge4\) and \(R\le13<2t+3\ell+7\). For \(k>v\), \(\delta_k=\psi C_k\), where \(\psi=\ell((\ell+1)/2-t)\). If \(\psi>0\), its integrality gives \(\psi\ge\ell/2\), \(\ell\ge2\), and \(\delta_v=3\ell(\ell+t+2)+(\psi-\ell)C_v>0\), using \(C_v\le13\). Hence \(S(w)\ge S(2)\). If \(\psi\le0\) and the **actual \(w<v\)**, first compare \(S(w)\) to \(S(2)\). If \(S(w)\ge S(2)\), take the left bound directly. Otherwise \(\delta_w<0\), since the slot contributions through \(v\) are nonincreasing and the sum after the first slot is negative. Only in this latter case may one extend the arithmetic endpoint to \(v\), as doing so lowers the sum. If \(w\ge v\) already, the later increments are nonpositive. This explicitly justifies using a right endpoint at or beyond \(v\), even when the true deadline for 5 did not reach \(v\).

**The two endpoint inequalities.** At \(w=2\), lowering the common contribution to \(P_+(u)\) gives
\[
 S(2)\ \ge\ (\ell+1)\left[(\ell+2)\left(3(t+1)+\frac{R+1}2\right)+t(2t+1-R)\right].
\]
Relative to \(t=1\) the bracket increases by \((t-1)(2(t+1)+3\ell+7-R)\ge0\). The value at \(t=1\) is at least \(h+43\), since \(\ell\ge1,\ u\le\ell+1\). Equality can occur at \(r=u=w=2,\ v=3,P=4\), for example with the empty prefix in the tenth-mask-23 head on bottom word \((2,1,10,7,6)\).

At the right endpoint \(W\ge v\) in the \(\psi\le0\) case, the coefficient of \(h\) is \((W+1)\psi\) for \(r=2\) and \((W+1)\psi+t-u-1\) for \(r=1\), both nonpositive. For the latter, if \(t>u+1\) then \(-\psi=u(t-(u+1)/2)>t-u-1\). Thus raise \(h\) to its bound 10 or 15 before extending the arithmetic endpoint to \(W=9\), which can only lower the result. For \(r=2\), summing the 5-weights gives \(X_j+Y_j/2,X_j-Y_j\) in the common and remaining parts, where
\[
 X_j=\tfrac32((v+1)(v+2)-j(j+1)),\qquad
 Y_j=10h-35-\tfrac12j(j+1).
\]
These include the two extra 5-orders when its hole coincides with one of the two restored labels. Increasing the common cutoff from \(u-1\) to \(u\ge3\) changes the total by
\[
 vX_u+(3u-v-3)Y_u-t(t+1)\{u+(t+2)/3\}.
\]
If \(3u-v-3\ge0\), the first term already dominates the last one. Otherwise \(u=3,v=7,8,9\); the first minus the last is at least 530, and the negative middle term is at most \(3\cdot115\) in magnitude. Thus it is enough to take \(u=2\). The difference \(r=1\) minus \(r=2\) is nondecreasing in \(u\), since one newly shared hole replaces a negative weight by two positive ones. At \(u=2\), writing \(z=v-3\), the differences for \(h=10,15\) are \(103+18z+37\binom z2+7\binom z3\) and \(143-27z+37\binom z2+7\binom z3\), both positive over the permitted integers. Finally the \(r=u=2\) scores for \(h=10,15\) are respectively \(57+5z+35\binom z2+7\binom z3\) (minimum 57) and \(57-45z+35\binom z2+7\binom z3\) (minimum **2** at \(z=2\), by its successive differences). The right branch is therefore no worse than the left bound \(h+43\) in D9, and either branch gives at least 2 in the stated wider domain. No scan of real cutoff vectors carries these endpoints.

**True original-word calibrations.** Use L127 with its frozen head and notation for consecutive exterior labels above. \(E=39^2,\ a=3,\ b=1\) has absolute exterior masks \((39,1063,3711,7807,15999,32511)\), width five D9, 89,055 original words and score 115,659. On the genuine projection \((1,2,6,g_1,g_2,10,7)\), the six actual 5-positions after \(2,6,g_1,g_2,10,7\) respectively contribute \(246,112,83,50,13,-20\) to \(A_9+3B_{8,9}\): the last is negative, but the complete projection pays it with total 484.

At the relaxed boundary \(E=39^4,\ a=6\), the literal bottom \((2,1,6,g_1,g_2,7,g_3,g_4,10)\) gives \((r,u,v,w,P,n)=(2,2,5,9,6,9)\). There are 238 \(A_9\) words of score 122 and 50 \(B_{8,9}\) words of score \(-20\), giving exactly **2** when \(c+a=10\). With \(E=39^3,\ a=8\), remove \(g_4\) from that true bottom. The counts are 188 and 45, respectively, with scores \(142,-18\), hence **\(-2\)** when \(c+a=11\). This last local failure is not a full-tail failure: the complete pre-tail coefficients are \(12964,-768\), so \(12964+8(-768)=6820>0\), and the complete \(39^3\,639^8\,767\) order has 533,392 words of score 661,472. The two relaxed cases are not claimed inside the original D9 miss budget. These original counts and all endpoint inequalities were independently checked.

**Dependency update only.** The paper payment replaces the preceding 4,611-coefficient use for the 510 negative mixed blocks; that coefficient proof remains available as a cross-check. The representation and nonnegative coefficient checks of the 68,627 eligible blocks, the old finite proof of \(G(E)>0\), and the other 126,870 normalized outer words are unchanged by this payment. The next subsection takes a disjoint subset of that residual. This does not remove the whole outer-word kernel, nor change any of the ten row grades; external §12 remains **100P+15F=115/148**.

#### A first support of seven points: three-slot compression and paper payments

Keep the same ten frozen heads, original gates, degree budgets and alternative score \(G\). In the residual normalized-word domain not covered by the preceding high-support route, take precisely those words whose **first cumulative support containing 10** has size seven. Split the word uniquely as \(E\,U_1^{a_1}\cdots U_k^{a_k}\), with \(E\) omitting 10, \(U_1\) that first support, and each subsequent proper support a strictly larger true head ideal. Thus \(1\le k\le3\), every \(a_i\ge1\), and an actual exponent vector is admissible exactly under the same per-label miss caps of §19's normalized covering family. A terminal full-support string is still removed.

For each fixed \((E;U_1,\ldots,U_k)\), preserve the last tail label of each occupied nonterminal head hole. Those retained labels occupy distinct, increasing head holes. An omitted tail label goes in the hole of the next retained tail label, or after the full head if there is none. Their nested supports make both directions legal, including when earlier retained exterior labels share the first tail hole. There are at most three eligible nonterminal head holes from the first support of size seven. If \(C_E(T)\) is the signed original count with marked tail subsequence \(T\) placed strictly this way, the full count is exactly
\[
G(EU_1^{a_1}\cdots U_k^{a_k})
 =G(E)+\sum_{1\le|\mathbf j|\le3} C_E(U_1^{j_1}\cdots U_k^{j_k})
                                    \prod_{i=1}^k\binom{a_i}{j_i}.
\]
A reproducible integer recurrence first closes the original \((I,i)\) head states through \(E\); for each mark \(M\), retain states \(M\subseteq I\) with \(I\) non-full, make at least one genuine head move, then close the head transitions. This gives the strict coefficient with the original \(-4\) initialization and all four signed-hit updates. The first mark can share the last \(E\)-label's actual hole; two marked tail labels cannot share a head hole. Nonterminal omitted labels retain their actual identities and original order in the inverse reconstruction.

| Distinct proper tail supports | Existing normalized words | Integer blocks | Exact minimum \(G\) |
|---|---:|---:|---:|
| 1 | 4,852 | 3,337 | 4,238 |
| 2 | 23,667 | 11,189 | 4,888 |
| 3 | 11,064 | 4,902 | 7,600 |
| **This subfamily** | **39,583** | **19,428** | **4,238** |

Of these blocks **19,100** have no negative coefficient, and **328** have a negative coefficient. The numbers distinguish terms from full scores: the least *full* score on the 328 blocks is **12,341**; the full domain's minimum is **4,238** at the single-support word \((623)\) of L127 (2,860 true restorations). At L127 the independent contrast \((575,639,767)\), with absolute exterior masks \((575,1663,3839)\), has 7,204 restorations and score 12,341, true width four and maximum degree six. Three strictly occupied nonterminal head holes there force the final core order \(7,8,9\); of the 62 bare orders at those cuts, 17 hit \(4\prec3\), and each hits \(10\prec9\). Its cubic mixed coefficient is therefore \(3\cdot17-62=-11\), not the sign of its full score.

**326 negative blocks: allow 10 to have already appeared in a support in the paper payment.** Absorb the first size-seven run into \(H=EU_1^{a_1}\). In these blocks all its supports lie inside 639; now some may include 10. In the remaining tail, write \(b\) for the number of support-639 labels between \(H\) and the support-767 run, including \(b=0\) for the direct jump. The increment per 767 label is
\[
A_9(H)+b B_{8,9}(H), \qquad |H|+b\le5
\]
by the real missing-8 budget. The paper argument above still fixes the complete true bottom \(\rho\) with \(3,4,5,8,9\) removed. In particular it keeps 10 and every prefix label in its actual position. If an exterior marker already waiting for 10 now supplies a deadline for 3, 4 or 5, that deadline comes from its retained real position. In the \(u<v\) branch \(\rho\) still begins \(12\) or \(21\): a marker waiting for 10 cannot precede the second minimum, and the other earlier markers still obey the four true gates. The three-window score, the otherwise applicable transpose of 3 and 4, and the true-right-endpoint argument for \(w<v\) are unchanged.

The only larger window is the right end for 5, now \(w\le10\). Write \(n=5+|H|\), \(h=n+b\le10\). The left bound is \(h+43\). On the eligible right branch raise \(h\) and the arithmetic right endpoint to 10 and 10; the summed weight is now \(Y_j=66-\tfrac12j(j+1)\). The potentially negative adjacent differences at \(u=3,v=7,8,9\) retain at least \(530-3\cdot66>0\), so take \(u=2\) as before. With \(r=u=2,z=v-3\), the result is \(57+4z+35\binom z2+7\binom z3\); moving to \(r=1\) adds \(104+17z+37\binom z2+7\binom z3>0\). Thus the difficult cutoff order gives at least **48**, also at \(b=0\). The terms before the 767 run are covered by their separately checked nonnegative tail coefficients and the retained \(G(E)>0\) base.

**Two remaining negative blocks, both L99.** For \(E=(311,311)\), the tails are \(823^a895^c\) and \(823^a831^b895^c\). Both 311 labels omit 4, which has only three external misses available, and 823 still omits 4. Thus \(a=1\); each negative \(\binom a2 c\) term is actually absent. In the three-support block the real missing-8 budget gives \(a=b=c=1\) when all support runs occur. The only negative term left is \(-2abc\); use the real \(cA_8(E)\) term in the same block, with \(A_8(E)=1044\) from 1,359 actual original words ending in 8. The resulting full three-support example has 16,897 words and score **25,415**. No new independent word or source alias is spent to pay a coefficient.

#### A true end-at-8 increment, with a four-mark bound

For the same frozen heads, let \(A_8(H)\) be the original-score sum of the restorations of a fixed nested gated exterior word \(H\) with 8 as the last **head** label and all of \(H\) before 8. This is a different cutoff question, not a blanket sign assertion for all new tail coefficients. If the exterior chain has a terminal string of support 895 (every head label other than 8), its members occupy only the last available slot before 8 in this count. Delete them there by a bijection. Other markers omit 8. Write \(H\) for the resulting normalized word.

If no marker in \(H\) waits for 9 while omitting 10, then \(A_8(H)\ge A_8(\varnothing)\) by a true exchange, with **no four-mark length condition**. Compare to the original subfamily where every marker is in the final available hole just before 8. In any negative added restoration we have \(3\prec4\), \(9\prec10\) and score \(-1\). If 4 is already before the actual 9, or if 10 does not need 4, exchange 9 and 10. Otherwise the actual positions \(9,4,10\) become \(4,10,9\). In the latter case old 9 has all genuine predecessors of 10 other than 4; it also already waits for 3, so the new 4 still follows 3. No exterior label crossed by 9 can wait for 9 without also waiting for 10, and it cannot already have waited for the old 10 in that interval. All exterior positions and the placement of 8 are unchanged. Each transformation has at most one inverse from an image, so the resulting word of score \(+2\) can pay both possible losses. The added restoration still uses a nonterminal hole in the end-at-8 law; the old \(A_8(\varnothing)\) subfamily is not spent.

For the remaining case assume \(|H|\le4\) and retain the real missing-10 allowance, at most \(|D(10)|\), but do not require the other head budgets in the check of this local increment. There are **33,586** relaxed normalized words across the ten frozen rows (including the empty word for each). Mark the last exterior label in each distinct strictly nonterminal hole before the fill ideal 895. Here \(C(T)\) is the coefficient of the marked subsequence \(T\) in this end-at-8 law. On each valid bare head order ending in 8, assign \(T\) distinct increasing head holes, with each mark's complete head support contained in the true preceding ideal and each hole strictly before the fill ideal. The coefficient is the bare word's full \(G\) times the number of those exact placements, summed over genuine head orders. Thus \(A_8(H)=\sum_{T\subseteq H} C(T)\) over actual marked subwords, not over a set of distinct support values. Use \(s(M)=C((M))\); all **246** single-mark coefficients are at least 14.

If a marked subword has no marker waiting for 9 and omitting 10, the same exchange now with its fixed distinct mark positions proves that \(C(T)\) is nonnegative. For other subwords and a fixed complete head, intersect the actual preceding ideals over *all* admissible strict placements, independently at each marked coordinate. The resulting support vector still gives the same strict placements: it contains the original supports, and by definition every original placement contains this tighter vector at each coordinate. For reproduction on one bare head order, the earliest allowed slot of the next mark is the maximum of its earliest true support slot and the preceding mark's earliest slot plus one. If the last of these exceeds the last nonterminal hole, that order has no strict placement. Otherwise intersect these earliest prefix ideals over the participating bare orders. Within an original head group, de-duplicate the resulting vectors and take the least sum of \(s(M)\) over their original subword preimages. No independence of marked locations is assumed.

| Marked subword length | Distinct tight representatives | Negative representatives | Uniform upper bound on \(-C(T)/\sum_{M\in T}s(M)\) when negative |
|---|---:|---:|---:|
| 2 | 331 | 50 | \(1/7\) |
| 3 | 1,533 | 339 | \(1/20\) |
| 4 | 3,007 | 828 | \(1/50\) |

A given real single mark participates in at most three pairs, three triples and one quadruple, so its total charged share is at most \(3/7+3/20+1/50=419/700<1\). This pays all negative higher interactions and proves \(A_8(H)\ge A_8(\varnothing)\) in the four-mark range. The **331/1,533/3,007 representative checks remain load-bearing** in the obstructed subdomain; the exchange alone does not establish this range for all true words.

At L96 use \(H=311^4\,823^{24}\), with each absolute exterior mask given by its cumulative support plus all earlier exterior labels. There are exactly four markers omitting 10 and physical 10 still has degree nine, but 8 has degree 32. The original end-at-8 law has 32,536 words and \(A_8(H)=-100\). Thus keeping the true cutoff allowance at 10 does not justify dropping the four-mark range for 8 when a blocker is present. This is a local score failure outside the stated bound, not a counterexample to the conjecture.

**Dependency update only.** The 39,583 existing words here move out of the original direct outer-word scan, leaving **87,287** of its former 126,870-word residual. The **19,428** block coverage, its remaining coefficient signs and the finite prefix proof of \(G(E)>0\) are not retired. Neither the older high-support route's block coverage nor its already-superseded 4,611 payment coefficients are counted again. The ten rows stay structured finite and external §12 still reads **100P+15F = 115/148**; neither native D9 width counts nor unrestricted B.6 change.

#### A fifth mark for the local \(A_8\) inequality, and a separate four-mark use

**Five true D9 marks: a local extension, not a tail retirement.** Normalize \(H\) by deleting the forced final string of 895 at the end-at-8 cut, as above. Keep all ten original head miss budgets, real nested ideals and original four gates. There are **17,915** true normalized rows of length five in the ten fixed heads. The exact append test from §19 is used with no support containing 8 and no support equal to 895; each step appends a nested gated true ideal and subtracts its omitted labels from their individual budgets. Statistically separate the raw words, the blocked words, and the tight representatives of those with a negative strict fifth coefficient:

| Frozen row | Length-five words | With a wait for 9 omitting 10 | Negative fifth coefficient | Tight negative representatives |
|---|---:|---:|---:|---:|
| 95 | 1,211 | 0 | 0 | 0 |
| 96 | 1,533 | 0 | 0 | 0 |
| 97 | 1,533 | 0 | 0 | 0 |
| 98 | 3,222 | 1,148 | 136 | 76 |
| 99 | 1,401 | 0 | 0 | 0 |
| 123 | 1,277 | 0 | 0 | 0 |
| 124 | 1,598 | 0 | 0 | 0 |
| 125 | 1,533 | 0 | 0 | 0 |
| 126 | 3,151 | 1,077 | 106 | 50 |
| 127 | 1,456 | 0 | 0 | 0 |
| **Total** | **17,915** | **2,225** | **242** | **126** |

A wait for 9 while omitting 10 creates the same obstruction to the exchange as before. Use exactly the strict end-at-8 recurrence above on each allowed \(H\), now with each of the five marks put in distinct slots before the fill ideal. On each admissible bare head order the earliest increasing cut sequence is obtained by taking the next maximum of its actual readiness slot and one past the preceding earliest cut. Then intersect the actual prefix ideals across the admissible bare orders at each coordinate. For each fixed complete head and tight support vector the strict placement set and original score are unchanged; use the minimum of the sums of the five original single-mark coefficients \(s(M)\) in its preimages. The independently checked negative fifth coefficient divided by this single-mark sum is at most \(34/10777<1/300\). A sharp ratio identity occurs for L98 with supports \((19,23,23,55,383)\), absolute exterior masks \((19,1047,3095,7223,15743)\): the actual fifth coefficient is \(-34\), the five singleton sum is 10,777, and the complete \(A_8(H)\) is positive at 55,990 on 36,800 words. The 126 count is for **negative tight representatives**, not all blocked words or all strict cut vectors.

All lower marked subwords still use the signed allowances just established for lengths at most four. A given one of five real marks belongs to at most four pairs, six triples, four quadruples, and one quintuple. Thus its total allowance is at most
\[
 \frac47+\frac6{20}+\frac4{50}+\frac1{300}=\frac{401}{420}<1.
\]
This proves the same \(A_8(H)\ge A_8(\varnothing)>0\) for normalized length five under the stated true D9 budgets, with the tight signed fifth coefficients still load-bearing in the obstructed subdomain. It **retires zero old complete outer-word tests on its own**: any new tail marker of support 895 also omits 8. The true original budget of 8 admits at most five omissions here, so with a nonempty 895 tail the prefix to which \(A_8\) is applied necessarily has length at most four, not five.

**The remaining old complete-word subset with a genuine terminal 895.** Separately take the residual 87,287 normalized words still checked directly after the preceding seven-point supplement. Select exactly those whose first cumulative support containing 10 has size at most six and whose last support is 895. Each has a unique representation \(E\,895^a\) with \(a\ge1\) and \(E\) not ending in 895. The first support containing 10 is already in \(E\), since 895 has size nine. Every marker here omits 8 by true nesting, so \(|E|+a\le5\) and \(|E|\le4\).

On the same original exterior word the exact identity is
\[
 G(E\,895^a)=G(E)+aA_8(E).
\]
Indeed all appended markers wait for the other nine head labels. Putting every appended marker after the full head gives exactly the original \(G(E)\) subfamily. Otherwise 8 must be last among the head labels and the whole fixed exterior \(E\) must already precede 8. The pre-8 portion of the appended chain is its unique nonempty initial sequence, of any length \(1,\ldots,a\); these choices give the same original score, including both comparisons involving 8. Terms neither duplicate nor mix across underlying exterior words. The previous **four-mark** \(A_8(E)\) result applies, and \(G(E)>0\) is the retained §19 finite proof on this actual prefix. The five-mark result above is not used in this retirement.

For replication enumerate the same nested gated head ideals under the original missing-label budgets in §19, save the position of the first support requiring 10, and group exactly the terminal-895 words with that first support of size at most six. Uniqueness is by the ten-row frozen head plus the complete support word. For each selected word strip its maximal terminal 895 run to get \(E\), de-duplicate within its original head, and apply the signed ideal recurrence if independently comparing the old result. The independent per-row counts and minima are:

| Frozen row | Original full words leaving direct verification | Distinct actual bases \(E\) retained | Min \(G(E)\) (cross-check) | Min \(A_8(E)\) (cross-check) | Min full \(G\) (cross-check) |
|---|---:|---:|---:|---:|---:|
| 95 | 1,359 | 996 | 12,181 | 2,626 | 14,807 |
| 96 | 826 | 604 | 10,566 | 2,266 | 12,832 |
| 97 | 644 | 490 | 11,772 | 2,541 | 14,313 |
| 98 | 400 | 308 | 10,422 | 2,241 | 12,663 |
| 99 | 658 | 469 | 8,082 | 1,896 | 9,978 |
| 123 | 1,359 | 1,021 | 11,576 | 2,554 | 14,130 |
| 124 | 827 | 622 | 10,031 | 2,210 | 12,241 |
| 125 | 644 | 490 | 11,724 | 2,565 | 14,289 |
| 126 | 400 | 308 | 10,374 | 2,265 | 12,639 |
| 127 | 652 | 479 | 7,617 | 1,856 | 9,473 |
| **Total** | **7,769** | **5,787** | **7,617** | **1,856** | **9,473** |

The tight L127 example is \(E=(567)\), \(a=1\), with absolute masks \((567,1919)\). There are 3,972 base restorations of score 7,617 and 817 original end-at-8 restorations of score 1,856 from that same base. The full 4,789 restorations have score 9,473.

**Accounting.** It is this separate connection of a known four-mark inequality to the exact old-word subset that retires **7,769** direct full-word sign judgments, leaving **79,518** of the previous 87,287. In particular the **5,787** bases are not retired; all still belong to, and must be proved by, the retained §19 computation. The positive four-mark payment, the other sign dependencies of the preceding block routes and the role of the new local five-mark check are unchanged. The ten rows remain F; external §12 stays **100P+15F=115/148** and the native D9 widths and unrestricted B.6 are unchanged.

#### A true positive append after a low first support for label 10

Keep the ten frozen heads, the four true gates, the same complete original exterior order, and the same alternative score \(G=3([4\prec3]+[8\prec7]+[9\prec8]+[10\prec9])-4\). This supplement treats precisely the normalized words whose **first cumulative support containing 10** has size at most six, disjoint from the high-support and seven-point cases. Let \(E\) be the old exterior word, and append a label with proper cumulative true support \(M\) containing 10. Either it is the first such support and has size at most six, or \(E\) already has such a first support. All supports remain genuinely nested and gated. Then
\[
 G(E,M)>G(E).
\]
If the appended label instead has full support 1023, its placement is forced after the complete head, and it preserves \(G(E)\) exactly as before. This theorem changes neither the true normalization nor the frozen entrance.

An exterior marker that is the first to wait for 10 with support of size at most six cannot wait for 7, 8 or 9. Waiting for 7 would require \(1,2,3,4,7,10\) and at least one of 5,6 by the true predecessors of 10; waiting for 8 or 9 likewise requires at least seven labels. Since cumulative supports are nested, **no old exterior label waits for 9 while omitting 10**: all markers before the first one waiting for 10 lack 9, and all those after it retain 10.

### Divide at the actual head ideal when the new label appears

The genuine words in which the new label is after all ten head labels are in score-preserving bijection with the restorations for \(E\). Each remaining word has a unique proper actual head ideal \(J\) present as the new label is appended, and \(M\subseteq J\). Keep the full old exterior word before that label. Its actual remaining suffix is the true bare head suffix outside \(J\). Each following sign argument pays just one such \(J\)-group; **there is no separately counted global 9/10 exchange subsidy**.

- If 9 belongs to \(J\) but 7 and 8 do not, the sign already hits \(9\prec8\); 5 has genuinely appeared, and 7 and 8 have identical remaining predecessor requirements and no distinct true successors in the bare suffix, so exchanging them adds the \(8\prec7\) hit in half the suffix weight.
- If 9 does not belong to \(J\), the sign hits \(10\prec9\). If 8 is present and 7 absent, every word also hits \(8\prec7\). If 7 is present and 8 absent, \(9\prec8\) has fraction at least \(1/3\) in the bare suffix. With 6 present the remaining predecessors of 8 and 9 are the same. Otherwise 5 must be present by the actual 10-support, and the suffix on \(6,8,9\) has just \(6<9\); exactly one of its three true orders has \(9\prec8\).
- If 9, 7 and 8 are all absent, again \(10\prec9\) holds throughout. With 5 present the bare 7/8 symmetry gives \(8\prec7\) in half the tail weight. If 5 is absent then 6 is already present by the frozen 10-support, so the remaining predecessors of 9 are contained in those of 8, with both remaining upper sets empty. The true interchange of an \(8\prec9\) suffix is legal and gives \(9\prec8\) with fraction at least \(1/2\).

These cases give nonnegative groups. The remaining proper true cuts are **\(735,767,895,959\)**, each handled with its own original suffix:

**\(895\), last head label 8.** Its sign is \(3[4\prec3]+3[10\prec9]-1\). For a negative word exchange 9 and 10; if the genuine 4-deadline obstructs it, use the actual three positions \(9,4,10\) and refill \(4,10,9\). For the heads in question \(D(10)\setminus\{4\}\subseteq D(9)\), and \(3<9\). Each crossed exterior label in the old \(9\prec10\) interval omits 10 and therefore omits 9. The swaps preserve \(J\) and all actual exterior positions, as well as \(3\prec4\) in these losses. Each positive image has at most two unique negative preimages, at cost one each and value two. The genuine head sequence \((1,2,4,3,5,6,7,10,9)\) followed by the old exterior word, the new marker and label 8 is in this cut and hits both remaining comparisons. Its positive count cannot be used by either type of negative preimage. Thus the cut is strictly positive.

**\(959\), last head label 7.** This already has \(8\prec7\). A negative word must have \(3\prec4\) and \(8\prec9\prec10\), so \(4<8\) puts 4 before 9. The ordinary true 9/10 swap now suffices, preserving the cut and all actual exterior placements. Each negative word spends a different image of score at least two. A nonempty cut therefore has strictly positive sum.

**\(735,767\), respectively fixed final head order \(6,9\) or fixed last head label 9.** Both have \(10\prec9\); the group score is \(3[4\prec3]+3[8\prec7]-1\). Remove the fixed head suffix and fixed appended marker, then delete \(3,4,5,8\) from each word to obtain a genuine bottom word \(\rho\), keeping all old exterior labels. Let \(R\) be the true last allowed 8-gap, just before the first old exterior label that waits for 8, or the terminal bottom gap if there is none. That exterior label also genuinely waits for \(3,4,5\); their right deadlines are consequently no later than \(R\). If 7 is after \(R\), every restore of 8 precedes it and the score is positive. Otherwise let \(P\) be 7's actual bottom position, \(q\) the maximum of the three restored gaps and the common release of 8 from labels 1 and 2, and \(M_0\) the factorial same-gap multiplicity for \(3,4,5\). Write \(\Psi\) for the sum of \(3[4\prec3]-1\) in that same-gap count. The contribution is exactly
\[
 3M_0(P-q)_+ + \Psi(R-q+1).
\]
This is the earlier three-window cross-5 payment, with \(n=h=R,\ a=0\). Only 8's right gap is truncated; 3,4,5 still have their required true intervals. If 4's deadline is no later than 3's, use the original 3/4 transpose. Otherwise the bottom still begins \(12\) or \(21\), since a gate passing earlier than the second minimum waits for both 3 and 4, giving equal deadlines. The original arithmetic comparison to the right endpoint (including the test of \(S(w)\) against \(S(2)\) before extending an actual \(w<v\)) applies with \(w\le R\le10\). Its left lower bound \(R+43\) and the positive right bound suffice; the argument does not require \(R\ge5\). Thus each nonempty cut is strictly positive, even if there already was an old external deadline for 8.

At least one of \(7,8,9\) is absent from every proper \(M\) containing 10, since their true head predecessors and 10 together cover the full head. Each is truly maximal in the head, and the cut containing every head label except one such missing maximal label contains \(M\). That cut has genuine restorations (complete that core ideal, all old exterior labels and the new one, then the missing maximal label). It is one of the strictly positive cuts just established. This proves strict positivity of the full additive score, not of each original added word.

### One missing-label budget suffices for the proof, exact D9 for the counts

To get \(R\le10\) it is enough to have the **single missing-label budget**
\[
 |E|+1\le\max_{i\notin M}(9-\nu_{\rm head}(i)).
\]
Every omitted label has been omitted throughout the cumulative head sequence. In particular genuine D9 implies this condition, though the proof itself does not need the other omitted-label budgets. Support \(M\) contains 1 and 2 as predecessors of 10. If 3 is omitted its intrinsic budget is five on the heads where this occurs; among the remaining possibly omitted labels, only 9 in the ninth-mask-63 head can have a budget exceeding five, and that budget is six. Hence \(|E|\le5\), the bottom word has length \(5+|E|\le10\) at cut 767 and one less at cut 735, so the true \(R\) is no larger. The wider numerical cross-check retains the true budget for markers omitting 10 before the first such support, but otherwise replaces the full per-label checks by the displayed maximum condition at each append. This independently gives **1,403 first appends and 73,401 later appends, 74,804 total**, with least recorded increment **1,115**. These numbers are a cross-check, **not** a remaining sign dependency or a reported count in the wider mathematical domain.

**Exact original calibrations.** L127 absolute exterior masks \((551,1647,3839)\) (cumulative supports \(551,623,767\)) give true width four, maximum degree seven, and 8,219 full restorations of score 13,657. At the unique nonterminal new cut 767 there are 1,375 actual added words of score 1,193, the remainder being the old score 12,464. Fixing the true order \((1,3,4,2,6,10,g_1,g_2,g_3,9)\) and restoring 5,7,8 gives 84 words of score \(-24\). Releasing 3 and 4 too, with \((1,2,6,10,g_1,g_2,g_3,9)\) retained, gives 948 actual words, the two hit counts \(324,270\), and score \(834\). This demonstrates the real cross-release payment; it does not label each subword positive.

Outside the single-budget range at L127, take \(E=551^3\,623^{11}\) and append 767. The genuine degree of physical 9 is then 18, although the missed-10 budget is still respected. The 17,948 added restorations at the real cut give **\(-257\)**, but the entire true exterior word still gives 260,782 restorations and score **358,106** (base score 358,363). This is a boundary to the local append inequality, not a negative full score or a D9 counterexample.

### Independent head-by-head anti-join with the prior 895 receipt

Count using exactly §19's nested gated true supports and **all** original D9 head budgets, recording the first occurrence of a support containing 10. In the low-support subfamily, a previous 895-retirement entry is present exactly when the final proper support is 895. No prior high-support or seven-point receipt is shared. The following are counts of fixed true normalized exterior words, not head orders, coefficient blocks or raw aliases.

| Frozen row | Base words with no support containing 10 | First low-support append | Later low-support append | Already retired terminal 895 | Net direct sign checks retired now |
|---|---:|---:|---:|---:|---:|
| 95 | 1,191 | 98 | 5,396 | 1,359 | 4,135 |
| 96 | 4,481 | 79 | 3,201 | 826 | 2,454 |
| 97 | 4,526 | 76 | 2,682 | 644 | 2,114 |
| 98 | 11,083 | 60 | 1,652 | 400 | 1,312 |
| 99 | 4,481 | 52 | 2,189 | 658 | 1,583 |
| 123 | 1,139 | 116 | 7,456 | 1,359 | 6,213 |
| 124 | 4,335 | 96 | 4,440 | 827 | 3,709 |
| 125 | 4,335 | 76 | 3,662 | 644 | 3,094 |
| 126 | 10,682 | 60 | 2,268 | 400 | 1,928 |
| 127 | 4,335 | 66 | 2,974 | 652 | 2,388 |
| **Total** | **50,588** | **779** | **35,920** | **7,769** | **28,930** |

In particular the exact D9 cross-check finds minimum first increment 5,416 and minimum later increment 1,117, but the direct low-domain tests are no longer bearing. This covers **36,699** words mathematically and replaces **28,930** live direct full-word tests after exact subtraction of the **7,769** already retired. The old **79,518** direct words are now **50,588** genuine base words with no marker waiting for 10. Their positive \(G(E)\) remains a necessary finite input; every low-domain stretch uses its own such base and the strict append proof above. Other high-support and seven-point block coverage and remaining arithmetic are unchanged, and the dependence already retired in their cross-5 payments is not counted again. External §12 remains **100P+15F=115/148**; no native D9 width or unrestricted B.6 number changes.

#### A fixed strict-hole kernel for three no-10 base entrances

Work inside the **50,588** accepted normalized no-10 base words that still used their exact \(G(E)\) sign in the preceding subsection. Keep the same frozen ten heads, true gated nested supports, full head miss budgets and four original comparison counts in \(G\). Select the following disjoint entrances by the **first** true cumulative support \(S\) of a nonempty fixed exterior word, and retain one empty base per head:
1. \(S\) contains 9 (and still omits 10).
2. \(S\in\{191,223,255\}\).
3. \(S=127\).

The first type contains 808 words, the second 618, the third 318, and the ten empty bases give **1,754** in all. On a no-10 head ideal, the last two cases are exactly the supports of size at least seven that omit 9. Thus it is the **union** of the three nonempty cases, not necessarily each case on its own, that is closed under nonempty actual marked subsequences. A subsequence may, for example, move from a first support of 191 to a first support containing 9. True nesting preserves the union condition, and deleting marks only loosens the genuine per-label miss budgets. There is no new table of raw reference aliases.

### The marked-word reconstruction and which cases really carry integer checks

Fix a bare true head order. For every occupied **nonterminal** head hole of a restoration select its last exterior marker. The resulting subsequence \(T\) occupies strictly distinct, increasing nonterminal holes. Restore an unmarked label in the hole of the next marked label, or in the forced terminal hole if there is no next one. True nesting guarantees this reconstruction and records original same-hole orders exactly. Write \(K(T)\) for the sum of the original \(G\)-values of the bare head orders in which \(T\) is restored in strict holes, counted once per such valid strict insertion. Then
\[
 G(E)=\sum_{T\subseteq E} K(T)
   =\sum_{\mathbf j}K(U_1^{j_1}\cdots U_s^{j_s})\prod_i\binom{a_i}{j_i}
   \quad\text{if }E=U_1^{a_1}\cdots U_s^{a_s}.
\]
The summation is over **actual positions** of the marked subsequence, not only distinct support strings; \(K(\varnothing)=G(\varnothing)\).

For a word \(T=(T_1,\ldots,T_q)\) of nested true ideals, a legal strict restoration exists **if and only if**
\[
 |T_i|\le9-q+i\qquad(1\le i\le q).
\]
Necessity follows because another \(q-i\) distinct nonterminal holes must follow the \(i\)-th occupied hole. For sufficiency, extend the true nested ideal chain to a bare head word by taking successive linear extensions of its differences. In that word greedily use \(p_i=\max(|T_i|,p_{i-1}+1)\), with the first assigned hole at least \(|T_1|\); the displayed inequality ensures every \(p_i\le9\). To recompute integer \(K(T)\), start with the empty ideal, \((N,G)=(1,-4)\), and close the genuine head moves, accruing the existing four-hit score increments. For the next marked \(T_i\) retain only ideals containing it, append the marker, **require one actual head move immediately after it**, and then close any additional head moves before the next mark. This pairs an inspected hole with its unique first real head step, prevents repeated use of a single head hole, and prevents putting a supposedly strict mark in the terminal hole. Do not compute a new sign for a support sequence failing the strict capacity test: its coefficient is exactly zero.

| Frozen row | Starts with 9 present | Starts at 191/223/255 | Starts at 127 | Nonempty strict-hole keys used | Infeasible strict keys (zero) |
|---|---:|---:|---:|---:|---:|
| 95 | 49 | 30 | 14 | 77 | 16 |
| 96 | 103 | 60 | 30 | 97 | 96 |
| 97 | 104 | 60 | 30 | 98 | 96 |
| 98 | 174 | 99 | 55 | 98 | 230 |
| 99 | 103 | 60 | 30 | 97 | 96 |
| 123 | 29 | 30 | 14 | 58 | 15 |
| 124 | 54 | 60 | 30 | 58 | 86 |
| 125 | 54 | 60 | 30 | 58 | 86 |
| 126 | 84 | 99 | 55 | 58 | 180 |
| 127 | 54 | 60 | 30 | 58 | 86 |
| **Total** | **808** | **618** | **318** | **757** | **987** |

There are exactly **1,744** nonempty \((\text{frozen head},T)\) keys after taking the union of marked subsequences. The capacity test gives **377,250,130** strict nonempty keys in the three first-support classes respectively; all 757 have nonzero integer \(K\) in this frozen calculation. The other 987 are structural zeros. The ten empty matrices are separate (least empty score **2,201**). These are shared strict integer moments still used in the proof, not a count of full exterior-word signs.

### Positivity from these fixed moments

For a word starting with 9 present, every nonempty \(T\) also starts with 9 present. The fixed minima of degrees \(1,2,3,4\), with true zeros allowed, are bounded below by \(-125,0,-28,-16\); degree five is zero. Since 10 is omitted from every mark, the actual length is at most \(|D(10)|\le5\). The expansion gives \(2201-5\cdot125-\binom53 28-\binom54 16=1216\) as a common lower bound.

For a word starting at 191, 223 or 255, let \(b\) count non-511 markers and \(t\) count the marker 511. The possible non-511 supports in this branch lie in \(\{191,223,255,447\}\); 447 can result from a true subsequent addition of 9. A strict subsequence has at most one 511, as it requires the ninth and last nonterminal head hole. All non-511-only interactions of degree at least two are nonnegative. The fixed lower bounds are: any non-511 singleton at least 511, the singleton 511 at least \(-125\), a non-511 paired with 511 at least \(-327\), and two non-511 followed by 511 at least \(-56\). All higher interactions in this branch vanish by the strict capacity bound. Thus
\[
 G(E)\ge 2201-125t+511b-327bt-56\binom b2t.
\]
Since the coefficient of \(t\) is negative, take \(t=5-b\). The resulting integer polynomial \(1576-859b+159b^2+28b^3\) has minimum **718** at \(b=2\) on \(1\le b\le5\). This suffices in particular for the shared bound 274, without a scan of actual exterior words.

For a word beginning with 127, its true nested sequence is \(127^aV^b511^t\), with \(V=255\) or 383 (if present; these are incomparable head ideals), and \(a+b+t\le5\). From the same fixed matrices, all possible negative terms, and just the positive terms needed to pay them, give
\[
\begin{split}
G(E)\ \ge\ &2201-125t+b(511-271t)\\
&+a\left(1962-345b-463t-226bt-206\binom b2\right)\\
&+\binom a2(824-166b-206t).
\end{split}
\]
For reproduction the contributing supports are, respectively, \(511,V,V511;\ 127,127V,127511,127V511,127VV;\ 127^2,127^2V,127^2 511\), with the displayed coefficient bounds; the remaining feasible coefficients for this branch are nonnegative. At \(a=1\) use \(b+t\le4\): the first bracket has total deductions at most 2,794, \(b(511-271t)\ge-302\), and \(t\le5\), so the total is at least **442**. At \(a\ge2\), \(b+t\le3\), both brackets are at least 151 and 206 respectively, and the outside part is positive. The minimum coefficient-based proof bound across the three cases is stronger than the conservative shared **274**.

Direct original-word recomputation is a cross-check, not a proof input for these signs. The respective actual minimum full scores are **1,701, 1,376, 2,193**; the ten empty scores have minimum 2,201. The true attaining L127 word for the whole selected subdomain is \((223,511,511,511)\) with absolute masks \((223,1535,3583,7679)\). It has 4,738 original restorations and four hits \((1904,1968,1311,1593)\), giving exactly \(G=1376\).

**Accounting.** The union and the ten empty bases take **1,754** full-word checks out of the direct **50,588** base kernel, leaving **48,834**. The **757** strict integer matrices and ten empty matrices still carry this structured-finite proof; the above case inequalities are not a computation-free replacement. Starts 79, 95, 111 in the same original no-10 list are disjoint from these accepted entrances and not included in this retirement. Neither the earlier high-support, seven-point and low-append dependency changes nor the external row count are counted again. External §12 remains **100P+15F=115/148** and neither native D9 width nor unrestricted B.6 changes.

#### A shared two-template finite proof for all no-10 bases

This supplies a complete alternative to the remaining **48,834 direct whole-word \(G(E)>0\) signs** for bases omitting 10. The mathematical domain is the full frozen **50,588** true words in §19, including the 1,754 whose direct signs had already been replaced by the preceding strict-hole method. Keep the same ten complete heads, independently proved true gates 11/13/19/39, nested proper true supports, all ten head budgets and original four comparisons in \(G\). This does not claim a paper proof or enlarge the original domain.

**An exact affine tail.** Write any such normalized word uniquely as \(E=H511^b\), where \(H\) is empty or its last true support is not 511. Every non-511 support in \(H\) is still gated and omits 10; once 511 has appeared, all later supports in this no-10 word must be 511. Appending 511 only uses the remaining missing-10 budget. The exact allowed range for the named root \(H\) is
\[
 0\le b\le |D(10)|-|H|,
\]
with \(H\) already passing the other head budgets. For a fixed \(H\), let \(A_{10}(H)\) be the sum of \(G\) in the genuine restorations of \(H\) where 10 is literally last. In an actual restoration of the new run, each marker must follow labels \(1,\ldots,9\). If 10 is not last among head labels, or if there is already a marker of \(H\) after 10, all \(b\) markers are forced after the full head together with the original exterior word. Otherwise there are \(b+1\) true ways to split this ordered run around the final 10, retaining the same original score for each. Therefore
\[
 G(H511^b)=G(H)+bA_{10}(H).
\]
For the integers \(G(H),A_{10}(H)\) use the exact true ideal state \((I,t)\) of §19, with the actual outer order fixed, initial signed score \(-4\), and increment \(+3\) for a scored hit when its later head label appears. \(G(H)\) is the completed state, and \(A_{10}(H)\) is read at actual cut \(I=511\) after the complete pointer in \(H\), then with the real final 10 appended. That last move adds none of the four comparison hits. This is the same original-count law, not a distribution on virtual cutoffs.

**The two candidates and the only switch lengths.** At total length \(c=|H|+b\), define \(T_1(c)=511^c\); for \(c\ge2\) define \(T_2(c)=(79,223,511^{c-2})\). They are both genuinely feasible over their indicated lengths on every frozen head: 79 and 223 are nested gated true ideals and each head label other than 10 is omitted by at most two of these markers, within its real budget. The \(T_1\) intercepts in row order \(95,\ldots,99;\ 123,\ldots,127\) are
\[
 (3575,3123,3048,2778,2310;\ 3438,3000,3024,2754,2201),
\]
with slope \(-117\) in the first five rows and \(-125\) in the next five. The \(T_2\) values at length 2 are
\[
 (8909,7640,7964,7139,4416;\ 8774,7523,7964,7139,4317),
\]
with subsequent slope \(-1788\). Thus the smaller real template is \(T_2\) **only** at L98/L126 of length 5 and L99/L127 of length 4; it is \(T_1\) at every other allowed length. There is no equality between the two templates at a common length. In particular the lowest actual value of the lower envelope is **741**, at L127 of length 4.

**One bearing endpoint for each actual affine segment.** On the actual integer \(b\)-range for \(H\), split consecutive lengths just where the controlling template changes. On each segment compare
\[
 D_H(b)=G(H)+bA_{10}(H)-\min_i G(T_i(|H|+b)).
\]
Here the minimum is only over defined templates and is a single affine expression on this segment. Compare the right endpoint if the difference has negative slope, and the left endpoint otherwise, including a constant difference. There is **one** comparison per segment, not both numeric endpoints. A zero comparison identifies a zero at the selected endpoint (if the slope is nonzero), or its whole segment (if the difference is zero and constant). If a segment with one zero has any other lengths, the next possible positive value on it is given by the absolute integer slope. This allows exact equality and positive-minimum counts without making the original complete words a second bearing sign test.

| Frozen row | True no-10 words covered | Roots \(H\) | Bearing affine endpoints | Equality words | Least strictly positive difference |
|---|---:|---:|---:|---:|---:|
| 95 | 1,191 | 965 | 965 | 4 | 669 |
| 96 | 4,481 | 3,290 | 3,290 | 5 | 243 |
| 97 | 4,526 | 3,335 | 3,335 | 5 | 320 |
| 98 | 11,083 | 6,557 | 9,892 | 6 | 22 |
| 99 | 4,481 | 3,290 | 4,255 | 5 | 2 |
| 123 | 1,139 | 923 | 923 | 4 | 669 |
| 124 | 4,335 | 3,196 | 3,196 | 5 | 243 |
| 125 | 4,335 | 3,196 | 3,196 | 5 | 320 |
| 126 | 10,682 | 6,347 | 9,543 | 6 | 22 |
| 127 | 4,335 | 3,196 | 4,119 | 5 | 2 |
| **Total** | **50,588** | **34,295** | **42,714** | **50** | **2** |

For reproducibility enumerate all nested proper true head ideals that omit 10 and meet a gate in the root, **excluding 511** during root generation, and update each original missing-label budget at every step. Include the empty root. Attach the actual \(b\)-range above and use only the segment endpoint selected by its signed slope. The root integers and these endpoint signs were independently reconstructed. There is exactly one equality word for each frozen head and each legal total length: the actual smaller template. For a true strict-gap control at L99, \(E=(223,511,511)\) has complete absolute exterior masks \((223,1535,3583)\), with 4,255 original restorations and hits \((1644,1779,1289,1615)\), giving \(G=1961\). The same-length templates have scores 1959 and 2628; the strict gap is **2**, also attained at L127. All segments therefore give \(G(E)\ge\min_iG(T_i(c))\ge741>0\).

**Accounting.** This can replace the remaining **48,834** old direct whole-word base comparisons, so that old direct no-10 sign kernel has **zero** entries left. It does not abolish base computation: the **34,295 root pairs of exact integers** and **42,714 selected affine endpoint signs** are still load-bearing, as are the original source gates and budgets. The 1,754 already replaced by the preceding route are not a second net reduction. Nor is this the retirement of the distinct high-support and seven-point block coverage or their remaining finite coefficients. The earlier routes remain usable in their own domains; their counts are not added to this one as concurrent sign dependencies. External §12 remains **100P+15F=115/148**, with no native D9 width or unrestricted B.6 adjustment.

**Optional mechanism for the first supports 79, 95, 111 (not an additional retirement).** In any fixed genuine no-10 word \(E\) of length \(c\), classify the actual restores by the number \(j\) of external markers that pass **before** the first hole where all of \([9]\) have appeared. These are its actual first \(j\) markers \(T=E_{\le j}\), with their true same-hole orders. Let \(\alpha(T),\beta(T)\) be their signed counts with all of them passing before that hole, with 10 respectively not the last or the last head name. The remaining \(c-j\) exterior labels have only the terminal placement in the former case and \(c-j+1\) real splits on the two sides of 10 in the latter case. The \(j=0\) group is the actual \(511^c\) count, and
\[
 G(E)=G(511^c)+\sum_{j\ge1}\{\alpha(E_{\le j})+(c-j+1)\beta(E_{\le j})\}.
\]
If an early prefix contains 511 its term is zero. The shared alternative for these three first supports uses **1,656** exact non-511 prefixes (lengths \(1,\ldots,5\): \(30,160,440,736,290\)) for these two integer moments. Recompute them on the original ideal states by allowing exterior moves only before \([9]\) is full, and using the separate cut \(I=511\) for \(\beta\). On L99 and L127 for first support 79 at total length 4, combine the \(j=2,3\) terms **with their actual second support fixed**, including the possibility of no third early marker. Their joint possible debit is \(-1188\), attained via \((79,223)\), with complete lower bounds **840,741**, respectively. Taking the two separate minima would spend deficits from incompatible second supports.

| First support | Whole mathematical bases | Lower bounds by lengths \(1,2,3,4,5\) | Actual least full \(G\), for checking |
|---|---:|---|---:|
| 79 | 1,430 | \(4485,3633,2529,741,862\) | 741 |
| 95 | 710 | \(4219,3466,2662,634,2456\) | 1,105 |
| 111 | 550 | \(4375,3748,3121,2082,1818\) | 2,121 |

This is a structured-finite alternative only on these **2,690** bases, already included in the all-root proof. For example L98 changing the genuine first support 79 to 95 in \((79,223,511^3)\) removes exactly 951 words of score \(-747\), changing the complete score 1775 to 2522; the exterior missing counts at 7,8,9,10 have not changed. The initial true release, not a marginal budget, distinguishes these cases. The optional 1,656 prefix moments are not added to the chosen 42,714-endpoint kernel and **no additional** 2,690 old signs are retired.

**A checked 79/223 tail-move pilot.** Keep the ten frozen heads, actual gates and **all** D9 budgets. Suppose \(E=79^a223^b511^t\), \(a,b\ge1\). If \(a>1\) one copy of 79 can be moved to the 511 tail with a strict decrease of \(G\); if \(b>1\) the same holds for a copy of 223. The other early type must remain, and the total exterior length does not change. The new supports are again nested and no new missing-label budget is consumed. Iteration therefore reaches \(T_2(a+b+t)\); this proves the old envelope inequality on these roots even where \(T_1\) controls it.

Write \(L=|D_H(10)|\), \(A(a,b)=A_{10}(79^a223^b)\), and \(G(E)=G(79^a223^b)+tA(a,b)\). The actual range is \(t\le L-a-b\). Both 79 and 223 omit the real label 6; on L98 and L126 its available missing budget is four (its head predecessors are \(1,2,3\) and its sole head successor is 9). The pairs \((1,4),(2,3),(3,2),(4,1)\) on each of those two rows are therefore absent. The true pilot contains **54 roots and 100 exterior words**, with root counts \(3,6,6,6,6\) and word counts \(4,10,10,16,10\) in each group of five rows. The bigger cap-10-only shape list is not a D9 count.

For a check of the slope, use the true ideal recursion above. If \(A(a,b)=\sum_{i,j}K_{ij}\binom ai\binom bj\), then \(K_{00}=-117/-125\), \(K_{10}=-735/-727\) in the two groups, \(K_{01}=-327\), and \(K_{11}=-609\). The other nonzero coordinates on the actual triangle \(a+b\le4\) are
\[
 K_{20}=-746,\quad K_{02}=-56,\quad
 K_{30}=-320,\quad K_{21}=-322,\quad K_{12}=-85,\quad
 K_{40}=-52,\quad K_{31}=-60,\quad K_{22}=-20;
\]
omit coordinates outside that head's actual triangle. These differences can be read by terminating the original recursion at \(I=511\) and applying ordinary Newton inversion; all nonconstant \(K_{ij}\le0\). Thus the score difference before and after either permitted move is affine nonincreasing in \(t\) and is smallest at \(t=L-a-b\). The mixed \(K_{11}=-609\) is not a sum of two single-marker effects: with the original 10 last, subtracting the one-marker terms leaves 79 and 223 in **different** actual preterminal holes. The tied-hole contributions cancel against the lone 223 term; placing both at the final hole contributes only the constant term. This gives \(A(1,1)=-1788\), the tail slope of \(T_2\).

At \(t=L-a-b\), take the signed difference \(G(E)-G(\text{moved }E)\). For a move of 79 use \((x,y)=(a-2,b-1)\); for a move of 223 use \((x,y)=(a-1,b-2)\). The following are the actual Newton coefficients in basis \(1,y,x\), truncated to \(1\) on L95/L123. On every other row the degree-two samples are outside the true pilot. To reproduce the entries, retain the real \(I,t\) recursion for each of the original and moved words, and take the value at \((0,0)\) and the two unit differences where feasible. This is the complete Newton inversion on each true triangular lattice; every displayed coefficient is positive.

| Frozen row | Move 79 | Move 223 | Selected old endpoints replaced, \(T_1/T_2\) |
|---|---|---|---:|
| 95 | 8096 | 3325 | 2/0 |
| 96 | 4768, 2268, 8191 | 1870, 2261, 2268 | 5/0 |
| 97 | 5257, 2431, 8433 | 2140, 2306, 2431 | 5/0 |
| 98 | 2215, 1280, 6725 | 793, 2120, 1280 | 5/5 |
| 99 | 1932, 1272, 6569 | 63, 1626, 1272 | 2/5 |
| 123 | 8122 | 3325 | 2/0 |
| 124 | 4806, 2268, 8191 | 1870, 2261, 2268 | 5/0 |
| 125 | 5313, 2431, 8433 | 2140, 2306, 2431 | 5/0 |
| 126 | 2279, 1280, 6725 | 793, 2120, 1280 | 5/5 |
| 127 | 1974, 1272, 6569 | 63, 1626, 1272 | 2/5 |

The least permitted drop is **63**. On L127 the real width-four D9 word \((79,223,223,511)\), with absolute exterior masks \((79,1247,3295,7679)\), has 14,676 restorations and score 804. The three position-wise moves give scores \(1634,741,741\): the admissible redundant-type moves pay 63, but equal averaging over all three positions would sum to a *negative* drop \( -704 \). Conversely the real word \((79,79,223,511)\), absolute \((79,1103,3295,7679)\), has 21,948 restorations and score 2715; its three moves yield \(741,741,3834\). The real mechanism is to keep both releases, not to move a fixed early position or average across all positions.

**Accounting after exact replay.** Independently rejoin to the previous 42,714 comparisons by frozen row, true root, controlling template, actual affine segment and selected endpoint. The **44 nontrivial roots** (at least one redundant early marker) account for exactly **58** previous endpoint usages, \(38\) against \(T_1\) and \(20\) against \(T_2\), all replaced by the **52 signed Newton coefficients** just displayed with the common slope moments above. The other ten pilot roots are the \(T_2\) roots themselves, with 14 endpoint usages retained. The selected bare endpoint count is now **42,656**; the **34,295**-root accounting does not automatically change. Keep the Newton coefficients separate from the bare endpoint count. This replacement is not another coverage gain on the 2,690 optional words or the previous 1,754-word route; it does not cover general first support waiting for 7. The proof remains structured finite, and §12 remains **100P+15F=115/148**.

**All genuine first-7 roots with at least three early markers.** The previous move extends to the same ten heads and all original D9 budgets. Let \(E=P Q R\,511^t\) be a real no-10 word whose first true support contains 7, with \(P,Q,R\) the non-511 part, \(|R|\ge1\). Retain \(P\) and move the **second** marker to a rebuilt 511 tail, except on the complete word \((79,223,255,511)\), where the **third** marker must move. Each move strictly reduces \(G\), keeps the total length, and reduces the number of non-511 markers by one. The transformed exterior word describes a **new** legitimate support chain: keep the other marker identities and order, reinsert the moved identity after them with true core support 511, and give each marker all earlier exterior markers as real predecessors. Nested supports stay nested, absolute predecessor relations are reconstructed, and every omitted head-label count weakly decreases (that at 10 is unchanged). This is not a transposition of labels in a fixed poset or an assertion that the old restorations all survive.

For reproducibility let \(K(T)\) denote the exact original score for the displayed subsequence \(T\) at **strictly distinct nonterminal** holes, retaining the genuine rename-free order. For a complete fixed exterior word mark just the last actual label in each occupied nonterminal hole. Unmarked labels are recovered at the next marked hole or the terminal hole, uniquely because the supports are nested. Using subsets of *positions*, including repeated supports as distinct labels, compare the strict expansions of \(E\) and \(P R\,511^{t+1}\). For every actual subsequence \(S\) of \(R\) the surviving difference is
\[
 A(S)+tB(S),\qquad
 A(S)=K(QS)+K(PQS)-K(S511)-K(PS511),\qquad
 B(S)=K(QS511)+K(PQS511).
\]
There can be at most one strict 511 hole, namely \(I=511\); when \(t=0\) the \(B\) terms have no use. For the exceptional move of a third marker \(M=255\), the corresponding difference is the sum over \(S\) a subsequence of \(P Q\) of \(K(SM)-K(S511)+tK(SM511)\).

For these heads the seven non-511 true ideals containing 7 and an outer gate are \(79,95,111,127,223,255,383\). The genuine nested first two yield 23 pairs. Enumerate nested non-511 supports under **every** original head missing-label budget; append only the true remaining allowable 511 suffix. Index the payment columns by \((P,Q,n,t)\) where \(n\) is full length. There are **138** realized columns. For each \(|S|=j\), take the minimum of \(A(S)+tB(S)\) over actual heads, nested roots and marked subsequences in that column, and sum the minima with weights \(\binom{|R|}{j}\). To tighten the finite coefficient keys, for each \(T\) intersect all its possible strict cut ideals at each coordinate, and remove 10 from these intersections. They still contain the required supports and are contained by every old cut, so exactly the same original strict restores are counted. Recompute scores by the ideal recursion, forcing a real head step immediately after each marked external label before closing under further head steps. The nonzero tight keys \((\text{frozen head},\text{tight support sequence})\) number \(100,181,181,226,183\) in each group of five rows, hence **1,742** separately bearing coefficients, not complete-word edge checks and not the underlying two-marker endpoint count.

Except for the single column \((P,Q,n,t)=(79,223,4,1)\), the resulting minima by first support \(79,95,111,127,223,255,383\) are \(348,158,349,485,973,909,796\). In that column, the independent minima for \(j=0,1\) give \(-252+174=-78\); split the actual third support, which is either 223 or 255. For 223 moving the second marker pays at least **63**; for 255 moving the third pays at least **252** by the preceding actual-position expansion. In L127 the true word \((79,223,255,511)\) has score \(993\), versus \(1071\) after the default move and \(741\) after the permitted move. Thus the exception is real, not merely a loss in the bound. The two actual words displayed above for the smaller pilot still calibrate the minimum drop and the impossibility of spending the wrong marker.

**Endpoint handoff and exact overlap.** Repeated movement reduces the root to a real two-marker \(P,Q'\) at the **same total length** \(c\). It lands inside the original affine interval for the controlling \(T_1\) or \(T_2\) at that length, not necessarily at the selected endpoint of the new root. The existing selected endpoint then controls the entire affine interval by its slope. This handoff retains **230** genuine two-marker roots and their **322** already counted affine endpoints (four template equalities, least positive gap 22). It does not require another 322 comparisons. Across all ten rows the strict-move scope has **1,700 roots and 2,450 words**, of which **1,466 roots and 2,090 words** start with 79, 95 or 111.

| Frozen rows, in paired order | Roots per row | Words per row | Old \(T_1/T_2\) usages per row | Prior pilot overlap \(T_1/T_2\) | New replacement \(T_1/T_2\) |
|---|---:|---:|---:|---:|---:|
| 95 / 123 | 54 | 54 | 54/0 | 2/0 | 52/0 |
| 96 / 124 | 159 | 213 | 159/0 | 5/0 | 154/0 |
| 97 / 125 | 159 | 213 | 159/0 | 5/0 | 154/0 |
| 98 / 126 | 319 | 532 | 159/319 | 5/5 | 154/314 |
| 99 / 127 | 159 | 213 | 54/159 | 2/5 | 52/154 |

Independently regenerate the old endpoint keys \((\text{row},H,\text{template},[c_{\min},c_{\max}],c_*)\) using the original true budgets and affine slopes. Here \(T_1\) runs from \(|H|\) to \(L\), except the four switch rows where its end is \(L-1\) and \(T_2\) occupies the single length \(L\). Use the original slope rule, not always the largest \(c\): the six nondegenerate exceptions are \(H=383^3\) on L96/97/98 and L124/125/126, where the \(T_1\) choice is \(c_*=3\). For every included key, legal same-length iteration gives an old two-marker root in the corresponding controlling segment. The mathematical scope contains **2,126** old endpoint uses; its exact overlap with the 79/223 pilot is the **58** already replaced uses supported on 44 nontrivial roots. Net replacement is **2,068**, split \(1,132\) for \(T_1\) and \(936\) for \(T_2\). The active bare-endpoint count is **42,656 \(\to\) 40,588**, including the retained 322 two-marker uses. The earlier 52-coefficient proof remains an alternative for its overlap, not a second required check alongside the 1,742-coefficient kernel and not another deduction. Keep the 34,295-root catalogue and unrelated kernels as before; this is still structured finite. External §12 remains **100P+15F=115/148**.

**Two further support families by comparison with the pure 511 template.** On the same ten heads, take either (i) the first support really waits for 9 but not 7, equivalently first mask \(311,319,447\) here, or (ii) the first mask is \(159\) or \(191\). The same full original D9 missing-label budgets and true outer gates apply. If \(E=H511^t\) has actual total length \(c\), both families satisfy \(G(E)\ge G(511^c)\); therefore they also satisfy the two-template envelope bound even on a length where the mixed template controls it.

Here is the precise payment rule. On an actual restoration, take the first hole at which all nine labels \([9]\) are present. At every occupied external hole strictly **before** it, mark only the last actual exterior label. Denote by \(S\ne\varnothing\) the marked subsequence of length \(k\), and by \(j\) its last index in the original exterior word, with one-based actual positions. The marks go in distinct genuine holes, and after each one the strict ideal recursion first forces a real head step and then closes. The earlier unmarked labels are uniquely assigned to the next marked hole: their supports are nested within that later support. If 10 is not the last head point, the remaining \(c-j\) labels have only the terminal placement. If 10 is last, they admit exactly \(c-j+1\) splits around it after the nine head points. Thus the contribution attached to these marked positions is
\[
 A(S)+(c-j+1)B(S).
\]
Here \(B\) is the strict signed moment terminating at \(I=511\) and appending true 10 last; \(A\) is the difference between the complete strict moment and \(B\). Reject marked placements at any cut already containing all of \([9]\), whether or not it also contains 10. The empty marked set gives \(G(511^c)\) exactly. This counts original expansions, with no averaging of cutoff choices or artificial equal weights.

* **First true 9 and not 7, ninth head mask 55.** Generate genuine nested non-511 supports with the stated first support, updating the missing-label budget at each position. For every actual positional subword \(S\), put \(u=c-j+1\). The strict moments give, for \(k=1,\ldots,5\), the lower bounds \(768,14,-76,-24,0\), already valid at the endpoints of the relaxed interval \(1\le u\le |D(10)|-k+1\). Apply these bounds to the actual marked position count \(\binom{|H|}{k}\), not independently to full words: the sum of the lower bounds is positive for each \(|H|=1,\ldots,5\).
* **First true 9 and not 7, ninth head mask 63.** Every marked cut must contain 9 and still lack one of the first nine points. The only possibilities are \(319,383,447,831,895,959\); count actual strict inclusion chains of such cuts compatible with the marked supports. There are \(6,9,4\) cut chains of lengths one, two and three respectively. An empty restore group contributes zero; each qualifying nonempty cut-chain group has \(A\ge2\) and \(B\ge0\) in the same exact strict recurrence. In particular no signed loss needs to be assigned to a long tail.
* **First 159 or 191.** If \(S\) does not begin with either support, it has skipped the first actual label, so \(j\ge k+1\), not just \(j\ge k\). For each realized marked subsequence, take the two affine endpoints in \(u\) between 1 and \(|D(10)|-k+1-\mathbf1_{\{S_1\notin\{159,191\}\}}\). Group the strict moments by the **complete** marked support chain. The lower bounds by \(k\) are \(2,124,0,0,0\). This is not a per-cut positivity statement: three bare cut chains \(223\), \(255\), and \(223\to255\) can be negative. For example in L98/L126 the aggregated \(S=(255)\) has \((A,B)=(1299,-271)\); allowing the unrealizable \(u=5\) would give \(-56\), whereas the actual cap \(u=4\) gives \(215\). In L99/L127 the aggregated \(S=(223)\) has \((A,B)=(983,-327)\); allowing \(u=4\) would give \(-325\), whereas \(u\le3\) gives at least \(2\).

These signed moments can be replayed by enumerating genuine nested \(H\) subject to each frozen head's budgets, then retaining each supported marked subword and its legal threshold factor. Apply the ideal recurrence to \(S\), not the complete \(H511^t\); the strict moment is shared across placements of \(S\) and thereafter used with the actual multiplicities above. The least actual gap to the envelope on these two families is \(1197\), from L127 \(E=(447)\) with \(G=3273\) against \(G(511)=2076\); complete-word checks of the gap are a diagnostic, not the proof. Conversely the pure template by itself is **not** a global lower bound: among all no-10 words 31 are strictly below it (4,12,3,12 on L98/L99/L126/L127); none lies in these two families. For example L127's real \(79,223,511,511\) has \(G=741\) against \(1701\) for \(511^4\). The global two-template rule must remain outside the two new families.

| Frozen row | First 9 not 7: roots / complete words | That family's \(T_1/T_2\) | First 159/191: roots / complete words | That family's \(T_1/T_2\) |
|---|---:|---:|---:|---:|
| 95 | 26 / 40 | 26/0 | 27 / 39 | 27/0 |
| 96 | 49 / 89 | 49/0 | 56 / 95 | 56/0 |
| 97 | 50 / 90 | 50/0 | 56 / 95 | 56/0 |
| 98 | 64 / 154 | 50/64 | 76 / 171 | 56/76 |
| 99 | 49 / 89 | 26/49 | 56 / 95 | 27/56 |
| 123 | 12 / 20 | 12/0 | 27 / 39 | 27/0 |
| 124 | 20 / 40 | 20/0 | 56 / 95 | 56/0 |
| 125 | 20 / 40 | 20/0 | 56 / 95 | 56/0 |
| 126 | 24 / 64 | 20/24 | 76 / 171 | 56/76 |
| 127 | 20 / 40 | 12/20 | 56 / 95 | 27/56 |
| **Total** | **334 / 666** | **285/157** | **542 / 990** | **444/264** |

**Exact dependency handoff.** The 876 roots and **1,656 complete words** above are not the 1,656 prefix-moment keys of the earlier optional first-79/95/111 route. Independently generate the same old selected endpoint key (frozen head, actual root, controlling template segment and slope-selected end). The first family gives 148 selected left and 137 singleton \(T_1\) segments, and 157 singleton \(T_2\) segments; the second gives 27 left, 175 right and 242 singleton \(T_1\) segments, and 264 singleton \(T_2\) segments. All **1,150** keys (729 of \(T_1\), 421 of \(T_2\)) are still live before this substitution: every new first mask lacks 7, hence they are disjoint from both the previous 58-and-2,068 replacement uses and the retained 322 two-marker endpoints. Exact overlap with the old 1,754 **whole-word** route is 974 complete words (666 of the first family and 308 starting with 191); that is a different dependency layer and gives no extra deduction. The current selected bare-endpoint count is **40,588 \(\to\) 39,438**. The structured moments still carry the new families; no automatic change to the root catalogue, any other kernel, or the formal **100P+15F=115/148**.

**Nine genuine two-marker roots per head, reusing the same strict moments.** Revisit the 322 live two-marker endpoint uses from the first-7 handoff. Here \(H=(P,Q)\) ranges over the nine genuine nested pairs in the table, on each of the ten frozen heads. All satisfy every missing-label budget through \(c=2+t\le L=|D(10)|\). These are **90 roots and 270 complete words**, not part of the earlier root domain with three or more markers.

Use the same strict nonterminal-hole moments \(K\). The original degree-nine word expansion by last visible marker in each occupied nonterminal hole gives the exact difference from the pure template:
\[
 D_1(P,Q,t)=K(P)+K(Q)+K(PQ)-2K(511)
 +t\{K(P511)+K(Q511)+K(PQ511)\}.
\]
Against the mixed template use \(D_2=D_1(P,Q,t)-D_1(79,223,t)\), on the same head at the same actual length. There is no second strict 511 hole. As an independent verification of the signed expression, remove label 10, put \(P,Q\) in their genuine weakly increasing holes on a real nine-head word, and let \(u\) be the rank of the last true predecessor of 10 in that eleven-label word and \(v\) the rank of 9. If \(k\) of the three other scored comparisons hit, its score summed over placements of 10 is \((12-u)(3k-4)+3(v-u)_+\). Each further terminal 511 adds exactly one placement of 10 at the end and score \(3k-4\).

For the first six rows, take individual lower bounds of the terms of \(D_1\) within one fixed actual \(T_1\)-controlled tail length (and then take the smallest total); for the last three, which already wait for 6 at the first marker, take individual lower bounds with actual cap \(L=3,4,5\) fixed, across the *whole* allowable length. For \(D_2\), subtract the two expressions within the same head and length before minimizing among the four \(T_2\) switch rows. The resulting lower bounds are as follows; for the last three the displayed \(D_1\) bounds already apply on the \(T_2\) lengths because the minimum template is at most \(T_1\).

| Genuine \((P,Q)\) | \(D_1\) lower bound | \(D_2\) on the \(T_2\)-controlled length |
|---|---:|---:|
| \(79,223\) | 661 | 0 |
| \(95,223\) | 794 | 364 |
| \(223,223\) | 627 | 893 |
| \(79,255\) | 850 | 22 |
| \(95,255\) | 947 | 638 |
| \(223,255\) | 663 | 985 |
| \(111,255\) | \(2929,370,90\) for \(L=3,4,5\) | via \(D_1\) |
| \(127,255\) | \(3082,442,441\) for \(L=3,4,5\) | via \(D_1\) |
| \(255,255\) | \(1865,173,415\) for \(L=3,4,5\) | via \(D_1\) |

For each head this computation reads exactly 31 original \(K\) arguments: seven single supports \(79,95,111,127,223,255,511\); fifteen double supports given by the nine true roots and the six non-511 singles followed by 511; and nine triples, one for each true root followed by 511. The moment of \((255,255,511)\) is structurally zero: the earliest possible distinct holes would have to be at least 8, 9, 9, incompatible with strict precedence of the two final holes. The other 30 nonzero entries per head are already uses of the preceding 1,742 true tight moment keys: intersect all legal cut ideals at each coordinate, omit 10, and rejoin on the **same frozen head and tightened sequence**. No new independent fixed coefficient count is added.

**Selected-use audit.** Each of the ten heads contributes nine \(T_1\) segments. L98, L99, L126 and L127 additionally contribute nine \(T_2\) segments each at \(c=L\). Exact replay of the old keys gives **126** live matches, \(90\) of \(T_1\) and \(36\) of \(T_2\), with the original \((79,223)\) exact \(T_2\) equality on each of those four rows retained. Thus the old bare endpoint count is **39,438 \(\to\) 39,316**, a net replacement of **122** selected uses (\(90+32\)); the two-marker remainder is **322 \(\to\) 200**. The 122 are disjoint from the previous 58 and 2,068 (their roots had at least three non-511 markers), and from the previous 1,150 (their first true supports lack 7). The same 1,742 fixed tight coefficients still carry this route, the four equalities remain, and other root and kernel accounting is unchanged. External §12 remains structured finite with the same **100P+15F=115/148**.

**The remaining fourteen genuine two-marker roots per head: a finite two-step certificate.** The residual true pairs \((P,Q)\) are
\[
 (79;79,95,111,127,383),\quad (95;95,127,383),\quad
 (111;111,127,383),\quad (127;127,383),\quad (383;383),
\]
where the left entry is the first support and the entries after the semicolon are its possible second supports. Keep the same frozen heads and every true D9 budget, and \(0\le t\le L-2\) for \(c=2+t\). This is **140 roots and 420 complete true exterior words**. Use the original strict moments to show two **strict** decreases,
\[
 G(P,Q,511^t)>G(P,511^{t+1})>G(511^{t+2}).
\]
Each word on the right is a *rebuilt* nested exterior support chain of the same length. Deleting one early requirement and placing that true marker at 511 does not enlarge any missing-label budget. The rightmost word is \(T_1(c)\ge\min(T_1(c),T_2(c))\), so both original controlling regimes are covered.

The differences are exactly
\[
\begin{aligned}
 D_1(t)&=K(Q)+K(PQ)-K(511)-K(P511)
          +t\{K(Q511)+K(PQ511)\},\\
 D_2(t)&=K(P)-K(511)+(t+1)K(P511).
\end{aligned}
\]
These are ordinary strict-subword expansions of the actual restorations, with at most one strict 511 hole. For the first difference take termwise intercept and slope lower bounds in the same genuine parent group \(r=55\) or \(63\) and the same length-cap bin. Use the far end \(t=L-2\) only for a negative slope lower bound, and \(t=0\) otherwise. For \(Q=79,95,111,127\) at \(L\le4\) it already suffices that the intercept is at least 3,366 and the slope at least \(-1481\), giving at least 404. The tighter verified group bounds and the separate second-step bounds are:

| Support (column \(Q\) in the first step, \(P\) in the second) | \(D_1,\ L\le4\) | \(D_1,\ L=5\) | \(D_2,\ L\le4\) | \(D_2,\ L=5\) |
|---|---:|---:|---:|---:|
| 79 | 1863 | 2249 | 186 | 441 |
| 95 | 971 | 2015 | 217 | 735 |
| 111 | 1552 | 748 | 751 | 595 |
| 127 | 1222 | 770 | 690 | 753 |
| 383 | 782 | 782 | 782 | 822 |

For \(Q=383\) the actual finite intercept and slope bounds \(782,14\) suffice uniformly. The second step uses its own true length bound and the same frozen \(K(P),K(511),K(P511)\); its least bound is 186. In particular no identity \(K(383)=2K(383,511)\) is assumed: in L98 these actual moments are \(691\) and \(14\), respectively. This is a structured-finite certificate for all fourteen pairs, not a paper-only claim for the 383 subfamilies.

For reproducibility there are **39 distinct moment arguments per head**: the six singles \(79,95,111,127,383,511\), the fourteen true pairs and five doubles obtained from those non-511 singles followed by 511, and the fourteen triples obtained by appending 511 to the true pairs. There are 38 nonzero moments. The only zero is \(K(383,383,511)\), because from support 383 onward there are just two nonterminal cut positions. All 38 nonzero moments rejoin the existing \((\text{head},\text{tight original supports})\) keys of the **1,742**-coefficient kernel, leaving that kernel unchanged.

**Exact selected-use replacement.** This gives 14 strict \(T_1\) endpoint uses on each of the ten heads, and 14 strict \(T_2\) uses on each of L98/99/126/127: **196** current uses \(=140+56\). Exact keys are disjoint from the nine-pair replacement, the two different leading-support families, and all three-or-more non-511 roots. The selected bare-endpoint count is **39,316 \(\to\) 39,120**, and the **200** prior two-marker uses leave just **four** original \(T_2\) template equalities (the \((79,223)\) self-comparisons on those four switch rows). This is no further catalogue coverage or separate sign kernel: retain the 1,742 moments and formal **100P+15F=115/148**.

**Corrected paper route for the 383 tail (already included in the 196-use replacement).** Write \(C=K(383,511)\) and \(C_P=K(P,383,511)\). A strict 383 marker has exactly the three possible true core ideals \(383,511,895\): at \(383\), the two final head orders \(8,10\) and \(10,8\) give the same score, and a following strict 511 requires the first order. At \(511\), the score moment is exactly that for a 511 marker, also with the earlier \(P\) held. The remaining true marker at cut \(895\) has only 8 still to come; denote its moments by \(R\) and \(R_P\) without and with an earlier \(P\). Consequently the full identities, including the two ninth-hole contributions, are
\[
 K(383)=2C+K(511)+R,\qquad K(P,383)=2C_P+K(P,511)+R_P .
\]
For example L98 gives \(691=28-117+780\), and at \(P=79\) gives \(761=92-735+1404\). The corresponding two-step formula above now gives \(D_1(t)=(t+2)(C+C_P)+R+R_P\), and for \(P=383\) it gives \(D_2(t)=(t+3)C+R\). No part of this argument uses an unpaired \(-K(511)\) to supply positivity.

For \(R,R_P\) before the final 8, a negative original word has score \(-1\), with \(3\prec4\) and \(9\prec10\); the full score on that fibre is \(3([4\prec3]+[10\prec9])-1\). Here \(P\in\{79,95,111,127,383\}\) always requires the true labels \(3,4,7\), and never requires 10. Keep the actual positions of all core and exterior names, permuting only the following core identities on their selected positions.

1. If \(4\prec9\), change \(346\) or \(364\) at the named \(3,4,6\) positions into \(436\). The two low labels have the same predecessors. Moving 6 to the old 4 position in the second case stays ahead of 9 and 10, and ahead of a \(P\) requiring 6 because \(P\) also waits for 4. Each positive image has at most one inverse of each type.
2. If \(9\prec10\prec4\), the ninth mask is 55 and the tenth is 19, 23 or 39. These true tenth predecessors are all in the ninth predecessor set and hence already present at the old 9 position. Exchange 9 and 10. A permitted earlier \(P\) that waits for 9 also waits for 7, which is still after the old 4, so it is not crossed. The image has \(3\prec4\) and \(10\prec9\), disjoint from the other two recipient groups, with a unique inverse.
3. If \(9\prec4\prec10\), the core pattern \(3,6,9,4,7\) at those five positions changes to \(4,3,7,6,9\). The needed predecessors of 7 are present at its new position, 6 is still before 10, and the later 9 has all its true predecessors. Since \(P\) waits for 7, its actual position was after the old 7 and does not obstruct the newly later 6 or 9. The image cannot also be reached by a \(364\) inverse in the first batch: that inverse would put 4 after the new 7. It can absorb at most one \(346\) inverse in addition to this batch's single inverse; the image scores at least \(+2\).

Thus every loss is paid without moving any exterior position or changing strict-hole incidence. In \(R\) the true core order \(1,2,4,3,5,6,10,9,7\), followed by the marker at 895 and then 8, gives an unused \(+5\): the first batch's images have \(9\prec10\), the second's \(3\prec4\), and the third's \(7\prec6\). Therefore \(R\ge5\) and \(R_P\ge0\). The paired 511 moments \(C,C_P\) are nonnegative by the same two applicable position permutations with 10 genuinely last (the second batch is empty). More generally the 383 argument for an earlier symmetric prefix requires every earlier marker that waits for 9 also to wait for 7: it would otherwise have a strict earlier hole before 383, invalidating the late move of 9. In the 447 variant with a symmetric earlier prefix, the subset \(9\prec8\) is already positive from \(9\prec8\) and \(8\prec7\), and is not used as a donor; in the remaining subset \(4\prec8\prec9\), so the first batch suffices. The extra 383 condition cannot be dropped: L98's real \((319,383,511)\), absolute \((319,1407,3583)\), has 45 strict restorations with score \(-6\), though the complete \(6571\)-word score is \(7142>0\).

Hence among the 196 already replaced uses, the 70 ending in 383 have a **paper first step**; of those the 14 double-383 uses have **both steps paper**. The other 182 still need the finite second step or a finite first step. The remaining arithmetic for those uses reads 27 raw strict-moment arguments per head, or \(25,25,25,25,26\) tight nonzero keys in each group of five heads, i.e. **252** keys all within the existing 1,742. This is a replacement within the already accepted proof, not another subtraction. Keep **39,120** selected bare endpoints, the four template self-equalities, and external §12 **100P+15F=115/148**. No native or unrestricted count changes.

**Eleven low first supports: the full genuine first-marker tail move.** The low supports \(P\subseteq[6]\) in these ten true heads that meet a gate are exactly \(11,13,15,19,23,27,31,39,47,55,63\). In an original no-10 word \(PH511^t\), \(H\) denotes the subsequent non-511 markers in their actual order. Move the **first marker identity** to the end and give it genuine head support 511. The new word is \(H511^{t+1}\), with the same total length and one fewer non-511 marker. Keep every other marker's complete head support and rebuild the true exterior chain in the new order, with each marker's absolute predecessors including every now-earlier exterior label. The supports are still nested true ideals. All head incomparability counts weakly decrease, and the missing-10 count is unchanged. The reconstructed exterior labels form a real chain, so each incomparable degree from its omitted head labels is still within D9. This is a move between two true models for the same-head score, not an illegal permutation of a fixed original extension.

Write \(h=|H|\) and \(L=|D(10)|\); actual \(0\le t\le L-1-h\). Use the same strict \(K\), marking only the last actual exterior identity at each occupied nonterminal hole; unmarked identities are restored in the next marked hole or the terminal hole in their true order. There is only one possible strict 511 hole. The score difference is
\[
 D_P(H,t)=G(PH511^t)-G(H511^{t+1})
 =\sum_{S\subseteq_{\rm pos}H}\{K(PS)-K(S511)+tK(PS511)\}.
\]
The subsets are of **actual positions**, not distinct mask values. At \(h=0\) the expression is exactly \(K(P)-K(511)+tK(P511)\). For \(h>0\) compare against the \(h=0\) expression at the same total length, i.e. at exponent \(h+t\). The constant-subword difference is then \(-hK(P511)\). Charge it once at each of the \(h\) singleton positions. For every fixed \((\text{head},P,h,t)\) and \(j\ge1\), take the minimum of
\[
 K(PS)-K(S511)+tK(PS511)-[j=1]K(P511),\qquad |S|=j,
\]
over precisely the actual embeddable subwords, and multiply by \(\binom hj\). The sum is positive. Only the actual endpoint exponents \(0,L-1-h\) (deduplicated) are needed, since for a fixed \(H\) the difference from the same-length baseline is affine in \(t\). This gives a strictly positive tail-move difference; the empty-\(H\) cases give the sharp overall lower bounds for each first support.

**Reproducing the finite columns and the strict moments.** Begin with genuine nested gated \(PS\) and check every head-label missing budget, and \(h+1\le L\). If \(h=j\) the subword is already complete for these positions. If \(h>j\), the last support of \(PS\) must omit at least one of \(7,8,9\) with at least \(h-j\) units of its missing budget left. This test is necessary: the last true non-511 support in a full witness omits one of those maximal nine-head points, and the nested skipped markers omit it too. It is sufficient: append \(h-j\) copies of the appropriate true maximal support \(447,383,255\) (omitting respectively \(7,8,9\)) after \(PS\); these copies require every other head label except 10, whose budget was already imposed. The intended 511 suffix then only consumes the admitted missing-10 count.

For every required \(K(T)\) use the ideal recurrence with initial score \(-4\); add \(3\) at each original comparison hit. A selected mark must occupy a legal **nonterminal** ideal cut and be followed by one actual head step before any next selected mark; then close normally under further true head steps. Intersect all legal cuts coordinate by coordinate for each fixed head and strictly placed \(T\), remove 10 from these intersections, and identify keys with the same tightened support list. This preserves the exact original strict restoration set. Do not include a geometric zero with no strict restoration or a \(K(PS511)\) multiplied by zero at \(t=0\) unless used elsewhere. By contrast, a genuinely populated strict group whose signed score cancels is an arithmetic zero and remains in the accounting.

Here are reproduction checks in the low-support order given above: the sharp empty-\(H\) minima are \(13078,10740,10467,9635,8468,9398,8503,8065,8311,7617,7437\), and the least **additional** nonempty-\(H\) margins after subtracting that head's same-length baseline are \(2187,1126,1126,1517,1063,1842,1432,438,719,893,1021\). The \(55,63\) subfamily has 140 columns, 2,074 tight keys and 2,218 former endpoints, all within this replacement. For a true payment diagnostic, L98 \((63,127,255,511,511)\) gives \(N=26948,G=15955\); its rebuilt tail \((127,255,511,511,511)\) gives \(N=10705,G=2642\). For the selected positions \(S=(127,255)\), the three original strict scores are \((-168,-226,-109)\) on \(1056,82,37\) restores, so the actual local contribution is \(-160\) even though the whole move gains 13313. If one separately looks at the original \(55\) terms with 4 still late, their order-by-order lower bounds are \(-96,-480,-584,-280,-72\); these are internal to the already signed column signs, not extra payments.

The independently replayed finite kernel uses **770 columns** and **35,268 tight moment keys**. In frozen row order L95–99/L123–127, the triples (tight keys, arithmetic zeros, nonzero keys already in the old 1,742 kernel) are
\[
 (995,0,27),(3431,2,53),(3544,2,53),(6713,7,67),(3417,2,53);
\qquad
 (957,0,27),(3300,2,53),(3337,2,53),(6288,6,67),(3286,2,53).
\]
Thus 25 entry scores are zero on **nonempty** genuine restore sets, and exactly 506 nonzero keys match the old kernel by the full frozen head and tightened cut key. Relative to that previously recorded kernel this uses **34,762 distinct new keys**, of which 34,737 are nonzero and 25 are arithmetic zeros. The old 1,742 kernel for the other leading support routes is not withdrawn.

**True same-length handoff and active net amount.** The decrease permits induction on the non-511 root length at fixed head and total length. Continue until the actual first support is higher or the root is empty. A high first support either genuinely waits for 7 (use the preceding completed multi-marker and two-marker routes, or the retained single-marker checks), is 159/191, or genuinely waits for 9 but not 7. The latter two already have the full-length pure-template bound. At each handoff use the exact controlling template **segment** containing the new word's actual length, not an assertion that length is the new root's selected endpoint. Blobs, source gates and conclusions for all ten frozen rows are unchanged.

Independently matching the live old endpoint keys by frozen head, true root, controlling template, segment and selected endpoint gives **31,409 roots / 45,462 genuine full words / 39,004 replaced old selected endpoints**, split \(21,115\ T_1+17,889\ T_2\), out of the preceding 39,120. Nothing previously replaced can be debited again. The active selected-endpoint remainder is **116**: a non-511 single-marker root gives 98 uses (70/28 at \(T_1/T_2\)), an empty root gives 14 (10/4), and the two-marker template self-comparisons give four \(T_2\) uses. Hence \(T_1/T_2=80/36\), with 14 self-identities (the ten empty-root \(T_1\) comparisons and those four two-marker \(T_2\) comparisons), and 102 non-self-equal selected uses. The least actual gaps in the remaining nontrivial single-root \(T_1,T_2\) groups are 2 and 298, respectively; the empty-root \(T_2\) gap is at least 354. The selected-endpoint number is **not** the total number of computations still bearing: the new tight-moment kernel and other earlier kernels remain. External §12 stays structured finite with **100P+15F=115/148**, and no native width or unrestricted B.6 grade changes.

**Discharge of the final 116 selected uses without additional moment keys.** The remaining single-marker roots all have a genuine first support waiting for 7:
\[
 P=79,95,111,127,223,255,383,\qquad E=P511^s,\quad 0\le s\le L-1.
\]
On the actual whole interval their exact pure-template difference is
\[
 G(P511^s)-G(511^{s+1})=K(P)-K(511)+sK(P511).
\]
This single-marker comparison is the **second** step of the preceding genuine two-marker argument applied to \((P,P)\) for \(P=79,95,111,127,383\), with \(s=t+1\). Repeated equal supports are legal and these pairs obey the same real budgets. Thus that theorem already pays all \(s\ge1\). At \(s=0\) the first four supports have negative slopes \(K(P511)\), respectively \((-735,-636,-510,-463)\) and \((-727,-628,-502,-455)\) in the ninth-mask 55 and 63 groups, so the difference is no smaller there than at \(s=1\). For \(383\), the genuine full-cut decomposition gives \((s+2)C+R>0\) on the entire interval. The bound against \(T_1\) also pays the \(T_2\) segment whenever \(T_2\) is smaller. Thus all 70 old endpoint uses for these five single supports are covered, with no separate replacement inputs.

For the remaining two single supports \(223,255\), the three moment terms in the displayed formula are already in the 1,742 tight-key kernel. On the **actual \(T_1\) segments** (not extending through the switch to a smaller \(T_2\)), the minima by tenth mask \(19,23,27,31,39\) are respectively \((933,400,507,367,2)\) and \((669,243,320,215,94)\). At the four genuine \(T_2\) switch lengths on L98/99/126/127, add the previously signed exact same-length gap \(G(T_1)-G(T_2)\) to the displayed affine difference: the resulting minima for \(223\) in row order are \((458,677,394,635)\), and for \(255\), \((362,825,298,783)\). This pays all 28 of their old selected uses by the already signed affine moments.

The 14 empty-root uses split into ten literal \(T_1\) self-comparisons and four switches with exact \(T_1-T_2\) gaps \(418,1002,354,960\) on L98/99/126/127. The four remaining two-marker uses are literal \(T_2=(79,223,511^{c-2})\) self-comparisons at the same switches. Count these **14 self-identities** separately from the 102 non-self-equal uses just paid. After exact same-head, same-root and same-template replay there are **zero** selected old bare endpoint uses left out of the final 116. The true strengthening is that the old direct selected-endpoint check is no longer needed; the existing 1,742 and 35,268 tight-key proofs (with their recorded overlap), their original hypotheses and other finite kernels, and the two template constants are retained. No new \(K\) key or catalogue transition is counted. Formal external §12 remains **100P+15F=115/148**, not a paper-only upgrade and not a change in native D9 widths or unrestricted B.6.

**First-support 13: six-point payment after tightening its initial run.** For each actual no-10 word beginning with a maximal nonempty \(13^a\), replace exactly those support masks by \(15^a\): the moved restriction is the true predecessor 2, not a new exterior order. The marker identities, total length, all exterior chain edges and all later supports stay fixed. Every larger actual no-10 support above 13 already contains 15, so the nested true supports and the original D9 budgets remain valid. The new word is covered by the existing first-15 route. We need only pay the difference \(G(E)-G(E')\), since all new restorations are also old restorations.

The discarded originals split by the actual number \(k\ge1\) of initial 13 markers before 2. Before 2, no member of \(5,\ldots,10\) can occur; the prefix is precisely \(1,(3,4\text{ in either real order}),13^k,2\). Fix everything after it. The two possible prefixes contribute \(6J-5\) together, where \(J=[8\prec7]+[9\prec8]+[10\prec9]\); the original \(4\prec3\) contributes in exactly one prefix. The resulting six-point truth, ordered \(5,6,7,8,9,10\), has predecessor masks \((0,0,0,1,3,1)\) or \((0,0,0,1,3,2)\), according as 10 waits for 5 or 6 in this remaining core. Its degree budget at 10 originally admits at most five or four no-10 markers, respectively. Removing the \(k\) already seen leaves at most four or three actual ordered marks. For example, when leaving 10 until the last step of the count, delete it, write the actual bottom-word length as \(n\), and denote the ranks of the remaining true predecessor of 10 and of 9 by \(u,v\) (\(v>u\)). If the first two terms of \(J\) contribute \(j_0\), the exact sum on restoring 10 is \((6j_0+1)(n+1-u)-6(n+1-v)\).

The following fixed recurrence evaluates the replacement proof. Index by an actual core ideal \(I\) and the hits \(j\) already made. When a true next core name \(x\) is appended, \(\delta_x\) records its newly determined hit. Let \(V_0(I,j)\) be the full no-marker score, terminal value \(6j-5\). For an actual next support \(M\) define
\[
 A_M f(I,j)=[M\subseteq I]f(I,j)+
 \sum_{x\ {\rm available}} A_M f(I\cup\{x\},j+\delta_x).
\]
The first term restores the next actual exterior label at the present hole; the other terms first move a core name. Same-hole exterior orders were fixed and are not multiplied. The possible five-bit true supports are \(0,1,2,3,4,5,6,7,9,11,13,15,19,23,27,31\). The relaxation \(V_\ell=\min_M A_M V_{\ell-1}\) may change later supports from cut to cut and is therefore a lower bound, not an assertion about a single exterior word. When a hit has occurred or is forced, tightening every remaining support to 31 takes a minimum: it retains a subset of genuine restores, all with positive score. The remaining states \(j=0\) lie on the no-hit continuation \(7\prec8\prec9\prec10\); their complete value lists are:

| Six-point ideal \(I\) | Waits for 5: \(V_0,\ldots,V_3\) | Waits for 6: \(V_0,\ldots,V_2\) |
|---:|---|---|
| 0 | 360, 349, 338, 272 | 306, 295, 284 |
| 1 | 240, 240, 240, 240 | 130, 130, 130 |
| 2 | 102, 104, 106, 94 | 160, 162, 164 |
| 3 | 96, 102, 108, 114 | 96, 102, 108 |
| 4 | 18, 0, −46, −172 | 16, −7, −56 |
| 5 | 12, 0, −34, −93 | 2, −16, −53 |
| 6 | 6, 0, −12, −33 | 14, 9, −3 |
| 7 | 6, 0, −12, −29 | 6, 0, −12 |
| 13 | −3, −12, −34, −74 | −4, −16, −41 |
| 15 | −4, −12, −25, −43 | −4, −12, −25 |
| 31 | −5, −10, −15, −20 | −5, −10, −15 |
| 63 | −5, −5, −5, −5 | −5, −5, −5 |

To obtain true common-prefix bounds, apply the fixed operators \(A_{M_1}\cdots A_{M_p}\) before reading \(V_{\ell-p}\), with \(M_1\subseteq\cdots\subseteq M_p\). For the type waiting for 5 with three remaining markers, read 16 first supports; only 13 and 15 need their legal second supports (five evaluations, lower bounds 402 and 385). With four markers read the 16 firsts and then 28 seconds for first \(4,5,6,7,13,15\). Only \((4,13),(4,15),(5,13)\) need a third, eight evaluations total, lower bounds 485, 489 and 587. For the type waiting for 6 with three remaining markers the 16 firsts require 19 seconds at first \(4,5,13,15\), with respective lower bounds \(352,387,273,291\). The full-length lower bounds (including zero length) are \((360,349,338,327,316)\) and \((306,295,284,273)\). Thus the finite replacement uses **84 fixed state values** (24 base, 60 minima over 16 true supports, hence 960 candidate evaluations) and **108 fixed common-prefix evaluations**. This was not a recheck of the original exterior words, and was then a structured-finite route; the later paper replacement below makes these values checks only.

On the genuine D9 ten-head rows L98 and L127 the sharp removed-layer values are attained by \((13,511^4)\) and \((13,511^3)\), respectively; L127 \((13,223,511^2)\) also attains 273. Their original \(G\) scores before and after tightening are \(15892/15576,\ 12441/12168,\ 13242/12969\). The extra 223 case is explained by its actual early group: in the five-point bottom the last name must be 9, and inserting 10 before 9 contributes 210 or 135 in the two loading types; each available hole after 9 contributes \(-45\) on the same group. The matching \(511\)-tail slope when 10 was absolutely last is \(-11\), from the five-point hit counts \((8,15,2)\). The L98 over-budget word \((13,79,223,511^4)\) instead gives original \((N,G)=(72442,15575)\), and after tightening \((70212,15600)\), with removed \(J\)-class counts \((356,596,160,3)\) before the two-prefix factor. Its actual degree at 10 is 11, so the negative difference \(-25\) is outside this proof, not a D9 counterexample.

**Exact finite-kernel handoff.** Rebuild the preceding low-support usage sets by frozen row and its genuine tightened cut list. Before tightening a marked subsequence, the only calls made by a true first \(P\) have forms \(K(PS),K(S511)\), and \(K(PS511)\) when used with a nonzero multiplier (the singleton correction uses the already included \(K(P511)\)). The feasible-subword test above and strict cut intersection give exactly the historical 35,268 keys, with the 25 genuine arithmetic zeros retained. The triples (used by first 13, retained under another first support, now dispensable) are \((196,88,108)\) on L95/123, \((1298,423,875)\) on L98/126, and \((683,271,412)\) on each of the other six rows. Thus **7,086** touched old keys split as **2,648 retained + 4,438 retired**, all retired keys nonzero. Independently rebuilding the old 1,742-key high-support kernel gives the same 506 nonzero intersections, none retired. The active old low-support moment count is therefore **35,268 → 30,830** (still including the 25 arithmetic zeros); the new six-point state and prefix arithmetic above is a separate finite dependency. The 6,000 original selected endpoint usages for the 4,880 genuine first-13 roots were already replaced and are not debited again; the direct selected-endpoint count remains zero. Other finite kernels and external §12 **100P+15F=115/148** remain unchanged, with no native D9 or unrestricted B.6 grade changes.

**Leading 13: paper payment through the actual adjacent-hole counts.** This replaces the preceding 84 state values and 108 common-prefix evaluations as proof inputs, while retaining their tables for checking. Use names \((a,b,x,y,z,u)=(5,6,7,8,9,10)\) just in this subsection, with \(w=a\) or \(b\) the sole remaining predecessor of \(u\). Fix one real nested continuation of \(n\) markers, \(n\le4\) if \(w=a\) and \(n\le3\) if \(w=b\). Let \(F_k\) be the score \(6J-5\) summed over its genuine restores with exactly \(k\) of those markers before \(z\). The target is \(\sum_{k=1}^j F_k\ge0\) for every \(1\le j\le n\), on this **same** continuation; the pure \(F_0\) payment below then gives the sharp removed-layer bounds. At no point are supports reselected from cut to cut.

In the bottom word with \(u\) deleted, set \(J_0=[y\prec x]+[z\prec y]\), \(L=r(z)-r(w)\), and \(s'=n+6-r(z)\), using one-based actual ranks. The restore score is \((6J_0+1)L+(6J_0-5)s'\). If any of the first \(k\) markers waits for \(z\), \(F_k=0\). Otherwise the markers *after* \(z\) may be tightened to full support 511 when taking a lower bound: restores with \(x,y\) both before \(z\) are unchanged, and any omitted restore had \(J_0\ge1\) and was positive. The same convention permits retaining all the counted positive restores with \(y\) just after \(z\).

For \(x,y\) both before \(z\), fix the position of \(x\) relative to the first \(k\) actual markers and let \(p\) count markers before it. Restore \(a,y\) in weakly increasing holes \(0\le i\le j\le k+1\). Let \(A,B,Y\) be the genuine last holes for \(a,b,y\), reading \(k+1\) when none of the \(k\) markers waits for that name, so \(A\le Y\). Write \(m=k+4\) and \(s=n-k+1\). Then the number of positions for \(b\) and the sums of the respective rank differences are
\[
 d=B+1+[i\le B]+[j\le B],\qquad
 L_a=d(m-i)-\min(d,i+1),\qquad
 L_b=d(m+1)-\binom{d+1}{2}.
\]
The first subtraction pays precisely for \(b\) inserted ahead of \(a\), not for fictitious same-hole positions. With zero weights on forbidden holes, \(d,L_a,L_b\) are nonincreasing in each hole index. For fixed \(j\), coupling \(i\) uniform on \(0,\ldots,j\) by its quantile shows that the mean of each weight also decreases with \(j\). Thus the part \(j\le p\), i.e. \(y\prec x\), has ordinary and \(L_w\)-weighted shares at least \(\mu_p=\binom{p+2}{2}/\binom{k+3}{2}\). The same argument, or conditioning on \(j\) first, gives \(\mathbb E i\le(k+1)/3\) in the ordinary restore law. For \(p\ge1\), the mean rank differences are at least \(\lambda_a=m-1-(k+1)/3,\ \lambda_b=(m+1)/2\). The score per word is bounded below by \((1+6\mu_p)\lambda_w+(6\mu_p-5)s\). Taking \(\mu_1\) and the two actual maximum lengths gives, in order of \(k\), \(16/3,8/5,8/3,121/21\) for \(a\) and \(6,17/5,5\) for \(b\). These groups are positive.

For \(p=0\) all three last holes \(A,B,Y\) are at least 1. The first pair \(i=j=0\) gives \(7L_w+sd\); all other pairs give \(L_w-5sd\). If \(Y=k+1\), also use the true \(y\) after \(z\) restores: for \(i\le A\) there are \(b_\ell=B+1+[i\le B]\) slots for \(b\), with score \(7L_\ell+(s+1)b_\ell\), where \(L_\ell\) uses \(m-1\) and \(b_\ell\) in place of \(m,d\). All these expressions are affine in \(s\); only \(s=1\) and the relevant maximum \(s\) need be bounded.

* For \(s=1\), the first pair for \(a\) gives at least \(4(7(m-1)+1)\), and all possible negative terms are at most \(m\sum_{i=0}^{k+1}(k+2-i)(i+2-k)_+=10m\). For \(b\) the first pair gives at least \(4[7(m+1)/2+1]\); the complement has at most \(\binom{k+3}{2}-1\) pairs, each with loss at most \(m((m+1)/2-k)_+\) by the exact \(L_b\). For \(k=1,2,3\) this compares \(88,102,116\) with \(50,81,98\); no late \(y\) term is needed.
* At maximum \(s>1\) with \(Y\le k\), let \(C=B+3\), \(H=\sum_{j=1}^{Y}(1+\min(A,j))\), \(e=m+1-(C+1)/2\). The lower bounds are
\[
 C\left[7m+s-\sum_{j=1}^{Y}\sum_{i=0}^{\min(A,j)}(5s-m+i+1)\right]-7,\qquad C[7e+s-H(5s-e)]
\]
for \(a,b\). Increasing \(A,Y\) maximizes the displayed loss. At \(k=1\) it suffices to take \(A=Y=1\); at \(k=3,s>1\) there is only the \(a\)-type and \(A=Y=3\) suffices; at \(k=2\) away from \(A=Y=2\), the upper loss uses \(A=1,Y=2\). These bounds are nonnegative. In the remaining six actual pairs at \(k=2,A=Y=2\), substituting \(B=1,2,3\) gives \((10,-36,-40)\) and \((51,0,-36)\) respectively.
* At maximum \(s>1\) with \(Y=k+1\), the convenient joint endpoint estimate first uses
\[
 C(7d_0+s)-7[w=a]-C\sum_{j=1}^{k+1}\sum_{i=0}^{\min(A,j)}(5s-e_i)
 +(C-1)\sum_{i=0}^{A}(7\ell_i+s+1),
\]
with \((d_0,e_i,\ell_i)=(m,m-i-1,m-i-2)\) for \(a\), and \((m+(1-C)/2,m+(1-C)/2,m-C/2)\) for \(b\). **The last term needs a true-hole correction**: for \(i>B\), the late \(y\) group has \(C-2\) slots, not \(C-1\). For \(a\) the same early row \(j\ge i\) also has \(C-2\), so its already subtracted negative budget gives back at least \(2t(5s-(t+1))\), where \(t=k+2-i\). This exceeds the lost \(7t+s+1\) by \((10s-9)t-2t^2-s-1>0\) (\(s\ge2,\ 1\le t\le k\le3\)). Thus the joint estimate above still holds for \(a\). For \(b\) subtract the lost terms \(7(m-C/2)+s+1\) for \(i>B\). There are at most one or two such terms for \(k=1,2\), with total cost at most 25 or 62, respectively. The uncorrected expression is affine or concave in \(C\in[4,m]\); its endpoint bounds for \(a\) in increasing \(A\) are \((92,50,31)\) at \(k=2\), \((260,260,255,253)\) at \(k=3\), and 20 at \(k=1,A=1\). At \(k=1,A=2\), use the actual \(B=1,2\) counts 70 and 54. The endpoint floors for \(b\) are 52 and 165 at \(k=1,2\), hence remain positive after the actual lost-hole charge. No group in this bullet borrows from another \(k\).

Thus only \(p=0,k=2,A=Y=2,B\ge2\) can leave a debt. If the first marker does not wait for \(x\), then it waits for none of \(a,b,x,y,z\); the \(p=1\) order \(g_1,x,g_2\) is therefore also real in that same \(F_2\). Its six actual pairs \(i,j\le2\) each have at least five \(b\) slots. Its whole positive group therefore pays at least \(30(8/5)=48\) or \(30(17/5)=102\), covering the maximum 40 or 36 debt exactly once. If the first marker waits for \(x\), the only remaining forms are the real supports \(79\) then \(223\) or \(255\). Instead use the following **whole** \(F_1,F_2\) computation for that word; do not also claim the within-\(F_2\) payment.

The chains \(a<y\) and \(x<g_1\) have six interleavings; the bare \(a\) ranks are \(1,1,1,2,2,3\) and the only \(J_0=1\) case is \(a,y,x,g_1\). In \(F_1\) with \(y\) before \(z\), \(b\) has five slots and \(r(z)=6\); with \(y\) late, the ranks of \(a\) among \(x<g_1\) are 1,2,3, there are four \(b\) slots, \(r(z)=5\), and \(J_0=1\) throughout. This gives 30+12 bottom words. In \(F_2\) the second marker already waits for \(a,x,y\); support 223 leaves six \(b\) slots and support 255 five, with \(r(z)=7\), giving 36 or 30 bottom words. For bare \(a\)-rank \(r\) and \(D\) actual \(b\) slots, use \(\sum L_a=D(r(z)-r)-r\), \(\sum L_b=Dr(z)-\binom{D+1}{2}\) in the exact restore score. This gives
\[
\begin{array}{c|rrr}
 &F_1&F_2\ (223)&F_2\ (255)\\ \hline
 w=a&486-108n&536-144n&444-120n\\
 w=b&402-108n&396-144n&360-120n
\end{array}
\]
with the genuine suffix unchanged: the second marker and \(z\) together already wait for every one of the five bottom core names. Thus \(F_1\ge54\) or 78 and \(F_1+F_2\ge14\) or 42 throughout the respective actual length bounds. This proves the cumulative \(F_k\) inequality, not just its final sum.

Finally \(F_0\) also permits tightening the rest to 511 at a loss of only positive words. In the six relative orders \(xyz,xzy,yxz,yzx,zxy,zyx\), write \(\beta\) for the zero-based rank of \(z\) and \(\alpha\) for the smaller zero-based rank of \(y,z\). The \(a\)-hole \(i=0,\ldots,\alpha\) permits \(\beta+2\) true \(b\) slots; its summed \(L_a,L_b\) are respectively \((\beta+2)(\beta+2-i)-(i+1)\) and \((\beta+2)(\beta+3)/2\), with \(s'=n+3-\beta\). This gives triples (type-\(a\) intercept, type-\(b\) intercept, common slope) \((-15,-20,-40),(96,96,6),(109,74,4),(62,48,3),(27,27,2),(81,81,14)\). Therefore \(F_0\ge360-11n\) or \(306-11n\), preserving the sharp \(316,273\) already exhibited above. Increasing either true length ceiling by one permits \(79,223,511^{n-2}\) with the actual neighboring sums \(F_1+F_2=-238\) at \(n=5\) or \(-210\) at \(n=4\); the length hypothesis is necessary for this payment.

The **first-13 replacement itself is now paper**: its former 84 state values and 108 common-prefix evaluations are no longer proof inputs (the 960 candidate operations were part of the former 60 minima, not an additional independent retirement). The fixed explicit hole arithmetic here is not a new search or a per-state sign procedure. The active old low-support moments remain **30,830**, with their 25 arithmetic zeros and 506 old-kernel overlaps; the 1,742 high-support kernel, other finite dependencies, zero surviving direct selected endpoints, and the official external §12 count **100P+15F=115/148** are unchanged. No native D9 or unrestricted B.6 grade changes.

**Waiting for 7 replaces the remaining low-first moment uses.** In an actual no-10 word \(E=(M_1,\ldots,M_n)\) with low first support, rebuild each true exterior support as \(M_i\cup79\) in the **same** real exterior chain. This adds just the requirement that 7 precede its first marker: 7 has true predecessor set \([4]\), and every later marker genuinely inherits the new predecessor 7 together with those ancestors. The absolute predecessors of each exterior label still include all earlier exterior labels. The supports remain true nested ideals omitting 10, all head missing-label counts weakly decrease, and the rebuilt exterior labels form a legal D9 chain. At the same total length this sends the first support to one of \(79,95,111,127\), whose entire true length intervals are already paid by the preceding high-support routes, with no invocation of a low-support moment. For a word starting with 13, first tighten its initial run to 15 by the preceding paper result. We therefore need only pay the removed originals \(e_1\prec7\) for the other ten low first supports.

The new proof groups whole original completions by an **actual marker prefix** \(Q=(M_1,\ldots,M_j)\) which has passed. At its real cut let \(I\) be the head ideal already emitted and \(h\) the number of hits already counted in \(G\). A bare ending is a genuine order of the head labels not yet emitted, with no more exterior labels. Give it the full original score \(g=3(h+\text{its further hits})-4\); let \(S^+(I,h)\) be the sum of its positive scores, \(S^-(I,h)\) the sum of its **negative** scores, and \(T^+(I,h)\) the sum of positive scores of bare endings with the still unplaced label 10 in the last position. When \(I\) is full, the sole empty ending has score \(3h-4\) and \(T^+=0\). With \(d=n-j\) true markers still to restore, the signed suffix sum is bounded by
\[
 S^+(I,h)+d\,T^+(I,h)+\binom{10-|I|+d}{d}\,S^-(I,h).
\]
Every positive bare ending has the exact completion putting all remaining markers at the very end. If 10 is last in that bare ending, no remaining marker needs it, so there are \(d+1\) actual splits with a prefix of the remaining markers before 10 and a suffix after it. This counts its all-terminal restore only once. For a negative bare ending even allowing every weakly increasing choice of the \(10-|I|+1\) actual holes gives at most \(\binom{10-|I|+d}{d}\) restores; multiplying its negative score gives a lower bound. All counts here preserve the real order of the marked names at ties, not a permutation factor.

For reproduction, begin with the empty ideal and hit count zero. Advance by adding a genuine available head label and recording its original hit; before the next exterior label passes, take all such true head-prefix continuations. Let the exterior label pass at any chosen cut containing its full support; for the first one require \(7\notin I\). A pass stays at that core cut; repeated passes at one hole keep their real named order. Sum the displayed suffix bound with these **actual prefix multiplicities**. The suffix bound is concave in integer \(d\) since its only nonaffine term is a nonpositive coefficient times a convex binomial in \(d\). Start each first support on the full allowed length interval \(1\le n\le |D(10)|\). Pay an interval from its two endpoint values if both are positive. When the left endpoint passes and the right fails, bisect to the last positive length and pay that initial interval by concavity; when an interval still needs payment, read the next actual nested support **only for that unresolved length interval**. The certificate uses all true nested no-10 supports meeting a gate and the 10-length bound; it does not rely on other labels' missing budgets to screen out a bad prefix.

| True first support | Resolved/advanced prefix intervals | Distinct evaluated lengths at those prefixes | Least certified positive bound |
|---:|---:|---:|---:|
| 11 | 450 | 640 | 854 |
| 15 | 454 | 674 | 5 |
| 19 | 590 | 828 | 908 |
| 23 | 396 | 593 | 156 |
| 27 | 202 | 340 | 1514 |
| 31 | 182 | 312 | 3308 |
| 39 | 375 | 570 | 169 |
| 47 | 164 | 280 | 3882 |
| 55 | 148 | 258 | 3790 |
| 63 | 90 | 150 | 171 |
| **Total** | **3051** | **4645** | **5** |

Here the signed bare-state sums are read on **779** actual \((\text{head},I,h)\) keys: \(83,81,78,77,76;\ 80,78,77,76,73\) in frozen row order. The loose count 799 also includes the unused first-13 cases \((I,h)=(13,0),(13,1)\) at each head. The 100 evaluations with \(d=0\) are exclusively single-marker words; there is no direct multi-marker complete-word sign check. The smallest prefix bound is real as a **bound**, not as an actual whole-word score: on L99 prefix \((15,95)\) its endpoints for \(d=1,2\) are \(10965,5\); prefix \((19,55)\) gives \(26696,908\). Thus the new proof is structured finite, not zero computation.

For example, on L98 the true word \((15,223,511)\) with absolute masks \((15,1247,3583)\) gives \((N,G)=(22688,22369)\), and its strengthened word gives \((11344,5351)\). On the same head the actual single-marker \(19\to95\) move gives \((11226,17925)\to(5412,5940)\). In the original 19 model the real bottom word \(1,2,5,e_1,3,4,6,8,9,10\) has exactly five legal restores of 7, beginning only after all its actual \([4]\) predecessors; their sum is \(-11\), so pointwise nonnegativity of this bottom-word score is not being assumed. Independently checking the full original \(31{,}409\) roots and \(45{,}462\) real D9 words gives minima \(9546,8746,5886\) for first 15, first 19, and the whole low-first set, respectively; those direct checks are calibrations and do not carry this proof. For the same reason an optional eight-word exchange on disjoint positions \(3/4,7/8,9/10\) under the true swap conditions, with net \(+4\), is not an additional required payment.

**Exact handoff of the low-use kernel.** All low-support uses of the remaining **30,830** distinct moment keys are now discharged. Of those keys, **506** still have their independent live use in the older **1,742** high-support kernel and are not retired globally. The exact global retirement is thus **30,324 nonshared low keys**, including the 25 genuinely populated arithmetic zeros (so \(30,299\) of the retired keys are nonzero). This does not debit the earlier first-13 retirement a second time; its 84 state values and 108 prefix evaluations also remain checks only. The active replacements are the **779** bare-state sums and the **4,645** prefix evaluations just described, with other kernels still bearing. Direct selected affine endpoints remain **zero**, external §12 remains **100P+15F=115/148**, and the native D9 width counts and unrestricted B.6 grade do not change.

## 20. Two fifth-code-3 rows by a six-comparison kernel

[§24](#24-a-common-paper-proof-for-the-remaining-twenty-two-ten-point-rows) now replaces this section's own finite proof of L100 and L128 with a complete paper proof. The earlier computations are preserved as checks.

**Exact source and grade.** Add the two distinct original type-0 keys [L100](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L100) and [L128](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L128), with physical head \((0,0,1,1,3,7,15,31,r,47)\) for \(r=55,63\), respectively. The frozen source blob is \(\texttt{72bae346f12ce1f61f54427fef0b233b6c9afe9a}\). Each full \((n,\text{closed head},\text{type})\) key occurs exactly once among the 148 rows. They are both outside the preceding 100 paper rows, the 15 finite rows \(\{6,8,94,95\text{--}99,123\text{--}127,142,144\}\), and the four previously separated repeated-entry rows. This is **two uncovered-to-structured-finite original rows in the external D9 restriction**, not two native D9 keys or an unrestricted B.6 result. The current total is **100P+17F=117/148**.

**Original doorway and new score.** In both genuine heads \(D(10)=\{1,2,3,4,6\}\), so 10 does not wait for 5. Use the six strict reverse comparisons
\[
 (4\prec3,\ 6\prec5,\ 7\prec6,\ 8\prec7,\ 9\prec8,\ 10\prec9),\qquad
 G_6=3\sum_{\text{those six}}[\text{hit}]-6.
\]
Every listed pair is actually incomparable in both heads, and the original numbering by mean rank and A.6 force each reverse probability strictly below \(1/3\). Thus the complete original law would give \(\mathbb E G_6<0\). The comparisons are a replacement for, not the same numbers as, either frozen source score or the four-comparison score in §19.

The four genuine cumulative outer gates \(11,13,19,39\) of §19 follow here with the original entrance conditions: two true minima, exactly two code-1 points, the original rank bounds/numbering, [§8(16)](https://hexagonmath.org/pdf/2612.02085v1#page=22), and the true witness D9 budgets. To see the four gates on these heads, look at a minimal true exterior predecessor among the points not waiting for 5 or 6, including the point itself. It has no true exterior predecessors, because any such predecessor would also omit both names. It cannot wait for 7, 8, 9 or 10 without ensuring one of 5 or 6: in this last case 10 waits for 6. If it omits 4 its only possible codes are \(0,1,2,3,5,7\); if it waits for 4 but omits both 2 and 3 its code is 9. Codes 0/1 are excluded by the original minima and code-1 premises. For 2/3/5 the genuine witness satisfies \(D(y)\subseteq D(6)\subseteq D(9)\) with \(6<9\); the original midpoint and §8(16) upper bounds for \(h_9\) are \(6.095353\) or \(6.595324\), contradicting \(h_9\ge7.20699\). For code 7 there are the original true openings before 6 and 9 and before the actual earlier 7/8, weighted by the original insertions into at most ten holes; A.6 gives the same contradiction as in §19. For code 9 use \(D(4)=\{1\},\,4<7,\ h_4\le5.094\) and genuine D9 insertion to get \(h_y\le9.047<11-1.79301\). The surviving minimal exterior supports, and hence the cumulative supports, therefore all contain one of the four gates. These are source-domain constraints, not a new informal filter on numerical profiles.

**Complete six-score finite kernel.** Fix an actual exterior order. Cumulative true head supports form a nested list of genuine head ideals and contain a gate. Passing to the chain of exterior names in this fixed order preserves all original restorations with that order. Each missing head label consumes exactly one of that label's actual incomparable slots. The remaining head capacities are \((8,6,6,4,4,5,4,5,5,5)\) and \((8,6,6,5,4,5,4,5,6,5)\); exterior names have degree within nine in the normalized chain because their gates already use at least three head predecessors. A terminal full-support 1023 suffix has a single forced place and may be deleted. Thus the genuine conditioned words to test are all nested proper gated support words respecting these capacities, including the empty word.

Start the ideal and exterior-pointer state \((\varnothing,0)\) with original count and signed sum \((1,-6)\). A true available head label advances its real ideal; on completing a hit add \(3N\) to the moving signed sum. Advance the actual exterior pointer only once its support is satisfied, retaining the real named order at ties. For each fixed prefix, close under the true core steps in increasing ideal size. The initial signed atom is not normalized away; this is an integer check of actual complete words.

| Frozen row | Core ideals | Normalized words by length, starting at zero | No-10 waits / at least one 10 wait | Minimum \(G_6\) and unique minimizing support word |
|---|---:|---|---|---|
| L100 | 41 | \(1,33,350,1961,7517,15040\) | \(11488+13414=24902\) | \(246\) at \((23,255,511^3)\) |
| L128 | 40 | \(1,32,338,1894,7268,14691,7378\) | \(11087+20515=31602\) | \(300\) at \((255,511^4)\) |

The two minimizing words have respectively \(21996\) and \(4970\) complete restores. All **56,504 normalized word checks** are part of this full structured-finite six-score route. In any fixed real exterior order its actual signed score is positive, so summing with the original restoration weights contradicts the strict A.6 mean. Do not infer that the four-score kernel was merely carried across: on L100, true absolute exterior masks \((79,1247,3583,7679,15871)\) give \(12750\) words and respective hit counts \((5349,4321,5612,3044,3910,4263)\); the original four of these comparisons score \(-1302\), while the two additional ones add \(4299\), giving \(G_6=2997\). This model is true width four and D9. Changing the tenth mask to 55 as on L101 instead admits the real word \((23,23,127,255,511)\), with \(93557\) words and \(G_6=-2697\). That's a stop line for the replacement score, not a native counterexample.

**Separate terminal-895 payment.** Among final marks waiting for 10 other than 895, the minimum positive increments are \(618\) and \(609\) for L100/L128. For 895 itself, full 1023 is always one available final hole and makes exactly one copy of the preceding word. The only extra restores are obtained by passing 895 when the core is exactly \(895=1023\setminus\{8\}\), after the previous exterior word \(E\) has passed and before the still unplaced 8. For the above convention of recording a hit only when both comparison labels have appeared, the increment is exactly \(S_{895}(E)+3N_{895}(E)\): in that extra group [\(9\prec8\)] is the last hit and [\(8\prec7\)] is not hit. If the state has already credited hits when the inverse label is emitted first, the increment is its signed sum **without** a further \(3N\).

This local step has \(4332,4141\) possible genuine prefixes in the two heads. L128 has minimum increment \(594\). In L100 the minima for preceding length \(0,1,2,3\) are \(672,645,468,111\). At length four they are at least \(144\) if the first support contains 4, and at least \(2409\) if at most one earlier support contains 9. Thus an actual negative step needs L100, preceding length four, a first support omitting 4 and at least two earlier supports containing 9. All 30 negative steps meet these conditions; their splits by two, three and four supports containing 9 are \(11,12,7\). After the fifth omitted-8 label (the 895 marker in such a word), another true support must include 8; nesting then makes it 1023. There cannot be a second negative 895 step within the normalized word.

To pay the possible L100 debts without individual complete-word sign checks for these terminal groups, fix an actual prefix of the preceding four marks and leave \(h\) middle markers not yet fixed. Always retain the final 895. At each actual prefix cut examine the genuine bare core tails; let \(m\) be the number of remaining core labels and \(p\) the first hole where 895 is satisfied. A positive bare tail contributes at least \(\binom{m-p+h+1}{h+1}\) copies by strengthening the unidentified middle supports to 895, keeping their real order with the final marker. A negative bare tail has at most \(\sum_{i=p}^{m}\binom{i+h}{h}\) copies, by letting the \(h\) still unknown supports use arbitrary actual earlier holes before the final marker at \(i\). Weight these by exact original prefix restores before summing; this estimates the **full terminal word**, not just the possibly negative increment. Among the 375 allowable four-marker prefixes passing the four conditions, the resulting finite certificate evaluates 5 one-marker, 58 two-marker and 97 three-marker common prefixes before stopping. The 34 terminal groups paid at depth two have minimum bound \(156\); those advanced to depth three have minimum \(2697\). Thus the separate terminal payment uses **160** prefix evaluations and does not ask for the sign of a full four-marker prefix with its final 895.

For comparison, the tight increment is on \((19,311^3)\to(19,311^3,895)\): \((N,G_6)=(52348,24231)\to(59048,22776)\), a change of \(-1455\). A true old prefix already waiting for 10 can also give debt: \((311^3,831)\to(311^3,831,895)\) has \((15907,12945)\to(17923,12912)\). The different real prefix \((19,19,319,319)\) has \(-108\) at the final 895 even though it has no label with support 311. This local prefix payment is not a retirement of the full six-score domain, is not another coverage increment, and does not make either new row paper-only. No native width-four/width-five or unrestricted B.6 count changes.

## 21. Eight fifth-code-3 rows by a seven-comparison kernel

[§24](#24-a-common-paper-proof-for-the-remaining-twenty-two-ten-point-rows) now replaces this section's own finite proof of these eight original rows with a complete paper proof. The earlier computations are preserved as checks.

**Exact source and grade.** Accept eight uncovered-to-structured-finite original keys, [L101–104](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L101-L104) and [L129–132](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L129-L132). On the frozen certificate blob 72bae346f12ce1f61f54427fef0b233b6c9afe9a their complete keys are type 0 with head \((0,0,1,1,3,7,15,31,r,d)\), each \(r=55,63\) with \(d=55,63,79,95\) in that order. The 148 full length/head/type keys are distinct. The eight have no overlap with the 100 paper rows, the 17 previously accepted finite rows (including L100/L128), or the four repeat presentations L7/L9/L143/L145. This brings **external §12 on D9 to 100P+25F=125/148**. It does not change the native width-four or width-five catalogue or unrestricted B.6.

**Original entrance and replacement comparison.** In addition to the six actual inverse comparisons of §20, add \(5\prec4\), with \(\mathcal Q_{ij}=3[i\prec j]-1\). All seven tested pairs are genuinely incomparable on these eight heads. The original order of mean ranks and strict A.6 make the full original expected score strictly negative for
\[
G_*=3(G_6+\mathcal Q_{54})+5\mathcal Q_{43}
    =24[4\prec3]+9\bigl([5\prec4]+[6\prec5]+[7\prec6]+[8\prec7]+[9\prec8]+[10\prec9]\bigr)-26.
\]
The original entrance and the true witness exclusions used for the four gates \(11,13,19,39\) still apply. For \(d=55,63,95\), 10 truly waits for 5 or 6. For \(d=79\), waiting for 10 instead implies waiting for 7 and all of \([4]\), so already contains gates 11 and 13; the proof never needs 10 itself to wait for 5 or 6 in this case. For example, at L101 the original word \((23,23,127,255,511)\) has \((N,G_6,\mathcal Q_{54},G_*)=(93557,-2697,43543,131423)\), where the scores are summed over its actual restores. At L129 the word \((95,223,511^3)\) has 11231 restores, \(G_6+\mathcal Q_{54}=-146\), \(\mathcal Q_{43}=2920\), and \(G_*=14162\). Both payments keep the same original restoration set.

**Full finite domain and increment recurrence.** Fix the actual exterior order; replace each marker's head support by the union of its own true head predecessors and those of the earlier markers. This imposes exactly the same restores in that exterior order. The supports are nested gated head ideals; their successive omissions must fit each head name's original degree budget, \(9\) minus its incomparability degree within the true head. A full-support 1023 suffix has one forced terminal place in that actual order and may be removed. For each resulting proper-support word, initialize the empty true head ideal and exterior pointer with \((N,S)=(1,-26)\). Close under genuine next-head moves, crediting a hit once when its second label appears; the credits are \(24N\) for \(4\prec3\), \(9N\) otherwise. Place the next actual marker once, in any genuine hole where all of its cumulative support is present. This is an integer check on original extensions, not uniform weighting of exterior orders or support types.

| Frozen row | No marker waits for 10 | Last marker is the first to wait for 10 | A previous marker waits for 10 | Total normalized words | Sharp minimum \(G_*\) | Unique minimizing support word |
|---|---:|---:|---:|---:|---:|---|
| L101 | 11424 | 5653 | 6750 | 23827 | 4671 | \(511^5\) |
| L129 | 11207 | 8164 | 10977 | 30348 | 4547 | \(511^5\) |
| L102 | 18690 | 5704 | 5954 | 30348 | 4024 | \(255,511^5\) |
| L130 | 20678 | 8138 | 10115 | 38931 | 4042 | \(255,511^5\) |
| L103 | 12911 | 5056 | 5870 | 23837 | 3429 | \(511^5\) |
| L131 | 12413 | 7550 | 10508 | 30471 | 3478 | \(511^5\) |
| L104 | 21544 | 4946 | 4507 | 30997 | 450 | \(39,39,111,255,511,511\) |
| L132 | 23465 | 7565 | 8572 | 39602 | 351 | \(39,39,255,511,511,511\) |
| Total | 132332 | 52776 | 63253 | **248361** | | |

One may instead reuse the finite true-cut increment verification for the last two columns: the terminal hole gives one copy of the old word; in every other true cut \(I\) after the old exterior prefix passes, require \(I\supseteq M\) for the new marker. With old count and score \((N_I,S_I)\) and bare tail count and hit sum \((C_I,W_I)\), the cut contributes exactly \(S_IC_I+N_IW_I\). Summing over nonterminal cuts gives the increment. This accounts for **116029** append steps within the above domain, not a second distinct word denominator. There are 28816 terminal-895 steps. At 895 the cut is \(1023\setminus\{8\}\), so the contribution is \(S_{895}+9N_{895}\) when a hit is scored only on its second label.

**Six signed terminal-895 steps.** The only negative increments are the following; the full resulting scores are positive.

| Frozen row | Old cumulative support word, before appending 895 | Increment | New full score |
|---|---|---:|---:|
| L101 | \(311,311,311,319\) | −868 | 55544 |
| L101 | \(311,311,311,831\) | −89 | 51476 |
| L101 | \(311,311,319,319\) | −420 | 55614 |
| L102 | \(311,311,311,311\) | −532 | 48698 |
| L102 | \(311,311,311,319\) | −458 | 48778 |
| L102 | \(311,311,319,319\) | −236 | 49024 |

For each of these actual words, the third marker is between 311 and 319, the fourth contains the third and is contained in 895. Tighten them to 319 and 895, keeping the last 895; all positive words in the tightened set are present in the original. Relax instead to \((311,311,311,319,895)\) at L101, since the genuine 4 budget forces at least one of the first four markers to contain 4, or to \((311^4,895)\) at L102; all original negative words are included in these respective sets. Split by whether 8 is the last **head label**, not necessarily the final label in the full word. The positive lower / negative magnitude upper bounds for those two classes are \((37816,39944),(54851,35466)\) for L101 and \((35492,36304),(50485,35466)\) for L102. Thus each original word has full score at least **17257** or **14207** respectively. The non-last-8 class pays within the same original word. All six negative steps use up the fifth omission of 8, so any further marker must have full support 1023. This payment uses four fixed integer computations; it does not replace the other finite checks.

**Limits of the terminal shortcuts.** On the 116029 append steps, “new support also contains 8” gives 70261 steps with minimum increment 1770. “At most one preceding support contains 9 but omits 4” gives 115731 steps with minimum increment 208. The domains overlap, and the latter condition must be applied to the **cumulative supports for a fixed actual exterior order** (equivalently, after adjoining the exterior chain), not to the original physical predecessor masks. On the L101 head the true absolute exterior masks \((311,55,3391,7487,16255)\) give width five, with degrees \((1,3,3,8,4,4,9,9,5,8,5,6,3,3,1)\). Only the first exterior point physically waits for 9 but omits 4. In the displayed exterior order the cumulative list is \((311,311,319,319,895)\), with **two** such markers. The fixed-order original \((N,G_*)\) is \((20142,56034)\) before and \((22782,55614)\) after the final marker, an increment of −420. The complete poset still has \((68346,175500)\), so this is a counterexample to an incorrectly phrased local sufficient condition, not a counterexample to the full score or the conjecture.

The score is not accepted for the next tenth mask, 111, solely on the basis of these eight entries. At L105 the actual words \((23,55,55,255,511^2)\) and \((23,55,55,55,511^2)\) force respectively \(\alpha>2311/1091\) and \(\alpha<4541/2989\) for a fixed score \(G_6+\mathcal Q_{54}+\alpha\mathcal Q_{43}\) to be strictly positive. Both are true width-four D9 words. Thus no one coefficient \(\alpha\) works on that head in this family. The eight accepted entries remain **structured finite**, with the no-10 base, the genuine finite cuts and the fixed terminal payments still bearing. No paper or native proof grade is inferred.

## 22. Nineteen remaining type-0 rows by one early-comparison kernel

**Frozen original obligations and grade.** Accept [L105–114](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L105-L114) and [L133–141](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L133-L141) as 19 paper rows on the external D9-restricted entrance, by the complete replacement in [§22.4](#224-paper-completion-of-the-common-seven-point-projection). This is an exact F→P change for the nineteen previously accepted keys, not new coverage. Their complete heads have the form \((0,0,1,1,3,7,15,31,r,d)\) with type 0 and the actual pairs \((r,d)\) below. The fixed certificate blob is 72bae346f12ce1f61f54427fef0b233b6c9afe9a. The exact length/head/type keys of the candidates are all distinct and are disjoint from the **100** other paper, **25** remaining finite and **4** separately tracked type-5 keys. The accepted total at the §22 transfer was **119P+25F=144/148**, with no change to the native D9 width ledgers, unrestricted B.6 or the external unrestricted proof.

**One score on all nineteen actual heads.** Put \(Q_{ij}=3[i\prec j]-1\) on full extensions and take
\[
 G_{\rm early}=3Q_{43}+2Q_{54}+Q_{65}
   =9[4\prec3]+6[5\prec4]+3[6\prec5]-6.
\]
All three pairs are genuinely incomparable in all nineteen true heads. By the original mean-rank numbering and strict A.6 each reverse comparison has probability below \(1/3\), so the original expected score is strictly negative. All nineteen versions of 10 truly wait for 5 or 6. Use the original true-minimum and code-1 assumptions and the witness rank estimates establishing the same four initial gates \(11,13,19,39\) as in §§19–20. In particular an exterior point waiting for neither 5 nor 6 has a minimal true exterior ancestor with that property; its head code in the excluded branch would be \(0,1,2,3,5,7\) or 9 as in §20. This uses the actual head and witness degree budgets, not a declaration that every exterior point separately has the same physical support.

The change from §21 uses a different set of comparisons and weights. On L101's true \((23,23,127,255,511)\) word the previous six-comparison score was \(-2697\) on \(93557\) original extensions; on the same extensions the new three centered sums \((Q_{43},Q_{54},Q_{65})=(1777,43543,-32708)\) give \(G_{\rm early}=59709\). On L105 the two real words \((23,55,55,255,511^2)\) and \((23,55,55,55,511^2)\) that stopped the single-weight continuation of §21 give \(54321\) and \(75903\), respectively, under the new score. These are controls, not replacements for checking the full domain.

**Historical finite whole-domain certificate.** Condition on each actual exterior order. Use its cumulative supports in the ten-point head (including the requirements of earlier markers); adding the fixed exterior chain then leaves exactly the same original restorations in that order. The supports are genuinely nested head ideals and contain a gate. An omission of a head point consumes one of its exterior incomparable slots; the remaining capacity is \(9\) minus the point's incomparability degree in the true head, which here equals its number of head comparables. A trailing chain of full-support 1023 markers has only its one fixed terminal position and is stripped. Enumerate every resulting weakly increasing proper-support sequence obeying these capacities, including the empty sequence separately for each head.

For each head, start the true ideal and actual exterior pointer at \((\varnothing,0)\) with count and score \((1,-6)\). A genuinely available core move adds its name; when emitting 4, 5, or 6, add \(9N,6N,3N\) respectively if its immediately preceding label 3, 4, or 5 has not yet appeared. Place the next exterior mark at any real hole containing its support, with one actual label and no extra tie factor. Close under core moves in increasing genuine ideal size. The heads have 31–37 true ideals including the boundary two. The table gives **word count / sharp minimum score**, with every minimum uniquely attained by the empty exterior word for that head.

| \(D(10)\) mask | \(D(9)=55\) | \(D(9)=63\) |
|---:|---|---|
| 111 | L105: 31,032 / 570 | L133: 40,305 / 543 |
| 159 | L106: 25,090 / 594 | L134: 32,103 / 567 |
| 191 | L107: 34,040 / 531 | L135: 44,867 / 504 |
| 223 | L108: 38,327 / 387 | L136: 49,299 / 369 |
| 255 | L109: 52,141 / 369 | L137: 69,702 / 351 |
| 311 | L110: 24,878 / 513 | No original row |
| 319 | L111: 34,770 / 495 | L138: 36,271 / 441 |
| 383 | L112: 54,052 / 345 | L139: 59,481 / 318 |
| 447 | L113: 49,568 / 342 | L140: 55,109 / 315 |
| 511 | L114: 79,194 / 264 | L141: 91,064 / 246 |

The **901,293** normalized words are all strictly positive. An independent finite check of the same scope uses the **901,274** genuine append steps (every nonempty word has a unique previous word), not a second disjoint coverage denominator. The terminal hole copies the preceding word. At a nonterminal true ideal \(I\) containing the new marker support, take the prefix count and score \((N_I,S_I)\) after the entire old exterior sequence has passed, and the bare tail count and additional hit sum \((C_I,W_I)\). The increment is exactly
\[
 \sum_{\text{such }I\ne1023} (S_I C_I+N_I W_I).
\]
The minimum increment is \(69\), attained four times, on L140 at \(959^t\to959^{t+1}\) for \(t=0,1,2,3\). Those words have \(N=484+92t,\ S=315+69t\). Thus one can also certify positivity from the 19 positive empty-word values and this complete checked cut kernel. This original **structured-finite** certificate is retained for verification. Its direct per-append checks are not used by the paper route in §22.4. Recombine with genuine full-word multiplicities to contradict the original strict A.6 mean.

**Four same-proof presentations, not duplicate keys.** [L7](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L7), [L9](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L9), [L143](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L143) and [L145](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L145) are four **different** frozen type-5 length/head/type keys. In the source partition each supplies a real external code-5 witness in a fifth-code-3 branch. They are already covered mathematically by the [common true code-5 witness proof in §1](#1-true-witnesses-make-91-original-12-rows-paper-in-the-d9-subdomain). They are shown separately under the existing counting convention, not newly counted as four acceptances or identified with four other frozen keys. All frozen D9 entrances thus have a mathematical route: the stated **144/148** formal count plus these four separately displayed applications of the prior proof.

### A seven-point substitute for the complete append table

**Historical seven-point replacement.** Keeping the same frozen entrances, \(G_{\rm early}\), and 19 positive bare-head scores, this stage replaced the direct input of **901,274** complete append signs by a common seven-point lookup and a finite payment on just the actual words with a reachable negative group. The original table remains an independent check of the same conclusion; it is not needed in the route below. At that stage no row was made paper-only.

Fix an actual exterior order and let \(\rho\) be an actual ordering of its names together with \(7,8,10\). The set \(R=\{1,2,3,4,5,6,9\}\) is a true ideal of the ten-point head and of the whole poset. For each successive \(\rho\)-name take the union of its **physical** predecessors in \(R\) with the preceding cumulative support. These nested requirements give exactly the original restorations of the fixed \(\rho\), with score unchanged because it reads only \(1,\ldots,6\). Use the seventh bit for 9: the projection of a ten-head mask \(M\) is \((M\mathbin{\&}63)\mathbin{|}64[M\text{ contains }9]\). This use of \(\rho\) does not identify cumulative support with an individual point's physical predecessor set. All projected markers still meet one of the four gates, and adding the fixed \(\rho\) can only reduce true incomparability. The projected degree budgets in order \(1,\ldots,6,9\) are \((8,6,6,4,6,7,8)\) and \((8,6,6,5,6,7,9)\) for 9 masks 55 and 63. Strip the forced full-support suffix (mask 127) and use the same ideal/pointer and exact cut recurrences on the two seven-point heads:

| True 9 mask | True ideals | Normalized projected words | Nonpositive full scores | Negative increments | Zero increments |
|---:|---:|---:|---:|---:|---:|
| 55 | 20 | 2120 | 0 | 57 | 2 |
| 63 | 19 | 2779 | 1 | 81 | 3 |

The only nonpositive full score is exactly zero, on \(13^3 31^4 63^2\). These **4,899** projected words include the projected empty words, which are conceptually distinct from the 19 original positive bare-head values.

**The correct contribution of a fixed group.** Let \(e\) be the new last exterior name. The actual append increment counts only restorations having some head name after \(e\). If \(\rho\) still has a retained head name \(7,8,10\) after \(e\), use the complete projected score. If \(e\) ends \(\rho\), use only the projected **nonterminal** append contribution; it is zero when the support of \(e\) in \(R\) is full. This exact split is why only the 138 negative projected steps, rather than full projected words of either sign, can generate original debt.

Here is a positive witness whenever the actual append has no debt. If \(M\) is its new ten-head support, place the names of \(M\cap\{7,8,10\}\) before all exterior names, in order \(7,8,10\) restricted to that set, and put the others in the same restricted order after \(e\). This is a true \(\rho\) since the ten-head is an ideal, \(M\) is an ideal, and earlier exterior supports are contained in \(M\). If all three are early, the projected sequence begins \(15,31\); its last support is not full and the table's nonpositive steps beginning with 15 instead have first two supports \(15,15\). With a late retained name, a failure of strict positivity would require the unique full-score zero string. Any retained name initially before the exterior order makes the first support contain 2, excluding that string. Otherwise the zero string is only on the 63 head. If \(M\) contains 9, \(e\) is already projected full and every exterior name misses 8, so there can be at most five proper projected exterior markers before \(e\). If \(M\) misses 9 and 6, only the final 10 can add 6; this cannot yield the two final 63 markers. If \(M\) misses 9 but contains 6, its support is either not one of the zero string's masks or is 63; in the latter case \(e,7,8\) give at least three consecutive 63 markers. This exhausts the putative zero.

**Enumerate and pay only the original negative groups.** Lift a negative projected step by assigning at each position an actual exterior marker or one of the unused retained head names. For a retained name require its retained true predecessors already to have appeared, and its projected head predecessors to give the prescribed next cumulative mask by union. For an exterior name enumerate a proper ten-head ideal containing a gate and the preceding exterior support, allowing only retained requirements already met, and again require the prescribed projected union; charge all true ten-head omissions to their budgets. Force the last position to be the appended exterior name and require all three retained names to have been used. There is no full projected suffix to recover on such a debt step. Each assignment records its frozen head, complete actual exterior support word and its retained ordered positions, so it contributes exactly once. This inversion gives **111,530 negative groups in 11,206 different actual append words**. All other append words use the preceding positive witness and nonnegativity.

For each of the 11,206 words, debit all its negative groups before choosing payments. Enumerate the same genuine \(\rho\)'s by a fixed depth-first order of the available next-name choices, testing required retained predecessors at every step. Compute their scores by the same split. Count each positive group once, in this **same** append word, and stop when the remaining balance is positive. The following two orders are alternative implementations of the same payment, not additive obligations:

| Order of next-name choices, skipping unavailable choices | Projected-table reads | Positive groups taken | Largest number taken on one word | Smallest final balance |
|---|---:|---:|---:|---:|
| Next exterior name, then \(7,8,10\) | 70803 | 36961 | 49 | 3 |
| \(7,8,10\), then next exterior name | 40320 | 37089 | 28 | 3 |

At this stage the finite inputs were the 4899 common projected words, the 19 original empty-word scores and the specified original payments, not a check of every complete append difference. The adjacent-window certificate below later replaced the word-by-word positive-group choices; the shared projection was still an input at that stage. The historic 901,293-domain census and minimum remain valid. **Its historical grade was 100P+44F=144/148**; the two schedules do not duplicate a credit, add covered rows or alter native widths or B.6.

**True zero for the strengthened fixed-group conjecture.** On the L137 head \((0,0,1,1,3,7,15,31,63,255)\), take true exterior masks \((13,1037,3085,7199,15455,31871)\), with normalized \(E=(13,13,13,31,95,127)\). This is true width four and D9. Fix the actual bottom word after deleting \(1,\ldots,6,9\) to be \((e_1,e_2,e_3,e_4,7,e_5,8,e_6,10)\). Across the ten actual holes for 9 its restore count and score pairs are
\[
 (37,27),(86,45),(159,63),(260,81),(314,42),
 (368,3),(422,-36),(476,-75),(476,-75),(476,-75).
\]
The exact aggregate is **3074 restores with score 0**, the projected \(13^3 31^4 63^2\). The complete original exterior word instead has \(334199\) restores and score \(56016\). This disproves strict positivity for each such fixed delete-9 group, not positivity of the original score on an entire exterior word. Its nonnegativity was checked in this certificate; §22.4 proves it without a lookup.

### Adjacent true windows replace the word-by-word positive-group payments

Keep the same 19 original obligations, score, and shared **4,899** seven-point projected words. For a genuine append \(E=(E_1,\ldots,E_m)\) of cumulative support masks, continue to fix the actual order \(\rho\) of all exterior names together with \(7,8,10\). Let \(g\) be the number of exterior names before 10 in \(\rho\). Sum the append increment by \(g\), using two disjoint parts:

- \(C_g\) counts \(\rho\)'s with a retained head name \(7,8,10\) **after** \(e_m\). Each is already a nonterminal append, so it contributes its **complete** seven-point projected sum, which is nonnegative by the preceding certificate. These groups can already contain words with 9 early; we do not add those words in a separate 9 account.
- \(T_g\) counts \(\rho\)'s ending at \(e_m\), where all three retained head names are already before it. An original word with 9 also before \(e_m\) then has all ten head labels before \(e_m\): 8 forces \(1,\ldots,5\), and either true head 9 forces 6. That insertion is terminal and has already been removed from the increment. In this part the genuinely nonterminal words have 9 **late**. Since all of \(1,\ldots,5\) have passed, 9 must follow the last remaining early-six label; it is the only final label after all early six and \(\rho\). Deleting it gives a unique, score-preserving six-point restoration. If an actual exterior mark or 10 truly requires 9, this terminal-\(\rho\), late-9 part is empty.

Thus \(T_g+C_g\) partitions the genuine nonterminal increment without double credit. The argument uses the prior complete seven-point nonnegativity; it is not a new paper proof of any separate 9 claim.

**Which windows need checking.** Invert the negative seven-point steps as before, retaining the actual index \(g\) of 10. The same **111,530** negative skeletons give **25,095** distinct actual \((\text{frozen head},E,g)\) windows, on the same **11,206** append words. A window outside this inverse image cannot contain a negative restore group. For each candidate, let \(d_v\) be the one-based position of the first exterior mark truly waiting for \(v\in\{7,8,10\}\), taking \(d_v=m+1\) when none does; set \(c_v=\min(d_v-1,m-1)\). At fixed \(g\le c_{10}\), place 7 and 8 in holes \(0,\ldots,c_7\) and \(0,\ldots,c_8\); when \(v<10\) is a true head edge replace \(c_v\) by \(\min(c_v,g)\) and require that order also within a shared hole. In every hole keep every actual legal order of the names present. Take the accumulated early-six supports and score once per true hole order. This sums the **whole** \(T_g\), rather than separately picking positive witnesses for its skeletons.

Use a signature \((D(10),g,c'_7,c'_8,\mathcal E)\), where the primes denote the adjusted caps and \(\mathcal E\) is the sequence of early-six support masks of \(E\), with its length. If 10 at hole \(g\) already forces the complete early six, that is \(((E_g\cup D(10))\cap[6])=[6]\) (put \(E_0=\varnothing\)), truncate \(\mathcal E\) at \(g\) and omit the old full length. All later early-six requirements become a forced identity after 10; the retained-name position counts still use the actual adjusted caps. With this explicit signature definition there are **3,830** distinct signatures, evaluated through **78,881** legal hole orders. The \(g=4\) signatures needed for adjacent payment are already among them. Do not add a separate neighbor domain to these counts. The only negative \(T_g\)'s are **40** actual windows, **10 / 9 / 21** on L133/L135/L137. Each has \(m=6,\ g=5\), and its first two cumulative exterior supports are 13.

**Pay within a fixed adjacent pair, not by a search for donors.** For each of the 40 words the sole payment is the complete, different \(g=4\) group of the *same* word. When \(g=4,5\) in these shapes, 10 forces all early six. Until then the true accumulated early-six support word has form \(13^a15^b31^c\). For that word the original six-point score is
\[
 F(a,b,c)=18(a+b+1)+9+
 c\left[27-9(a+b+1)-3(a+1)\left(b+1+\frac a2\right)\right].
\]
To derive it, fix an actual naked six-point order and record the first ranks at which \(13,15,31\) are satisfied. The only nonzero signed totals at these triples are \((4,4,5):-9,\ (4,4,6):9,\ (5,5,5):27,\ (6,6,6):9,\ (5,5,6):-9,\ (3,4,5):-3,\ (3,4,6):3\). Weight a triple by the number of weakly increasing holes for its \(a,b,c\) actual markers at or after the respective readiness ranks, through the final sixth hole. The difference between readiness 5 and 6 for the last marker block gives the linear terms \(-9c(a+b+1)\) and \(-3c\sum_{q=0}^a(a+b-q+1)\); the remaining signed terms yield the displayed polynomial. All late letters after early-six readiness have their one physical place for the chosen order.

For a direct adjacent check let \(\alpha\) be the initial number of actual 13 supports, \(u\) the one-based index of the first actual exterior mark whose early-six support is 31, and \(s=c_7\). When 7 and 8 are both before 10, write \(i,j\) for their holes. For order \(7<8\) use \(a=\min(\alpha,i)\), \(b=\min(u-1,j)-a+[i<u]\); for order \(8<7\) use \(a=\min(\alpha,j)\), \(b=\min(u-1,j)-a\). In both cases use \(c=g+2-a-b\). Count both legal same-hole orders separately. If only 7 precedes 10, substitute \(j=g\) in the first formula, use \(c=g+1-a-b\), and multiply by the \(6-g\) late 8 holes (L133). If only 8 precedes 10, use the second formula and \(c=g+1-a-b\), and multiply by the \((s-g+1)_+\) late 7 holes (L135). On L137, 10 truly waits for both and these last alternatives are absent.

| Frozen head | Negative windows | Shapes of the first five cumulative masks | Minimum same-word \(T_4+T_5\) |
|---|---:|---|---:|
| L133 | 10 | \(13^3 31^2,\ 13^3 31\,95,\ 13^3 95^2,\ 13^2 15\,31^2,\ 13^2 15\,31\,95\) | 702 |
| L135 | 9 | \(13^3 31\,95,\ 13^3 95^2,\ 13^2 15\,31\,95\) | 603 |
| L137 | 21 | the five L133 shapes, plus \(13^4 31,\ 13^3 15\,31\) | 348 |

The shapes summarize realized words only; the sixth support is 255 or 767 on L133, and 127, 255 or 767 on the other two heads. The polynomial sum for \(2\le\alpha<u,\ u-1\le s\le5\) gives 702, 603, 348 for \(u=4\) and 861 in the remaining L137 case \(u=5\). The two groups \(T_4,T_5\) are disjoint and are used only once. The separate true \(g=0\) skeleton \(7,8,10,e_1,\ldots,e_m\) is not used for payment. In the three affected heads its six-point score is \(F(0,1,1)=48\), giving a retained strict positive contribution. No negative window is at \(g=0\). In a word with no debt, the separate positive witness constructed in the seven-point certificate still applies.

**True controls and accounting.** On L133 the true cumulative append \((13,13,13,31,31,255)\) has whole increments by 10 window \(645,1692,2625,2928,1104,-402,12495\); on L137, \((13,13,13,13,31,127)\) gives \(105,342,666,948,963,-102,18372\). These are complete original increments, not just \(T_g\). Their true exterior absolute masks are respectively \((13,1037,3085,7199,15391,31999)\) and \((13,1037,3085,7181,15391,31871)\), both width four and D9. For comparison, the L133 word with absolute tail \((13,1037,3085,7181,15391,31999)\) has a fixed \(\rho=(e_1,e_2,e_3,e_4,8,7,e_5,10,e_6)\) with 603 late-9 nonterminal restores of total \(-90\). Releasing any one of \(7,8,10\) separately can still leave a negative sum; the certified move is between entire neighboring groups.

The 11,206 former word-by-word choices of positive restoring groups, and either of their historical **40,320 / 70,803** table-read schedules, are no longer proof inputs. The same actual word set can still appear as an index in the inverse signature generation, so it is not a new subtraction of those words from the mathematical domain. At this stage, the complete seven-point kernel, original empty-word signs and **3,830** fixed signature checks carried the argument, with only the common adjacent payment replaced by the displayed formula. The next subsection removes the remaining no-9 signature checks from the proof. No separate paper theorem for an arbitrary 9 group is claimed. This intermediate argument left §12 at **144/148=100P+44F**, with no native width or unrestricted B.6 change.

### Paper payment of the no-9 windows

This replaces both the finite no-9 exclusion lookup and the adjacent-window payment protocol above as proof inputs. The **3,830** signatures and **78,881** legal hole orders remain available for checking, but their signs and the negative-window inverse enumeration used to generate them are no longer needed. This step did not by itself replace the **4,899** shared complete seven-point scores and the **19** positive original empty-word scores; §22.4 below supplies both paper replacements.

**Disjoint groups and true cuts.** Continue to fix the original exterior word \(E=(E_1,\ldots,E_m)\), the actual named order \(\rho\) of its labels with \(7,8,10\), and the number \(g\) of exterior labels before 10. Use \(C_g\) for orders with one of \(7,8,10\) after \(e_m\). Their whole seven-point scores are already nonnegative, and include any early 9 recoveries in those orders. If \(e_m\) ends \(\rho\) and 9 has already appeared, this is a full terminal cut: the true predecessors of 8 include \(1,\ldots,5\), and the true predecessors of 9 include 6. It is not part of the append increment. Thus the remaining terminal-\(\rho\) group \(T_g\) has 9 late; delete it and restore it uniquely after all six earlier names and after \(\rho\), preserving the original score. This is impossible if any exterior marker or 10 truly waits for 9. **No separate 9-early lemma supplies any part of this payment.**

The cumulative early-six support **at** \(e_m\), including requirements of the actual earlier \(7,8,10\) positions, is 31 or 63 because 8 has appeared. The actual early-six ideal 31 at the cut means 6 is still late; its score must be included as well as the 63 score if the required support is just 31. If the required support is 63, use only cut 63. These are not assertions about the physical predecessor mask of \(e_m\) alone.

Let \(H\) be the actual early-six cumulative support word strictly **before** \(e_m\), with the retained names in it. For a mask \(A\), write \(f_A(H)\) for the length of the initial segment of \(H\) contained in \(A\) (possibly zero). In the initial-13/15 branch put \(A=f_{13}, B=f_{15}, C=f_{31}, D=f_{47}\). The signed cut expressions are
\[
 L(A,B)=18-9B-3\bigl((A+1)(B+1)-\tbinom{A+1}{2}\bigr),\qquad
 S_{31}=L(A,B),\qquad S_{63}=27+18D+(C-D)L(A,B).
 \tag{1}
\]
In the initial-39 branch put \(L'=3-9f_{39}\); the 63-cut score is \(27+12f_{55}+(f_{47}-f_{55})L'\). Cut 31 is unavailable there. Mask 47 is an auxiliary cutoff for the readiness calculation, not an additional terminal ideal (8 has already made 5 early).

For reproducibility, obtain the cut formulas by fixing each genuine naked six-head word with physical masks \((0,0,1,1,3,7)\) and original score \(9[4\prec3]+6[5\prec4]+3[6\prec5]-6\). For cut 63 use the six available head names, and for cut 31 use the naked words ending in 6 and only holes through hole 5. For each successive earlier marker with threshold \(r_i=\min\{j:M_i\subseteq I_j\}\), where \(I_j\) is the true naked prefix, update its counts at hole \(j\) by \([j\ge r_i]\sum_{h\le j}\text{previous}(h)\), starting with one at hole 0. These are elementary weak-hole sums (or binomial coefficients), not signs on exterior signatures. For example the signed readiness totals for \((13,15,31)\) are \((4,4,5):-9,(4,4,6):9,(5,5,5):27,(6,6,6):9,(5,5,6):-9,(3,4,5):-3,(3,4,6):3\). Differencing the terms for the first available 5 versus 6 gives (1); moving the first 5 one place after a required 6 increases the relevant bound by \(18-L\ge0\).

Here are the other small cut signs, in units of three, to make explicit which cases enter the payment. Write \(A_j=\binom a j\). A leading 11 gives the three possible paths \(11^a15^b31^c,\ 11^a15^b47^c,\ 11^a27^b31^c\), up to the forced full part. Their constants at \(c=0\) are respectively the common base
\[
 9+27a+33A_2+12A_3+(6+30a+12A_2)b+9a\tbinom b2
\]
for the first two, and the same \(9+27a+33A_2+12A_3\) plus \((14+14a+6A_2)b+(9+3a)\binom b2\) for the third. The three \(c\)-coefficients are \(5+11a+6A_2+(-4+3a)b,\ 1+10a+6A_2+(4+6a)b,\ 5+11a+6A_2+(9+3a)b\). A 31 cut adds its path's 31 coefficient. For \(a=1\) the first coefficient is \(16-b>0\) by the **true** bound \(b\le7\): each such cumulative 15 still misses 6, which already misses 4 and 5. For \(a\ge2\) it is positive directly. Leading 19 has paths \(19^a23^b31^c,\ 19^a23^b55^c,\ 19^a27^b31^c\). With \(Q_0=9+23a+21A_2+6A_3\), the first two have constant \(Q_0+(8+15a+6A_2)b\) and slopes \(5+15a+6A_2\) and 3 respectively; the third has constant \(Q_0+(14+21a+6A_2)b+(9+6a)\binom b2\) and slope \(5+15a+6A_2+(9+6a)b\). Start at \(a=0\) for 23 or 27. Initial 31, 47 and 55 give \(9+5c,\ 9+c,\ 9+3c\), with an extra 5 only for the actual 31 cut on the first path; initial 63 gives 9. If 39 adds 5 before 4 the path \(39^a55^b\) has score \(9+4a+3(a+1)b>0\) and no 31 cut. These formulas can all be reproduced from the same six-head readiness count.

**Restore 8 by an actual initial interval.** In \(T_g\), delete 8 from the fixed \(\rho\). It has no predecessor among the retained names except the early-six requirements handled by the cut, so its genuine places in this remaining order are \(k=0,\ldots,K\), cut off by the first true exterior successor, by \(8<10\) if present, and by the requirement that \(e_m\) end \(\rho\). In particular
\[
 K\le m+1\le7 .
\]
Before the terminal \(e_m\) the deleted-8 word has only \(m-1\) exterior names and 7,10; the head-9 degree budget gives \(m\le6\) for 63 and \(m\le5\) for 55 when no mark waits for 9. This actual bound must not be replaced by \(K\le8\).

For a deleted word beginning at 39, if 4 is added before 5, let \(D_0\) be the number of symbols before 5 is first required and \(A_0\) the initial number still omitting 4. The \(k=0\) score is **42**, since 8 publishes 31 first and the next 39 completes the early six. For \(k\ge1\) through the first 5-readiness point the score is
\[
 27+12\min(k,A_0)+(k-A_0)_+(3-9A_0);
\]
then it is constant. The true 5-omission budget gives \(D_0\le6\): five omitted exterior marks plus 7 if 10 contains 5, or four plus 7 and 10 if it does not. Values through \(k=5\) are nonnegative, and the worst at \(k=6\), hence also at 7, is \(-9\). The separate initial 42 pays both possible debts in that same \(g\). If 5 is added before 4, use the positive 39/55 branch instead.

For a deleted word starting at 13 or 15, let \(a,b,v\) be its initial lengths within 13,15,31, respectively, strictly before the appended exterior mark. On restoring 8, the 63-cut lower bound is
\[
 P(k)=27+18\min(b,k)
      +\bigl(v-\min(b,k)+[k\le v]\bigr)L(\min(a,k),\min(b,k)).
 \tag{2}
\]
If 6 appears before 5, moving the 5-readiness point one tick later on the 47 side only increases the bound, by \(18-L\). Use \(a=b\) for an upper permitted \(a\) to lower the score. For \(v\le4\) each term is nonnegative; for \(v=5\) the minimum sums over \(k=0,\ldots,K\) for successive \(b\) are \(117,117,117,45,63,90\). When \(v=6,a\le1\) the corresponding minima are \(132,132,117,0,18,84,87\). These small checks are obtained by summing (2) for \(0\le K\le7\) and taking the least prefix sum, not by scanning true words. The \(v=6,a=1,b=3\) lower sum is zero at \(K=7\) and would be \(-9\) at \(K=8\); that extra hole does not exist. When both cuts 31 and 63 occur, (1) adds one \(L\), equivalent in (2) to increasing the 31-length parameter by one.

**10 omits 6: all the remaining debt pays within its window.** These are heads 159 and 223; both truly wait for 8. For cut 63 the unsettled parameter is \(v=6\). If there are both cuts, every exterior mark omits 6 and its true outside budget is at most four, giving \(v+1\le6\); only equality was not already settled. Put \(Q(a,b)=27+18b+(7-b)L(a,b)\) and let \(u\) be the number of original exterior marks before 10 that still omit 5. When 7 and 8 are both before 10, with true holes \(i,j\), use
\[
 Q(\min(u,i),\min(u,j)+[i\le u]) \quad (i\le j,\ 7\prec8),\qquad
 Q(\min(u,j),\min(u,j)) \quad (j\le i,\ 8\prec7).
\]
Extending the first-13 length to \(u\) only decreases these bounds. Both same-hole named orders are included. Sum over the two actual hole initial segments. Splitting the rectangle at \(i=j\), for \(g=0,1,2,3,4\) the least rectangle sums are \(195,195,195,195,63\) (evaluate \(0\le u\le g\) and each of the two caps between 0 and \(g\)). A legal 7 after 10 is a separate row \(\sum_j Q(\min(u,j),\min(u,j))\) for each such true 7-hole; it is only negative if \(g=u=4\), with lower bound \(-15\), and then at most one such hole can occur before 6 is required. This proves nonnegativity without an adjacent charge.

**10 waits for 6: use only the actual last two windows.** The no-9 cases here have tenth masks 111,191,255 (other new heads wait for 9 and contribute no \(T_g\)). Before 10 at most \(g+1\) symbols of the deleted-8 word can omit 6, because at most one of them is the retained 7. Thus a still unsettled case needs \(v=6,\ g=5,\ m=6\), ninth mask 63, and initial \(a\ge2\). Its first two actual exterior supports must be 13: neither retained 7 nor 10 can produce 13, and none of those first supports can require a retained name or 9. The first five exterior labels all omit 6.

Keep the two windows \(g=4,5\) in the **same actual exterior word and with the same set of 7 and 8 preceding 10**. When both are early, let \(u\) be the first one-based exterior index waiting for 5, or 6 if the first five all omit it. With \(\alpha\) the actual initial length of 13, use \(a=\min(\alpha,i), b=\min(u-1,j)+[i<u]\) in order \(7\prec8\), and \(a=\min(\alpha,j), b=\min(u-1,j)\) in order \(8\prec7\). The term for each true order is bounded below by \(27+18b+(g+2-b)L(a,b)\). Replacing \(\alpha\) by \(u-1\) gives a weaker bound. Sum the two triangles (both legal named orders at equality) for \(0\le i\le\min(g,c_7),\,0\le j\le\min(g,c_8)\), and then sum \(g=4,5\) at the same caps. With \(0\le c_7\le5,\,u-1\le c_8\le5\), the smallest results at \(u=3,4,5,6\) are **432,348,564,642**. These fixed small polynomial prefix sums, not any of the old signature lookups, bound the paired windows.

For head 191 with only 8 before 10, the deleted-8 word has at most \(g\le5\) positions before 10, so the ordinary initial-interval bounds apply. For head 111 with only 7 before 10, the late-8 slots are handled as follows. When the initial projection is 39, the only potential debt has four exterior omissions of 5 plus 7 and 10 before 5 is first required. For each fixed actual late-8 hole the true initial placement of 7 (before the first exterior name) contributes 120 and the other at most four slots cost at most 9 each. In the initial-13/15 branch the only unsettled case is \(g=5\). If late 8 is possible there, it can be after 10 in hole 5; in \(g=4\) it has the two corresponding late holes. For each 7-hole \(i\le4\) combine two copies of the \(g=4\) term and one of \(g=5\), also including the extra \(i=5\) term if allowed. After weakening \(\alpha\) to \(u-1\), those terms are bounded below by \(27+18b+(g+1-b)L(\min(u-1,i),b)\), where \(b=\min(u-1,g)+[i<u]\); any delay through 47 only increases the score. Summing each initial 7-hole interval gives minima \(174,99,96,165,306\) for \(u=1,\ldots,5\). The true 5-budget on head 111 ensures \(u\le5\). If no 8-hole follows 10 at \(g=5\), the earlier window is already nonnegative in this set. Head 255 has both 7 and 8 before 10. In particular nothing here requires positivity with their **single ordered word** fixed.

**Original check and separate initial window.** In L106 take the actual exterior masks \((13,1037,3085,7181,16127)\), giving the cumulative word \((13^4,767)\), true width four and D9. Appending the last marker changes \((N,S)\) from \((154710,41715)\) to \((188310,45180)\). With the order \(7,8,10\) fixed the last two true windows give \((4336,-216),(7606,-321)\), a combined debt 537; with \(8,7,10\) they give \((2608,534),(4463,519)\), in the same set before 10. This is why the actual order must be allowed to vary within the stated fixed set. In words needing paired payment, the genuine \(g=0\) group \(7,8,10,e_1,\ldots,e_m\) gives at least 48 (initial supports 15,31), and none of it is used by the last-window payment. The window-sign table and its auxiliary reverse enumeration are historical checks. The strict append witnesses from the earlier finite route are not needed once the positive bare-head calculation and nonnegative induction in §22.4 are used.

### 22.4. Paper completion of the common seven-point projection

Keep the seven-point ideal \(R=\{1,\ldots,6,9\}\) and the same actual \(\rho\)-groups, not a marginal obtained by forgetting the exterior order. The projections used above have one of the true heads \((0,0,1,1,3,7,55)\), \((0,0,1,1,3,7,63)\), with the last head name being 9. Every normalized gated nested support string on either head with its stated omission budgets can itself be made into a **true D9 poset**: put its exterior names in that order in a chain, giving each name all earlier exterior names and its required ideal of head predecessors. This is a complete transitive set of predecessors since the supports are nested and true head ideals. Head degrees are exactly those measured by the omission budgets; each exterior degree is \(7\) minus the size of its support, at most four because it contains a three-name gate. Conversely every actual normalized projection in this proof obeys those budgets. Thus a uniform proof on these genuine seven-point models covers the full scope of the former 4,899-entry table.

**Delete 9 in its actual slot.** On the head with ninth mask 55, separate the extensions where \(9\prec4\). Both 3 and 5 must then precede 9 and therefore 4. Their entire word score is \(3[6\prec5]\ge0\), since \([4\prec3]=0\) and the \(6[5\prec4]\) exactly cancels the constant. In every other extension of the 55-head, and in every extension of the 63-head, all six early names precede 9. Write \(K\) for the number of actual exterior names before the first one genuinely waiting for 9 (all exterior names if there is no such successor). If \(i\) of them precede the actual 9, then \(0\le i\le K\); deleting 9 and the fixed exterior suffix gives exactly a six-head completion of the first \(i\) projected supports. The inverse appends 9 after the six names and first \(i\) exterior names, then appends the same actual exterior suffix. Its full predecessor conditions are satisfied by construction. Thus every contribution in the all-six-early group is counted once, and its score is the **unweighted prefix sum of the genuine six-head sums**
\[
 \sum_{i=0}^{K}F_6(M_1,\ldots,M_i),\qquad F_6(\varnothing)=27,
\]
where \(M_j\) means the projection to the first six names and \(F_6\) is the full signed sum with the fixed exterior order. This weights full words exactly once; it does not declare all abstract support strings equiprobable. The true omission budget gives \(K\le9\) (in fact \(K\le8\) on the 55-head because it misses 4).

**Two possible sign debts in this prefix sum.** The six-head ready-slot formulas of the previous subsection already give positive \(F_6\) on the other initial types. They apply to each prefix (the six-head sum is precisely the full 63-cut formula with a final forced marker). On a genuinely first-11 path, the run \(11^a\) has \(a\ge1\), and the following 15 run has length at most seven because 6 misses 4 and 5. Thus the first-11 sign bound applies there; the specialization \(a=0\) is a first-15 path and is handled by the shared 13/15 bound below, not by the first-11 sign argument. A first-13/15 string followed by 47 is positive by \(18-L\ge0\); a first-39 string followed by 55 is also positive. A full early-six support simply fixes a trailing slot and leaves the score unchanged. It is therefore enough to handle the two paths that can have late negative six-head prefix scores.

- **\(13/15\) followed by 31.** Let \(t\) be the count of the initial supports in \(\{13,15\}\). These omit the true 5, whose six-head incomparables 3,4,6 already spend three places, so \(1\le t\le6\). The proper early-six portion of this path omits the true 6, which already misses 4 and 5, so it has at most seven such supports. In the formula \(27+18B+(C-D)L(A,B)\) from the preceding subsection, replacing the number \(A\) of initial 13 supports by the greater allowable bound \(B=\min(i,t)\) for the first \(i\) letters only lowers the score. With \(L_t=18-9t-3[(t+1)^2-\binom{t+1}{2}]\le0\) for \(t\ge1\), the six-head score of an \(i\)-prefix is consequently at least
  \[
    F_i^{*}=
    \begin{cases}
      27+18i,& i\le t,\\
      27+18t+(\min(i,7)-t)L_t,& i>t .
    \end{cases}
  \]
  If the actual word becomes full earlier, a possible negative slope has been extended only for this lower bound. The sum up through \(t\) is positive. After \(t\) the increments \(F_i^{*}\) are weakly decreasing, so their cumulative sum has its minimum over \(t\le K\le9\) at an endpoint. For \(t=1,\ldots,6\) the endpoint sums at \(K=9\) are \(432,126,0,54,270,612\). For \(K<t\) all terms are positive directly.
- **39 followed by 47.** Let \(a\) be the initial length of 39. Both 39 and 47 omit the true 5, so at most six proper early-six supports can precede the forced full part. If \(i\le a\), the score is \(27+12i\); otherwise it is at least \(27+12a+(\min(i,6)-a)(3-9a)\), using \(3-9a<0\). Again the cumulative sum after \(a\) is discretely concave. For \(a=1,\ldots,6\) the lower endpoint sums at nine are \(198,144,198,333,522,738\), while the initial endpoint is positive. Thus there is no negative prefix sum.

All degree budgets used here are on genuine omitted names in this seven-head law, not on a projected rank interval with arbitrary length. The signed sum on any of the seven-point inputs is therefore nonnegative. The earlier L137 full projected group attains the permitted zero, so strict positivity must not be required of all such groups.

**Positive bare heads and paper closure.** With no original exterior marker, fix the genuine relative order \(\rho=(7,8,10)\) for one group on each head. The cumulative projection is \((15,31,q)\), where \(q=127\) if 10 waits for 9, \(q=63\) if it waits for 6 but not 9, and \(q=31\) otherwise. On the 63-head the all-six-early prefix sum begins with \(27+45+48=120\); \(q=127\) adds nothing, \(q=63\) adds another 48, and \(q=31\) adds 51 by the same 31-cut formula. On the 55-head the all-six-early part is identical, and \(9\prec4\) adds 9: in this branch 4 is last among the six and 9 lies directly before it in the complete word, since 7 cannot occur before 4. Precisely three of these core orders score \(3[6\prec5]=3\). They give the following signed sums for this fixed group.

| Last cumulative support \(q\) | True 55-head | True 63-head |
|---:|---:|---:|
| 127 | 129 | 120 |
| 63 | 177 | 168 |
| 31 | 180 | 171 |

Every other \(\rho\)-group in the empty exterior word is nonnegative by the uniform projection proof, so one group of score at least 120 is enough for strict positivity without using any of the 19 old base signs.

For each genuine append, every \(C_g\) is made nonnegative by this paper projection proof, and the \(T_g\) groups have nonnegative sum by the paper true-hole and adjacent-window argument above. Those real groups are disjoint in the original increment, and there is no second 9 account. Strict positivity of **every append** is not needed: the original bare scores are strictly positive and their append steps are nonnegative, so the original score is positive on every genuine full exterior word. The four true entrance gates and the strict A.6 reverse law then give the same contradiction as before.

**Grade and remaining dependencies.** All nineteen frozen type-0 keys now use this paper proof. The 4,899 complete projected signs, the 19 original empty-word signs and the older strict-witness or unique-zero lookups are no longer proof inputs. The 901,274 direct append checks, the 11,206 word-by-word donor choices and the 3,830 no-9 signature checks (78,881 hole orders) were already replaced and are not deducted again. The proof uses fixed six-head combinatorial identities and the displayed endpoint algebra, not a parameter grid or a sign check for each word. The original comparison score, four true entrance gates, and A.6 are unchanged. At the end of §22 the D9-restricted count was **119P+25F=144/148**; §23 below later replaces two of those 25 structured-finite proofs, and the four distinct type-5 presentations remain separately listed under the existing convention. This does not alter native D9 width ledgers, unrestricted B.6 or the external unrestricted proof.

## 23. Paper closure of the two nine-point type-4 rows

Upgrade the two previously accepted F keys [L6](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L6) and [L8](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L8) on the original external D9 entrance. Their distinct complete heads are \((0,0,1,1,3,7,15,31,39/47)\), both type 4. In particular \(4<9\) is true for L8 only. Keep the original two minima, type-4 exclusion of a true code 5, and true first-support gates \(9,19,39\) of §§11 and 13. The new score is \(G=3Q_{43}+2Q_{54}+Q_{65}=9[4\prec3]+6[5\prec4]+3[6\prec5]-6\) with \(Q_{ij}=3[i\prec j]-1\). Its three reverse directions are all genuine incomparable pairs in these heads; the original strict A.6 inequalities give negative mean. We prove strictly positive original sum on each admissible exterior word instead.

**Freeze 7 and restore all real holes of 8.** Fix the actual exterior order and the full named order of 7 relative to those exterior points, not its absolute rank. In that retained order 8 has no true predecessor and is incomparable with 7; it can occur up to the first true exterior successor of 8. The retained word with 8 reinserted gives a genuine projection to \(\{1,\ldots,6,9\}\), using bit 64 for 9. The nine-head already charges three genuine incomparables to 8, so at most six exterior names plus the fixed 7 can precede it. Each actual retained restore is counted once by its cumulative true support in the seven-point ideal. Split by the last core label in that projection: 9, 5, or 4 (the last is possible only on L6). All markers after that core label restore uniquely once the previous prefix is fixed; count prefixes by the number of actual markers before the last core label, not by the number of independent support codes.

**Other initial supports.**
- If the first marker waits for 5, the last-5 cut contributes only its bare term; a word with last core 4 has score \(3[6\prec5]\ge0\). For the last-9 contribution use the six-head prefix sum of §22.4. If a marker waits for 5, a negative six-head extension (\(3\prec4\prec5\prec6\)) has already placed all first five core names before the first marker. Its cut pairs leave the bare sum and a positive 15 contribution at the 6-last cut, so the added restore does not make a negative prefix sum.
- On an initial support \(9,11,13,15\), for the last-5 cut, if 3 is absent initially then \(4\prec3\) gives a nonnegative word. When 3 and 4 are present but 6 is not, use their actual swap pairing. An initial cut 47 contributes \(+3\). The possible debt 6 of the full cut 111 is paid by the cut 15 restores that place 6 and 9 immediately after the first marker, of score \(+12\). For the last-9 contribution on first \(13/15\), §22.4 is the same full six-head prefix inequality.
- For the remaining last-9 contribution on first \(9/11\), fix the real six-head ideal \(J\) before the first marker of each nonempty prefix. Only \(9,11,13,15,27,31,47,63\) are possible. For \(J=9,11\) the forced \(4\prec3\) gives at least 3 per word. \(J=13\) occurs only at first 9: the orders \(134,143\) have the same actual remainder, with net debt only when \(5\prec6\), of size 3. Map that debt to the order with prefix \(14\), first marker, then 3 immediately, keeping the other positions. This is a true \(J=9\) restore of at least 3, with a unique inverse; count that payment only once. In \(J=15\) its eight early orders give aggregate \(-12,+12\) when \(5\prec6,6\prec5\), respectively. If \(t_5,t_6\) are the two actual hole counts after the first marker, equal-hole contributions have both named orders and cancel on the common initial interval. With \(b=\min(t_5,t_6),t=t_6\) the deficit is at most \(12b(t-b)\). The distinct \(J=27\) group has five early orders of total \(+27\); put 3 immediately after the marker and use all \(t\) holes of 6, including the true order \(3\prec6\) when they share a hole. This pays \(27t>12b(t-b)\), because \(1\le t\le7\). Here 6 has four genuine head incomparables, hence at most five exterior omissions, and the retained 7 and 8 can account for only two extra marks. The fixed remaining bare sums for \(J=31,47,63\) are \(15,3,27\), obtained by distributing the 37 genuine six-head orders by the initial ideal. This gives nonnegative six-head prefixes without a sign lookup for first \(9/11\).
- For first \(47\) or \(111\), each prefix still missing 5 contributes at least \(-6\) on L6 and \(3\) on L8 in the last-5 cut. These are the corresponding full-cut terms, plus \(3\) for each available cut-47 slot. There are at most five such marks. The L6 bare contribution is 39 and covers these debts; the added last-9 prefixes are nonnegative.

**The two possible late-hole debts, first \(39\) or \(103\).** Let \(h\le5\) be the length of the initial segment missing 5, and for its projected \(i\)-prefix let \(A_i,C_i,D_i\) be its initial segment lengths contained in \(39,103,47\) respectively. The L6 last-5, last-4 and last-9 contributions are
\[
\begin{aligned}
 U_i&=-6+3D_i-9C_i-9(C_iD_i+A_i),\\
 V_i&=18+9(C_i+D_i+C_iD_i+A_i),\\
 F_i&=27+12A_i+(i-A_i)(3-9A_i).
\end{aligned}
\]
Sum these from \(i=0\) to \(h,C_h,D_h\), respectively. In \(U_i\), 4 has \(C_i\) late holes and 9 has \(D_i\); their \(A_i\) common holes each have both named orders. The \(V_i\) count is the analogous recovery of 5 and 9. The \(F_i\) term is the six-head cut of §22.4. On L8, \(4<9\) changes the \(U_i\) term to \(3+3D_i-9[A_i(D_i+1)-\binom{A_i+1}{2}]\), and \(V_i\) is absent. The first mark waiting for 5 stops \(U_i\), and later \(V_i,F_i\) contributions, when admissible, are nonnegative.

Here are the lower bounds for the three truncated sums. The entries are sums of the displayed polynomials: replace each of \(A_i,C_i,D_i\) by the minimum of \(i\) and its final value. In the first-39 L6 branch \(\min(C_h,D_h)=A_h\), so split into \(C_h=A_h\) or \(D_h=A_h\) and sum the initial constant and linear runs (using \(\sum_{i\le j}i=j(j+1)/2\), \(\sum_{i\le j}i^2=j(j+1)(2j+1)/6\)). For first 103, \(A_h=D_h=0\) and the complete truncated expression reduces to \(39+12C_h-(h-C_h)(6+9C_h)\). For L8 use \(A_h\le D_h\), with 103 impossible as a first ideal.

| Head and first support | \(h=1\) | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|
| L6, 39 | 102 | 72 | 42 | 12 | −54 |
| L6, 103 | 51 | 36 | 21 | 6 | −9 |
| L8, 39 | 66 | 63 | 60 | 57 | 18 |

Thus only L6 at \(h=5\) can owe anything. Such a projected hole has at least five actual retained marks before 8, so there are at most three possible debts among holes 5, 6, 7. Its first retained mark must be exterior and must project to 39 or 103. In the same genuine retained order, 8 can be put before that mark or directly after it, once each. In the first early hole the projection starts at 31, whose base score is at least 81, then only the nonnegative 31/63 contributions and forced full suffix may follow. In the second, the actual first 39 or 103 is followed by 8, adding support 63 or 127, respectively; the base scores are at least 102 or 51, with only nonnegative continuation. Neither of the two real early holes is a potential debtor. The full fixed-7 group therefore has at least \(81+102-3\cdot54=21\) or \(81+51-3\cdot9=105\). If there is no debt, the first 8-hole is itself strictly positive, starting at 31 as above. L8 needs no payment. Recombine actual fixed-7 groups and exterior words with their full genuine weights; this contradicts A.6 on both rows.

**A real negative individual hole.** On L6 with complete exterior masks \((39,551,1575,3623)\), a true width-four D9 model, the full \((N,G)=(25130,9450)\). Fix the retained order \((e_1,e_2,7,e_3,e_4)\). The six true 8-holes give \((392,291),(496,297),(762,393),(907,246),(1052,99),(1197,-48)\). They total \((4806,1278)\). Fixing the place of 8 as well would therefore make a false stricter assertion.

**Source and grade handoff.** Only these two earlier type-4 F keys are replaced. The complete finite sign/payment routes for L6 and L8 are historical; shared calculations bearing other rows are not withdrawn. After this two-row step the external §12 D9-restricted count was **121P+23F=144/148**, with the four separately recorded distinct type-5 presentations unchanged. The twenty-two ten-head regrades are the separate step in §24. Native D9 widths, B.6 and the external unrestricted proof are unchanged.

## 24. A common paper proof for the remaining twenty-two ten-point rows

**Source and acceptance.** The twenty-two previously accepted F rows [L94–104](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L94-L104), [L123–132](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L123-L132) and [L144](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L144) now share a paper proof under their original D9-restricted entrances. The complete heads are \((0,0,1,1,3,7,15,31,r,d)\); all have type 0 except L144, which is type 4. The 148 frozen length/head/type keys are distinct; the twenty-two moved keys were all in the prior 23 F and exclude L142. Thus formal coverage stayed **144/148**; at the end of this step the grade was **143 paper and one structured finite (L142)**. Section 25 now supplies that last proof. The four distinct type-5 rows L7, L9, L143, L145 remain separately recorded applications of the common true code-5 witness proof under the same convention.

**The real source gates.** For every row keep the original mean-rank premises, strict A.6 comparisons, §8(16), rank bounds, and D9. In the first six head names the three pairs \(4\parallel3,\ 5\parallel4,\ 6\parallel5\) are truly incomparable. Hence their strict original reverse probabilities give negative mean to the common score
\[
 G=9[4\prec3]+6[5\prec4]+3[6\prec5]-6 .
\]
The argument does not require the frozen certificates to score those three pairs with these weights.

Every outside point genuinely waits for at least one of the four head ideals of mask \(11,13,19,39\). If it waits for 5 or 6 it inherits 19 or 39. Otherwise take a true exterior-minimal ancestor still waiting for neither; this ancestor has no actual exterior predecessor. If its code is missing 4, the only possible codes are \(0,1,2,3,5,7\); the two true minima and two code-1 names exclude 0,1, the source §8(16) rank windows exclude 2,3,5 when they are allowed, and the true slots before 6,9 and the actual early members of 7,8 exclude 7. If it waits for 4 but not 2 or 3, the remaining code 9 is excluded by the original-weight midpoint argument: \(D(4)=\{1\},4<7\) give \(h_4\le5.094\), hence the later witness has \(h_y\le9.047<11-1.79301\). So the ancestor contains 11 or 13, which the point inherits. The links below specify the genuine head relations needed for these tests, including the exceptional tenth masks.

- **L94, \((r,d)=(55,15)\).** The [actual four-gate proof in §18](#18-l94-a-short-pre-10-kernel-and-arbitrary-true-late-tails) independently excludes late code 5 under type 0. An exterior ancestor waiting for 7 or for 10 already waits for all of \([4]\), and thus is gated. In particular no true \(5<10\) is assumed.
- **L103 and L131, \(d=79\).** The tenth name truly waits for 7 and through it for all of \([4]\), so the same step applies although it does not wait for 5 or 6.
- **L144, \((r,d)=(63,127)\).** Keep the distinct type-4 entrance with gate labels 2 and 9, no terminal event, and no true complete code 5 anywhere. The tenth name waits for \([7]\), so a minimal ancestor missing 5 and 6 cannot wait for 10. For actual codes 2 and 3 the lower-rank witness satisfies the §8(16) relations from [§1](#1-true-witnesses-make-91-original-12-rows-paper-in-the-d9-subdomain), giving \(h_9\le6.095353<7.20699\). For code 7, \(6<9\) and 7 and 8 are both incomparable with 9; these are precisely the original true-hole conditions, independent of the old type-4 score. The code-9 midpoint above still uses only \(D(4)=\{1\},4<7\) and the source displacement. These give all four gates and leave A.6 strict for the three pairs in \(G\).
- On every other row, 10 genuinely waits for 5 or 6. The same reduction applies as in the four-gate arguments of §§19–22.

**One strictly positive group per complete exterior word.** Fix any genuine exterior order \(E\) and group by the actual order \(\rho\) of its names together with \(7,8,10\). In the genuine ideal \(R=\{1,\ldots,6,9\}\), use the cumulative union of each retained marker's actual \(R\)-predecessors. Nested true supports retain every actual restore with its own identity, order and score. An omitted head name is genuinely incomparable with that marker, since the latter is outside the ideal and does not require the omitted name. Thus the seven-head budgets hold; the true exterior gates above and the supports of 7, 8 and 10 give the same four-gate projection domain as in §22.4. The [paper seven-point result](#224-paper-completion-of-the-common-seven-point-projection) gives a nonnegative original sum for each such \(\rho\).

In every \(E\) the particular \(\rho_0=(7,8,10,E)\) is legal: take the actual head order \(1,\ldots,10\), then \(E\). Its two first cumulative supports in \(R\) are 15 and 31, before any marker can require 9. For the restores with 9 after all six early names the exact sum is the six-prefix sum of §22.4; its first three terms are \(27+45+48=120\). Each later prefix ending before the first genuine 9 demand has only extended the 31 run or appended full early-six supports 63. Its six-head score is \(45+3j\), where \(j\ge1\) is the number of consecutive early-six 31 supports after the initial 15. Full early-six supports have their forced position and leave that value unchanged. On the 55-head any additional \(9\prec4\) words are nonnegative (\(G=3[6\prec5]\) there). Thus the particular group contributes at least 120; all the other groups are nonnegative. The original score is strictly positive on every complete exterior word, contradicting its strict negative mean after summing with the genuine original weights. This proof uses neither the old unique-zero lookup nor append monotonicity, and it does not call the no-9 adjacent-window payment.

**Original-word controls.** On L100 use complete exterior masks \((19,1335,3383,7479,16255)\) and on L128 use \((319,1343,3391,7487,16255)\). In the first case the historical six-comparison sum falls from \(24231\) to \(22776\) on appending the last marker; the new strict original group \(\rho_0\) nevertheless has \((N,G)=(451,225)\). In the second the old score changes \(14688\to15282\) and the same genuine \(\rho_0\) setup gives \((335,168)\). The proper seven-head support strings of these groups are \((15,31,63,63)\) and \((15,31,63)\), with full-support suffixes restoring uniquely. The former real negative increment of the six-comparison price is not required to become positive.

**Proof-dependency handoff by original key.**

| Frozen rows | Superseded route for these keys |
|---|---|
| L94 | Pre-10 finite prefix signs and the three late-cut signs (§18). |
| L95–99, L123–127 | The four-comparison integer route, including its previously active high/low-support and replacement prefix/strict-hole kernels for these rows (§19). |
| L100, L128 | The six-comparison whole-word certificate and its separate terminal-895 payment (§20). |
| L101–104, L129–132 | The seven-comparison integer certificate and terminal-895 increment work (§21). |
| L144 | The type-4 absolute-rank proof with its then-active representatives and moment signs (§§12, 14, 15 and related refinements). |

The old tabulations remain evidence for their historical proofs. This step removed proof uses only for these twenty-two frozen keys; shared dependencies must always be tracked separately by actual user. Do not subtract earlier low-support or other already retired checks again. L142 is a distinct handoff below; native D9 width counts, unrestricted B.6 and the external unrestricted certificate are unchanged.

## 25. L142: the last counted original key

**Exact row and original entrance.** [Frozen L142](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L142) is the distinct length-10 key with complete head \((0,0,1,1,3,7,15,31,55,127)\), type 4, original gate labels \(2,9\), no true complete code 5 anywhere, and no extra terminal event. It was the only remaining F after §24. Its four genuine exterior gates \(11,13,19,39\) follow from the **55-head argument of §3** ([four genuine exterior supports](#four-genuine-exterior-supports)), not from a transfer of L144's 63-head proof. In particular §3 uses \(h_9\le6.782666\ldots<7.20699\) for codes 2/3, the genuine 6/9 and early 7/8 slots for code 7, and the actual code-9 midpoint bound \(h_y\le9.047\). Those entrance arguments remain in use.

On the original law use \(G=9[4\prec3]+6[5\prec4]+3[6\prec5]-6\). Its three reverse pairs are genuinely incomparable with the original mean-rank labels; strict A.6 makes the mean of \(G\) negative. The score is an alternative for this true source entrance, not an assertion about the old absolute-rank price without that entrance.

**One positive original group for every true exterior word.** Fix a complete admissible exterior order \(E\). Partition its original restores by \(\rho\), the genuine named order of \(7,8,10\) together with \(E\), then accumulate the actual requirements in the ideal \(\{1,\ldots,6,9\}\). The same hole-by-hole bijection and true omission budgets as in §22.4 apply. Each \(\rho\)-group has nonnegative original \(G\) by the paper seven-point result. In particular \(\rho_0=(7,8,10,E)\) is always possible, since the true head may be completed in numerical order before \(E\).

The first three cumulative projected supports of \(\rho_0\) are \(15,31,63\): \(D(10)=[7]\), omitting 9. For the restores where 9 is after all first six labels, the exact six-head prefix sum starts with
\[
 27+45+48+48=168.
\]
Until the first actual marker waiting for 9, any further terms just repeat the full early-six support 63 and have the same positive six-head score. The true 55-head also allows \(9\prec4\). Then 4 is the last of the first six, 9 immediately precedes it, and all remaining names follow the already fixed \(\rho_0\) order since 7 waits for 4. This part has score \(3[6\prec5]\), and exactly three early core orders have \(6\prec5\): the orders of \(1,2,3\) respecting \(1<3\), followed by \(6,5,9,4\). They add 9. Thus this fixed true group has score at least 177 for every \(E\). Summing nonnegative other groups and then all exterior words with their actual original counts makes the whole \(G\) positive, contradicting A.6. No strictly positive append increment or unique-zero lookup is used.

**Controls and handoff.** The bare original head has \((N,G)=(880,540)\); its fixed \(\rho_0\) gives \((343,177)\). The two true tails \((11,1535)\), \((11,1791)\) give fixed-group \((451,225)\), \((559,273)\). These are original-count checks, not proof inputs. L142's historical 237 saturated chains and 1,388 leaf checks for the old score no longer bear this row's proof. The old evidence remains visible, the §3 four-gate proof still bears the entrance, and shared arguments or earlier retirements are not counted again.

The last counted F→P gives **144P+0F out of 148 frozen source addresses**. All 144 formally counted obligations now have paper proofs on the external D9 restriction. The other four distinct type-5 records retain their separate applications of the common true-code-5 proof in §1; the counting convention and denominator remain unchanged. Nothing here changes native D9 W4/W5, unrestricted B.6, or the external unrestricted proof.
