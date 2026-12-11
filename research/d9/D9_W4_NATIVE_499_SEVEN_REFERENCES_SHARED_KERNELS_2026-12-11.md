# Width four #499: seven original references, two common finite kernels

**Historical scope, not the live grade.** This established structured finite replacements for seven original references on the genuine #499 entrance. Its then-current two/three-paper tallies describe earlier checkpoints only. The [live width audit](./D9_WIDTH_PROOF_GRADE_CROSSWALK_2026-12-10.md) supersedes those tallies. The original scores, exact kernels and proof evidence below are preserved; a later paper replacement retires a finite dependency only for its proved reference.

## Original scores

Fathi v22, continuation_085/verification/degree_nine/singleton_two_leaf/independent/packet.json, unpacked SHA-256 31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1, zero-based packet[0].records[499]. Core masks \((0,0,1,1,7,7,7,23,55)\), ten mode-0 references. In the table, a term \(ij\) pays \([i<j]\) in the actual extension, and the score is three times the weighted sum minus the sum of weights.
 
| Ref | Original literal | Original pair-index weights | Paid directions | Bound |
|---|---|---|---|---:|
|r1|012345678|1:5,4:1,6:4,9:6,12:4,15:3|5·21+43+4·54+6·65+4·76+3·87|450|
|r4|012346578|4:1,8:1,9:2|43+64+2·56|1363|
|r5|012346587|8:4,9:4,15:1|4·64+4·56+78|1728|
|r6|012354678|5:1,6:3,15:3|53+3·45+3·87|1924|
|r7|012354687|5:1,6:2,15:1|53+2·45+78|1669|
|r9|012364578|6:1,8:1|54+46|612|
|r10|012364587|8:1,15:1|46+78|807|

These seven exact literals and scores were checked against the pinned packet. Fix one genuine exterior order. The marked set is its original downset (no exterior predecessors of core labels). Write \(h_v\) for the last admissible exterior gap of \(v\); the actual cutoff inequalities below follow from core relations and D9. The actual new relation \(4<8\), as well as \(4<7,5<8\), is present in both kernels.

## One rank generator for both kernels

Let \(s\) be the exterior gap of the last actual label in \(\{0,1,2\}\) in the fixed 012 scaffold. The only relative orders of these three are 012, 021, 102. Place real label 3 with its actual predecessor 0 before it. For roof order \(4,5,7,8,6\), the base lengths are \(h_v-s+1\). Increase an individual length by one exactly when 3 lies after the latest 012 and in a gap not beyond that roof's deadline: the true slot on either side of 3 is then available. Lengths are denoted \(a,b,c,d,e\) in this roof order.

Use the following 0-based insertion generator. The two slots \(i,j\) specify 4 and 7 before the insertions of 5,8,6. They require \(i\le j\) because \(4<7\). Insert 8 after 4 at rank \(t\), 5 at rank \(r\le t\) before 8, then 6 at rank \(z\). Each increment below is precisely the additional insertion slot created by an already placed named roof at or inside the base cutoff. For example the final rank of 4, before 6 is placed, is \(i+[r\le i]\) because \(t>i\). The final rank of 7 at that step is \(j+1+[r\le j+1]+[t\le j+1]\).

    for i in range(a):
      for j in range(i,c):
        B=b+(i<b)+(j<b); D=d+(i<d)+(j<d); E=e+(i<e)+(j<e)
        for t in range(i+1,D):
          for r in range(min(B,t+1)):
            for z in range(E+(r<E)+(t<E)):
              F=(z>i+(r<=i)); G=(z>r); P=(r<=i); Q=(t>=j+2)
              # F=46, G=56, P=54, Q=78
              # when 3 follows the latest 012 in gap v:
              A43=(i<=v-s)
              A53=(r<=v-s+(i<=v-s)+(j<=v-s))
              A76=(z>j+1+(r<=j+1)+(t<=j+1))
              # if 3 is before the latest 012, use v-s=-1 for A43,A53.

Two same-gap allowed orders are counted separately, because rank insertions count actual named slots. No signed comparison is transported from a different original reference.

## Joint kernel for r1/r4/r6/r7

Generate signatures by looping \(h_3=0..2,\ h_4=0..6,\ h_5=0..5,\ h_6=0..4,\ h_7=h_4..5,\ h_8=\max(h_4,h_5)..6\). Put \(H=(h_4,h_5,h_7,h_8,h_6)\) and \(m=\min H\). Then \(h_0=0..\min(h_3,m),h_1=0..m,h_2=h_0..m\); this is an outer envelope containing all genuine signatures (35,409). For r1 only, impose that each of \((h_3,h_4,h_5,h_6),(h_3,h_5,h_6,h_7),(h_3,h_6,h_7,h_8)\) has minimum zero (9,602 signatures). Each set forms a genuine size-four antichain in the core and every exterior point has some predecessor in it by exact width four; in particular the first exterior does. Empty exterior has all cutoffs zero.

For each 012 order and its three gaps \(p\le q\le s\) in \(0..m\), discard a gap assignment violating the actual labelled \(h_0,h_1,h_2\). The true placements of 3 have gaps \(v=g_0..h_3\), with \(g_0\) the gap of label 0. For \(v\le s\), count pre-latest placements with multiplicity
\[
 \#\{0,1,2\text{ in gap }v\}+1-[v=g_0](1+\operatorname{rank}_v0)-[v=s],
\]
where rank is 0-based in the fixed scaffold. For \(v\ge s\), add the one post-latest placement. Use the length adjustment above in the post case. Sum the rank generator's signed weights over these exact choices, with \([21]=[\text{012 order is }021]\), keeping the signature fixed. Taking minima only after this sum gives the listed 450, 1363, 1924 and 1669. For independent extension-DP spot checks, attach a fixed exterior chain of length \(\max h\), with exterior element at rank \(i\) above all core labels of deadline \(<i\). At the three minimizing signatures \((0,0,0,0,0,1,3,4,6)\), all zero, and \((0,0,0,0,2,0,4,2,6)\), extension numbers are 14379, 575, 10205 and the four scores are respectively (450,27591,38802,40569), (1787,1363,2014,1669), (15755,25495,1924,21811).

