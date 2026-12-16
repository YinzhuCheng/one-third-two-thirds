# 085 true 55 head: an exterior \(R\)-incomparable witness forces \(W\prec R\) above one third

## 1. The fixed lower-end theorem and the original references

Let \(H=(a,b,u,v,W,R,S,T)\) be a true lower ideal with complete strict predecessor masks \((0,0,1,1,3,7,7,55)\); bits start at zero in this displayed physical order. Let \(P\) be D9, and suppose **every** point outside \(H\) lies truly above \(a,v\). If some exterior point is incomparable with \(R\), then, in the original uniform law,
\[
\boxed{\Pr_P(W\prec R)>1/3.} \tag{1}
\]
The two labels \(W,R\) are fixed. No upper endpoint is asserted, and no separate width bound, \(b\)-minority, or exhaustion of \(b\) or \(W\) is assumed. In particular this is a lower-end result, not by itself a balanced-pair theorem.

Choose \(z\) minimal among exterior points incomparable with \(R\). Any exterior predecessor of \(z\) is also incomparable with \(R\): it cannot precede \(R\) because \(H\) is a lower ideal, and if it were above \(R\), so would \(z\) be. Thus \(z\) is a genuine exterior minimum, and the nine points form a true lower ideal. The only possible complete masks \(m=D(z)\) are
\[
9,11,13,15,\quad 27,31,95,\quad 79.
\]
Indeed \(a,v\) must be present, \(R,T\) absent, and any chosen \(W\) or \(S\) imposes all its true head predecessors. The choice is made in the complete poset, before fixing any exterior word.

The four ordinary masks \(9,11,13,15\) cover the following nine original references. The source is the frozen 085 `singleton_two_leaf/independent/packet.json` (SHA-256 `31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1`), and adjacent `PROOF.md` (SHA-256 `6562a0340e9cbaaa4e423b3f35d5acf37f2adc339b2252df5afd4b6d7e2e3bc9`). Both phases start at the physical eight-head written above. Phase 5 `fixed=[3], pivot=1` gives exterior \(>a,v\), without exhausting \(b\); phase 6 `fixed=[3,1], pivot=4` also gives exterior \(>b\), without exhausting \(W\).

| Phase/cid | \(m\) | Original reference numbers | Exact original fixed directions |
| --- | ---: | --- | --- |
| 5/2 | 9 | r1, r2 | r1 colex \((18,1)\) is \(zT\); r2 colex \((7,1)\) is \(WR\) |
| 5/3 | 13 | r1, r2 | \(WR\) (colex \((7,1)\) each) |
| 6/2 | 11 | r1, r2 | \(WR\) (colex \((7,1)\) each) |
| 6/3 | 15 | r1, r2, r3 | \(WR\) (colex \((7,1)\) each) |

All are mode 0, and the literal words for r1, r2, r3 are respectively `012354678`, `012354687`, `012354867`. The normalized masks start with \((0,0,1,1,7,3)\); the final entries are \((7,55,m)\), \((7,m,55)\), or \((m,7,55)\). Fixed raw-label position tuples are \((0,1,2,3,5,4,6,7)\), \((0,1,2,3,5,4,6,8)\), \((0,1,2,3,5,4,7,8)\). Thus \(WR\) is a true fixed reverse on each literal. This proof replaces \(zT\) by \(WR\) once (phase 5 cid2/r1) and retains the original unit price on the other eight. The claim is independent of historical proof routes for these source entries. The tagged-key / full-source SHA-256 in the frozen compact numeric-order convention are `1585f3e5b9e95dc4491b6f2f91396d3bc4ee5dcfacfcd2ea9a898bc138bec982` / `b6346271e73daf6c0de99c128eb802f570b4c45fe09128a6fafd7ec1c3ccdea3`. There are nine normalized keys with one alias each. This mathematical note does not change those keys' formal grades.

## 2. The exact signed restoration

