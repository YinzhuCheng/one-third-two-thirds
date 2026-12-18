# W5 ord623 / cid165 r6 and ord631 / cid166 r6: original three-inverse proof with a genuine D11 roof

**Independent mathematical sign for two distinct singleton native keys.** This manuscript freezes the paper proof and exact historical bindings. It does not change an official source grade, reference count, index, or analytical-rate numerator.

## 1. The two exact original objects

Use physical labels \(a,b,u,v,c,R,W,T=0,1,2,3,4,5,6,7\), forming a true lower ideal \(H_8\). Masks encode complete strict predecessors, with the least significant bit at raw label zero. A D11 roof really waits exactly for \(\{a,b,v\}\); a D13 roof really waits exactly for \(\{a,u,v\}\); and a D15 roof really waits exactly for \(\{a,b,u,v\}\). In particular **\(W\) has D11 in both keys**: it may occur before \(u\). A first exterior support *containing* 13 means that \(a,u,v\) are true predecessors of that exterior label, without forbidding other prerequisites; full support exactly 13 in particular does not require \(b\).

Both rows are native 085 \(\texttt{two_chain}\), phase 0 / mode 0, of the same frozen \(\texttt{length_two_certificates.json}\) member (SHA-256 \(\texttt{7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83}\)). Each normalized key has exactly its listed original alias:

| Original alias | One-based ordinal | Complete physical masks | Exact literal | Original colex | True \(T\)-roof |
| --- | ---: | --- | --- | --- | --- |
| cid165/r6, \(\texttt{records[164].rows[5]}\) | 623 | \((0,0,1,1,2,7,11,13)\) | \(\texttt{01235476}\) | \(\texttt{[[8,1],[13,1],[15,1]]}\) | D13 |
| cid166/r6, \(\texttt{records[165].rows[5]}\) | 631 | \((0,0,1,1,2,7,11,15)\) | \(\texttt{01235476}\) | \(\texttt{[[8,1],[12,1],[14,1]]}\) | D15 |

In both rows the literal places \(R,c,T,W\) in that order; it is not ord625, whose literal, alias and original bank differ. The colex terms in each of the two rows are exactly the physical inverses \((4,5),(6,7),(7,4)\), each at weight 1. With \(\prec\) denoting extension order, put
\[
Q=[c\prec R]+[W\prec T]+[T\prec c]-1,\qquad \mathcal R=3Q.
\]
This is the original fixed score, not a new comparison bank.

| Ordinal | Normalized tag SHA-256 | Full colex-keeping singleton group SHA-256 | Exact historical V311 binding/audit |
| --- | --- | --- | --- |
| 623 | \(\texttt{666c44e1703cbffb8c47b347d1c4241a7bbbe189b34b3594a45cc4f46ed06bd0}\) | \(\texttt{7bcd50c9ae98e6b63aa00357aa8dfde9a6caa0e35a3491daf0fcc854c06d6087}\) | BIND L203, small3 audit L292: \(873/16,\ 38,\ 0\) |
| 631 | \(\texttt{4d9fce50a4184ea3fab288ee7a3132a78e576644b605cf104cb855bdbc744f1e}\) | \(\texttt{b99a9cf59c9e8a9f1540eb5609bfa147f4dce4b360b7de5d9a516a4af8452b55}\) | BIND L205, small3 audit L294: \(105/16,\ 32,\ 0\) |