## Common length kernel for r5/r9/r10

Use the same generator on the 5124 profiles \(1\le a,b,c\le7,\ 1\le d\le8,\ 1\le e\le6,\ a\le c,\ \max(a,b)\le d\). These follow from the actual caps and \(4<7,4<8,5<8\), with the monotone one-slot adjustment by 3. Use scores \(3(4(1-F)+4G+Q)-9,\ 3(P+F)-2,\ 3(F+Q)-2\). Raw minima are 96, −184, 43. With all lengths at least 2, minima are 576, 204, 269. The 39 nonpositive r9 profiles all have \(e=1,b\ge6\).

For an r9 debtor, return actual 3 immediately after the latest 012, in gap \(s\), preserving the true exterior and the 012 scaffold. Since \(e=1\) gives \(h_6=s\) and no split of the 6 slot, every originally post-latest debtor lay in a strictly later gap; the return is before its old actual position, after 0, and legal. There are at most two such late source positions by \(h_3\le2\). An originally pre-latest debtor has no split of any roof slot and \(b=h_5-s+1\ge6\), so \(s=0\) by \(h_5\le5\). There are at most two such prior positions after 0 within the 012 scaffold. In the return each roof length is \(h_v-s+2\); thus all at least 2 and the new \(e'=2\). For a donor \(q=(a',b',c',d',2)\), earlier sources have precisely \((a'-1,b'-1,c'-1,d'-1,1)\), and any later source has \(e=1\) and each first-four coordinate equal to the corresponding donor coordinate or one less. Denote the r9 balance for \(q\) by \(V_q\); \(E_q\) is the bad-profile balance at the unique earlier signature (zero if not bad), and \(L_q\) the minimum nonpositive later-compatible signature (skip absent profiles). The same 5124-profile kernel verifies
\[
 \min_{q:\,L_q\text{ defined}} (V_q+2E_q+2L_q)=566.
\]
The feasible earlier bad term, when present, is included among the later-compatible signatures by the coordinate difference definition, so this bound also treats donors with only earlier sources. Pool these disjoint r9 debt families on the same exterior and 012 scaffold; any uncharged genuine tape is nonnegative, and charged donors leave at least 566. Each of the three earliest 012 orders in gap zero admits the actual 3 immediately afterwards, giving all lengths at least 2 and at least 204 even after charges. For r5 and r10 no debts arise and the same three placements each give at least 576 and 269. These yield 1728, 612 and 807. This exact sign verification remains proof-bearing.

The two shared kernels were independently replayed at their stated sizes. The original proof is retained as historical evidence; its per-reference sign certificates are not needed for these seven replacements.


## Audited paper complement for r6/r7: favorable and equal roof order

This section replaces the historical fixed-signature check for its named roof half. Here and in the strict adverse section below, independent integration and scalar checks agree. Keep the actual source and fixed exterior. Treat \(h_7\ge h_8\) for r6 and \(h_8\ge h_7\) for r7, including equality. Below \(x=\min(h_4,h_5)\), \(g=\min(h_7,h_8)-x\), so \(0\le g\le5-x\). Starting just after the latest actual \(012\), let \(B,G,K\) be the gap lengths until \(x\), until the shorter roof, and from that roof to the longer roof. Each true gap receives independent mean-one exponential measure. Each actual in-gap ordering with \(m\) vertices integrates to \(E[Y^m/m!]=1\). For a fixed \(012\) skeleton, retaining 6 contributes exactly its true admissible length. The same holds for a fixed gap of 3 when it is after the latest \(012\).

Write \(X_*= [4<5]\), \(A=[5<3]\); first leave out the nonnegative \(3A\). For both 4 and 5 in the shared prefix, let \(z\) be the distance from their maximum to the shorter roof, \(t\) their spacing. Sum the two real orders of 4 and 5 with the actual 7/8 comparisons. The resulting densities are \(4z^2+2zt+13Kz+2Kt\) for r6 and \(z^2+5zt+4Kz+5Kt\) for r7. For example the contributions for \(4<5,5<4\) are \((13/2)z^2+2zt+11Kz+2Kt,-(5/2)z^2+2Kz\) for r6, and \((7/2)z^2+5zt+5K(z+t),-(5/2)z^2-Kz\) for r7. These follow by integrating the real pair of 7/8 intervals: both must follow 4, and 8 must also follow 5. Far 5 when \(h_4\le h_5\) has \(X_*=1\) and contributes nonnegatively. In far 4 when \(h_4>h_5\), the bounds on its signed density are at least \(-(5/2)z^2\) for r6 and \(-(5/2)z^2-Kz\) for r7. Bound the negative sums there by extending 4 all the way to the shorter roof. This gives the common respective lower polynomials
\[
\begin{aligned}
 P_6&=2B^2G^2+\tfrac53B^3G+\tfrac5{12}B^4-\tfrac56 BG^3,\\
 P_7&=\tfrac12B^2G^2+\tfrac76B^3G+\tfrac7{24}B^4-\tfrac56 BG^3
 +K(2B^2G+\tfrac32B^3-\tfrac12 BG^2).
\end{aligned}
\]
For \(h_4\le h_5\), the last negative terms may be left out instead. In r6 drop all the nonnegative terms in \(K\).

In r7 the displayed coefficient of \(K\) is nonnegative **after integration** in every block used below. Each true factor of the admissible 6 length or a late gap of 3 multiplies by a sum of true gap variables, so normalized integration produces at most two size biases. For one summand let \(n\ge1,v\le7\) be the effective shapes of \(B,G\). After dividing its expected coefficient by \(n\), a lower bound is \(4v+9-v(v+1)/2\ge9\) by concavity on \([0,7]\). Thus \(K\) can be ignored throughout, without changing the true positions of 6 or 3. Write \(F_j(n,v)\) for the corresponding polynomial expectation after dropping \(K\); substitute \(B^iG^j\mapsto(n)_i(v)_j\) with rising factorials. For r6 this is nonnegative if \(n\ge2,\,v\le6\): after dividing by \(n\), a lower bound is \(-2v(v+1)/3+20v+25\). It is positive for \(n=1,v\le5\) by \((v+1)(10-11v/6)>0\); the sole possible pre-layer debt is \(F_6(1,6)=-42\). In r7, \(F_7(n,v)>0\) for \(n\ge3,v\le5\) (divide by \(n\), lower bound \(35+v/3\)) or \(n=2,v\le4\) (lower bound \(17.5-3.5v\)). The other needed scalar values are \(F_7(2,5)=-85,F_7(2,6)=-231\), and \(F_7(1,3),\ldots,F_7(1,6)=-10,-45,-103,-189\); \(F_7(1,v)>0\) for \(0\le v\le2\). These follow directly from the single cubic in \(v\).

**One true first-gap donor.** In the subfamily 3 in the first exterior gap, \(h_0=0\) on the relevant configurations. Within a fixed relative \(012\) word, if its last letter is in gap \(s\), the number of pre-latest placements of 3 is at most \(2\) for \(s=0\), and at most \(s+2\) for \(s>0\). In the first case all three \(012\) vertices are in gap 0; there are two positions after 0 unless the word is \(102\), with just one. For \(s>0\) a word starting 0 allows the middle leaf in gap 0 with two prepositions for 3, or in any gap from 1 through \(s\) inclusive with one preposition. In particular, the middle leaf may share gap \(s\) with the last one. For \(102\) both 1 and 0 must be in gap 0 and there is just one placement. The one post-latest placement for \(s=0\) is always available. Use it once per relative word. Set \(U=G+B-X\), with \(X\) the initial gap after all three \(012\) vertices, \(u=x+g\), and \(E=h_6+1\). From the contribution \(3[5<3]\) on \(4,5\) in that initial gap alone, the donor has extra integral at least
\[
 \tfrac32X^3\bigl(U^2+\tfrac56 XU+\tfrac7{30}X^2\bigr)E_6 ,
\]
where \(E_6\) is the true length for 6 and includes \(X\). In this domain the lengths for 7 and 8 are at least the common distance from \(\max(4,5)\) to the shorter roof. Conditional on \(5<3\), the joint volume of 4,5,3 in the gap is \(X^3/2\), with normalized distribution \(2v^2-v^3\) for \(\max(4,5)/X\); thus the first two backward moments are \(5X/12,7X^2/30\). Using the true exp moments, keeping the \(X\)-size bias in \(E_6\), and dropping other positive biases gives donor reserve
\[
  V=9u(u+1)(E+3)+30u(E+4)+42(E+5).
\]
The donor's base \(X\)-weighted polynomial after integrating 3 is still charged separately.

For r6, the exceptional possible negative pre term requires \(x=0,g=5\), is at most \(42(E-1)\) per pre label (only a bias in \(G\) gives it), and the post base has \(n\ge2\) so is nonnegative. The donor covers this debt even from its first term \(270(E+3)\). No other first-gap debt occurs.

For r7 with \(x\ge1\), the post base uses \(n\ge x+2\ge3\) and \(v\le6-x\le5\), so is positive. A pre scaffold at latest gap \(s\) has \(n\ge x-s+1\), \(v\le g+1\), and total 6 factor at most \(5-s\). For \(x=1,g=4\), the only possible debts are at \(s=1\) and \(s=0\), and the total is at most \(3\cdot4\cdot103+2\cdot5\cdot85=2086\). If \(h_6\ge1\) then \(E\ge2\) and \(V\ge2544\); if \(h_6=0\) there is no \(s=1\) source and the debt is at most 850. For \(x=1,g<4\), only \(s=1\) can cost anything, and only if \(g\ge2\); then debt is at most 540 and \(V\ge1134\). For \(x=2\), only \(s=2\) can cost anything, at most \(4\cdot3\cdot45=540\), against \(V\ge768\). For \(x=3\), the bound is \(5\cdot2\cdot10=100\) against \(V\ge1134\); for \(x\ge4\) there is no debt.

When \(x=0\), \(s=0\). If there is no far 4 there is no negative term after the common-region calculation. Otherwise \(g\ge1\). Let \(e\le E-1\) be the number of actual 6 slots in \(G\). Per pre placement the base is at least \(F_7(2,g)+eF_7(1,g+1)+(E-1-e)F_7(1,g)\); the post base is at least \(2F_7(3,g)+eF_7(2,g+1)+(E-1-e)F_7(2,g)\). For \(g=5\), both pre terms and the post are together at least \(50-609(E-1)\), and \(V=462E+1620\), which strictly covers it for \(E\le5\). For \(g=4\) the possible debt is at most \(291(E-1)\) and \(V=342E+1230\). For \(1\le g\le3\) the possible debt is at most \(90(E-1)\) and \(V\ge90E+384\). All bounds keep the single true post donor and do not charge it across different relative words.

**Actual 3 in a later exterior gap.** Because \(\{3,6,7,8\}\) is a genuine antichain, if \(h_3,h_6>0\) then the shorter roof is zero. In that case \(x=0\); drop far 5 and use the nonnegative shared density. Otherwise \(h_6=0\), so all \(012\) are in the first gap, the 6 factor biases \(B\) by one, and the additional true later gap of 3 can bias \(G\) at most once. For r6 \(n\ge2,v\le6\) suffice. For r7 with \(x\ge1\), \(n\ge3,v\le5\) suffice. If r7 has \(x=0\), then on the retained region 5 is in the first gap and \(A=1\). The shared sum, now counting \(3A\), is \(7z^2+8zt+10Kz+8Kt\), and even far 4 contributes \(z^2/2+2Kz\ge0\). This does not reuse the first-gap donor.

Thus the favorable and equal halves have a uniform sign proof using one true prefix donor, the same three interval moments, and explicit low-degree bounds rather than an original cutoff table.


## Audited paper half for r6/r7: strict adverse roof order

**Independent multiplicity re-audit passed.** The actual maximum is \(s+2\) when the middle leaf shares gap \(s\). The following arithmetic uses this corrected count. The true post donor now retains its positive \(K\) terms on the two critical r6 bands. For r6 retain \(h_7<h_8\), for r7 retain \(h_8<h_7\). The same fixed exterior, original scores and independent-exponential true slot model from the preceding section apply. Set \(x=\min(h_4,h_5)\), \(g=\min(h_7,h_8)-x\), \(k=|h_7-h_8|\); then \(1\le k\le m-x-g\) with \(m=6,5\) respectively. The real cutoffs satisfy \(h_5,h_7\le5,h_6\le4,h_8\le6,h_3\le2\), and \(h_7\ge h_4,\ h_8\ge\max(h_4,h_5)\). The genuine antichain \(\{3,6,7,8\}\) gives \(\min(h_3,h_6,h_7,h_8)=0\). As before, aggregate actual gap assignments over each fixed relative \(012,021,102\) word. For real 3 in gap zero and last \(012\) at gap \(s\), there are at most two pre sources for \(s=0\), at most \(s+2\) for \(s>0\), and precisely one genuine post donor at \(s=0\). The latest gap satisfies \(s\le\min(x,h_6)\). See the preceding section for the actual counts and why an earlier cutoff cannot remove the post donor.

Let \(B,G,K\) be the three real lengths beyond the latest \(012\) as in the favorable half. In the shared root domain the sum of the two 4/5 orientation densities, before paying \(3[5<3]\), is
\[
 4z^2+2zt-5Kz+2Kt\quad(r6),\qquad z^2+5zt-2Kz\quad(r7),
\]
for distance \(z\) to the shorter roof and root spacing \(t\). The two contributions are \(2(z+t)(z+K)+9z^2/2,\ -5z^2/2-7Kz\) for r6, and \(7z^2/2+5zt+2Kz,\ -5z^2/2-4Kz\) for r7. Integrate \(0\le t\le y\le B,\ z=B+G-y\) to get
\[
 P^{sh}=aB^2G^2+bB^3G+cB^4-dKB^2G-eKB^3,
\]
with \((a,b,c,d,e)=(2,5/3,5/12,5/2,1/2)\) or \((1/2,7/6,7/24,1,1/3)\). If \(h_4\le h_5\), far 5 pays the actual direction \(4<5\) and contributes nonnegatively; discard it. If \(h_4>h_5\), set \(C\) to the true length from the 4 cutoff to the shorter roof. The exact extra term for the far 4 is
\[
 -\tfrac56B(G^3-C^3)-\nu KB(G^2-C^2),\qquad
 \nu=7/2\ (r6),\quad 2\ (r7).
\]
It follows by integrating \(-5z^2/2-2\nu Kz\) over \(C\le z\le G\) and the length \(B\) for 5. Denote the resulting base by \(P\). When making the coefficient bounds below, use \(C=0\) in the far-4 base, without changing the actual 6 or 3 cutoff.

### True donor moment and coefficient rule

In the post donor let \(X\) be the initial real gap, \(Y=B-X\), \(U=G+Y\), \(u=x+g\) and \(E=h_6+1\). The extra \(3[5<3]\) with both roots in that slot, keeping the full real 7/8 lengths, is at least
\[
 \tfrac32 X^3\{U(U+K)+(5X/12)(2U+K)+7X^2/30\}.
\]
The same backward moments as in the favorable proof apply. With 5 in the initial slot and 4 later, the extra is
\[
 \tfrac32X^2\{(U^3-D^3)/3+K(U^2-D^2)/2\},
\]
where \(D=G\) in the shared domain and \(D=C\) in the far-4 domain. Multiply both by the same admissible length \(E_6\) for real 6. In far 4, the negative \(C^3,C^2\) donor corrections are covered by the \(C\)-terms in \(XP\) pointwise, since \(XB\ge X^2\) and \(\nu\ge2\). Thus one may use \(C=0\) in the combined account.

Call \(F\) the result of substituting \(B^iG^jK^\ell\mapsto(n)_i(g)_j(k)_\ell\) in this base, with \(n=x-s+1\) and rising factorials. Write \(B_*,G_*,K_*\) for the analogous moments with factors \(i/n,j/g,\ell/k\); cancel the formal denominator first when a shape can be zero. If real 6 covers \(E'\) gaps, of which \(e_B,e_G,e_K\) overlap the corresponding three length blocks, the exact contribution of \(E_6 P\) is
\[
 E'F+e_BB_*+e_GG_*+e_KK_*.
\]
With the post \(X\) factor, increase \(n,E',e_B\) by one **as effective multiplicities**, not as new physical slots. The formula is simply \(E[Y^m]=m!\) and \(E[Y^{m+1}]=(m+1)E[Y^m]\) for exponential variables. Negative \(K\) terms in the base can be bounded by coupling \(K\) up to shape \(k_{\max}=m-x-g\) without enlarging the contributing real 6 range.

For the far-4 donor drop its nonnegative \(K\) terms except in the one small-\(x\) room noted below. If \(m_U\) actual 6 gaps overlap \(U\), its remaining extra expectation is at least
\[
 V(u,E,m_U)=9(u)_2(E+3)+18m_U(u+1)+30u(E+4)+30m_U+
 42(E+5)+(u)_3(E+2)+3m_U(u+1)(u+2).
\]
In the shared-root case use \(V_{sh}=9(u)_2(E+3)+30u(E+4)+42(E+5)+(x)_3(E+2)\), using \(U^3-G^3\ge Y^3\). These are explicit scalar moment identities or lower bounds, not full-configuration signs.

For reproducibility of the coefficient bounds below, when a linear spacing multiplier ranges over an interval, bound each affine endpoint separately. For \(g=g_0+t,\ 0\le t\le d\), bound any scalar polynomial in \(g\) by the Newton expansion \(a_0+\sum_{i=1}^3a_i\binom ti\) and replace the nonconstant terms by \(\binom di\min(0,a_i)\). Here each initial slope alternative is bounded separately, or, equivalently, add the common constant after taking the least bound. No original signature test is used.

### First-gap 3

* Far 4, \(x\ge1,\ h_6>x\). Put \(l=h_6-x\). Bound the base by \((n+l)F+nB_*+l\min(0,G_*,K_*)\), and use \(V(u,x+1+l,x+1)\), as a first \(G\) gap really is covered. For \(l=1,4-x\) and the Newton rule with \(g\le m-1-x\), the pre bounds in order \(n=1,\ldots,x+1\), followed by the post plus A bound, are r6 \(x=2:\ (-191,-100,506;4758)\), \(x=3:\ (-12,223,1042,3056;11760)\). For r7 these are \(x=1:\ (-334,-205;1892)\), \(x=2:\ (-59,130,739;4857)\), \(x=3:\ (26,271,1011,2713;10660)\). With the corrected source count the respective whole-word lower bounds are 3694, 11700 and 480, 4621, 10660.

  For r6 \(x=1,g\in\{2,3,4\}\) keep \(g\) fixed. At least one real \(G\) slot is covered, so lower the base to \((n+l)F+nB_*+G_*+(l-1)\min(0,G_*,K_*)\). Use \(m_U\ge2\) in the true donor. By the same allocation the adjusted floors at \(l=1,3\) are at least \((1380,-64),(3842,2694),(7270,7698)\) respectively. Each sum of negative pre parts and true post lower bound is concave in \(l\) after taking the indicated minima, so its endpoint bounds suffice. For \(g=2\) additionally keep \((5/8)X^4K+(3/2)X^3UK\) in the same A donor before multiplying by \(E_6\). These nonnegative terms supply at least \(15k(E+4)+9u k(E+3)\) because \(X\) is covered. True \(k\ge1,\ u=3,\ E=l+2\) give at least 267, covering 64. This retains true \(K\) in the donor, not the cap used for the negative base.

  For r6 \(x=g=1\), one real \(G\) slot is covered before any later \(K\) slot. Use \(k_{\max}=4\) only in the negative base and the exact allocation there. With the corrected three possible pre1 sources the previous affine floor is replaced by \(738-300l\). Keeping the same two real positive A terms just displayed now with \(u=2\) adds at least \(15(E+4)+18(E+3)\), so \(918-267l\ge117\) on \(1\le l\le3\).
* Far 4, \(h_6\le x\). Base \(E'(F+B_*)\), A extra \(V(u,E,E-1)\). The pre endpoints for \(E'\) are \(1,n\), post physical \(E\) endpoints \(1,x+1\). After the same cubic coefficient bound, whole-word floors are r6 \(x=1,\ldots,4:\ 342,2238,4588,8088\); r7 \(x=0,\ldots,3:\ 222,1061,2314,4148\). With r6 \(x=0\), necessarily \(h_6=0\); combine one or two pre sources with the donor before taking Newton coefficients at \(g=1\). They are respectively \((147,163,332,146)\), \((46,90,370,178)\), all positive.
* Far 4, \(x=0<h_6\). No \(s>0\). Keep the \(K\) terms of the same A extra in addition to \(V(g,E,e_G)\):
\[
 k\{9g(E+3)+15(E+4)+\tfrac32(g)_2(E+2)+e_G[9+3(g+1)]\}
 +e_K\{9g+15+\tfrac32(g)_2\}.
\]
Together with one or two pre bases and one post base write \(T_0(E)+e_Gd_G+e_Kd_K\). For \(t=\min(E-1,g)\) bound below by \(T_0(E)+t\min(0,d_G,d_K)+(E-1-t)\min(0,d_K)\). This is concave in \(k\), piecewise affine in \(E\), so use \(k=1,k_{\max}\), \(E=1,\min(5,1+g),5\). Floors as \(g\) increases are r6 \(452,124,451,1506,3728\), r7 \(905,1198,1564,2065\).
* Shared-root domain \(h_4=x\le h_5\). Use \(P^{sh}\). Pre base is bounded by \(E'F+B_*+(E'-1)\min(0,B_*,G_*,K_*)\) because one physical B slot is guaranteed. For post replace \(n\) by \(n+1\), \(E'\) by \(E'+1\) and add \(V_{sh}\); the same bound remains valid after lowering the fixed paid multiplicity of B to one. Pre \(E'\) endpoints are \(1,5-s\), and post physical \(E\) endpoints \(1,5\). The quadratic coefficient bound yields pre gap-vector and post for r6 \(x=0,g\ge1:\ (-105;424)\), \(x=1:\ (-88,-46;512)\), \(x=2:\ (110,0,-8;1170)\). For \(x\ge3\) all pre are nonnegative, post at least 2350. For r7 \(x=0:\ (-25;244)\), \(x=1:\ (5,-6;582)\), \(x\ge2\) all pre nonnegative, post at least 1205. With the corrected source count these give whole-word floors at least 214,198,1138,2350 for the respective r6 rows and 194,564,1205 for r7. R6 \(x=g=0\) separately has pre \(-11E-11\), post \(-34E-26\), and A extra \(42(E+5)\), net at least \(162-14E\ge92\).

### Late-gap 3

When \(h_3>0\), the first-gap block really is a subfamily (the width gate forces either \(h_6=0\) or the shorter roof zero, so \(h_0=0\)). If \(h_6>0\) then the shorter roof is zero, \(h_4=x=0\), and all retained common roots are in the initial gap; \(A=1\). The shared densities with this bonus are \(10z^2+5zt+Kz+5Kt,\ 7z^2+8zt+4Kz+3Kt\); both are nonnegative and far 5 is harmless.

If \(h_6=0\) then all \(012\) are in gap 0; use the 6 length \(X\) and one additional genuine late gap factor \(Y_j\) of 3. The A extra using \(5\le X\), omitting positive K terms, is at least \(3X^2U^2+2X^3U+X^4/2+X(U^3-D^3)\), before multiplication by \(XY_j\). This follows by using backward moments \(X/3,X^2/6\) of the maximum of two uniform points when both roots are in the first slot, then integrating 4 beyond the slot up to its actual cutoff. In the shared domain discard positive bias by \(Y_j\) in this extra and get \(18(u)_2+48u+60+2((u)_3-(g)_3)\). The base with \(n=x+2\) is bounded by \(F+\min(0,B_*,G_*,K_*)\), retaining \(Y_j\) as a single real size bias. The quadratic coefficients give positive floors for r6 \(x=0,\ldots,5:\ 12,126,362,820,1608,2856\); for r7 \(47,161,397,820,1510\).

For far 4 with \(x\ge1\), the \(C^3\) correction is covered by the \(C^3\) term in the base: under \(X\) bias, \(EB=x+2\) and \(EX=2\); \(Y_j\) is not the first slot and can only increase the first expectation or contribute a common factor. Thus \((5/6)BC^3\) pays \(XC^3\) and the extra lower bound replaces \(2((u)_3-(g)_3)\) by \(2(u)_3\). The cubic coefficient bounds give r6 \(134,598,1352,2588\) for \(x=1,\ldots,4\), and r7 \(293,697,1352\). With far 4 and \(x=0\), \(A=1\) everywhere retained. The far-root signed densities are \(z^2/2-4Kz\) or \(z^2/2-Kz\). Discard the positive terms there. The cost is at most \(2KBG^2\) or \(KBG^2/2\). The matching shared positive terms \(5B^2G^2\) or \(7B^2G^2/2\) cover these in the same \(XY_j\) law: B shape 2, effective K mean at most 6 even if \(Y_j\) biases K. In particular \(5(2)_2>2\cdot2\cdot6\). No late-3 account reuses the earlier donor.

The independently checked favorable/equal and corrected strict adverse halves exhaust both original scopes; neither uses the historical signature bank. Their original scores differ and have been kept distinct; no change of meaning, credit, or dependency is implied for r1.


## Audited paper proof of r1: a true common prefix and its signed far words

Independent paper audit passed: source gates, genuine donor multiplicities, all rank coefficients and the scalar concavity bounds were reconstructed. The original mode 0 reference is \(\texttt{012345678}\); its score is \(15[2<1]+3[4<3]+12[5<4]+18[6<5]+12[7<6]+9[8<7]-23\). Fix the actual exterior. Use \(h_i\) for true latest gaps and the three genuine size-four antichain gates from the historical kernel above. In addition \(h_4\le h_7\le5,h_5\le5,h_6\le4,h_8\le6,h_3\le2,h_8\ge h_4,h_5\). For 3 in gap 0, \(h_0=0\): if \(h_3>0\), the width gates give \(h_6=0\) or \(h_4=0\). Set \(m=\min(h_4,h_5,h_6)\). A far word \(F\) records the actual ordered names among 4--8 inserted after gap \(m\), together with their gaps. Its complementary near word \(u\) has \(n=5-|F|\) names and must obey \(4<7,4<8,5<8\) in \(uF\). Let \(N_F\) be the number of such near words, and \(P_F\) their sum of \(12[5<4]+18[6<5]+12[7<6]+9[8<7]-18\). These may be calculated by adding a legal minimal leftover near name at a time, retaining its new signed comparisons to previously added names, and observing the named true rank of 4.

For all \(012\) in gap zero, the pre-latest positions of 3 are 2,2,1 in the actual relative words 012,021,102. Their \(21\) bonus after choosing the centered constant \(-18\) is \(5N_F\); post has one each and net zero. A true post bonus \(3[4<3]\) occurs when the first \(v\) near names before 3 are all in gap zero and at least reach the true rank \(r_4\). For the latest \(012\) at gap \(s>0\), all 3 placements are pre. If both \(h_1,h_2\ge s\), there are \(s+2\) instances each of 012 and 021 (middle may share \(s\)), and one of 102; the unaggregated suffix balance is \((2s+5)P+(5s+5)N\). Only \(h_2\ge s\) gives \(3+h_1\le s+2\) copies of \(P-5N\), only \(h_1\ge s\) gives \(P+10N\) copies. The suffix bound \(P\ge-6N\) makes all three contributions at least \((s+2)\min(0,P-5N)\). Use \(\min(0,\sum b_i)\ge\sum\min(0,b_i)\) only after this whole-true-suffix bound. The aggregate valid lower coefficient per actual far word and gap assignment is
\[
 C_F=5(P_F+N_F)\binom{m+n}n+3P_F\binom{m+n+1}n+
 9\sum_{u:\,4\in u}\binom{m+n-r_4(u)+1}{n-r_4(u)}
 +\left(3\binom{m+n}{n+1}+\binom{m+n}{n+2}\right)\min(0,P_F-5N_F).
\]
Indeed the last prefactor is \(\sum_{s=1}^m(s+2)\binom{m-s+n}n\). For example \(N_{78}=6,P_{78}=-18\), giving \(C_{78}=-168\) at \(m=0\). The empty far word's coefficients by \(m=0,\ldots,4\) are \(1787,5901,14485,28935,48870\).

### The late suffix lemma

After the true late gap \(s\ge1\) re-number its prefix to zero. The remaining 6,7,8 deadlines are at most 3,4,5. On splitting the suffix at its first actual gap the only negative far-word contributions to \(P+6N\) are \(678,5678,45678\) at \(-12\), and \(5687,5867,45687,45867\) at \(-3\). These integers follow from the same five-name rank product.
- For 678 use its true 78 after deleting 6, which has \(+18\). For 7 at true gap \(j\), after that charge the total remaining debt is at most \([12\min(3,j)-18]_+(6-j)\le54\); the actual 7 word contributes \(+78\).
- For 5678 keep the genuine 578 (\(+12\)) and restore 6 before 5 as actual 6578 (\(+6\) each). If 5 at \(i\ge2\), there are \(i\) such donor positions whenever a bad source exists, against at most \(4-i\) bad positions. If \(i=1\), at a given true 7 gap \(j=1,2,3,4\) the remaining debts per fixed 58 skeleton are bounded by \(0,6,18,18\). The true 58 supplies \(+30\) and actual 758 at gap 1 before 5 supplies \(+12\).
- For 5687/5867 use the same true 587 (\(+30\)); their disjoint 6 insertions number at most four together. For 45687/45867 the same reasoning uses 4587 (\(+15\)).
- For 45678 use the actual 4578 (\(+6\)). If 5's gap \(i\ge2\), at least \(i+1\) legal donor positions before 5 each give \(+6\), against at most \(4-i\) bad positions. If \(i=1\), residual debit at most 18 goes to actual 478 (\(+18\)); preserving 4-before-5-before-7 in the true first far gap allows at most one such recovery.

The named donor families are disjoint and each is charged with these true insertion multiplicities. This proves \(P\ge-6N\) without requiring individual far signs.

### Gap-zero 3: the three shortest-deadline rooms

In all following formulas \(a=h_7-m,\ b=h_8-m,\ e=h_6-m,\ B=6-m\). Each \(C_w\) is the one shared rank formula above, with explicit type \(w\) and scalar \(m\).

**No far 6.** For the empty/7/8/78/87 base, if \(b\ge a\) the counts \(N_{78}=ab-\binom a2,\ N_{87}=\binom{a+1}2\) give first difference at least \(C_7+B C_{78}+C_{87}=(607,1136,2510,6568,17433)\) in \(a\), and later differences increase. If \(a\ge b\) the difference is \(C_7+b C_{87}>0\). The base is at least \(C_\emptyset+B\min(0,C_8)>0\). Negative 578/758 are paid only by actual 58, with at most \(a+1\) restores of real 7, per-restore caps \((0,0,25,196,537)\), and donor reserves \((291,786,1638,2922,4695)\). Negative 4578/4758 similarly use actual 478, with at most \(h_5-m+1\) restores, costs \((0,5,35,90,175)\), supplies \((94,216,368,530,678)\). Other far words nonnegative, donors disjoint.

**Far base using only 6,7,8, and the room \(h_5=m\).** Charge real 68/86 to actual 6, at most \(b+1\) restores total per such source, and single 8 separately. For actual 7 gap \(j\) put \(q=\min(e,j),p=(e-j+1)_+\). There are \(q,p\) of 67,76. When \(j\le b\), \(b-j+1\) true 78 each cost at most
\[
 -C_{78}-qC_{678}+(p+[p>0])(-C_{768})_+,
\]
and the \(j\) true 87 each supply at least \(C_{87}+(q+[e>0])C_{687}+pC_{876}\), with \(C_{687}=C_{867}, C_{768}=C_{786}\). When \(j>b\) its entire block is nonnegative. Use \(B\) in place of \(b\) in the first debit only, defining \(J_j\) as receipts minus expense including \(C_7+qC_{67}+pC_{76}\). Use the same actual \(e\) throughout. Sum triangular prefixes (each side of \(j=e\) is quadratic):
\[
 C_\emptyset+B\min(0,C_8)+e(C_6+(B+1)C_{68})+
 \min_{0\le t\le5-m}\sum_{j=1}^t J_j .
\]
For \(e=0,\ldots,4-m\), the five rows are \(1787,1226,1035,2567,3075\); \(5901,4008,4209,6789\); \(10021,6856,8829\); \(13815,10631\); \(19350\). If \(h_5=m\), for the residual far-4 words fix 7's gap \(j\); 4's legal positions form \(1,\ldots,r\le j\). For each actual 4 at \(i\), at least \(j-i+1\) 8-before-7 slots are real; total 487 donors at least \(r(j+1)/2\). All 6 insertions there are nonnegative. The only potentially negative far-4 block is opposite with total cost at most
\[
 r(B-j+1)\bigl(|C_{4678}|\min(e+1,j+1)-C_{478}\bigr)_+.
\]
Use \(C_{487}=(346,822,1500,2380,3462),C_{478}=(94,216,368,530,678), C_{4678}=(-61,-137,-257,-432,-673)\). Substituting \(e\le4-m\), the five quadratic bounds for \((j+1)C_{487}\) minus twice the per-\(r\) expense have minima at least \(148,906,1832,2756,6924\). These are independent of the true 87 donors above.

**Room \(h_4=m\), with far 5.** If there is no far 5, the preceding base covers it. Otherwise the first far 5 slot \(i=1\) is real; combine its full account with the entire 6/7/8 base before spending either. With \(q=\min(e,j),p=(e-j+1)_+,z=[e>0]\), the no-7 amount is
\[
 A=C_\emptyset+eC_6+b(C_8+C_{58}+zC_{658}+e(C_{68}+C_{568}))+\min(e,b)(C_{68}+C_{568}).
\]
At actual far 7 gap \(j\) the joint signed coefficient is
\[
 D_j=\alpha+\beta\min(b,j)+\gamma\min(b,j,e)+\delta(b-j+1)_+
 +\eta(\min(b,e)-j+1)_++[j=1](\zeta b+\xi\min(b,e)),
\]
where
\[
\begin{aligned}
 \alpha&=C_7+qC_{67}+pC_{76},&\gamma&=C_{687}+C_{5687},\\
 \beta&=C_{87}+C_{587}+q\gamma+p(C_{876}+C_{5876})+zC_{6587},&
 \eta&=C_{768}+C_{5768},\\
 \delta&=C_{78}+C_{578}+q(C_{678}+C_{5678})+p\eta+zC_{6578},\\
 \zeta&=C_{758}+z(C_{6758}+C_{7658})+eC_{7568},&\xi&=C_{7568}.
\end{aligned}
\]
The true counts for 8 before and after 7 are \(\min(b,j),(b-j+1)_+\); both directions occur at \(b=j\) and share no rooted word. The terms with \(j=1\) are exactly for also allowing 7 before the actual first far 5. The group total is at least \(A+\sum_{j\le5-m}\min(0,D_j)\), concave as a discrete function separately for \(b\le e\) and \(b\ge e\). For \(j>1\), the negative part is zero before \(b=j\) since \(\alpha,\beta,\beta+\gamma\ge0\). At \(b=j\) the first possible negative step is bounded below by the later slope, which is \(\delta+\eta\) or \(\delta\), both nonpositive. Thus slopes only decrease at the seam. For \(j=1\) the kernel is simply affine on each of the two segments. The sign constants for \(j>1\), by \(m=0,\ldots,4\), are lower bounds on \((\alpha,\beta,\beta+\gamma)\) of \((677,624,492),(2075,1828,1454),(5312,4338,3516),(12024,8996,7426),(24867,16599,13871)\), and upper bounds on \((\delta,\delta+\eta)\) of \((-131,-146),(-708,-800),(-2203,-2476),(-5356,-5975),(-11205,-12406)\). These follow by substituting the shared \(C\) and taking endpoints in the affine \(j\le e\), \(j>e\) terms. Evaluate \(b=1,\max(1,e),B\) only. Floors by \(e\) are \(2258,2724,1943,450,1270\); \(6741,7769,2154,765\); \(15007,10997,4038\); \(22581,14144\); \(28740\).

For each additional real far-5 slot \(i\ge2\), put \(q_i=\min(e,i),a_i=(e-i+1)_+,f(i,j)=(\min(e,j)-i+1)_+\). Its separate no-7 balance is \((b-i+1)(C_{58}+q_i C_{658}+a_i C_{568})+(\min(b,e)-i+1)_+C_{568}\). The \(j\)-group balance is the sum of each applicable expression:
\[
\begin{array}{ll}
j\le i : &(b-i+1)(C_{758}+q_jC_{6758}+f(j,i)C_{7658}+a_i C_{7568})
 +(\min(b,e)-i+1)_+ C_{7568},\\
j\ge i : &(b-j+1)_+(C_{578}+q_iC_{6578}+f(i,j)C_{5678}+a_jC_{5768})
 +(\min(b,e)-j+1)_+ C_{5768},\\
j\ge i : &(\min(b,j)-i+1)(C_{587}+q_iC_{6587}+f(i,j)C_{5687}+a_jC_{5876})
 +(\min(b,j,e)-i+1)_+ C_{5687}.
\end{array}
\]
At \(j=i\) keep both actual 5/7 orientations. Combine these signed terms before taking the negative part. For \(j\le i\) the signed coefficient is affine on each segment before taking its negative part. For \(j>i\) both reverse slopes are nonnegative. If \(e<i\), no term containing an extra slot up to \(e\) applies. For \(m=0,1\) its forward coefficient is nonnegative, so there is no debt; for \(m=2\) that coefficient is nonpositive and the same zero-before-seam/negative-after-seam concavity argument applies. If \(e\ge i\) both relevant forward slopes are nonpositive. In particular, when \(m=2,i=2,j=3,e=1\), the slope is \(-51\), not assumed positive. To check for \(m=0,1,2\) the respective minimum reverse pairs are \((260,175),(652,458),(1185,826)\); max forward pairs are \((-91,-143),(-344,-472),(-769,-1017)\). No \(j>i\) seam occurs for \(m\ge3\). Thus the same discrete-concavity argument uses only \(b=i,\max(i,e),B\). Floors on the additional slot are 291 for \(m=0,e\le3\); 681 for \(m=0,e=4,i\ge3\); −875 for the sole exceptional \(m=0,e=4,i=2\); and 786,1588,2726 for \(m=1,2,3\); none at \(m=4\). The −875 is paid just once by the same \(m=0,e=4\) first-slot supply 1270, leaving at least 395.

### Actual late gap of 3

If \(h_3>0\), the width gates force \(h_6=0\) or shorter roof zero, so all true 012 lie in gap0. Their three relative words give net-zero 21 payment about the centered constant. For each fixed true late slot of 3 conservatively drop \(43\) unless 4 is early.
- When \(h_6=0\) all far words (from 4,5,7,8) have nonnegative \(3\sum_u(S(uF)+3[4\notin F])\); 78 is tight at zero.
- When \(h_8=0\), only 6,7 can be far. The empty, single6, single7, 67,76 values are \(315,81,162,0,72\).
- When \(h_7=0\), only the far 5,6,8 cases with \(5<6\) can be negative, at −9 each, with actual 3 in any retained position. Delete 6 to the true 3/5/8 skeleton of value \(+63\). It allows at most \(h_6+2\le6\) real 6 restores after 5, including separate tied positions. All other late-3 words are nonnegative.

This proof uses explicit single-template rank coefficients, the corrected multiplicity of true sources and the indicated scalar concavity checks. It now replaces the 9,602-signature fallback for the literal r1 reference. Together with the disjoint audited proofs of the other nine references, native #499 is 10/10 paper; this is not a whole-width-four count.
