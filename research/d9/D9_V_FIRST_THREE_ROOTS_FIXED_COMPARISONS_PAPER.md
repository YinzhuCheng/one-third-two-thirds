# Three roots with different predecessors: one fixed comparison inequality

**Scope and claim.** Let P be a finite poset of maximum incomparability degree at most nine. Let actual true K_v=P\U(v) consist of heads a,b,u,v and roof H. The only minima of P are a,b; D(u)=D(v)={a}. The three and only actual minima of H are W,S,R with complete strict predecessor sets D(W)={a,b}, D(S)={a,u}, D(R)={a,b,u}. Each true nonroot in H is above both b,u. Every true exterior of K_v is above v. Fix the original reference a<b<u<v<W<S<R; our comparison names/orientations are fixed in this reference and do not depend on any true retained order. Put
 I=( [u<b], [v<u], [W<v], [S<W], [R<S] ), w=(2,12,8,6,3).
Then the raw signed sum Σ_extensions(3 w·I−31) is strictly positive. In particular at least one original reference direction is not strictly >2/3. Under the original strong-majority-path argument this gives the desired contradiction, with no need to impose a separate P(b<a)<1/3 in the inequality. The structural proof does not use width beyond the stated true entrance. The mathematical proof was independently audited. Source-side upgrades require the separate implication that the original entrance forces all nonroots above both b and u; the theorem does not assume this for any broader source bank.

**True carrier.** Delete the seven marked names a,b,u,v,W,S,R and hold the actual literal remaining word τ. All τ-labels are genuinely above a. All actual predecessors of the six marked names other than a are displayed. Their faithful insertions therefore come with the true partial order on the seven-name core and initial cutoff c_i, the rank of earliest actual τ-successor, or |τ|+1 if none. Physical gaps below that cutoff are 0 through c_i−1; every legitimate same-gap core order counts separately. We distinguish the true whole order of the original poset from this exact disjoint partition. Since v is incomparable with b,u and every roof, |H|≤7; hence only at most four roof names are in τ, and c_v≤5. W is already incomparable with u,v,S,R and S with b,v,W,R, so c_W,c_S≤6. R is incomparable with v,W,S so c_R≤7. Each earlier τ item before its true cutoff is actual incomparable, as there is no undisplayed predecessor of the marked labels. Also c_W≥c_b, c_S≥c_u, c_R≥max(c_b,c_u). If τ begins with an exterior, c_v=1. Otherwise τ begins with a genuine nonroot roof, c_b=c_u=1 and some true W,S,R predecessor forces its own cutoff to 1. An empty τ gives c_i=1 for all.

## Eliminate genuine late b,u when the first τ-label is exterior

If c_v=1 and u is in a positive gap, then v<u. Its score contribution 24 pays the possible −(2+8+6+3)=−19 pointwise, so we may restrict to u in gap0 in a nonnegative subpartition. Keeping this restriction, all true positive-gap b insertions likewise have positive aggregate; here are explicit counts.

Fix b in a positive physical gap and W in one at or after it (b<W), and consider R's honest positions after b. If S is in gap0, u,v,S have genuinely three orders respecting u<S. Their V average centered value is zero; U=1, W<v false, S<W true and R<S false. Thus S initial gives normalized reserve 15/2 for each fixed b,W,R, when dividing by the two available initial orders of u,v in the S-late terms; we may keep only 3/2. If S is positive, U is true, V averages 1/2 and W<v false, yielding base 2. Its other exact raw normalized value is 9(2[S<W]+[R<S]−1). So each true S place before W gives ≥11; its only negative places W<S<R give −7; after both W,R gives +2. If c_S=1 only the positive initial reserve occurs.

If W is in actual positive gap g≥2 and the negative S places exist, S's prefix contains all positions before W. There are at least g+1≥3 good positions (b lies before W and supplies an extra split). There are at most 6−g≤4 negative positions: no root except R is between W and R in this held word, and S's last positive gap is ≤5. Hence those actual b,W,R placements already have nonnegative signed sum.

The only remaining possibility has b and W both in positive gap1. For any genuine R cutoff (once it is possible to place R after b), two legitimate same-gap R positions are between b and W and after W. If R lies before W in this gap, good S places occur and there is no bad place; retain just +11. If R lies after W in gap1, the two good S places before W, one bad, and one afterR give ≥17, plus at least 3/2 (when c_S≥2). If R has actual positive gap r=2,…,6, the two good places and at most r bad positions give ≥47/2−7r. The smallest total over any true initial prefix of r2..6 is −45/2, which is strictly less in magnitude than 11+37/2. (If c_S=1 every S block is positive directly.) Thus every b-late block is positive before imposing c_b=1. Together with the u-late argument, this proves we may restrict both heads b,u to gap0 in the remaining proof. When the first τ-label was a genuine roof, both were already in gap0.

## Common binomial cubic with no per-cutoff sign checking

Now a,b,u are initial. Keep E, the set of v,W,S,R placed in initial gap0. If v cutoff1 it is forced initial; otherwise at least one actual root W,S,R with cutoff1 is forced initial. Every other marked name is independently assignable to positive physical gaps up to its actual cutoff; for names W,S,R their only needed predecessors b/u are already initial. Even if two names tie in a positive physical gap, their order is genuinely part of the extension and is counted via the chronological order of the late names.

For hand verification, the only core constants are (Z_E,M_E) with Z_E counting actual internal orders of {a,b,u}∪E, and M_E=3 times their total weighted internal I value minus 31Z_E (ignore comparisons until both endpoints present). In numeric subset mask e on (v,W,S,R), the constants are:
| e | Z_E | M_E |
|---:|---:|---:|
|0|3|−87|
|1|8|−86|
|2|5|−149|
|3|18|−42|
|4|4|−112|
|5|15|−237|
|6|9|−189|
|7|42|18|
|8|3|−87|
|9|11|−173|
|10|8|−236|
|11|37|−259|
|12|7|−172|
|13|33|−483|
|14|24|−399|
|15|136|380|

These constants concern the lone fixed core, not any catalogue or true outer word. They can also be generated by the short weighted recurrence: for an actual core ideal T, take Z(∅)=1,K(∅)=0. If j is a true minimal eligible addition in the induced core, add Z(T) to Z(T+j) and K(T)+Z(T) times the total w on inverse comparisons (i before j) whose i∈T to K(T+j). At the prescribed label set put M_E=3K−31Z. For example e0 has actual orders abu,aub,bau, sole U hit in aub gives K=2 and M=−87; e1 admits eight orders with U total3 and V total4, giving K=54, M=−86.

For polynomial evaluation, one forced initial label leaves three potential late names with respective allowed positive lengths sorted as x,x+y,x+y+z. Even if some lengths vanish, keep these available labels in the formal triple and let the zero-length factors remove any actual late placement there. For any chosen actual E containing the forced name, and chronological permutation π of the remaining labels, choose a contiguous split of π into the three ordered physical segments of lengths x,y,z. Segment j may contain only labels whose upper bound is at least its end; count k_j names there in their pre-specified order with C(L_j+k_j−1,k_j) ways. This includes same-physical-gap chronological orders exactly once. It also allows two labels with the same deadline; an arbitrary sorting of the tied active names gives zero intervening segment so the true counts do not change. 
The signed weight for that split is M_E+3Z_E times the sum of comparison weights with at least one late endpoint whose orientation is realized by all early preceding all late and the given π. Expand each segment using
 C(L+k−1,k)=Σ_{l=1}^k C(L,l) C(k−1,l−1) for k>0, factor 1 for k=0. Thus the raw score is a cubic in the binomial basis, whose coefficients follow explicitly by multiplying these at most-three-late factors. Neither recursion nor this coefficient expansion inspects full P examples, actual τ rows, or signs of individual cutoff profiles.

For reproducibility the following are coefficient-wise lower envelopes. In the listed order the monomials are
 (1,z,y,yz,C(y,2),x,xz,xy,xyz,x C(y,2),C(x,2),C(x,2)z,C(x,2)y,C(x,3)).
A row for fixed forced W,S,R takes the coefficientwise lower bound across the six formal orders of the other three labels; for forced v the partition distinguishes whether W has shortest allowed length. These envelopes can be read from the core constants and the explicit split formula above by summing contributions separately by the degrees in the three segment lengths. No cutoff values are substituted to determine the coefficients.
| true forced name / length order | 14 lower coefficients in stated basis |
|---|---|
| v, W shortest | 380,18,170,−42,78,529,−37,−119,−86,−100,458,−28,−56,132 |
| v, W not shortest | 380,18,195,−74,50,529,−37,424,−14,116,458,−28,160,132 |
| W | 380,18,170,−42,54,418,−73,−89,−29,−58,110,−58,−71,−39 |
| S | 380,18,195,−46,54,550,−93,−97,−40,−80,292,−80,−64,48 |
| R | 380,74,235,−74,50,562,−94,−94,−60,−66,218,−48,−60,18 |

For instance, if v forced and actual order W,S,R, coefficient of z counts one late R in final segment, with E={v,W,S}. M_E=18 and no new inverse, so it is 18. Coefficient of yz counts late S in second segment and R in third, E={v,W}; M_E=−42, no new inverse, gives −42. Cubic xyz in same order has all of W,S,R late, E={v}, giving −86. With W and S exchanged many terms increase; the min formula explicitly accounts for each possible chronological order through π. These examples illustrate the rule for both signed and positive coefficients.

The physical caps imply x+y+z≤6 and x+y≤5 (among the top two active lengths at least one is a W,S or v length ≤5), and x≤4 when v is not forced. All z-dependence is linear. Drop its positive coefficient on z alone and bound its negative coefficients by replacing z with 6−x−y, to get a convex integer quadratic in y on 0≤y≤5−x. With the generic row represented as
 (380,Z,A,−B,H,C,−D,−E,−F,−G,I,−J,−K,L)
 the quadratic is a(x)y²+b(x)y+c(x), where
 a=H/2+B+(F−G/2)x,
 b=A−H/2+(−E+G/2+D)x+(J−K)C(x,2)−(6−x)(B+Fx),
 c=380+Cx+I C(x,2)+L C(x,3)−(6−x)(Dx+J C(x,2)).
All relevant a(x)>0. Since y≥0, use the uniform square bound \(a y^2+b y+c≥c-\min(b,0)^2/(4a)\). Explicit simplifications for the four rows needing this bound are:
 
| row | a(x) | b(x), plus global real lower bound | c(x) in binomial basis |
|---|---:|---|---|
| v, W shortest | 81+36x | 72x²−492x−121≥−962 | 380+344x+420 C(x,2)+216 C(x,3) |
| W forced | 69 | (45/2)x²−(225/2)x−109≥−250 | 380+53x+24 C(x,2)+135 C(x,3) |
| S forced | 73 | 48x²−166x−108≥−252 | 380+85x+158 C(x,2)+288 C(x,3) |
| R forced | 99+27x | 54x²−247x−234≥−517 | 380+92x+214 C(x,2)+162 C(x,3) |

The b bounds follow by completing their scalar squares. For W or S forced, c≥380 for integer x≥0, already greater than 250²/(4·69) or 252²/(4·73), respectively. For R forced and x≥2, c≥778, a≥153, so 778−517²/(4·153)>0. At x0,x1 its triples (a,b,c) are (99,−234,380),(126,−427,472); either square bound is positive. For v forced and W shortest, x≥3 gives c≥2888,a≥189, hence 2888−962²/(4·189)>0. At x0,1,2 the triples (81,−121,380),(117,−541,724),(153,−817,1488) have positive square bounds. Thus no scalar cutoff signs or integer vertices are scanned.
 
For v forced with W not shortest all needed inequalities follow directly without a vertex table: \(380+195y+50 C(y,2)-74yz≥380−274y+99y²>0\) since z≤6−y; \(529x−37xz≥307x\), \(424xy−14xyz≥340xy\), and \(458 C(x,2)−28z C(x,2)≥290 C(x,2)\). Remaining terms are nonnegative. Thus every genuine reduced retained word has strictly positive sum, which restores to the original law by the earlier nonnegative late-head subpartitions. This is a single fixed signed integer inequality on the true entrance; the small fixed-core moment coefficients followed by symbolic square bounds require no cutoff-profile verification.

## Original source scope in widths four and five

The audited phase-0/mode-0 source begins with raw masks \((0,0,1,1,3,5,7)\) on the displayed names. Each later displayed roof succeeds one of the three roots and both \(b,u\), and at least one of those raw later masks exceeds 37. The fixed original reference on the seven named elements is \(a<b<u<v<W<S<R\); all five counted comparisons are actual incomparable inverses of that reference.

Because \(K_v\) is an ideal, a minimal omitted roof-root would have its true predecessors among the heads and a mask at most 7. A minimal genuine nonroot not above \(u\) can wait only for \(W\) among the three roots; its possible predecessors lie in \(\{a,b,W\}\), with raw mask at most 19. A minimal genuine nonroot not above \(b\) can only wait for \(S\), giving raw mask at most 37 on \(\{a,u,S\}\). These are complete predecessor bounds: any further roof predecessor missing the respective head would contradict minimality. If one of these candidates existed, insert it in a canonical labeling before a displayed mask exceeding 37, keeping the earlier names fixed. All its predecessors are already named and the first altered mask strictly decreases. Thus the actual hypotheses of the proof hold in all legitimate continuations.

The stronger condition really is useful. In the weaker source with raw masks \((0,0,1,1,3,5,7,23)\), append a genuine roof of complete raw mask 37. This is a width-four poset of maximum incomparability degree 7, with total 990 extensions and \(N(b<a)=294\). The added roof is not above \(b\). It is a boundary of the source inference, not a negative-score example.

The narrow source joins exactly **37 new normalized obligations / 38 original aliases in each width**. At the preceding grade, they were all unclassified in width four; in width five, 19 obligations / 20 aliases were structured finite and 18 / 18 were unclassified. No previously paper keys in this narrow join are counted again. The weaker source cohort remains separate.

## Two literal orders on the same three true roots: 17 W4 structured-finite keys

Keep the actual labels \(H=(a,b,u,v,W,S,R)\) and physical masks \((0,0,1,1,3,5,7)\). The earlier paper score is for its own reference only. In the two new orders use the following different fixed scores, with \(\delta(ij)=3N(i\prec j)-Z\) on all restorations of the same true complete exterior word:
\[
\begin{array}{c|l|r}
\text{reference on }H&\text{fixed score}&\min\\
\mathtt{0123465}&Q_A=13\delta(vu)+9\delta(Wv)+7\delta(RW)+4\delta(SR)&72\\
\mathtt{0123546}&Q_B=11\delta(ub)+3\delta(vu)+\delta(Sv)+3\delta(WS)&27 .
\end{array}
\]
Each summand is a true incomparable pair in the original reverse direction of its whole reference. Positivity of these replacements is proved per actual exterior word; no independent strict \(b\)-minority is needed.

**Complete native entrance.** All rows have phase 0/mode 0 and the exact physical prefix \((0,0,1,1,3,5,7,M)\) with \(M>37\). Read the full true \(K_v=P\setminus U(v)\) in the original physical numbering, lexicographically minimizing strict-predecessor masks after the first four, not after permuting labels into the reference. An extra true roof root has complete mask at most 7. Once it is excluded, a minimal roof nonroot missing \(u\) can be above only \(W\) among the three roots and has no further nonroot predecessor (that predecessor would also miss \(u\)); its complete mask is at most 19 on \(\{a,b,W\}\). Analogously, a minimal nonroot missing \(b\) has mask at most 37 on \(\{a,u,S\}\). Each is available before the first displayed \(M>37\), strictly improving the canonical word while keeping genuine earlier names. Thus \(W,S,R\) are exactly the roof roots, and every true roof nonroot in \(K_v\) waits \(b,u\) and some roof root. Points outside \(K_v\) wait \(v\); all points outside \(H\) wait \(a\) by the native entrance. Put the displayed \(M\)-point and every other outside point in the actual exterior word, retaining all true relations.

**Load-bearing structured finite verification.** For the fixed word, \(h_i\) is the number of its letters before its first true successor of \(i\), or the entire length if there is none. All true vectors lie in the envelope
\[
\begin{gathered}
h_a=0,\quad 0\le h_b,h_u\le5,\quad 0\le h_v\le4,\quad
h_b\le h_W\le5,\quad h_u\le h_S\le5,\quad \max(h_b,h_u)\le h_R\le6,\\
h_v>0\ \Longrightarrow\ h_b=h_u=0\ \text{and}\ \min(h_W,h_S,h_R)=0.
\end{gathered}
\]
The caps use the actual head-incomparable budget and cutoff monotonicity on true head edges; \(b,u\) inherit the \(W,S\) caps. For \(h_v>0\), the first exterior is a nonroot inside \(K_v\), giving the extra conditions. No claim every envelope vector is a native continuation.

For each displayed integer vector, set \(m=\max_i h_i\). Count paths from \((\varnothing,0)\) to \((H,m)\) on states \((I,k)\), where \(I\) is the head ideal already used and \(k\) real exterior letters have been used. Append head \(j\notin I\) iff \(D_H(j)\subseteq I\) and \(k\le h_j\); append the next exterior letter at \(k<m\) iff \(\{j:h_j\le k\}\subseteq I\). Beyond \(m\) all head labels must already have been used, conditional on that actual exterior word; later exterior letters need not be true successors of all heads. Count a hit \(i\prec j\) on a head transition adding \(j\) if \(i\in I\), multiplying the forward count by the backward count across the transition. Genuine distinct same-hole orders stay distinct. Exactly **1,988** vectors have \(h_v=0\), **408** have \(h_v>0\); both scores use the resulting **2,396** shared vectors. An independent ideal recurrence reproduced both minima. Do not multiply vector count by alias count, or call this paper.

Actual width-four D9 controls after the seven labels: \((13,159,415,991,2015)\) gives \(h=(0,1,0,0,1,5,3)\), \(Z=1230\) and \(Q_A\) hits \(506,304,316,507\); \((71,199,487,999,2031)\) gives \(h=(0,0,0,4,5,2,0)\), \(Z=1061\) and \(Q_B\) hits \(385,155,577,366\). These attain 72 and 27 in the mathematical domain, not necessarily for each displayed eight-point native prefix or after imposing another majority constraint.

**Exact source join: eight A and nine B, seventeen singleton aliases.** Frozen 085 packet SHA-256 \(\mathtt{31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1}\).

| group | cid/r | flat0 | (M) | full reference | original colex |
|---|---|---:|---:|---|---|
|A|91/3|443|39|`01234657`|`[[10,1],[11,2]]`|
|A|92/2|448|55|`01234657`|`[[5,1],[10,1],[11,2]]`|
|A|93/2|453|71|`01234657`|`[[3,1],[5,1],[10,1],[11,1]]`|
|A|93/3|454|71|`01234675`|`[[10,1],[14,1]]`|
|A|94/2|457|87|`01234657`|`[[1,2],[3,7],[5,6],[10,4],[11,5]]`|
|A|94/3|458|87|`01234675`|`[[13,1]]`|
|A|95/2|461|103|`01234657`|`[[3,1],[5,1],[10,1],[11,1]]`|
|A|96/2|464|119|`01234657`|`[[3,1],[5,1],[10,1],[11,1]]`|
|B|91/4|444|39|`01235467`|`[[1,3],[7,1],[8,4],[10,3],[14,2]]`|
|B|91/5|445|39|`01235476`|`[[1,1],[14,1]]`|
|B|91/6|446|39|`01235746`|`[[1,1],[13,1]]`|
|B|92/3|449|55|`01235467`|`[[1,3],[7,1],[8,4]]`|
|B|92/4|450|55|`01235476`|`[[8,1],[13,1]]`|
|B|93/4|455|71|`01235467`|`[[1,1],[8,1],[10,1]]`|
|B|94/4|459|87|`01235467`|`[[1,1],[8,1],[10,1]]`|
|B|95/3|462|103|`01235467`|`[[1,1],[8,1],[10,1]]`|
|B|96/3|465|119|`01235467`|`[[1,1],[8,1],[10,1]]`|

In numeric-sorted compact outer JSON array plus LF, typed-only / raw group / original-colex group SHA-256 are \(\mathtt{a01b5d07b804819b5d6d893ca22f5af2d67d1876646207a5f8f63f2b7f81cdf2}\) / \(\mathtt{83ca4892fefc45c72df638207316cab984edcdfa364c283fe536cd953b635c32}\) / \(\mathtt{dfbb08acde79d52c470c6f103a70c31c2c3ec3eae4b19fb736af696de526b510}\). Group records contain [tag, aliases]; the raw alias fields are phase/cid/r/full physical masks/literal as array/mode, with the last digest appending the original colex. The remaining 32 source rows of the same seven-mask prefix are not accepted here.

## A six-head witness, with six sharp floors; native paper replacement for the nine B keys

Take the true ideal \(H_6=(a,b,u,v,W,S)\) with complete masks \((0,0,1,1,3,5)\). Every outside point waits \(a\). The genuine first exterior point of a fixed whole exterior word either waits at least one of \(v,W,S\), or waits both \(b,u\). Assume D9. Choose **once in the whole poset** a true minimal point \(X\) in the exterior with \(X\parallel v\). Its complete predecessors lie in \(H_6\); the first-support alternatives and transitivity leave \(D(X)=7,19,23,37,39,55\). Fix a complete true word \(\tau\) after erasing \(H_6,X\). The fixed score
\[
Q=8\delta(ub)+\delta(vu)+3\delta(WS)
\]
has respective sharp totals **21, 189, 201, 216, 51, 114** in this order of witness masks, summed over **all** legal restorations of \(X\) and \(H_6\) into that same \(\tau\). No width or strict-minority assumption in the sign proof beyond these true gates and D9. The conclusion does not assert positivity for each exterior word before erasing \(X\).

### Six-head calculation held at a fixed exterior word

Write \((B,U,V,w,s)\) for the genuine cutoffs of \(b,u,v,W,S\); \(B\le w,\ U\le s,\ B,V\le5,\ U,w,s\le6\). In particular \(V=0\) or \(w=0\) or \(s=0\) or \(B=U=0\). Score on one labelled word is \(24[ub]+3[vu]+9[WS]-12\). Let \(F\) be the total and \(F_0=F(0,0,V,w,s)\). Split according to the early set of \(v,W,S\), and for the late ones allow all genuine tied positions:
\[
\begin{aligned}
F_0={}&105+27w+69s+9V+9(Vs+\min(V,s))\\
&+\sum_{1\le i\le w,\ 1\le j\le s}\bigl(60[i\le j]-12[i\ge j]+(15[i\le j]-12[i\ge j])(V+[i\le V]+[j\le V])\bigr).
\end{aligned}
\]
The two weak inequalities include the two actual orders \(W,S\) at \(i=j\), not two probabilities. Both late with \(v\) early give bare prefix size 8 and scores 60 and \(-12\) in those directions; with all three late there are 3 bare early orders and the actual \(v\)-positions number \(V+[i\le V]+[j\le V]\). The remaining early/one-late constants follow by listing the six-head ideal before the first exterior.

Adding an \(S\)-column \(j\ge3\) increases the sum: if \(w<j\) only positive terms occur, otherwise there are at least three positive orders and at most four negative ones. The constant and \(V\) coefficients are bounded below by \(69+3\cdot60-4\cdot12-4\cdot12\cdot2>0\) and \(9+3\cdot15-4\cdot12>0\). For \(s=0\) the formula is immediately positive. For \(s=1,2\), pair flipped \(i,j\) in \(w\le s\); for \(w>s\) the next \(W\)-column changes the sum by \(27-12\sum_{j\le s}(1+V+[w\le V]+[j\le V])\). It is nonnegative for \(V=0\), nonpositive for \(V>0\), hence only \(w=6\) needs checking in the latter case. The short values are \(291-51V\) at \(s=1\); 363 for \((s,V)=(2,1)\); \(441-84V\) at \(s=2,V\ge2\). Thus \(F_0\ge21\).

If \(w=0\), only the late-\(u\), \(u\prec v\) contributions are negative and the exact subtraction from \(F_0\) is
\[
6\sum_{i\le\min(U,V)}\bigl((V-i+1)(s-i+1)+\min(V-i+1,s-i+1)\bigr).
\]
For each such \(i\), the two actual prefix orders with \(a,b,W\) early give that coefficient; the min term is the second same-hole order. Bounding the summand by \(s(V-i+2)\) gives \(F\ge105+(69-3V^2)s+9V+9\min(V,s)\ge21\). If \(V,s\ge1\), then \(F\ge189\) (at \(s=1\) exact lower \(177+12V\); at \(s\ge2,V\le4\) use the coarse bound; at \(V=5\) recover at least 84 from the slack in rows 2–5, treating omitted rows as zero). For \(U=0\) the bound is 201.

For \(V=B=0\), the actual late-\(u\) extra is negative only for \(u\prec S\prec W\); its three bare early orders give
\[
G(U,w,s)=F_0(0,w,s)-27\sum_{j\le\min(w,s)}\min(j,U)(w-j+1).
\]
This is nonincreasing in \(U\), discretely concave in \(w\) (the forward difference is \(27+60(s-w+1)_+-12\min(w,s)-27\sum_{j\le\min(w,s)}\min(j,U)\)). Take \(U=s\) and \(w=0,5\) for \(w\le5\); \(w=0\) gives \(105+69s\), \(w=5\) gives \(240,174,99,69,138,360,729\) for \(s=0,\ldots,6\). At \(w=6\) the same row gives \(267,162,21,-102,-153,-78,177\). If \(B>0,U=0\), late \(b\) adds only positive words. If \(B,U>0\), then \(V=0\): fix real late \(b,W\) slots \(i\le k\) and bound the only negative order \(b\prec u\prec S\prec W\) by \(39+27s-9T(\min(s,k))\), with \(T(n)=n(n+1)/2\). It gives at least 12 at each slot and at least 39 for \(k\le5\); when \(w=6\) the first \(b\) hole provides \(5\cdot39+12>153+21\). Altogether \(F<21\) is possible only for \(B=V=0,w=6\), with \((U,s;F)=(2,3;6),(3,3;-102),(3,4;-72),(4,4;-153),(4,5;-24),(5,5;-78)\), by the \(U\)-difference of \(G\).

### Restore the same true outside witness

Let \(h_z\) be the cutoff in \(\tau\), and \(q\) the final actual hole of \(X\) (none of the remaining outside points precedes \(X\) in the poset). Restoring \(X\) at \(i=0,\ldots,q\) changes each actual head cutoff to \(\min(h_z,i)\) for \(z<X\), or to \(h_z+[i\le h_z]\) for \(z\parallel X\). Sum the **raw** \(F_i\) from these disjoint restorations. All subsequent bounds follow from the displayed \(F_0,G\) and true caps, not a new cutoff sign scan.

| true support of \(X\) | protection of the dangerous \(F_i\) layers | sharp safe total when no such layer needs payment |
|---:|---|---:|
|7|\(w\) before restoration is at most 5; danger forces base \(w=5\) with \(b=v=0,u,s\ge2\). Positions 0,1,2 contribute at least 585,249,6; only \(i=3,4,5\) can owe, each at most 153, and 6 if present is safe.|21|
|39| \(X\) waits \(u,S\) and misses \(W,v\). Danger forces base \(v=0,w=5,u\ge2,s\ge3\); positions 0,1,2 give 276,162,21, to pay \(102,153,153\) at 3,4,5, leaving 51.|51|
|37| Same as 39; when dangerous its \(b\)-miss adds \(B'_0=1\) and at least \(6\cdot39\) from the true late-\(b\) first slot. When safe, first position has \(U'_0=S'_0=0\) and \(W'_0,V'_0,B'_0\ge1\), giving \(141+39+36\).|216|
|19,23,55| \(X\) waits \(W\), so danger requires base \(w=6\), \(i\ge6\). Bounds \(q\le6,7,8\) respectively cap debt at one/two/three slots. The first two actual positions supply at least 114 and 222, slots 2–5 each at least 69; net at least 153 even for three debts. For 19/23 the net is at least 306. |189,201,114|

For the last safe row use \(W'_0=0,\ V'_0,S'_0\ge1\) for 19/23 and \(U'_0=0\) in 23; 55 has \(U'_0=W'_0=S'_0=0,\ V'_0\ge1\). All mandatory early positions exist in each dangerous case because the actual index of the later debtor is legal. These bounds can be checked by substituting the actual \(i\)-cutoff via the formulas above; no equality of conditional word counts is needed.

Six **true** attainments after \(H_6\): mask 7 followed by \(71,231,487,999,2031\) (\(Z=813\)); bare 19 (\(Z=90\)), 23 (\(79\)), 37 (\(80\)); 39 followed by \(11,139,395,907,1967\) (\(2735\)); bare 55 (\(51\)). The mask-39 example's six successive true \(X\) restorations have raw scores \(276,162,21,-102,-153,-153\); positivity holds only after the signed total \(51\) on the fixed remaining \(\tau\). The mask-19 equality need not have strict \(b\) minority. Allowing only \(v\), respectively only \(W\), to exceed D9 has true negative controls \((7,71,231,487,999,2023)\), respectively \((7,71,231,487,999,2031,4079)\), with sums \(-63,-120\). The independent 1,206/21,761 diagnostic vectors do not bear the proof.

**Exact native bridge and grades.** Only the **nine B singleton rows** in the previous receipt: cid91/r4,r5,r6, cid92/r3,r4, cid93/r4, cid94/r4, cid95/r3, cid96/r3. Keep entire physical \(K_v\) and all exterior relations from that receipt. Choose \(X=R\), original raw6, a genuine minimal exterior of \(H_6\) with complete mask 7 and \(R\parallel v\). A first exterior point that does not wait \(v,W,S\) lies in the true \(K_v\); it is either this third roof root \(R\), or a true roof nonroot waiting \(b,u\), by the complete physical \(M>37\) preemption. Hence the six-head condition holds for every actual exterior word. Projecting the nine real reference orders to \(H_6\) gives the same true inverses \(ub,vu,WS\). The paper score differs from both the former B-envelope score and the literal original banks. Group raw+colex SHA-256 is \(\mathtt{aaf4981e278e879d0d6e37f30b06bed2c6476f0b14e7fbf2b00a5d8dc752fb65}\) under the preceding outer-array codec. This is **W4 nine F→P**: the B use of the common 2,396 vectors is retired, but the eight A rows remain F and the shared vector set stays live for them. No W5 or other 32-key change.

## The remaining eight A keys: a five-price paper proof on every true exterior word

Use the actual seven-point ideal \((a,b,u,v,W,S,R)\), masks \((0,0,1,1,3,5,7)\). **Strong entrance:** every exterior point waits \(a\) and either \(v\), or both \(b,u\) and at least one of \(W,S,R\). No ambient width or conditional minority is required for the mathematics. The fixed price for the literal seven-name projection \(\mathtt{0123465}\) is
\[
P=13\delta(vu)+9\delta(Wv)+7\delta(RW)+4\delta(SR)+3\delta(ub).
\]
It adds a legal \(ub\) payment to the finite A score; it is not claimed to equal the original colex bank. For every complete true exterior word \(E\), **\(P_E\ge165\)**.

### True restores, first exterior gate, and late \(b,u\)

Freeze the complete \(E\), denote actual cutoffs by \(B,U,V,w,s,r\) for \(b,u,v,W,S,R\). D9 and true edges give \(V\le4,w,s\le5,r\le6,\ B\le\min(w,r),\,U\le\min(s,r)\). The real first outer point implies \(V=0\), or \(B=U=0\) and \(\min(w,s,r)=0\). Cutoffs count exterior points before first true successor, not total exterior length unless there is no successor. In one word \(P=9[ub]+39[vu]+27[Wv]+21[RW]+12[SR]-36\). Write \(Z(a,b)=ab+\min(a,b)\), \(N(a,b)=\sum_{j=1}^b\min(a,j)\): two independently released marks with actual interval lengths \(a,b\) have these total and first-before-second counts. Both real same-hole orders stay in \(Z\); \(N=ab-\binom a2\) for \(a\le b\) and \(\binom{b+1}{2}\) otherwise.

