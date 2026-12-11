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


## Candidate no-scan complement for r6/r7: favorable and equal roof order

This is a new proof candidate, not an alteration of the historical kernel or of any coverage count. Keep the actual source and fixed exterior. Treat \(h_7\ge h_8\) for r6 and \(h_8\ge h_7\) for r7, including equality. Below \(x=\min(h_4,h_5)\), \(g=\min(h_7,h_8)-x\), so \(0\le g\le5-x\). Starting just after the latest actual \(012\), let \(B,G,K\) be the gap lengths until \(x\), until the shorter roof, and from that roof to the longer roof. Each true gap receives independent mean-one exponential measure. Each actual in-gap ordering with \(m\) vertices integrates to \(E[Y^m/m!]=1\). For a fixed \(012\) skeleton, retaining 6 contributes exactly its true admissible length. The same holds for a fixed gap of 3 when it is after the latest \(012\).

Write \(X_*= [4<5]\), \(A=[5<3]\); first leave out the nonnegative \(3A\). For both 4 and 5 in the shared prefix, let \(z\) be the distance from their maximum to the shorter roof, \(t\) their spacing. Sum the two real orders of 4 and 5 with the actual 7/8 comparisons. The resulting densities are \(4z^2+2zt+13Kz\) for r6 and \(z^2+5zt+4Kz+5Kt\) for r7. For example the contributions for \(4<5,5<4\) are \((13/2)z^2+2zt+11Kz,-(5/2)z^2+2Kz\) for r6, and \((7/2)z^2+5zt+5K(z+t),-(5/2)z^2-Kz\) for r7. These follow by integrating the real pair of 7/8 intervals: both must follow 4, and 8 must also follow 5. Far 5 when \(h_4\le h_5\) has \(X_*=1\) and contributes nonnegatively. In far 4 when \(h_4>h_5\), the bounds on its signed density are at least \(-(5/2)z^2\) for r6 and \(-(5/2)z^2-Kz\) for r7. Bound the negative sums there by extending 4 all the way to the shorter roof. This gives the common respective lower polynomials
\[
\begin{aligned}
 P_6&=2B^2G^2+\tfrac53B^3G+\tfrac5{12}B^4-\tfrac56 BG^3,\\
 P_7&=\tfrac12B^2G^2+\tfrac76B^3G+\tfrac7{24}B^4-\tfrac56 BG^3
 +K(2B^2G+\tfrac32B^3-\tfrac12 BG^2).
\end{aligned}
\]
For \(h_4\le h_5\), the last negative terms may be left out instead. In r6 drop all the nonnegative terms in \(K\).

In r7 the displayed coefficient of \(K\) is nonnegative **after integration** in every block used below. Each true factor of the admissible 6 length or a late gap of 3 multiplies by a sum of true gap variables, so normalized integration produces at most two size biases. For one summand let \(n\ge1,v\le7\) be the effective shapes of \(B,G\). After dividing its expected coefficient by \(n\), a lower bound is \(4v+9-v(v+1)/2\ge9\) by concavity on \([0,7]\). Thus \(K\) can be ignored throughout, without changing the true positions of 6 or 3. Write \(F_j(n,v)\) for the corresponding polynomial expectation after dropping \(K\); substitute \(B^iG^j\mapsto(n)_i(v)_j\) with rising factorials. For r6 this is nonnegative if \(n\ge2,\,v\le6\): after dividing by \(n\), a lower bound is \(-2v(v+1)/3+20v+25\). It is positive for \(n=1,v\le5\) by \((v+1)(10-11v/6)>0\); the sole possible pre-layer debt is \(F_6(1,6)=-42\). In r7, \(F_7(n,v)>0\) for \(n\ge3,v\le5\) (divide by \(n\), lower bound \(35+v/3\)) or \(n=2,v\le4\) (lower bound \(17.5-3.5v\)). The other needed scalar values are \(F_7(2,5)=-85,F_7(2,6)=-231\), and \(F_7(1,3),\ldots,F_7(1,6)=-10,-45,-103,-189\); \(F_7(1,v)>0\) for \(0\le v\le2\). These follow directly from the single cubic in \(v\).

