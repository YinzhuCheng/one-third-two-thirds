# D9 two-distinguisher progress: four references and the nested-window cutoff

This note is about the original eight-marked-point TWO branch, with true private arms $a<u<w,x,\ a<v$ and $b<c<d$. In particular $w,x$ are both above $u$ and have the same true strict lower set $\{a,u\}$; they are not two leaves on different arms. The source uses ten majority references and one shared domain of 5,900 abstract cutoff configurations.

## Four full references

The two references sharing $P(c<v)+P(x<d)$ were handled earlier. A third original reference, `abuvcdwx`, now has an independently checked analytic proof of
$$
P(c<v)+P(x<w)+P(w<d)\ge 1 .
$$
The difficult literal tail is $d<w<x$. Counting the two true orders in a tied slot makes the candidate negative sums explicit. The proof treats $D=0$ and $D=1$ with separate reservoirs; no surplus is transferred from a different exterior order or from $D=0$ to pay a $D=1$ debt. For actual $D=1$, the permitted debt is at most 185 and the same genuine exterior and $D$ provide a reservoir of at least 255. An actual width-four degree-nine example has local scores $-110,-35$ and $+513$ in this grouping, verifying that the individual spines really can lose.

A fourth original reference, `abuvwcxd`, now has an independently checked proof of $P(u<b)+P(c<w)\ge2/3$. An authentic late $w$ can be clipped to the first real $c$-successor because all restored words hit $c<w$. With $b$ in the early slot, integrating $x$ retains the true extra factor for its window above $u$. The sign then follows from the explicit positive coefficients of 24 continuous ordered-rank charts, not a scan over 5,900 cutoff profiles. An actual parent gives a negative fixed-$D$ group (−97) on this **same** bank and a full score of +7,188. This independent physical count is not a transfer of the score of a different bank.

## A different bank: partial $P(c<w)+P(x<d)$

The original reference `abuvwcdx` uses a different comparison bank. Three disjoint domains are now audited:

| Genuine cutoff guard | Original abstract configuration count |
| --- | ---: |
| $h_w\ge h_x$ | 3,700 |
| $h_w=0<h_x$ | 560 |
| $h_w=1<h_x,\ h_b=0$ | 360 |

Thus the audited count for **this bank only** is 4,620/5,900, leaving 1,280. The equal-opening case $h_w\ge h_x$ has a direct coupling: after fixing all other coordinates, the two original uniforms share the true release from $u$. The larger window for $w$ implies $P(c<w)\ge P(c<x)$; the latter together with $P(x<d)$ is at least one because $c<d$. The other two guards keep the true joint exterior weights and have explicit low-dimensional rational coefficient certificates. This is not an arbitrary pointwise estimate for the opposite windows: one true coordinate fibre there has the pair sum $14/449$ although the full original integer score is $+1470$.

## Other scopes are still separate

On `abuvcwxd`, retaining $P(v<u)+P(c<v)+P(x<w)+P(w<c)$, several narrower overlapping guards have been independently proved: either leaf $x$ or $w$ genuinely initial; $u,v$ both genuinely initial; and $v$ initial with the genuine cutoff of $x$ no later than that of $w$. These are not added as independent counts or as an additional completed reference. In particular a genuine exterior word can give $[v<u]+[c<v]+[x<w]+[w<c]$ a locally negative score in the reversed window case.

These replacements concern the native TWO sign banks, not the structural ingress. The full D9 analyticization remains a separate goal.

## TWO and ONE: a paper proof using two complete three-point chains

This section handles six original TWO references and two original ONE references with the **same two fixed comparisons**, \(u\prec b\) and \(c\prec w\). The new proof is valid for the complete native ingress of these eight references. It keeps the chain end \(d\), does not restore \(v\) or \(x\) as core labels, and does not use the historical ordered-rank charts or a cutoff sign table.

### True projection and score