In the groups with \(v\) early, late \(u\) gives \(vu\) and is pointwise positive. With \(u,v\) early and late \(b\) fixed at \(j\), let \(A=w-j+1,D=r-j+1\). If \(S\) is early, three real early orders give \(-6Z(A,D)+63N(D,A)>0\) since each \(W\) placement permits at least one \(R\) before it among at most \(D+1\le7\) placements. If \(S\) is late but before \(b\), each such real placement gives \(9Z(A,D)+42N(D,A)>0\). For \(S\) after \(b\), take its true length \(C\); fix \(W\)'s \(i\)-th position and let \(a=C+[i\le C],\ b'=D+[i\le D],\ z=\min(i,D)\). If there is no actual \(S\) placement this group is empty. Otherwise \(a\ge1,z\ge1\), and the score
\[
-15Z(a,b')+24N(a,b')+42(az+\min(z,a))
\]
is at least the same expression with the last term \(42(a+1)\). For \(a\le b'\) the latter grows in \(b'\) and its diagonal is \((a+1)(42-3a)>0\). For \(b'\le a\le6\) it is affine in \(a\); at \(a=6\) the quadratic \(294-105b'+12b'(b'+1)\) is positive. Thus late \(b,u\) add no deficit.

### All-early \(b,u,v\): analytical endpoint reduction

