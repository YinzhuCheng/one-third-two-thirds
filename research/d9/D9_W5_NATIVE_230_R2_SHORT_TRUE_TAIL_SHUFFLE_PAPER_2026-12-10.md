# Width five #230 r2: the real short-tail room with 3 early

Use the native #230 r2 core p=(0,0,1,1,2,5,13,47,77), literal 012345687, mode0, score \(S=3(N_{43}+N_{54}+N_{65}+N_{78})-4N\). Fix the same actual exterior order, whose first point is above 4, and write \(h_i\) for the true exterior cutoff. We require \(h_5,h_6\le1\). Here all true words with 3 before the first exterior point are paid jointly, regardless of the position of 2. This replaces rather than reuses the all-early supplier in [the earlier late-2 subproof](./D9_W5_NATIVE_230_R2_INSIDE_K_SIGNED_GAP_GUARD_2026-12-10.md). Neither 3 late nor the inside-K branch is newly proved here.

Let \(A=h_7\le6,\ B=h_8\le5,\ m=\min(A,B)\), and \(F=\sum_{s=1}^{m}(B-s+1)\). The old labels 0,1,4 are truly early. For 2 early partition by 5 and 6 early (E) or late (L); the EE part with 7 early is the one reserve \(595+477B\) already computed by the independent early chain placement. When 2 is late, both 5 and 6 must be late, and all three lie in exterior gap 1; deleting 2 from the true terminal orders is reversible by reinserting it before whichever of 5 and 6 occurs first in that gap. The actual early order of 0,1,3,4 is scored independently for this late-2 term. It is included only in LL here.

## Both 5,6 early, but 7 late

The real seven-label early words insert 1<4 into the five stems \(02356,02365,02536,03256,03265\). For a stem let \(s_j\) be the rank of j therein. For weakly ordered gaps \(i\le g\) of insertion of 1,4, respectively, \(0\le i,g\le5\), put \(c=[g<s_3]+[g\ge s_5]+[s_6<s_5]\) and \(r_6=s_6+[i<s_6]+[g<s_6]\). Summing \(3c-4\) over the 21 choices per stem gives \((-33,15,-9,-42,6)\); multiplying first by the real early8 slot count \(8-r_6\) gives \((-40,40,-16,-49,22)\). Thus the total base score is −63 or −43 with 8 early (when 78 is false). Both tails late have \(AB+m\) orders per early base and \(F\) positive comparisons 78, including only the actual 78 ordering for equal gap. This gives
\[
 S_{\rm EE}=-43A-63(AB+m)+315F.
\]
For \(A\le B\) it equals \(A[252(B+1)-(315/2)(A+1)-43]\ge0\); for \(A\ge B\), replacing \(A\) by its cap 6 gives the lower polynomial \((315/2)B^2-(567/2)B-258\). Hence the respective uniform lower bounds for \(B=0,1,2,\ge3\) are −258, −384, −195, 0.

## Exactly one of 5,6 late

**EL:** 6 must be in gap 1; 8 must be late. For each fixed 8 gap \(x\in[1,B]\), the early words for the base insert 1<4 into the three stems \(0235,0253,0325\). There are 45 such orders, with sum of \(c=[4<3]+[5<4]\) equal to 38. The three stem contributions to the hit total are 11,19,8. If 7 is early, its number of slots in an actual early base word is \(7-\max\operatorname{rank}\{0,1,2,3,5\}\). Summing that times \(3c-1\) over these actual words gives 99 (28,52,19 by stem). If 7 is late, each literal placement with 7 before 8 has score 69 over the base (otherwise −66). For \(x\le A\) the placement count is \(x+1\) before 8 (including two actual positions before 8 at x=1), and \(A-x+1\) after it, so the combined score including the early7 contribution is \(102+135x-66A\). For \(x>A\) it is positive. Only \(x=1,2\) can be negative and their respective debts are at most 159,24. Thus EL is zero for B=0, at least −159 for B=1 and at least −183 otherwise.