Write \(D_P(z)\) for the complete strict predecessor set of \(z\). In the native entrance \(P\setminus\uparrow a\) is exactly \(b<c<d\), where \(\uparrow a\) includes \(a\), and the selected first distinguisher satisfies \(D_P(w)=\{a,u\}\), \(D_P(u)=\{a\}\). Thus the retained \(H=(a,b,u,c,d,w)\) is the disjoint union of the two **complete** three-point chains \(a<u<w\) and \(b<c<d\), and is a true lower ideal. Its complete predecessor masks in that order are \((0,0,1,2,10,5)\). All exterior points truly follow \(a\); no condition on how their mutual order is chosen is needed.

Fix any one full legal exterior word \(E\). The gap preceding its first label is numbered 0. For \(y\in H\), let \(h_y\) be the last legal gap before the first actual exterior successor of \(y\); if there is no successor use the final gap. As \(H\) is a lower ideal, the only constraints are the internal true order and these caps. In particular \(h_a=0\), and writing
\[
 (B,C,D,U,W)=(h_b,h_c,h_d,h_u,h_w)
\]
gives \(0\le B\le C\le D\) and \(0\le U\le W\). Within a gap all distinct legal orders of the actual labels are counted. The score for a reconstructed word is \(3[u\prec b]+3[c\prec w]-2\); let \(Q_A(E)\) denote its **unnormalized** sum. The two comparisons are genuinely incomparable and point against every one of the eight literal references listed below.

We prove
\[
 D\le 6\ \Rightarrow\ Q_A(E)\ge20,\qquad
 D\le 7\ \Rightarrow\ Q_A(E)\ge13.
\]
There is no restriction on \(U,W\) besides the true chain nesting. In D9 the three fixed labels \(a,u,w\) are incomparable with \(d\). All exterior labels before the actual cutoff of \(d\) are also incomparable with \(d\), so \(D\le 6\). Positivity passes to the original law by summing \(Q_A(E)\) over the exterior words, not by averaging their conditional scores with equal weights. Under the strict majority orientations of a tested reference, each inverse would have probability \(<1/3\), contradicting that sum.

### Late \(b\): count a disjoint donor inside the same group

The only negative words have \(b\prec u\prec w\prec c\). Fix the actual positive gap \(j\) of \(b\), the gap \(k\) of \(w\), and the order of \(b,w\) if they occupy the same gap. If \(w\prec b\) or \(k>C\), the group is pointwise positive. If \(u\) cannot be after \(b\), it is also pointwise positive. In the remaining case, \(b\prec w\) and \(j\le k\le C\). Set
\[
 K=k-j+1,\quad M=D-j+2,\quad N=M-K,\quad T(n)=n(n+1)/2.
\]
Among the positions for \(c,d\) after \(b\), \(w\) splits its actual gap. If \(c\prec w\), all \(K\) early positions for \(c\) are legal and their \(d\)-continuations number
\[
 A=KM-\binom K2\ \ge K(N+1).
\]
If \(w\prec c\), there are at most \(T(N)\) continuations, using both possible placements around \(w\) only where legal. For every continuation of the first kind we may put \(u\) at any of at least \(j+1\) positions after \(a\) and before \(b\); these words earn 4 each. For the second kind, at most \(K\) insertions of \(u\) between \(b,w\) can lose 2 each. The donor and debit have different true \(c,w\) orders. All omitted words are nonnegative, so the net is at least
\[
 4(j+1)A-2KT(N)\ \ge\ K(N+1)\bigl(4(j+1)-N\bigr)>0
\]
for \(D\le7\). Here \(N=D-k+1\le7\) and \(j\ge1\). This separates the two same-gap orders when \(j=k\).

### Early \(b\): keep all four original kinds of completion

Fix \(b\) at gap 0 and \(w\) at gap \(k\). Again \(k>C\) is pointwise positive. Otherwise set
\[
 M=D+2,\quad K=k+1,\quad L=1+\min(U,k),\quad
 A=KM-\binom K2,\quad B_*=T(M-K)-T(D-C).
\]
Here \(1\le L\le K\), \(K+1\le M\). After the two root labels, \(A\) counts the placements of \(c,d\) with \(c\prec w\). The later \(c\) placements yield \(B_*\): their triangle loses exactly \(T(D-C)\) placements because of the true cutoff of \(c\).

