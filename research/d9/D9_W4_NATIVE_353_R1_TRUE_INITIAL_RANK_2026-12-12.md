# Native width-four #353 r1: a shared true initial-rank proof with the added 4<8 relation

**Independently accepted paper replacement for r1 only.** Original Fathi v22 file continuation_085/verification/degree_nine/singleton_two_leaf/independent/packet.json, pinned SHA-256 31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1, exact zero-based packet[0].records[353]. The core masks are (0,0,1,1,3,7,23,39,55). Literal r1 is 012345678, mode 0, [[3,1],[5,1],[7,1]]. It pays the unchanged original score
\[
 S=3([3<2]+[4<3]+[5<4])-3,\qquad
 S/3=[5<4]+[4<3<2]-[2<3<4].
\]
The other literals are 012345687/mode0/[[5,3],[14,2],[15,5]] and 012345867/mode0/[[5,1],[12,2],[14,1]]; neither is graded here. Historical r5/r6 aliases are not reference indices in this literal original row.

## True restrictions and short coefficients

Use the original fixed exterior word and genuine rank cutoffs \(h_i\), describing gap 0 as near and other gaps as far. The only core four-antichain is \(\{3,6,7,8\}\), so its minimum deadline is zero. The actual relations give \(h_4\le h_6,h_8\), \(h_5\le h_7,h_8\), \(h_1\le h_4,h_5\), \(h_2\le h_5,h_6\). The D9 bounds give \(h_6,h_7\le5,h_8\le6\), hence \(h_4\le5\) (not the old #352 cap of four). Actual \(4<8\) precludes the old far-46 donor when 8 is near; near-completion masses have also changed. The reusable part of [#352](./D9_W4_NATIVE_352_R3_TRUE_ROOF_PROOF_2026-12-12.md#independent-acceptance-all-three-literal-references) is the real initial-rank exchange, not its roof coefficients.

With 6 near, 4,1,2 are near. If 3 is far, the score is nonnegative. Otherwise the far names are among 5,7,8. Only actual 578,587 are negative, with near-word sum \(-6\) each; true near-5 78,87 give \(+18\) each. The count comes from keeping the indicated far word, then choosing the next real minimal label in the near word with the exact masks and S. For the two true roof cutoffs \(a\le b\), \(a\le5,b\le6\), there are \(a(b+1)\) total two-roof placements including both true orders at a tie. After a far 5 at true gap \(i\), there are at most \((a-i+1)(b-i+2)\) such placements. Summing over \(i\le a\) gives at most \(a(a+1)(b+1)/2\le 3a(b+1)\). The two-roof room pays these negatives without borrowing the near-6 single-roof words, whose exact positive coefficients are 60 for 7 and 90 for 8; the true empty far word has coefficient 318 and remains unspent.

If one roof deadline is zero, 5,1,2 are near. When 4 is far, \([5<4]=1\); when 4 is near and 3 far, \([4<3]=1\). Otherwise both 3 and 4 are near and the possible far words with 6 have the nonnegative coefficients below. When \(h_3>0\) and both roofs have positive deadlines, the genuine width gate forces 6 to be near. It remains to treat actual far 6 under \(h_3=0\), with both roofs allowed far. If 2 is far the term \([3<2]=1\) pays the bound without another donor.

## Real initial ranks conditioned on the same 6 and two roofs

Fix the actual rank of 6 in gap \(j\), and fix the two true far-roof ranks of 7,8 in this same skeleton. Keep 2 near. Let \(A,B\) be the lengths of the actual far insertion initial segments for 4 and 5, and let C be the underlying cutoff for 1. If both 4 and 5 are near, their local coefficient is 15. If only 4 or only 5 is far, the respective coefficients at each true rank are \(12,-6\). If both are far, the signed coefficients are \(\pm12\) with 1 near, and \(\pm3\) with 1 far. In the second case, 1 has exactly \(\min(C,i)\) ranks before the earlier placed root at actual rank \(i\). These short near-word constants can be derived with the same minimal-label recursion; fixing both roofs far makes \(4<8\) automatic when 4 is near, and caps the actual far insertion rank of 4 when it is far. Exchanging 4 and 5 at legal common ranks preserves the position of 1 and both orders within a real gap. Thus the exact cofactor is
\[
 15-6B+12A+(A-B)\sum_{i\le\min(A,B)}(12+3\min(C,i)).
\]
When \(h_5=0\) and both roofs can be far, this formula has \(B=0\) and gives \(15+12A\); no additional assumption of a genuinely available far 5 is used.

Let \(d=\min(h_4,j)\) and \(u\) be the first actual roof rank on the skeleton with real 6. We always have \(B\le u\). If \(u\le d\) all first \(u\) ranks are legal for 4. If \(u>d\), its support stops exactly at \(d\): either both roofs are beyond the real cutoff of 4, or both are beyond actual 6. This uses the same-gap positions on the correct side of real 6. For \(B\le A\) use the lower bound \(12B\) on the sum and minimize the concave polynomial in \(B\) at an endpoint; for \(B>A\) use the upper bound \(12A+\tfrac32A(A+1)\) and \(B\le u\). The uniform lower coefficient is
\[
 g_d(u)=
 \begin{cases}
 15+6u&u\le d,\\
 15+6d-(6+12d+\tfrac32d(d+1))(u-d)&u>d.
 \end{cases}
\]

## Same-rank repayment with genuine far 4/6/8

Write \(D=h_7+[j\le h_7]\le6,\ E=h_8+[j\le h_8]\le7\). A first actual roof rank \(u\le\min(D,E)\) has \(D+E-2u+2\) true realizations (two distinct orders at a tie). For this same actual 6, near-4 words with far set 6 alone, 6/7 or 6/8 supply respectively 96, 24 per 7 rank, 45 per 8 rank. Indeed in these one-roof rooms 5 is near, so 2 is near; the sole additional possible far 4 occurs with far 8 and is left untouched here. Thus the lower bound with both roofs and these three disjoint suppliers is
\[
 96+24D+45E+\sum_{u\le\min(D,E)}(D+E-2u+2)g_d(u).
\]
For a fixed smaller roof length \(m\) this expression is affine in the larger length. Evaluating \((D,E)=(m,m),(m,7),(6,m)\) gives the following minimum by \(m=1,\ldots,6\):
\[
\begin{array}{c|rrrrrr}
d=0&183&276&363&432&471&468\\
d=1&207&318&387&336&111&-222\\
d=2&207&372&513&552&291&-177\\
d=3&207&372&603&780&774&357
\end{array}
\]
For \(d=4,5\) the true \(g_d(u)\) is no lower than \(g_3(u)\) in the used range. The three negative endpoint pairs are \((d,D,E)=(1,6,6),(1,6,7),(2,6,7)\), with debts \(78,222,177\); each forces \(h_7=5,h_8\ge5,h_4\ge1\).

In a potentially negative room use the same actual 6 and a true far 4 at gap 1 before 6. Put only roof 8 far, and for each of its allowed gaps use a true 8 position after 4. There are at least \(h_8\) such named words. The exact scores of the resulting 468 or 486 near-word aggregates are \(12\) irrespective of the true position relative to 6. The extra supply is at least 60 per affected real 6 position; it does not reuse the earlier suppliers, all of which had 4 near. Since there are at most five actual far-6 ranks on the exterior skeleton, the net debt is at most \(5(222-60)=810\). The previously unspent true single-roof words with 6 near now give \(60h_7+90h_8\ge750\), and the empty word gives 318. Thus any remaining room is covered with surplus \(750+318-810=258\).

Independent reconstruction confirmed all literal gates, the short signed coefficients, the two orders at tied roof ranks (including true \(d=5\)), and the disjoint 4/6/8 and single-roof reserves. In particular the added 4-to-8 relation is not treated as a mass-preserving equality with #352. This retires the finite guard for this one original reference only.