**LE:** 5 is in gap 1 and 7 must be late. The 30 early orders insert 1<4 into \(0236,0326\). The base score is \(3[4<3]-1\) per early word and sums to −3. Allowing the true early8 slots after 6 first, the resulting score is −15 per specified late7 gap. For both tails late, the count is \(A(B+1)+m\) when \(B\ge1\): extra slots for 8 before/after 5 in the first gap and the additional tail tie order are distinct. Exactly \(F\) pay 78. Hence
\[
 S_{\rm LE}=-15A\ (B=0),\qquad S_{\rm LE}=90F-3A(B+6)-3m\ (B\ge1).
\]
The bounds are −90 at B=0, −39 at B=1, and 0 at B≥2. For B≥2 use \(F\ge2B-1\) when \(A\ge2\), since \(A,m\le6\); the \(A=1\) formula is \(87B-21\).

## Both 5,6 late, including actual 2 late once

This part is feasible only with \(A,B\ge1\). Write \(a=A-1,\ b=B-1,\ C=ab+\min(a,b),\ G=\sum_{s=1}^{\min(a,b)}(b-s+1)\). Let $N_{\rm tail}$ count the actual orders of 5,6,7,8 in their fixed exterior slots (summed over the allowed slots in this room), and let $L$ be the total paid count of 65 plus 78 in those orders.

For 2 early, the whole score is \(20(3L-4N_{\rm tail})+27N_{\rm tail}\), where \(L\) is the total late paid count \(65+78\). For 2 late there are six true early orders, three paying 43, and the score is \(6(3L-4N_{\rm tail})+9N_{\rm tail}\). Thus the compact forms \(60L-53N_{\rm tail}\) and \(18L-15N_{\rm tail}\) both use the *sum* \(L\), not only 78. For the four classes (both 7 and 8 in gap1; only 7 in gap1; only 8 in gap1; neither in gap1), the (mass, L) contributions are \((6,6),(3,4),(3,2),(2C,C+2G)\) (with the second and third per choice of the other gap): in the first six shuffles of \(5<7,6<8\), four have \(L=1\), one has \(L=0\), and one \(L=2\); if only7 is in gap1, 78 contributes 3 and 65 contributes 1; if only8 is in gap1, 78 is 0 and 65 contributes 2; if both roofs are beyond, independent early 5/6 order gives half the mass to 65 plus twice the actual 78 pair count. Thus \(N_{\rm tail}=6+3(a+b)+2C\) and \(L=6+2a+4b+C+2G\). These explicit counts justify the compact formula without separating the tails by an assumed symmetry.

For \(a\ge b\) the early2 score is bounded below by \(60b^2-135b-153\), and the score with true late2 included by \(78b^2-162b-180\), substituting \(a\le5\) into the exact expressions. Their integer minima for b≥0 are −228 and −264, and at b=0 the lower bounds are −153,−180. For \(a\le b\) the exact expressions are
\[
 42+81b+a(74b-60a-25),\qquad
 60+108b+a(98b-78a-28),
\]
positive (b=0,1 directly, and coefficients nonnegative for b≥2). Therefore LL including late2 if present is zero for B=0, at least −180 at B=1 and at least −264 otherwise.

## One payment, and a genuine tight fixture

Adding the disjoint joint room to its actual supplier only once gives lower bounds 247,310,868,1540 for \(B=0,1,2,\ge3\). Each bound uses \(595+477B\) and the previous common estimates, not independently chosen scores on two different exterior words.

The real fixed exterior word of masks \((27,367,1919,895,895,895)\) in the prior #230 r2 note has \(h=(0,0,1,0,0,1,1,6,1)\), true width five and maximum incomparability degree nine. Independent named-word verification gives (mass,score): supplier (710,1072); EE (1911,−384); EL (420,−159); LE (642,−39); LL with early2 (420,−153); actual late2 (126,−27). The union has exactly 4,229 orders and score 310. Both 3-late parts (including the previously discharged ones) are disjoint and outside this payment.