| Actual order class | Contribution to the unnormalized score |
| --- | ---: |
| Both roots \(a,b\) precede \(u,c\), in either order | \(2LA+2L(M+1)-4LB_*\) |
| \(a\prec u\prec b\prec w\) | \(4A+B_*\) |
| \(b\prec c\prec a\) | \(L(M+2)\) |
| \(w\prec b\), possible only for \(k=0\) | \(B_*\) |

For the first class, the \(L\) nominal \(u\)-positions are split by early \(c\) and \(d\). Over the \(c\prec w\) continuations the extra \(u\)-positions are
\(\sum_{i=1}^L(M-i+1)+\sum_{i=1}^L i=L(M+1)\) per root order. With \(w\prec c\) the initial \(L\) positions are unsplit and lose two each. In the second class, \(u\prec b\) is already a hit and the two \(c,w\) orders score four and one. In the third class \(c\prec w\) is automatic; a genuine \(c\) before \(a\) gives one extra \(d\)-position, and the split by \(u\) gives the other increment, making \(M+2\) for each \(u\)-position. The fourth class already hits \(u\prec b\). These are disjoint original-label order classes, in particular even in the first gap.

The exact sum of the four rows is
\[
 (2L+4)A+(3M+4)L+\bigl(1-4L+[K=1]\bigr)B_*.
 \tag{A}
\]
The coefficient of \(B_*\) is strictly negative, so a lower bound is obtained by replacing \(B_*\) by \(T(M-K)\). For \(K=1\), \(L=1\) and this becomes \(-M^2+10M+4\). Concavity gives at least 20 on \(2\le M\le8\), and at least 13 on \(2\le M\le9\). This group always exists.

For \(K\ge2\) the bound is affine in \(L\) and concave quadratic in \(M\); check \(L=1,K\), \(M=K+1,9\). At \(M=K+1\) the negative triangle is just 1 and (A) is positive. At \(M=9,L=1\) the expression \(6A+31-3T(9-K)\) increases with \(K\) and starts at 49. At \(M=9,L=K\), let \(y=K-2\). The exact expression is
\[
 2+100y+57\binom y2-18\binom y3
 \ \ge\ 2+100y+33\binom y2>0
 \quad(0\le y\le6).
\]
This proves the stated bounds by the guaranteed first-gap group and positivity of the others. No integer configuration sign table is needed.

### Actual check on the projection; exact native references

The complete width-four D9 fixture with order \((a,b,u,v,c,d,w,x,e_1,e_2,e_3,e_4)\) and masks
\[
 (0,0,1,1,2,18,5,5,71,327,839,1871)
\]
has \(Z=7390\) and hits \(N(ba),N(ub),N(cw)=(2255,3074,2698)\), hence score 2536. The **wrong** projection retaining \(a,b,u,v,c,w\) and fixing the exterior word \(e_1e_2e_3xe_4d\) has 256 completions, hits \((70,115,50)\), and score \(-17\). This refutes that conditional assertion, not the full original score. In the retained-chain proof each \(c\)-position instead carries its own real \(d\)-continuations. For a check on the cap-seven bound alone, the complete masks \((0,0,1,2,10,5,39,103,231,487,999,2023,4071)\) in retained-head-then-exterior order give \(Z=202,N(ub)=81,N(cw)=58\) and score 13. This latter example belongs to the cap-seven model, not to D9.

| Frozen source row (one-based) | Literal reference | Original inverse bank |
| --- | --- | --- |
| TWO model 8, r1 (metadata L640) | abuwxvcd | \(ub+vx+cv\) |
| TWO model 8, r2 (L660) | abuwvxcd | \(ub+cx\) |
| TWO model 8, r3 (L675) | abuwvcxd | \(ub+vw+cv\) |
| TWO model 8, r4 (L695) | abuwvcdx | \(cv+xd\) |
| TWO model 8, r5 (L710) | abuvwxcd | \(ub+cx\) |
| TWO model 8, r6 (L725) | abuvwcxd | \(ub+cw\) |
| ONE model 7, r1 (L537) | abuwvcd | \(ub+vw+cv\) |
| ONE model 7, r2 (L557) | abuvwcd | \(ub+cw\) |

