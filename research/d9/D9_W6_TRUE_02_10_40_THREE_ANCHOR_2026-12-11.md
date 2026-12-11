# Width six: three real anchors 02/10/40 under all three retained prefixes

**Scope.** Use the actual six named windows \(C=02,X=10,Y=40,A,B,D\), where the last three are true mixed windows of depth at most four and obey D9 capacity. Fix any one actual named path of end weights 5 and interior weights 6. The written cuts retain respectively the first one, two, or three of LLLLUUUU, LLLULUUU, LLLUULUU; also allow the physical dual. Here \(Z\) and \(M_{ij}\) are unnormalized exact extension mass and signed pair moment, with sign zero averaged on a same-gap tie and full factorial mass retained. No matching or scan of original window profiles is required.

The common mixed support by chart is \(345,345,34\). Extra physical shells are \(F=1,D=2,R=6,T=7\) when the real left/right depths allow them; the third chart also has an additional shell at 5 for a right depth at least two. The anchor supports \((C,X,Y)\) are \((456,34,01234),(56,3,0123),(6,3,0123)\). A label has its own shell support and is never duplicated. Left-bearing and right-bearing mixed labels each number at most two; the full-depth 13,22,31 are each unique. In a frozen group, B0 means one unshifted label in the entire common band, not actual gap 0.

## Fixed-path price

Set \(d_i=(M_{iC}+M_{iX}+M_{iY})/3\), \(E_{ij}=M_{ij}-d_i+d_j\). For the fixed path \(i_1,\dots,i_6\), its potential contribution equals
\[
5(d_{i_1}-d_{i_6})+d_{i_2}-d_{i_5}.
\]
The coefficient four vertices are distinct. We prove that \(C\) is a minimum and \(Y\) a maximum, \(d_Y-d_C\le101Z/100\), and all other vertices lie in \([-7Z/20,19Z/100]\). Rearranging these four coefficients then bounds the potential part by \(559Z/100\). All residual sides have absolute value at most \(2Z/15\). Their combined actual path weight is 28, hence
\[
H\le2797Z/300,\qquad 28Z-3H\ge3Z/100.
\]

## Exact cofactor and true insertion

Freeze the named anchors and actually shifted mixed names; write \(n_g\) for their occupancy, \(v=\prod_g n_g!\), \(B=\sum_{g\in I}(n_g+1)\) for the common actual band \(I\). With \(m\) mixed names left in \(I\), mass is \(v B^{\overline m}\). For a specified focal label with actual slot \(g\), use
\[
W_g=v(n_g+1)(B+[g\in I])^{\overline m}.
\]
Here \(m\) counts other remaining band labels only. A fixed-to-base signed comparison weights slot \(g\) by \((n_g+1)/B\); two exchangeable base labels give signed mean zero. Equal-shell multiplicity is never omitted. Where the appendix divides out an existing frozen collision factorial (such as RR), it divides **all** mass, signed moments and endpoint moments by the same factor.

Writing \(\tau(a,g,b)=\operatorname{sgn}(g-a)+\operatorname{sgn}(b-g)+\operatorname{sgn}(a-b)\), the three focal coordinates \(N=(3E_{Ci},3E_{Xi},3E_{Yi})\) are the weighted sums of
\[
(\tau(C,g,X)+\tau(C,g,Y),-\tau(C,g,X)+\tau(X,g,Y),-\tau(C,g,Y)-\tau(X,g,Y)).
\]
The three coordinates sum to zero. The endpoint coordinate \(J=3d_i\) is the same weighted sum of \(\sum_{a\in\{C,X,Y\}}\operatorname{sgn}(a-g)\). Swapping \(X,Y\) on their actual common support reduces the whole cofactor vector to \((2u,-u,-u)\). These formulas are exact under the retained prefix, not three independent maxima.

## Mixed-to-mixed: shared slot swap and two signed ledgers

Freeze the third mixed label in B0, F, D, R, T, or the third-only 5. On \(g<h\) the comparison coefficient in \(3E\) is \(3-\beta(C)-\beta(X)-\beta(Y)\), with \(\beta\) zero outside, 1 on a boundary, 2 strictly between. The common-support square cancels by exchanging the same two names. The ancestor at actual gap \(u\) contributes its real insertable weight when summing \(Y\): if everything other than \(Y\) is fixed, use
\[
(Z,3E)=v\left(\sum_u(n_u+1),\sum_u(n_u+1)\{3-\beta(C)-\beta(X)-\beta(u)\}\right).
\]
For any remaining common-base labels apply the rising-factorial insertion before taking signed sums.

