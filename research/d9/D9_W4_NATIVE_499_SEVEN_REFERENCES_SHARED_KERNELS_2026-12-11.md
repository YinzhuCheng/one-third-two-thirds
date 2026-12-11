# Width four #499: seven original references, two common finite kernels

**Scope.** This is a verified structured finite replacement for seven remaining references on the true #499 entrance, not a paper proof and not an ambient-width percentage. With the originally published [r2 mixed proof](D9_W4_NATIVE_499_R2_DOUBLE_RELEASE_SHARED_RETURN.md) and [r3/r8 paper proof](D9_W4_NATIVE_499_R3_R8_DOUBLE_RELEASE_PAPER.md), all ten original references have replacements: two paper, eight structured. The [later independently audited r2 paper replacement](./D9_W4_NATIVE_499_R2_PAPER_SIGN_REMOVAL_2026-12-11.md) changes the current row accounting to three paper and seven structured; the two shared kernels described here remain unchanged.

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
