# V360: equal-cap free insertion and a mixed-cap boundary

This is an exact paper theorem for the specified true side-order blocks of width six, maximum incomparable degree at most 9. Fix the six original marked labels, one ordinary lower0 (A), five unit lower windows, and a single literal reference. In the equal-cap family, among the five unit windows k have the same upper cap q∈{2,3} and the other 5−k have cap1. For every k=1,…,5 the minimum sum of the original five backward probabilities over all literal references is

**2 + (9−k)/(2(8−k+q)).**

Put f=5−k and a=8−k+q. Trim only actual forced prefix/suffix. After deleting the k free marks, the base has a−1 letters: a shuffle of X<A<y0 and f free named cap1 marks, followed by the fixed q−1 true upper letters. Every base word is restored in (a)(a+1)…(a+k−1) ways by inserting the k named genuinely unconstrained points in fixed label order. These are joint insertion counts, not independent picks from a gaps. If one named free point is kept and all other free points are marginalized, the completion count is constant, so that point alone is uniform in the a base slots. Reflection of the shuffle fixes A and the f old named marks while reversing their ranks; their mean is (9−k)/2. Consequently the backward bias is an exact endpoint potential, with zero triangle residual. The lower bound is attained when a free label is the last reference endpoint and an old marked label is first. If q=3 and k≥2, any two cap3 labels use all nine original incomparable places in the same true side labels and other marks, so are true twins in the original parent, not just in a block.

With unequal caps 11123, symmetrizing the two genuinely different types is invalid: the short-window point has eight legal real slots, and after inserting it the wider point has ten. Old marked comparisons are fair, available insertion marginals are distinct, and the only nonzero triangle term for the two special labels is oriented residual −1/160. The exact minimum is **191/80**. The same literal path attains the endpoint and residual minima. A fixed block is not automatically a whole-original-poset theorem; average only when compatible proof covers all true blocks, with original weights and same literal reference.

The independent replay treats the reduced structures as true labelled posets and independently checks all ten equal-cap formulas, the mixed case, and exact denominators. This is a supplementary sanity check, not an exhaustive step needed in the proof.


# Uniform true-free-cap endpoint lemma for five lower-one windows

**Scoped paper theorem.** Fix an actually attainable joint L/U side-order block of a true width-six \(\Delta\le9\) parent. Let five marks have actual lower1 and the sixth ordinary A actual lower0. Among the five specials, \(k\in\{1,\dots,5\}\) named marks F have a common upper cap \(q\in\{2,3\}\); the other \(f=5-k\) named marks S have cap1. Then for every literal reference of the six labels the original five unit backward probabilities have exact minimum
\[
\boxed{\quad 2+\frac{9-k}{2(8-k+q)}\quad}.
\]
This is one common exact mechanism, not aggregate source-row counts or a separate proof audit of each newly implied cap pattern.

## Original joint completions

The first actual upper \(y_0\) has a marked predecessor and all five specials miss it, so unique ordinary A must have cap0 and \(X<A<y_0\), where X is genuine last lower. Strip the forced earlier L chain, all below the marks and therefore all uppers. The cap-q marks certify that \(y_0,\dots,y_{q-1}\) are genuine incomparable uppers. If \(y_q\) exists, all marked and retained exterior labels precede it, so remove the forced chain beginning at actual \(y_q\); if not, no fictitious upper or slot is introduced. The remaining \(k\) F labels are physically isolated, and every S has upper cap1. Removing precisely those F leaves a true base with:
- \(f+3\) live labels, a three-chain \(X<A<y_0\) shuffled with the \(f\) freely ordered S;
- \(q-1\) forced final base upper labels \(y_1,\ldots,y_{q-1}\).

With \(n=f+q+2=7-k+q\) base letters, there are \((f+3)!/3!\) base words. Inserting the \(k\) **named** free marks one at a time in any fixed order gives \((n+1)^{\overline k}=(n+1)(n+2)\cdots(n+k)\) joint completions per base; reverse deletion proves the bijection. The optional gap after \(y_{q-1}\) is before the original forced suffix if that suffix is nonempty. Thus the original block mass is
\[
N=\frac{(f+3)!}{3!}(8-k+q)^{\overline k}>0
\]
and the base-word distribution is uniform **because** every base word has the same original multiplicity. The marginal original gap for each named F is uniform among \(n+1\) gaps by placing that named F first; their joint base gap choices need not be independent.

## Exact original five-edge path

