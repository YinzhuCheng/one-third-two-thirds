# Three-label deletion at a real successor-rank collision

**Paper theorem (mechanism, no native-key credit).** Suppose \(a,b\) are the two minima, \(P\setminus\uparrow a=\{b,c\}\), \(D(c)=\{b\},D(u)=D(v)=\{a\}\) with distinct \(u,v\), \(D(R)=\{a,u\}\), and \(R\parallel c\). Suppose \(c\) is incomparable with at most nine labels. Require each actual \(y\in K_c\setminus\{c\}\) above \(b\) and incomparable with \(u\) to have at least three predecessors remaining after deletion of \(b,u,c\). Then the original extension count has \(F=2\delta(u<b)+\delta(c<R)>0\). The only degree cap used is on \(c\); widths and other dependencies are retained but not used by this proof. In particular the original D7 example with any legal tail under its true supports is covered; the theorem permits arbitrarily many simultaneous actual successors of \(b,u\).

## Exact joint recovery instead of moving an early roof through the ordinary tail

Delete \(b,u,c\) and fix an actual retained word \(\sigma\), starting with \(a\). Let \(p,j,l,t\) be respectively the one-based rank of \(R\) and of the first retained strict successor of \(u,b,c\) (use the endpoint when absent). Then \(j\le p\), and \(t\le9\) by the incomparability budget of \(c\): all retained predecessors of the first \(c\) successor in the word, and the deleted \(u\), are actually incomparable with \(c\). The labels deleted are recovered in the order \(c,u,b\); each full word occurs once, and every legal same-gap relative order survives.

When \(t\le p\), every recovery has \(c\prec R\). When \(j<l\), all recoveries with \(R\prec c\) still have a strictly earlier first \(u\) successor in the [double-deletion formula](D9_TWO_CHAIN_DOUBLE_DELETION_FIRST_SUCCESSOR_RANKS.md). Both cases are nonnegative. When \(j\ge l,\ p<t\), one has \(l<p\) (the complete predecessors of \(R\) exclude \(b\)). Put \(c\) at position \(s=1,\ldots,t\) of the recovery into \(\sigma\). For \(s>p\), its insertion does not affect \(j,l\), so each of \(t-p\) insertions gives \(1-l(j-l+1)\) in units \(F/3\). For \(2\le s\le p\) the first actual \(b\) successor now has rank \(m=\min(s,l)\). Recovering \(u\) at position \(q=2,\ldots,m\) leaves exactly \(m+1-q\) actual \(b\) slots after \(u\). Thus that insertion of \(c\) gives \(m(m-1)\) units; \(s=1\) gives zero. Summing yields the exact joint formula
\[
F_\sigma/3=l(l-1)\left(p-\frac{2l-1}{3}\right)-(t-p)\bigl(l(j-l+1)-1\bigr).
\]

### Equal and reverse ranks

If \(j=l\), \(p\ge l+1,\ t\le9\) makes the formula nonnegative except possibly \(l=2,p=3\), with score at least \(-2\). This exceptional word must begin \(a,Y,R\) with a common \(b,u\) successor \(Y\). The adjacent exchange to \(a,R,Y\) is an injective true exchange: \(D(R)=\{a,u\}\), and \(R<Y\) is impossible in the source word. The two labels are before the first \(c\) successor; neither changes any other relative order. The receiving word has nonnegative \(R\prec c\) part and at least 2 units from putting \(c\) between \(a\) and \(R\). Every receiving word has a unique source and is not a collision source. The unused prefix \(a,R,v\) is genuinely extendible and supplies strictly positive mass using \(a,u,b,c,R\).

If \(j>l\), the first retained \(b\) successor occurs before \(R\) and, in the only relevant sector, before \(c\); it cannot be below \(u\) since \(D(u)=\{a\}\). The antecedent forces \(l\ge4\). Write \(d=j-l\). The first term is at least \(20+12d\), and the debt is strictly less than \((9-l-d)l(d+1)\le4(5-d)(d+1)\), using \(4\le l\), \(1\le d\) and \(p<t\le9\). The net is thus \(>4d(d-1)\ge0\). This settles the entire original sum without closing individual words at a false independent sign.