In the same encoding convention used by the [ord668 acceptance note](https://github.com/YinzhuCheng/one-third-two-thirds/blob/1640bed0934e263f580b6e9495dec74bb9e8d517/research/d9/D9_W5_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L1056), the two-key batch has normalized-keys digest \(\texttt{5959ac7c50493bb05e018d2c80c0da012821501e1aa466978b5107fd168cdef8}\), and full source-group digest \(\texttt{a70ff143993a837c8f3d127e3dfa83d10a8437c97f6fd415f3ceb6b3147be095}\). These are batch digests for **two** keys, not a claim that the two references are aliases of one key. The cited note supplies context for the historical Q8 cohort, not a final grade for either of the present rows. The mathematical proof below does not use the former flags.

## 2. Fixed genuine exterior and actual release conditions

Assume D9, the original two-chain premise \(P\setminus\uparrow a=\{b,c\}\) with \(a\in\uparrow a\), and the stated complete canonical prefix in \(K_c=P\setminus U_{\rm strict}(c)\). Fix a genuine complete exterior word \(E\), namely one complete ordered list of the actual points outside \(H_8\) that occurs in an extension. We show strict positivity of the sum on all original completions of this same \(E\). Such restrictions do not make different exteriors equally weighted.

When \(E\ne\varnothing\), let \(e_1\) be its first point, and call marks *early* or *late* according as they precede or follow \(e_1\). Late holes are numbered in the exterior order starting at the hole immediately after \(e_1\), and include the terminal hole. Let \(h_j\) be the number of exterior points before the first actual exterior successor of \(j\), or \(|E|\) if it has none. Then the exterior-cutoff allowance for a late \(j\) is exactly the initial interval of holes \(1,\ldots,h_j\), with marked releases and true same-hole orders still enforced. Set
\[
x=h_c,\qquad y=h_W,\qquad z=h_T,\qquad H=h_v.
\]
D9 gives \(x\le3\) and \(y\le5\): \(c\) already has six marked incomparable partners, and D11 \(W\) has four (\(u,c,R,T\)). Both roofs really wait for \(v\), so \(H\le\min(y,z)\). No equality of the two roof cutoffs is used. Empty \(E\) has all marks early and zero late holes.

If \(e_1\) waits for none of \(c,R,W,T\), it belongs to \(K_c\) and its full predecessor mask is supported on \(a,b,u,v\), including \(a\). If it were missing \(u\) or \(v\), its mask would be at most 11. The canonical prefix through raw label 6 would leave it available, and its mask would strictly preempt raw label 7, whose mask is 13 or 15. This contradicts full canonical naming. Thus \(e_1\) in this branch really waits for \(a,u,v\). For the D15 last mark, it must also wait for \(b\), as otherwise its available mask 13 would preempt 15. For the D13 last mark there need not be a \(b\)-requirement. If \(e_1\) waits for at least one of the four named marks instead, retain that actual relation.

## 3. \(R\) early: signed sums from the fixed eight-point head

Here \(a,b,u\) are early. The table gives the genuine early-word count and the three already-decided hit counts, in order \(c\prec R,\ W\prec T,\ T\prec c\). The last four rows are common to the two keys.

| Actual late set | \(W11/T15\) | \(W11/T13\) |
| --- | ---: | ---: |
| none | \((336,207,186,114)\) | \((348,213,186,126)\) |
| \(c\) | \((60,0,33,60)\) | \((64,0,33,64)\) |
| \(W\) | \((87,54,0,27)\) | \((91,56,0,31)\) |
| \(T\) | \((102,66,102,0)\) | \((102,66,102,0)\) |
| \(cW\) | \((19,0,0,19)\) | \((21,0,0,21)\) |
| \(cT\) | \((22,0,22,0)\) | \((22,0,22,0)\) |
| \(WT\) | \((40,26,0,0)\) | \((40,26,0,0)\) |
| \(vWT\) | \((9,6,0,0)\) | \((9,6,0,0)\) |
| \(cWT\) | \((11,0,0,0)\) | \((11,0,0,0)\) |
| \(cvWT\) | \((3,0,0,0)\) | \((3,0,0,0)\) |

These are fixed prefix coefficients, not exterior-cutoff signs. To obtain them by paper insertion, take the three orders \(\texttt{abuR},\texttt{aubR},\texttt{bauR}\). When \(v\) is early, insert it after \(a\) in respectively four, four and three holes. When \(c\) is early, insert it after \(b\) in the resulting word; record if its hole precedes \(R\). In a resulting bottom word of length \(\ell\), let \(L_W\) be the later position of \(b,v\), and \(L_T\) the latest position of the respective D13 or D15 predecessor set. If both roofs are early their legal hole counts multiply with an extra contribution for each common hole (two distinct orders). The strict \(W\prec T\) count is \(\sum_{j=L_T}^{\ell}(j-L_W+1)_+\). To count \(T\prec c\) retain only \(T\)-holes before \(c\), preserving both \(W,T\) orders in common holes as applicable. When \(v\) is late, both roofs are necessarily late, and the calculation uses the three four-letter base orders directly. In particular no rule erroneously forces \(u\prec W\).

Fix an actual late \(T\) hole \(k=1,\ldots,z\). Write
\[
\alpha=\min(y,k),\quad \beta=(y+1-k)_+,\quad
p=\min(x,k),\quad q=(x+1-k)_+,\quad m=\min(H,k).
\]
The first two numbers count the two orders of \(W,T\) using the actual intervals; \(p,q\) play the same role for \(c,T\). In their common hole the two orders are each counted. In units of \(Q\), the exact early-\(R\) sum is
\[
L+33x-Jy+\sum_{k=1}^z D_k,
\qquad (L,J)=(171,6)\ \hbox{or }(177,4)
\]
for D15 or D13 \(T\), respectively, with
\[
\begin{aligned}
D_k={}&66+22q+(26+11q)\alpha-(14+11p)\beta\\
&+(6+3q)\left(m\alpha-\tbinom m2\right)
 -3\bigl((1+p)m+\min(x,m)\bigr)\beta .
\end{aligned}
\]
Indeed the late sets \(T,cT,WT,cWT\) contribute \(66,22q,26\alpha-14\beta,11(\alpha q-p\beta)\). If \(v\) is late, the allowable \(v\)-hole \(\ell\le m\) gives \(\alpha-\ell+1\) placements with \(v\prec W\prec T\); summing yields the triangular term. If \(T\prec W\), there are \(\beta\) choices of \(W\) for each \(v\)-hole. In the \(cvWT\) row the summand is \([W\prec T\prec c]-[c\prec T\prec W]\), with the last negative order also requiring that \(c,v\) be before \(T\). Hence \(\min(x,m)\) counts the second order of those two incomparable marks in a true common hole. This is the complete same-hole correction.

When \(\beta=0\) the contribution is nonnegative. Otherwise \(\alpha=k\) and \(\beta\le6-k\). Increase the negative factors by these bounds and by \(\min(x,m)\le m\). The result is a concave function of \(m\in[0,k]\), with endpoint values
\[
\begin{aligned}
U_k&=66+22q+(26+11q)k-(14+11p)(6-k),\\
V_k&=U_k+(6+3q)k(k+1)/2-3(2+p)k(6-k).
\end{aligned}
\]
For \(k=4,5\), \(q=0\), and the pairs are respectively \(142-22p,154-46p\) and \(182-11p,242-26p\); both entries are positive. For \(k=1,2,3\), each expression is affine on the two applicable \(x\)-ranges \(x\le k-1\) and \(x\ge k\). Direct comparison gives \(D_1\ge-36,\ D_2\ge-51,\ D_3\ge-36\). For example at \(k=2,\ x\ge2\), the smaller endpoint is \(-104+53(x-1)\ge-51\); at \(x=0,1\) the minima are 32 and \(-36\). The minima for \(k=3,\ x=0,1,2,3\) are \(84,24,-36,-23\). These are evaluations of the uniform bound, not cases of exterior structures. Thus the complete early-\(R\) score is at least
\[
171-30-36-51-36=18>0.
\]
Absence of any hole contributing one of these negative lower bounds is harmless, including when \(E\) is empty.

## 4. \(R\) late: two disjoint payments, including possible late \(b\)

The only negative order of the scoring labels is \(R\prec c\prec T\prec W\), with score \(-1\) in units of \(Q\); if \(R\) is late then all four are late in such a word. Thus a negative word implies the first-support branch with \(a,u,v\) early. Fix the genuine \(R,T\) holes \(i,k\) and write \(d=\min(x,k)\). For negative words one needs \(i\le d,\ k\le y\) and the actual \(R,T\) cutoffs. When \(b\) is early, eight early orders of \(a,b,u,v\) are possible. When \(b\) is late, there are two early orders of \(a,u,v\); \(b\) has at most \(i\) choices before \(R\), retaining the permitted same-hole order. Given these, \(c\) has at most \(d-i+1\) choices between \(R,T\), and \(W\) at most \(y-k+1\) after \(T\). The negative order is fixed in a common hole. Thus the deficit is bounded by
\[
(8+2i)(d-i+1)(y-k+1)\le 10\min(3,k)(6-k),
\]
because \((8+2i)(d-i+1)\) is nonincreasing for \(1\le i\le d\le3\). In the D15-\(T\) key the first-support argument could exclude late \(b\) in a negative word, but the same bound works for both keys.

Use two disjoint real groups with the exact same \(i,k\):

1. **Only \(R,T\) late.** The early ideal \(a,b,u,v,c,W\) has 40 orders. This can be obtained from the 20 orders of \(a,b,u,v,c\) by inserting D11 \(W\) after \(b,v\), not after \(u\) unless \(u\) actually precedes the chosen hole. The direct three-word calculation below explicitly retains the possible \(W\prec u\) orders. Every genuine restored word with \(R,T\) in their given holes has \(c\prec R,W\prec T\) and contributes at least one, hence at least 40.
2. **Only \(R,T,W\) late.** The early ideal is \(a,b,u,v,c\), with exactly \(2\binom{5}{2}=20\) orders, interleaving \(a<(u,v)\) with \(b<c\). Insert \(W\prec T\) in any of the first \(k\) holes, and count both orders with \(R\) in hole \(i\). If \(i=k\), at least two of the genuine three-label common-hole orders still have \(W\prec T\). This contributes at least \(20(k+1)\) units. The extra hole is legal because \(i\le k\le y\).

The sets have distinct actual late labels, and each completion has a unique pair of \(R,T\) holes, so donors are not repeated. Their margin is at least
\[
40+20(k+1)-10\min(3,k)(6-k)>0
\]
(the first three lower margins are 30, 20 and 30; later ones increase). Groups without negative words are nonnegative. The early-\(R\) band is always nonempty since the true core is a lower ideal; adding both bands gives strict positivity of the original score on each complete exterior.

For completeness, the 40 constant can be verified by exact fixed-head insertion: for each of the 20 interleavings of \(a<(u,v)\) with \(b<c\), count \(6-\max(\operatorname{pos}b,\operatorname{pos}v)\) legal holes. Equivalently, removing \(u,c\) leaves precisely \(abvW,avbW,bavW\); the double-insertion counts with \(u\) after \(a\) and \(c\) after \(b\) are \(15,10,15\), respectively. This count is made entirely on the fixed six-label ideal.

## 5. True D9 calibrations and the non-transfer to two D15 roofs

For each original key append the true exterior chain with complete masks \((15,351,1023)\), cumulative core supports \((15,95,255)\). Hence \(C_W=2,\ C_T=3\) in both real models, where \(C_j=h_j+1\). Both have width five by the antichain \(\{c,R,W,T,e_1\}\) and four core chains plus the exterior chain; both have maximum incomparability degree 7. Each has 750 extensions with \(b\prec a\). Original hit counts and scores are:

| Ordinal | Original completions | \(c\prec R\) | \(W\prec T\) | \(T\prec c\) | \(\sum\mathcal R\) |
| --- | ---: | ---: | ---: | ---: | ---: |
| 623 | 2370 | 1611 | 1491 | 717 | 4347 |
| 631 | 2310 | 1575 | 1491 | 657 | 4239 |

The genuine late-\(b\) obstruction occurs already in D9. In 623 change only the first exterior support from 15 to 13, using complete exterior masks \((13,351,1023)\). Now \(b\) is actually late in some words. In the true \((i,k)=(1,1)\) group the eight negative words counted with early \(b\) are joined by two late-\(b\) negative words, giving 10, not the former bound 8. For example \((0,2,3,8,1,5,4,7,6,9,10)\) is a complete original negative word. That loss is paid by §4; it refutes only the former local estimate.

**Two D15 roofs have a genuine sixth-hole obstruction even under D9.** This is not a model of 623 or 631, because neither has D15 \(W\). Take the full predecessor masks
\[
(0,0,1,1,2,7,15,15,39,39,959,1983,4031,8127).
\]
The first two exterior letters are incomparable; both precede the remaining exterior chain. The eight cutoffs in either true complete exterior are \((1,1,1,3,3,1,7,3)\), so \(y=h_W=6\). The point \(W\) has three marked incomparables and all six exterior ones, hence still degree 9; the full degree vector is \((2,3,3,6,8,4,9,5,5,5,1,1,1,1)\). The width is exactly five: \(\{c,W,T,e_1,e_2\}\) is an antichain, and a five-chain cover is \((a,u,R,e_1,e_3,e_4,e_5,e_6),(b,c),(v,W),(T),(e_2)\). The canonical marked prefix admits both exterior masks 39 after the two displayed 15s.

There are 6032 full extensions with hit counts \((2192,1680,2110)\) and \(\sum\mathcal R=-150\); each of the two genuine fixed exteriors has 3016 words and score \(-75\). The 1976 words with \(b\prec a\) are strictly fewer than \(6032/3\). Thus even a true D9 poset with the minority premise can defeat this *fixed* three-term bank once \(W\) changes to D15 and gains its sixth legal late hole. This does not disprove the two signed D11 cases, the 1/3–2/3 conjecture, or the old cid179/r1–r4 one-term source results: those use a different fixed comparison \(c\prec7\), which has 3922 hits here.

Independent review checked both native source-score orientations, the distinct true cutoffs, the fixed early moments and shared-hole count, the 40 and \(20(k+1)\) disjoint late payments, and both physical failure checks. Apart from the fixed head coefficients, positivity is proved uniformly, not by cutoff enumeration or old small3 sign flags. Official source acceptance and any D9 grade/count changes are separate.

## 6. A separate double-D15 roof mechanism with at most five late \(W\) holes

Replace the genuine D11 roof by D15: the true eight-label lower ideal on \((a,b,u,v,c,R,W,T)\) now has full predecessor masks \((0,0,1,1,2,7,15,15)\). Fix a complete genuine exterior word as in §2. If it is nonempty, its first point must truly wait for at least one of \(c,R,W,T\). Assume the actual cutoffs \(x=h_c\le3\) and \(y=h_W\le5\); do not assume a numerical bound on \(z=h_T\), or on the number of exterior names, or a \(b\)-minority. Then the sum of the fixed score
\[
 \mathcal R=3\bigl([c\prec R]+[W\prec T]+[T\prec c]-1\bigr)
\]
is at least **81** in this exterior word. In particular width at most four forces the first-support condition, since \(c,R,W,T\) form a true four-antichain and the first exterior point cannot be below any member of the ideal. D9 forces \(x\le3\): \(c\) already misses six true head points, and the exterior points before its first true successor are all incomparable to \(c\). D15 \(W\) misses three head points, so D9 alone gives \(h_W\le6\), **not** five. The five-hole bound is a separate hypothesis. The result only uses the first-support condition and the two real cutoff bounds beyond the eight-point ideal, so width four and D9 need not themselves be imposed where those conditions are already known.

**Signed proof on the real holes.** Work in units of \(\mathcal R/3\). The only negative order of the four scoring points is \(R\prec c\prec T\prec W\). It cannot occur with \(R\) late, since that would place all four after the first exterior point. In the early \(R\) case, \(a,b,u\) are early. As in §3, start from the three named orders of \(a,b,u,R\); insert early \(v\) after \(a\) and early \(c\) after \(b\). Both early roofs wait for **all four** of \(a,b,u,v\); at a common hole keep both actual orders. These fixed head moments give:

| True late set | Early words | Signed contribution after the indicated late-hole restores |
|---|---:|---|
| none | 300 | \(135\) |
| \(c\) | 54 | \(27x\) |
| \(W\) | 87 | \(-6y\) |
| \(cW\) | 19 | \(0\) |
| \(T\) | 87 | \(54\) per true \(T\)-hole |
| \(cT\) | 19 | \(19s\) per true \(T\)-hole |
| \(WT\), \(cWT\) | 40, 11 | \(26\alpha-14\beta,\ 11(s\alpha-p\beta)\) |
| \(vWT\), \(cvWT\) | 9, 3 | the last two terms of \(D_k\) below |

In \(cW\), the true early \(T\) is before \(c\), so the contribution vanishes. For a true \(T\)-hole \(k\ge1\), put \(\alpha=\min(y,k)\), \(\beta=(y+1-k)_+\), \(p=\min(x,k)\), \(s=(x+1-k)_+\), \(m=\min(h_v,k)\). The terms with \(T\) late add to
\[
 D_k=54+19s+(26+11s)\alpha-(14+11p)\beta
      +(6+3s)\bigl(m\alpha-\tbinom m2\bigr)
      -3\bigl((1+p)m+\min(x,m)\bigr)\beta .
\]
Here \(h_v\le\min(y,z)\) because both roofs truly wait for \(v\). The triangle counts placements of \(W\prec T\) after its actual late predecessor \(v\). The last \(\min(x,m)\) is the second relative order of \(c,v\) on a shared true hole before \(T\), not a bonus for every \(v\)-slot. Thus the full early \(R\) score is \(135+27x-6y+\sum_{k=1}^z D_k\). These are fixed coefficients of genuine eight-label prefix orders and original hole formulas, not a scan of exterior words.

When \(\beta=0\), \(D_k\) is nonnegative. Otherwise \(\alpha=k,\ \beta\le6-k\), and replacing \(\min(x,m)\) by \(m\) in the negative part gives a concave lower bound in \(m\in[0,k]\). Write \(U_k=54+19s+(26+11s)k-(14+11p)(6-k)\); its two endpoint values are \(U_k\) and \(U_k+(6+3s)k(k+1)/2-3(2+p)k(6-k)\). At \(k=4,5\) both are positive for \(0\le x\le3\); for \(k\ge6\) the term \(\beta\) vanishes. The negative parts of the smaller endpoint at the first three holes are respectively \((-14,0,0),(-51,-48,0),(-18,-66,-48),(0,-16,-38)\) for \(x=0,1,2,3\). Add them to \(135+27x-30\) to obtain \(91,33,27,132\). If one of those holes is absent its possible debt vanishes. The minimum 27 in units of \(\mathcal R/3\) gives the claimed 81. These fixed small coefficient and endpoint calculations require no exterior-wide sign table for this mechanism.

**True boundary at the sixth hole.** On this same head take the absolute exterior tail \((39,295,959,1983,4031,8127)\), making the first two exterior points a true chain (in contrast with §5). It has true width four and maximum incomparable degree nine, and \(W\) has six exterior omissions. The actual count vector \((N,N(c\prec R),N(W\prec T),N(T\prec c),N(b\prec a))=(3016,1096,840,1055,988)\) gives \(\mathcal R=-75\). Add just the true edge \(W<e_6\) by replacing the final mask \(8127\) with \(8191\). This preserves true width four and D9, makes \(h_W=5\), and gives \((2682,972,840,945,876)\), hence \(\mathcal R=225\). Both exterior chains obey the same true first-support condition. The obstruction is to the three-comparison price after removing the five-hole restriction, not to balanced-pair existence.

**Source stop line.** This is not an enlargement of either original D11-head obligation above. The three comparison directions are simultaneously permitted for the frozen double-D15 ord706/cid179 r10 and ord707/cid179 r11 (mode 1), with \((W,T)=(7,6)\) and \((6,7)\) respectively. They are two aliases of one normalized key whose **original** bank has only \(c\prec R\); the three terms here are a different valid comparison price on the five-hole domain. The frozen mode-0 ord697–704 do not simultaneously permit these three inverse directions. No whole native key or grade is accepted by this mathematical extension.

## 7. Two fixed-comparison selections for the genuine double-D15 head

Keep the true eight-point ideal \((0,0,1,1,2,7,15,15)\) of §6, now in a true D9 poset, and require that **every exterior point is genuinely above \(a\)**. A genuine minimal exterior point must wait for at least one of \(c,R,W,T\) in the original four-gate domain. The enlarged domain also permits a genuine minimal exterior point with full head predecessor mask 15, waiting for \(a,b,u,v\) and none of the four gates. The gate hypothesis is on all true exterior minima, so it applies to the first name in **every** genuine exterior word. Unlike §6, up to six actual \(W\)-holes are allowed.

For the full original law put \(Z=N\), let \(\delta(ij)=3N(i\prec j)-Z\), and set \(B=\delta(ba)\), \(C=\delta(cR)\), \(U=\delta(vu)\), \(V=\delta(Rv)\). Write \(Q=3(N(c\prec R)+N(W\prec T)+N(T\prec c)-Z)\) for the full sum of the same three-comparison price. Then:

- In the **original four-gate domain**, \(Q\le0\) suffices to select one balanced comparison from the fixed menu \((c,R),(v,u),(R,v)\), without any \(b\)-minority premise.
- In the domain **including bare 15**, the same menu works for arbitrary \(Q\) when \(B\le0\). The non-strict boundary is allowed: the fourth inequality below is strict, so no strict \(b\)-minority is needed.

**One four-coordinate certificate.** Each complete genuine exterior word satisfies
\[
 Z-C+2Q>0,\qquad Z-U>0,\qquad Z-V>0,\qquad 4B+Z-C+2U>0
\]
when the letters now denote the counts and central sums of that actual word. In the proof \(a\) stays at hole zero. Use the seven genuine cutoff bounds in order \(b,u,v,c,R,W,T\), with \(h_b\le h_c\le3\), \(\max(h_b,h_u)\le h_R\le5\), \(h_v\le5\), and \(\max(h_b,h_u,h_v)\le\min(h_W,h_T)\), \(h_W,h_T\le6\). The inequalities between hats are from genuine head relations. The numeric caps subtract the actual head incomparabilities from nine. Within the original four gates, assign a word to the first of \(c,R,W,T\) in that list whose actual cutoff is zero; put the empty word in the \(c\) gate. The bare-15 gate has \(h_b=h_u=h_v=0\) and all four other hats positive.

For each of the 300 genuine bare head words assign a nondecreasing sequence of actual exterior holes to its labels, within the global caps. A same-hole ordering is exactly the named ordering in that head word. For the actual seven-hole vector \(j\), collect into \(M(j)\) the four sums of the individual scores
\[
 3[cR]+6[WT]+6[Tc]-4,\qquad 2-3[vu],\qquad 2-3[Rv],
 \qquad 12[ba]-3[cR]+6[vu]-4 .
\]
For a cutoff box \([\ell,h]\), group all \(j\le h\) by \(\tau=j\vee\ell\), calling the sum in each group \(A_\tau\). The box lower bound is
\[
 A_\ell+\sum_{\tau\ne\ell}\min(0,A_\tau)
\]
coordinatewise, since each such group is admitted either whole or not at all. This keeps the negative balance of each shared actual group, rather than minimizing four unrelated word counts.

| Gate | Initial lower/upper hats | Nonempty certificate boxes | Cutoff vectors | Four common lower bounds |
|---|---|---:|---:|---|
| \(c\) | 0000000 / 0550566 | 24 | 2233 | \((54,124,492,40)\) |
| \(R\) | 0001000 / 0053066 | 4 | 417 | \((102,240,75,282)\) |
| \(W\) | 0001100 / 0003506 | 2 | 105 | \((1636,292,790,124)\) |
| \(T\) | 0001110 / 0003560 | 1 | 90 | \((1896,438,1185,14)\) |
| bare 15 | 0001111 / 0003566 | 4 | 540 | \((948,876,2370,828)\) |

Reproduce the certificate by cutting any box with a nonpositive coordinate at adjacent integer hats. Close each subbox under the true hat inclusions by pushing the lower hat forward and the upper hat backward. Discard a cut if either child is empty. Choose the cut maximizing, lexicographically, the number of strictly positive child boxes, the smaller child minimum and the larger child minimum (a box minimum is its least coordinate); break ties by the first coordinate and earliest cutpoint. The 35 nominal boxes are all nonempty, and each of the 3385 genuine constrained cutoff vectors belongs to exactly one. The deepest branch uses 13 cuts. There are **19,267 nonzero hole moments**, from **164,582** bare-head/actual-hole assignments, and 2497 signed negative-coordinate reads in the final boxes. Those are counts of integer operations or objects in the certificate, not extra cutoff-domain sizes. This gives the historical four-price integer certificate. The paper proofs in §§8–13 now supply all four coordinates on all five gates. All 35 boxes remain valid as a historical check but are no longer proof inputs.

**Use the full original law only once.** Sum the four strict inequalities over the original exterior fibers. If \(0\le C\le Z\), \(c,R\) balances. Under \(Q\le0\), the first inequality already prevents \(C>Z\). When \(C>Z\) under \(B\le0\), the fourth inequality gives \(2U>C-Z-4B>0\), and the upper bound \(U<Z\) balances \(v,u\). If \(C<0\), use the [six-head selector](https://github.com/YinzhuCheng/one-third-two-thirds/blob/7ddc1d948c80cd984f3dfd3ffbcaac2c06058d07/research/d9/D9_W4_W13_DUPLICATE_ROOTS_FIXED_SYMMETRIC_COMPARISONS_PAPER.md#L232-L244) on the actual lower ideal \((a,b,u,v,c,R)\). Each roof truly waits for \(v\); any minimal exterior point in the eight-head proof waits for \(c,R\) or \(v\), directly or through a roof, and all later points inherit the condition from an exterior-minimal ancestor. The selector therefore applies on the **same full poset with all its original weights**, including both roofs. Its witness branch would make \(C>0\), so \(C<0\) gives \(2U+V\ge0\); pick whichever of \(U,V\) is nonnegative and use its upper bound. There is no per-word choice of the final pair.

**Real negative cone and stop lines.** On the same eight-head, the following absolute exterior tails are complete predecessor masks. The first three are genuine width four and D9. The two negative-price examples have six genuine \(W\)-omissions and \(B<0\).

| Exterior tail | \(Z,N(ba)\) | \(N(cR),N(WT),N(Tc)\) | \(N(vu),N(Rv)\) | \(Q\) |
|---|---|---|---|---:|
| \(39,303,831,1983,4031,8127\) | \(3597,1182\) | \(1338,1209,1034\) | \(1230,1137\) | −48 |
| \(39,295,807,1983,4031,8127\) | \(4740,1540\) | \(1440,1560,1695\) | \(1470,1800\) | −135 |
| \(23,311,823,1855,3967\) | \(4038,1576\) | \(3144,2289,277\) | \(1332,1164\) | 5016 |
| \(9,267,779,1819,3871,7999\) | \(46188,12908\) | \(34092,23094,10032\) | \(30852,1368\) | 63090 |

In the first two rows the centered vectors on \(cR,WT,Tc\) are \((417,30,-495)\) and \((-420,-60,345)\); their sum is coordinatewise negative. No one nonzero nonnegative weighting of those three directions can be nonnegative on both original posets. The fixed menu works differently: the first admits \(cR\) and \(vu\), the second \(Rv\). The third tail is an original strong \(c\)-gate with \(B=690>0,Q=5016>0\), and all three menu comparisons fail; one cannot just remove both sign premises. The fourth tail begins at **true bare 9**, outside the enlarged bare-15 gate, and is true width five and D9. It has \(B<0\) but all three menu comparisons genuinely fail. This is not a balanced-pair counterexample.

The directions \(cR,vu,Rv\) are genuine inverse directions on the distinct frozen references ord706 and ord707, but this mechanism does not accept a full native entrance, regrade their mode-1 key, or count a new original obligation.

## 8. A paper replacement of the first coordinate in the true first-\(c\) gate

Use \(S=Z-C+2Q\), the first price of §7, whose word score is \(3[cR]+6[WT]+6[Tc]-4\). This is **not** \(Q\), and this section does not replace the other three prices. Keep the genuine head ideal and D9 assumptions of §7 and a true exterior word with first point waiting for \(c\). In the double-D15 head every such word has \(S\ge356\). The same bound holds for the empty exterior word by its all-early score 870. The bound uses the two roots' actual late holes, not equal cutoffs for the two roofs.

**Early \(R\) reserve.** Since the first exterior point waits for \(c\), \(a,b,c\) are early, and early \(R\) makes \(u\) early as well. The eight-head moments of §6 give 870 when all are early and \(-24\) for each eligible hole when only \(W\) is late. The latter has \(87\) early words, \(54\) hits of \(cR\), \(27\) of \(Tc\), and no \(WT\) hit. For a late \(T\) in hole \(k\), put \(y=h_W,\ \alpha=\min(y,k),\ \beta=(y+1-k)_+\), and \(m=\min(h_v,k)\). Since \(v<W\), \(m\le\alpha\). The extra score from that hole is
\[
 336+158\alpha-82\beta+
     36\bigl(m\alpha-\tbinom m2\bigr)-18m\beta .
\]
Indeed the only-\(T\)-late group contributes 336; the \(WT\) group uses its \(40\) early words and \(26\) hits of \(cR\) to give \(158,-82\) for its two orders. In the \(vWT\) group the corresponding coefficients are \(36,-18\) from \(9\) early words and \(6\) hits. These multiply the actual triangular \(v<W<T\) count and the actual \(v\)-holes for \(T<W\). This accounts for the two alternatives when roofs share a physical hole.

If \(\beta=0\) the expression is nonnegative. Otherwise \(\alpha=k\), \(\beta\le7-k\) since \(y\le6\); substituting this bound gives a concave function of \(m\in[0,k]\). Its two endpoint values are \(240k-238\) and \(240k-238+36k(k-3)\). Only \(k=1\) can be negative, with deficit at most 70. Consequently the early-\(R\) reserve is at least \(870-24\cdot6-70=656\).

**Late \(R\) debt.** Fix an original word with just \(W,T\) deleted; \(cR\) is already a hit. Their first release is the same true slot after \(a,b,u,v\), and their legal intervals after that slot have respective hole counts \(p,q\). The exact restore count is \(Z_0=pq+\min(p,q)\) and the exact \(WT\) count is \(\sum_{i=1}^q\min(i,p)\). These include both same-hole orders. If \(c\) is after the release, the first \(T\)-hole adds at least \(p\) original \(Tc\) hits, and \(p\le9\) since after release only \(c,R\) can split the at most seven exterior holes. For \(q\le p\), \(6(N(WT)+N(Tc))\ge3q(q+1)+6p>10q\ge Z_0\); for \(q\ge p\), the \(WT\) count alone is at least \(Z_0/2\). If \(c\) is before the release, only \(R\) can split a later exterior hole, giving \(p\le8\). For \(2\le q\le p\) the \(WT\) term gives \(3q(q+1)\ge q(p+1)=Z_0\), and the \(q\ge p\) half-count still applies. Thus a negative group necessarily has \(c\) before release, \(q=1,\ p\ge6\), with signed score \(5-p\ge-3\).

In each such group the last of \(a,b,u,v\) is \(u\) or \(v\), at hole \(j=h_T\) with nothing later in that hole to split \(T\)'s one slot. At \(j=0\), the five early labels \(a,b,u,v,c\) can be in at most 20 orders and \(R\) has at most five late holes, so at most 100 original deleted-roof words. At \(1\le j\le6\), if \(u\) is last, \(R\) must be in a strictly later exterior hole: the count is at most \((6+3j)(5-j)_+\), with six early orders if \(v\) is early and three orders for each late \(v\)-hole. If \(v\) is last and \(u\) is early, at most 30 words; if \(u\) is late in hole \(i\le\min(j,5)\), there are three orders of \(a,b,c\) and at most \(6-i\) choices of \(R\)-hole. The same-hole true requirements \(u<R\) and last \(v\) leave no hidden multiplier. The combined bound
\[
 (6+3j)(5-j)_++30+3\sum_{i=1}^{\min(j,5)}(6-i)\le96
\]
thus also stays below 100. This counts each genuinely deleted-roof word once and charges total debt at most 300, separate from the early-\(R\) reserve. Hence \(S\ge656-300=356\).

An actual negative group occurs even inside this gate. For the complete true tail \((159,415,927,1951,3999,8127)\) on double D15, fix the early order \(a,b,u,c,v\) and place \(R\) between \(e_1,e_2\). The eight legal \(W\) slots and one \(T\) slot yield nine restores including the extra same-hole order. All nine hit \(cR\), one hits \(WT\), and none hits \(Tc\); their score is \(-3\). The complete poset is true width four and D9, with \((Z,N(cR),N(WT),N(Tc),S)=(2162,1844,330,667,2866)\). The proof pays the negative subgroup by the full true-word reserve, not by claiming each subgroup nonnegative.

**Exact dependency change.** This paper argument now supplies the **first coordinate only** of the original \(c\)-gate's 24 boxes in §7. At this step only the first coordinate changed; The later §§9–11 separately replace the remaining three \(c\)-gate coordinates; the other gates stay live. This does not upgrade the original all-three-comparison \(Q\), nor does it accept any original key.

### Nine roof types in the same genuine first-\(c\) gate

Retain the same true six-head and vary the pair of true head masks \(D(W),D(T)\) in \(\{11,13,15\}^2\), with masks interpreted on \((a,b,u,v,c,R,W,T)\). The assertion is strict positivity of \(S\) per original exterior word, still in the first-\(c\) gate (with the empty word as its boundary). The six heads with \(D(T)=13\) or 15 follow the above paper argument without finite boxes: for \(T13\) add \(b<T\), removing only words with \(T<b<c\), which hit \(Tc\). Next, when needed, add \(u<W\) to \(W11\) or \(b<W\) to \(W13\), removing only words with \(W<u<T\) or \(W<b<T\), which hit \(WT\). Each removed word contributes at least \(6-4=2\). Take the true transitive closure at every step; fixing the same original exterior order gives an actual subset, with D9 preserved. This is not an equality of roof cutoffs. For \(T11,W13\), adding \(b<W\) similarly removes only the positive \(W<b<T\) words, so that head reduces to \(T11,W15\).

**Historical structured-finite extension for \(T11\).** [§14](#14-paper-closure-of-the-t11-cross-head-first-c-gate) now replaces the ten sign boxes below. The two remaining representative heads have \((D(W),D(T))=(11,11),(15,11)\). Use the \(\tau=j\vee\ell\) common-box bound of §7 with the one coordinate \(S\). The actual hat coordinates are \((h_u,h_v,h_R,h_W,h_T)\). All are at most five except \(h_W\le6\) for \(W15\); impose \(h_u\le h_R,\ h_v\le\min(h_W,h_T)\), and for \(W15\) also \(h_u\le h_W\). Here \(h_a=h_b=h_c=0\). Enumerate 408 and 336 genuine head words respectively, assign nondecreasing actual holes in each, and sum \(3[cR]+6[WT]+6[Tc]-4\) at the actual hole vector. This gives \(28,728\) and \(27,076\) head-word/hole assignments, not additional cutoff vectors.

| Roof head | Initial lower/upper hats | Distinct cutoff vectors | Common box lower bound |
|---|---|---:|---:|
| 11/11 | 00000 / 52525 | 672 | 774 |
| 11/11 | 00030 / 53535 | 378 | 1338 |
| 11/11 | 00040 / 54545 | 420 | 1290 |
| 11/11 | 00050 / 55555 | 441 | 1158 |
| 15/11 | 00000 / 50560 | 112 | 951 |
| 15/11 | 00001 / 33535 | 656 | 121 |
| 15/11 | 00041 / 44545 | 380 | 694 |
| 15/11 | 00051 / 55555 | 420 | 42 |
| 15/11 | 00061 / 15165 | 60 | 779 |
| 15/11 | 00261 / 55565 | 360 | 1179 |

These ten boxes are all nonempty and uniquely cover **1911** and **1988** genuine constrained cutoffs on the two heads. This is a new one-price expanded domain, not the original 24-box ledger. As a real check, the same absolute tail above gives \((Z,N(cR),N(WT),N(Tc),S)=(2783,2438,330,1000,4162)\) on \(15/11\) and \((2288,1952,330,793,3442)\) on \(15/13\), both genuinely width four and D9. At this stage the three \(T11\) cases still had a structured-finite dependency; §14 discharges it. No native directory grade changes.

## 9. The first-\(c\) second price is positive in each actual \(T\)-hole

Retain the genuine double-D15 eight-point ideal, true D9, and a fixed exterior word whose first point genuinely waits for \(c\), as in §8. Let \(S_u=Z-U=2Z-3N(v\prec u)\), the **second** price of §7. For any actual \(T\)-hole \(k\), the full original group of restores with \(T\) in that hole satisfies \(S_u>0\). This joins all genuine positions of \(W,R,u,v\) **within that same \(T\)-hole**, not across adjacent \(T\)-holes. Hole zero includes the empty-exterior case.

**True calibration.** On the double-D15 head with absolute exterior tail \((27,283,795,1819,3867,7999)\), the complete \((Z,N(v\prec u),S_u)=(14484,8652,3012)\). Holding \(T\) in its fifth exterior hole, the seven \(W\)-holes \(0,\ldots,6\) give
\[
 (255,120,150),\ (222,126,66),\ (258,162,30),\ (288,192,0),\
 (312,216,-24),\ (660,468,-84),\ (280,194,-22).
\]
Together they give \((2275,1478,116)\). When \(W,T\) share hole 5, its two actual named orders each give \((330,234,-42)\). Thus positive sign for the entire \(T\)-hole does not imply positive sign on either fixed shared-hole order.

**First pay the late-\(v\) groups.** Write \(j,k,l\) for the actual \(R,T,W\)-holes, with caps \(r=h_R\le5,\ w=h_W\le6\), \(h_u\le r\), and \(h_T\le6\). The true first \(c\) gate makes \(a,b,c\) early. With \(v\) fixed in a positive hole \(g\), retain the \(R,W,T\) holes and their true named order. If \(R\prec v\) then \(u\prec v\) in every restore and all contribute \(+2\). Otherwise \(R,W,T\) are all after \(v\) (both roofs truly wait for it). If \(u\) can occur after \(v\), count the three actual early orders of \(a\) relative to \(b<c\). For \(d=0,1,2\) labels from \(b,c\) after \(a\), there are \(g+1+d\) positions of \(u\) before \(v\) and at most \(h_u-g+1\) after it; the first actual \(R,W,T\) or exterior successor truncates \(u\) and cannot split an extra legal slot. Combining all three orders yields at least \(3(3g+3-h_u)>0\). If there is no legal \(u\) after \(v\), all restores give \(+2\). These disjoint groups need no reserve from early \(v\).

**Signed combination for early \(v\).** For positive \(j,k,l\), let \(M(j,k,l)\) count the actual same-hole named orders of \(R,T,W\). Early \(u\) gives 20 early orders of \(a,b,c,u,v\), ten of which hit \(v\prec u\), so the score is \(10M\). Each legal late \(u\)-hole gives six early orders and hits \(v\prec u\); extending the estimate to all holes through \(\min(j,k,l)\) only increases the debt. The resulting lower bound is \(M(j,k,l)(10-6\min(j,k,l))\).

If at least one of \(R,T,W\) is in hole zero, \(u\) must be early. For the five possibilities “only \(R\), one roof, \(R\) and one roof, both roofs, all three” in hole zero, the respective fixed early scores are \(38,14,66,36,204\), to be multiplied only by remaining actual late same-hole orders. To obtain them, start with the 20 early words of \(a,b,c,u,v\); in each let \(x\) be the number of insertions of \(R\) and \(y\) of either roof. Since the roofs truly wait for every head predecessor of \(R\) and also for \(v\), the five exact multiplicities are \(x,y,(x+1)y,y(y+1),(x+2)y(y+1)\). A shared hole is counted in both named orders. Thus these are fixed head moments, not a scan of exterior words. In particular \(k=0\) has only positive scores in the early-\(v\) groups.

For \(k>0\), the entire \(j=0\) row gives \(66+38(w+[k\le w])\). For \(j>0\), put \(d=\min(j,k)\), \(A=1+[j=k]\), \(f(d)=10-6d\). Combining the actual \(W\)-holes gives at least
\[
 A\left[14+\sum_{l=1}^{w} f(\min(d,l))
          +([j\le w]+[k\le w])\, f(d)\right].
\]
The \(14A\) is the separate \(l=0\) contribution. In the two overlap terms a same positive hole with \(R\) or \(T\) gives another order; a three-way shared hole gives \(2(1+2)=6\) orders.

For \(k=1\) or \(w\le1\) the positive-hole terms do not carry debt. Otherwise write \(a_d=6d-10\), \(C_d(w)=\sum_{l=2}^w(6\min(d,l)-10)\), and bound only **negative positive-hole terms** in rows \(j\ge2\), extending their range to at most \(j=5\) for an upper bound. All \(l=0\) terms and the \(l=1\) positive terms are excluded from this debt:
- For \(2\le w\le4\), let \(C_*(w)=3w^2-7w+4\). When \(k>w\), the total is at most \(6C_*(w)<66+38w\): there are at most five basic \(C_d\) terms and the one-hat overlaps sum to at most \(C_*(w)\). When \(k\le w\), the overlap multiplicities total at most \(w+5\), so the debt is at most \(5C_*(w)+(w+5)a_w<104+38w\). Both strict inequalities follow by checking the endpoints of the convex quadratics on \(2\le w\le4\).
- If \(w=5,6\) and \(k\le w\), the maximum bound is at \(k=5\): increasing \(k\) up to five increases the \(d\)'s and their duplicated \(j=k\) term; \(k=6\) instead loses that duplicate. The bound \(\sum_{j=2}^5(C_j(w)+2a_j)+C_5(w)+2a_5\) gives \(288,352\) respectively. For \(w=5\) the same-\(k\) early-\(R\) reserve is 294. For \(w=6\) the early-\(R\) reserve is 332; when \(r\ge2\), the two genuine rows \(j=1,2\) with **\(l=0\)** give at least 28 additional units in this very \(T\)-hole. They were explicitly excluded from the debt. When \(r\le1\) there is no debt at all. The remaining case \(w=5,k=6\) has at most \(\sum_{j=2}^5(C_j(5)+a_j)=160<256\).

This produces strict positivity using only disjoint groups of restores in that actual \(T\)-hole. **The old \(c\)-gate's 24 boxes no longer carry either of their first two coordinates:** §8 already replaced the first, and this paper calculation replaces the second. At this step the third and fourth coordinates were unchanged; §10 separately replaces the third. §11 replaces the fourth as well; other gates and the independent crossed-roof certificate of §8 remain live. Neither the whole \(Q\) price nor any original key is upgraded.

**A cross-head stop line.** Replace only \(D(W)\) by 11 and take the full masks \((0,0,1,1,2,7,11,15,27,347,859,1883,3931,8063)\). The first exterior mask 27 truly waits for \(c,v\) but omits \(W\). This is genuine width four and D9. With the true five-point tail ending at 3931 the original \((Z,N(v\prec u),S_u)\) is \((5118,3384,84)\). Append 8063, which waits for all older names except \(T\) and adds only one actual \(T\)-hole. The new \((Z,N(b\prec a),N(v\prec u),S_u)=(5841,2321,3900,-18)\); the added group has \((723,516,-102)\). D11 \(W\) can be before \(u\); the earlier exterior mask 347 already stops \(W\) but does not stop \(u\) from reaching its fifth hole. This breaks the second-price extension to the crossed head even with a true first \(c\) gate, not the double-D15 menu theorem or the balanced-pair conjecture. There is no native catalogue change.

## 10. The first-\(c\) third price: one \(T\)-hole for D15, full words for one D7

In the genuine double-D15 head and first-\(c\) domain of §§8–9, put \(S_v=Z-V=2Z-3N(R\prec v)\), the third price of §7. Each actual \(T\)-hole, with all the other genuine restores for that same hole, has \(S_v>0\). All exterior points truly wait for \(a\); \(a,b,c\) are early, \(h_v\le5\), and \(h_W,h_T\le6\). The empty-word case is included.

**\(u\) late.** Delete \(R,v\) from the fixed other-name word. Let \(q\) be the number of consecutive real \(v\)-holes and let the earliest \(R\)-hole be \(d\) holes after the start of \(v\)'s window. If \(q\le d\) no restore hits \(R\prec v\). Otherwise putting \(R\) into its first hole gives hit fraction \((q-d)/(q+1)\), with the shared hole counted in both actual orders. In a later \(R\)-hole this fraction only decreases. When \(u\) is in a positive exterior hole \(g\), \(d\ge g+1\), since \(R\) must be after \(u\). From there the true \(v\) cutoff allows at most \(6-g\) more positions: both roofs are successors of \(v\), so the first cannot split a permitted slot beyond its own position. Thus \(q\le d+6-g\le3d+1\), making the hit fraction strictly less than \(2/3\).

**\(u\) early, \(R\) late.** If a roof appears before \(R\), then \(v<R\). Otherwise fix the real positions and relative orders of the late \(R,W,T\) labels. If any \(v\) appears after \(R\) in exterior hole \(j>0\), there are \(j\) real late positions before \(R\), besides the early slots after \(a\); after \(R\) there are at most \(h_v-j+1\). The six \(a,b,u,c\) orders give 20 slots after \(a\), so the signed lower bound is \(40+6(3j-h_v-1)\ge22\). If no \(v\) can appear after \(R\), every word in the group is positive.

**\(R\) early.** This also makes \(u\) early. If either roof is early, delete \(v\) and consider the earliest roof. When it is before \(R\) nothing hits; otherwise there are at least two early slots after \(a\) before \(R\) (because \(a<u<R\)), and at most two between \(R\) and that roof, with only \(c\) able to split a slot there. This contributes a strictly positive score. When both roofs are late, keep their actual holes and the realized order in each common hole. The nine \(a,b,u,c,R\) early orders give exactly 40 early insertions of \(v\), 12 with \(R\prec v\), for a reserve of 44. Each available late \(v\)-hole has nine all-hit words; with \(m=\min(h_v,\text{actual }W\text{-hole},\text{actual }T\text{-hole})\), the exact score for these groups is \(44-9m\). The sole negative case \(m=5\) costs one per actual roof order. At fixed \(T\)-hole 5 or 6 there are at most three such orders from \(W\)-holes 5 or 6, including both possible same-hole orders. Any such debt makes the **actual \(W\)-hole 4** available in that same \(T\)-hole; it contributes \(44-9\cdot4=8\) and is used once, giving net at least five.

For example the true absolute exterior chain \((55,311,823,1847,3895,7999)\) on double D15 gives \((Z,N(R\prec v),S_v)=(4014,1710,2898)\), with width four and D9. Complete \(T\)-holes 5 and 6 each give \((592,324,212)\). Within either, \(W\)-hole 4 gives \((76,48,8)\), and the three distinct late-\(W\) orders from holes 5 and 6 each give \((85,57,-1)\), with the actual common-hole orders kept. Thus a fixed single named roof order alone need not be positive.

**Dependency update.** At this step only the **fourth coordinate** of §7's 24 first-\(c\) boxes remained live; §11 then replaces it too. The other gates, independent crossed-head boxes of §8, and the original \(Q\) are unchanged. The numbers 20, 40 and 12 above are fixed true head counts, not new exterior sign tests.

### Separate extension with just one D7 roof

Replace \(W\)'s true complete mask by 7 while leaving \(D(T)=15\). Keep a genuine first \(c\) gate, all exterior points truly above \(a\), and the actual caps \(h_v\le5,\ h_W\le5,\ h_T\le6\). These suffice for **the entire true exterior word** to have \(S_v>0\), even without full D9 on \(v\). No assertion for each separate \(T\)-hole is made. In particular when the other labels retain D9, the roof caps follow from their actual head comparabilities.

- With \(u\) late, \(W\) can split at most one additional late \(v\)-hole. The preceding ratio proof now uses \(q\le d+7-g\le3d+2\), giving nonnegative score. If \(u\) is early and \(R\) late, an early \(T\) rules out hits; with both roofs late the only extra split cuts the previous lower bound down to \(40+6(3j-h_v-2)\ge16\). If \(W\) is early but \(T\) late, \(a<u<W\) gives at least three early slots after \(a\); there are at least \(j+3\) positions before \(R\) and at most \(h_v-j+1\) after it, again giving a positive score whenever hits are possible.
- With \(R,T\) both early, if hits are possible, there are at least two positions before \(R\) and at most three after \(R\) and before \(T\), from at most \(c,W\) splitting those slots. The hit fraction is at most \(3/5\). With \(R,W\) both early and \(T\) late, the 24 naked early orders give 132 early restores for \(v\) with 45 hits, hence a reserve of 129. Each late \(v\)-hole has 24 all-hit words and there are at most five, leaving at least nine.
- With \(R\) early and both roofs late, retain their actual order. Before \(T\) there is just one possible new split from \(W\) exactly when \(W\prec T\) and \(l\le h_v\), where \(l\) is its true exterior hole. Thus the exact score is \(44-9\min(h_v,k)-9[W\prec T,\ l\le h_v]\). Holes \(k=1,2,3\) do not owe anything. Hole 4 costs at most four; hole 5 costs at most five orders at ten each plus one same-hole inverse order at one; hole 6 costs at most five orders at ten each. The whole debt is at most 105.

Whenever there is debt, \(W\)'s first late hole really is available. In that same full exterior word take \(R,T\) early and \(W\) in its first late hole, disjoint from the debtor groups. The nine five-label early words, restoring \(v,T\), give \((87,15)\) for original words and hits: the contribution splits by \(R\) at early rank four or five into \((33,9)\) and \((54,6)\). This is readily summed by inserting \(v\) after the \(i\)-th point and counting \(6-\max(i,b_*)\) legal \(T\)-holes, where \(b_*\) is the later rank of \(b,u\) in the true five-word. The **129** reserve is used exactly once against the at most 105 debt, leaving at least 24. This time the proof legitimately **combines \(T\)-holes**. If no debt occurs, an all-early group still gives a strictly positive contribution.

Use the same true five-point tail \((55,311,823,1847,3895)\) for the two boundary comparisons. With \(W7,T15\) the original \((Z,N(R\prec v),S_v)=(3972,2037,1833)\); the complete fifth \(T\)-hole is \((807,552,-42)\), so even that whole hole can fail. This is width four, with \(v\) degree ten and the other labels at most nine. With **both** roofs D7, the full score becomes \((6888,4806,-642)\), with true width five, \(v\) degree eleven, other degrees at most nine, and the same \(h_v=5\). Thus mere cutoff \(h_v\le5\) does not handle two roofs missing \(v\). This is a boundary of the fixed price, not a claim about the conjecture or a transfer to any native key.

## 11. The first-\(c\) fourth price and a separate double-D13 door

Use the fourth coordinate \(S_b=4B+Z-C+2U\) of §7. Its score on one full word is \(12[b\prec a]-3[c\prec R]+6[v\prec u]-4\). In the true double-D15 first-\(c\) gate every complete genuine exterior word has strictly positive \(S_b\). **A whole late-\(R\) hole is only guaranteed nonnegative**; strictness comes from the early-\(R\) reserve.

**Calibrations.** On the double-D15 head take the true absolute exterior tail \((23,279,791,1815,3863,7999)\), of width four and D9. The original \((Z,N(ba),N(cR),N(vu),S_b)=(16914,7078,15480,5112,1512)\). Fix the first late \(R\)-hole and both roofs in their common sixth exterior hole in order \(W\prec T\); this gives \((56,26,56,10,-20)\). The whole first late \(R\)-hole has \((2580,1110,2580,792,12)\), and each of the other four actual late \(R\)-holes also gives 12. The early \(R\) contribution is 1452. In contrast, the double-D15 head with just the true exterior mask **223** is width four and D9 and has whole score \((372,122,252,168,228)\). Its entire \(e_1\prec R\) group has \((72,24,72,36,0)\): both roof caps are zero there, so this equality is physical, not a slack endpoint.

**Double D15: genuine same-hole triangular sum.** The first \(c\) door makes \(a,b,c\) early. If \(u\) is late, fix the actual late continuation. For early \(v\), the early order is an interleaving of \(a<v\) and \(b<c\), giving six orders and three hits of \(ba\); since \(cR\) and \(vu\) hit, the group gives 30. For late \(v\), the three actual orders of \(a,b,c\) give two hits of \(ba\) and total \(3+18[v\prec u]\). These original \(u\)-late groups can be retained separately.

Now let \(u\) be early with \(R\) fixed in actual late hole \(i\). In the word without \(v,W,T\), \(R\) splits one otherwise legal exterior hole for each applicable label. The actual late counts are
\[
 A=h_W+[i\le h_W],\qquad D=h_T+[i\le h_T],\qquad L=h_v+[i\le h_v].
\]
They satisfy \(L\le\min(A,D)\) because both roofs really wait for \(v\). Both roofs start together; for two initial lists of \(a,d\) holes use \(K(a,d)=ad+\min(a,d)\), the extra term restoring the two named same-hole orders.

When \(v\) is early, use the genuine early \(a,b,u,v,c\) orders. If a roof's zero-hole allowance \(d\) is 1 or 2, the sums of their original scores are respectively \(24,-8\). Multiplying each group's own score by \(d\) for one early roof and \(d(d+1)\) for two gives, respectively, base 0 with both roofs early, coefficient 8 with one early, and coefficient 16 with neither early. When \(v\) is late, the six early \(a,b,u,c\) words give signed sum \(-6\) at each real \(v\)-hole. At the \(j\)-th such hole, the two roof lists have precisely \(A-j+1,D-j+1\) usable holes, including the actual order with \(v\) in that same hole. Thus the early-\(u\) score in the fixed late \(R\)-hole is exactly
\[
 8(A+D)+16K(A,D)-6\sum_{j=1}^L K(A-j+1,D-j+1).
 \tag{1}
\]
Write \(x=\min(A,D),y=\max(A,D)\). For \(x=0\), the expression is \(8y\ge0\), with equality allowed. For \(1\le x\le6\), extend the negative sum to \(L=x\). Since \(6\sum_{s=1}^x s(y-x+s+1)=x(x+1)(3y-x+4)\), the lower bound becomes \(8(x+y)+16x(y+1)-x(x+1)(3y-x+4)\). Its slope in \(y\) is \(8+13x-3x^2\); for \(x\le4\) use \(y=x\), with positive value, and for \(x=5,6\) use \(y=7\), giving 136 and 74. When \(x=y=7\), deducting seven terms would give zero, but \(L\le6\) because \(h_v\le5\), so save at least \(6K(1,1)=12\).

For early \(R\), \(u\) is early as well. For the true early \(v\) orders the corresponding sums at \(d=1,2,3\) early roof holes are \(-6,24,8\), yielding the both-early base 228, the one-early coefficient 66 and the both-late coefficient 26 by the same true factors \(d,d(d+1)\). With late \(v\) the nine early orders again sum to \(-6\) per \(v\)-hole. For \((x,y)=(h_W,h_T)\) the total is
\[
 228+66(x+y)+26K(x,y)-6\sum_{j=1}^{h_v}K(x-j+1,y-j+1).
\]
It is (1) on these same lists plus \(228+58(x+y)+10K(x,y)>0\). The empty exterior word gives 228. The two groups partition the original word counts, so late \(R\) need not give a strictly positive reserve.

**Exact handoff.** All four coordinates of the original **24 first-\(c\) boxes** are now supplied by the four separate paper arguments in §§8–11. The 24 boxes remain available for comparison, not as proof inputs. This left eleven boxes at the end of the first-\(c\) replacement. Section 12 below replaces seven more; the separate original \(Q\) argument, crossed-head finite kernel, and original-key grades are unchanged.

### Separate paper door for two D13 roofs

Use the genuine eight-head \((0,0,1,1,2,7,13,13)\), keeping the fourth price \(S_b\) but changing the allowed gate. The first actual exterior point truly waits for \(b,W\) and does not wait for \(T\). Suppose \(h_c=1\) and \(h_R\le3\); write \(h_T=t\ge1\). No equality of roof cutoffs is assumed. Thus \(a,b,u,v,W\) are early, and \(c\) is early or in its first actual late hole. The same price is at least **14** for each complete exterior word.

The ten genuine orders of \(a,b,u,v,W\) are obtained by interleaving \(b\) in the true orders \(a,u,v,W\) and \(a,v,u,W\). An early \(R\) waits for \(b,u\), an early \(T\) for \(u,v\), and early \(c\) waits for \(b\). The following fixed early moments give the calculation; the last column deletes late \(c\) and counts the score with its \(cR\) term not yet included:

| Actual early status of \(R,T\) | Score when \(c\) is early | For late \(c\), bare \((Z,12N(ba)+6N(vu)-4Z)\) |
|---|---:|---|
| both early | 148 | \((66,84)\) |
| only \(R\) early | 56 | \((21,30)\) |
| only \(T\) early | −48 | \((24,24)\) |
| both late | 0 | \((10,14)\) |

Let \(j,k\) be the true \(R,T\) holes. When \(c\) is late and \(j=1\), the two orders \(c\prec R\) and \(R\prec c\) have distinct counts. For \(k\ge2\) their score is \(2\cdot14-3\cdot10=-2\); for \(k=1\) the six orders of \(c,R,T\) include three \(cR\) hits, giving \(6\cdot14-9\cdot10=-6\); for \(k=0\) the two orders give \(2\cdot24-3\cdot24=-24\). With the other rows of the table, \(k=0,1\) together contribute \(348,-78,-128,-128\) in successive \(j=0,1,2,3\). Since the real \(R\)-holes form an initial interval, this is at least 14. Each \(k\ge2\) contributes at least \(86-2-16-16-16=36\): the \(j=0,1,2,3\) row bounds are respectively \(86,-2,-16,-16\), with at most one additional \(-16\) on a real \(R,T\) shared hole.

All three absolute-tail checks \((79,479,991)\), \((207,479,991)\), and \((79,479,991,2015)\) on this D13 head are genuinely width four and D9. Their \((Z,N(ba),N(cR),N(vu),S_b)\) are \((1099,300,766,518,14)\), \((746,200,520,352,-32)\), and \((1257,342,924,597,-114)\). The second adds \(T<e_1\) and removes its true first late hole's \(+46\); the third keeps that hole but gives \(R\) an additional true late hole costing 128. They isolate the two stated gate/cap hypotheses. No native catalogue grade or other first-gate certificate is changed.

## 12. Paper closure for the first-\(W\), first-\(T\), and bare-15 gates

Keep exactly the double-D15 physical head, true ideals and genuine exterior constraints of §7. In each of these three gates the first exterior name forces all four \(a,b,u,v\) into the zero hole. The proof is on one fixed complete genuine exterior word and counts named orders within their actual holes. Use the four word prices from §7 in the same order.

**Second and third prices.** If a word hits \(v\prec u\), exchange \(u,v\) in the zero hole: \(u\) only gets earlier for \(R\), and the roofs wait for both leaves. If it hits \(R\prec v\), then \(R,v\) are both in the zero hole; exchange them. The real \(a,b,u\) predecessors of \(R\) stay before it, and the roofs were already after the old \(v\). These are injections to the corresponding non-hits, so each hit count is at most half the full count, giving strict positivity of \(2Z-3N(vu)\) and \(2Z-3N(Rv)\).

**Fourth price.** Fix the roof holes and their actual order if they coincide. The available late slots of \(c,R\), now including slots split by the roofs, are two initial segments of lengths \(p,q\). In their both-late case, \(K=pq+\min(p,q)\) and \(F=\sum_{i=1}^q\min(i,p)\) give the full restore number and its \(cR\) hits for these two names. Restoring zero-hole marks on the eight early \(a,b,u,v\) orders gives the following signed sums; the middle columns are per late slot.

| Late roofs | Both \(c,R\) early | Only \(c\) late | Only \(R\) late | Both late |
|---:|---:|---:|---:|---:|
| 0 | 228 | 96 | 0 | \(32K-48F\) |
| 1 | 66 | 32 | 8 | \(16K-24F\) |
| 2 | 26 | 16 | 16 | \(16K-24F\) |

For zero late roofs \(q\le5\), so \(K\le6p\); the total is at least 228. With one, \(p\le4,q\le6\) and \(F\le K\le p(q+1)\) give \(66+24p+8q(1-p)\ge18\). With two, the symmetric parts are unchanged by using the shorter segment as \(p\), which maximizes \(F\); take \(p\le q\le7\), so \(F=pq-\binom p2\). The total is then at least \(26+20p+12p^2+8(2-p)q>0\) (use \(q\le7\) if \(p>2\)).

**First price in each true \(T\)-hole.** Write \(j,k\) for the actual exterior holes of \(R,T\), \(s\) for that of \(c\), and \(w=h_W\le6\). The score is \(3[cR]+6[WT]+6[Tc]-4\). If \(k=0\), every late-\(c\) restore earns at least 2. On early \(c\), early \(W\) supplies 870 for early \(R\), and late \(W\) costs at most \(24w\); with late \(R\), early \(W\) supplies 288 and each late \(W\) slot adds 20.

If \(k>0\), delete \(W\) keeping the actual \(c,R,T\) order within each shared hole. Of the \(w\) basic late \(W\)-positions, exactly \(\min(k,w)\) hit \(WT\); each already placed late mark in its cutoff gives one additional position, hitting \(WT\) only when that mark precedes \(T\). Restore the fixed early \(a,b,u,v\) orders with their signed counts:

- For early \(c,R\) the exact sum is \(336-82(w+[k\le w])+240\min(k,w)\). It is at least 336 if \(w<k\) and at least \(240k-238>0\) otherwise. With early \(c\) and late \(R\), the early \(W\) sum for each actual \(R,T\) order is 140. The at most eight late \(W\) positions cost at most 20 each; if \(w>0\) at least one basic position adds 120. Thus each such order has at least 100 available on early \(c\).
- For late \(c\) and early \(R\), \(T\prec c\) is positive wordwise. If \(c\prec T\), the actual row sum is \(38+22[s\le w]-44(w+[k\le w])+66\min(k,w)\). For \(s=k\), join the two genuine local \(c,T\) orders; the sum is at least 190. For \(s<k\), the only debts are at \(k=2\) (at most 116) and \(k=3\) (at most two debts of 50). The early \(c,R\) sum of the **same** \((j,k)\) pays them.
- For late \(c,R\), \(T\prec c\) is again positive wordwise. The order \(c\prec R,T\) has early \(W\) sum 40, at most nine late \(W\) positions each costing at most 8, and if \(w>0\) at least one basic position adds 48. The only order with possible debt is \(R\prec c\prec T\); it is positive if \(w<k\), and has lower bound \(48k-176\) otherwise. If \(R,c\) occupy the same hole, pair with \(c\prec R\prec T\), giving at least \(96k-112\). If instead \(R\) is strictly earlier and \(c,T\) share a hole, pair with \(R\prec T\prec c\); this is positive. In particular when all three occupy one hole use **only the first pairing**, not both. After these disjoint pairings the only possible debts are 16 when all three occupy hole 1 and 32 at strictly increasing \((j,s,k)=(1,2,3)\). Their \((j,k)\) are distinct, and the early \(c\) sum for the same fixed \(R,T\) order supplies at least 100.

Thus every \(T\)-hole is positive after all compatible \(R,c,W\) orders, with no payment between exterior words or between distinct \((j,k)\) groups. On the true bare-15 tail \((15,271,783,1823,3871,7999)\) (width five, D9), \(Z=26712\) and the four prices are \((68748,15408,49320,11472)\). In the fifth \(T\)-hole, fixing \(W\) in the same hole gives \(405\) words with first price \(-690\) when \(T\prec W\), and \(405\) with \(1740\) when \(W\prec T\), an exact \(6\cdot405\) change from swapping the roofs. The entire true fifth \(T\)-hole gives \(3496\) words and \(10088\). No sign claim is made about the finer individual order.

**Separate structured-finite door: fourth price at a true bare 13.** Permit a genuine first exterior support 13 on the same double-D15 head, and impose \(h_b\le2\). Write \(b,c,r,w,t\) for the cutoff values here. They satisfy \(1\le b\le2,\ b\le c\le3,\ b\le r\le5,\ b\le w,t\le6\). Use the fourth-price calculation above for \(b\) early. For each genuine late \(b\)-hole \(j\), choose \(c,R,W,T\) in their respective holes from \(j\) through their cutoffs. For multiplicities \(m_s\) of the four restored marks \(c,R,W,T\) in these holes, \(M=\prod_s m_s!\) counts their relative orders. In hole \(j\) the already fixed \(b\) comes before all four marks placed there; it is not counted in the factorial. Including both early orders of \(a,u,v\), the fourth-price terms are \(-8M,-5M,-2M\) depending on whether the \(c\)-hole is earlier than, equal to, or later than the \(R\)-hole. A common hole includes both actual orders of \(c,R\).

The two cutoff sets have size 540 and 200. Summing the formula gives the following exact minima over \(w,t\) at each listed \(b,c,r\), independently checked by ideal recurrence. This is a separate one-price integer extension, not any part of the paper replacement of the seven boxes.

| \((b,c)\backslash r\) | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|
| \((1,1)\) | 900 | 804 | 708 | 612 | 516 |
| \((1,2)\) | 1272 | 1204 | 1044 | 884 | 724 |
| \((1,3)\) | 1644 | 1668 | 1536 | 1312 | 1088 |
| \((2,2)\) | — | 2088 | 1656 | 1224 | 288 |
| \((2,3)\) | — | 2988 | 2572 | 1980 | 224 |

A true width-five D9 tail \((13,269,783,1823,3871,7999)\) gives \(Z=30424\), fourth price \(224\). Removing just the predecessor relation of \(b\) to the third exterior name changes \(783\) to \(781\), allowing a third late \(b\)-hole. The new \(Z=30760\) and fourth price is \(-868\); the 336 new words contribute exactly \(-1092\), and the other three prices \((79676,17432,57416)\) remain positive.

**Accounting.** The first-\(W\), first-\(T\), and bare-15 paper arguments replace all four columns of seven of the §7 boxes, covering 735 cutoff vectors (105, 90, 540). Together with the 24 replaced first-\(c\) boxes this took the handoff to **31 of 35**. Section 13 now replaces the final four first-\(R\) boxes and their 417 cutoff inputs. The historical boxes are kept as checks, not added to the new bare-13 extension. The distinct original \(Q\) obligation and crossed-head kernels are unchanged, and no original-key grade or native count changes.

## 13. The last first-\(R\) gate: paper proof of all four prices

Use exactly the first-\(R\) gate of §7: in the actual exterior word \(h_R=0<h_c\), so \(a,b,u,R\) are all in the zero hole. Write \(V=h_v\le5,\ w=h_W\le6\), and \(p=h_c\le3\). Everything below is on one fixed complete genuine exterior word.

**Second and fourth prices.** If \(v\) is late, \(2-3[vu]=2\); otherwise exchange \(u,v\) on a hit \(v\prec u\). That moves \(u\) earlier, does not invalidate the early \(R\), and preserves the two roofs' dependencies. Hits are at most half. For the fourth price, fixing the two late roofs' actual holes and common-hole order, the \(v\)-early contribution is \(26+16p\) by the zero-hole counts of §12. With \(c\) early, each late \(v\)-hole contributes \(-6\) on nine early orders. With \(c\) late, each fixed late combination contributes zero: of its three early orders exactly one hits \(ba\), and \(cR,vu\) do not hit. Consequently the sum is at least \(26+16-6\cdot5=12\). If either roof is early, \(v\) is early and its corresponding early-hole sum in §12 already applies.

**Third price within the same \(T\)-hole.** Fix the two late roof holes \(l,k\) and their genuine order if they coincide; put \(m=\min(V,l,k)\). With \(c\) early the early \(v\)-part has 40 words, 12 hitting \(Rv\), and each of \(m\) late \(v\)-holes has nine words all hitting it. The price is \(44-9m\). For one \(c\)-late position and actual order with the roofs, the price is
\[
 13-3m-3[c\text{ is before both roofs and its hole is at most }V].
\]
The indicator counts the extra split \(v\)-hole. For \(m\le3\) each part is positive; at \(m=4\) the total is at least \(8-3\cdot2=2\). At \(m=5\) a roof order can owe at most 16 (\(-1\) early and at most three late contributions of \(-5\)). With \(T\)'s actual hole fixed, only \(W\) in holes 5 or 6 can give this debt, at most three real orders. In the same \(T\)-hole, \(W\) in holes 1, 2, 3 is legal and supplies \(35,26,17\) in its early-\(c\) terms alone. These three separate groups pay at most \(3\cdot16\), without reuse or borrowing from other \(T\)-holes. If either roof is early, \(v\) is early: exchange \(R,v\) on \(R\prec v\); \(R\)'s predecessors remain before it and the roofs remain after \(v\).

**First price on the complete word.** For \(T\) in hole zero, \(v\) must be early. The \(c\)-early part gives \(870-24w\ge726\), and \(c\)-late words each give at least 2. Now fix a positive \(T\)-hole \(k\). On \(c\) early, for each fixed late \(W\)-order let \(x=\min(V,k,\text{actual }W\text{ hole})\). Among 40 early \(v\)-words, 26 hit \(cR\); among the nine words of each later \(v\)-hole, six hit \(cR\). Therefore the exact first price for this \(W\) order is
\[
 -82-18x+(240+54x)[W\prec T].
\]
The early \(W\) reserve is 336. If \(w<k\), every late \(W\) order hits \(WT\). Otherwise put \(m=\min(V,k)\). Sum the \(k\) true orders through \(W\prec T\) at hole \(k\), including the other named order at that common hole, and extend the negative tail to \(w=6\); the total lower bound is
\[
 240k-238+18m(3k-6-m). \tag{4}
\]
For late \(c\) at hole \(s>k\), \(T\prec c\) already gives a positive price. For \(s=k\), join the two \(c,T\) orders. Early \(W\) contributes 190; the six true orders with all three in the common hole contribute \(132+36m-6[k\le V]\); each of at most five later \(W\)-holes costs at most \(22+6m+12[k\le V]\). Earlier \(W\)-holes contribute positively. Hence the combined common-hole contribution is positive. If \(w<k\), just the early and positive earlier \(W\) contributions occur.

It remains to count each actual \(s<k\) when \(w\ge k\). Keep all basic \(v\)-holes, numbering \(\min(V,k,\text{actual }W\text{ hole})\) in each roof order. Only a \(c\) preceding the first roof can split an additional \(v\)-hole. Retain only the possible debit from split holes and extend the later \(W\) debits to hole 6. Using \(\sum_{i=1}^k\min(m,i)=km-\binom m2\), the lower bound per \(s\) is
\[
 66k-270+(18k-81)m-3m^2-12(7-k). \tag{5}
\]
If \(w<k\) this debt computation is unnecessary, as all words hit \(WT\). Both (4) and (5) are concave in \(m\); take \(0,\min(5,k)\). The first positive \(T\)-hole can owe at most 70, and the second at most \(300-170=130\). The third and fourth have bounds \(482-2\cdot228=26\) and \(722-3\cdot126=344\) in the debt calculation; at the fifth and sixth (5) is already nonnegative. Thus the zero-hole reserve, used just once, pays both possible debts. The **complete** original first price is at least \(726-70-130=526\); it need not be positive in every late \(T\)-hole.

On the true double-D15 tail \((39,295,807,1847,3895,7999)\) (width four, D9), the original \(Z=8316\) and the four prices are \((9594,9936,5076,5772)\). In its fifth \(T\)-hole, \(W\) in hole 1 gives \((Z,N(Rv),\text{third price})=(108,48,72)\); hole 3 gives \((156,96,24)\); the two real orders with \(W\) sharing hole 5 each give \((172,120,-16)\). Both debts must be kept, even though the price does not read the roof order.

**Separate single-D7 first-\(R\) extension.** With \(D(W)=7,\ D(T)=15\), keep \(a,b,u,R\) early and \(h_c>0\), and allow \(1\le h_c\le3,\ 0\le h_v\le5,\ 0\le h_W\le5,\ h_v\le h_T\le6\). There is no inequality \(h_W\ge h_v\), because \(W\) does not wait for \(v\). On this broader fixed-cutoff domain the four signs have a separate finite proof with 486 relaxed inputs. For each of the 372 actual bare-head words distribute its names in nondecreasing holes. If the next name is \(x\), update its hole-\(k\) multiplicity by \([k\le h_x]\sum_{j\le k}D(j)\), starting with \(D_0(0)=1\), and multiply the resulting count by the four scores of the actual head order. The following minima were independently reproduced, along with a direct ideal recurrence.

| \(h_v\) | Cutoff inputs | Four exact minima |
|---:|---:|---:|
| 0 | 126 | \((1596,408,624,246)\) |
| 1 | 108 | \((2430,712,769,310)\) |
| 2 | 90 | \((3093,1032,861,321)\) |
| 3 | 72 | \((4223,1412,923,281)\) |
| 4 | 54 | \((5218,1852,955,218)\) |
| 5 | 36 | \((6318,2352,957,176)\) |

With the true short tail \((39,295,807,1847,3895)\), single D7 is width four with only \(v\) at degree 10, and has \(Z=8292\), four prices \((15810,11256,2913,3876)\). Making both roofs D7 on the same tail gives true width five with only \(v\) at degree 11 and \(h_v=5\). The four prices become \((27006,23568,-2532,1392)\) on \(14448\) words; thus the third-price extension does not follow for both D7 roofs.

**Accounting.** The four first-\(R\) boxes (417 constrained cutoff inputs) now have the paper proof above. All **35 of 35** original four-price boxes are consequently retired as proof inputs: 24 first-\(c\), seven first-\(W\)/first-\(T\)/bare-15, four first-\(R\). They remain in §7 as historical checks. The separate original \(Q\) argument, crossed-head and other finite extensions, and all native original-key grades are unchanged. The single-D7 extension remains structured finite; it is not part of the 35-box retirement.

## 14. Paper closure of the T11 cross-head first-c gate

Keep the first-\(c\) original-word gate and true eight-head assumptions of §8, including D9 and the empty-word boundary. Continue to use only \(S=3N(cR)+6N(WT)+6N(Tc)-4Z\). All added relations below are genuine comparisons on the **same fixed actual exterior order**. Taking transitive closure identifies the retained original words exactly, and at least one remains (put the complete head first). The proof accounts for deleted words, not just the retained probability.

**\(W15/T11\): add \(u<T\).** The retained words now have the double-D15 head, so the first-\(c\) paper proof gives a strictly positive retained total. The deleted words are exactly \(T\prec u\). Before the first exterior name, \(a,b,c\) have appeared. For \(u\) early, \(v,T\) are also early. Fix the early identities and restore the late \(R,W\) with cutoffs \(r=h_R,\ w=h_W\). With \(K(r,w)=rw+\min(r,w)\), the fixed early counts and signed sums are

| Names late | Early \(Z,N(cR),N(WT),N(Tc)\) | Full signed contribution |
|---|---|---:|
| Neither | \(36,27,0,24\) | \(81\) |
| Only \(W\) | \(15,12,0,9\) | \(30w\) |
| Only \(R\) | \(15,15,0,9\) | \(39r\) |
| Both | \(12,12,0,6\) | \(24K(r,w)\) |

These fixed early orders follow from \(a,b,v<T<u\) with \(a<u\), \(b<c\), and the head relations for \(R,W\) (the notation here requires each of \(a,b,v\) to precede \(T\), not an order among those three). \(K\) includes both same-hole tail orders. If \(u\) is in the true late hole \(i\), the common late release of \(R,W\) gives tail factor \(K(r-i+1,w-i+1)\). With \(T\) early the nine early orders give three \(Tc\) hits and score \(+9\) before the tail factor. With \(T\) late and \(v\) early, each of six early orders has at most \(i\) late \(T\)-slots; when both \(v,T\) are late the three early orders have at most \(\binom{i+1}{2}\) true \(v,T\) placements. Same-hole \(v\prec T\prec u\) has just its one order. These late-\(T\) words each cost one (\(c<T<u<R,W\)). Thus the \(i\)-layer has lower bound
\[
 \left(9-6i-3\binom{i+1}{2}\right)K(r-i+1,w-i+1).
\]
The first coefficient is zero and later coefficients are negative, so it is safe to continue the lower bound up to \(\min(r,w)\).

For positive cutoffs, writing \(x=\min(r,w)\), \(y=\max(r,w)\) gives the true relative weight
\[
 \frac{K(r-i+1,w-i+1)}{K(r,w)}
 =\left(1-\frac{i-1}{x}\right)\left(1-\frac{i-1}{y+1}\right).
\]
It increases with the cutoffs (extend by zero outside the layer's range), while \((81+30w+39r)/K(r,w)\) decreases with both. Thus the maximum debt ratio and minimum reserve ratio are bounded at the same corner \((r,w)=(5,6)\). The four nonzero late-layer debts there are \(288,405,360,198\), totaling 1251, while the early reserve is 1296. This leaves normalized excess \(45/35\) (or, after suppressing their common 840, 456 against 411). If either cutoff is zero there are no late-layer debts, and the early sum alone is positive. The deleted group has positive signed sum on the true D9 domain.

On \(W15/T11\) with true exterior tail \((19,275,787,1811,3859,8127)\), width four and D9, the whole \((Z,S)=(27076,37925)\). Adding \(u<T\) keeps \((23674,37880)\); the deleted \(T\)-early and \(T\)-late portions are \((1386,2061)\) and \((2016,-2016)\). Appending only \(16319\) raises just \(W\) to degree ten. Now the whole is \((30968,34486)\), retained \((26936,34576)\), and the two deleted scores \(2346,-2436\) sum to \(-90\). This is a stop line for the **deleted-group payment**, not for positivity of the complete original price.

**\(W11/T11\): add \(u<W\).** The retained words use the already proved \(W15/T11\) case. Deleted words of the form \(W\prec u\prec T\) hit \(WT\) and earn at least 2 apiece. For the remaining words, delete the two roofs and fix a genuine named remainder with both roofs to be restored before \(u\). Let \(L\) be the last among \(a,b,v\). The \(W,T\) hole windows have the same start after \(L\) and are clipped before \(u\); write their respective actual counts \(p,q\). Their common-hole orders give
\[
 Z_0=pq+\min(p,q),\qquad N_0(WT)=\sum_{i=1}^q\min(i,p).
\]
An empty window has no restores. If \(c\) is after \(u\), every restore hits \(Tc\). Otherwise \(c<u<R\) and the total is \(6N_0(WT)+6N_0(Tc)-Z_0\). In this actual head, \(u\) is incomparable with \(b,v,c,W,T\), so at most four exterior names can precede \(u\) in D9. Between \(L\) and \(u\) in this fixed remainder there can only be exterior points and possibly \(c\). Hence if \(c<L\), \(p,q\le5\); if \(L<c<u\), \(p,q\le6\). For \(p\le q\), swapping any \(T\)-before-\(W\) pair into \(W\)-before-\(T\) stays in the two actual windows, and gives \(N_0(WT)\ge Z_0/2\). For \(p>q\ge2\), the \(WT\) term alone leaves \(q(3q+2-p)>0\). Finally if \(q=1\) and \(c<L\), the bound is \(6-(p+1)\ge0\). If \(q=1\) and \(L<c<u\), the first \(T\)-hole is before \(c\), so \(Tc\) supplies at least \(p\) hits and the bound is positive. No \(p=6,\ q=1,\ c<L\) debt can occur in the true D9 domain; no moving of \(c\) is needed. A genuine zero deleted group occurs on the true tail \((155,411,923,1947)\): the fixed remainder \((a,b,c,v,e_1,e_2,e_3,e_4,u,R)\) gives \((p,q)=(5,1)\), \(Z_0=6\), \(N_0(WT)=1\), and score zero. The retained side is strictly positive, so the whole word still is.

**\(W13/T11\) and scope.** Adding \(b<W\) turns \(W13\) into \(W15\) and removes only words \(W\prec b\prec T\), each hitting \(WT\); this is the direct positive deletion argument in §8. Together these proofs replace the ten historical \(T11\) boxes: six for \(W15/T11\) (1988 cutoffs) and four for \(W11/T11\) (1911 cutoffs). Those distinct one-price boxes are not the 35 original double-D15 four-price boxes. The original ord630 key already had separate P receipts in both native widths; no original key or directory count changes.