Reverse the \(f+3\) live base letters and exchange X and \(y_0\). This preserves the legal three-chain and fixes the names A and each S, taking their rank \(j\) to \(f+4-j\). Thus all old marked labels have expected base rank \((f+4)/2=(9-k)/2\). It reverses the A/S relative order, and the S/S comparisons are half by permutation. The constant original joint multiplicity leaves these comparisons unaffected. An old letter of rank j has exactly j earlier marginal F gaps, so for every old marked i and every named F,
\[
p=\Pr(F<i)=\frac{\mathbb E\operatorname{rank}(i)}{n+1}
 =\frac{9-k}{2(8-k+q)}.
\]
The F/F comparisons are half by their literal free-label exchange in the clipped block. Thus the centered inverse \(\Pr(j<i)-1/2\) of any literal edge \(i\to j\) is exactly \(g(j)-g(i)\), with \(g=0\) on the old marked labels and \(g=p-1/2<0\) on F. There is no triangle residual. Every fixed reference \(z\) gives \(5/2+g(z_6)-g(z_1)\); minimum \(2+p\) is attained by starting in the old class and ending in F, both nonempty.

**Boundary \(k=5\).** No S need exist. The live base is precisely \(X,A,y_0\) and A has deterministic rank 2; reversal with the swap is still legal. The joint mass is nonzero: \(5^{\overline5}=15120\) for q2 and \(6^{\overline5}=30240\) for q3. The endpoint minima are respectively \(12/5\) and \(7/3\), with no reference to a nonexistent cap1 anchor. In the latter case all five special labels are original twins, by the argument below.

**Original twins require their own guard.** When q3 and \(k\ge2\), each of the chosen F has the five other marked peers, X, and actual \(y_0,y_1,y_2\) as nine distinct original incomparables. Its budget is saturated. Outside a chosen pair the incomparable sets coincide, and all other original L/U orientations are fixed by original side membership. Hence any two such F have the same original strict downsets and upsets; their unrestricted swap gives original probability \(1/2\) even if other actual side-order blocks are unproved. At q2 the eight forced incomparables leave genuine slack; conditional free-label exchange is not an original twin proof. The physical absence-of-twins at k3 is shown in d9-w352-width6-five-lower-active-11111-upper11222-paper.md, not extrapolated to every q2 parent.

As for the detailed recorded cap cases, parent use of the backward-sum part requires compatible bounds for every relevant actual jointly attainable \((\lambda,\upsilon)\) block, with their original extension-count masses and the same fixed literal global reference. A single saturated block offers the separate original twin route; a single unsaturated block does not settle the parent.


---

# Width six, five actual unit lower windows and true upper caps (1,1,1,2,2)

**Paper proof, independently checked.** In an actual joint L/U side-order block of a width-six \(\Delta\le9\) parent, three marked labels S have true windows \((1,1)\), two named labels C,D have true \((1,2)\), and the sole ordinary A has true lower0. Every fixed literal reference has original five-backward-probability sum at least
\[
39/16=5/3+37/48.
\]
This is the exact minimum in the stated real block. C and D are jointly free only after stripping literal forced ends; their original base-slot choices are **not independent**.

## 1. Actual forced ends and joint slot bijection

The true first upper \(y_0\) has a marked predecessor and none of the five specials can be that predecessor, so \(A<y_0\). Since A is actual lower0, \(X<A<y_0\), with X the true last lower. Every earlier joint-ordered L label is below all marked labels and hence all upper labels; strip this common forced beginning. The true cap2's guarantee \(y_0,y_1\) are actual uppers. If there is a \(y_2\), all six marks and the retained lower/upper prefix precede it. Thus \(y_2\) and subsequent U comprise a forced tail and can be stripped. If there is no such upper, no padding is needed to supply a fake slot.

The remaining true block is the chain \(X<A<y_0<y_1\), three S labels incomparable with one another and with \(X,A,y_0\) but below \(y_1\), and two completely free labels C,D: they miss X and both retained upper labels, and are in the marked antichain. The visible constraints are exact since all U already follow X via A.