A boundary to record: masks (0,0,1,1,2,5,11,13,39) give the genuine retained word \(a,v,Y,R,W,S\), with \((j,l,p,t)=(4,3,4,7)\), score \(-3\) (14 good units versus 15 debt). The full nine-point counts are \(Z=1021,N(ub)=406,N(cR)=399\), so \(F=570>0\); five common top incomparable points give true width five, preserving D9 and scale 5!. This refutes only the proposed per-word relaxation from three retained predecessors to two. A genuine covered reverse-rank example has masks (0,0,1,1,2,5,7,9,13,39,139) and full \(F=15462\) in width five.

**Native source hook.** Under complete canonical \(K_c\), with fixed first five marks and displayed \(R\) of full mask 5, any minimal unmarked violator of the three-predecessor condition has mask at most 11. Its predecessors contain \(a,b\) and at most one further label \(z\). If \(z>b\) then \(z\) is an earlier violator; if not then \(D(z)=\{a\}\) and the display of mask 5 excludes another such available name apart from \(u,v\); \(z\ne u\). The violator thus preempts any displayed later mask \(>11\), provided no displayed mark is itself a violator. This is an applicability test, not an audited set of new native keys.

## Native ord391 and ord395: exact T45/T47 entrances for the legal \(2{:}1\) inverse bank

Both are frozen 085 \(\mathtt{two\_chain}\), phase/mode \(0/0\), in the physical head \((a,b,u,v,c,R,S,T)\) with strict masks \((0,0,1,1,2,5,15,q)\) and sole original literal \(\mathtt{01235476}\). These are **two distinct keys**:

| Native original | True \(q\) | Frozen row and flat | Original physical colex |
|---|---:|---|---|
| ord391 / cid121 r2 | 45 | \(\mathtt{records[120].rows[1]}\), flat 390 | \(\mathtt{[[1,6],[8,3],[9,9],[13,5],[14,6]]}\) |
| ord395 / cid122 r1 | 47 | \(\mathtt{records[121].rows[0]}\), flat 394 | \(\mathtt{[[1,7],[8,3],[9,11],[12,5],[13,5]]}\) |

The frozen five inverse directions in order are \(ub,Rv,cR,Tc,ST\), with their own weights in the displayed colex. We do not assert nonnegativity of that original five-score bank. The fixed selected inverse price is instead
\[
F=2\delta(ub)+\delta(cR),\qquad \delta(xy)=3[x\prec y]-1.
\]
The actual literal puts \(b\) before \(u\) and \(R\) before \(c\), while \(D(u)=\{a\}\), \(D(c)=\{b\}\), \(D(R)=\{a,u\}\) make both pairs truly incomparable. These are therefore legitimate inverse directions of both originals, not directions chosen per exterior word.