The score of this group, denoted \(F(w,s,r)\), when \(W\) is early is
\[
F(0,s,r)=510+105r-36s-72Z(s,r)+216N(s,r).
\]
The four terms use bare early remainders of \(S,R\) and actual tied restores; 510 is the all-early score. A fixed late \(W\) position \(i\) adds
\[
D(a,b',z)=219+27a-93b'+315z-105Z(a,b')+96N(a,b')+168(az+\min(z,a)),
\]
where \(a=s+[i\le s],\, b'=r+[i\le r],\, z=\min(i,r)\). The last term is the actual \(S\) restoration count for \(R\prec W\), including its real same-hole splits. For \(i\ge2\), \(z\ge\min(2,b')\). At \(b'=0,1\) direct substitution gives at least 219. Otherwise put \(z=2\), reduce to \(b'=7\) since the resulting lower expression decreases with \(b'\), and use the discrete concavity in \(a\in[0,6]\) at this fixed end; the ends give 198 and 264. Thus **only from the second late \(W\) position onward** each added \(D\ge198\); it suffices to take \(w=0,1\).

For clarity, the exact change from \(s-1\) to \(s\) at \(w=0\) is
\[
-36-72(r+[s\le r])+216(r-s+1)_+.
\]
It decreases until \(r\), and after \(r\) is strictly negative; boundary jumps do not introduce a new minimum. At \(w=1,r\ge1\), the increments are \(126(r+1)\) for \(s=1\), \(189+135r-312s\) for \(2\le s\le r\), and \(54-177r\) for \(s>r\). The first-to-second difference within the middle range is \(561-9r>0\), the later changes there decrease, and the final range is negative. At \(w=1,r=0\), \(F(1,0,0)=729\), \(F(1,s,0)=756-9s\) for \(s\ge1\). Hence \(s=0,5\) suffice, including these integer boundary cases. The four scalar end formulas are:
\[
\begin{array}{c|l}
(w,s)&F\\ \hline
(0,0)&510+105r\\
(1,0)&729\ (r=0);\ 951+12r\ (r>0)\\
(0,5)&108r^2-219r+330\ (r\le5);\ 2760\ (r=6)\\
(1,5)&711\ (r=0);\ 156r^2-903r+1470\ (1\le r\le5);\ 1533\ (r=6).
\end{array}
\]
Only the neighboring integers at the two quadratic vertices need substitution. The minimum is 165 at \(w=1,s=5,r=3\), not a table of varying exterior shapes.

### Actual late \(v\): three exclusive zero faces

If \(v\) is late, \(b,u\) are early and an actual root cutoff is zero. For a fixed late \(v\) hole \(i\) use the first applicable face \(w=0,r=0,s=0\). At \(w=0\), put \(a=s+[i\le s],b'=r+[i\le r]\). The exact score is \(222+9a+54b'-36Z(a,b')+60N(a,b')\), at least 42 by the diagonal, final \(a=6\), and zero ends. For \(r=0\) after excluding \(w=0\), put \(a=s+[i\le s],b'=w+[i\le w],l=\min(i,w)\). The score is
\[
222+9a-30b'+189l-36Z(a,b')+81(al+\min(l,a)).
\]
The \(b'\) dependence permits \(b'=6\), then the \(a\) ends in each affine piece give at least 96 when \(l\ge2\), and \(-660\) otherwise. If \(w\le2\), keep \(b'\le3\) to get positive; the single potentially negative first hole for \(w\ge3\) is paid once by \(F(w,s,0)\ge330+219w\ge987\). For \(s=0\) after the first two faces, put \(a=r+[i\le r]\), use the same \(b',l\). The score is
\[
222+54a-30b'+189l-78Z(a,b')+108(al+\min(l,a))+84N(a,b').
\]
It is discretely concave in \(a\) on either side of \(b'\); use \(a=0,b',7\), giving at least \(-507\) for \(l=1\), 420 for \(l\ge2\). With \(w=1\), keep \(b'\le2\) for positivity. Otherwise only the first \(v\) hole can owe, paid once by \(F(w,0,r)\ge729\). The two post-payment remainders are at least 327 and 222 in those cases; these use the same word's early-\(v\) group, not a second copy on another face. This completes the per-word 165 proof.

Attainment: actual seven-head suffix \((15,159,415,991,2015)\) forms a unique true exterior chain, \(Z=1154,\delta(ba)=-140\); the centered vector in the order \(ub,vu,Wv,RW,SR\) is \((-44,256,-242,-263,247)\), giving 165, width four and max degree nine. The single-edge comparison with first mask 13 removes 76 real words on changing 13 to 15: the old A score increases by 225 but the new score falls by 231 because all deleted words hit \(ub\). This is why original two banks cannot be identified. The weak-gate first-mask 37 control and the separate weak-gate double-D7 theorem are not source obligations here.

**Exact source and retirement.** Only the eight A singleton rows of the frozen complete 17-row table: cid91/r3, cid92/r2, cid93/r2,r3, cid94/r2,r3, cid95/r2, cid96/r2. For every actual exterior point not above \(v\), it belongs to complete \(K_v\). A minimal offender to the asserted strong gate would have full mask at most 7 if it misses all three roofs, 19 if it misses \(u\), or 37 if it misses \(b\); each contradicts the unchanged genuine physical prefix whose first nonroot mask is \(M>37\). See the exact antecedent of the finite proof; this is not a reverse-order or truncated \(K_v\) argument. The five comparison directions remain the true original-reference inverses \(32,43,64,56,21\). Original-colex group SHA-256 under the preceding numeric-ordered outer-array codec is \(\mathtt{9a592fd4d8086d15e7bb3ca50bc14e780f143f621d026a007cd37014e79a8f20}\). These eight **W4 F→P** leave the shared 2,396 cutoff vectors unnecessary for **this W4 17-key receipt**, whose nine B callers already exited by a different proof. This is not repo-wide deletion or a second retirement of B. No other 32-key or W5 claim.

## Two actual D7 roots under the weaker first gate (structured finite, no grade)

Use a true eight-point ideal \((a,b,u,v,W,S,R,T)\), complete physical masks \((0,0,1,1,3,5,7,7)\), D9, every exterior point above \(a\), and fix the named comparison directions once, not by a conditional order of twins. For every complete genuine exterior word assume only that some actual cutoff of \(v,W,S,R,T\) is zero (equivalently, a nonempty word's first actual exterior point waits one of those marks); **do not** add \(B=U=0\). The fixed path score is
\[
P_2=3\delta(ub)+13\delta(vu)+9\delta(Wv)+7\delta(RW)+5\delta(TR)+4\delta(ST).
\]
It removes the old edge \(SR\), rather than adding a sole \(TR\) term to the old five-price bank. The two true D7 points stay named even if twins. Per true exterior word a **structured-finite** certification gives \(P_2\ge259\).

In physical cutoff order let \(h=(0,B,U,V,w,s,r,t)\). Safe necessary caps are \(B\le5,U\le6,V\le3,w,s\le4,r,t\le5\), with \(B\le\min(w,r,t)\), \(U\le\min(s,r,t)\). Fix a zero face; take an actual assignment \(g\) of head labels to the genuine exterior gaps in the caps, preserving all weak head precedence inequalities on gap numbers. A tied gap is ordered by the induced true head poset. For a set \(I\) in that gap, let \(z(I)\) count orders and \(d(I)\) their total contribution from same-gap score directions with both endpoints in \(I\). Set \((z,d)(\varnothing)=(1,0)\); delete a true minimal \(i\) of \(I\): add \(z(I-i)\) and add \(d(I-i)\) plus \(z(I-i)\) times every incident direction's \(+2\) for its first endpoint occurring now, \(-1\) for its second, times its fixed price. Thus each direction is recorded at its first occurring endpoint, exactly once. Multiply by all other gap orders and add the cross-gap contributions \(c(3[g_p<g_q]-1)\) times the whole count. Call this raw integer \(D_g\).

For each face choose the three-mark antichain \(K\) below, fix the actual gaps \(d\) of the other marks, and sum \(D_g\) over the three restored marks with real coordinate upper cutoffs \(x\). Their lower ends are the largest actual fixed predecessor gaps, not anonymous starts. Cross-gap infeasibility is excluded before summing. Use exact three-axis initial sums and let \(m_d\) be the least total over all permissible three cutoffs in the envelope. The retained-zero group \(d=0\) always exists, and any other group may or may not occur for the given real exterior. Hence the fixed price is bounded below by \(m_0+\sum_{d\ne0}\min(0,m_d)\). Use only the first applicable face; overlapping coverage does not add raw occurrences.

| true zero face | restored \(K\) | actual gap vectors by face | retained groups | \(m_0\) | total possible debt | guaranteed lower bound |
|---|---|---:|---:|---:|---:|---:|
|\(V=0\)|\(W,S,R\)|3892|80|2959|−392|2567|
|\(w=0\)|\(v,S,T\)|1400|20|2872|0|2872|
|\(s=0\)|\(v,R,T\)|1400|15|3075|0|3075|
|\(r=0\)|\(v,W,S\)|600|6|2959|−249|2710|
|\(t=0\)|\(W,S,R\)|600|4|2959|−2700|259|

For replay the nonzero debt groups in retained-gap order (restored coordinates replaced by zero, eight digits) are:
- \(V=0\): 00000001:−87; 00000002:−72; 00000005:−149; 01000004:−21; 01000005:−42; 02000005:−21.
- \(r=0\): 00000001:−249.
- \(t=0\): 00010000:−2700.

There are 125 retained groups. The **7,892** actual gap vectors counting face overlaps deduplicate to **6,412**. A separate **6,412**-cutoff full-ideal recurrence (5,392 in its stronger gate) cross-checks the weak envelope, not an extra additive bearing kernel. It finds calibration minimum 2872, attained with actual suffix \((95,479,991,2015)\), width five, D9, \(Z=1417,\delta(ba)=-97\). The installed proof certifies 259, not analytic sharpness of 2872.

True controls after the eight-head: suffixes \((135,399,911,1951,4031)\) and \((31,351,863,1887,3967)\) force conflicting feasible ratios for merely adding \(\lambda\delta(TR)\) to the old bank: \(\lambda\ge13131/10167\) versus \(\lambda\le378/810\). Their new \(P_2\) totals are 9216 and 7884. The true twin control \((15,287,799,2015)\) has whichever fixed old root score \(-2490\), new total 15730. All three are actual width five, D9 and strictly minor at \(b\). This is a separately audited mathematical module only; neither width's original keys nor the earlier 17-item seven-head transfer are affected. See the separate [NEON-D9-1217-B comparison countercontrols](#neon-d9-1217-b等长私有链不保证固定比较) for the same head and a different probability target.

### Replacing the \(V=0\) branch by fixed head moments

Keep exactly the same double-D7 head, true exterior-word scope, and \(P_2\) directions. Here \(V=h_v=0\). A single original word contributes
\[
 9[ub]+39[vu]+27[Wv]+21[RW]+15[TR]+12[ST]-41 .
\]

**Late \(u\): pay within one named deletion group.** The hit \(vu\) leaves a negative price only if all five other comparisons miss, giving \(-2\). Such a word has \(W\prec R\prec T\prec S,\ u\prec R\); all other head names are already before \(T\). Delete \(S\) and fix the complete actual remaining word. Restore \(S\) immediately before \(T\), still after \(u\) and hence after its complete head predecessors, with no crossing of a true exterior successor. This keeps the other hits and adds \(ST\), giving \(+10\). In the negative restores there is no other head name after \(T\) that could split an \(S\)-hole, \(T\) is in a genuine positive hole, and \(h_S\le4\). There are at most four such negative restores; this same-word donor is used only once.

**Early \(u,b\): fixed moments, not exterior profiles.** Sort the four true roof cutoffs and let \(d_1,\ldots,d_4\) be their differences starting from zero; \(d_i\ge0,\ \sum d_i\le5\). For any fixed named late order, assign its names to nondecreasing segment numbers not exceeding their own cutoff ranks. In a segment of length \(d_i\), the \(n_i>0\) names with fixed order contribute
\[
 \binom{d_i+n_i-1}{n_i}=\sum_{k_i=1}^{n_i}\binom{n_i-1}{k_i-1}\binom{d_i}{k_i};
\]
an empty segment contributes 1. Equal holes retain their actual named order. The fixed coefficient check starts from the 600 legal head orders: each all-roof suffix of a head order is one possible late order, with everything else in the zero hole. For each of the 24 cutoff rankings, sum the single-word price for its fixed suffix and each allowable segment assignment, multiplying by the displayed factors. No actual exterior cutoff vector is input. The constant is 3075; for a monomial's first nonzero index \(i\), the table gives a lower bound for its linear coefficient and upper bounds on the magnitude of a negative coefficient divided by \(k_i\), at degrees \(1,2,3\) after factoring one \(d_i\).

| \(i\) | linear coefficient | normalized debit at degrees \(1,2,3\) |
|---:|---:|---:|
| 1 | 6033 | \(202,794,268\) |
| 2 | 2100 | \(345,188,0\) |
| 3 | 547 | \(221,0,0\) |
| 4 | −29 | \(0,0,0\) |

Factoring \(\binom{d_i}{k_i}=d_i\binom{d_i-1}{k_i-1}/k_i\) leaves total available length at most four whenever this term is nonzero. Vandermonde bounds those three degree sums by \(4,6,4\). Thus the early group is at least
\[
 3075-611d_1-408d_2-337d_3-29d_4\ge20 .
\]
The fixed head coefficient signs remain part of the proof; this is not a scan of true exterior deadline profiles.

**Early \(u\), late \(b\).** Freeze a true positive \(b\)-hole. The roofs \(W,R,T\) all follow \(b\), including a shared hole. When \(S\) is in the zero hole, the three-roof order has price \(-21+63[RW]+45[TR]\) after restoring the early head. Each genuine positive \(S\)-slot before \(b\) gives \(2/3\) of that same price. The three-roof coefficient moment has first linear coefficient 198, and its only potentially negative coefficient is \(-21\) on \((1,1,1)\). All terms involve \(d_1\), so the same degree bound gives at least \((198-21\binom42)d_1=72d_1\). If \(S\) is also after \(b\), the four-roof order has price \(-25+42[RW]+30[TR]+24[ST]\). The analogous first linear coefficient is at least 552, with normalized higher debits 18 and 26 at degrees 2 and 3 after factoring \(d_1\); the bound is \(340d_1\). In both calculations the differences \(d_i\) start at the **actual \(b\)-hole**; a shared \(S,b\) hole goes into the appropriate group by its actual order.

The same true width-five D9 tail \((95,479,991,2015)\) gives \(Z=1417,N(ba)=440\), hits \((452,369,590,592,548,494)\) in score order and \(P_2=2872\). Only \(S,T\) can be late. The all-early, \(S\)-only late, \(T\)-only late, and both-late components have respectively \(600/3075,\ 496/-116,\ 136/574,\ 185/-661\) original count/score. The true same-hole \(ST\) and \(TS\) in hole 1 have 37 words each with scores \(223,-221\), not a tied vote.

This analytic bound replaces the old **80 retained groups / 3,892 gap vectors on \(V=0\) only**. The other faces of the original verification are untouched. The old stronger numerical envelope is retained as historical verification, not claimed as the bound of the new branch. This is a local discharge of exterior cutoff signs with fixed head coefficients still verified, not a paper grade for the whole native key.

**Frozen comparisons, without a current grade claim.** The 085 \(\mathtt{v\_first}\) phase-0/mode-0 rows are cid87/r4 and r6 (flat0 407,409), with full physical head \((0,0,1,1,3,5,7,7)\) and no ninth displayed label. The references are \(\mathtt{01234675},\mathtt{01234765}\), with original colex \(\mathtt{[[10,1],[14,1],[15,1]]}\) and \(\mathtt{[[11,1],[13,1],[15,1]]}\). The two actual D7 names exchange \(R,T\) to give one normalized W5 key. The original three unit directions are \(RW,ST,TR\) and \(TW,SR,RT\); the six directions of \(P_2\), with that same exchange on the second representative, are legal inverses of the respective frozen references, **not** equality of the prices. The absence of a ninth display is not exhaustion of the physical exterior. No current per-key W5 receipt is established here, and no U/F/P or W4 change follows.


### The true \(W\)-first face with \(V>0\): fixed moments and same-word payment

Keep the same double-D7 head, score and true exterior order. When its first exterior letter waits for \(W\), the actual \(W\)-cutoff is zero, forcing \(a,b,W\) to be early. The cutoff \(V>0\) permits late \(v\), but all its early restores are included as well.

**Late \(u\): pay complete \(S\)-layouts, not chosen tie orders.** Fix the actual ordinary word and the complete named holes and orders of \(u,S,R,T\). In this part all of \(S,R,T\) must follow \(u\), even if they share its hole. Put \(c=15[TR]+12[ST]\), and let \(L_-\), \(L_+\) denote the numbers of true positive \(v\)-slots before and after the actual \(u\)-position. There are five early-\(v\) orders of \(a,b,v,W\), two of them hitting \(Wv\); each late-\(v\) slot has the two early orders of \(a,b,W\). The complete price is
\[
 44+5c+2(25+c)L_-+2(-14+c)L_+ .
\]
If \(u\) is in old hole \(i\ge2\) and \(L_+>0\), then \(L_-\ge i\) and \(L_+\le7-i\): the latter includes at most three splits from \(S,R,T\) and uses \(V\le3\). Even with \(c=0\) the price is at least \(78i-152\ge4\). If \(L_+=0\) it is already positive.

When \(u\) is in hole 1, \(L_-=1,L_+\le6\), and a debt can only have \(c=0\), i.e. \(R\prec T\prec S\). Each full \(S\)-layout then owes at most 74. Delete \(S,v\), retaining the same real ordinary word and the same placements and actual order of \(u,R,T\). After \(T\) no other head name can split an \(S\)-hole in this group; as \(T\) is genuinely late and \(h_S\le4\), there are at most four debts. Reinsert \(S\) immediately before \(R\), or immediately before \(T\). Both actual positions follow \(u\), move \(S\) earlier than its original negative position, and are distinct even in one physical hole. Each now has \(c=12\) and, with all its actual \(v\)-restores, yields at least \(178-4\cdot6=154\). Their sum \(308\) pays at most \(296\) in this same deletion group. A group without a debt needs no payment.

**Early \(u\) and fixed head moments.** The zero hole now contains \(a,b,u,W\). Sort the four true cutoffs of \(v,S,R,T\), with adjacent differences \(d_i\) from zero; their sum is at most 5. Apply the fixed binomial expansion from the \(V=0\) proof to the actual named late suffixes now drawn from \(v,S,R,T\): use the 600 legal head orders, the 24 cutoff rankings, and nondecreasing permitted segment assignments, preserving actual same-hole orders. For the six-price \(P_2\) and the five-price \(P_2-3\delta(ub)\), the resulting constant terms are \(3075,2985\). Linear lower bounds and normalized negative magnitudes, in the same convention as above, are:

| price | \(i\) | linear | residual degree 1 | degree 2 | degree 3 |
|---|---:|---:|---:|---:|---:|
| six | 1 | 5331 | 286 | 653 | 186 |
| six | 2 | 2206 | 235 | 162 | 0 |
| six | 3 | 547 | 221 | 0 | 0 |
| six | 4 | −29 | 0 | 0 | 0 |
| five | 1 | 5745 | 136 | 515 | 160 |
| five | 2 | 2380 | 157 | 144 | 0 |
| five | 3 | 613 | 200 | 0 | 0 |
| five | 4 | 19 | 0 | 0 | 0 |

Vandermonde after removing the first factor gives \(4,6,4\) for residual degrees 1, 2, 3. The early-\(u\) six-price bound is \(3075-475d_1+294d_2-337d_3-29d_4\ge700\). The corresponding five-price bound is \(2985+1471d_1+888d_2-187d_3+19d_4\ge2050\). Removing \(3\delta(ub)\) in the late-\(u\) part adds 3 per original word because \(b\) is early; hence the five-price proof is also valid on the true \(W\) face. Neither assertion uses a sign test on the actual exterior cutoffs. The fixed head coefficient arithmetic still bears both conclusions; no five-price \(S\)-face replacement is claimed here.

**Actual calibration and dependence.** The width-five D9 tail \((19,37,71)\) gives \(Z=24360,N(ba)=7560\) on the full poset. Its actual order \(19,37,71\) has \((Z_E,P_{2,E},\delta_E(ub))=(4482,25635,-612)\); the early/late \(u\) parts are respectively \(4197/22527,\ 285/3108\) in count/score. In the first late hole shared by \(u,v\), the two true orders have \(96/48,\ 30/1194\). In the different actual order \(37,19,71\), the original tuple is \((4131,29178,909)\); \(b\)'s first late hole contributes \(150/1317\), including the \(b,v\) shared-hole orders \(48/366,\ 15/-105\), with \(W\) later than \(b\) in their shared hole as required. The second word calibrates actual different first support, not the \(W\)-first proof.

Only the old local \(w=0\) face call is discharged: its 20 retained groups represent 1,400 head-gap assignments. Of these, 350 assignments with \(g_v=0\) are also present in the all-zero-\(v\)-cutoff face's assignment set; the other 1,050 have \(g_v>0\). Here \(g_v\) is the actual assigned gap, not the cutoff \(V\). Indeed \(u\) can occupy gaps 0 through 4, giving \(\sum_{i=0}^4(5-i)(6-i)^2=350\) assignments for each fixed \(g_v\), and fixing only the retained coordinates gives \(\sum_{i=0}^4(6-i)=20\). These are not distinct exterior cutoff tuples and are not subtracted from the 6,412 deduplicated cross-face check. The remaining late faces and the frozen cid87 source/grade status are unchanged.


### The true \(S\)-first face with \(V>0,w>0\): keep the early-\(v\) reserve

Keep the same double-D7 head and six-comparison \(P_2\). This is the true \(h_S=0,V=h_v>0,w=h_W>0\) branch; \(a,u,S\) are early but \(b\) can genuinely be late. Fix one complete actual exterior order.

**Exact same-hole start.** Hold the three roofs \(W,R,T\) at their genuine positive holes \(i,k,\ell\), including their named order at a tie. Put \(m=\min(h_b,i,k,\ell)\) and \(C=21[RW]+15[TR]\). Before restoring a late \(b\), let \(L\) count late \(v\)-slots and \(N\) count the ones after the actual \(W\). For early \(b\), the 15 early-\(v\) head prefixes give \(-168+15C\); the four prefixes for each late \(v\)-slot give \(-98+4C+108[W\prec v]\). Thus the exact early-\(b\) price and added late-\(b\) price are respectively
\[
 \begin{aligned}
 &-168+15C+(-98+4C)L+108N,\\
 &m\{-21+3C+(-20+C)L+27N\}+(-20+C)\min(m,V).
 \end{aligned}
\]
Indeed each genuine late \(b\)-hole still in \(v\)'s window splits one additional \(v\)-position before \(W\), even when \(b,W\) share that hole. These are real positions, not a tie convention. If at least one of \(W,R,T\) is early, \(b\) must be early; those cases belong to the following full reserve.

**Early \(b\) and fixed coefficients.** Order the true cutoffs of \(v,W,R,T\) and take adjacent differences \(d_i\) from zero. The sum of the four \(d_i\) is at most 5. Use the same \(\binom{d+n-1}{n}\) expansion as in the two preceding branches, with the 600 legal eight-head orders, their actual late suffixes drawn from \(v,W,R,T\), and the 24 rankings. The constant is 3075. In the table the linear bound and debits are for the first nonzero index \(i\); a debit is divided by its original exponent in \(d_i\) before listing by residual degree.

| \(i\) | linear | residual degree 1 | degree 2 | degree 3 |
|---:|---:|---:|---:|---:|
| 1 | 8295 | 0 | 374 | 188 |
| 2 | 3905 | 0 | 168 | 0 |
| 3 | 1667 | 144 | 0 | 0 |
| 4 | 574 | 0 | 0 | 0 |

Factoring \(d_i\) leaves at most four slots, so Vandermonde gives \(4,6,4\) and the three possible debts are at most \(2996d_1,1008d_2,576d_3\). Each is paid by its own linear term. The early-\(b\) sum is therefore at least 3075.

**Late \(b\).** Fix its genuine \(j\)-th positive hole and separate \(v\) before or after this actual \(b\), not before or after the bare hole. Put \(n=\min(j,V)\). Early \(v\) and late \(v\) before \(b\), grouped together, give the three-roof order coefficient \(-21-20n+(3+n)C\). For \(v\) after \(b\) the four-name order coefficient is \(-20+C+27[Wv]\). Use the same named-segment moment with a common start just after \(b\). Its total length is at most \(6-j\), and every monomial has \(d_1\) because the first cutoff in this group belongs to a name that must actually be placed after \(b\).

| group | linear | residual degree 1 | degree 2 | degree 3 |
|---|---:|---:|---:|---:|
| before \(b\), \(n=1\) | 186 | 0 | 41 | 0 |
| before \(b\), \(n=2\) | 174 | 36 | 61 | 0 |
| before \(b\), \(n=3\) | 162 | 90 | 81 | 0 |
| after \(b\) | 276 | 0 | 58 | 29 |

These coefficients use only the stated named-order weights and the segment expansion. After factoring \(d_1\) use at most \(5-j\) slots. In the first three rows debt can occur only at \(j=1,2,3\), respectively, with bounds \(60\cdot5,\ 117\cdot4,\ 99\cdot3\); for later \(j\) in any of those rows its coefficient is nonnegative. In the after-\(b\) row only \(j=1\) can owe, at most \(188\cdot3\), since its shortest window includes \(v\)'s cutoff \(V\le3\). The total debt is at most 1629, so \(P_{2,E}\ge3075-1629=1446\) on the same full true exterior word. The fixed head moments remain part of this verification, not a scan of exterior cutoff signs.

**True weights and what the five-price counterexamples do not say.** For the width-five D9 tail \((19,37,71)\), the actual order \((37,19,71)\) gives \(4131/29178\) in \(Z_E/P_{2,E}\). Its 1900 genuinely late-\(v\) words give 19384 points, split into \(1795/18337\) with early \(b\) and \(105/1047\) with late \(b\). In the latter, the two actual first-hole orders of \(b,v\) give \(48/366\) and \(15/-105\).

For the five-price \(P_2-3\delta(ub)\), the following true width-five D9 tails are each a unique real exterior order. The negative value concerns **only those original words in which \(v\) actually comes out late**:

| first true roof | complete physical tail | \((Z,N(ba))\) | late-\(v\) words / five-price | whole five-price |
|---|---|---:|---:|---:|
| \(S\) | \((37,301,813,1839,3967)\) | \((10232,2343)\) | \(2666/-85\) | 33377 |
| \(R\) | \((71,463,975,1999)\) | \((3888,1170)\) | \(960/-72\) | 7443 |

The \(R\) example has \(b\) forced early, so a late-\(b\) exception alone cannot restore positive late-\(v\) payment. Neither example refutes the whole five-price score; it is not legitimate to discard the early-\(v\) reserve.

**Old local call only.** The old \(s=0\) face has 15 retained groups and 1,400 head-gap assignments. Among these, 350 have \(g_v=0\), and another 108 have \(g_w=0,g_v>0\), already in the earlier assignment faces. The 942 remaining assignments have \(g_v,g_w>0\) and are represented by 14 retained groups. These are actual gap labels \(g_i\), not exterior cutoffs \(h_i\), and are not deducted from the 6,412 deduplicated cross-face check. Only the true late-\(v\) \(S\)-first branch with \(w>0\) is replaced here; neither the \(R/T\) faces, the added-edge domain, nor the unknown current grade of frozen cid87 is changed.


### The last true \(R/T\)-first faces with \(V,w,s>0\)

Retain the same double-D7 head, eight real labels, and the true first-support gate. On the remaining \(V,w,s>0\) words the first actual exterior waits for \(R\) or \(T\); both alternatives force \(a,b,u\) early together with that chosen roof. The six-price \(P_{2,E}\) and five-price \(P_{2,E}-3\delta_E(ub)\) are strictly positive on each such **complete** actual exterior word. The five-price need not be positive on every finer deleted-label group.

**The named three-point restore.** Freeze the actual remainder after deleting \(W,v,S\), then choose \(W\)'s genuine position. Let \(I_v,I_S\) be the actual allowed intervals, \(c=-41+9[ub]+21[RW]+15[TR]\), \(f(i)=39[vu]+27[Wv]\) at \(v\)'s position \(i\), and \(g(j)=12[ST]\) at \(S\)'s position \(j\). The complete contribution for this \(W\)-position is
\[
 |I_S|\sum_{i\in I_v}(c+f(i))+
 |I_v|\sum_{j\in I_S}g(j)+
 \sum_{k\in I_v\cap I_S}(c+f(k)+g(k)).
\]
The last term is the second actual order at a common hole; \(v,S\) are incomparable and have no comparison in the price. Removing the \(ub\) term replaces \(c\) by \(c+3-9[ub]\) without affecting any of the restores.

**Common moment inequality on the whole exterior word.** Sort the true cutoffs of the four unfixed names, and denote their successive differences from zero by \(d_1,\ldots,d_4\), of total at most 5. With \(a,b,u,R\) or \(a,b,u,T\) held early, use the 600 legal named head orders, their allowed late suffixes, and the 24 cutoff rankings as before. Assign each named suffix to a nondecreasing sequence of allowed segments and use \(\binom{d+n-1}{n}=\sum_{j=1}^{n}\binom{n-1}{j-1}\binom dj\) (empty segment gives 1). This is a fixed integer head-moment calculation; no profiles of true exterior deadlines are input.

Write \(x=d_1,\ q=5-x\). For the six- and five-price, the constant coefficients are \(3075,2985\). The first two pure coefficients and the maximum negative coefficient magnitudes involving \(d_1\) and another variable are:

| price / first roof | \(d_1\) | \(\binom{d_1}{2}\) | \(d_1\)-degree 1, residual degrees \(1,2,3\) | \(d_1\)-degree 2, residual degrees \(1,2\) | \(d_1\)-degree 3, residual degree 1 |
|---|---:|---:|---:|---:|---:|
| six / \(R\) | 5115 | 3940 | \(642,679,198\) | \(892,255\) | 261 |
| six / \(T\) | 5109 | 3547 | \(184,872,225\) | \(503,288\) | 207 |
| five / \(R\) | 4989 | 3862 | \(687,691,198\) | \(904,255\) | 261 |
| five / \(T\) | 4983 | 3469 | \(205,878,225\) | \(509,288\) | 207 |

Other pure \(d_1\) coefficients are nonnegative. For \(x\ge2\), Vandermonde bounds a residual degree \(j\) by \(\binom qj\). Using the larger debit at each degree across the two roofs gives six-price debt at most
\[
 x(642q+872\binom q2+225\binom q3)
 +\binom x2(892q+288\binom q2)+261\binom x3q .
\]
For five-price the first triple becomes \((687,878,225)\) and the second pair \((904,288)\), with the last coefficient unchanged. After their first two pure reserves, the \(x=2,3,4,5\) balances are respectively \(691,12762,32754,61015\) (six) and \(19,11790,31530,59605\) (five).

For the final three variables group terms by their first nonzero index \(i\), remove \(d_i\) as in the earlier proof, and use the following lower linear bounds and upper normalized residual debits:

| price / roofs | \(d_2\): linear; degrees \(1,2\) | \(d_3\): linear; degree \(1\) | \(d_4\) |
|---|---|---|---:|
| six / either | \(2100;\ 345,188\) | \(547;\ 221\) | −29 |
| five / \(R\) | \(1974;\ 216,114\) | \(613;\ 200\) | 19 |
| five / \(T\) | \(2013;\ 363,194\) | \(790;\ 180\) | 19 |

When \(x=0\) there is no first-variable debit. For \(x=0\) or \(x\ge2\), the remaining possible debts are at most \(408d_2+337d_3+29d_4\) for six, \(187d_3\) for \(R\) five, or \(603d_2\) for \(T\) five. In the last case \(d_2=5\) forces all the other variables zero, and the pure \(d_2\) coefficients \(2013,769,111,0\) are nonnegative; otherwise \(603d_2\le2412\). The constants pay all these amounts. At \(x=1\), use the two rows separately with \(q=4\): the first-variable debt after its linear contribution is at most 2319 (six) or 2697 (five). In six, \(d_2\) then pays itself and the last two together owe at most \(4\cdot116\), leaving 292. In five, all three pay themselves, leaving at least 288. This proves the two full-word signs using fixed coefficients and common residual-length bounds.

**Original checks and the necessary grouping boundary.** The true width-five tail \((71,135)\), maximum degree eight, has one actual outer order for each of the two first roofs. They each have 2730 words; the six-price values are \(12366,14934\) and the five-price values \(12051,14619\), respectively. In the same \(R\)-first word, with \(v,S\) deleted and all else held, move \(W\) from \(u\prec W\prec R\) to \(R\prec W\prec e_R\). The two genuine 54-word groups go from \(-369\) to \(576\): 54 new \(RW\) hits pay 1134, and seven lost \(Wv\) hits cost 189. This is a real within-word move. Yet in each exterior order, fixing the remainder \(a,u,b,R,T,e_{\rm first},e_{\rm second}\) after deletion of \(W,v,S\) gives 315 words, all with \(ub\) hit, and six/five scores \(1653/-237\). So the finer sign fails in both faces even though both complete exterior words are positive.

**Current dependence, not a grade transfer.** Every original weak-gate word has one zero cutoff among \(v,W,S,R,T\). The preceding \(V=0\), true \(W\), and true \(S\) replacements and these last two faces cover that entire six-price domain. Hence the original outer cutoff/gap certificate for this score (125 retained groups, 6,412 distinct shapes; 7,892 occurrences with face overlaps) no longer bears this route. The overlapping old counts are not additive and no face is retired twice. The fixed 600-head/24-ranking integer moment checks still bear the replacement, so it remains **structured finite for the full source score**, not an original P acceptance. The frozen W5 cid87/r4,r6 are one key under changing \(R,T\) throughout the genuine relations, and the live per-key grade remains unverified. Neither the separate added-edge D15 problem nor any other original acceptance is altered.


## The weaker true first point: ten new W4 paper splices, including the mode-1 bare key

Keep the true physical seven-point ideal \((a,b,u,v,W,S,R)\) with original masks \((0,0,1,1,3,5,7)\), let \(H_6\) omit \(R\), and fix \(X=R\). The literal \(R\) has full true mask 7, is \(H_6\)-exterior-minimal, and is actually incomparable with \(v\). The [existing six-head witness proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/061a2a5759c4d049ebab356ed5ec74346f18022c/research/d9/D9_V_FIRST_THREE_ROOTS_FIXED_COMPARISONS_PAPER.md#L143-L189) uses **only** this genuine condition on the first exterior point of \(H_6\): it waits at least one of \(v,W,S\), or it waits both \(b,u\). Under the original D9 budget and actual exterior-above-\(a\) entrance, the same fixed \(Q=8\delta(ub)+\delta(vu)+3\delta(WS)\) is at least 21 on every complete true exterior order **after also erasing** \(X\) and restoring all its legal real placements with the true weights. It need not be positive after conditioning on a single location of \(X\) in the un-erased word.

**Nine mode-0 bridges.** Use the complete original \(K_v=P\setminus U(v)\), with true first four fixed and its physical masks selected by lexicographic minimization, not exhaustion. If an actual first outside point of \(H_6\) misses each of \(v,W,S\) and misses at least one of \(b,u\), all of its strict predecessors lie in \(H_6\) because it is first outside, and their mask is at most 5 on \(\{a,b,u\}\). It is in true \(K_v\) and can be placed after the same first six names but strictly before the actual physical \(R\) of mask 7, improving the complete canonical word. This is impossible, whether \(M\) is displayed or there is no eighth displayed name. The original true singleton-private-ideal entrance ensures each outside point waits \(a\). No assumption that a true nonroot waits both \(b,u\) is introduced here.

**The one mode-1 bridge.** For cid24/r12, the original mode requires actual \(K_v=H_6\cup\{R\}\); every genuinely outside point apart from the fixed witness \(R\) therefore waits \(v\). If \(R\) itself is first, it waits both \(b,u\), so the same first-point condition holds. The historical 1796/3466 row is not an accepted current grade. The exact mode-1 tag is \([0,[0,1,2,3],[0,0,1,1,5,3,7],1]\); do not merge it with a mode-0 tag or infer mode 1 for the other bare rows.

**All ten exact original singleton aliases, phase 0.** Erasing all beyond \(H_6\) from each original reference gives the same \(012354\), hence \(ub,vu,WS\), physical \(21,32,45\), are fixed legal reverse comparisons. The new weights are not the old source bank. Frozen 085 packet SHA-256 \(\mathtt{31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1}\).

| cid/r | flat0 | mode | printed (M) | complete original reference | original colex |
|---|---:|---:|---:|---|---|
|88/7|425|0|19|`01235467`|`[[1,1],[8,1]]`|
|88/8|426|0|19|`01235476`|`[[8,1],[15,1]]`|
|89/6|432|0|23|`01235467`|`[[1,1],[8,1]]`|
|89/7|433|0|23|`01235476`|`[[8,1],[14,1]]`|
|90/4|438|0|37|`01235467`|`[[1,1],[8,1],[10,1],[15,1]]`|
|90/5|439|0|37|`01235476`|`[[1,1],[15,1]]`|
|90/6|440|0|37|`01235746`|`[[1,1],[14,1]]`|
|24/1|156|0|—|`0123564`|`[[1,2],[10,2],[11,1]]`|
|24/3|158|0|—|`0123654`|`[[1,1],[8,1],[11,1]]`|
|24/12|167|1|—|`0123546`|`[[1,3],[3,1],[8,1]]`|

Independent exact source replay leaves ten positive U singletons in the 338-key / 459-alias W4 v-first remainder after the 27 relevant later exits from the 364/486 snapshot. Numeric-ordered outer compact JSON array＋LF SHA-256 typed / raw grouped / original-colex:
\(\mathtt{42d76ab8f2f3436144897e46a21898ff96b074cc0026dd8efe34efd2de09b607}\) /
\(\mathtt{2ff735362395835252caf7fba65f5f85d3de77f72dc395ee966e542bbc3f0f2c}\) /
\(\mathtt{1a2a426fde1e0a0773f2decab513839393bc6d73df40b66fb463b840bbfb35cf}\).
Group codec \([tag,aliases]\), aliases \([phase,cid,r,D,T,mode]\) with colex seventh in last digest. All other bare candidates and all W5 grades are excluded.

Real weak-gate control: \(H_6\) followed by complete masks \((7,19)\), width four and max degree six, \(Z=365,N(ba)=120\). The original legal exterior order \((\mathrm{raw}\,7,\mathrm{raw}\,6)\) has 152 head restorations and score 279; its first exterior is not \(R\), and waits \(W\) but not \(u\). This illustrates the strictly weaker first-point condition, not a missing part of the signed proof. No new finite test is required.

## The weak three-roof finite envelope: seventeen different W4 entries

**Not the retired strong 2,396 envelope.** Same actual seven-point ideal \(H=(a,b,u,v,W,S,R)\), physical masks \((0,0,1,1,3,5,7)\), but first displayed physical \(M\) here is 19, 23, or 37. For the indicated W4 original references, complete \(K_v\) in the physical canonical order forces every outsider above \(a\) and forces a first exterior not waiting \(v\) to wait at least one of \(W,S,R\). Indeed choose a true minimal exterior point missing \(a\), or a true minimal exterior point missing \(v,W,S,R\). An exterior ancestor would share the defect; the former also cannot wait \(v\) since \(a<v\). Its complete predecessors are at most \(\{b\}\), or at most \(\{a,b,u\}\), respectively. Such a real point in \(K_v\) could replace the first displayed \(M\) after the identical physical seven, since its complete mask is at most 2 or 7. The fixed actual physical prefix excludes that. **Do not** demand that the first exterior waits \(b,u\) when \(v\) is late, and do not suppress other genuine late exterior relations.

Set \(\delta(ij)=3N(i\prec j)-Z\) on the original uniform restorations of each complete true exterior word. The fixed prices by literal projection are
\[
\begin{array}{c|c|l|r}
 &H\text{ projection}&\text{fixed legal replacement price}&\min\\
 A&\mathtt{0123456}&\delta(ub)+32\delta(vu)+21\delta(Wv)+17\delta(SW)+7\delta(RS)&57\\
 B&\mathtt{0123465}&10\delta(vu)+7\delta(Wv)+6\delta(RW)+4\delta(SR)&126 .
\end{array}
\]
Names and directions are chosen by the full reference once, not by the actual late order or before/after a coefficient sign. These are not the original banks nor the previous strong-gate A/B weights.

**Load-bearing finite test.** For actual true exterior cutoffs \(h=(0,b,u,v,w,s,r)\) include the conservative domains \(b\le5,u\le6,v\le4,w,s\le5,r\le6\), \(b\le\min(w,r),\,u\le\min(s,r)\) (all nonnegative). If \(v>0\), require only \(\min(w,s,r)=0\). Each actual exterior has such a vector; this does not identify all envelope vectors with native continuations. Enumerate the displayed integer inequalities, yielding exactly **1,988** early-\(v\) and **968** late-\(v\) vectors, **2,956** in all. Each price uses the same envelope, not one copy per original key.

Exact seven-head ideal recurrence: take \(m=\max h\); states \((I,k)\) with true used head ideal \(I\) and the first \(k\) genuine exterior letters already placed. From \((\varnothing,0)\), append a missing head \(j\) iff all its true head predecessors are in \(I\) and \(k\le h_j\); read the next exterior letter iff \(k<m\) and every head with \(h_j\le k\) is in \(I\). End at \((H,m)\); any later actual exterior letters are forced to occur after the heads **conditional on this fixed exterior order**, not all declared true successors. Accumulate count \(Z\), and for each head transition to its second comparison endpoint add \(3w\) times the path count when the first endpoint is already present, propagating the score sum through all remaining shifts. Finally subtract \(Z\) times the sum of weights. This recurrence gives the exact raw signed score, not conditional probability; two distinct same-gap legal orders remain two distinct paths. Two independent forward/backward implementations reproduced both minima and the two domain counts. This was the shared structured-finite proof at intake; [B's paper replacement](#fixed-price-b-on-the-entire-weak-three-roof-domain-paper-seven-exact-w4-keys) and [the subsequent A proof](#weak-three-roof-a-paper) remove its use by the registered 17 W4 bindings.

| price | minimizing real cutoff | true complete tail after the seven-head | \(Z\) | hit counts in price order | late-\(v\) minimum |
|---|---|---|---:|---|---:|
|A|\((0,1,0,0,1,4,6)\)|\((13,159,415,927,1983,4031)\)|1668|\(616,702,407,441,609\)|588|
|B|\((0,1,0,0,1,5,3)\)|\((13,159,415,991,2015)\)|1230|\(506,304,316,507\)|291|

Both tails are genuine complete width-four D9 models with a single real exterior chain. They attain the envelope minima as mathematics, not assertions that these tails match all the originally printed \(M\) masks or an additional majority hypothesis.

**Seventeen exact singleton aliases, phase 0/mode 0, ten A and seven B.** The physical marked points in cid252 are actual D23 and D37, both retained in the real exterior; its third original word puts raw8 before raw6 in the *reference*, not in the physical canonical label sequence. Frozen 085 packet SHA-256 \(\mathtt{31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1}\); the original proof's full strict predecessor-mask choice, prefix ideal and original conditional weights apply.

| bank | cid/r | flat0 | physical suffix past H | full reference | original colex |
|---|---|---:|---|---|---|
|A|88/1|419|19|`01234567`|`[[1,1],[3,1],[5,1],[8,1],[11,1],[15,1]]`|
|A|88/2|420|19|`01234576`|`[[3,1],[5,1],[15,1]]`|
|A|88/5|423|19|`01234756`|`[[3,1],[5,1],[14,1]]`|
|A|89/1|427|23|`01234576`|`[[5,1],[13,1],[14,2]]`|
|A|89/4|430|23|`01234756`|`[[5,1],[13,1]]`|
|A|90/1|435|37|`01234567`|`[[3,1],[5,1],[8,1]]`|
|A|90/2|436|37|`01234576`|`[[8,1],[15,1]]`|
|A|252/1|1036|23,37|`012345678`|`[[5,1],[8,1],[11,1],[14,1],[19,1]]`|
|A|252/2|1037|23,37|`012345687`|`[[5,1],[8,2],[19,2]]`|
|A|252/3|1038|23,37|`012345867`|`[[8,1],[18,1]]`|
|B|88/3|421|19|`01234657`|`[[3,1],[5,1],[10,1],[11,1]]`|
|B|88/4|422|19|`01234675`|`[[5,1],[14,2],[15,1]]`|
|B|88/6|424|19|`01234765`|`[[5,1],[11,2],[15,1]]`|
|B|89/2|428|23|`01234657`|`[[3,3],[5,3],[10,2],[11,2]]`|
|B|89/3|429|23|`01234675`|`[[5,1],[13,2],[14,1]]`|
|B|89/5|431|23|`01234765`|`[[11,1],[14,1]]`|
|B|90/3|437|37|`01234657`|`[[10,1],[11,2]]`|

Compact outer JSON array＋LF, recursively numeric-sorted, typed / raw grouped / original-colex SHA-256: \(\mathtt{474451c4e13a86658083dd710b4b08588815dd16de72d5a91482456a6b5fbf68}\) / \(\mathtt{87274f0fe3306a86b3b8bf775418f75611935ccc433d91760233a484c79b0ce2}\) / \(\mathtt{c846029b7f9bd11abe35091d20cc4430c444cbc56e56fc2c2fdddb4ea92183be}\). Groups contain \([tag,[alias]]\) with the usual phase/cid/r/complete physical \(D\)/original reference array/mode (plus original colex for the last digest). Positive W4 source replay locates all 17 singleton obligations in the 328/449 remainder after the distinct ten-key weak-first paper receipt. No key from that receipt, the older high-17, or W5 is included. This is the historical proof and source intake; the subsequent B and A proofs retire the 2,956 scan for these precise registered bindings. There is no restoration of the older retired strong-gate 2,396.

## NEON-D9-1217-B：等长私有链不保证固定比较

这是同一八点真下理想 \(H=(a,b,u,v,W,S,R,T)\)、真实完整掩码 \((0,0,1,1,3,5,7,7)\) 的**另一概率问题**。对照由氖猫猫发现，项目用独立的真实下理想递推复算；此处公开整理后的证明和完整模型，不含原答卷或原脚本。

固定删去真不可比 \(R,T\) 后的一条实际余词。二者的释放端相同；设合法孔数为 \(m_R,m_T\)，则共同孔数 \(s=\min(m_R,m_T)\)。复原总重数为 \(m_Rm_T+s\)：异孔各一序，同孔有两个实名次序。共同窗口内交换 \(R,T\) 配对，剩下只在较长一边出现的孔，因此 \(N(R\prec T)-N(T\prec R)=s(m_T-m_R)\)。回到整份原律时，必须按各条余词的真实复原重数合并，不能用等长私人链的长度替代截止或权重。

以下各行把整个尾部掩码接在上述八点之后；统计量是**完整原偏序**的线性扩张数与三方向命中，不是估计。两枚私人严格后继在每一侧各成一条链（Q2a、Q2b），却不能由长度相同推出固定比较平衡。

| 模型 | 完整尾掩码 | 真宽度／最大不可比度 | \((Z,N_{RT},N_{SR},N_{ST})\) |
|---|---|---|---|
| Q2a | \(71,327,191,1215\) | \(5/8\) | \((9296,5838,3784,4921)\) |
| Q2b | \(63,319,831,71,2119,1983,10175\) | \(5/9\) | \((48360,32700,27956,36375)\) |
| Q3 | \(63,103,615,447,2495\) | \(5/8\) | \((13598,8188,8377,9615)\) |

Q2b 的固定 \(R\prec T\) 概率为 \(545/806>2/3\)，但例如 \(S\prec R\) 仍处于普通平衡区间。Q3 是一个真实 13 点模型：所列三个方向的概率都大于 \(3/5\)，前两个仍处于 \([1/3,2/3]\)。不主张 13 点是最小规模，也不否定同头的弱首门有符号评分定理。**零原键、零评级或覆盖变化。**

## Double D7: a common-miss cap and the tight-interval obstruction

This is a different target from both the weak-first-gate path score and NEON-D9-1217-B. Use the real eight-point ideal \((a,b,u,v,C,F,G,e)\), complete masks \((0,0,1,1,3,5,7,7)\), D9, and every actual exterior point strictly above \(a\). Let \(J\) be the exterior points waiting neither \(G\) nor \(e\). This is a downset in the **induced exterior order**, so among complete real exterior words, \(\max_\tau\min(h_G,h_e)=|J|\): the first exterior point that waits either root ends the initial segment in \(J\), and an exterior order can list \(J\) first.

### At most two common misses: structured finite, not paper

Fix a complete actual exterior word \(\tau\), denote its number of completions by \(Z_\tau\), and write \(d_\tau(pq)=53Z_\tau-80N_\tau(p\prec q)\). The one fixed score is
\[
L_\tau=d_\tau(uv)+2d_\tau(vC)+2d_\tau(CF)+d_\tau(FG)+d_\tau(Fe).
\]
Only the two genuinely symmetric root names can be ordered by their cutoffs in the count; the displayed score is unchanged by switching the two. In the order of the eight head labels a necessary envelope for the actual cutoff vector is
\[
a=0,\quad b\le\min(c,g),\quad u\le\min(f,g),\quad
v\le3,\quad c,f\le4,\quad g\le2,\quad g\le h\le5
\]
where \(g,h\) are the sorted two root cutoffs, and the other lower-case letters here are cutoff lengths. No ambient width or separate strict-minority assumption enters this inequality.

On deleting \(G,e\) inside a true carrier, their actual slot lengths have a common lower end. Call them \(A\le B\), and let \(p\) be the number of actual slots before \(F\) from release, zero if \(F\) already occurred. Then \(Z_0=A(B+1)\) and \(N(GF)+N(eF)=(B+2)\min(A,p)+A\min(B,p)\). The extra \(A\) in \(Z_0\) counts the second true same-hole order. The group's exact score is
\[
(211-80[uv]-160[vC]-160[CF])\,Z_0+
80\{(B+2)\min(A,p)+A\min(B,p)\},
\]
where the bracketed events are fixed in the carrier. Individual carriers may be negative.

Eight cutoff blocks suffice. Their coordinate endpoints and the results of the common recursion are:

| Lower cutoff | Upper cutoff | Guaranteed base | Removed debt from first gap | From second gap | Bound |
|---|---|---:|---:|---:|---:|
| 00000000 | 00034405 | 27240 | 7612 | 0 | 19628 |
| 00000011 | 02034025 | 26836 | 11199 | 7100 | 8537 |
| 00000111 | 00230425 | 37096 | 325 | 32079 | 4692 |
| 00001111 | 02134125 | 58892 | 13289 | 34875 | 10728 |
| 00001211 | 01031425 | 74066 | 9424 | 62515 | 2127 |
| 00101211 | 01231425 | 80640 | 10778 | 68023 | **1839** |
| 00002211 | 02204425 | 107228 | 20305 | 71630 | 15293 |
| 00012211 | 02234425 | 231516 | 49342 | 69476 | 112698 |

Choose the first applicable branch \(g=0,\ f=0,\ c=0,\ f=1\); next \(c=1\) split by \(u=0\) or \(u\ge1\); finally \(c,f\ge2\) split by \(v=0\) or \(v\ge1\). Coordinate implications give the displayed block bounds. For reproducibility, initially give each word score 371. In a gap restore an ideal \(B\) of the remaining marked set \(D\), summing **all** legal orders of \(B\) within that same gap. In a group of mass \(z\), placing \(i\) subtracts \(zw\) from the accumulated raw score \(t\) for each still-future target of the five respective edges of weights \(80,160,160,80,80\). Call the resulting pair \(\mathcal B(D,B;z,t)\). For a group that first missed its lower cutoff, the conservative continuation \(M\) is
\[
M(D,j,z,t)=
\sum_{k=j}^{\min_{i\in D}H_i^+}
\min\!\left(0,\ \sum_{\substack{\varnothing\ne B\subseteq D\\ B\ {\rm ideal}}}
 M(D\setminus B,k+1,\mathcal B(D,B;z,t))\right),
\]
with \(M(\varnothing,j,z,t)=t\), and an empty sum zero. A realized \(k\) must combine all its actual ideals before clipping, while a prohibited \(k\) has contribution zero. Summing negative parts therefore gives a lower bound by induction; it does not replace actual exterior weights with equiprobable conditions. To make the table, advance gaps \(0,1,2\), keeping groups still able to meet every lower cutoff; at the first missed lower cutoff apply \(M\) to the remaining head groups. The fully retained base uses only the lower cutoffs, and the gap-2 debit is zero in all rows.

If remaining edge weight is \(w(D)\), prune \(t\ge z w(D)\) as nonnegative and restore all upper possibilities for \(t\le0\) as a lower bound. A remaining singleton needs no sign test; two remaining labels of an edge of weight \(w\) use the same-hole plus early-source expression \(\sum_k\min(0,2t-wz+(H_{\mathrm{target}}^+-k)(t-wz))\), with \(j\le k\le\min(H_{\mathrm{source}}^+,H_{\mathrm{target}}^+)\). In the other mixed cases deduplicate using \((D,k,H^+|_D,(z,t)/\gcd(z,t))\) at **actual first occupied gap \(k\)**, not the recursion start \(j\). The independent check gives respectively \(54,25,18,12,4\) positions for three through seven remaining labels: **113** in total (using \(j\) instead is a different inventory of 101). Thus \(L_\tau\ge1839\) for \(|J|\le2\); the 113 positions still bear the proof. This does not replace the full support-seven route or its 15,568-check family. No original key is added.

### Four common misses: a true tight-interval countercontrol

To the eight physical masks above append
\[
(31,319,959,15,895,1023,8191,2111,32767,35071).
\]
This is a complete true poset of width five and maximum incomparable degree nine. All actual exterior points wait \(v\), so \(K_v=H_8\). The distinct root successors include raw10 only over \(e\) and raw12 only over \(G\); the common-miss set is the four actual points \(\{8,9,11,15\}\). A five-antichain is \(\{4,5,6,7,11\}\); the five chains \(0<2<5<9<10<14<16,\ 1<4<8<13,\ 3<11<15<17,\ 6<12,\ \{7\}\) cover all points.

The original whole-ideal recurrence gives \(Z=3{,}906{,}950,\ N(ba)=1{,}160{,}106\). For
\[
(ab,bu,bv,bF,uv,uC,vC,vF,vG,ve,CF,CG,Ce,FG,Fe,Ge)
\]
the exact hit counts are
\[
(2746844,2618152,3046726,3670712,2588442,3178746,
2591640,3086192,3391856,3391856,2591894,3068619,3068619,
2589975,2589975,1953475).
\]
The actual automorphism \((G\ e)(10\ 12)\) also fixes the final \(1/2\). Among all sixteen incomparable head pairs, only \(Ge\) lies in the strict \((27/80,53/80)\) band; the other listed directions exceed \(53/80\). In particular \(Fe\) is still in the **ordinary** \([1/3,2/3]\) interval. This rejects the tight target when discarding \(Ge\), not ordinary balanced-pair existence, the separate \(|J|\le2\) argument, or any original catalogue grade.

## NEON-D9-1217-A: two late-\(v\) weak-gate pieces and an independent boundary

Here and below, use the same real ideal \(H=(a,b,u,v,W,S,R)=(0,0,1,1,3,5,7)\), real exterior words and fixed price
\[
B=10\delta(vu)+7\delta(Wv)+6\delta(RW)+4\delta(SR)
\]
of the [weak three-roof envelope](#the-weak-three-roof-finite-envelope-seventeen-different-w4-entries). Write \(U,V,w,s,r\) for the corresponding true cutoffs of \(u,v,W,S,R\); \(b_0\) denotes the cutoff of \(b\). The first genuine exterior point enforces \(V>0\Rightarrow \min(w,s,r)=0\), not that both leaf-head cutoffs vanish. For a fixed genuine exterior word, positions refer to physical outer holes; when a fixed named point is in a hole the two sides are distinct actual positions. In the following formulas set
\[
Z(x,y)=xy+\min(x,y),\qquad N(x,y)=\sum_{j=1}^y\min(x,j).
\]
These count the full restorations and the specified first-before-second hits for two nested-from-the-left windows of lengths \(x,y\). In particular the same-hole bonus is counted once in \(N\), twice as orders in \(Z\).

### Q2: the two added late-\(v\) faces (external discovery, independently reviewed)

The externally supplied two pieces are \(V>0,w=b_0=0,U>0\) and \(V>0,s=U=0,b_0>0\). Each contains 280 shapes of the same 2,956-envelope; the arithmetic below, not a sign scan of those shapes, proves positivity.

**First piece, \(w=0\).** Here \(b_0=0\), so \(b\) is forced into the genuine zero hole. With \(u,v\) early the fixed \(W\) is early; the bare scores by late \(S,R\) are \(-69\) (both late), \(126\) (only \(R\)), \(-42\) (only \(S\)), and \(477\) (neither). The two-late score also adds \(216N(s,r)\). Thus if \(s\le r\) the sum is \(39s^2+123s+477+(r-s)(147s+126)\). If \(s=r+t\ge r\), it is \(39r^2+123r+477-t(69r+42)\ge195\) by \(t\le5-r\) (at \(r=0\) the lower bound is \(267\)). With \(u\) early and \(v\) in a fixed late outer hole \(j\), use \(s'=s+[j\le s]\), \(r'=r+[j\le r]\) from the actual split. The corresponding four bare coefficients are \(-30,54,6,192\); the both-late term adds \(60N(s',r')\). This gives \(192+60s'+6(r'-s')(5s'+9)\) if \(s'\le r'\), and \(192+60r'-6(s'-r')(5r'-1)\) otherwise. The latter is at least \(96\) when \(r'\ge1\) (put \(s'=6\), complete the square in \(r'\)), and equals \(192+6s'\) when \(r'=0\).

If the actual \(u\) occupies outer hole \(i>0\), \(S,R\) must follow \(u\), so their left ends agree. For \(s\le r\), swapping the two actual roots sends each \(R\prec S\) restore to a legal \(S\prec R\) restore while retaining the same \(u,v,W\) carrier. If \(v\prec u\), the word contributes at least 3; otherwise \(W\prec v\) makes the half \(SR\) hit enough. The conclusion is for the **same carrier's sum**, not for each word. If \(s=r+t\), \(t>0\), let \(d=r-i+1\). Early \(v\) uses the five actual orders of \(a,b,v,W\), two hitting \(Wv\); \(S,R\) have lengths \(d+t,d\). Its score is \(57Z(d+t,d)+60N(d+t,d)=87d^2+87d+57dt\). Bad late \(v\) can only follow \(u\); each split has \(d't'\le dt+\max(d,t)\) since \(d'\) and \(d'+t'\) receive at most one extra slot and an increase to \(d\) also increases the longer length. The two early orders of \(a,b,W\) then give exact score \(-12d't'\). There are at most four such \(v\) restorations of the fixed \(u\) exterior hole. The net is at least \(87d^2+87d+9dt-48\max(d,t)\ge18\) as \(d\ge1,t\le4\). Late \(v\) before \(u\) gives a hit and is not counted as debt. This proves the first piece and also allows \(U=0\).

**Second piece, \(s=0\).** Now \(u\) is early. Early \(b,W\) give \(477+192V+126r+54Vr+54\min(V,r)\). With \(b\) early and \(W\) in outer hole \(i\le w\), put
\[
A=\min(i,V),\quad a'=(V-i+1)_+,\quad D=\min(i,r),\quad d'=(r-i+1)_+.
\]
These are the actual before/after lengths for \(v,R\) on either side of \(W\). The early/late \(v,R\) partition gives the exact score
\[
E_i=201+195D-75d'-15A+132a'+12Z(A,D)-60Ad'
        +96a'D+24Z(a',d').
\]
For two late labels the four price terms \(12,-60,96,24\) correspond to before/before, before/after, after/before, after/after; opposite sides multiply, same sides include the extra common-hole ordering. For fixed \(V,i\), \(E_i\) increases for \(r<i\); for \(r\ge i\) it is concave in \(r\), so use \(r=i,6\). The jump from \(r=i-1\) to \(i\) is at least \(-72\) and the former bound at least \(141\), hence the \(r=i\) endpoint is positive. At \(r=6\) it decreases with \(V<i\) and increases once \(V\ge i\); the switch \(i-1\to i\) increases by \(144i-99>0\). At \(i=1\) start \(V=1\); at \(2\le i\le5\) use \(V=i-1\). These five values are \(-9,-63,72,351,774\); the only deficits are \(V=1,r=6,i=1,2\), and for \(r\le5\) those two endpoint rows are nonnegative. This bounds early \(b\) when there is no late \(b\).

If \(b\) is in actual late gap \(j\), \(W\) must be after it; for \(j\le i\le r\), put \(z=i-j+1,\ d'=r-i+1,\ A=\min(V,i)+[j\le V]\). With \(v\) early, the score is \(39z-15d'\). With \(v\) late, all negative additions must have \(v\prec W\prec R\), with \(A\) possible \(v\)-positions and \(d'\) \(R\)-positions, each of weight \(-15\). Since these are on opposite sides there is no same-hole duplication of the negative class. Thus the lower bound is \(39z-15d'(1+A)\); for \(i>r\) all words have \(R\prec W\) and score positively. For \(r\le4\), total debit is at most \(15(V+2)\binom{r+2}{3}\), covering all \(j\le i\le r\) and allowing the one real \(b\) split. The early reserve minus this bound is at least \(381\): \(477+126r-30\binom{r+2}3\ge381\) and \(192+54r-15\binom{r+2}3\ge0\). For the two longer \(r\), combine each fixed \(W\) hole with its own early-\(b\) slice, using only the negative parts of the \(j\)-progression:
\[
G_i=E_i-\sum_{j=1}^{\min(i,r)}\{15(r-i+1)(1+\min(V,i)+[j\le V])-39(i-j+1)\}_+.
\]
The braces are affine separately for \(j\le V\) and \(j>V\), with positive slope 39. Sum the positive tail of each interval arithmetically. For fixed \(r\), \(V=1,2,3,4\), the resulting lower bounds after taking \(\sum_{i=1}^5\min(0,G_i)\) and adding the guaranteed \(b,W\)-early reserve are:
\[
r=5:\ (1428,2073,2655,3171),\qquad
r=6:\ (1242,1662,2568,3513).
\]
These are eight short edge substitutions in a closed sum, not the 280 cutoff checks; a bound of \(897\) is not needed. The matched late-\(W\) slices are disjoint for their actual \(i\). A missing true \(b\)- or \(W\)-late hole cannot invalidate these safe clipped sums. This proves the second piece and includes \(b_0=0\).

Independent complete D9, true width-four sharp diagnostics for the original two pieces have respectively suffix \((19,223,479,991,2015)\) with \(Z=701\), hits \((211,400,155,193)\), \(B=909\); and suffix \((37,173,447,959,1983,4031)\) with \(Z=972\), hits \((228,285,245,862)\), \(B=1335\). These confirm true same-hole multiplicity; no diagnostic sign table is a premise.

### Q3: an out-of-gate probability-price control, zero original keys

Extend the same physical \(H\) by \((7,143,415,927,1951)\), with the actual extra root \(X=\mathrm{raw}\,7\). This 12-point true width-five D9 order leaves one ordinary exterior order after deleting \(H,X\). The first genuine exterior \(X\) waits neither \(v\) nor a marked roof. The complete ideal count gives \(Z=3129\), hits \((903,980,818,1628,1039)\) in order \(vu,Wv,RW,SR,ub\), and \(N(ba)=940\). Thus \(B=-2553\) and \(\delta(ub)=-12\): \(B+\theta\delta(ub)\) fails for every \(\theta\ge0\) in this relaxed geometry, while \(SR\) is ordinarily balanced. This does not refute the native first-point gate, the B theorem under that gate, or standard balanced-pair existence. Attribution: Neon A supplied the two Q2 branches and this separate Q3 question/control; the public text and complete-law checks here are independently reconstructed and do not include the private reply or its script.

## Fixed price B on the entire weak three-roof domain (paper, seven exact W4 keys)

The Neon two late-\(v\) faces contributed 560 of the 2,956 source-envelope shapes. The project's local continuation and independent mathematical reviews add 650 to cover all late \(v\) (968, including the original 560) and the early \(v\) zero-roof faces (242). They add the remaining 1,746 with \(V=0,w,s,r>0\) by the separate algebra below. All these counts describe scope, not sign tests. In every branch we prove the same fixed raw score \(B_\tau\ge126\) in **each** complete true exterior word, restoring the true same-hole orders and keeping all cuts in that same word. This says nothing new about the A price.

### Local completion of the zero-roof faces

On \(w=0\), the first Q2 proof already handles \(U=0\) and \(V=0\) (a late \(u\) with \(V=0\) hits \(vu\), so is wordwise positive); the joint early supply is at least \(195\). On \(s=0\) the second Q2 proof includes \(b_0=0\). If \(V=0\), early \(b,W\) give \(477+126r\), early \(b\) with a fixed late \(W\) gives \(201+195\min(i,r)-75(r-i+1)_+\), with at most one deficit of size 54. Late \(b\)'s bound is \(39(i-j+1)-15(r-i+1)\), which can be negative only at \(i=j\le4\) (debts \(51,36,21,6\)); the total is at least \(309\). The late-\(v\) S proof has bounds greater than 126 by its closed sums.

For the remaining \(r=0\) case, \(b,u\) are genuinely forced early. Early \(v\) gives
\[
477-42s+201w+21Z(w,s)\ge267.
\]
For \(v\) at actual late hole \(j\), put \(A=s+[j\le s],D=w+[j\le w],\ell=\min(j,w)\). The full contribution sharing this actual \(v\)-split is
\[
192+6A-15D+147\ell-27 Z(A,D)+63(A\ell+\min(A,\ell)).
\]
It follows by restoring \(W,S\) separately around \(v\); with both late their common holes contribute \(Z\), and the true \(W\)-before-\(v\) portion has exactly \(A\ell+\min(A,\ell)\) restores. The latter counts a genuine same-hole order after the split as well. If \(\ell=0\), \(D=0\); if \(\ell\ge2\), \(A,D\le6\) give a lower bound \(396-57A\ge54\). If \(w=\ell=1\), \(D\le2\) gives at least \(255\). Only \(j=1,w\ge2\) can owe anything: if \(A=0\) it is positive, and otherwise the same expression is at least \(312-120A\ge-408\). The same complete exterior word's early \(v\) group has at least \(477-210+402=669\) in that case and pays once, leaving at least \(261\). This covers the remaining zero cases without borrowing from any other exterior word. The 1,210 accounting is \(968+242\), or \(560+650\); the old, stronger 2,396 bank is a different proof domain.

### Early \(v\), three positive roof cutoffs: analytic proof of the remaining 1,746

Here \(v\) is truly in zero hole. Any word with late \(u\) hits \(vu\) and is individually at least \(3\); discard those words for the lower bound. Fix \(u\) early. The small early-head counts for \((Z,N(vu),N(Wv),N(RW),N(SR))\), by the set of early roofs, are
\[
\begin{array}{c|rrrrr}
\varnothing&8&4&0&0&0\\
W&18&9&7&0&0\\
S&15&5&0&0&15\\
WS&42&14&16&0&42\\
R&11&4&0&11&0\\
WR&37&13&15&14&0\\
SR&33&9&0&33&19\\
WSR&136&36&55&57&74
\end{array}
\]
where an absent endpoint has not yet been compared. These are fixed-head counts, not variable-cutoff evaluations. To see them, after removing \(a,v\), take each legal projected word \(q\) of \(b,u\) and the actual early roofs, length \(m\), with \(\epsilon=[q_1=b]\). Its restoring count is \(m+1+m\epsilon\); its \(vu\) hits are \(\operatorname{pos}(u)+\epsilon(\operatorname{pos}(u)-1)\); its \(Wv\) hits if \(W\) is present are \((1+\epsilon)(m-\operatorname{pos}(W)+1)\). Roof/roof hits retain their fixed relative order and multiply the mass. Indeed \(a\) takes the first hole, except that a leading \(b\) can precede it; \(v\) then has a true choice of every position after \(a\).

**Early \(b\).** The contribution with \(W\) early is
\[
F_0=477+126r-42s-69Z(s,r)+216N(s,r).
\]
For \(W\) at fixed outer hole \(i\le w\), use \(a'=s+[i\le s]\), \(\beta=r+[i\le r]\), \(z=\min(i,r)\), where the new positions come from the real \(W\) split. Restoring \(S,R\) gives
\[
D_i=201+21a'-75\beta+270z-96N(\beta,a')
      +144(a'z+\min(a',z)).
\]
For \(i\ge2\) and \(\beta=1\) this is at least \(396\). Otherwise \(z\ge2,\beta\le7,N(\beta,a')\le a'(a'+1)/2\), so it is at least \(216+261a'-48a'^2+144\min(a',2)\ge342\) for \(1\le a'\le6\); the last bound uses the concave quadratic on \(a'\ge2\) and the value at one. The sum \(F_1=F_0+D_1\), the exact early-\(b\) supply at \(w=1\), is
\[
1086+51r+(18+147r)s-156s^2\quad(1\le s\le r),
\]
with additional slope \(27-165r\) per \(s\) beyond \(r\). The \(s=0\) endpoint is \(873+51r\); the \(s=1\) endpoint is \(948+198r\). At \(s=5\), \(r\le5\), the value is \(1221-783r+156r^2\ge276\) on integers, and for \(r=6\) it is \(1992\). Concavity in the first segment and the nonincreasing slope at the join control all the actual \(s\) (the increment to the join is \(174-165r\), not smaller than the post-join slope). Thus early \(b\) supplies at least \(276\), or at least \(618\) if \(w\ge2\).

**Late \(b\).** Fix its true outer hole \(j\ge1\). Define \(A=w-j+1,\ D=r-j+1,\ C=(s-j+1)_+\), \(p=\min(s,j)\) (the positive-hole \(S\) positions genuinely before \(b\), including the true same-hole order \(S\prec b\)). The late \(b\) cutoff implies \(A,D\ge1\). Both \(W,R\) wait \(b\). For each actual \(W\) position \(1\le i\le A\) in the portion after \(b\), write \(a'=C+[i\le C],\ \beta=D+[i\le D],\ z=\min(i,D)\). The exact signed mass with early \(u\) is
\[
g_i=-15\beta+(54+36p)z-24N(\beta,a')
          +36(a'z+\min(a',z)).
\]
The pieces correspond to \(S\) early (score \(-15\beta+54z\)), \(S\) in a positive hole before the fixed actual \(b\) (score \(36pz\)), and \(S\) after \(b\) (the residual two nested-window terms). The two orders when a real hole splits are counted by the indicators and the \(\min\) term, not by free insertion at the same position twice.

For \(i\ge2,D=1\), the score is at least \(39\), since \(N(1,a')=a'\). If \(D\ge2\) then \(z\ge2,\beta\le7\); for \(s=0\) the two-tail part vanishes and the bound is \(3\). If \(s\ge1\), \(p\ge1\); the same triangular bound yields \(75+60a'-12a'^2+36\min(a',2)\ge75\) on the actual \(0\le a'\le6\). Thus only the **first** \(W\) slot for each actual \(j\) can owe. If \(s<j\) then \(g_1\ge 15j-66\); if \(s\ge j\), use \(\beta\le8-j\), \(a'\le7-j\) in the exact one-slot expression, with \(N(\beta,a')\le a'(a'+1)/2\), to obtain
\[
g_1\ge51j-30+24(7-j)-12(7-j)^2.
\]
Together these bound the \(j=1,2,3,4,5\) entries below by \(-267,-108,-21,-6,9\). For \(w\ge2\) pay the at most \(402\) debt out of the \(618\) supply, leaving at least \(216\).

For \(w=1\) and a possible late \(b\), only \(j=1\) occurs. For \(1\le s\le r\) its exact score is \(L_1=123-15r-12s^2\); beyond \(s=r\) the total \(F_1+L_1\) has extra slope \(39-189r\). At \(s=0\) the total is \(912+36r\), at \(s=1\) it is \(1059+183r\), and at \(s=5\) it is \(1404-930r+168r^2\) for \(r\le5\) (minimum \(126\) at \(r=3\)), or \(1725\) if \(r=6\). Concavity up to \(r\) and the final nonpositive slope bound all the retained \(s\). If no late \(b\) occurs, the former \(276\) bound applies. All debts in this argument are disjoint and charged only to the early part of the **same** original exterior order.

The genuine complete suffix \((13,159,415,991,2015)\) attains \(126\) on the sole exterior chain: \(Z=1230\), hits in B order \(506,304,316,507\), and \(N(ba)=338\). Its 1,154 early-\(b\) restores give \(276\); its 76 late-\(b\) restores give \(-150\). Thus \(126\) is sharp for the mathematical weak gate, not an assertion about which exact physical printed \(M\) occurs on every original W4 reference. The lower bound now follows without the prior 2,956-cutoff **B** sign scan. At the time of this B receipt, A still relied on that shared finite envelope; the later NEON-D section supplies A's full paper replacement.

### Exact transfer: the seven already finite B originals, not the ten A originals

The complete source words, raw physical tails, and colex banks are the seven B rows in the [frozen full intake table](https://github.com/YinzhuCheng/one-third-two-thirds/blob/87b4bcd44faa8ee4c135efe815898d3c5ed13db1/research/d9/D9_V_FIRST_THREE_ROOTS_FIXED_COMPARISONS_PAPER.md#L315-L362): cid88/r3,r4,r6; cid89/r2,r3,r5; cid90/r3, all singleton W4 phase 0/mode 0. Each reference projects to 0123465 and has the same four actual legal inverses \(vu,Wv,RW,SR\) (different from its old original bank). The original full \(K_v\) preemption by a true mask \(\le2\) or \(\le7\) strictly before 19/23/37 proves the complete weak gate as before; it does not imply that \(b,u\) are both forced early. The positive prior F intake has all seven, independently disjoint from subsequent keys. Exact tagged / raw group / original-colex group SHA-256 for the B7 subset (recursively numeric sorted compact outer JSON array + one final LF): \(\mathtt{96ffcf3929f60c33130a75423c45804e3d64e90bba768a996275eac0513827c1}\) / \(\mathtt{5cfa7957b252a040f6c4f7336bb259e1628be7525859b2e9168a876b83d555b6}\) / \(\mathtt{101ddf8b14ab73afae22b60cff9bb3c29a665520e983f8bbd9a0361d7cb50e18}\). This is seven F→P migrations, no new accepted union key, no W5 effect and no declaration that the A-side shared kernel retired.

<a id="weak-three-roof-a-paper"></a>

## NEON-D9-1217-D：弱三屋顶 A 价的完整纸笔

这里的真七头、实际截止及 A 价与上面的弱门相同；始终在原偏序的一条完整真实外词上按合法恢复数计分。以下是对氖猫猫发现的独立复核和本项目补证，不含原答卷或脚本。**Q2 全部 \(2,956\) 个 A 价截止包络坐标现在都有纸笔覆盖**：早 \(v\) 的 1,988，以及依次分流的 \(h_W=0\)（448）、\(h_W>0,h_S=0\)（420）、\(h_W,h_S>0,h_R=0\)（100）。这是一个数学覆盖分母，不是每个原键各做一次的判号。氖猫猫的早 \(v\) 路线经独审修正，本项目补足其余三面；已闭合的 B 价是另一支。

### Q2a：早 \(v\)，锐下界 57

写 \(w,s,r\) 为 \(W,S,R\) 的真截止，\(b_0=h_b\le\min(w,r)\)。若实际 \(u\) 晚出，\(v\prec u\) 恒命中，贡献至少 \(2\cdot32-1-21-17-7=18\) 每词。因此只需计 \(a,u,v\) 全在首孔的部分。令 \(B_{ij}\) 固定 \(b,W\) 的实际外孔 \(i,j\)（首孔记 0），再合计 \(S,R\) 的真双孔；\(i>0\) 时只用 \(i\le j\) 并保留同孔 \(b\prec W\)。同孔的第二种合法实名序从不抹去。

设 \(m=\min(s,r)\)。两者皆早时直接恢复给
\[
B_{00}=972+90r+114s+204m
+291\!\left(\binom m2+(s-r)_+r\right)
-87\!\left(\binom m2+(r-s)_+s\right).
\]
其中 \(r>s\) 的差 \(B_{00}-972=90r+s(216+189s-87r)\)：\(s\ge2\) 时括号至少 \(72\)，\(s=1\) 给 \(405+3r\)，\(s=0\) 给 \(90r\)；另一半直接用同孔加 \(204m\) 及非负配对。这里不使用旧的 \(r>s\) 放宽。

为复核其余块，令 \(k,\ell\) 是 \(S,R\) 的真孔，固定正的 \(j\)。若 \(i>0\) 且 \(k,\ell>0\)，先把 \(b\) 放在该孔其余字之前，每个实际屋顶序给 \(-54+102[S\prec W]+42[R\prec S]\)；\(k=i\) 尚有 \(S\prec b\) 的合法序，另给 \(48(1+[\ell=j])\)；\(k=0\) 给 \(24(1+[\ell=j])\)。若 \(i=0,k,\ell>0\)，系数改为 \((-231,408,168)\)；\(k=\ell=0\) 给 \(312\)，\(k=0<\ell\) 给 \(99(1+[\ell=j])\)，而 \(\ell=0<k\) 按 \(k<j,=j,>j\) 给 \(330,99,-231\)。

这套计数可用四个列公式核查。把正孔系数写作 \(c,A_1,B_1\)，取 \(s=5\) 时，固定 \(R\) 列 \(\ell<j,\ell=j,j<\ell\le5,\ell=6\) 的正 \(S\) 孔和依次为
\[
7c+A_1(j+1)+B_1(7-\ell),\ \
14c+A_1(2j+1)+B_1(13-2j),\ \
7c+A_1j+B_1(6-\ell),\ \
6c+A_1j.
\]
晚 \(b\) 再加 \(72(1+[\ell=j])\)，早 \(b\) 再加 \(99(1+[\ell=j])\)。\(S\) 前缀增量在 \(j\) 前后由正转负，故较大的 \(j\) 取 \(s=0/5\) 两端即可：晚 \(b,j\ge3\) 列正，\(j=2\) 的 \(276\) 支付 \(-18,-60,-48\)；早 \(b,j=3\) 的 \(609\) 支付 \(-126,-63\)，\(j=4,5\) 列正。晚 \(b\) 的 \(B_{11}+B_{12}\) 在 \(s\ge2\) 时前两列至少 \(648\)，后四列只欠 \(-54,-138,-222,-198\)（共 \(612\)）；\(s\le1\) 无此债，单列 \(\ell=1\) 也至少 \(72\)。

剩下三个合块 \(B_{00}+B_{01}\)、\(B_{00}+B_{01}+B_{02}\)、\(B_{00}+B_{01}+B_{11}\) 的 \(\ell\ge3\) 列分别是
\[
48-318(s-1)+546(s-\ell)_++228[\ell\le s],\
-48-549(s-2)+714(s-\ell)_++165[\ell\le s],\
114-372(s-1)+588(s-\ell)_++216[\ell\le s].
\]
公式分别从 \(s=1,2,1\) 起；先前短行保留实际早孔。后列对 \(\ell\) 非增，除 \(r=0,1\) 的直接列外只需 \(r=2,6\)，而前 \(\ell=0,1,2\) 三列的分别下界是 \((1029,288,-42),(1077,387,387),(1029,336,-42)\)。在 \(r=6\) 时，按增加的 \(S\) 行 \(k=0,1,\ldots\) 三个行增量序列为
\[
(2517,54,546k-2406\ (k\ge2)),\quad
(3522,1968,-807,714k-4317\ (k\ge3)),\quad
(2685,468,588k-2796\ (k\ge2)).
\]
前缀最低分别 \(267,300,57\)。\(w=0\) 只需 \(B_{00}\)；\(w=1\) 无晚 \(b\) 用第一合块，有晚 \(b\) 用第三；\(w\ge2\) 用第二合块，若有晚 \(b\)，再由独立的 \(B_{11}+B_{12}\) 及上述较大 \(j\) 的支付计入。这些属于同一外词的原权块，不重复调用晚 \(u\) 的正分。故早 \(v\) 全域 \(A\ge57\)。真实末尾 \((13,159,415,927,1983,4031)\) 为唯一外链，在已列 \(Z=1668\) 及命中 \(616,702,407,441,609\) 处取等；计数是锐例，不是逐坐标判号依赖。

### Q2b：晚 \(v\)、\(h_W=0\)

若 \(u\) 实晚，固定删 \(v\) 的底词：把 \(v\) 插在 \(a\) 之后、\(W\) 之前，或 \(W\) 之后、\(u\) 之前，各有一个真实供体，分别至少 \(18,81\)。它们不相交。若 \(u\) 的实际外孔 \(p_u>h_v\)，不存在 \(u\prec v\) 的坏恢复；否则它们至多 \(h_v-p_u+1+2\le6\) 个，各亏至多 \(15\)。同底词余至少 \(99-6\cdot15=9\)。

若 \(u\) 实早，固定实际晚 \(v\) 孔 \(m\)。按 \(S,R\) 的实际外孔 \((k,\ell)=(0,0),(0,+),(+,0)\)，或两者皆正时 \(k<\ell,k=\ell,k>\ell\)，未计 \(v\) 的同孔分裂前，A 的格贡献依次为 \(456,78,54,-72,-39,33\)。遇 \(m=k\) 或 \(m=\ell\) 添一份，三枚同孔恰三份。设这些裸格之和为 \(F_0\)。实际修正在 \(m\le\min(s,r),\ r<m\le s,\ s<m\le r\)、其余四段分别为
\[
93+33s-72r,\qquad54+33r,\qquad78-72s,\qquad0.
\]
每个实际晚 \(v\) 层 \(F_m\ge-36\)：\(r\le s\) 时裸和至少 \(456\)，修正至少 \(-102\)；\(r\ge s,m\le s\) 可向 \(r=6\) 放低至 \(-36+(s-3)(105s-414)/2\ge-36\)（整数 \(s\)）；\(s<m\le r\) 只需 \(s\le3\)，\(s=2,3\) 下界为 \(273,66\)；\(m>r\) 的剩余无额外负项，裸和最低 \(174\) 或直接正。早 \(v\) 的同外词早 \(u\) 储备 \(B_{00}\ge972\)，只支付这至多四层一次，余至少 \(828\)。它与实晚 \(u\) 的底词供体分开。这个子域在弱门下不需要新的有限判号。


### Q2c：晚 \(v\)，\(h_S=0<h_W\)

此面 \(u,S\) 真早。记 \(V=h_v\)，\(r=h_R\)，晚 \(W\) 真孔为 \(i\)。置 \(p=\min(V,i),q=(V-i+1)_+,d=\min(V,r,i),e=(\min(V,r)-i+1)_+\)。对同一外词，\(b,W\) 早的真储备和固定晚 \(W\)、早 \(b\) 的分数分别为
\[
\begin{split}
O&=972+90r+456V+78(Vr+\min(V,r)),\\
E_i&=312-117p+324q+(99-102p+150q)(r+[i\le r])-102d+150e .
\end{split}
\]
再固定 \(b\) 的真晚孔 \(j\le i\)（若真实 \(b/W\) 同孔，只保符合前驱的序），各孔在同一 \(b,W\) 骨架恢复 \(v\) 的总分
\[
L_{ji}=(r-j+1+[i\le r])(K-24[j\le V])-24(d-j+1)_++39e,\quad K=24-24p+39q .
\]
这是 \(v\) 早时每个真 \(b,W,R\) 架的 24，加上 \(v\) 晚且在 \(W\) 前/后的 \(-24/39\)；同孔额外贡献保留在 \(d,e\) 项。固定 \(i,j\) 若没有真晚 \(b\) 孔，就没有这组。令 \(\beta=99-102p+150q\)，于是 \(E_i\ge e_i=312-219p+324q+\beta r+\min(0,\beta)\)。若 \(K\ge48\)，每个真实 \(L_{ji}\ge0\)（\(r-j+1\) 足以支付 \(d-j+1\) 的负部）；否则为取下界可舍正部并把**非正**行延到 \(j=i\)，得到
\[
\ell_i=(r+1)\sum_{j=1}^i\min(0,K-24[j\le V])-12p(p+1).
\]
在 \(K\ge48\) 时取 \(\ell_i=0\)。\(g_i=e_i+\ell_i\) 随 \(i\) 不增：\(p\) 不降、\(q\) 不升，\(K\) 随之下降，新增扣项非正。因此下界 \(O+\sum_{i\le w}g_i\) 对 \(w\) 离散凹，只需 \(w=1,5\)；对 \(r\) 除正系数的 \(\min(V,r)\) 外为仿射，只需 \(r=0,6\)。依 \(V=1,2,3,4\)，首项依次为 \(393+147r,741+297r,1065+447r,1389+597r\)，前五和依次为 \(561+39r,-492-423r,-702-504r,-42-117r\)。代端点得统一下界 \(486\)。真外尾 \((103)\)、截止 \((0,0,0,1,1,0,0)\) 给 \(Z=207\) 及五事件命中 \(77,45,86,121,93\)，原分 \(1947\) 仅为独立校准。

### Q2d：晚 \(v\)，\(h_R=0<h_W,h_S\)

此面 \(b,u,R\) 真早。记 \(V=h_v,s=h_S\)，按 \(W\) 的真孔 \(j\) 分组。第一组
\[
T_0=972+114s+456V+54(Vs+\min(V,s)).
\]
其中 \(v,S\) 同正孔贡献两序 \(108\)，异孔 \(54\)。晚 \(W\) 固定实际 \(j\ge1\)，令 \(\beta=V+[j\le V],\ \alpha=s+[j\le s],\ x=\min(j,V),\ y=\min(j,s),\ m=\min(\alpha,\beta)\)。真 \(v\) 早、\(v\) 晚且 \(S\) 早、两者皆晚分别给
\[
\begin{split}
&312-231\alpha+561y,\qquad -117\beta+441(\beta-x),\\
&-168(\alpha\beta+m)+189\big(\alpha(\beta-x)+(m-x)_+\big)
+153\big(\beta y+\min(y,\beta)\big).
\end{split}
\]
最后两个最小项是实际同孔的额外实名序。其和 \(T_j\) 随 \(s<j\) 的增量至少 \(240\)，随 \(s\ge j\) 增量负；所以在 \(s=1,5\) 取下界。\(s=1\) 时 \(j=1\) 得 \(117+519V\)，其余为 \(627+498\beta-630x\ge99\)。\(s=5\) 时 \(j\le V\) 为 \(471V-603+(153V-897)j\)，\(j>V\) 为 \(-1074-1140V+(561+153V)j\)，故四个 \(V\) 的总负部至多 \(1734,1848,984,0\)。对 \(V\ge2,s\ge2\)，\(T_0\) 分别至少 \(2436,3000,3564\)；对 \(V=1,s\le4\) 用同样的 \(s=1,4\) 端点，负部至多 \(885\)，储备至少 \(1650\)；对 \(V=1,s=5\)，为 \(2322-1734=588\)。只在同一外词内支付合法的 \(W\) 层，不宣称逐晚层正。

真尾 \((71,207,463,991,2015)\) 取到 \(588\)，真宽四、度9、唯一外链，截止 \((0,0,0,1,3,5,0)\)。\(Z=802\)，五事件命中 \(275,200,230,297,642\)，按 \(W\) 的四个实际孔原分为 \(2322,-876,-786,-72\)，恰 \(588\)；没有循环借款。四面合计纸笔锐界仍为 \(57\)，由早 \(v\) 真例实现。

### Q3：只排除四个指定方向的共同非负价

三组真宽四 D9 模型共享头 \((0,0,1,1,3,5,7)\)，下表附完整外链掩码。\(Z\) 是原扩张数，五列为原事件命中（并非等权条件词统计）。

| 真外链掩码 | \(Z\) | \(ub\) | \(vu\) | \(Wv\) | \(SW\) | \(RS\) |
|---|---:|---:|---:|---:|---:|---:|
|15,143,415,927,1951,4031|2379|806|1020|471|678|1013|
|71,199,463,975,1999|1296|453|266|358|625|1053|
|19,151,407,919,1951,4031|3332|684|745|2495|333|1446|

按 \(\delta=3N-Z\)，前三行的原整数差向量取正权 \(4,5,1\) ，则前四列合成 \((-809,-863,-821,-818)\)。所以没有仅用这四个固定方向的非零非负系数，在这三模型上都给非负分。正权组合只是线性不可行性证书，不是一个新偏序；未对其他方向或五项 A 价作此断言（各模型的 \(RS\) 差为 \(660,1863,1006\)）。**Q3 反控本身零原键、零覆盖变化。**

### 精确接合：十个既有 W4 A 项

原 085 \(\mathtt{v\_first}\) phase 0/mode 0，十个正面有限单别名：cid88/r1,r2,r5；cid89/r1,r4；cid90/r1,r2；cid252/r1,r2,r3。完整原字与 colex 见[原接收表](https://github.com/YinzhuCheng/one-third-two-thirds/blob/87b4bcd44faa8ee4c135efe815898d3c5ed13db1/research/d9/D9_V_FIRST_THREE_ROOTS_FIXED_COMPARISONS_PAPER.md#L340-L353)。它们都投影 \(\mathtt{0123456}\)，物理 \(21,32,43,54,65\) 的实际全原字逆向合法，固定替价并非旧银行。仍保留完整 \(K_v\) 抢先门：缺 \(a\) 或同时缺 \(v,W,S,R\) 的极小真外点，其完整前驱全在头内且支持分别至多 2 或 7；它会严格抢先实际印出的 19/23/37。故与外词分流假设吻合，不加强为早 \(b,u\)。cid252 的两枚真实外点 D23 和 D37 都保留；r3 的另列只在原参考字中换位，不改变物理规范和原权。

递归数值序 compact outer JSON array＋末 LF，typed／raw group／完整原 colex SHA-256：\(\mathtt{80c5b93759bc186bbfed0d6307b07f3f65e89ccef7c532fbcdbdede0eb27fb58}\)／\(\mathtt{c1cf9e7d595413497d74ed0d21c94b585768323bcfd7145469448c67ce8a0cb1}\)／\(\mathtt{16a5ff1fb19c7cdd1f7f56402f2a87ca17e9706cf2ac9290fd533b97e6f871fc}\)。正面在册 F 及后续互斥路径复核见[入账前冻结 W4](https://github.com/YinzhuCheng/one-third-two-thirds/blob/0729f0f35357888861e378ad20eb485ca85c8da8/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L1538-L1564)。本次只十 F→P；此前 B 七已迁。原弱门 17 个**已登记 W4 绑定**的共同 2,956 截止核现在全不承重，只退一个共享核、不乘以17，不删历史内容，不动宽五、接受并集或另一个强门 2,396 核。

### Dropping \(ub\): true first \(W/R\) gates for the ten exact originals

Reuse exactly the weak three-roof physical head \(H=(a,b,u,v,W,S,R)\) of masks \((0,0,1,1,3,5,7)\). On each actual exterior order use the four-direction alternative \(Q_4=32\delta(vu)+21\delta(Wv)+17\delta(SW)+7\delta(RS)\), one fixed price chosen by the true reference. In particular this drops \(ub\) from the five-direction A price but retains \(RS\): it is not the bank ruled out in the preceding Q3. The contribution of one original word is \(96[vu]+63[Wv]+51[SW]+21[RS]-77\). No majority premise on \(b\) is used. For two released names write
\[
 A(x,y)=\sum_{j=1}^y\min(x,j),\qquad K(x,y)=xy+\min(x,y)
\]
for the first-before-second count and the two-order total on their actual positive holes (an equal hole supports two named orders).

**True first \(W\) (paper).** Here \(a,b,W\) are early. If \(u\) is late, fix the named holes and orders of \(u,S,R\). The early \(v\) part supplies at least 221; \(v\) late before \(u\) only helps, and after \(u\) there are at most six actual \(v\)-slots (including those split by \(S,R\)) costing at most 28 each. If \(u\) is early, the three parts with both \(S,R\) early, only \(S\) late, and only \(R\) late have sums \(964+456v,\ 121s+56K(v,s),\ 87r+78K(v,r)\), with the letters now denoting true cutoffs. On both roofs late, pair their named orders in their common windows. At fixed common holes \(i,j\) the sum is \(216-35(v+[i\le v]+[j\le v])\ge6\); the indicators are the two actual splits of \(v\)'s hole. Extra \(S\)-holes when \(s>r\) are positive. If \(r>s\), the remaining debt is at most
\[
 (81+70v)s(r-s)+70\{(r-s)\min(s,v)+s(\min(r,v)-s)_+\}.
\]
The brace is at most \(rv\). Subtracting this debt from the three early reserves leaves constant at least \(964-81\cdot9=235\) and \(v\)-coefficient at least \(70s^2-356s+464>0\), using \(r\le6,\ r\ge s\). This is within the same fixed actual exterior order.

**True first \(R\) (paper).** Here \(a,b,u,R\) are early. The full early-\(v\) reserve is \(E=964+121s+300w-232A(w,s)+329A(s,w)\). It is positive: when \(s\le w\) the two \(A\)-terms have nonnegative sum, and when \(0<w\le s\) the lower endpoint estimate at \(s=5\) is \(1569-811.5w+280.5w^2>0\); \(w=0\) is immediate. For \(v\) at actual late hole \(i\) put \(x=\min(w,i),\, y=\min(s,i),\,p=(w-i+1)_+,\,q=(s-i+1)_+\). Separating each roof's placements before and after \(v\) in its same hole gives
\[
 L_i=456+56(s+[i\le s])+322x-119p
     +21A(x,y)+174A(y,x)+21xq-15yp
     -168A(p,q)-15A(q,p).
\]
If \(w,s>0\), the early term and the first late term give \(1993+198s+166w-400A(w,s)+314A(s,w)\ge565\). For \(s\le w\) the lower bound \(1993-86\cdot15=703\) suffices; for \(w\le s\), taking \(s=5\) gives \(2983-1877w+357w^2\) of integer minimum 565. With a zero roof cutoff both first terms are positive. For \(i\ge2\), the displayed formula is nonnegative if \(w<i\), and if \(s<i\le w\), \(456+322i\) alone pays \((119+15y)p\). If both \(w,s\ge i\), set \(x=y=i\) and bound \(1\le p,q\le6-i\). This gives
\[
 L_i\ge456+56(i+1)+322i+195\binom{i+1}{2}+21i-(119+15i)(6-i)-183\binom{7-i}{2}.
\]
The second layer costs at most 531, and layers 3 and 4 are positive; no other \(v\)-layer occurs in D9. The 565 reserve pays the only possible late debt. Both paper first gates allow the first exterior point also to wait for \(v\).

**Ten exact original domains, not a new grade claim.** Use the ten existing singleton aliases in the original table above (phase 0, mode 0, projection \(\mathtt{0123456}\)): cid88/r1,r2,r5 (true printed 19), cid89/r1,r4 (23), cid90/r1,r2 (37), cid252/r1–3 (23 and 37). The original physical \(K_v\) canonical prefix forces every outsider above \(a\), and a true minimal exterior point missing \(v,W,S,R\) would have complete support \(\le7\) and would legally displace the actual first printed 19, 23 or 37. This uses no assumption of exhaustion of \(K_v\), and keeps both displayed points for cid252.

After removing the \(w=0\) or \(r=0\) cases, the original Q4 residual calculation used **2,246** inputs in the relaxed weak envelope, independently verified by the seven-head ideal recurrence and the 136 genuine head orders: 1,846 with \(v=0\) and 400 with \(v>0,s=0\). The next subsection supplies the paper proof of these 400 later cases. There are no zeros and just these three negative conditional original values:

| \((h_b,h_u,h_v,h_W,h_S,h_R)\) | \(Z_E\) | \(Q_{4,E}\) |
|---|---:|---:|
| \((1,0,0,1,4,6)\) | 1668 | −123 |
| \((1,0,0,2,5,6)\) | 2641 | −227 |
| \((2,0,0,2,5,6)\) | 2753 | −277 |

Fix one actual printed exterior minimum \(M\), using 23 for cid252. It is truly incomparable with \(R\). Group each original order by the same full **named exterior remainder after deleting \(M\)**. Every negative order has \(h_R=6\), exhausting all six exterior incomparables of \(R\); thus \(M\) must be among the first six. Since its original first point waits for \(v\) and \(M\) does not, \(M\) was in positions 2–6. Each genuine remainder has at most five negative orders and owes at most \(5\cdot277=1385\). Restoring \(M\) first in this **same actual poset** is legal. If \(M=19,23\), the resulting cutoffs have \(h_b=h_W=0,\ h_v=1,\ h_S\in\{4,5\},h_R=6\) and \(h_u=1,0\) respectively; their common minimum score is 3539. For \(M=37\), \(h_u=h_S=0,\ h_v=1,\ h_R=6,\ 1\le h_b\le h_W\le3\); their common minimum is 3299. Hence one first-position donor pays each full remainder group, uniquely. Summing the actual signed restores gives strict \(Q_4>0\) for all ten full original domains. At this stage the four-direction route used paper first-\(W/R\) pieces and a 2,246-input finite residue. The first-\(S\) replacement left 1,846 early-\(v\) signs; the three long-window arguments reduce that to 590, and the short-window argument below removes those last signs. The resulting \(Q_4\) proof is paper for these ten original references. It needs no former Q5 \(W/R\) sign tests for these ten keys; it is not another retirement of the 2,956 shared historical envelope or any unverified current-grade transfer.

**Calibration of actual same-hole orders.** With outside masks \((19,71,9,9)\) the original poset is width five, maximum degree eight, and \((Z,N(ba),Q_4)=(27000,7560,340992)\). In original orders \((e_1,e_2,e_3,e_4)\) and \((e_2,e_1,e_3,e_4)\), respectively, the cutoffs are \((0,0,1,2,0,4,1)\) and \((0,0,0,2,1,4,0)\), and the original \((Z_E,N_E(ba),Q_{4,E})\) are \((732,254,7155)\) and \((575,181,3002)\). The first has the conditional majority \(3N_E(ba)=762>732\). Its two true first-late-hole orders of \(v,R\) have 61 and 51 words of scores 1066 and 225, retaining \(u<R\) even if \(u\) shares the same hole. In the second order the two true first-late-hole orders of \(v,W\) each have 25 words of scores \(-821,601\). A negative finer group is consistent with the signed total used here. No original catalogue count or grade is changed by this alternative proof.

### The true first \(S\) gate: paper bounds and paper supply for all ten donor configurations

Keep the same physical head, genuine exterior-word conditions and fixed \(Q_4\) above. The true first point waits for \(S\) and misses \(W,R\), so \(a,u,S\) are early. Write \(V=h_v\le4,\ w=h_W\le5,\ r=h_R\le6,\ B=h_b\le\min(w,r)\). All counts below fix one genuine exterior order; they do not suppose any strict minority of \(b\).

**Early \(W\) and early \(R\) reserves; the actual two-late-roof formula.** When \(W\) is early, \(b\) must be early, and the sum over \(v,R\) is
\[
 P(V,r)=964+456V+87r+78\{Vr+\min(V,r)\}.
\]
If \(W\) is in positive hole \(i\) and \(R\) is early, \(b\) is still early. Early \(v\) contributes 300 and the genuine slots of \(v\) before and after \(W\) give
\[
 d_i=300-119\min(V,i)+322(V-i+1)_+ .
\]
Now fix the positive genuine roof holes \(i,k\) of \(W,R\), and their actual named order at any common hole. Put \(D_i=90-104\min(V,i)+148(V-i+1)_+\). The early-\(b\) sum is \(\Phi=D_i-104[k\le V]\) when \(R\prec W\) and \(\Phi=D_i+148[k\le V]\) when \(W\prec R\), using the extra real \(v\)-slot split by \(R\) on the appropriate side of \(W\). There are \(m=\min(B,i,k)\) true late \(b\)-slots. Per slot the early \(v\) price is 18, the already counted \(v\)-positions contribute one quarter of the early-\(b\) price outside its early \(v\) component 90, and among the new slots split by \(b\) exactly \(\min(m,V)\) are legal and each costs 26. Thus the **exact** sum at these fixed roof positions and order is
\[
 (1+m/4)\Phi-\tfrac92m-26\min(m,V). \tag{S1}
\]
The \(-9m/2\) comes from \(18-90/4\). Both named orders in a common \(W,R\)-hole count separately.

**Endpoint reduction, not a cutoff scan.** Let \(\ell(\Phi,M)\) be the lower bound from (S1) at \(m=0,\min(M,V),M\), with \(M=\min(i,k)\). Since the expression is piecewise affine, this bounds all actual \(B\). Sum these roof terms and \(d_i\) for each \(i\le w\), and add \(P(V,r)\); call the result \(G(V,w,r)\).

For \(V=0\) all terms are positive. For \(V>0\), rows with \(i<V\) are positive: \(D_i\ge74\), and only \(V=4,i=3\) can give negative \(R\prec W\) terms. There they owe at most \(30\cdot3+38(1+2+3)=318\), less than \(d_3=587\). For \(i>V\) and \(r\ge1\), if \(V\ge2\) the first \(R\)-hole already costs more than \(d_i\), and the other roof terms are nonpositive. If \(V=1,r=1\) each such row has balance 3 and the first row is positive; for \(V=1,r\ge2\) the later rows are negative. In the relaxed \(r=0\) boundary there is no first \(R\)-hole: for \(i>V\) one uses \(d_i=300-119V\), of constant sign throughout that tail. These patterns give the minimum in \(w\) at \(w=0\) or \(5\), whatever the middle row \(i=V\) contributes. The actual first-\(S\) gate missing \(R\) has \(r\ge1\); \(r=0\) is used only as a mathematically valid bounding endpoint here.

For \(w=5\), consider adding a roof column \(k\le V\). Put \(t_i^-=\min(0,(D_i-226)/4)\), \(t_i^+=\min(0,(D_i+26)/4)\). Since \(m\le k\le V\), the difference of adjacent column increments is
\[
 (k+1)t_{k+1}^+-kt_k^-+\sum_{i>k}t_i^- .
\]
It is nonpositive: when \(t_k^-\ne0,\ k<V\), the only possibilities are \((V,k)=(3,2),(4,3)\), and \(t_V^-+t_{V+1}^-\) already pays \(-kt_k^-\). The linear-in-\(r\) part and the \(\min(V,r)\) part of \(P\) do not alter the second difference on this range. Thus \(0\le r\le V\) is covered by its endpoints. For \(V<k\le5\) the two split indicators vanish; each \(\ell\) decreases weakly as its allowed \(m\)-interval grows, and the additional same-hole term also decreases weakly since \(D_k=90-104V\) there. Hence the interval \([V,5]\) takes its minimum at an endpoint as well. The sixth \(R\)-column has no tied \(W\)-hole and is computed separately. These are the sixteen explicit evaluations:

| \(V\) | \(G(V,5,0)\) | \(G(V,5,V)\) | \(G(V,5,5)\) | \(G(V,5,6)\) |
|---:|---:|---:|---:|---:|
| 1 | 2647 | 2467 | 2383 | 2410 |
| 2 | 3271 | 2728 | 719 | 310 |
| 3 | 4336 | 4111 | 2167 | 1735 |
| 4 | 5842 | 7700 | 6843 | 6846 |

At \(w=0\) the positive reserve \(P\) suffices. Thus the original true first-\(S\) word is strictly positive. These fixed evaluations arise from the affine and concave bounds, not from scanning the 400 cutoffs.

**Connection to the ten-key Q4 proof.** The 400 formerly finite residual inputs with \(v>0,s=0\) are no longer required. At the end of this first-\(S\) step the other **1,846** early-\(v\) signs still bore the complete ten-key Q4 proof. The three subsequent long-window proofs below replace disjoint subsets of them and keep the three actual negative profiles above. The former ten numerical donor checks are separately replaced without subtracting them again from 1,846. For \(M=37\) the first-position donor is genuinely first-\(S\) with \(V=1,r=6\); the endpoint minimum is at least \(\min(2488,2410)>1385\), using \(P(1,6)=2488\) at \(w=0\). For \(M=19,23\) it is genuinely first \(W\), with \(V=1,r=6\) and \(s=4,5\). Its early-\(u\) portion alone gives the first-\(W\) reserve less the same-word debt, namely
\[
964+456+121s+56(s+1)+522+546-\{151s(6-s)+70(6-s)\}.
\]
This is 1904 or 2604, both above 1385; any late-\(u\) portion is independently positive and is not reused. Thus each unique first-position donor still pays its own genuine remainder class. The separately checked early-\(v\), \(1\le s\le2\) region has 490 inputs with minimum 1227 (the unique minimum is \(h_b,h_u,h_v,h_W,h_S,h_R=(0,0,0,1,2,6)\), \(Z=1077\)). At this stage it was a **subset** of the 1,846, not a second retirement or yet their paper proof. At this stage the alternative proof was still structured finite; the later short-window argument completes the sign proof without changing current grade or source counts.

**True fixed-order check.** On exact tail \((37,165,421,933,1965,4031,8191)\), true width four and D9, the original \((Z,N(ba),Q_4)=(3149,613,8723)\); the four hit counts are \((425,1034,2746,248)\). Successive actual \(b\)-holes give \((Z,Q_4)\) equal to \((2362,11890),(332,-232),(225,-900),(138,-1014),(71,-763),(21,-258)\). The true \(v,W\) same-hole group in hole 2, for example, separates into \(60\) words of \(-1497\) and \(54\) of \(2061\), not one tie direction. The complete genuine restores, rather than their individual negative pieces, are what the proof signs.

### Early \(b,v\) with \(S\) in the long window: 355 paper replacements

Use the same physical head and genuine exterior-word conditions and the same \(Q_4\). Consider \(h_b=h_v=0\), with \(s=h_S=3,4,5\), \(1\le w=h_W\le5\), \(1\le r=h_R\le6\), and \(0\le h_u\le\min(s,r)\). A genuine late \(u\)-word hits \(vu\), and its individual signed score is at least \(96-77=19\). It is therefore enough to show positivity of the full early-\(u\) portion of this same exterior word; all four \(a,b,u,v\) are early in that portion.

Write \(T(x)=\binom{x+1}{2}\), in addition to the earlier \(A(x,y),K(x,y)\). When \(W,S,R\) are late, the eight early head orders have four \(vu\) hits, and the price for a fixed roof order is \(-232+408[S\prec W]+168[R\prec S]\). In particular both named orders in a common \(W,S\)-hole are counted. First fix \(R\) early. The full reserve from \(W,S\) is
\[
 E_0=964+300w+121s-232A(w,s)+329A(s,w).
\]
If \(s\le w\), the last two terms together are nonnegative. When \(w\le s\), the bound at \(s=5\) is \(1569-(1623/2)w+(561/2)w^2>0\). The finite list of scalar endpoint values, not a restore scan, has minimum \(E_0=1038\) on the displayed \(w,s\) range.

Put \(R\) in late hole \(k\), and let \(a_k=w+[k\le w]\), \(b_k=s+[k\le s]\), \(x_k=(s-k+1)_+\), \(y_k=(\min(w,s)-k+1)_+\). The first two are the truly split windows of \(W,S\). The exact contribution from this \(R\)-hole is
\[
 C_k=87+90a_k-81b_k+378x_k
      -232K(a_k,b_k)+408A(b_k,a_k)+168(a_kx_k+y_k).
\]
The first line counts at least one early \(W,S\). In the all-late part, \(a_kx_k+y_k\) counts the configurations with \(R\prec S\); the second summand counts their extra common-hole orders. Without crossing a roof's last hole, only \(x_k,y_k\) decrease and \(C_k\) cannot increase. At a crossing the exact difference \(C_k-C_{k+1}\) is as follows, with \(a,b,x\) taken in the old \(k\)-layer.

| Crossing | Difference | Lower bound here |
|---|---|---:|
| \(k=w<s\) | \(468+344a-64x\) | 836 |
| \(k=s<w\) | \(641+344a-408b\) | 665 |
| \(k=w=s\) | \(555+112a\) | 1003 |
| \(k=w>s\) | \(90+176b\) | 618 |
| \(k=s>w\) | \(297-64a\) | 41 |

Consequently \(E_0+\sum_{k\le r}C_k\) is discretely concave in \(r\), so it suffices to evaluate \(r=0,6\). At \(r=6\), fixing an actual late \(W,S\) order gives eight \(R\)-positions: the six exterior holes and the two extra slots split by \(W,S\), retaining their actual order at a shared hole. Thus \(\sum K(a_k,b_k)=8K(w,s)\), \(\sum A(b_k,a_k)=8A(s,w)\), and \(\sum (a_kx_k+y_k)=wT(s)+\min(w,s)(s+1)\). The second endpoint is
\[
 E_6=1486+930w-446s+(378+168w)T(s)
      -2088K(w,s)+3825A(s,w)+168\min(w,s)(s+1).
\]
For \(w\ge s\) its slope is \(930+168T(s)+1737s>0\). For \(w\le s\),
\[
 E_6=1486-446s+378T(s)+\{930+168T(s)-1920(s+1)\}w+3825T(w).
\]
From \(w=2\) onward its forward difference is at least 3405 for the allowed \(s\). It therefore suffices to take \(w=1,2\). Their values at \(s=3,4,5\) are respectively \((499,317,681)\), \((2407,977,261)\). The two \(r\)-endpoints are strictly positive, requiring no parameter-wise \(Q_4\) sign test.

This replaces 355 of the existing early-\(v\) residual inputs: 105,120,130 at \(s=3,4,5\) (respectively \(5\sum_{r=1}^6(\min(s,r)+1)\)). The 490 checks at \(s\le2\) are disjoint and not deducted. On the true width-four D9 tail \((23,15,415,927,1951,4031,8191)\), \((Z,N(ba),Q_4)=(3369,1050,5790)\); the actual exterior order \((8,7,9,10,11,12,13)\) in zero-based names gives \((Z_E,N_E(ba),Q_{4,E})=(1791,525,681)\). Its \(W,S\) orders at common hole zero give \(211/-950\) and \(177/2436\); at common hole one they give \(75/-1752\) and \(75/1905\). The price is paid on the fixed whole exterior order, not on a chosen tie direction.

### Late \(b\) in the same long window, with one genuinely available late \(u\)-hole

Keep \(h_v=0,\ 3\le s\le5,\ 1\le w\le5,\ 1\le r\le6\), now with \(1\le B=h_b\le\min(w,r)\) and \(1\le h_u\le\min(s,r)\). Hold the same actual exterior word. In the \(u\)-early part the early-\(b\) words are already positive by the preceding proof. If \(b\) is late then \(W,R\) must follow \(b\). When \(S\) is early, each such real \(b\)-hole has score \(18\). When \(S\) is late, the two actual early \(a,u,v\) orders give for each real late \(b\)-position
\[
 -58+102[S\prec W]+42[R\prec S].
\]

**Debt at most \(210K(s,r)\), with the true late weights.** Within the shared \(W,S\) window, pair an order \(W\prec S\) with the word swapping their actual occupied positions. This keeps the original \(b\)-position legal (it only moves \(W\) later), keeps the other names including \(R\), and is invertible on its image, even when \(W,S\) share a genuine hole. If originally \(R\prec S\), a debt of 16 is paid by at least 44. If initially \(S\prec R\), the net debt per paired \(b\)-position is at most 14. For a fixed actual \(S,R\) layout and \(S\) in shared hole \(j\), the latter debt is therefore at most \(14T(j)\). The remaining \(S\)-positions are in extra holes \(j>w\). If \(S\prec R\), the debt is at most \(58T(w)\); if \(R\prec S\), splitting by \(R\) contributes at most \(16(T(w)+w)\le58T(w)\). This takes both true same-hole \(S,R\) orders separately.

There are \(r+[j\le r]\) actual \(S,R\) layouts for a fixed \(S\)-hole \(j\), a nonincreasing weight as \(j\) grows. When \(w\ge s\), every layout owes at most \(14T(5)=210\). When \(w<s\), the weighted mean of the shared-hole bound is at most its uniform mean \(14(w+1)(w+2)/6\) because that bound increases with \(j\). The tail of extra holes has weight fraction at most \((s-w)/s\). Combining it with \(58T(w)\) yields, at \(s\le5\), overall mean bounds \(49.2,115.6,167.2,172\) for \(w=1,2,3,4\). Total debt is thus at most \(210K(s,r)\); no uniform weighting of layouts is assumed.

**One early late-hole payment.** Put \(u\) in its first genuine positive hole, as first name there, keeping \(b,W\) early. For any of the \(K(s,r)\) actual late \(S,R\) layouts, both may follow \(u\) even at that hole, with their two true named orders whenever they coincide. The five early \(a,b,v,W\) head orders all now hit \(vu\) and two also hit \(Wv\). Thus each layout gives at least \(5\cdot19+2\cdot63=221\) units, paying the entire debt once. All other late-\(u\) restores are individually positive, so no erase or reuse of any fixed original word is needed.

The new branch replaces exactly 691 previously required profiles: \(191+235+265\) for \(s=3,4,5\), obtained as \(\sum_{w,r}\min(w,r)\min(s,r)\) in each row. They are disjoint from the 355 early-\(b\) cases and from the finite \(s\le2\) region. On the same physical head the true width-four D9 tails \((19,13,269,927,1951,4031,8191)\) and \((19,9,269,927,1951,4031,8191)\) illustrate why the first positive \(u\)-hole matters. Hold the actual zero-based exterior word \((8,9,7,10,11,12,13)\). Removing only \(u<\mathrm{raw8}\) opens this first late hole; the real prerequisite \(u<\mathrm{raw9}\) stays in place. The fixed-word counts go from \((Z,N(ba),Q_4)=(2753,668,-277)\) to \((3609,869,35760)\), with the 856 new original words contributing \(36037\). The original negative profile has \(h_u=0\) and is **not** signed by this theorem.

**Remaining dependencies.** After the first-\(S\) gate the early-\(v\) residue was 1,846. The first two disjoint long-window replacements left \(1846-355-691=\mathbf{800}\) finite profiles at that stage of the ten-key \(Q_4\) proof, before the final long-window replacement below. Of them 210 have this long window, late \(b\), and \(h_u=0\); the other 590 are not in this long-window range (including, not in addition to, the 490 short-\(S\) check). The true negative groups in the residual proof still use the paper donor mechanism above. This was an intermediate finite-dependency count; the last two replacements below finish the ten-key sign proof without changing a native grade or catalogue count.

### Late \(b\), long \(S\), and \(u\) forced early: the last 210 long-window signs

Retain the same physical head, real exterior word and score. Now \(h_v=h_u=0\), \(3\le s\le5,\ 1\le w\le5,\ 1\le r\le6,\ 1\le B=h_b\le\min(w,r)\). The complete score of this fixed word is strictly positive for \(r\le5\), and is at least \(-300\) for \(r=6\). It need not be positive per word at \(r=6\).

**True same-hole orders and the \(r=B\) prefix.** Fix positive \(W,R\)-holes, their real order even at a tie, and let \(c,d\) be the smaller and larger holes, \(m=\min(B,c)\). Set
\[
 L=18+44\min(s,c)+\gamma(\min(s,d)-c+1)_+-16(s-d+1)_+,
 \qquad \gamma=\begin{cases}-58,&W\prec R,\\86,&R\prec W.\end{cases}
\]
The scores from early and late \(b\) are \(4L+18\) and \(mL+44\min(m,s)\), respectively. The extra 18 belongs to early \(b\) (early \(S\) then gives \(90=4\cdot18+18\)); the late term counts the extra true slots of \(S\) split by \(b\). The \(R\)-early reserve is the preceding \(E_0>0\).

For the \(R\)-column \(k\le B\), \(m=c\). A \(W\)-hole above \(k\) contributes positively, so bound the column at \(w=k\). If \(k\le s\), use the \(k-1\) orders \(W\prec R\), both orders at \(k\), and the \(W\)-early term \(384+297s-378k\). In the \(i<k\) terms \(L=102i-42k-16s-56\). Summation gives an affine bound in \(s\); the column lower bounds for \(k=1,\ldots,5\) are \(1027,1394,1679,2283,3359\). If \(k>s\), starting at \(k=s+1\) and adding only positive terms gives respectively \(956,1807,2886,4223\) for \(s=1,\ldots,4\). These bounds allow the shorter \(s=1,2\) for the prefix arithmetic, but this replacement is only for the stated long window. Hence the endpoint \(r=B\) is strictly positive.

**Concavity through \(r=5\).** For a fixed genuine late \(b\)-hole \(j\), put \(x=w-j+1,\ y=(s-j+1)_+,\ t=k-j+1,\ a=x+[t\le x],\ d=y+[t\le y]\). For \(k\ge B\) the actual \(j=1,\ldots,B\) stay fixed. Their contribution in column \(k\) is
\[
 D a-58K(a,d)+102A(d,a)
   +42\bigl(a(y-t+1)_++(\min(x,y)-t+1)_+\bigr),\qquad D=18+44\min(s,j). \tag{3}
\]
The first term includes early \(S\) and its true positions before \(b\); the last one preserves actual \(R\prec S\), including ties of hole. With no cutoff crossing this is nonincreasing. At \(t=x<y,\ t=y<x,\ t=x=y,\ t=x>y\), respectively, the old column minus the new one is
\[
 D+86a-16(y-t+1),\quad 86+86a-102d,\quad D+28a+42,\quad D+44d,
\]
all positive. The only other crossing is \(k=s>w\), where the difference for this late \(b\)-layer is \(-16x\). Before the fifth column this implies \(w\le3\), so the preceding early-\(b\) column difference minus the full late debt is at least
\[
 297-64w-16\sum_{j=1}^B(w-j+1)\ge9 .
\]
The complete prefix sum on \([B,5]\) is therefore discretely concave. Only its two endpoints are needed; the sixth \(R\)-hole is handled separately.

**The endpoints \(r=5,6\).** Set \(z=r-j+1\ge x,y\). Summing (3) through the true \(R\)-holes of layer \(j\) gives
\[
 L_j=D x(z+1)+(z+2)\{-58K(x,y)+102A(y,x)\}
       +42\{xT(y)+\min(x,y)(y+1)\}. \tag{4}
\]
If \(x\ge y\), then \(A(y,x)\ge K(x,y)/2\), and the middle term costs at most \(49x(z+1)<D x(z+1)\). If \(x\le y\) and \(w\ge3\), divide by \(x\) to obtain
\[
 (18+44j)(z+1)-(z+2)(58y-51x+7)+21(y+1)(y+2).
\]
It decreases with \(y\le z\) and increases with \(x\); \(y\le6-j,\ x\ge\max(1,4-j)\) and the two \(z\)-endpoints give lower bounds \(164,307,370,546,560\) for \(j=1,\ldots,5\). The early-\(b\) reserve is independently positive. For \(w=1,2\), substitute \(K(w,s)=w(s+1)\), \(A(s,w)=T(w)\), and \(y=s-j+1\) in (4) and the early-\(b\) reserve. The resulting quadratics \(\alpha s^2+\beta s+\eta\) are:

| \((w,r,B)\) | \((\alpha,\beta,\eta)\) |
|---:|---:|
| \((1,5,1)\) | \(294,-2123,4690\) |
| \((1,6,1)\) | \(294,-2494,5149\) |
| \((2,5,1)\) | \(399,-4070,12112\) |
| \((2,5,2)\) | \(420,-4397,13254\) |
| \((2,6,1)\) | \(399,-4731,13453\) |
| \((2,6,2)\) | \(420,-5116,14803\) |

Completing the square gives continuous lower bounds \(1008311/1176>0\) and \(-164812/1176>-141\) in the first two rows. The last four decrease on \([3,5]\) and give \(1737,1769,-227,-277\) at \(s=5\). For integer \(s=3,4\) the \(r=6\) rows are positive except for \((1,6,1)\) at \(s=4\); the three exact negatives remain those displayed above (\(-123,-227,-277\)). The paper payment only needs the uniform lower bound \(-300\). The original width-four D9 control with tail \((19,13,269,927,1951,4031,8191)\) has full \((Z,N(ba),Q_4)=(6594,1871,20079)\). On its fixed exterior word \((8,9,7,10,11,12,13)\), early \(b\) gives \(2379\) words and \(261\) points; late \(b\) gives \(374\) words and \(-538\), totaling \(2753/-277\).

**Same true exterior remainder and current dependence.** Every potentially negative restored order in the ten original domains has \(r=6\), so \(R\)'s six exterior incomparables are exhausted. Fix the same printed outer minimum \(M=19,23\), or \(37\) (use \(23\) on cid252), and delete it from the actual named exterior word. Because \(M\parallel R\) and misses \(v\), a negative restoration can use only positions 2–6: the actual first exterior point in the negative order waits for \(v\). There are at most five such restorations, owing at most \(5\cdot300=1500\). The unique legal restoration of \(M\) first stays within the identical genuine remainder group. At \(M=19,23\), the first-\(W\) paper reserve above remains at least 1904 (\(s\in\{4,5\}\), \(V=1,r=6\)); at \(M=37\), the first-\(S\) reserve is at least 2410. Each group is strictly positive with at least 404 units left, without reusing a donor.

These 210 profiles have \(B\ge1,h_u=0\), 70 for each \(s=3,4,5\). They are disjoint from the 355 early-\(b\) and 691 genuinely late-\(u\) replacements, and from the short-\(S\) 490. Thus this long-window step takes the residual signs from \(800\) to **590**. The short-window result below then removes the remaining 590; no earlier shared \(Q_5\) kernel or original key is retired by the present long-window step.


### The remaining short \(S\) windows: completion of the ten-source \(Q_4\) proof

In the residual envelope \(h_v=0,\ w,r\ge1\), the only uncovered inputs have \(s=0,1,2\). In each put \(B=h_b\) and \(U=h_u\), with \(0\le B\le\min(w,r)\), \(0\le U\le\min(s,r)\). A word with \(u\) actually late always hits \(vu\), so contributes at least \(96-77=19\). It is enough to sign the early-\(u\) sums below; they also apply when positive \(u\)-holes are available.

- **\(s=0\).** The genuine first exterior waits for both \(v,S\). Use the first-\(S\) calculation with \(V=0\): the early \(W\) reserve is \(964+87r\), the \(W\)-late/\(R\)-early terms give 300 per hole, and each genuinely ordered pair of late \(W,R\) holes gives \(90+18m\) from (S1). Here \(m\) is the actual number of late \(b\)-slots. All are positive.
- **\(s=1,2\), \(b\) early.** The same \(E_0,C_k,E_6\) identities apply. Each of the five crossing differences in the early-\(b\) argument is positive for these shorter \(s\) as well: for \(k=w<s\), \(x_k\le s\) and \(a_k\ge2\); for \(k=s<w\), \(b_k=s+1\) and \(a_k\ge s+2\); at \(k=w=s\) and \(k=w>s\) positivity is direct; for \(k=s>w\) the difference is \(297-64w\ge233\). Thus concavity permits \(r=0,6\). The \(E_0\) bound is unchanged; at \(r=6\) the necessary starts \((s,w)=(1,1),(2,1),(2,2)\) give \(2501,1227,4551\), directly from the same endpoint formula. Beyond \(w\ge s\) its slope \(930+168T(s)+1737s\) is positive.
- **\(s=1,2\), \(b\) late.** Use the actual column of (3) at each legal \(j\le\min(k,B)\). When \(w\ge s\), we have \(a\ge d\), hence \(A(d,a)\ge K(a,d)/2\). Since \(D\ge62,\ d\le3\), the first three terms of (3) are at least \(62a-7K(a,d)\ge34a\); the last term is nonnegative. The only case \(w<s\) is \(w=1,s=2\), with \(j=B=1\). Its six true \(R\)-columns are \(176,-26,-10,-10,-10,-10\); every initial prefix is at least 110. These are successive terms of (3), not separate cutoff-profile signs. Their sum with the early-\(b\) reserve is strictly positive.

The disjoint envelope counts are:

| \(s\) | \(B=0\) | \(B>0,U=0\) | \(B>0,U>0\) | total |
|---:|---:|---:|---:|---:|
| 0 | 30 | 70 | 0 | 100 |
| 1 | 60 | 70 | 70 | 200 |
| 2 | 85 | 70 | 135 | 290 |

These are \(100+200+290=590\); in particular the old short-\(S\) 490 already belongs to this range. Combining the true first-\(W/R/S\) gates and the five disjoint deductions \(400+355+691+210+590=2246\) leaves **no active cutoff-profile sign test** for this four-price route. The ten numerical first-position donor tests are replaced by the same-remainder paper bounds, not subtracted a second time. All true negative words lie in the long \(u\)-early corner: the chosen actual printed \(M\) has at most five negative restorations per genuine remainder, owing at most 1500, with one admissible first restoration worth at least 1904. This is a strict sign of the sum over actual outside orders in the same poset.

Consequently the **\(Q_4\) proof for the ten exact original references** (the frozen A aliases listed above) is now paper throughout: the native canonical-prefix bridge supplies the actual head and real minimal \(M=19,23,37\); the four scored directions are unchanged legal inverses of those references, so the original majority bridge is used on the same fixed comparisons. The earlier Q5/2,956 shared evidence is not counted as another retirement. The [existing W4 source receipt](https://github.com/YinzhuCheng/one-third-two-thirds/blob/5778014e0ebcc1b486f856c82699765f9090fc1d/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L1566-L1572) already accepted these exact ten singleton originals as P by the earlier five-direction A proof: W4 therefore has **zero** net change. The new four-direction proof is a simplification. The same ten normalized singleton keys occur in the frozen W5 denominator, as these are actual width-four entries under the same normalization, but this is not a receipt for their current W5 grades. No W5 move is asserted without the same-width current P/F/U anti-join.

### A separate true extension: two opposite children of one \(v\)-successor

Keep the same true seven-point ideal, \(Q_4\), and D9. Assume every exterior point truly waits for \(v\). In the exterior there are real points \(F,Y_W,Y_S\) with complete strict predecessor sets exactly
\[
 D(F)=\{a,u,v\},\qquad
 D(Y_W)=D(F)\cup\{F,b,W\},\qquad
 D(Y_S)=D(F)\cup\{F,S\}.
\]
All three are incomparable with \(R\); in particular the two children cannot wait for each other. No original printed bare \(W/S\)-minimum is required here, and there is no minority hypothesis on \(b\) in the sign proof. Then the complete original \(Q_4(P)>0\).

Indeed all true exterior words have \(h_v=0\). The paper first gates, short windows and long late-\(u\) payment leave possible negative words only with \(U=0,r=6,s\ge4\), each owing at most 300. Fix the actual named exterior remainder after deleting all of \(F,Y_W,Y_S\). In a negative restore they must all occur in the first six positions, by the saturation of \(R\)'s degree. The real \(Y_S\) waits for \(S\), so is in slot 5 or 6; the other two must obey \(F\prec Y_W\). There are at most \(2\binom52=20\) negative restorations in this true group.

The complete predecessor sets make both first triples \((F,Y_W,Y_S)\) and \((F,Y_S,Y_W)\) legal against the very same remaining word. For \(r=6\) their real cutoff parameters \((B,U,h_v,w,s,r)\) are respectively \((1,0,0,1,2,6)\) and \((2,0,0,2,1,6)\), and the short-window identities give \((Z_E,Q_{4,E})=(1160,1337),(1200,6984)\), totaling 8321 points against at most 6000 owed. The possible \(r=3,\ldots,5\) in groups without a negative restore also have strictly positive short-window sums. Each donor is counted in only its own deletion group. The true width-four D9 tail \((13,159,173,415,1439,4031,8191)\) gives original \((Z,N(ba),Q_4)=(5442,1418,8511)\). This is a separate whole-poset mechanism, not an additional deduction from the 210, the 590, or a native key.


## NEON-D9-1217-E：两真截止的联动、固定评分与一个真实反控

只收独立复核通过的 Q1、Q2 的前四种条件及 Q3 的上端。不把按真实外词加权的截止当作彼此独立，不把这节写进现役目录。沿用实际八头 \(H=(a,b,u,v,C,F,G,e)\) 的完整掩码 \((0,0,1,1,3,5,7,7)\)。设 \(Z_\tau\) 是固定一条完整真实外词 \(\tau\) 后的原补全数，\(N_\tau(ij)\) 是 \(i\prec j\) 的真命中，定义
\[
d_\tau(ij)=53Z_\tau-80N_\tau(ij),\qquad
L_\tau=d_\tau(uv)+2d_\tau(vC)+2d_\tau(CF)+d_\tau(FG)+d_\tau(Fe).
\]
对某一方向说“高”指它的**完整原律**概率严格大于 \(53/80\)，不指每条外词。保留外词到首真后继前的可用截止，之后的外点只是固定该词条件下已在头后，不添加偏序关系。

### Q1：删一条真实边会改变联合权重

在两个点的允许首孔相同、实际孔长 \(m<n\) 时，合法恢复数是 \(mn+\min(m,n)=m(n+1)\)，其中同孔的两种实名顺序都是真词。把 \(H\) 分别接上真完整尾 \((27,319,895,1919,3967)\) 和 \((27,319,831,1919,3967)\)，正好删 \(G\prec z_3\)。在 65 条相关删 \(G,e\) 底词上，每条多一个 \(z_3,z_4\) 之间的真实 \(G\) 孔，逐底词增 \(n+1\)，合计增 586 个原扩张。独立复得命中增量 \(uv,vC,CF,FG,Fe,Ge=(355,357,409,586,464,195)\)。两形的 \((Z,L,N(FG),N(Fe),N(Ge))\) 分别是 \((2996,10476,1863,2229,1987)\)、\((3582,-7078,2449,2693,2182)\)。后形的 \(uv,vC\) 分别为 \(2354/3582,2148/3582\)，都不高；因此它不是四高或 Q3 的反例。只给变边前后联合恢复与原权变化的真校准。

### Q2：四种足够入口，前三种为结构化有限

写 \(O=P\setminus H\)，\(J=O\setminus(U(G)\cup U(e))\)，\(A=U(G)\setminus U(e)\)，\(B=U(e)\setminus U(G)\)。共同入口是真宽五 D9、\(|J|=3\)、所有外点真等 \(v\)，加相应高向条件。前三种是 \(|B|=0\)、\(|A|=0\)、\(|A|,|B|\le1\)。每种 \(h_v=0\)，\(h_C,h_F\in\{0,\ldots,4\}\)，\(h_b\le\min(h_C,h_G,h_e)\)、\(h_u\le\min(h_F,h_G,h_e)\)。\((h_G,h_e)\) 取 \([0,3]\times[0,5]\)、\([0,5]\times[0,3]\)，或 \([0,4]^2\) 且 \(\min\le3\)。前两由真实外点集合给单窗，第三由至多三枚共漏点给首个实际 \(G/e\) 后继，不能把两个窗独立扩大到四。

取固定非负线性组合价，第一种
\[
W_1=10d(uv)+20d(vC)+18d(CF)+20d(FG)+d(Fe),
\]
第二种 \(W_2\) 交换末两个系数；第三种
\[
W_3=2d(bu)+11d(uv)+16d(vC)+17d(CF)+7d(FG)+7d(Fe).
\]
第三种**另要 \(bu\) 高**。原 Q2 规定的十二个高向为 \(ab,bu,bv,uv,uC,vC,bF,vF,CF,vG,CG,FG\)，包含上述实际使用的方向；不能在第三种偷换成四高。依 \(g=\min(h_G,h_e)=0,\ldots,3\) 每值有 \(9-2g\) 对，独立允许的 \(b,u\) 截止和各为 \(\sum_{c=0}^4(\min(c,g)+1)\)。故每价有限包络恰 2,100：按固定真实外词从首孔逐点恢复真头理想，某头只在前驱齐且尚未越实际截止时可放，外标只在所有当孔到期头已放后才能推进，同孔实名顺序各算一次。用同一有符号权回加，三价逐真实外词整数下界分别 \(93,702,93,702,1,280\)。这里仍有有限判号；虽不需运行外援包，不能称前三种纸笔。\(W_1,W_2\) 用 \(uv,vC,CF,FG\) 高推出 \(Fe<53/80\)；\(W_3\) 在这些方向及 \(bu\) 高时亦同。第四种以原权平均条件 \(\mathbb E_{\rm orig}g\le2\) 接下节，和前三不是互斥分区。

### Q3：原权平均条件只给严格上端

在完整真 \(H\) 下理想、所有外点在 \(a\) 之上、D9 的条件下，不加宽度或 \(|J|\) 假设。\(h_v\le3\)、\(h_C,h_F\le4\)、\(h_G,h_e\le5\) 以及前式的 \(h_b,h_u\) 约束给保守有限包络
\[
4\sum_{g=0}^5(11-2g)\!\left(\sum_{c=0}^4(\min(c,g)+1)\right)^2
=15,568.
\]
同一真插位核给逐外词整数不等式 \(L_\tau+7Z_\tau(g_\tau-2)\ge10,476\)。有两个对称的取等截止向量，其中一个按 \((h_b,h_u,h_v,h_C,h_F,h_G,h_e)\) 为 \((0,1,0,0,1,2,5)\)。若**额外假定** \(\mathbb E_{\rm orig}g=\sum_\tau Z_\tau g_\tau/\sum_\tau Z_\tau\le2\)，原律回加得 \(\sum_\tau L_\tau>0\)；四高时前四项原总和均负，故 \(d(Fe)>0\)，即 \(Fe<53/80\)。不证明下端或平衡，也不从四高推得这个额外平均条件。

**未覆盖的第五种，另有真实反控。** 在上述 \(H\) 接 \((9,265,777,1919,1967,1919)\)：三枚共漏在此是 \(J=\{8<9<10\}\)，且都真低于 \(11,12,13\)；私有组 \(A=\{11,13\},B=\{12\}\)，全外等 \(v\)，真宽五、度9。六条实际外序每两条分别给 \((h_C,h_G,h_e;Z_\tau)=(3,3,4;18956),(3,3,5;21532),(4,4,3;21980)\)，总 \(Z=124936\)、\(g=3\) 恒定。这个例子排除忽略相互制约的截止独立性论证，且不具有所要求的完整高向条件，不是上面结论的反例。剩余域仍包含 \(J\) 真低于补集，不能以“\(J\) 不低于补集”画掉；具体是 \(|J|=3\)、全外等 \(v\)、两私有组非空且 \(\max(|A|,|B|)=2\)、\(\mathbb E_{\rm orig}g>2\) 的残支。本节没有给该支任何正分常数，也未接收新原键。

## NEON-D9-1217-G：共同漏数的同号首门与异号障碍

沿用 E 的真八头 \(H=(a,b,u,v,C,F,G,e)\)、完整头掩码 \((0,0,1,1,3,5,7,7)\)、方向 \(d(ij)=53Z-80N(i\prec j)\)。本节只收经独立核验的 Q1、Q2 范围以及 Q3 两个证据；不公开外援原件，不接任何原键。所有外点真等 \(v\)（故 \(h_a=h_v=0\)），设 \(g=\min(h_G,h_e)\)，实际 \(h\) 由同一完整真外词中首真后继确定，无后继时才用该词长度。下列 \(h\) 六元组一律按 \((h_b,h_u,h_C,h_F,h_G,h_e)\)。

### Q1：三个实际权重不能视为等权条件组

E 中的完整尾 \((9,265,777,1919,1967,1919)\) 给六条真外词。其三型及实际原恢复数为：

| \(h\) | 真外词数 | 每词 \(Z\) |
|---|---:|---:|
|\((3,3,3,3,3,4)\)|2|18956|
|\((3,3,3,3,3,5)\)|2|21532|
|\((3,3,4,3,4,3)\)|2|21980|

原权是 \(2\cdot18956,2\cdot21532,2\cdot21980\)，不是各三分之一。\(g\) 恒为 3，且 \(h_C=h_G\) **只在这个真校准中**成立；这里的对应剩余点都真等 \(C\)，换成一般 \(A\)（有的点等 \(C\)，有的不等）时不能只靠记号把两个截止等同。类似地，涉及 \(U(C)\cap J\) 的 \(h_C\le2\) 推断只在 \(J\) 真统一占据前三外位时成立，不能不读实际外序。

### Q2：\(g\equiv3\) 且首出对 \(C\) 同号，空掉四高入口（结构化有限）

在真头、全外等 \(v\)、D9 的共同真域内，要求 \(g=3\) 对每条真外词成立；此外，所有真实外部极小元是否等 \(C\) 的答案相同。等价地，每个真实可首出的外点都等 \(C\)，或都不等 \(C\)，分别强制所有真外词 \(h_C=0\) 或 \(h_C\ge1\)。这两个是**整体**入口，不能把“同号”改成按条件外词挑评分。

由真实头关系与度界，
\[
0\le h_C,h_F\le4,\qquad 0\le h_G,h_e\le5,\qquad
h_b\le\min(h_C,g),\quad h_u\le\min(h_F,g).
\]
\(g=3\) 时 \((h_G,h_e)\) 有五组；\(h_F=0,\ldots,4\) 下的 \(h_u\) 选择数合计 \(1+2+3+4+4=14\)。若 \(h_C=0\) 则 \(h_b=0\)，共 \(70\) 个真窗包络坐标；若 \(h_C=1,\ldots,4\)，相应 \(h_b\) 选择数 \(2+3+4+4=13\)，故 \(910\) 个。

精确核验仍按真实插位：对头的每个合法实名词，各标签从 0 至其 \(h_i\) 取弱增孔。逐名作前缀和 \(A'(k)=\sum_{j\le k}A(j)\)，越实际 \(h_i\) 置零，并按该实名词的确定命中累计原分。或等价地以已放真头理想与已通过的真外前缀作状态：只有完整头前驱齐备且未越真实截止才放头，只有所有该孔到期的头点已放才推进外词。两种写法都保留同孔合法的不同实名序。\(h_C=0\) 的 70 格给 \(d(vC)\ge10080\)，最小在 \((0,0,0,0,3,3)\)；\(h_C\ge1\) 的 910 格给 \(3d(uv)+d(CF)\ge11616\)，最小在 \((0,0,1,4,3,3)\)。另核 \(h_v=h_C=0\) 且不固定 \(g\) 的允许包络，仍有 \(d(vC)\ge3960\)。

每个同号入口必须在完整原律按 \(Z_\tau\) 合并；由正价，分别排除 \(vC\) 高，或排除 \(uv,CF\) 同高。因此这个结论使先前 \(uv,vC,CF,FG\) 四高门在所指域内**为空**，并不在一个非空四高子域内另外证明 \(Fe\) 的端点。70/910 是承重结构化有限，不是纸笔或原键数。

### Q3：真高门边界与五向量的局部评分障碍

**一个真实的非恒 3 高门模型。** 同一 \(H\) 追加完整物理掩码 \((15,31,575,1919,703,447)\)。真宽五、最大不可比度 9，40 条外序的原扩张总数 \(162833\)。\(g=0,1,2,3\) 的原恢复权分别为 \(0,21578,59807,81448\)，故 \(\mathbb E_{\rm orig}g=385536/162833>2\)，且非恒 3。六方向 \((uv,vC,CF,FG,Fe,bu)\) 的原命中为 \((108279,108534,108526,109911,95305,109137)\)。四个前述高向严格过线；然而 \(Fe=95305/162833<53/80\)，所以它是真边界模型、**不是** \(Fe\) 上端的反例，也不扩张先前已证覆盖。

**抽象截止组合只排统一逐词非负权。** 下列五个合法包络向量用同一真孔核复得其整数 \(d\) 向量。最后列是证书的正系数，不是同一真偏序的外词权；若把单行先归一化成概率，组合权还须乘该行 \(Z\)。

| \(h\) | \(Z\) | \(d(uv),d(vC),d(CF),d(FG),d(Fe),d(bu)\) | 系数 |
|---|---:|---|---:|
|\((0,0,0,1,3,5)\)|3442|\((-5894,17306,-2694,-5094,-23814,-3974)\)|550|
|\((0,0,1,2,3,5)\)|6744|\((10552,-40008,15672,31512,-14088,3192)\)|77|
|\((0,0,1,3,3,5)\)|8222|\((21206,-48074,-24234,90806,23766,-2634)\)|7|
|\((0,0,0,0,5,3)\)|2444|\((-12228,12412,24252,-28788,-18868,3132)\)|181|
|\((0,0,1,3,5,3)\)|8222|\((21206,-48074,-24234,23766,90806,-2634)\)|186|

六列加权和为 \((-549706,-594026,-562506,-529786,-541306,-1881386)\)。故不分真实 \(C\) 首门时，在这个包络的五行上不存在一个固定的六方向非零非负权，使所有单词组评分非负。裸系数在 \(h_C=0\)／其余为 \(731:270\)，不是 73:27 的原恢复质量；按各 \(Z\) 归一才对应 \(2335464:2106134\)，也不能假定某个真实模型实现了这份组合。

开放域不止 \(C\) 首门混合：\(\mathbb E_{\rm orig}g>2,\ g\) 非恒 3，且所有真实外极小元都不等 \(C\) 时，也没有由本节得到全域结论。不得把局部有限刻画写成第五类全证、\(Fe\) 的下端或普通平衡。零原键，宽度和 B.6 均不改级。

## Three different roof releases: a static two-price selector with a true outer-word transfer

Let the true ideal \((a,b,u,v,X,Y,Z)\) have complete physical masks \((0,0,1,1,7,5,15)\), and let every ordinary exterior be above \(a\) and above at least one of \(u,v\). Assume complete D9, but no width cap and no strict minority. Use \(\delta(ij)=3N(i\prec j)-N\) with \(N\) the actual extension count, and fix the chosen reference order of the three real roofs before seeing any exterior. If their order in that reference is \((x_1,x_2,x_3)\), write
\[
L_\lambda=\lambda\delta(ub)+\delta(x_2x_1)+\delta(x_3x_2).
\]
Let \(O\) be the set of ordinary outside points, \(M=\{e\in O:u\nless e\}\), and \(n=|M|\). This is a true ideal in the induced \(O\), not an ideal of all \(P\). Every \(M\)-point waits \(v\) and is truly incomparable with all three roofs, so \(n\le5\) by \(Y\)'s budget. For fixed order \((7,5,15)\) use \(\lambda=5\) if \(n\le2\), and \(\lambda=3\) if \(n\ge3\). For each of the other five orders use \(\lambda=3\) regardless of \(n\). The selected price is strictly positive in the **whole original law**; only the special \((7,5,15),n=3\) case may require combining exterior words. One selection is made on the actual complete poset, never on individual words or by conditional minority. This is structured-finite mathematics without a source-grade claim.

### Why no common real coefficient works

For physical order \((7,5,15)\) set \((D,A,B)=(\delta(ub),\delta(YX),\delta(ZY))\). Exact full-law counts for true D9 models are:

| Complete exterior masks | \(n\) | \(N,N(ba)\) | \(D,A,B\) | \(L_3,L_5\) |
|---|---:|---|---|---|
| \((23,151,407,919,1943,4031,8127)\) |0| \(1511,434\) | \(208,-686,-335\) | \(-397,19\) |
| \((11,139,395,927,1951,4031,8127)\) |3| \(3520,936\) | \(-226,497,284\) | \(103,-349\) |
| \((23,11,267,779,1803,4031,8127)\) |4| \(13271,3528\) | \(-422,1174,913\) | \(821,-23\) |
| \((23,151,407,919,11,4031,8127)\) |1| \(6610,1818\) | \(890,-2515,-499\) | \(-344,1436\) |

The first two impose \(\lambda>1021/208\) and \(\lambda<781/226\), incompatible even for real \(\lambda\). The last two contain true interleavings; their integer scores sum with the actual numbers of completed words, not as equally weighted conditional probabilities.

### Actual late-hole reduction and the shared finite arithmetic

For a fixed complete real exterior let \((b,u,v,x,y,z)=(h_b,h_u,h_v,h_X,h_Y,h_Z)\) where \(h_i\) counts exterior points before the first true successor (or all exterior points if none). Upper bounds are \(b,v\le5,\ x\le6,\ y\le5,\ z\le7\), with \(b\le x,z,\ u\le x,y,z,\ v\le z,\ \min(u,v)=0\); \(h_a=0\). The lowercase names in this paragraph refer to actual cutoff numbers, not to a renaming of the literal head.

Late \(b\) is already positive if \(u\) must precede \(b\). Otherwise \(v\) is early and the three roofs can be taken after the fixed \(b\) hole \(j\); an early physical \(Y\) already forces \(u\prec b\). The availability of \(u\) immediately after \(b\), before all three roofs, depends only on \(h_u\ge j\) and is thus common to the real restorations being grouped, not an extra condition on a selected roof arrangement. Keep three distinct early \(u\) donors (the two orders relative to \(v\) in the first hole and just before \(b\) in the \(j\)-th hole). For each actual triple restore there are at most \(K\) late \(u\) holes, with \(K\) the first root hole counted from after \(b\). Put \(T=[x_2\prec x_1]+[x_3\prec x_2]\); the total lower bound for that group is \(3(2\lambda-2)+12T-(\lambda+2)K\). With common-origin lengths \(\alpha\le\beta\le\gamma\) the total restoration count is \(\alpha(\beta+1)(\gamma+2)\); true tail counts give \(\mathbb EK\le(\alpha+1)/2\le3\). The two-path mean is at least \(p+q\), where \(p=(\alpha+1)/(2(\beta+1)),\ q=(\beta+2)/(2(\gamma+2))\): the three longer-before-shorter probabilities are \(p,q,2pq\), and \(p,q\le1/2\). Since \(p+q\ge\sqrt2/3+1/18>1/2\), the whole late-\(b\) block is positive for both prices, independently of the early block.

The rest takes \(b=0\). If \(v>0\) then \(u=0\). For \(v=0\) a new real late \(u\) hole has all three roofs after \(u\); the same path bound gives \(\mathbb ET<3/2\) in that added stratum, whose mean score is \(<-\lambda-2+9/2<0\). Thus use the worst \(u\) endpoint \(\min(x,y,z)\) for price 3, or \(\min(2,x,y,z)\) for price 5 on \(h_u\le2\). A uniquely longest cutoff beyond the other active cutoffs adds only holes after all other marks; its price dependence is affine on that end segment, including its threshold. Retain only \(x\le\max(y,z)\) or \(x=6\); \(y\le\max(x,z)\) or \(y=5\); \(z\le\max(x,y,v)\) or \(z=7\). The \(v\) term must not be dropped from the real \(Z\)-threshold.

For exact reproduction take each of the 75 actual bare head words \(\sigma\), with labels still physical. Use \(f_0(0)=1\) and other initial entries zero; then \(f_k(j)=[j\le h_{\sigma_k}]\sum_{i=0}^j f_{k-1}(i)\). The final sum \(\sum_jf_7(j)\) is that word's true weight. Multiply it by \(\lambda(3[ub]-1)+3T-2\) for the fixed reference under test and sum. Every restored word contributes once; all actual same-hole orders remain distinct. The exact minima are:

| \(v\) | inputs per price | \(7,5,15;\ 3\) | \(5,15,7;\ 3\) | \(15,7,5;\ 3\) | \(15,5,7;\ 3\) | \(7,15,5;\ 3\) | \(5,7,15;\ 3\) | \(7,5,15;\ 5\) |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|0|160|68|135|180|165|107|114|64|
|1|144|24|217|331|298|96|127|236|
|2|129|−96|312|507|453|113|141|252|
|3|115|−211|420|708|630|188|156|157|
|4|102|−312|541|934|829|339|172|72|
|5|90|−397|675|1185|1050|584|189|19|

At \(v=0\) the two choices of the \(u\) bound contribute 160 each, or 200 after deduplication; the other strata contribute 580. Thus **780 different cutoff vectors**, **740 inputs per price**, **5,180 price positions**; the independent ideal-state calculation agrees. These finite comparisons remain load-bearing. In particular \(h_u\le2\) suffices for local price-5 score \(\ge19\), and \(h_v=0\) for local price-3 score \(\ge68\) (the \(7,5,15\) reference). All other five references are locally positive at price 3. For \(n\le2\) every true exterior has \(h_u\le n\).

### Moving the first actual \(M\)-point, with no repeated payment

In the special reference with \(n\ge3\) let \(j\) be the number of ordinary outside points before its first \(M\)-point. It is **not** \(v=h_v\): the first actual \(v\)-successor may already wait \(u\). The true disjoint degree charges give
\[
v\le j,\qquad \min(j,y)\le5-n,\qquad \min(j,z)\le7-n.
\]
If \(v\le1\), positivity is already local. Otherwise \(j\ge2\) and \(n\ge4\) forces \(y\le1\). For \(v=2,3,4,5\) the table's restricted \(y\le1\) minima are \(159,149,141,135\). For \(x\ge1\) and \((v=2\text{ or }y\le2)\) the corresponding minima are \(318,473,445,424\); if \(y\ge3\) in the \(n=3,v\ge2\) domain then \(j=v=2\). Thus a debt needs \(n=3,x=0,y\ge2,v\ge2\) (hence \(b=u=0\)). If \(j\ge5\), the budgets give \(y=2,z\le4\); the two \(z\)-endpoint values at \(z=v,4\), for \(v=2,3,4\), are \((194,116),(147,100),(92,92)\), positive. Remaining debts for \(j=2,3,4\) are bounded by \(96,41,73\) respectively, using the same finite recurrence.

Move the first actual \(M\)-point to the front of the exterior without reordering the rest. It has no exterior predecessor (since \(M\) is an actual exterior ideal and this is its first point); the move crosses only true incomparable elements. Because \(x=0\) the old first exterior waits \(X\), hence \(u,b\). The new cutoffs are \(v'=0,\ u'=x'=1,\ b'=0\) or \(1\). At \(j=2\) one has \(y\ge3\) since the \(M\)-point cannot itself be the first actual \(Y\)-successor, and moving it leaves \(y'=y\). At \(j=3,4\) one had \(y=2\) and now \(y'=3\). The same explicit recurrence at \(u'=x'=1,v'=0,\ b'=0,\ z'=1,\ldots,7\) gives minima \(235,164,159\) for \(y'=3,4,5\); any actual late-\(b\) amount is positive. Fixing the recipient exterior also fixes the \(M\)-label to move back; each \(j\) yields at most one inverse exterior. For \(y'=3\) the recipient pays at most \(96+41+73=210<235\), and for \(y'=4,5\) only \(j=2\) can charge it. Donor and debt sets are disjoint, so all original integer weights add without reuse. If there are no debt words, taking an exterior minimal \(M\)-point first supplies a strict positive word.

A complete true boundary for strengthening this to local positivity is the tail \((23,151,439,951,11,2059,6155)\). Two competing true exterior chains of lengths four and three have 35 exterior words, ten strictly negative at price 3. The complete law has \(N=45276,N(ba)=12012\), hits \((ub,YX,ZY)=(16632,13209,13071)\), and \(L_3=2148\). For exterior ordinals 1–7 in physical append order, the three exterior words \(\mathtt{1234567},\mathtt{1235467},\mathtt{1253467}\) have respectively \((N_E,L_{3,E})=(854,-73),(802,-41),(889,-74)\) and all map to the same \(\mathtt{5123467}\) with \((1198,235)\); this subgroup sums to \(47\). The fixed-price theorem uses precisely this kind of payment on true words and does not assert positivity on every exterior or on artificial equal-weight averages. No original directory entry or grade changes.

## Two fixed directions at the ordinary first gate: a sharp price interval without the old cutoff kernel

Let \((a,b,u,v,C,F,G)\) be a true lower ideal with complete head masks \((0,0,1,1,7,5,d_G)\) and \(d_G\in\{5,13,15\}\). In the actual D9 poset every outside point waits \(a\) and at least one of \(u,v\). No width or strict-minority hypothesis is needed. Write \(U_E=\delta_E(ub),V_E=\delta_E(vu)\) on the original completions of a fixed complete true exterior word \(E\). For \(d_G=15\), \(4U_E+V_E\ge99\), attained by the bare head. For the three heads together the exact strict interval is
\[
 \frac{161}{52}<\lambda<\frac{220}{41}
 \quad\Longleftrightarrow\quad
 \lambda U_E+V_E>0\ \text{on every such true exterior}.
\]
The same interval is sharp for a uniform whole-poset price. The bounds and endpoints are paper, not additional comparisons to be tested in the earlier D15 finite kernel.

### The real restores and their short moments

For the 15-head put \(c=1+h_C,f=1+h_F,g=1+h_G,d=1+h_v\); the true caps are \(c\le7,f\le6,g\le8,d\le\min(6,g)\). In a fixed actual three-roof arrangement (keeping the genuine same-hole order), \(k\) counts legal positive exterior slots for late \(u\) before the first root, \(s\) counts legal positions of \(v\) in the arranged exterior/roof word before restoring \(b,u\), and \(I=[F\text{ is in the first slot of the zero hole}]\). Fixed \(b\)-late restores have strictly positive total: if any have \(b\prec u\), the real first gate gives early \(v\); deleting \(u\) leaves at least three real early \(u\)-positions (two first-hole orders with \(v\), and just before \(b\)), and at most five \(b\prec u\) positions before \(F\). Their net is at least \(3(2\lambda-1)-5(\lambda-2)=\lambda+7\) on the stated price interval. Every other late-\(b\) word already hits \(ub\).

With \(b\) early, the eight naked early orders before the roots give \((U,V)=(1,4)\). Each added \(v\)-slot costs 3, and each actual late \(u\)-hole contributes \(-3(\lambda-2)\) (only when \(v\) is early). For \(I=1\), the additional real prefix \(a,u,F,b\) provides \(s+2\) genuine \(v\)-positions, exactly one before \(u\), and hits \(ub\) throughout. Thus the contribution is bounded below by
\[
 \lambda+4-3(\lambda-2)k-3(s-1)
 +I\big(6\lambda+(2\lambda-1)(s-1)\big).
\]
All groups here have fixed actual arrangement or fixed deleted-\(u\) word, not artificial equal weights. Write \(N\) for number of root arrangements, \(K=\sum k\), \(L=\sum(s-1)\), \(H=\sum I\), \(L_H=\sum I(s-1)\). The bound is \((\lambda+4)N-3(\lambda-2)K-3L+6\lambda H+(2\lambda-1)L_H\).

When \(v\) is restricted to its initial hole, sort only the root lengths as \(\alpha\le\beta\le\gamma\), leaving physical labels unchanged, and put \(D(i,j)=ij+\min(i,j)\). Then
\[
\begin{gathered}
N=\alpha(\beta+1)(\gamma+2),\quad H=D(c,g),\quad J=D(f,g),\\
K\le\sum_{j=1}^{\alpha-1}(\alpha-j)(\beta-j+1)(\gamma-j+2),\qquad
L=H+J+2g,\quad L_H=H+g .
\end{gathered}
\]
Indeed each earlier genuine zero-hole \(C,F\) splits a slot before \(G\); the \(2g\) term contains the two true zero-hole orders. The resulting lower bound is
\[
 (\lambda+4)N-3(\lambda-2)K+(8\lambda-4)H-3J+(2\lambda-7)g.
\]
Each summand of \(K/N\) increases with the three lengths. Its bounds for \(\alpha=1,\alpha\le3,\alpha\le5\), and the full box are \(0,29/40,49/40,45/32\). At \(\alpha=6\) off the maximum \((6,7,8)\), checking only \((6,6,8),(6,7,7)\) gives \(590/432\). Also \(H/N\ge1/8\) by placing \(F\) after fixing the other two, and \(J/N\le1/c\). These bounds give \(4U+V>99\) for \(2\le\alpha\le3\) and \(\alpha\ge4\) using \(N\ge24,120\) respectively. For \(\alpha=1\), either \(H\ge3,N\ge6\) or \(c=g=1\) and the bound reduces to \(13f+86\). At the lower price endpoint the integer-scaled bound is \(369N-171K+1080H-156J-42g>0\). At the upper endpoint it is \(384N-414K+1596H-123J+153g\); for \(\alpha=6\), \(f=6\) and the exact \(J\) gives \(J/N\le1/7\). The moment bounds make it positive except at the maximum, where \((N,K_{\max},H,J,g)=(480,675,63,54,8)\) gives zero.

When \(u\) is restricted to the initial hole, \(K=0\). Fixing the actual \(C,F\) arrangement, inserting \(G\) gives at most \(g+2\) positions, with at most \(d+2\) among the initial \(d\) basic holes with their splits. With \(I=1\), fixing the remaining \(C\) gives at least \(g\) positions, and the first \(d\) basic positions remain available. The corresponding mean bounds are
\[
 \bar s\le\sigma=\frac{g+3}{2}-\frac{(g-d)(g-d+1)}{2(g+2)},\qquad
 \frac{L_H}{H}\ge t=\frac{g+1}{2}-\frac{(g-d)(g-d+1)}{2g}.
\]
The lower endpoint after division by \(N\) and multiplication by 52 is at least \(525-156\sigma+(966+270t)/8\), decreasing in \(d\). This is positive at \(d=\min(6,g)\) for \(g\le7\) and for \(g=8,d\le5\). At \(g=8,d=6,c\le6\) all \(C,F\) placements lie in the first six basic holes, so use \(H/N\ge9/70,\bar s\le26/5,L_H/H=14/3\), giving zero. At \(c=7\) **retain the real seventh-hole class**: \(C\)'s seventh hole supplies \(f\) of the \(D(7,f)=8f\) two-roof arrangements. Given the former six holes or the seventh, \(G\) has ten positions and the actual means of \(s\) are \(26/5,49/10\); hence \(\bar s=413/80\). In the \(I=1\) group the seven \(C\) holes have equal count and \(G\) has nine positions (the initial position before leading \(F\) is no longer available); the two genuine means of \(s-1\) are \(14/3,13/3\), thus \(L_H/H=97/21\). With \(N=80f\le480,\ H=63\) the endpoint bound is
\[
525-156(413/80)+(21/160)(966+270\cdot97/21)=81/8>0.
\]
The ratio \(H/N\ge9/60\) would be false in this class. For example, the true D9 tail \((7,135,391,903,1927,4015,8127)\) has \(Z=10314,U=1440,V=-4365\) and scaled endpoint residual \(4860>0\); it checks the repair rather than contradicting the conclusion. Since \(K=0\) this branch increases strictly with \(\lambda\). For \(\lambda=4\) the bound is \((11-3\sigma)N+(24+7t)H\). The cases \(g=1,2\) are immediate from the early calculation or \(N\ge6,H\ge3\); otherwise if the first coefficient is nonnegative use \(31H\); if negative replace \(N\) by \(8H\), take largest \(d\), and use \(H\ge g+1\). The stipulated nonpositive-coefficient alternatives \(g=5,\ldots,8\) give \(222,399/2,520/3,5787/40>99\). This handles the two actual first gates, including overlap when both deadlines are zero.

### Changing the true predecessor set, and the endpoint witnesses

For \(d_G=13\), impose \(b<G\) for the proof only; omitted real original words have \(u\prec G\prec b\), hence each already contributes at least \(2\lambda-1>0\). For \(d_G=5\), first take \(v\) in its initial hole. On a held \(C,F\) arrangement the extra losses from dropping \(v<G\) are restricted to the initial-hole \(G\) options. If \(j\le2\) roots of the held arrangement are at that hole, the total added \(s\)-debt is at most \(3(1+\cdots+(j+1))\le18\), paid by the real new \(a,u,G,b\) prefix when \(G\) occupies the first available place, which gains at least \(8\lambda-1>18\). No old \(F\) donor is lost.

For the 5-head with \(u\) early, \(d\le5\) and \(s\le d+3\). There are now \(H_*=D(c,g)+D(c,f)+2c\) real donors: \(b\) after either D5 root or after both when they jointly lead in the initial hole. They give \(H_*/N\ge1/4+2/56=2/7\). The initial-hole-weighted mean \(s-1\) on the donors is at least \(d+d/7+d/6\): after choosing a first roof, a remaining roof's legal placement multiplicity at base hole \(i\) is \(h+[i<h]\) for the other length \(h\), so its first \(d\) holes retain at least their uniform fraction; the two-leading-roof donor meets the same bound. Substituting gives
\[
 \frac{\lambda U+V}{N}\ge
 \lambda+7-3(d+3)+\frac27\left[6\lambda+(2\lambda-1)(d+d/7+d/6)\right] .
\]
At the lower endpoint this decreases in \(d\le5\), and at 5 the lower bound is \(219/196>0\). This, with the preceding branches, proves nonnegative endpoints and strictly positive interior. In the 15-head the strict interior also follows by the bound at 4; the 13-head inherits it.

The following are complete true models with the indicated head. The chains at both pressure ends make the endpoints fail even for the entire original law.

| \(d_G\) | appended complete masks | \(Z,N(ba),N(ub),N(vu)\) | \((U,V)\) |
|---|---|---|---|
|15|empty|\(75,18,33,26\)|\((24,3)\)|
|15|\((23,151,407,919,1943,4031,8127)\)|\(1511,434,573,289\)|\((208,-644)\)|
|15|\((11,139,395,907,1931,4015,8127)\)|\(6524,1768,1833,4008\)|\((-1025,5500)\)|
|15|\((7,135,391,903,2015)\)|\(4230,1185,1620,990\)|\((630,-1260)\)|
|7|same tail as preceding|\(7170,2130,2670,990\)|\((840,-4200)\)|

The last two models verify a genuine stopping line for dropping \(v<G\) while **retaining \(b<G\)**. The 15→7 change restores exactly 2940 additional words, all \(G\prec v\), with no \(vu\) hit: for each actual hole \(i=0,\ldots,4\) of \(v\), and \(j\le i\) of \(G\) (use \(G\prec v\) when tied), there are \(3(7\cdot8+7)+7=196\) words and 70 hits of \(ub\). Each pair gives \((\Delta U,\Delta V)=(14,-196)\), so the net change in \(4U+V\) is \(-2100\), from \(1260\) to \(-840\). This does not contradict the 5-head, whose second D5 donor is absent in the 7-head. No directory key, grade, or retirement of other certificates is claimed.

## Comparable roofs 39, 47, 55, 63: two comparisons on the actual exterior

Use true order of head labels \((a,b,u,v,F,C,G)\), complete masks \((0,0,1,1,5,7,g)\) with \(g\in\{39,47,55,63\}\). Thus \(C<G\) in all four, and the additional \(v<G\) and \(F<G\) relations are read from the actual \(g\), not inferred from the projected word. Assume **D9 and that every actual exterior point is above \(a\) and truly waits at least one of \(u,v\)**. This is global, not a condition tested only on the chosen exterior order. Fix any complete genuine exterior word \(E\), write \(U_E=\delta_E(ub),V_E=\delta_E(vu)\), and define \(n\) once in the full poset to count actual exterior points missing \(u\). The independently reviewed paper conclusions are:
\[
\begin{array}{c|l}
39&\lambda U_E+V_E>0\text{ universally exactly for }5<\lambda<1020/203\\
47&9U_E+2V_E>0\\
55,63&9U_E+2V_E>0\ (n\le2);\quad 4U_E+V_E>0\ (n\ge3).
\end{array}
\]
The price is never changed between actual exterior orders of a given 55/63 poset. No width or strict-minority condition is used. These are mathematical domains, not new source rows.

### Fixed true holes with \(C<G\)

Write \((f,c,\ell,d)=(1+h_F,1+h_C,1+h_G,1+h_v)\), \(z=h_u\). The corresponding caps are \((6,8,8,5),(6,8,9,6),(7,8,9,5),(7,8,10,6)\). The true relations give \(c\le\ell,\ z<\min(f,c)\), \(z>0\Rightarrow d=1\); when present \(F<G\) gives \(f\le\ell\), and \(v<G\) gives \(d\le\ell\).

Late \(b\) can be discarded with positive total in each group fixing all real labels except \(u\). If there is no lawful \(b\prec u\), every word gives at least \(2\lambda-1\), where \(4\le\lambda\le1020/203\). Otherwise \(v\) is truly early and the three marked roofs follow \(b\) in these restores. The three real \(u\prec b\) positions (both sides of \(v\) in the opening hole and the slot just before \(b\)) pay for at most six later \(u\)'s before the first roof; the individual later words contribute \(2-\lambda\). The lower bound is \(3(2\lambda-1)+6(2-\lambda)=9\). The ordinary global gate rules out a late \(v\) coexisting with this late \(u\); these counted restores are genuine.

Place \(C,G\) in actual holes \(0\le i<c,\ i\le j<\ell\), preserving the one true same-hole order \(C\prec G\). Use \(p_a=a+[i<a]+[j<a]\), \(q_a=\min(a,j+1)+[i<a]\), where \(q_a\) requires the new label before \(G\), and \(a\) in these formulas is a length. The pairs \((m,s)\) of true \(F,v\) slots before inserting \(F\) are respectively \((p_f,p_d),(p_f,q_d),(q_f,p_d),(q_f,q_d)\). Inserting \(F\) creates an extra \(v\) slot in exactly \(\min(m,s)\) cases. The eight actual early orders have centers \((1,4)\), and each further \(v\) position contributes \(-3\) summed over the three early orders. If \(F\) is the first marked label in the opening hole, the extra true prefix \(a,u,F,b\) realizes \(s'+2\) actual \(v\) positions with \(s'=s+1\), exactly one \(vu\) hit and all \(ub\) hits. Hence its extra contribution is \(6\lambda+(2\lambda-1)s\); no such extra is inferred from a later \(F\). In sum, with \(k=\min(i,z)\), the exact early-\(b\) score for these holes is
\[
 D_\lambda(m,s)-3(\lambda-2)\left(km-\binom{k+1}{2}\right),
 \quad
 D_\lambda=(\lambda+7-3s)m-3\min(m,s)+6\lambda+(2\lambda-1)s .
\]
Indeed a late \(u\) in the \(h\)-th hole deletes the first \(h\) available \(F\) positions, giving \(m-h\) actual restores. The global gate and the slot formulas preserve both splits when \(C,G\) share a hole.

### Fixed endpoints, not a cutoff scan

If \(z=0\), \(D_\lambda\) is affine in each variable on the two sides of \(m=s\), and the diagonal is a concave quadratic. Over a rectangle \(1\le m\le M,1\le s\le S\), check only four corners and \((\min(M,S),\min(M,S))\). For 39 this gives \(D^*_5(8,7)=0\), and \(\partial D_\lambda/\partial\lambda=m+6+2s>0\). For the others use the following true column bounds, with a factor of two for prices \(\lambda=9/2\):

| head/price | \(M_j,S_j\) | one-dimensional lower bounds by \(j\) | full capped weighted sum |
|---|---|---|---:|
|47, \(9U+2V\)|\(M_j=8\) through 5 then 7, \(S_j=\min(j+2,7)\)|\(81,81,81,48,10,-28,-9,-9,-9\)|353|
|63, \(9U+2V\)|\(M_j=\min(j+2,8),S_j=\min(j+2,7)\)|\(81,81,81,69,36,-9,-28,-28,-28,-28\)|20|
|55, \(4U+V\), \(i\le4\)|\(M_j=\min(8,j+2)\), \(S_j=7\) before 5 then 6|\(36,34,21,8,-5,-1,-8,-8,-8\)|49|

The first two rows use capped true column count \(\min(8,j+1)\); the third uses \(\min(5,j+1)\) and the separately discarded \(i\ge5\) rows are \(\ge D^*_4(8,5)=12\). Each column sign switches at most once from positive to negative, and the actual-to-capped column count ratio is nonincreasing. Thus taking any true initial truncation and multiplying by the actual column weights preserves strict positivity. For 63 with \(n\ge3\), the actual exterior sets missing \(u\) and missing **both** \(v,F\) are disjoint by the global gate, and both miss \(F\); the real external degree budget of \(F\) is six. Hence \(d\le4\) or \(f\le4\), giving \(s\le5\) or \(m\le5\). The corners \(D_4^*(8,5)=12,\ D_4^*(5,7)=8\) suffice.

If \(z>0\) then \(d=1\). For \(i>0\) use
\[
 R_\lambda(m,k)=(\lambda+4)m+8\lambda-4-3(\lambda-2)\left(km-\binom{k+1}{2}\right).
\]
For \(i=0\) use \(R_{\lambda,0}(m)=(\lambda+1)m+10\lambda-8\), except for \(i=j=0\) in 39/55 where \(s=3\) and \(D_\lambda(m,3)>0\) is the actual form. The difference in \(k\) is \(-3(\lambda-2)(m-k-1)\); taking \(k=\min(i,f-1)\) is conservative. If \(n\le2\) in 55/63 then instead \(k\le2\), so \(R_{9/2}\ge5/2\) already. For other branches define the concave initial sum
\[
 B_\lambda(m,r)=R_{\lambda,0}(m)+\sum_{i=1}^{r-1}R_\lambda(m,i).
\]
For \(j<f\) the column is this function with \(m=f+2\) in 39/47 and \(m=j+2\) in 55/63. For \(j\ge f\), bound by the lesser of \(R_{\lambda,0}(f+1)\) and \(B_\lambda(f+1,f)+(8-f)\min(0,R_\lambda(f,f-1))\). Thus for \(f=1,\ldots,5\), the relevant \(B_\lambda(f+2,f)\) and latter \(j\ge f\) expressions at \(\lambda=4\) are respectively \((47,94,127,134,103)\), \((42,87,124,141,126)\); at \(\lambda=1020/203\) multiply by 203 to get \((12245,22618,27445,23042,5725)\), \((11022,21405,28084,27375,9858)\). Affinity or concavity in \(\lambda\) pays all intermediate values. For 55/63 with \(f=6,\lambda=4\) the saturated later bound is 39; \(f=7\) has true successive column bounds \(42,47,52,57,62,67,-48,-90,-90,-90\) (all initial sums positive). These columns use actual split holes, not a uniform shortening of a real order.

For 39/47 \(f=6,c\ge2\) choose the lower concave endpoint 2 on \(j\ge1\); for \(c=1\) all columns are immediately positive. For \(1\le j<6\) use the minimum of \(B_\lambda(8,2),B_\lambda(8,j+1)\); for \(j\ge6\) take the lesser of \(B_\lambda(7,2)\) and \(B_\lambda(7,6)+(\min(8,j+1)-6)\min(0,R_\lambda(6,5))\). Including the actual zero column gives
\[
\begin{array}{c|l|r}
&\text{successive column bounds}&\text{sum}\\ \hline
39:\ 5U+V&72,135,126,72,-18,-135,-96,-141&15\\
39:\ 1020U+203V&14716,27470,25528,14376,-4144,-28190,-20233,-29523&0\\
47:\ 9U+2V&162,257,257,192,62,-113,-43,-102,-102&570 .
\end{array}
\]
Every truncated proper initial sum is positive, and only the complete upper endpoint in 39 can be zero. At \(z=0\) the 39 upper endpoint is already strict, and at \(z>0\) its lower endpoint is strict. Interpolation proves strictness throughout the open interval. These fixed one-variable endpoint calculations, not a cutoff configuration grid, close the proof.

### Real sharpness and genuine stops for a shared fixed price

In the following complete true examples the order of the first seven physical labels is fixed as stated above. Original counts were checked independently by the real head/exterior ideal recurrence. All examples are D9.

| head | appended complete masks | \(Z,N(ba),N(ub),N(vu)\) | \((U,V)\) |
|---:|---|---|---|
|39|\((39,167,423,935,2031)\)|\(1195,355,445,165\)|\((140,-700)\)|
|39|\((11,139,395,907,1931,3999,8095)\)|\(3843,1050,1078,2301\)|\((-609,3060)\)|
|47|first tail unchanged|\(775,220,295,165\)|\((110,-280)\)|
|47|\((11,139,395,907,1931,3999,8095,16319)\)|\(4628,1265,1279,2825\)|\((-791,3847)\)|
|63|\((7,135,391,903,1927,4015,8127,16319,32703)\)|\(8739,2572,3291,1261\)|\((1134,-4956)\)|
|63|\((11,139,395,907,1931,3979,8095,16319,32703)\)|\(5390,1486,1410,3433\)|\((-1160,4909)\)|

The first two 39-head examples hit the lower and upper endpoints, respectively. In the first tail removing just \(v<G\) goes **from the 47-head to the 39-head**: the 420 newly allowed words have \(G\prec v\) and increment \((N(ba),N(ub),N(vu))=(135,150,0)\). For each ordered true pair of \(G,v\) holes \(0\le j\le h\le4\) there are \(3\cdot9+1=28\) such real words (same-hole only \(G\prec v\)); the remaining roof \(F\) accounts for the nine slots and the one extra genuine prefix. The first 39 test and fourth table row give \(11(140,-700)+2(-791,3847)=(-42,-6)\), so a uniform nonzero nonnegative two-direction price cannot cover both. The two 63 tests have \(n=0,6\), respective selected scores \(294,269\), but center vectors sum to \((-26,-47)\), again forbidding a uniform two-direction nonnegative price. They do not refute existence of a balanced pair. No native grade or source binding has been assigned.

## NEON-D9-1217-W: a single static selector for the four comparable-roof types

Keep all actual hypotheses and physical labels of the preceding result, in particular D9 and the **global** condition that every exterior point waits \(a\) and at least one of \(u,v\). With \(n=\#\{e\text{ exterior}:u\nless e\}\), choose once in the full poset
\[
 \lambda(n)=
 \begin{cases}
 1020/203,&n\le2,\\
 4,&n\ge3 .
 \end{cases}
\]
For **each** complete true exterior order, \(\lambda(n)U_E+V_E>0\) on every \(g=39,47,55,63\). This is a paper replacement of the sign scan for the common selector, not a proof that a fixed pair is balanced. The high endpoint here has a restricted \(n\le2\) domain; it does not change the sharp unrestricted open interval for the 39-head.

Use \(D_\lambda,R_\lambda,R_{\lambda,0},B_\lambda\) and the same genuine early and late slots from above. The late-\(b\) groups have their own positive payment, independent of everything used next. Since \(u<F\), all \(n\) misses of \(u\) also miss \(F\), so \(n\le5\) in 39/47 and \(n\le6\) in 55/63.

**Small \(n\): the high endpoint is strict, order by order.** If \(z=h_u=0\), the preceding early-\(u\) calculations give respectively 5 (nonnegative for 39), \(9/2\) for 47 and 63, or 4 for 55. Every fixed \((i,j)\) has derivative \(\partial D_\lambda/\partial\lambda=m+6+2s>0\), so raising these prices to \(\lambda_*=1020/203\) yields strict positivity on the same true orders. If \(z>0\), then \(d=1\) and \(k=\min(i,z)\le2\). On a fixed column \(j\ge1\) the real \(i=0\) contribution has \(s=2,m\ge2\) and is \(\ge12\lambda_*-6\). If present the \(i=1\) row contributes \(\ge70-5\lambda_*\) (\(k\le1,m\le8\)). The at most six remaining rows each contribute \(\ge106-23\lambda_*=-1942/203\), using the monotonicity of \(R\) in the actual \(k\) and \(m\le8\). With both first rows this gives \(700-131\lambda_*=8480/203>0\). A one-row column directly has positive \(R_{\lambda_*,0}\), and the zero column retains the true \(s=2\) or \(s=3\) formula rather than extending the bound across a false slot.

**Large \(n\): price 4 extends to 39 and 47.** When \(z=0\), let \(r=\min(f-1,d-1)\). The first \(r\) points of the actual exterior miss both \(F\) and \(v\). They are disjoint from the global set of misses of \(u\), since those points must wait \(v\). All these points really miss \(F\). Thus for 39/47, \(n+r\le5\) and \(n\ge3\) imply \(f\le3\) or \(d\le3\), so \(m\le5\) or \(s\le5\). The fixed rectangular endpoint values are \(D_4^*(5,7)=8\) and \(D_4^*(8,5)=12\). For late \(u\), the \(f\le5\) short endpoints above already include 4. At \(f=6\), the genuine zero column has value 52 or 72. For \(1\le j<6\) the concave \(B_4(8,r')\) on \(1\le r'\le6\) has end values 72 and 22. At \(j\ge6\) the first up to six rows have \(m=7\), whose two initial-sum endpoints are both 67; the at most two tail rows have \(m=6,k=5\), each \(-14\). This leaves at least 39. The same large-\(n\) price for 55/63 was already proved with genuine slots in the preceding section.

Two useful actual-word exchanges also hold under this same global gate. With \(B_E=\delta_E(ba)\) and \(Z_E\) the original completion count, \(N_E(b\prec u,b\prec v)=2N_E(b\prec a)\): in the left event the first two actual labels are \(a,b\) in either order, and swapping these two is a true bijection. Taking the complement inside \(b\prec u\) gives
\[
 3N_E(v\prec b\prec u)=-2B_E-U_E.
\]
Words \(b\prec v\prec u\) have prefix \(a,b,v\) or \(b,a,v\); moving \(b\) just after \(v\) gives two-to-one onto the genuine subevent of \(v\prec b\prec u\) in which \(b\) precedes the first exterior point. Thus \(N_E(b\prec v\prec u)\le2N_E(v\prec b\prec u)\); equality only requires the latter subevent to exhaust the corresponding target event. The exchanges stay in the same real exterior order and do not supply an unproved \(2/3\) bound.

For a width-four calibration of the need to preselect the price, replace the second 63-head tail in the preceding table by \((11,11,395,907,1931,3979,8095,16319,32703)\). This is true width four D9, with \(Z=10780,\ (N(ba),N(ub),N(vu))=(2972,2820,6866)\) and centers \((B,U,V)=(-1864,-2320,9818)\). Adding this center vector to twice the first 63-head vector in the table gives \((-3910,-52,-94)\); it rules out a fixed nonnegative price on the displayed directions even with these width-four calibrations, not a balanced pair in either poset.

The former structured-finite scan comprised 42,939 **relaxed-box** checks; it is not needed by this proof. It was not a count of actual exterior orders or an assertion about tight endpoint minima on actual posets: it even allowed oversized \(n\) in some inputs and did not enforce all actual \(f\le\ell,d\le\ell\) relations. We do not transfer that box's extrema, nor the separately finite fixed \(43/10\) option for 47/55, to this paper theorem. Only the independently reconstructed sign proof is archived here, not the outside response or its script. No source grade changes.

## NEON-D9-1217-AA: exact middle-gap loss and an additional true support

Use the same genuine four heads \(g=39,47,55,63\), physical \((a,b,u,v,F,C,G)\) with complete masks \((0,0,1,1,5,7,g)\). Append \(s\) with complete predecessors \(\{a,b\}\) (mask \(3\)), incomparable with the other old head labels beyond \(a,b\); the resulting eight labels form a true ideal, and all other exterior points are above \(a\). As before \(\delta(ij)=3N(i\prec j)-Z\); write \(B=\delta(ba),U=\delta(ub),V=\delta(vu)\). Three letters inside \(N(\cdot)\) specify their original relative order, not necessarily consecutive letters. All counts below are of actual complete extensions with their original multiplicities.

### The exact middle-gap defect

In this paragraph, each exterior point other than \(s\) waits at least one of \(u,v\) or is above \(s\) (either condition suffices for that point). The true first-word partition is \((b,a)\), \((a,b)\), the event \(u<b\), and the event \(v<b<u\): only \(a,b\) can be minimal, and in the last event \(a,v\) must start the word. Exchanging the first two letters pairs the first two classes, so \(3N(vbu)=-2B-U\). Set \(E_{\rm gap}=N(v<b<u\text{ with an exterior point strictly between }v,b)\), and \(M=N(b<s<v<u)\). In \(b<v<u\) either \(s\) has already appeared (the \(M\) part), or \(v<s\) and the word begins \((a,b,v)\) or \((b,a,v)\). Move \(b\) after \(v\) in the latter two prefixes: the common image begins \((a,v,b)\), every such target has the two stated inverse prefixes, and within \(v<b<u\) the only obstruction to the target prefix is an actual exterior point in the gap. Thus
\[
 N(bvu)-2N(vbu)=M-2E_{\rm gap},\qquad
 3\big(M+N(vub)\big)=Z+6B+3U+V+6E_{\rm gap}.
\]
The last identity follows by taking \(v<u\) as the disjoint union of \(bvu,vbu,vub\). It controls a **sum**; \(vub\) puts both \(v,u\) before \(s\) since \(b<s\), so the identity does not by itself bound \(N(s\prec v)\) or \(N(s\prec u)\) from below.

### The real prefix comparison and the two \(s,v\) endpoints

Now suppose all other exterior points are above \(s\); no width or degree bound is needed in this conclusion. Only \(a,u,v,F\) can occur before \(b\) and \(E_{\rm gap}=0\). Put \((w,x,y,z)=(N(vbu),N(vub),N(uvb),N(ubv))\). The \(M\)-identity implies \(3w+x\le Z/3\) if \(V\le0\). Also \(y\le2z\): a word in \(uvb\) begins \((a,u,v,b)\), \((a,u,v,F,b)\), or \((a,u,F,v,b)\), classified by whether \(F\) appears before \(b\). Moving \(b\) to the near side of \(v\) gives \((a,u,b,v)\) or \((a,u,F,b,v)\), respectively. The image classes are disjoint and have at most two preimages. This changes no actual exterior word, and preserves the true dependencies of \(F\) and the later points. If \(U\le0\), then \(x+\frac32y\le x+y+z\le Z/3\). One third of the first bound plus two thirds of the second proves \(N(v<b)=w+x+y\le Z/3\).

Let \(A=N(s\prec v)\), \(T=N(b\prec v\prec G\prec s)\) for \(g=47,63\) (zero for \(39,55\)), and \(X=N(s\prec v\text{ with some genuine }s\text{-private successor strictly between})\). This identifies the exact two obstructions to exchanging \(s,v\). In \(s<v\), the swap is possible except for the \(X\) words; the true prerequisite \(b\) is already before both. In \(b<v<s\) it is possible except for the \(T\) words. Indeed every exterior successor of \(v\) is already a successor of \(s\) under the exterior hypothesis, and the only possible old-head \(v\)-private successor is \(G\) in the \(47,63\) heads. Therefore
\[
 2A=Z-N(v<b)-T+X.
\]
In particular on the \(39,55\) heads, the forward inclusion \(U(v)\subseteq U(s)\) gives \(\Pr(s\prec v)\ge1/3\) under \(U,V\le0\). The opposite inclusion \(U(s)\subseteq U(v)\) gives \(X=0\) and \(\Pr(s\prec v)<1/2\), since \((a,v,b)\) is a genuine initial prefix and \(N(v<b)>0\). When the **complete true** strict successor sets agree both endpoints hold in the \(39,55\) heads. Sharing only exterior successors is not enough for the lower end when \(G\) is private. None of these claims requires a finite cutoff check.

### True boundary models (not conjecture counterexamples)

After the same first eight labels (seven-head and \(s\)), the following are complete appended masks. All hits can be rebuilt by the ordinary ideal recurrence: append each true available point; when a comparison's second point is appended, add the child's extension count if its first point has already appeared. Use the real head and exterior masks without truncating later relationships.

| \(g\) and tail | width / max degree | \(Z\) | \(N(ba),N(ub),N(vu)\) | \(N(su),N(sv),N(sF),N(sC),N(sG)\) |
|---|---:|---:|---|---|
| \(55;\ 135,423,1015\) | \(4/9\) | 1409 | \(459,440,229\) | \(304,953,942,963,1341\) |
| \(39;\ 135,135,1023,183\) | \(5/9\) | 17382 | \(5742,5240,2932\) | \(3870,11670,12648,11760,16122\) |
| \(47;\ 239,495,1007,2047\) | \(4/8\) | 372 | \(111,123,117\) | \(58,115,265,171,284\) |

The first two fail **all five listed** \(s\)-incident comparisons as balanced candidates, not every possible comparison. Their \(s\prec v\) values are above \(2/3\), so they are not lower-end failures. The last model has \(U,V<0\), the same exterior successors for \(s,v\), and precisely the private head successor \(G\) for \(v\); \(115/372<1/3\) demonstrates the missing lower-end hypothesis. This last count splits in the swap identity as \((N(v<b),T,X)=(78,64,0)\), so the exact obstruction to the lower endpoint is \(78+64>372/3\). Its \(N(s\prec C)=171\) is a separate positive check of the alternative below.

### The private-\(G\) alternative: two true original weights for \(s\prec C\)

For \(g=47,63\), use the alternative hypothesis that every exterior point other than \(s\) is above all of \(s,v,C\). It need **not** be above \(G\). There is no degree, width, minority, or sign condition on the other scores in this alternative. Delete \(F,G\) and hold both a true six-core order and a true complete exterior word \(E\). The six labels \((a,b,u,v,C,s)\), with complete masks \((0,0,1,1,7,3)\), necessarily all come before \(E\). With one-based core rank put
\[
 x=7-\operatorname{rank}(u),\qquad
 y=7-\max(\operatorname{rank}(C),\operatorname{rank}(v)).
\]
Let \(K_F,K_G\) be the number of actual \(E\)-points before the first respective true successor, using the word length if there is none. These constants depend on \(E\), not the six-core order.

For \(g=47\), \(F\parallel G\). Their exact restore weight is \((x+K_F)(y+K_G)+y+\min(K_F,K_G)\): the last two terms are the second real same-slot order in their common core and exterior slots. For \(g=63\), \(F<G\), and that weight is
\[
 xy-\binom{y}{2}+K_Gx+\sum_{j=1}^{K_G}\min(j,K_F).
\]
For each core \(G\)-slot the required \(F\)-slots give the first two terms; its \(j\)-th exterior slot contributes \(x+\min(j,K_F)\). Equal-slot recovery has just the true \(F<G\) order. The weights are nonnegative combinations of the following five original moments.

| core function | total | hits of \(s\prec C\) |
|---|---:|---:|
| \(1\) | 37 | 23 |
| \(x\) | 136 | 79 |
| \(y\) | 48 | 23 |
| \(xy+y\) | 228 | 102 |
| \(xy-\binom y2\) | 169 | 79 |

For a hand count, besides \(a\) the labels before \(u\) can be \(\varnothing,\{b\},\{v\},\{b,v\},\{b,s\},\{b,v,s\}\). The pairs (total, hit) are \((8,4),(12,6),(2,1),(6,3),(4,4),(5,5)\) and the \(u\)-ranks are \(2,3,3,4,4,5\). The sole departure from \(\max(\operatorname{rank}(C),\operatorname{rank}(v))=6\) is when \(s\) is last, as every other label is below \(C\) or is \(v\); then the maximum is 5. Those \(s\)-last counts split \(3,5,3\) at \(u\)-ranks \(2,3,4\) and give no hits. This gives the five displayed moments with no cutoff test. Their nonnegative original-weight mixtures therefore give
\[
 17/38\ \le\ \Pr(s\prec C)\ \le\ 23/37
\]
first for each fixed exterior word, and then for the original law. This is a different conclusion from an \(s,v\) endpoint claim with a private \(G\).

The bounds and controls are mechanism statements only; no original source key or grade changes.

## NEON-D9-1217-AC: an exact paper lower endpoint for \(v\prec F\)

Keep the previous true seven-head \((a,b,u,v,F,C,G)\), masks \((0,0,1,1,5,7,g)\), and the true eighth label \(s\) with complete \(D(s)=\{a,b\}\) (mask \(3\)). Here \(g=39,55\), the eight labels are a true ideal, all ordinary exterior points lie above \(a,s\) and at least one of \(u,v\), and D9 holds. Write \(\mathcal U(z)\) for the complete strict successor set, reserving \(U=\delta(ub),V=\delta(vu)\) for centers. If \(\mathcal U(v)\subseteq\mathcal U(F)\), then
\[
 \Pr(v\prec F)\ \ge\ \frac{533}{1518}\ >\ \frac13 .
\]
If also \(V\le0\), then \(\Pr(v\prec F)\le2/3\). Neither the lower nor the upper argument needs \(U\le0\), a \(b\)-minority condition or a width bound. The lower endpoint is sharp in the stated domain, even retaining \(V\le0\); the known equality model has \(U>0\) and does **not** establish sharpness after adding \(U\le0\).

### Upper endpoint: the true two-window comparison

First fix a complete actual bottom word after deleting the incomparable labels \(v,F\). Their legal hole intervals are \(I_v=[L_v,R_v], I_F=[L_F,R_F]\). In this word \(L_v\) is the gap after \(a\), \(L_F\) the gap after \(u\), so \(L_v<L_F\). Upper ends use the actual earliest true successor or the tail gap. Take zero-based bottom positions. For bottom length \(m\), \(L_v=1+\operatorname{pos}(a)\), \(L_F=1+\operatorname{pos}(u)\), and \(R_x=\min_{z\in\mathcal U(x)}\operatorname{pos}(z)\) with value \(m\) for an empty set. Thus \(O=(\min(R_v,R_F)-L_F+1)_+\). With \(O=|I_v\cap I_F|\), the true count is \(Z_{\rm bot}=|I_v||I_F|+O\): a common hole contributes both real orders. Their signed direction difference is
\[
 2N_{\rm bot}(v\prec F)-Z_{\rm bot}
 = E+O(R_F-R_v)_+-O(R_v-R_F)_+,\qquad
 E=\min(L_F-L_v,|I_v|)\,|I_F|.
\]
Indeed the \(v\)-holes strictly before \(L_F\) all precede \(u\), contributing \(E\); the common-hole rectangle is symmetric including the two orders in each tie, and only the late remainder on one side changes the signed count. The exact containment \(\mathcal U(v)\subseteq\mathcal U(F)\) gives **\(R_F\le R_v\)**, not the reverse; an unavailable hole is never restored. Across actual bottom words \(\sum E=N(v\prec u)\), so \(2N(v\prec F)-Z\le N(v\prec u)\le Z/3\) under \(V\le0\).

### Lower endpoint: real prefix decomposition and a monotone reduction

Stop each complete extension immediately before the first ordinary point above \(v\), or at the end if none. The chosen prefix set \(J\) is a true ideal. It contains \(a,b,u,v,F,s\): any ordinary point waiting \(v\) also waits \(F\) by the inclusion and waits \(s\) by the exterior condition. It may contain \(C,G\), and \(G\) implies \(C\). Every retained ordinary point \(A\) is incomparable with \(v\) and above \(u,s\). Since \(v\) already has the six head incomparables \(b,u,F,C,G,s\), at most three \(A\)'s can occur. In \(J\) there is no successor of \(v\), and \(D(v)=\{a\}\). Fix the *actual* prefix set \(J\) and the *actual* complete suffix. Every true extension of \(J\) concatenates with that suffix exactly once: no relation goes back into the ideal, and the first ordinary \(v\)-successor in the fixed suffix is unchanged. The original probability is therefore a positive mixture of these prefix ratios with their original completion counts.

In \(J\), add \(F<G\) if \(G\) is present and add \(F<A\) for every retained \(A\); **do not add \(F<C\)**. The relations are consistent since none of those points is below \(F\), whose only strict predecessors are \(a,u\), already below each endpoint. This strengthening cannot increase \(\Pr(v\prec F)\). To see this without a false independence assumption, use the uniform order polytope of \(J\), whose strict order chambers (one per extension) have equal volume. Anchor at \(t_F\) by \(s_0=-t_F\), \(d_i=t_i-t_F\) for \(i\ne F\). The change of coordinates preserves volume. The support is described by \(-1<s_0<0,\ s_0<d_i<s_0+1\), the inequalities \(d_i<d_j\) on true comparisons not incident to \(F\), and \(d_i<0\) or \(d_i>0\) on its true predecessors or successors. This support is closed under coordinatewise minimum and maximum; its uniform density is log-supermodular. The finite-grid FKG inequality, followed by a limit (all boundary hyperplanes have zero volume), gives positive association of increasing events. Both \(t_F<t_v\) and the conjunction of new inequalities \(t_F<t_z\) are increasing in the anchored coordinates, and the new domain has positive volume. Thus conditioning on the new inequalities cannot decrease \(\Pr(F\prec v)\), which proves the desired inequality for the other direction.

### Counting the strengthened ideal by real holes

Fix a word of the actual retained \(A\)'s; let \(E\) denote those labels together with the actually present \(C,G\), and let \(r=|E|\le5\). Fix also one allowed order of \(E\). Its initial length before the first \(A\) is \(\alpha\) (the whole word if \(A\) is empty), so \(\alpha\le2\). Every extra label waits \(a,b,u\); all except \(C\) wait \(F\) after strengthening. Only \(A\)'s wait for \(s\); neither original \(C\) nor \(G\) does.

Delete \(s,v\). Allow all extras after the four core orders \(b\,a\,u\,F;\ a\,b\,u\,F;\ a\,u\,b\,F;\ a\,u\,F\,b\). Restore \(s\) first, after \(a,b\) and before the first \(A\), in \(\alpha+3,\alpha+3,\alpha+2,\alpha+1\) actual holes, respectively, of which \(2,2,1,0\) are before \(F\). Restore \(v\) freely after \(a\), with \(r+4,r+5,r+5,r+5\) positions; the hits \(v\prec F\) are the positions between actual \(a,F\). The base total and hits are exactly
\[
 (Z_0,N_0)=((4\alpha+9)(r+5)-\alpha-3,\ 10\alpha+28).
\]
If \(C\) is first in \(E\), it may also go immediately before \(F\) in the first three core orders. The number of \(s\)-holes stays the same, the number before \(F\) and the original rank of \(F\) each increase by one in those three. This adds \(((3\alpha+8)(r+5)-\alpha-3,\ 11\alpha+37)\), so a \(C\)-first order gives
\[
 (Z_1,N_1)=((7\alpha+17)(r+5)-2\alpha-6,\ 21\alpha+65).
\]
Restoring \(v\) after \(s\) in the computation counts both genuine relative orders if they share an old hole. For \(r\le4\), orders not beginning with \(C\) have \(\alpha=0\); their ratio is at least \(28/78\). The \(C\)-first ratio is at least \(107/269\) (minimize at \(r=4,\alpha=2\)). Both exceed \(533/1518\).

Only \(r=5\) remains: both \(C,G\) and all three actual \(A\)'s occur. Fix one real \(A\)-word. The last legal holes \(u_C\le u_G\le3\) of \(C,G\) come from their **actual** first \(A\)-successors or the tail; the order is \(C<G\). Restore in holes \(0\le i\le u_C,\ i\le j\le u_G\), accounting for the sole true same-hole order \(C<G\). Write \(w=u_G\). Then \(i=j=0\) is one \(C\)-first row with \(\alpha=2\); \(i=0<j\) gives \(w\) \(C\)-first rows with \(\alpha=1\). The others are \(L=\sum_{i=1}^{u_C}(w-i+1)\le w(w+1)/2\) non-\(C\)-first rows with \(\alpha=0\). Their exact sum is
\[
 (Z,N)=(300+232w+87L,\ 107+86w+28L).
\]
Consequently \(1518N-533Z=2526+6892w-3867L\ge2526+6892w-3867w(w+1)/2\ge0\): the last expression is concave on \([0,3]\) with endpoint values \(2526,0\). This proves the lower endpoint for every actual \(A\)-word, then each \(J\), then the original law.

**Equality and old finite evidence.** The complete true masks \((0,0,1,1,5,7,55,3,151,407,919)\) give width four, D9, and original counts \((Z,N(vF),N(vu),N(ub),N(ba))=(1518,533,237,530,468)\). In particular \(V\le0\) but \(U=+72\). The independently checked finite alternative used 3487 generated closure records, with repeats; 1607 distinct ordered masks after deduplication. The four finite bases were neither \(C\) nor \(G\), just \(C\), and both \(C,G\) with \(g=39\) or \(55\); retained extras were at most three actual \(v\)-incomparables in the stated prefix envelope. These inputs are calibration only after this paper proof, not distinct isomorphism classes or a live dependency.

### Q3: swap constraints do not yet decide the genuine model

For the wider true template (ordinary points above \(a\) and at least one of \(u,v\), without assuming they all wait \(s\)), the short displayed initial words ending just before the first \(u\) or \(v\) really are contiguous: no ordinary point may intervene there, and \(F,C,G\) all wait for \(u\). The actual incomparable swaps of \(a,b\), \(s\) with the first leaf, and \(b\) with the first leaf where the relevant short prefix allows it, preserve the complete suffix. In particular the partition gives \(3N(v\prec b\prec u)=-2\delta(ba)-U\) and the real \(s,u\) swap on the \(s\prec u\prec v\) part gives \(N(s\prec u)\le(Z+N(v\prec u))/2<2Z/3\) when \(V<0\). These are partial constraints, not a proof that a named pair is balanced.

An abstract \(g=63\) four-word mixture with weights \(1/4\) on \((bausvCFG,\ abusvCFG,\ aubsvCFG,\ avbusCFG)\) obeys the checked local swap constraints, while its \(s\)-first hit probabilities for \((u,v,F,C,G)\) are \((0,3/4,1,1,1)\), and its \((vF,vC,FC)\) probabilities are \((1,1,0)\). The words are not a uniform extension law of one real poset with the required geometry. This shows insufficiency of those local constraints only; the AC-Q3 main claim remains open. Nothing here transfers an original key or proof grade.

### NEON-D9-1217-AF: true countermodels for the enlarged banks, and a surviving pair boundary

Use the same physical comparison names \(a,b,u,v,F,C,G,s\). Every list below is the complete transitive predecessor mask list, not a list of cover edges. Counts refer to the uniform law on all actual linear extensions; \(B,U,V\) mean \(\delta(ba),\delta(ub),\delta(vu)\) with \(\delta(ij)=3N(i\prec j)-Z\).

| Test | Complete masks | Width / maximum incomparable degree | \(Z\) | \((B,U,V)\) |
|---|---|---:|---:|---|
| AF-Q2, \(g=39\) | \((0,0,1,1,5,7,39,3,139,167)\) | 4 / 7 | 2350 | \((-133,-166,-430)\) |
| AF-Q2, \(g=55\) | \((0,0,1,1,5,7,55,3,139,159,135,927,2975)\) | 4 / 8 | 21440 | \((-1760,-902,-1226)\) |
| AF-Q3, \(g=63\) boundary | \((0,0,1,1,5,7,63,3,135,391,919,407,3999,2463)\) | 4 / 9 | 48484 | \((-130,-5926,-20482)\) |

In the first Q2 model, \(N(v\prec F)=1728>2Z/3\) and \(N(F\prec C)=710<Z/3\). In the second, the four hit counts for \(v\prec F,F\prec C,v\prec C,v\prec G\) are \(14746,14448,16986,20896\), all above \(2Z/3\). These disprove the respective fixed banks on the enlarged Q2 domains, not the Q3 wider bank: for example \(N(s\prec v)=1106\) and \(9434\), respectively, are within the balanced interval.

The \(g=63\) model misses all five \(s\)-pairs: \(N(s\prec u),N(s\prec v),N(s\prec F),N(s\prec C),N(s\prec G)=(12818,32384,35980,41070,48187)\). It also has \(N(F\prec C)=32933>2Z/3\), so adding \(FC\) alone does not rescue this model. The counts \(N(v\prec F)=24263\) and \(N(v\prec C)=31801\) both give balanced pairs. This is a true width-four D9 boundary, not a counterexample to Q3's expanded bank, which remains open.

For exact reproduction, assign weight \(1\) to the empty ideal. Add each truly available point to an ideal and copy its number of prefixes to the larger ideal; for a hit count also copy the running hit count and add the number of prefixes on a transition placing the second endpoint when the first has already appeared. Measure incomparability from the full masks, and width by the largest real antichain. Two independent direct ideal recursions reproduced the listed counts. No new grade, and no external attachment is part of the proof.

### NEON-D9-1217-AI: three-label original-law restores and a finite same-successor-side envelope

**Three incomparable labels in a fixed actual bottom word.** Delete the three labels; let \(J_i\) be their truly legal hole sets in the same remaining word. For a placement in one distinct hole per label there is one true order; a shared double hole gives two, a triple hole gives six. Thus
\[
 Z=\prod_i|J_i|+\sum_{\{i,j,k\}=\{1,2,3\},\,i<j}|J_i\cap J_j|\,|J_k|
     +2|J_1\cap J_2\cap J_3|.
\]
Put \(\operatorname{lt}(A,B)=\#\{(a,b)\in A\times B:a<b\}\), and
\(D_2(A,B)=3\operatorname{lt}(A,B)+2|A\cap B|-|A||B|\). For the fixed real bottom word, with \(k\ne i,j\),
\[
 \delta_w(i,j)=|J_k|\,D_2(J_i,J_j)
 +D_2(J_i\cap J_k,J_j)+D_2(J_i,J_j\cap J_k).
\]
The first term retains the real two-label order; the last two account for increasing multiplicity when the third label shares a hole with an endpoint. At a triple tie each term contributes \(1\): three of the six orders hit the comparison, so the centered total really is \(3\). Sum over true bottom words with their actual restores, not normalized equally.

#### The audited \(g=63,\ X_v=\varnothing\) finite section

Use the same complete physical seven-head \((a,b,u,v,F,C,G)\) with masks \((0,0,1,1,5,7,63)\), and the true exterior minimum \(s\) with complete \(D(s)=\{a,b\}\). Every ordinary exterior point waits for \(a\) and at least one of \(u,v\). Here \(X_v=U(v)\setminus U(F)=\varnothing\); hence every ordinary exterior point waits for \(u\), since \(F\) itself does. Use full D9. Write \(B=\delta(ba),U=\delta(ub),V=\delta(vu)\), where \(\delta(ij)=3N(i\prec j)-Z\). The three fixed prices verified in this domain are
\[
\begin{aligned}
 10\delta(v,F)+B+\delta(s,u)+3\delta(F,s)&\ge0,\\
 60\delta(v,F)+5B+6\delta(s,u)+18\delta(F,s)&\ge Z,\\
 10\delta(v,F)+2B+U+4\delta(s,F)+16\delta(v,s)&\ge0.
\end{aligned}
\]
These are true restore inequalities on a fixed remaining **actual** word, then summed with its exact multiplicity. Here is an exact reconstructible lower envelope; no claim that every parameter is attained by a full true poset is needed.

Delete \(v,F\), retaining every other real label. Classify retained words by five consecutive regions \(R_0,\ldots,R_4\): before \(a\), strictly between \(a,u\), after \(u\) before the first true \(F\)-successor, from that successor until just before the first true \(v\)-successor, and at/after that \(v\)-successor. Last admissible holes are **before** the corresponding successor; \(G\) is a true successor of both. The first position of nonempty \(R_3\) is a true \(F\)-private ordinary point, not \(b,s,C,G\). Let \(k\) be the ordinary number in \(R_3\), \(g_2\) that in \(R_2\); \(k+g_2\le4\), since \(v\) already misses \(b,u,F,C,s\). Enumerate \(k=0,\ldots,4,\ g_2=0,\ldots,4-k\), and region indices of \(b,s,C\) in \(0,\ldots,4\) with \(s\ge\max(1,b)\), \(C\ge\max(2,b)\) (here comparisons of these indices are only about regions). Forbid any region-3 index when \(k=0\). Define
\[
 A=1+[b=1]+[s=1],\quad
 M=1+[b=2]+[s=2]+[C=2]+g_2,\quad
 D=k+[b=3]+[s=3]+[C=3].
\]
For \(s\) in region 1,2,3, enumerate local offset from \(1+[b\text{ in the same region}]\) through \(A-1,M-1,D-1\), respectively; its rank from \(a\) is that offset plus \(0,A,A+M\). In region 3 the offset 0 is reserved for the required true private first outside point. If \(s\) is in region 4, its effect is represented by \(A+M+D\), since all restored \(v,F\) are already earlier. Within a region the relative placement of \(b,C\) affects no tracked hit here.

Normalize the first \(v\)-hole to 0. Restore \(v\) at \(i=0,\ldots,A+M+D-1\), \(F\) at \(j=A,\ldots,A+M-1\); each pair has multiplicity \(1+[i=j]\), one of the two orders hitting \(v\prec F\) when tied. An inserted point precedes a retained point exactly when its hole index is strictly below that retained rank. The comparisons of \(b,a,u,s\) are read from the regions. The two direct checks are \(Z=M(A+M+D+1)\) and \(\delta(v,F)=M(2A-D+(M+1)/2)\). The finite loop gives **810** parameter entries; for the three displayed left sides, subtract \(Z\) in the middle one and all three integer minima are zero. An independent direct joint-hole evaluation gives the same count and zeros; these 810 checks still bear this restricted result.

**Consequences, not closure.** On the nonpositive original comparison branches with \(B,U,V<0\) and all five \(s\)-comparisons unbalanced, \(s\prec u\) must be low: \(D(u)\subset D(s)\), \(U(s)\subseteq U(u)\), so exchanging \(s\prec u\) injects into \(u\prec s\), forbidding the high side. The AC two-hole identity with \(U(v)\subseteq U(F)\) gives \(2N(v\prec F)-Z\le N(v\prec u)\), equivalently \(2\delta(F,v)+V\ge0\), hence the strict upper end of \(v\prec F\). For \(s\prec F\) high, \(\delta(F,s)<0\) and the first price gives \(v\prec F\) strictly above \(1/3\) (four combinations of the \(s\)-vs-\(v,C\) signs). For \(s\prec F\) low and \(s\prec v\) high, the third price gives that lower end (two combinations). The low/low remaining cases are not all closed. In the remaining branch with \(s\prec v\) low and \(s\prec C\) high, true transitivity of the word order gives \(N(v\prec C)\ge N(v\prec s)+N(s\prec C)-Z\), or \(\delta(v,C)+\delta(s,v)+\delta(C,s)\ge0\). This proves \(\delta(v,C)>0\), but does not rule out its high side. This last implication does not itself need the \(sF\) sign.

In the \(X_v=\varnothing,g=63\) branch the correct deletion-of-\(b\) identity is
\[
 2B+U=-3\,\#\{\rho\in\mathcal L(P\setminus b):v\prec_\rho u,\ v\prec_\rho s\}.
\]
Indeed \(a\) is first in each true bottom word. If \(K\) is the number of legal \(b\) holes and \(r=f_\rho(u)\), this group's score is \(3(2-\min(K,r))\). The first \(b\)-successor before \(u\), if any, must be \(s\); before either \(s,u\) only \(v\) can follow \(a\). This gives the stated indicator, not an unrestricted \(v\prec u\) count. The fourteen-point AF calibration above has 2062 actual indicated bottom words, giving \(-6186\), not \(-8472\).

#### Two true boundaries with private successors of \(v\)

| Model | Complete predecessor masks | \(Z\) | \((B,U,V)\) | \(X_v\) actual labels |
|---|---|---:|---|---|
| W1 | \((0,0,1,1,5,7,47,3,143,15,7,1423,3999,8191,3583)\) | 166029 | \((-15741,-6063,-2649)\) | \(6,8,9,11\) |
| W2 | \((0,0,1,1,5,7,63,3,143,15,7,1167,927,8127,415,22463)\) | 1784490 | \((-191049,-17466,-26682)\) | \(8,9,11\) |

Both are true width five D9. The hits in order \(su,sv,sF,sC,sG;vF,vC,FC\) are respectively
\[
\begin{aligned}
 &(28944,54398,122124,110809,154724;\ 139904,134406,66930),\\
 &(315318,593979,1192848,1342554,1750677;\ 1420527,1521750,1096635).
\end{aligned}
\]
All five \(s\)-directions are unbalanced, and \(vF,vC\) are both high; \(FC\) is truly balanced. In W1 the physical \(G=\mathrm{raw}\,6\) is itself private to \(v\) and must not be omitted from \(X_v\). These countercontrols exclude just the indicated fixed pairs outside the \(X_v=\varnothing\) domain, not the full remaining AF/AI question. No speculative LP, external attachment or broader certification is used; no original-key classification changes.

## AI addendum: two ordinary points missing v, by actual-gap accounting

**Proposition (paper, independent review).** Let the true lower ideal have physical labels \((a,b,u,v,F,C,G,s)\) and complete masks \((0,0,1,1,5,7,63,3)\). Every ordinary outside point waits for at least one of \(u,v\), \(U(v)\subseteq U(F)\) for the complete strict successor sets, and at most two ordinary points do not wait for \(v\). Then each complete actual bottom word after deleting \(v,F,b,s\) has centered count \(\delta(vF)=3N(v\prec F)-Z\ge2\) over its true restores. There is no restriction on width or the other incomparability degrees, and no input from the five directions involving \(s\). If additionally \(V=\delta(vu)<0\) under the original full law, the earlier swap \(2\delta(Fv)+V\ge0\) supplies the strict upper end, so \(1/3<\Pr(v\prec F)<2/3\).

Indeed every ordinary point waits for \(u\): one waiting for \(v\) must wait for \(F\), which waits for \(u\). Thus the true bottom starts \(a,u\). Its first \(F\)-successor occurs at position \(p\), its first \(v\)-successor at \(q\ge p\); both exist since \(G\) waits for both. Split the original insertion gaps into \(H_0\) before \(a\), \(H_1\) after \(a\) and before \(u\), \(H_2\) after \(u\) and before the successor at \(p\), \(H_3\) after that successor and before the one at \(q\), and \(H_4\) after the latter. There are \(A_0=1,\ M_0\ge1,\ D_0=q-p\le3\) gaps in \(H_1,H_2,H_3\); the three possible points in the intervening segment are \(C\) and the at most two ordinary points missing \(v\).

Restore \(b,s\) first in their actual intervals, using only \(b\prec s\) in a common gap. The points \(b,s\) are truly incomparable to \(v,F\), and an insertion into \(H_1,H_2,H_3\) increases the corresponding count \(A,M,D\) by one; the other two blocks do not change these counts. The two last labels then have true intervals of lengths \(A+M+D\) and \(M\), with all \(M\) common gaps allowing both real orders. Thus
\[
 Z=M(A+M+D+1),\qquad N(v\prec F)=MA+M(M+1)/2,\qquad
 \delta(vF)=M\bigl(2A-D+(M+1)/2\bigr).
\]
All scores below are for one actual restoration of \(b,s\) and all of its actual \(v,F\) completions.

- If \(D_0\le1\), every score is nonnegative, and the real common \(H_1\) gap for \(b,s\) gives at least \(6\). If \(D_0=2\), only two \(H_3\) insertions can be negative; there are at most three weakly ordered choices of original gaps, and each has score \(M(M-3)/2\ge-1\). The common \(H_1\) gap gives at least \(5\), paying the debt with at least \(2\) left.
- If \(D_0=3\), the intervening points must be \(C\) and both ordinary points missing \(v\). Because \(C\) does not wait for \(F\), the first \(F\)-successor is an ordinary point immediately after \(a,u\), and \(M_0=1\). Since \(C\) waits for \(b\), \(b\) can use at most the first two of the three \(H_3\) gaps. Both \(b,s\) in \(H_3\) gives at most five legal placements of score \(-2\), a total debt at most 10. For a fixed true \(s\)-gap in \(H_3\), the placements with \(b\) in \(H_0\) or \(H_2\) can each contribute \(-1\). If any exists, putting \(b\) in \(H_1\) with \(s\) fixed is legal (advance the true minimal \(b\) before all its successors) and gives \(+1\). The net debt is at most one per \(s\)-gap, at most three. For a fixed \(s\)-gap in \(H_4\), at most two \(b\)-placements in \(H_3\) contribute \(-1\) each and the analogous \(b\)-placement in \(H_1\) pays \(+2\). Other placements outside the early supply are nonnegative.
- In that last case the five actual placements \((b,s)=(H_1,H_1),(H_0,H_1),(H_1,H_2),(H_0,H_2),(H_2,H_2)\) exist. Both labels are before any possible successor and after their required predecessors, including the correct order in either shared gap. Their scores \(4,2,5,1,3\) sum to 15. These placements have early \(s\), disjoint from the other suppliers, so \(15-10-3=2\).

This bound is sharp **for a bottom-word fiber**: complete masks \((0,0,1,1,5,7,63,3,21,277,191)\), bottom word \((0,2,8,9,5,10,6)\), give \(Z=202,\ N(v\prec F)=68\) in that fiber. Independently counted full model \(Z=4043,\ N(v\prec F)=1944\), true width four and maximum incomparability degree seven. Recover the original law by summing disjoint actual bottom-word fibers with their real numbers of extensions. The 810-input result remains necessary for its larger stated scope; this addendum does not address capacities three or four, nor change any D9 catalogue grade.

## AI addendum: the third actual miss of \(v\), and a genuine fourth-miss stop

Use the same genuine ideal \((a,b,u,v,F,C,G,s)\) with complete masks \((0,0,1,1,5,7,63,3)\). Assume full D9, \(U(v)\subseteq U(F)\) for the **complete** strict successor sets, and every ordinary exterior point waits for at least one of \(u,v\). Exactly three ordinary names do not wait for \(v\) (the preceding result already handles up to two). After fixing a complete true ordinary exterior word, the original sum over \(C,G,b,s,v,F\) restores has \(\delta(vF)=3N(v\prec F)-Z>0\). This is a lower endpoint for the whole ordinary-word fiber; it is not asserted on each finer \(C,G\) slice. With \(V=\delta(vu)<0\) under the **full** original law, the earlier real swap \(2\delta(Fv)+V\ge0\) gives the strict upper endpoint for the same fixed pair.

**Preserve the actual other labels while weakening two comparison caps.** Each ordinary point waits for \(u\), since one waiting for \(v\) also waits for \(F\), hence for \(u\). For the fixed ordinary word let \(p,h\) be the number of ordinary names before the first actual \(F,v\)-successors, using the word length if the respective successor is absent. Thus \(p\le h\le3\). Choose a genuine restoration of \(C,G,b,s\) in that word and then restore \(v,F\). As above, with early-exclusive, common and late-exclusive gap counts \(A,M,D\), respectively,
\[
 \delta(vF)=M\bigl(2A-D+(M+1)/2\bigr).
\]
Converting one late-exclusive \(v\) gap into a common gap increases it by \(2A-D+2M+2\ge0\): \(A,M\ge1\) and \(D\le6\) (three ordinary misses, \(C\), and at most the two splits from \(b,s\)). So for a lower bound, shrink the \(F\) interval to \(p=0\), then extend the \(v\) interval to \(h=3\), which only adds late-exclusive gaps. Neither operation changes the actual \(C,G,b,s\) restores or removes the true common cutoff at \(G\). In particular \(p=0\) is a comparison cap in the estimate, not a newly imposed edge in the physical model.

Write \(i,j\) for the numbers of ordinary names before \(C,G\) in the fixed restore; \(i\le j\), with \(C\prec G\) in a common gap. The actual cutoff \(\sigma=h_s\le4\) counts ordinary points before the first ordinary \(s\)-successor (or all ordinary points if none), since \(s\) already misses five head names. Before \(b,s\) are restored, the early-exclusive count is one. Their restore in a common hole has only \(b\prec s\); before \(a\) or after the comparison cutoff the corresponding insertion causes no comparison-gap split.

**Early columns pay late columns.** For \(i=0,\ j=0,1,2\) the basic common count is two and the late-exclusive count is \(j\). Retain \(b\) before \(a\), in the early-exclusive hole, or in the common hole before \(C\); retain \(s\) in the early-exclusive hole or either common hole, with the true \(b,s\) order. The score of these restores is \(122-24j\). For \(j=0\) the guaranteed \(s\) hole after \(G\) and before the first ordinary point adds 30. All remaining restores in these three blocks are nonnegative, giving 152, 98, 74. For \((i,j)=(1,1)\), the analogous five early \(b,s\) restores give 24; each possible negative with \(s\) in the late-exclusive part is paid by the \(b\)-early-exclusive restore for that same true \(s\) slot. For \((1,2),(2,2)\) the five early restores give 15. There can be at most three late-exclusive \(s\) holes, each owing at most one after using its \(b\)-early-exclusive restore, plus at most three/five weakly ordered pairs where both lie there, owing two each. For \(s\) after the comparison cutoff the \(b\)-early-exclusive restore pays the at most two \(b\) debts. Hence these two blocks give at least 6 and 2. Whenever \(G\) can reach an actual column \(j\ge3\) and \(C\) has a nonzero ordinary hole, the first five displayed early blocks really exist: advance \(C,G\) within the same ordinary order, preserving their true mutual order. Their combined reserve is at least 354.

For \(j\ge3\) let \(y=(\sigma-3)_++[j\le \sigma]\le2\) count the actual \(s\) holes beyond the comparison interval. Within the late-exclusive region let \(x_b,x_s\) be the respective numbers of allowed gaps. Summing the same centered formula with ordered \(b,s\) gives the following exact block prices for the weakened comparison windows:
\[
\begin{array}{c|l}
 i&\text{price}\\\hline
 0&50+2\min(\sigma,3)+9y\\
 1,2,3&6-5x_s-y-3\bigl(x_bx_s-\binom{x_b}{2}\bigr)-2x_by\\
 i\ge4&15-x_s-2\bigl(x_bx_s-\binom{x_b}{2}\bigr)+(3-x_b)y_s
\end{array}
\]
Here \(b<C\) gives \(x_b\le i,\ x_b\le x_s\le4\) in the middle row; in the last row \(x_b\le x_s\le3\), and \(y_s\) is the number of actual \(s\) slots beyond the comparison interval. The quadratic count \(x_bx_s-\binom{x_b}{2}\) is the number of ordered weak pairs of the two late-exclusive gap ranges, including equality once. The last row is nonnegative. Adding the first row and the bounds for \(i=1,2,3\), inserting the corresponding nonpositive bound for an absent row only weakens the estimate, gives
\[
 -52+2\min(\sigma,3)-6y\ \ge\ -58 .
\]
If \(\sigma\le2\), \(y=0\); otherwise \(y\le2\) suffices. The true \(s\parallel G\) already uses one incomparable neighbor of \(G\), so \(h_G\le8\) and there are at most six late columns \(j=3,\ldots,8\). Thus the positive excess is at least \(354-6\cdot58=6\) in the case needing payment. If \(C\) has no nonzero hole, use the positive \(i=0\) rows directly; if the actual \(j=3\) column does not exist, only the positive early blocks occur. All payments take place in one true ordinary-word fiber with the original integer multiplicities.

**Actual stop at four misses, even with a genuine D191.** On this same head, tail \((21,277,789,191)\) has full \((Z,N(vF),N(vu))=(9573,4080,1840)\), hence \(V=-4053\). For the genuine zero-based ordinary word \((8,9,10,11)\), the four possible placements of \(C\) before last \(G\), distributed by the number of the first three misses before \(C\), give \((Z,N(vF))=(391,149),(254,76),(281,82),(299,86)\) (sum price \(-46\)). The true \(C,G\)-first block gives \((268,170)\), price \(+242\). This illustrates why the proof must join \(C,G\) positions, not just move \(C\) while holding \(G\) late.

In contrast, the full true width-four D9 tail \((191,21,533,1559,3607,7839,16063,32447)\) has zero-based 8 with complete predecessors 191, incomparable to the other ordinary chain \((9,\ldots,15)\). The first four of that chain miss \(v\). The full successor sets are \(U(v)=\{6,8,13,14,15\}\subseteq U(F)=\{6,8,9,10,11,12,13,14,15\}\). The actual law gives
\[
 (Z,N(vF),N(vu))=(76585,25426,11867),\qquad
 \delta(vF)=-307,\quad V=-40984 .
\]
So even the companion minority inequality holds while this **fixed pair** fails its lower endpoint. This is not a conjecture counterexample. The new paper lower endpoint does not replace the three distinct signed prices from the 810-input section or close its other branches; no original key or grade is changed.