Each literal has \(b\prec u\) and \(w\prec c\). The common new inverse bank is exactly the old one only for TWO r6 and ONE r2. TWO has physical source order \(\mathtt{auvbcdwx}\) and masks \((0,1,1,0,8,24,3,3)\); ONE uses \(\mathtt{auvbcdw}\) with the final 3 deleted. The two minimal distinguishers \(w,x\) in TWO are selected actual labels, not an assumption that there are exactly two in the full poset. The historical model counts 5,900 and 3,780 are shared profile counts, not proof parameters or new catalogue counts.

Frozen source: 085 SMALL metadata SHA-256 `bbab5dbdfb130a966aecc6a86e03346df73e388b1478ea54399ec8451c93ddf4`, models 8 (TWO) and 7 (ONE) and the row numbers above; eight-tag and complete-source sorted JSONL SHA-256 respectively `b115edaef25b1c21218d43d37ebde316e619f0d6632b0a76e5524161a6b125de` and `3fa1ac1718d17804d1f33aaf9f885914f18e742be6992ba192b977273788be83`. Each tag serializes the SMALL model and literal; complete-source rows retain physical labels, masks, old score triples and historical profile count. This adds no grade or rate entry; source admission is separate.

## TWO and ONE: a seven-point finite certificate for three further references

This second result has a different score and a different projection. It is **structured finite**: the explicit integer check below is part of the proof. It neither uses the old eight-point scores nor extends the preceding paper proof to a different bank.

### Fixed real exterior and a single replacement bank

In TWO retain the genuine lower ideal \(H=(a,b,u,v,c,d,x)\), with complete masks
\[
 (0,0,1,1,2,18,5).
\]
It consists of the arms \(a<u<x,\ a<v\) and the entire private chain \(b<c<d\). Keep \(w\) in the full original exterior word. In ONE the unique selected original \(w\) is the last label of \(H\); it plays the role named \(x\) in the counting formulas, with the same complete predecessors \(\{a,u\}\). This is a change of notation, not a replacement of a label in an original word. In particular the proof never swaps \(w,x\) across fixed exterior words in TWO, even if an instance makes them true twins.

Use the fixed inverse directions \(v\prec u,\ c\prec v,\ x\prec d\) and define
\[
 Q_B(E)=3\bigl(N_E(vu)+N_E(cv)+N_E(xd)-N_E\bigr)
\]
on the original legal completions of a single full exterior word \(E\). Each direction is genuinely incomparable. All exterior points truly follow \(a\). For the actual gaps defined above write \(h=(h_a,h_b,h_u,h_v,h_c,h_d,h_x)\). Complete successor nesting and the D9 budgets give
\[
 h_a=0,\qquad 0\le h_b\le h_c\le h_d\le5,\qquad
 0\le h_u\le h_x\le5,\qquad 0\le h_v\le4.
 \tag{B}
\]
Indeed, the private-chain labels and \(x\) each already use four incomparable labels within \(H\), and \(v\) uses five. Counting the actual initial exterior labels before the corresponding first true successor is therefore valid even when the exterior word is not a chain in the poset. These bounds cover every original exterior word; a formal vector satisfying (B) need not itself occur in the native model. There are \(\binom83\binom72\cdot5=5{,}880\) vectors in this conservative domain.

### Two exact recurrences and their common certificate