Delete both free labels. The first six letters of a seven-letter base are a three-chain \(X<A<y_0\) plus three free S, and \(y_1\) is the forced last base letter. There are \(6!/3!=120\) base words. For any such fixed literal base word, insert C into one of its eight true gaps, then D into one of the nine true gaps of the result. Each choice gives one original extension; delete D then C to invert. Therefore there are exactly **72** original joint insertions per base word, and \(N=8640\). Equivalently there are 56 labelled distinct-base-gap choices and \(8(2)=16\) same-base-gap choices with both relative orders. Thus the same-base-gap event has probability \(16/72=2/9\), not \(1/8\) as under independently picking original gaps. For each named one of C,D its marginal gap is nevertheless uniform among all eight, because the other has precisely nine insertions after the first; the same applies starting with D. The optional last gap is just after actual \(y_1\) and, when applicable, before the forced original \(y_2\).

## 2. Same rank and exact original inverse path

Reverse the first six base letters and exchange X and \(y_0\), fixing A and each named S. The result is an involution of the true base words preserving its fixed chain and moving the rank of A or S from \(j\) to \(7-j\). Thus each of those old marked labels has mean rank \(7/2\). This reversal also gives probability half for A versus any S, and the literal S permutation gives half among S pairs. Since the 72 joint completions are constant, these original old pair probabilities are unchanged.