Fix a complete true exterior word \(E\) outside the nine marked points. Let \(H_X\) be the number of points before its first true successor of \(X\) (use the exterior length if none). All \(j=0,\ldots,H_z\) are genuine holes for \(z\), since \(z\) has no exterior predecessor. After placing \(z\) at hole \(j\) and treating it as internal to the fixed exterior sequence, the actual cutoffs of the eight remaining points are
\[
k_X=\min(H_X,j)\quad(X<z),\qquad k_X=H_X+[j\le H_X]\quad(X\parallel z).
\]
In particular \(a,v\) are forced into the first hole. The degree budget gives \(k_W,k_S\le5,\ k_T\le7\): \(W,S\) already have four eight-head incomparabilities, and \(T\) has two and additionally is incomparable with \(z\). The split uses the budget for \(z\) if incomparable, and otherwise clips an existing cutoff.

For each actual \(R\) hole \(r\), if \(k_W<r\), every restoration has \(W\prec R\) and the score is strictly positive if the group is nonempty. Otherwise fix a base word after deleting \(W,S,T\). Let \(h,l\) denote genuine early \(W,S\) slots (strictly before \(R\)); the \(S\) slots are a suffix of the \(W\) slots because \(D(S)\supseteq D(W)\). After specifying the true \(T\) position, let \(p,q\) be the counts of allowed late \(W,S\) slots. Both are initial segments of the same ordered holes after \(R\); \(W<T\) is kept. Restoring the two labels yields
\[
N(WR)=hl+l+hq,\qquad N(RW)=lp+pq+\min(p,q).
\]
The two additions \(l,\min(p,q)\) restore the missing second true ordering on shared holes, respectively early and late. Thus the integer score \(3N(WR)-Z\) in this group is exactly
\[
D=(2h-p)(l+q)+2l-\min(p,q). \tag{2}
\]

### First \(R\) hole