For the ordinary frozen groups in order B0,F,D,R,T the minimum available **2** times common-base mass is \((22356,3392,3392,3612,3012)\). The two ledgers are \(2Z-5(3E)\) and \(2Z+5(3E)\), on the same numerator, not two physical repayments. Nested same-wing supports keep only private tails, and identical supports cancel. For 11 against 22 the two private sides have opposite signed totals; their excesses may be bounded by the larger of the two one-sided charges with base mass counted once. The nested/11 bounds leave margins \((18147,2402,2402,2462,2172)\).

For the other types orient the exclusive left tails before the exclusive right tails. Positive-pressure base/private debits come only from the small D-to-base, base-to-(5,6), and base-to-T terms. F-to-D and R-to-T pure-side clashes cannot both occur. In the latter case common 5/6 cancels the base-to-(5,6) debit. These conditions give aggregate positive caps \((7837,3069,2910,3368,1663)\). For the negative ledger high straddles F6,F7,D6,D7 have respective upper debits
\[
(3648,3624,3048,3174), (1560,1580,570,640), (850,840,1280,1380),
(1672,968,1312,828), (708,1420,568,1220).
\]
Here X lies strictly between and C at least at a boundary. Frozen F excludes an active F, and frozen T excludes an active T. The actual two supports allow at most two costly straddles unless the names are 31/13, when all four can occur. In the latter case the real base-to-6 positive numerator gives separate negative-ledger credits at least 1764/3550 for frozen D/R; the same positive atom is not part of the high-straddle debits or the base reserve. Include at most 40 for extra near-right terms. The resulting aggregate negative caps are \((13534,1250,2700,3024,1316)\). Thus all ordinary groups leave \((8822,323,482,244,1349)\) or more.

If the third label is frozen at actual gap 5, C6, X3 and 5 are distinct on chart three. Each active support has weighted count at most 8, and simultaneous insertion is at most \(8^2+8=72\), including actual tie correction. Inserting the real Y multiplies by at most 7. Thus \(Z_5\le504\) and the debit at most \(13Z_5\le6552\). Use the same edge's B0 reserve once; it leaves at least 2270.

## Anchor-to-mixed and mixed endpoint potentials

The focal slot rule above gives integer grouped polynomials in frozen shell occupancy. Apart from the third-only shell, the normal groups consist of either both remaining names in base, one fixed shell, or two fixed shells. Use the actual capacity: a right-only focal leaves at most one other right-bearing label; 13 excludes T; a left-only focal leaves at most one other left-bearing label; 31 excludes F; focal22 with two shifted names leaves one from each wing. Identical shells keep their real factorial. Right or left direction alternatives are affine, and one shift on each side is affine-bilinear in the two true direction indicators (F/D and R/T).

The appendix gives the exact coefficients. For the two-sided comparison use \(2Z\pm5N\), and endpoints \(21Z+20J\) and \(57Z-100J\). The following bounds are for TRUE mass, jointly restoring shell factorials, lower bounds on the all-base reserves and upper bounds on **one** ordinary shifted state's debt. Each suffix column pair orders one and two shifted labels.

| Focal | base compare / lower / upper | compare debts | lower debts | upper debts |
|---|---:|---:|---:|---:|
| 11 | 8980 / 165338 / 984146 | 296,824 | 0,0 | 0,0 |
| 12 | 18816 / 106904 / 1568888 | 0,0 | 0,0 | 0,0 |
| 13 | 15320 / 48170 / 2106530 | 0,0 | 3742,3192 | 0,0 |
| 21 | 22108 / 279914 / 686018 | 0,0 | 0,0 | 0,0 |
| 22 | 23420 / 221480 / 1270760 | 0,0 | 0,0 | 0,0 |
| 31 | 21760 / 402090 / 349890 | 0,0 | 0,0 | 2601,15798 |

Ordinary shift inventories have at most four one-shift options and four double-shift options. For a shelled focal, third-only actual 5 states have mass at most \(2\cdot189+5\cdot126=1008\): with other name in base the actual weight is bounded by \(7(8\cdot3+3)\), and when already frozen by \(2\cdot9\cdot7\). These are separate symbolic insertion bounds, not table extrapolation. Since \(|N|\le2Z\), at most 8064 from its comparison base suffices. For focal11 tighter actual two-slot mass bounds 84 and 36 give a debt at most 2784, leaving \(8980-4\cdot296-4\cdot824-2784=1716\). At a lower endpoint use pointwise cost at most \(39Z\); 13 admits only one other right-bearing label so actual 5 mass is at most \(189+2\cdot126=441\), giving total debit \(4\cdot3742+4\cdot3192+39\cdot441=44935<48170\). Other lower-endpoint debts cost at most \(39\cdot1008\). At an upper endpoint use cost at most \(243Z\); even focus31 pays \(4\cdot2601+4\cdot15798+243\cdot1008=318540<349890\). All three bounds use the same masses, preserve the actual labels, and establish each desired inequality separately.