For either free marked label \(F\in\{C,D\}\) and old marked label i of rank j, exactly j of its eight marginal slots are earlier; hence
\[
\Pr(F<A)=\Pr(F<S)=(7/2)/8=7/16.
\]
By exchange of the two actual free labels, \(\Pr(C<D)=1/2\). For example the raw original counts (in convention \(H_{ij}=\#\{j<i\}\)) \(H_{SC},H_{SA},H_{CA},H_{CD}\) are \(3780,4320,4860,4320\), over the same 8640. Thus with \(g(A)=g(S)=0\) and \(g(C)=g(D)=-1/16\), every literal centered inverse is exactly \(g(j)-g(i)\). The same fixed five-edge path sums to \(5/2+g(z_6)-g(z_1)\), with exact minimum \(39/16\), e.g. first an old marked vertex and last one of C,D. Equal-rank collapse does not require independent gap choices or any residual sign table.

## 3. Real control and scope

Real width-six, degree-9 original masks \((0,0,0,3,2,2,3,2,7,263,831,2047,4095)\). Lower labels are \(0,1,2\), S=3–5, C=6,D=7,A=8, U=9–12. Fix actual L word \(0<1<2\) and the existing U order; resulting masks \((0,1,3,3,3,3,3,3,7,263,831,2047,4095)\) have width6 and max degree8, within the original degree bound. A separate labelled-ideal recursion yields fixed \(N=8640\), exact minimum raw five-edge count \(21060\) (e.g. reference \(3,4,5,6,8,7\)). The original \(P(C<D)=18520/41566\ne1/2\), so conditional free-label exchangeability is not a claim of original twins. This check is not a premise of the paper proof.

Average only if all actually required joint side-order blocks are covered by compatible bounds; preserve their original labelled counts and the same literal global reference. The proof is scoped to these five actual window types and does not identify any other cap geometry.


---

# Width six, five actual unit lower windows and true upper caps (1,1,1,2,3)

**Paper proof, independently checked.** In an actual joint L/U side-order block of a width-six \(\Delta\le9\) parent, three marked S have true \((1,1)\), C has true \((1,2)\), D has true \((1,3)\), and the lone ordinary A has true lower0. Then in every fixed literal reference the original five backward probabilities sum to at least
\[
191/80=5/3+173/240.
\]
This is the exact minimum for the displayed block geometry. Unlike the two equal cap2 marks, the unequal marks have **different** marginal slot laws and one genuine nonzero triangle residual.

## 1. Clip only true forced ends

The first real upper \(y_0\) has an actual marked predecessor. All five specials miss it, so the unique ordinary A has cap0 and \(X<A<y_0\), where X is the true last L label. All earlier fixed-side L points are below every mark and hence every upper, a genuine forced prefix. The true cap3 of D guarantees actual \(y_0,y_1,y_2\). If \(y_3\) exists, all old marked, lower and retained upper points precede it, so \(y_3\) and later uppers form a forced tail. Strip these two actual chains. No cap is attributed to a padding label.

The remaining comparabilities are exactly the chain \(X<A<y_0<y_1<y_2\); three S below \(y_1\), incomparable with each other and with \(X,A,y_0\); C below \(y_2\), incomparable with every other retained label except \(y_2\); and D completely isolated. In particular C's missed \(y_0,y_1\) do **not** remove its true constraint \(C<y_2\). All retained U already follow X, so no extra lower/upper bridge is lost.

## 2. Exact joint original positions

Delete C and D. An eight-letter base word consists of a first six-letter shuffle of the three-chain \(X<A<y_0\) and the three S, followed by \(y_1,y_2\). There are \(6!/3!=120\) such labelled words. Insert C first into one of **eight** gaps before \(y_2\) (out of nine base gaps), then insert D freely into any of the **ten** gaps of the resulting nine-letter word. The final gap is after genuine \(y_2\), before any forced original \(y_3\). Deleting D then C inverts the construction, and each base word has exactly \(80\) original completions. Thus the base is uniformly induced by the original law, with total \(N=9600\). D's marginal gap on the base is **not uniform**: each of the eight earlier base gaps receives probability \(9/80\), because its expected D-slot count after C insertion is \(1+1/8\) out of ten. The one terminal base gap receives probability \(1/10\), as C never doubled it. These probabilities sum to one.

Reversal of the first six base positions followed by exchanging X and \(y_0\) preserves the base words, fixes each labelled S and A, interchanges their order, and changes their ranks \(j\) into \(7-j\). They therefore have mean rank \(7/2\); S–S and S–A are all half in either direction. For an old marked label i at rank \(j\le6\), the exact original probabilities given the base are
\[
\Pr(C<i\mid\text{base})=j/8,\qquad
\Pr(D<i\mid\text{base})=(j+\Pr(C<i\mid\text{base}))/10=9j/80.
\]
The second equality counts the real j earlier D-gaps plus one if C was inserted before i. Averaging gives \(\Pr(C<i)=7/16\), \(\Pr(D<i)=63/160\). C's rank in the nine-letter word is uniform on \(1,\dots,8\) since each C gap yields ten original completions; hence \(\Pr(D<C)=(9/2)/10=9/20\). The genuine unequal-slot tilt remains visible in this last comparison.

## 3. One true residual edge; exact original bound

For the centered backward probability \(\delta(i,j)=\Pr(j<i)-1/2\), set \(g(i)=0\) on old marked labels A,S, \(g(C)=-1/16\), \(g(D)=-17/160\). All edges except the unordered C,D edge are exactly the potential difference \(g(j)-g(i)\). For the literal edge C→D, \(\delta(C,D)=9/20-1/2=-8/160\), whereas \(g(D)-g(C)=-7/160\); the residual is **\(-1/160\)**. The reversed edge has opposite residual. Thus the path's potential part is at worst \(-17/160\) and its actual residual at worst \(-1/160\), since C,D each occur once. So every original equally weighted reference path sums to at least \(5/2-18/160=191/80\). A reference starting at an old marked vertex and ending in \(C,D\), consecutively in that order, attains both losses. The C,D residual cannot be dropped by pretending either equal caps or independent base slot choices.

## 4. Genuine endpoint and scope

Real width-six degree-9 original masks \((0,0,0,3,2,2,2,3,7,263,831,1919,4095)\); \(L=0,1,2\), S=3–5, C=6,D=7,A=8, U=9–12. Fix actual L word \(0<1<2\) and already ordered U. The induced mask vector \((0,1,3,3,3,3,3,3,7,263,831,1919,4095)\) is width6 Δ9 and has fixed-block \(N=9600\), raw pair hits \((H_{SC},H_{SD},H_{SA},H_{CD},H_{CA},H_{DA})=(4200,3780,4800,4320,5400,5820)\) and exact min raw \(22920\) (reference \(3,4,5,8,6,7\)), verified by separate labelled ideal recursion. The physical test is not a proof premise.

Apply the same literal global reference and original joint block masses when all actual relevant side-order blocks have compatible bounds. This result asserts only the stated five-active cap geometry, not other hats, five-active generality or whole width six.


---

# Independent combined paper PASS: five true lower1, upper11122 or11123
Reviewed d9-w352-width6-five-lower-active-11111-upper11122-paper.md and d9-w352-width6-five-lower-active-11111-upper11123-paper.md. Theorems and fixed-block numbers PASS; the latter draft's unrestricted parent fixture needs the one-mask correction below. This does not change its true fixed block or de-tabulation.

In the actual joint fixed L/U, all five positive caps omit first actual U; only ordinary A is its actual mark predecessor. Since A has lower0, X<A<y0. Forced original lower prefix and U from y_d onward can be stripped, where d=maximum true cap of named D (2 or3), keeping actual y0,…,y_{d−1} and no synthetic misses. Three true cap1 specials are free relative to X,A,y0, but below y1; C has cap2, D cap d. After deleting actual C,D, exactly 120 base words: first six consist of chain X<A<y0 and three freely permuted named S, then actual upper tail y1,…,y_{d−1}. First-six reversal and exchange of X,y0 fixes A/S labels and reflects ranks to 7−j, so all those marks average rank 7/2; old marked comparisons half. Their original law remains uniform by the following constant ORIGINAL completion multiplicity.

Insert the true named C first into its eight base gaps (if d3 these exclude the terminal gap after actual y2 since C<y2; if d2 all eight allowed), then actual free D into any of s=d+7 actual gaps, including the final one before any restored forced original U tail. The order is invertible by deleting D and then C, giving 8s exact joint completions per base. This is not two independent gap draws: for d2 the same-base-gap mass is 16/72=2/9 rather than 1/8; for d3 the earlier base-D-gap masses are 9/80 each, terminal 1/10. In a base word, an old marked label of rank j gives P(C<i)=j/8, P(D<i)=(j+j/8)/s because C before i supplies precisely one extra D gap. The 8 possible C ranks are equiprobable, so P(D<C)=(9/2)/s. Thus P(C<i)=7/16, P(D<i)=63/(16s) on the original whole block. Counts use the same true denominator 120·8s (8640 or9600), without changing weights or redrawing its true side words.

Set old g=0, g(C)=−1/16, g(D)=63/(16s)−1/2. All centered edges except CD are exact potential differences; on actual C→D the signed residual equals (9−s)/(16s) (zero for equal caps, −1/160 for unequal, opposite sign on reversal). Each reference contains at most one such edge. Potential loss and residual loss can both be attained on the SAME reference: put a literal old mark first and finish with C,D consecutively (with d2 residual zero). Thus exact minimum 2+(72−s)/(16s)=39/16 (d2) or191/80 (d3). This is a mechanism for the two specified true window types, not a result for other caps, whole width6 or unmatched conditional blocks.

Independent whole-label arithmetic: [{"p":[0,0,0,3,2,2,3,2,7,263,831,2047,4095],"N":41566,"HCD":18520,"HSC":17888,"HSD":20494,"HSA":24124,"HDC":23046,"HCA":26514,"HDA":23508,"T":97804,"wd":6,"delta":9},{"p":[0,1,3,3,3,3,3,3,7,263,831,2047,4095],"N":8640,"HCD":4320,"HSC":3780,"HSD":3780,"HSA":4320,"HDC":4320,"HCA":4860,"HDA":4860,"T":21060,"wd":6,"delta":8},{"p":[0,0,0,3,2,2,3,2,7,263,831,1919,4095],"N":46046,"HCD":23000,"HSC":19816,"HSD":20494,"HSA":26736,"HDC":23046,"HCA":29382,"HDA":27988,"T":108102,"wd":6,"delta":10},{"p":[0,1,3,3,3,3,3,3,7,263,831,1919,4095],"N":9600,"HCD":5280,"HSC":4200,"HSD":3780,"HSA":4800,"HDC":4320,"HCA":5400,"HDA":5820,"T":22920,"wd":6,"delta":9}]. Here output HCD is the forward P-count C<D; HDC is author inverse H_CD. In d2 both author parent and conditional fixture are physical. In d3 the author's originally printed mask2 for D yields unrestricted Δ10 (the fixed true side-order block nevertheless has Δ9 and the declared exact original conditional moments). Keep the same physical construction but add original 0<D, i.e. change D's mask2 to mask3, which is already implied by the displayed conditioning on actual L. This repairs unrestricted physical validity and leaves every fixed-block relation, comparison and minimum exactly unchanged. Independent corrected parent: {"p":[0,0,0,3,2,2,3,3,7,263,831,1919,4095],"d":[4,2,7,7,8,8,8,9,5,5,2,1,0],"wd":6,"N":41520}. No numerical success for an out-of-bound parent is needed by either proof. No other cap audited.

Read-back update: the author path currently has exact prefix (0,0,0,3,2,2,2,3,7,...), differing from the initial vector read during this audit. This is the author's legal unrestricted parent, not the alternate valid correction listed above. Independent current-author replay gives {"p":[0,0,0,3,2,2,2,3,7,263,831,1919,4095],"wd":6,"delta":9,"N":46732}; it leaves the conditioned block unchanged, so no outstanding fixture correction remains.

---

# Width six, five actual lower-one windows and true upper caps (1,1,2,2,2)

**Paper proof, independently checked.** In an actual joint L/U block of a width-six degree-9 parent, two named S have true windows \((1,1)\), three distinct F have true windows \((1,2)\), and the lone ordinary A has true lower0. The original five backward probabilities along any fixed literal reference sum to at least
\[
17/7=5/3+16/21,
\]
with this exact minimum attained. The three free marks do not require any original-poset twin among them: a physical control below has **no** original twin pair at all.

## 1. Actual clipping and three-label joint law

The first actual U, \(y_0\), must have a marked predecessor, and all five specials miss it. Thus the lone A has cap0 and \(X<A<y_0\) for true last L label X. Every earlier L in the true conditioned order is below all marks and hence every U, a forced prefix. The cap2s guarantee that \(y_0,y_1\) are true uppers. If an actual \(y_2\) exists, every mark and other retained point lies below it and all subsequent U; that suffix is forced. Strip only these actual forced chains. No padding is required if the original U ends with \(y_1\).

Removing the three cap2 marks from the remaining block gives a six-letter base: five live letters \(X,A,y_0,S,S'\) subject only to \(X<A<y_0\), then forced \(y_1\). The cap2 marks are each completely free in this retained block: they miss X and both retained upper labels, and are incomparable with all other marked labels. There are \(5!/3!=20\) literal base words. For each, insert the three named F in any fixed order of their names into successive true gap sets of sizes \(7,8,9\). Reverse deletion gives a bijection, so the true number of joint completions is \(504\) per base, total \(N=10080\). The last retained gap really precedes the forced suffix if there is one. The three marginal base-gap laws are uniform because, whichever F is inserted first, each of its seven slots permits the same \(8\cdot9\) other completions. They are **not** three independent draws from seven slots.

More generally, after a legitimate clipping yielding \(n\) base letters and \(m\) mutually free named marks, a fixed base word has \((n+m)!/n!\) original joint completions and uniform one-mark marginal among \(n+1\) base slots. This is an integer bijection via reverse deletion. In the present scope of five unit-lower specials with \(s=5-m\) cap1 marks, \(m\ge1\) equal cap-q free marks, q in \(\{2,3\}\), and A lower0, one has \(s+3\) live base letters, \(q-1\) forced upper-tail letters in the base, and mean old marked rank \((s+4)/2\) by reflection below. This gives marginal old-pair probability \((s+4)/(2(s+q+3))\). This formula requires the genuinely free marks after clipping; unequal deadlines or retained dependencies are not covered.

## 2. Exact original expectation ranks and endpoint telescope

Reverse the first five base letters and interchange X and \(y_0\), fixing labelled A,S,S'. This is a base-word involution sending their old ranks \(j\) to \(6-j\), hence mean rank three. It also reverses A versus each S, giving half; S versus S' is half by exchangeability. The constant original completion multiplicity preserves old comparisons. For any named F and old mark i of rank j, exactly j of its seven true marginal slots precede i, yielding \(P(F<i)=3/7\). Each pair of F is half by the literal free-label transposition **in this fixed block**. For example the exact original counts \((H_{SF},H_{SA},H_{FA},H_{FF'})\), in convention \(H_{ij}=\#(j<i)\), are \((4320,5040,5760,5040)\) over 10080.

For the original centered inverse \(\delta(i,j)=P(j<i)-1/2\), set \(g(S)=g(A)=0\) and \(g(F)=-1/14\) for every F. Each literal edge has \(\delta(i,j)=g(j)-g(i)\). Thus the original five actual adjacencies always sum to \(5/2+g(z_6)-g(z_1)\), with exact minimum \(5/2-1/14=17/7\) when first an old marked label and last a free one. No selected per-phase witness or full reference scan.

## 3. Degree slack does not force any original twin

Each cap2 F has eight compulsory original incomparables: the other five marked labels, X, and the two actual first uppers. It can still have one additional original incomparable hidden by the side-order conditioning. Two cap2 marks would be original twins if their original extra incomparable sets also agree (both empty or the same single hidden label), because the other labels' original orientations are pinned by their L/U side. But degree9 does not force agreement, even for three such marks.

A real width-six degree-9, original-no-twins mask tuple is
\[
(0,0,0,0,0,12,9,14,13,11,31,1055,3199,8191).
\]
Labels \(0,1,2,3,4\) form L, with X=4; S=5,6, free F=7,8,9, A=10, and U=11,12,13. Each F misses a different original earlier L label, respectively 0,1,2, and each is above 3. They have distinct original strict downsets. All five L labels have distinct sets of special successors, distinguishing those with equal empty downsets; the marked lower predecessor masks are pairwise different, and the upper labels form a chain with marked predecessors. Hence no original pair shares both strict downset and strict upset. Width is six: all six marks are an antichain; any antichain using U has at most one U and at most five marks, no L; one using A has no L. Among other antichains with marks and L, a chosen special excludes label3; each cap2 special misses only one of \(0,1,2\); the common missed subset shrinks to empty when all five specials are chosen. These bounds give at most six; if only S marks are chosen at most two of \(0,1,2\) may join together with X. Degree9 is read from original masks and is attained by each F and X.

Fix actual L word \(0<1<2<3<4\) and the already ordered U triple. The induced masks \((0,1,3,7,15,15,15,15,15,15,31,1055,3199,8191)\) have width6 degree8 and precisely the geometry above. The physical fixed block has \(N=10080\) and exact min raw H24480 (e.g. \(5,6,7,8,10,9\)), verified by a separate labelled-ideal recursion; the original parent has \(900328\) extensions. No claim is made that original absence of twins rules out accidental original half comparisons. This physical test does not enter the path proof.

To combine with other blocks, use their actual joint original masses and the same literal global reference, requiring compatible coverage of all relevant blocks. The block theorem does not assert whole width six or any neighboring fixed-window geometry.


---

# Width six, five actual unit lower windows and true upper caps (1,1,1,3,3)

**Paper proof, independently checked.** Fix an actual joint L/U side-order pair of a width-six \(\Delta\le9\) parent, with three marked specials S of true window \((1,1)\), two named C,D of true window \((1,3)\), and the lone ordinary A of true lower0. There are two separate conclusions:
1. The original fixed-block unit five-edge backward sum is at least \(43/18=5/3+13/18\) on every literal reference, with this exact minimum attained.
2. Already the existence of one such actual block in a parent forces C,D to be **original-poset twins**, so their original comparison probability is \(1/2\), without coverage of the parent's other blocks. No physical non-twin example of these two marks can exist under the stated true degree guard.

## 1. True clipping and joint equal-cap formula

The first actual upper \(y_0\) must have a marked predecessor; every special misses it, so \(X<A<y_0\) for true final lower X. Earlier ordered L labels are below all marks and hence all true uppers, so strip them as the forced initial chain. Cap3 requires the actual \(y_0,y_1,y_2\) incomparable with both C and D. If an upper \(y_3\) exists, every marked and retained exterior label precedes it, and \(y_3\) and later U form the forced terminal chain. Strip that chain if it is present; the argument never requires a fake fourth upper label.

The true retained block has chain \(X<A<y_0<y_1<y_2\), three S below \(y_1\) and otherwise free relative to each other and \(X,A,y_0\), and C,D isolated. Delete both named free marks. The eight-letter base consists of a first-six-word shuffle of \(X<A<y_0\) and the three S, followed by \(y_1,y_2\). It has \(6!/3!=120\) words. Insert C into one of its nine actual slots, then D into one of the ten slots of the resulting word. This gives \(90\) original joint completions per base, by deletion in reverse order; the final slots are before any forced suffix removed. In particular \(N=10800\). Each named free mark has uniform marginal **nine** base gaps by inserting that mark first, but the joint base-gap choices are not independent. Neither equal cap imposes a restriction \(C<y_2\) or \(D<y_2\).

The underlying equal-cap formula is as follows: for two such free cap-q marks, \(q\in\{2,3\}\), with the other three specials cap1, there are \(q\) actual upper points below the forced tail and \(q-1\) forced last base letters after the common six-letter live shuffle. The base has \(q+5\) letters, so the original joint slot count is \((q+6)(q+7)\), and each named free mark is marginally uniform among \(q+6\) base slots. This is a common formula for this specific equal-cap family, not an extrapolation to unequal-caps or to unstripped posets.

## 2. Original rank reflection and exact path bound

Reverse the first six base letters and interchange X and \(y_0\). This is an involution preserving the base words, fixing each named S and A and sending their ranks \(j\) to \(7-j\). Their mean rank is \(7/2\); the literal A–S and S–S comparisons are each half, by reversal or S permutation respectively. Constant original joint completion multiplicity preserves the base law for these comparisons.

For either free mark F and old mark i of rank j, j of F's \(q+6\) marginal slots are earlier. Hence for q3, \(\Pr(F<i)=7/18\), and \(\Pr(C<D)=1/2\) by exchangeability. Write \(g(A)=g(S)=0,\ g(C)=g(D)=-1/9\); then every centered original inverse \(\delta(i,j)=\Pr(j<i)-1/2\) equals \(g(j)-g(i)\). Therefore the five actual adjacencies in any single fixed reference sum to \(5/2+g(z_6)-g(z_1)\), with min \(43/18\) when the first mark is old and the last free. The equal-cap endpoint formula is \(2+7/[2(q+6)]\), consistent with the separately proved q2 value without recomputing that row.

## 3. Original twin, and a physical control separating the two meanings

The five other marked labels, the true last lower X and the true first three upper labels are nine distinct original incomparables for each of C,D. Indeed the fixed side-order augmentation cannot remove original comparabilities, and the listed points are genuinely incomparable in the block. Degree 9 exhausts all original incomparables. Outside C,D the resulting incomparable sets are identical. All other original L points must be below both marks, and all other original U points above both, since the original partition by side of the maximum antichain forbids the opposite direction. This pins identical strict original downsets and upsets, not just identical conditional windows. Their transposition is an unrestricted original-poset automorphism, forcing an exact half independently of the block-average argument. An equal-cap but unsaturated original non-twin control does not transfer to these two labels.

A real width-six degree-9 original mask tuple is \((0,0,0,3,2,2,3,3,7,263,831,1855,4095)\): lower \(0,1,2\), S=3–5, C=6,D=7,A=8, U=9–12. Fix true lower word \(0<1<2\) and existing U order to obtain \((0,1,3,3,3,3,3,3,7,263,831,1855,4095)\), also width6 Δ9. The fixed block has \(N=10800\), \((H_{SC},H_{SA},H_{CA},H_{CD})=(4200,5400,6600,5400)\) in convention \(H_{ij}=\#(j<i)\), and minimum raw original backward counts \(25800\) (literal reference \(3,4,5,6,8,7\)). In the full parent \(P(C<D)=23624/47248=1/2\) exactly, but the equal-window cap1 pair 3,4 has \(P(3<4)=21168/47248\ne1/2\). Thus one may still physically refute an unqualified all-type original twin inference, just not for the saturating C,D pair. Original labelled-ideal arithmetic independently checks this one control, not used as a theorem premise.

For any attempted averaging of the fixed-block path estimate, other blocks retain their actual joint original masses and need compatible bounds on the same global reference. The original twin conclusion above does not need such averaging. Scope here is this single cap shape.


## Exact labelled checks

```python
"""Exact labelled linear-extension sanity checks; not the general paper proof."""
from itertools import permutations
from math import factorial, prod
from fractions import Fraction
from functools import lru_cache

def moments(cap):
    # Marks 0..4 all miss X; A=5, X=6; y0,... genuine follow A.
    p=[0]*7+[(1<<5)|(1<<6)|sum(1<<i for i,j in enumerate(cap) if j<=k)|sum(1<<(7+i) for i in range(k)) for k in range(max(cap))]
    p[5]=1<<6
    n=len(p); m=(1<<n)-1
    @lru_cache(None)
    def tail(s):
        return 1 if s==m else sum(tail(s|1<<i) for i,r in enumerate(p) if not s>>i&1 and r&s==r)
    N=tail(0); F={0:1}; H=[[0]*6 for i in range(6)]
    for s in range(m):
        if s not in F:continue
        for j,r in enumerate(p):
            if s>>j&1 or r&s!=r:continue
            t=s|1<<j
            F[t]=F.get(t,0)+F[s]
            if j<6:
                for i in range(6):
                    if s>>i&1:H[i][j]+=F[s]*tail(t)
    assert F[m]==N and all(H[i][j]+H[j][i]==N for i in range(6) for j in range(i))
    z=min(sum(H[j][i] for i,j in zip(w,w[1:])) for w in permutations(range(6)))
    return N,Fraction(z,N),H

for q in (2,3):
    for k in range(1,6):
        f=5-k; a=8-k+q; cap=[1]*f+[q]*k
        N,z,H=moments(cap)
        assert N==factorial(f+3)//6*prod(range(a,a+k))
        assert z==2+Fraction(9-k,2*a)
        print(q,k,N,str(z))
N,z,H=moments([1,1,1,2,3])
assert (N,z)==(9600,Fraction(191,80))
assert all(Fraction(H[3][i],N)==Fraction(7,16) and Fraction(H[4][i],N)==Fraction(63,160) for i in (0,1,2,5))
assert Fraction(H[4][3],N)==Fraction(9,20)
print("mixed",N,str(z))
```