Write \(w=k_W,s=k_S,t=k_T\). If \(R\) is in the first hole, \(a,b,u,v\) are also in that hole. Split their base orders according to \(e=[R\prec v]\). For \(e=0\), the eight possible orders of \(a,b,u,v\) give the true early-slot pairs \((3,2),(3,1),(1,1)\) twice each and \((2,2),(2,1)\) once each. For \(e=1\), the prefixes before \(R\) are \(abu,bau,aub\), giving \((2,1),(2,1),(1,1)\). In particular the four sums (\(\#,\sum h,\sum l,\sum hl\)) are \((8,18,11,26)\) and \((3,5,3,5)\). If \(v\) follows \(R\), it splits the first late hole. For the one-based \(T\) slot \(i\), \(p=\min(w+1+e,i)\), \(q=s+1+e+[i\le s+1+e]\). This preserves \(W<T\) even in a common original hole.

Pair the \(i\)-th slot of \(e=0\) with the \((i+1)\)-st of \(e=1\). Put \(p_i=\min(w+1,i)\), \(q_i=s+1+[i\le s+1]\); the latter block uses \(p_i+1,q_i+1\). The two sets of base orders give respectively \(74-11p_i+(36-8p_i)q_i-8\min(p_i,q_i)\) and \(17-6p_i+(7-3p_i)q_i-3\min(p_i,q_i)\). The separate \(e=1\) first \(T\) slot contributes \(31+7s\). Therefore
\[
F(w,s,t)=31+7s+\sum_{i=1}^{t+1}\big(91-17p_i+(43-11p_i)q_i-11\min(p_i,q_i)\big). \tag{3}
\]
For fixed \(s,t\) every summand is nonincreasing in \(w\). When \(w\le4\), lower it by replacing \(w\) with 4. The new \(T\)-slot increments are strictly positive for \(p_i\le3\), possibly of either sign at the single transition \(p_i=4\), and strictly negative for \(p_i\ge5\). Thus the minimum along \(t=0,\ldots,7\) is at an endpoint. By (3) the endpoints are \(158+39s\) and \(207-35s+44[s=5]\), so the common minimum is 67 at \(s=4,t=7\).

For \(w=5\), \(W<T\) forces \(t\ge5\). Direct summation of (3) gives \(F(5,s,5)=213,\ F(5,s,6)=168-34s,\ F(5,s,7)=123-68s\). Thus the only nonpositive shapes are
\[
(5,2,7):-13,\quad (5,3,7):-81,\quad
(5,4,7):-149,\quad(5,5,6):-2,\quad(5,5,7):-217. \tag{4}
\]
No cutoff grid is needed for this classification. As a check, direct eight-head topological words with real weak hole assignments independently reproduce (3) on all 198 cap triples with \(0\le w,s\le5,\ w\le t\le7\).

### All late \(R\) holes, including genuine late \(b\)

Let \(r\ge1\), \(k_W\ge r\). Fix the base without \(b,W,S,T\), leaving \(a,u,v,R\) and the augmented exterior. \(a\) is first in this base (all retained labels wait for \(a\)), and \(v\) is after it before the first exterior point. If \(n\) is the unrestricted number of places after \(a\) and before \(R\), then \(n\ge r+2\ge3\). Restore the minimal label \(b\) in its actual initial segment before \(R\). As \(b\) moves from the first to the last of the unrestricted places, \(h\) takes the values \(n,n,n-1,\ldots,1\), with the first two options immediately before and after \(a\). The true cutoff removes only a suffix. Hence \(\bar h\ge n(n+3)/(2(n+1))\ge9/4\); the actual early \(S\) slot count \(l\) is nonincreasing in the same order, so \(\overline{hl}\ge\bar h\bar l\).

The \(b\) and \(T\) choices form a **genuine Cartesian product** of actual possibilities at fixed base and \(R\) hole: \(b<R<T\), the \(b\) availability ends before \(R\), and all \(T\) constraints in the base, other than the missing \(W<T\) handled in \(p\), start at \(R\) or earlier. In the resulting late holes \(p_i=\min(k_W-r+1,i)\) over \(1\le i\le k_T-r+1\). Thus \(\bar p\le(1+2+3+4+5+5+5)/7=25/7\), while \(q_i\) is nonincreasing as \(T\) moves right and \(\overline{pq}\le\bar p\bar q\). These mean and covariance inequalities are just finite sums of signed *counts* on the actual restorations. Together with \(\min(p,q)\le q\), (2) gives
\[
\bar D\ge(41\bar l-\bar q)/14 .
\]
If \(k_S\ge r\), \(l\ge1\) (one may place \(S\) immediately before \(R\) in the same hole, with its predecessors already there) and \(q\le6\), so the bound is strictly positive. If \(k_S<r\), \(q=0\); any nonempty recovery group has \(\bar l>0\). Every late group pays itself.

## 3. Disjoint payments for the three actual witness families

**Ordinary masks 9/11/13/15.** A dangerous first-hole group in (4) requires \(H_W=4,\ H_T\ge5\); only \(j=0,\ldots,4\) can have \(k_W=5\). Put \(s_0=H_S+1,\ t_0=H_T+1\) at \(j=0\). Because \(z\parallel R\), inserting \(z\) at the start truly creates an \(r=1\) group, even if \(H_R=0\). It cannot overlap any \(r=0\) loss. In this group the actual \(T\)-slot index runs through \(1,\ldots,t_0\), with \(p_i=\min(5,i)\), \(q_i=s_0+[i\le s_0]\). The base data split according to which of \(b,u\) follow \(z\) (not \(R\)):

| Late relative to \(z\) | True prefixes | \(\sum h\) | \(\sum l\) | \(\sum hl\) |
| --- | ---: | ---: | ---: | ---: |
| neither | 8 | 26 | 19 | 63 |
| \(b\) only | 2 | 2 | 2 | 2 |
| \(u\) only | 3 | 11 | 3 | 11 |
| both | 2 | 3 | 2 | 3 |

The first row is always present. A later hole for either label is permitted exactly when that label is incomparable with \(z\), so both late implies the \(u\)-only row is also present. For totals \(N,H,L,A_0\) across a row, summing (2) gives \(2t_0A_0+(10-3t_0)L+s_0(2(t_0+1)H-N(6t_0-9))\). For the first two rows this gives \(69t_0+190+(4t_0+124)s_0\), and \(20-2t_0+(22-8t_0)s_0\). The latter is negative when relevant and may conservatively be included even if absent. The \(u\)-only row is positive, and its sum with the both-late row is positive. Therefore the one actual donor is at least
\[
67t_0+210+(146-4t_0)s_0 .
\]
When \(t_0=6\), all five potentially bad layers owe at most \(5\cdot2\), paid by this donor. When \(t_0=7\), total debt is at most \(5(68s_0-123)_+\), versus donor at least \(679+118s_0\). Since \(1\le s_0\le5\), the worst margin here is \(1269-1085=184\). A truncation of \(j\) at the actual \(H_z\) removes debt and cannot remove the donor at \(j=0\).

**The witness waits for \(W\), masks 27/31/95.** A loss requires \(k_W=5\), hence \(H_W=5,j\ge5\). Since \(H_T\le6\), the \(j=5,6\) groups may owe at most 217 each, and \(j=7\) may owe at most 2 (\(k_T\le6\)). No larger \(j\) exists because \(z\parallel R,T\) already consumes two of its degree budget. Total debt at most 436. At \(j=0\), \(k_W=0\), and any hazardous exterior necessarily has \(t_0\ge6\). The single \(r=0,j=0\) group therefore supplies \(F(0,s,t_0)\ge F(0,0,6)=728\): at \(w=0\) the summands in (3) are positive and nondecreasing in \(s\). This donor is not any of \(j=5,6,7\).

**The witness waits for \(S\) but not \(W\), mask 79.** The danger again needs \(H_W=4,j\le4\), but \(S<z\) forces \(k_S\le j\). Thus only \(j=2,3,4\) can cost, and at most \(13+81+149=243\) in total. At \(j=0,r=1\), \(S\) is before \(z\), so \(q=0\); \(b,u\) must both be early. Of the eight true orders, \(\sum l=11,\ \sum hl=37\): in the first-hole slot table \(h\) is one larger than the early \(W\) slot count and \(l\) is the slot count for \(S\) truncated at \(z\). Equation (2), summed over \(p_i=\min(5,i)\), gives \(96t_0-11(5t_0-10)=41t_0+110\). A debt now requires \(t_0=7\), giving the true donor 397, more than 243.

All nonempty exterior words are accounted for, and the empty one obeys the same formulas. If there is no debt, a first-hole group or an actually present late group is strictly positive; if there is debt, the designated disjoint payment is strictly larger. Hence each fixed true exterior word has positive original score \(3N(W\prec R)-Z\), and addition using the actual numbers of extensions proves (1). This procedure requires only the displayed fixed base orders, signed hole formulas and integer endpoint bounds. The 33,420 wider cutoff vectors were an independent diagnostic, not a proof input or a cited active kernel retired here.

## 4. True calibrations and the necessary witness condition

For reproducible complete examples, append \(z\) of mask \(m\) to the eight-head above, and then six points in a true exterior chain. The \(i\)-th chain point (\(i=0,\ldots,5\)) has complete absolute predecessor mask
\[
512(2^i-1)+47+80[i\ge4]+256[i\ge h].
\]
All listed examples are width four and D9. The first table comes from complete ideal counting, and stores both the exact whole-word margins and the ordinary role of \(h=H_z\):

| \(m,h\) | \(Z\) | \(N(b\prec a)\) | \(N(W\prec R)\) | \(3N(W\prec R)-Z\) |
| --- | ---: | ---: | ---: | ---: |
| 9,3 | 26688 | 7719 | 9175 | 837 |
| 13,4 | 30332 | 8930 | 10172 | 184 |
| 11,4 | 30952 | 9315 | 10602 | 854 |
| 15,5 | 34211 | 10256 | 11542 | 415 |

Each real \(r=0\) group with \(0\le j\le\min(h,4)\) has 5287 words, 1690 hits, score \(-217\). In the \(m=13,h=4\) example the true \(j=0,r=1\) donor has 3897 words, 1722 hits and score 1269: this exact group gives the 184 debt margin, not an average chosen across exterior words.

Keeping \(h=4\) and the **same complete exterior masks**, add the single real relation \(R<z\), changing exactly the head mask \(15\) to \(47\) under transitive closure. Before the change \(Z=29844,N(b\prec a)=8930,N(W\prec R)=10064\), score \(348\). After it \(Z=26435,N(b\prec a)=7980,N(W\prec R)=8450\), score \(-1085\). Now every true exterior point waits for \(R\); the only hypothesized witness has ceased to exist. Both complete original counts are on strict \(b\)-minority true D9 models, and the negative example disproves retaining the same lower endpoint without such a release.