## Pure anchor triangle and extreme endpoints

For a fixed mixed allocation with factorial removed, let \(a=n_3+1,b=n_4+1,L=\sum_{g\le2}(n_g+1),S=n_5+n_6+2\). On separation,
\[
 Z=b(a+b+1)(L+a+b+2)+S(a+b)(L+a+b+1),\quad
 T=L[ab+S(a+b)],\quad Q=b(b+1)(a+b+2).
\]
On each cross chart, where X is at 3, \(Z=(L+a+1)a\sum_{g\in C}(n_g+1),\ T=La\sum_{g\in C}(n_g+1),\ Q=0\). These are simultaneous anchor insertions. X and Y exchange in X's real support, leaving the T term. In separation put \(K=L\,b(b+1)\). The genuine tie masses are \(Q\) for \(Y=C\), \(Q+K\) for \(X=C\), and the signed \(Y\to X\) mass after common-support exchange is \(T+K\). The \(K\) terms cancel in both the triangle and the endpoint range, leaving \(3Q\) as the endpoint deduction. This proves exactly \(E_{CX}=E_{XY}=E_{YC}=-T/3\) and \(d_Y-d_C=Z+(T-3Q)/3\) after summing over all true allocations and charts in the prefix.

For a fixed ordinary shell state of size k, the remaining m=3−k labels have the true shared band. Their occupancy composition \((x,y,w)\), or \((x,y)\) on chart three, has weight \(m!\prod_g n_{\rm shell,g}!\) for each composition: the multinomial and the same-slot factorial cancel. Substitute \(a=1+x,b=1+y,L=3+\ell,S=2+r+w\), where \(\ell\) counts left shells and \(r\) counts shell 6. For degree U, the sum of a product of occupancy falling factorials equals the number of compositions times \((m)_{\underline U}\prod_i u_i!/(|I|)^{\overline U}\). This reduces both desired pure/endpoint guards to polynomials affine in \(\ell,r\) separately. The domains are \(0\le\ell,r\le2,\ell+r\le k\); coincident-shell factors are at most 2 for k≥2. The resulting conservative lower cofactor bounds by k=0,1,2,3 are:

| Guard | Separated | First cross | Third chart |
|---|---|---|---|
| \(2Z-5T\) | 9306,792,31,−50 | −786,−312,−184,−66 | −60,−64,−66,−48 |
| \(Z-100(T-3Q)/3\) | 192978,17962,998,−640 | −30918,−6586,−3300,−1020 | −5580,−2248,−1698,−764 |

There are at most 6,12,8 real shell choices of degrees 1,2,3 in charts one and two and 8,21,18 in chart three. The first guard has base at least 8460 and debt at most \(8\cdot50+6\cdot312+12\cdot184+8\cdot66+8\cdot64+21\cdot66+18\cdot48=7770\). The second base is at least 156480 and nonbase debt at most 159798; whenever any shell occurs, the real separated singleton yields another 17962, covering the deficit. If no shell occurs there is no debit. Shorter prefixes only remove costs for these two bounds.

For extrema, \(3d_C=-2Z+2Q+K\), \(3d_Y=Z-Q+T+K\) on the separated chart. Under the same composition summation, the normalized separated bounds for \(19Z-40Q-20K\) by degree are \(13277,5787,1983,508\) and for \(T+K-Q\) they are \(197,117,51,20\); multiplication by the true shell collision factor preserves both signs. For example both expressions are affine in each of the two shell counts with nonnegative first differences on their allowed domain; the smallest allowed left count is \(\max(0,k-2)\), and checking \(r=0\) then suffices. On each cross chart \(Q=K=0\) and \(T\ge0\). Thus \(d_C\le-7Z/20,\ d_Y\ge Z/3\) after grouping by real shell choices (not at every fixed base allocation). For X, its real comparison with C is nonnegative, hence \(d_X\ge-Z/3\). The coefficients for \(4Z-25d_X\) by degree are separation \((16712,2224,414,147)\), first cross \((-772,-44,17,22)\), third chart \((-320,-59,1,7)\). The real base pays the small nonbase terms even with the inventories above. This completes the second-extrema estimate, hence the fixed-path result.

**Review boundary.** Independent review confirmed the three-prefix true-weight mathematics and the frozen-cofactor bounds. The exact arithmetic appendix allows individual coefficients to be recomputed without an original-key or path scan. Source coverage is audited separately; the comparison proof alone does not update the original-key ledger.

[Exact coefficient appendix](D9_W6_TRUE_02_10_40_THREE_ANCHOR_2026-12-11_COEFFICIENTS.md) and [optional independent arithmetic replay](D9_W6_TRUE_02_10_40_THREE_ANCHOR_2026-12-11_CHECK.py).