**Exact hypothesis transfer on the original poset.** Invoke the [three-deletion theorem fixed before these source admissions](https://github.com/YinzhuCheng/one-third-two-thirds/blob/c465aba949845c69ddb7a99d3946307e914022a4/research/d9/D9_TWO_CHAIN_TRIPLE_DELETION_COLLISION_AND_REVERSE_RANKS.md#L3-L22), preserving the original native \(P\setminus\uparrow a=\{b,c\}\) with weak upset and the true complete \(K_c=P\setminus U(c)\) canonical choice. The head supplies the two minima, \(D(c)=\{b\}\), distinct \(D(u)=D(v)=\{a\}\), \(D(R)=\{a,u\}\), and \(R\parallel c\). The true D9 condition supplies \(\deg_{\parallel}(c)\le9\); the theorem uses no other degree cap and no width bound.

It remains to show that every actual \(y\in K_c\setminus\{c\}\) with \(b<y\) and \(y\parallel u\) retains at least three actual predecessors after deleting \(b,u,c\). None of the eight named labels can violate this: \(R5,T45\) miss \(b\); \(S15,T47\) succeed \(u\); the other labels fail one of the required antecedents. If a violation exists, take a truly minimal one. It is an unmarked label and genuinely succeeds \(a,b\), misses \(u,c\); hence its full predecessor set is \(\{a,b\}\) or \(\{a,b,z\}\).
- If \(b<z\), then \(z\) still lies in \(K_c\). It cannot be above \(u\), by transitivity to \(y\), or below \(u\), since the only strict predecessor of \(u\) is \(a\). Its own predecessors are contained in \(\{a,b\}\), so \(z\) is a smaller genuine violation.
- Otherwise, if present, \(z\) lies strictly above \(a\) by the native private chain and \(D(z)\subseteq\{a,b\}\); hence \(D(z)=\{a\}\). If unmarked, after the fixed first five names in the **complete canonical** \(K_c\) prefix this actual mask 1 would preempt the original displayed \(R5\). Thus \(z=v\), since \(z=u\) is excluded.

The bad \(y\) would therefore have complete mask 3 or 11. Its full predecessors are already available at the display of \(S15\) in the canonical name sequence; choosing it at that point and completing the remaining genuine \(K_c\) gives a lexicographically smaller sequence. This is impossible. Canonical naming here is separate from the original reference word used above to read the inverse direction.

The theorem now gives strict \(F>0\) in the **complete original sum** for each key. Its actual joint recovery of \(b,u,c\) pays the sole equal-rank collision by an injective exchange within the original retained words; the genuine retained prefix \(a,R,v\) extends with an original strictly positive group and is not a collision recipient. There is no claim of positivity for each individually retained word or each outer word. This reasoning needs neither an exact width nor a strict \(b\)-minority premise.

**True width-four and width-five original-domain checks.** For T45 append \(173=45+128\), genuinely above the physical \(T\) and missing \(b\); for T47 append \(175=47+128\), above its \(T\). These additions cannot preempt the original canonical \(T\). On the respective complete nine-point bases, the exact counts are
\[
\begin{array}{c|rrrr|r}
 &N&N(ba)&N(ub)&N(cR)&F\\
T45&346&88&157&106&222\\
T47&322&88&133&106&150
\end{array}
\]
In each case adjoin four or five genuine mutually incomparable common successors of the entire nine-point ideal (each absolute mask 511). This gives actual width four or five respectively, maximum incomparability degree seven, and preserves the canonical entrance. The full counts and signed \(F\) are multiplied by \(4!\) or \(5!\), respectively, and the strict minority ratio is unchanged. Thus 222/150 are the base model scores, also the scores for any one true top order in the corresponding enlarged examples; they are not lower bounds of the theorem and not catalogue counts. No historical kernel retirement or equality of the two frozen five-score banks is asserted.

## Native ord380, 381, 385, 386 and 390: five exact D5/S15 applications

These are five different frozen 085 \(\mathtt{two\_chain}\) phase/mode \(0/0\) keys, each with one original alias. In physical order \((a,b,u,v,c,R,S,T)\) the masks are \((0,0,1,1,2,5,15,q)\), where \(S15\) really is the **seventh canonical name**, independent of the displayed original reference order.

| Native singleton | Actual \(q\) | Zero-based frozen record / flat | Original literal and physical colex |
|---|---:|---|---|
| ord380 / cid119 r1 | 37 | \(\mathtt{records[118].rows[0]}\) / 379 | \(\mathtt{01235467}\), \(\mathtt{[[1,2],[9,2],[10,1],[15,1]]}\) |
| ord381 / cid119 r2 | 37 | \(\mathtt{records[118].rows[1]}\) / 380 | \(\mathtt{01235476}\), \(\mathtt{[[1,8],[3,8],[8,7],[9,7],[15,1]]}\) |
| ord385 / cid120 r1 | 39 | \(\mathtt{records[119].rows[0]}\) / 384 | \(\mathtt{01235467}\), \(\mathtt{[[1,8],[8,2],[9,10],[10,2],[14,1]]}\) |
| ord386 / cid120 r2 | 39 | \(\mathtt{records[119].rows[1]}\) / 385 | \(\mathtt{01235476}\), \(\mathtt{[[1,3],[3,2],[8,3],[9,4],[13,2],[14,2]]}\) |
| ord390 / cid121 r1 | 45 | \(\mathtt{records[120].rows[0]}\) / 389 | \(\mathtt{01235467}\), \(\mathtt{[[1,15],[8,3],[9,20],[10,4],[14,2]]}\) |

**Checked common whole-law application, not an original-price identity.** The original private chain is \(P\setminus\uparrow a=\{b,c\}\) with the weak upset. Complete true predecessor sets give \(D(c)=\{b\}\), \(D(u)=D(v)=\{a\}\) and \(D(R)=\{a,u\}\). The [original three-deletion theorem with the true collision exchange](https://github.com/YinzhuCheng/one-third-two-thirds/blob/c465aba949845c69ddb7a99d3946307e914022a4/research/d9/D9_TWO_CHAIN_TRIPLE_DELETION_COLLISION_AND_REVERSE_RANKS.md#L3-L22) requires each \(y\in K_c\setminus\{c\}\) with \(b<y,\ y\parallel u\) to retain at least three true predecessors after deleting \(b,u,c\). None of the displayed actual heads violates it: \(S15\) and the real \(T37,T39,T45\) succeed \(u\), and \(R5\) misses \(b\); the first five also fail the bad antecedent.

If the condition failed, take a true minimal violating unmarked \(y\). It is above \(a,b\) and misses \(u,c\), so its complete predecessor set is \(\{a,b\}\) or \(\{a,b,z\}\). If \(b<z\), then \(z\) is itself in \(K_c\), cannot be above \(u\) by transitivity, and cannot be below \(u\) since the only strict predecessor of \(u\) is \(a\). It would be a smaller violation. Otherwise, if present, \(z\) has precisely \(a\) below it. An extra such point would already be available in the fixed first-five canonical prefix and its genuine mask 1 would preempt the displayed \(R5\). Therefore \(z=v\) if it exists, and \(y\) has actual mask 3 or 11. It really is ready after the first six names of the complete canonical \(K_c\), so it would preempt \(S15\) at the **seventh true display**, a contradiction. This argument uses the complete original canonical word, with no relabeling or fresh canonical choice after deleting labels.

The two directions \(u\prec b\) and \(c\prec R\) are truly incomparable and reverse each of the five original literals (which have \(b\prec_{\rm ref}u\) and \(R\prec_{\rm ref}c\)). Thus the cited theorem gives the same legal alternate price \(2\delta(ub)+\delta(cR)>0\) on the **entire original uniform extension law** for each native key. Its only degree cap is on \(c\), supplied by D9, and there is no width-five lower bound. There is no assertion of independent positivity in each exterior word or of positivity of the five frozen weighted banks.

For actual calibrations, append two incomparable points of complete mask 19 to T37, giving width four and maximum degree seven with full \((N,N(ba),N(ub),N(cR);F)=(3556,1386,952,2520;2604)\). Append three such points to T39, giving width five and maximum degree eight with \((22842,9828,4950,18102;15480)\). The new labels truly succeed \(c\) and so do not enter \(K_c\). Neither example is strict \(b\)-minority. The finite tables of historical alternative route signs are not used or counted as retired in this application.

## A seventh-position preemption lemma for the complete \(K_c\) (mechanism only)

Let \(K_c=P\setminus U_{\rm strict}(c)\). Fix a genuine feasible prefix of this lower ideal with names \(a,b,u,v,c,R\) in physical positions \(0,\ldots,5\), and suppose \(u<R\). At the next position take a least **complete** strict-predecessor mask among all genuinely available labels of this same \(K_c\). In the original convention of fixing the first five names, minimizing the entire remaining mask word is sufficient for that condition. If the true seventh mask is greater than 11, then every \(K_c\) point outside the six fixed names succeeds \(u\). The lemma needs neither D9, a width bound, nor \(P\setminus\uparrow a=\{b,c\}\).

Indeed if there is a genuine later label missing \(u\), choose a minimal one among all later labels missing \(u\). A strict predecessor stays in \(K_c\); any later predecessor would itself miss \(u\) and contradict the minimum. Among the fixed six names the predecessor cannot be \(u\), cannot be \(R\) because \(u<R\), and cannot be \(c\) because the label lies in \(K_c\). The available predecessor set is therefore a subset of \(\{a,b,v\}\), with complete mask at most \(1+2+8=11\). It is genuinely available after the six names, and any such choice extends to a complete \(K_c\) word. This contradicts the stipulated next mask. The reasoning is on the full \(K_c\) rather than a truncated displayed prefix, and places no new condition on \(c\)'s true successors outside that ideal.

The threshold is strict. Physical masks \((0,0,1,1,2,5,11,11)\) have two true later labels with complete predecessor set \(\{a,b,v\}\); the canonical tail after the fixed five is \(5,11,11\), and both later labels miss \(u\). The true width is four and the maximum incomparable degree is six. If \(u<R\) is dropped, true masks \((0,0,1,1,2,3,35)\) give canonical tail \(3,35\) and the last label still misses \(u\), despite \(35>11\). Here the true width is four and maximum degree five. A successor of \(c\) not above \(a\) is allowed: on \((0,0,1,1,2,5,37,18)\) the final physical label \(18\) has complete predecessors \(\{b,c\}\) and is outside \(K_c\); the true seventh \(K_c\) label has mask 37 and does succeed \(u\).

This gives a separate sufficient canonical prefix test. The other hypotheses of the three-deletion theorem and the legality of each fixed original inverse still have to be checked on their own. This mechanism does not add or upgrade any catalogue key, and is not part of another count of the preceding five applications.

## A general actual Kc prefix gate: requiring every or at least one true predecessor

Let \(K_c=P\setminus U_{\mathrm{strict}}(c)\), a true lower ideal. Fix the actual ordered legal prefix \(H=(x_0,\ldots,x_{h-1})\) in the full \(K_c\), with true physical bits \(0,\ldots,h-1\). Assume the next actual label uses the least complete predecessor mask among all currently available \(K_c\) labels in that same fixed prefix. A complete lexicographically least suffix with no locked future labels implies this local choice. If \(K_c\setminus H\) is empty the conclusions are vacuous. For each named \(q\in H\), set
\[
A_q=\{\,i<h:x_i\ne c,\ x_i\ne q,\ q\nless x_i\,\},\qquad M_q=\sum_{i\in A_q}2^i.
\]
If the next actual mask is greater than \(M_q\), every true label of \(K_c\setminus H\) strictly succeeds \(q\).

For the proof pick a genuinely minimal tail point missing \(q\), if there is one. A predecessor remains in \(K_c\), and an actual tail predecessor would also miss \(q\), contradicting minimality. Thus the whole strict predecessor set lies in \(H\). It cannot contain \(c\), \(q\), or any true successor of \(q\). In the fixed physical numbering its full mask is bounded by \(M_q\), and it is genuinely available immediately after \(H\), contradicting the stated next mask. Picking that available point would still extend to a full topological word of \(K_c\); this is not a test on only the printed subprefix.

For a nonempty set \(B\) of named heads, a next mask **greater than \(\max_{q\in B}M_q\)** forces every actual tail label to succeed **every** member of \(B\). To force it to succeed **at least one**, instead choose a genuinely minimal tail point missing all of \(B\). Its predecessors in \(H\) must use only the bits in \(\bigcap_{q\in B}A_q\), because each tail predecessor would also miss all of \(B\). Thus a next mask greater than \(\sum_{i\in\cap A_q}2^i\), equivalently the bitwise intersection of the \(M_q\), suffices. The intersection is a mask condition in the fixed physical names, not the minimum of some renumbered candidate words. Both conclusions concern only the actual tail **inside** \(K_c\); any statement about outsiders of \(H\) in all of \(P\) must separately handle the true successors of \(c\).

| Genuine physical \(H\) | Name required | Actual available-bit upper bound |
|---|---|---:|
| \((a,b,u,v,c,R)\) masks \((0,0,1,1,2,5)\), \(u<R\) | \(u\) | \(11\) (bits of \(a,b,v\)) |
| \((a,b,u,v,c,R)\) masks \((0,0,1,1,2,7)\) | \(R\) | \(15\) (bits of \(a,b,u,v\)) |
| \((a,b,u,v,c,R,S)\) masks \((0,0,1,1,2,13,15)\) | \(S\) | \(47\) (bits of \(a,b,u,v,R\)) |
| \((a,b,u,v,c,R,S,H_*)\) masks \((0,0,1,1,2,7,9,47)\) | \(H_*\) | \(111\) (all frozen bits except \(c,H_*\)) |

The strict comparison cannot generally be replaced by equality: take the true physical masks \((0,0,1,1,2,7,15,15)\). The two true 15 labels are available after actual \(R7\), miss \(R\) and both lie in \(K_c\). The canonical next mask equals \(M_R=15\). This is genuinely width four: the two 15 labels together with \(c,R\) form an antichain, and \(a<u<S,\ b<c,\ v<S',\ R\) give a four-chain cover. The mechanism needs no degree cap, exact width, or private-chain hypothesis. It certifies only real entrance support; comparisons, actual later-window signs and all source-grade joins still need their own proofs. No native directory or legacy count changes here.