**One true first-gap donor.** In the subfamily 3 in the first exterior gap, \(h_0=0\) on the relevant configurations. Within a fixed relative \(012\) word, if its last letter is in gap \(s\), the number of pre-latest placements of 3 is at most \(2\) for \(s=0\), and at most \(s+1\) for \(s>0\). In the first case all three \(012\) vertices are in gap 0; there are two positions after 0 unless the word is \(102\), with just one. For \(s>0\) the word starting 0 has at most two positions for the middle leaf in gap 0, counting the two choices for 3, and at most one for each later middle-leaf gap. For \(102\) both 1 and 0 must be in gap 0 and there is just one placement. The one post-latest placement for \(s=0\) is always available. Use it once per relative word. Set \(U=G+B-X\), with \(X\) the initial gap after all three \(012\) vertices, \(u=x+g\), and \(E=h_6+1\). From the contribution \(3[5<3]\) on \(4,5\) in that initial gap alone, the donor has extra integral at least
\[
 \tfrac32X^3\bigl(U^2+\tfrac56 XU+\tfrac7{30}X^2\bigr)E_6 ,
\]
where \(E_6\) is the true length for 6 and includes \(X\). In this domain the lengths for 7 and 8 are at least the common distance from \(\max(4,5)\) to the shorter roof. Conditional on \(5<3\), the joint volume of 4,5,3 in the gap is \(X^3/2\), with normalized distribution \(2v^2-v^3\) for \(\max(4,5)/X\); thus the first two backward moments are \(5X/12,7X^2/30\). Using the true exp moments, keeping the \(X\)-size bias in \(E_6\), and dropping other positive biases gives donor reserve
\[
  V=9u(u+1)(E+3)+30u(E+4)+42(E+5).
\]
The donor's base \(X\)-weighted polynomial after integrating 3 is still charged separately.

For r6, the exceptional possible negative pre term requires \(x=0,g=5\), is at most \(42(E-1)\) per pre label (only a bias in \(G\) gives it), and the post base has \(n\ge2\) so is nonnegative. The donor covers this debt even from its first term \(270(E+3)\). No other first-gap debt occurs.

For r7 with \(x\ge1\), the post base uses \(n\ge x+2\ge3\) and \(v\le6-x\le5\), so is positive. A pre scaffold at latest gap \(s\) has \(n\ge x-s+1\), \(v\le g+1\), and total 6 factor at most \(5-s\). For \(x=1,g=4\), the only possible debts are at \(s=1\) and \(s=0\), and the total is at most \(2\cdot4\cdot103+2\cdot5\cdot85=1674\). In this case \(V\ge2082\). For \(x=1,g<4\), the only debt is at \(s=1\), at most \(360\), and \(V\ge474\). For \(x=2\), only \(s=2\) can cost anything, at most \(3\cdot3\cdot45=405\), against \(V\ge768\). For \(x=3\), the bound is \(4\cdot2\cdot10=80\) against \(V\ge1134\); for \(x\ge4\) there is no debt.

When \(x=0\), \(s=0\). If there is no far 4 there is no negative term after the common-region calculation. Otherwise \(g\ge1\). Let \(e\le E-1\) be the number of actual 6 slots in \(G\). Per pre placement the base is at least \(F_7(2,g)+eF_7(1,g+1)+(E-1-e)F_7(1,g)\); the post base is at least \(2F_7(3,g)+eF_7(2,g+1)+(E-1-e)F_7(2,g)\). For \(g=5\), both pre terms and the post are together at least \(50-609(E-1)\), and \(V=462E+1620\), which strictly covers it for \(E\le5\). For \(g=4\) the possible debt is at most \(291(E-1)\) and \(V=342E+1230\). For \(1\le g\le3\) the possible debt is at most \(90(E-1)\) and \(V\ge90E+384\). All bounds keep the single true post donor and do not charge it across different relative words.

**Actual 3 in a later exterior gap.** Because \(\{3,6,7,8\}\) is a genuine antichain, if \(h_3,h_6>0\) then the shorter roof is zero. In that case \(x=0\); drop far 5 and use the nonnegative shared density. Otherwise \(h_6=0\), so all \(012\) are in the first gap, the 6 factor biases \(B\) by one, and the additional true later gap of 3 can bias \(G\) at most once. For r6 \(n\ge2,v\le6\) suffice. For r7 with \(x\ge1\), \(n\ge3,v\le5\) suffice. If r7 has \(x=0\), then on the retained region 5 is in the first gap and \(A=1\). The shared sum, now counting \(3A\), is \(7z^2+8zt+10Kz+8Kt\), and even far 4 contributes \(z^2/2+2Kz\ge0\). This does not reuse the first-gap donor.

Thus the favorable and equal halves have a uniform candidate sign proof using one true prefix donor, the same three interval moments, and explicit low-degree bounds rather than an original cutoff table. Scope and arithmetic await independent review.