Erase \(x\) temporarily. A six-label backbone now includes an ordered placement of the six retained labels among the exterior labels. Let \(t=h_x\), \(p_u,p_d\) the one-based positions of \(u,d\) in this backbone, and \(m_t\) the number of actual vacant positions after \(u\) and before the first exterior successor of \(x\). This includes all distinct legal same-gap positions, not only their exterior gap index. The \(x\prec d\) positions are the first \(\min(m_t,B)\) positions, where \(B=(p_d-p_u)_+\); if \(d\prec u\) this number is zero. Thus the exact contribution to \(Q_B/3\) is
\[
 q_t=\min(m_t,B)+\epsilon m_t,\qquad
 \epsilon=[v\prec u]+[c\prec v]-1.
 \tag{C}
\]
The backbone contributes exactly \(m_t\) original words. For a bare six-label word with weakly increasing gap sequence \(g\), the backbone position of its \(k\)-th label is \(k+g_k\). Consequently \(m_t=t+\#\{k:g_k\le t\}-p_u+1\), since the last valid insertion follows precisely that exterior prefix and its core positions. The genuine constraint \(g_u\le h_u\le t\) ensures the formula is nonnegative. Formula (C) applies before any normalization. It accounts for every reconstructed word exactly once.

For an independent integer count, use the ideal state \((j,I)\), with \(j\) fixed exterior labels already passed and \(I\subseteq H\) the true core labels already placed. Let \(L=\max h_y\); the exterior suffix after the relevant gaps is deterministic and contributes no further multiplicity. From a state carry \(Z\), the number of paths to it, and \(S\), the sum of all three hit counters over those paths. Put \(Z(0,\varnothing)=1\) and \(S(0,\varnothing)=0\). Forward updates, using \(d_i\) for the complete core predecessor mask of \(i\), are:

~~~text
for j = 0..L:
  for I in increasing binary-mask order:
    if j < L and every i with h[i] == j belongs to I:
      add (Z,S) at (j,I) to (j+1,I)
    for i outside I with d_i subset I and j <= h[i]:
      k = number of pairs (first,second) in [(v,u),(c,v),(x,d)]
          with second == i and first in I
      add (Z,S + k*Z) at (j,I) to (j,I ∪ {i})
return Z, 3*(S-Z) at (L,H)
~~~

The second procedure takes each of the 40 bare six-label words and all of its weakly increasing gap strings respecting the six caps. For each such string add \(m_t\) to the count and \(3q_t\) to its unnormalized score. No exterior order can be chosen or reweighted by either procedure. The two counts agree for all \(5{,}880\) vectors:

| Maximum cap | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Vectors checked | 1 | 23 | 156 | 620 | 1,825 | 3,255 |

The all-vector diagnostic sums are \(26{,}705{,}500\) completions and \(36{,}637{,}728\) score units. In the relaxed integer domain the minimum score is **150**, attained only at \(h=(0,0,0,0,0,0,0)\), with \(N_E=105\) and sum of the three hit counts 155. These all-vector sums are reproducibility checks, **not** probabilities for any poset. Actual exterior words are added with their original completion counts. Hence the three fixed inverse probabilities have sum strictly greater than one in the original complete law, excluding a majority reference orienting all three oppositely.

### Native source closure

| Frozen source row (one-based) | Literal reference | Original inverse bank |
| --- | --- | --- |
| TWO model 8, r9 (metadata L780) | abuvcwdx | \(cv+xd\) |
| TWO model 8, r10 (L795) | abuvcdwx | \(cv+xw+wd\) |
| ONE model 7, r3 (L572) | abuvcdw | \(vu+cv+wd\) |

Both TWO literals order \(u\prec v\prec c\) and \(d\prec x\), making all three replacement directions legitimate inverses. For ONE, \(x\) in (B)–(C) is the original \(w\), so the old and new banks coincide after the notational change. Neither original TWO score is claimed identical to the new score. These two TWO rows and one ONE row are disjoint from the eight in the preceding section and from TWO r7 and r8. Their three-tag sorted JSONL SHA-256 is `f8ad56134dac84034b329e307d2458f4674d89a8628ba6d4840bb7c0c185cfde` and complete-source SHA-256 is `dc9fd85a3b3ca975351136149f216f48fbe3d093c6a01e6ab6a1b5579737117f` (same 085 metadata and serialization above). The historical counts 5,900 and 3,780 are respectively the old TWO and ONE model profile counts, not additional obligations or this new kernel's cardinality. No claim about caps above (B), the status of an original window chart, or any live grade or rate follows from this certificate alone.
