# Width four #498 r1: all true short root cutoffs

The native score is \(3(3[21]+[43]+2[54]+3[65]+2[76]+2[87])-13\), original tape 012345678 and mode 0. Fix one actual exterior order. Take \(h_3=0,\ h_6,h_7,h_8>0\) and real root cutoffs \(h_4,h_5\le2\). The [root5-early](./D9_W4_NATIVE_498_R1_TRUE_ROOT5_EARLY_PAPER_2026-12-10.md), [root4-early](./D9_W4_NATIVE_498_R1_TRUE_ROOT4_EARLY_PAPER_2026-12-10.md), [two roots at cutoff one](./D9_W4_NATIVE_498_R1_BOTH_ROOT_CUTOFFS_ONE_PAPER_2026-12-10.md), and [two roots at cutoff two](./D9_W4_NATIVE_498_R1_BOTH_ROOT_CUTOFFS_TWO_COMMON_GUARD_2026-12-10.md) guards already cover the equal or zero cases (for two roots at cutoff two and \(h_6=1\), use the [paper room](./D9_W4_NATIVE_498_R1_BOTH_ROOT_CUTOFFS_TWO_H6_ONE_PAPER_2026-12-10.md)). The [unequal guard](./D9_W4_NATIVE_498_R1_H4_ONE_H5_TWO_HIGH_H6_COMMON_GUARD_2026-12-10.md) covers \((h_4,h_5)=(1,2),\ h_6=3,4\). The following common account completes the other six regimes, without relabeling any arrow or cutoff.

Write \(x=h_4,\ y=h_5,\ h=h_6,\ q=h_7,\ p=h_8\). The real relations \(4<7,\ 5<8\) imply \(q\ge x,\ p\ge y\). Here \(\min(x,y)=1\), so \(h_1,h_2\le1\) (both names precede both roots). In the literal both-late room use actual roof gaps \(a=g_4\le\min(x,k), b=g_5\le\min(y,l)\) where \(k=g_7,\ l=g_8\); \(a,b\ge1\). Keep the six ordered roof shuffles \(4758,4578,4587,5478,5487,5847\) only when their gaps are weakly ordered; this preserves both real orders in ties whenever both are allowed. For each such ordered scaffold put
\[
 N=1+h+\#\{t\text{ a roof}:g_t\le h\},\quad
 L_t=\min(N,1+g_t+\#\{\text{roofs preceding }t\}),\quad
 Q=6([5<4]+[8<7])-7,\quad P=Q+3,\quad K=QN+9L_5-6L_7.
\]
The same literal base-slot identity as in the existing unequal guard gives
\[
 8K+27N+3P+9+A(K-P)+9B(N-1),
\qquad (A,B)\in\{(0,0),(2,2),(3,0),(7,3)\}.
\]
The four pairs correspond respectively to actual \(h_1,h_2=(0,0),(1,0),(0,1),(1,1)\); the only possible late base gap is 1. In particular the use of common arithmetic does not mean the \((1,2)\) and \((2,1)\) rooms are symmetric.

At each \((k,l)\) sum the legal \(a,b\) and shuffles for each base pair, then take the minimum. For fixed actual \(q\) keep the full \(q\times p\) rectangle, minimizing over a single \(p\ge y\) rather than choosing a different \(p\) for each row. Denote this lower bound by \(B_h(q)\), with \(x,y\) understood. The six fixed 5-by-5 arithmetic matrices under this rule give the rectangle rows shown below; only actual \(q\ge x\) is listed.

\[
\begin{array}{c|r|l|l}
(x,y)&h&B_h(q)&\text{net lower bound}\\\hline
(1,2)&1&(-386,-163,933,2734,4631)&(984,2443,4959,8364,12049)\\
(1,2)&2&(-764,-2122,-2074,-1036,992)&(823,414,1779,4682,9123)\\
(2,1)&1&(980,2264,3147,4030)&(3854,6826,9581,12520)\\
(2,1)&2&(59,1439,3574,4489)&(2956,5983,10313,13971)\\
(2,1)&3&(127,1451,3331,5061)&(3320,5973,9903,14673)\\
(2,1)&4&(195,2073,4293,5858)&(3544,7009,11145,15774)
\end{array}
\]

## Actual reserves used in the last column

The last column is \(B_h(q)+78+T(h,q)-D(h,q)+U(h,q)\). The 78 is the [root5-early lower bound](./D9_W4_NATIVE_498_R1_TRUE_ROOT5_EARLY_PAPER_2026-12-10.md), read on the restriction that 5 is *physically early* in the real words. It discards the positive skeleton where actual 5 and 8 are early and 4 and 7 are late; it also discards the both-roots-early skeleton with only actual 7 late. Thus \(T\) and \(U\) are unused in this 78. The existing [alternate root4 account](./D9_W4_NATIVE_498_R1_TRUE_ROOT4_EARLY_PAPER_2026-12-10.md) gives for 4 physically early, 5 physically late the debit \(D(h,q)\), paid once with the discarded actual-only-7-late bank
\[
 T(h,q)=\sum_{k=1}^{q} \big(369N_0-306\min(N_0,4+k)+774\big),
 \qquad N_0=4+h+[k\le h].
\]
The remaining discarded early-5/8, late-4/7 bank is distinct from \(T\), from \(D\)'s source words and from the both-roots-late account. At each real \(k=1,\ldots,q\), \(a=1,\ldots,\min(x,k)\) it gives the same two-early-roof floor \(31N+144\) with \(N=3+h+[a\le h]+[k\le h]\), so
\[
 U(h,q)=\sum_{k=1}^q\sum_{a=1}^{\min(x,k)}
   \big(31(3+h+[a\le h]+[k\le h])+144\big).
\]
There are three real post-base holes for 3; each leaves \(N+1\) genuine 6 holes because \(h>0\). Their earlier identity gives the floor \(13N+45+3(6(N+1)+27)=31N+144\) on the whole actual block. At the bottleneck \((x,y,h,q)=(1,2,2,2)\) there are only two such \(a,k\) pairs, each with \(N=7\) and reserve 361; they cover the coarse deficit 308 with margin 414. Nothing is claimed from a slot hidden by the actual cap on 4.

This proves full closure of the stated **local** short-root room. The new unequal regimes are **structured finite**: the six common 25-entry matrices carry the sign and have been independently replayed. No native exterior-pattern or original-key scan is used. The remaining positive-root cutoff scope of this reference has \(\max(h_4,h_5)\ge3\); nothing here claims coverage of other #498 references or ambient width four.


## Paper replacement for the two low short-root matrices

The case here is exactly \((x,y)=(1,2)\), \(h\in\{1,2\}\), on one genuine exterior, with every original signed comparison and all actual tied orders retained. The high \(h=3,4\) room has its [separate paper replacement](./D9_W4_NATIVE_498_R1_H4_ONE_H5_TWO_HIGH_H6_COMMON_GUARD_2026-12-10.md). Do not reflect this to \((2,1)\) inside r1.

For each actual \(a=1\), \(b=1,2\), \(k=g_7\), take the complete real \(l=g_8\) prefix before applying the [first-base-cutoff reduction, §4](./D9_W4_NATIVE_498_R1_LONG_ROOTS_AND_FULL_REFERENCE_2026-12-10.md). This permits \(\alpha=0\) for a lower bound. The remaining genuine \(\beta\) is 0 or 1; increasing it to 1 adds \(3\sum(K-P)\) over actual roof words. For clarity, the following are *fixed \(l\)* subtotals after summing genuine \(b\le\min(2,l)\) and all legal named shuffles. At \(k=1\) the upper bound is \(-60\) (for \(h=2\) the \(l=1,2,\ge3\) values are \(-66,-102,-80\)); at \(k=2\) the bound is 0. At \(k\ge3\) the five regions \(l=1,2,\,3\le l<k,\,l=k,\,l>k\) give \(0,7,7,-34,-41\) for \(h=1\), and \(-9,-21,-6,-84,-78\) for \(h=2\). This follows by substituting \(K-P\) into the same ordinary interval order regions below. There are at most three such \(k\), so every actual column has strict negative sum (\(\le -39\)), and \(\beta=1\) is the common lower choice on the full true rectangle. The score then becomes \(S=11K+27N+9\): the two terms in \(P\) cancel exactly.

**A true prefix, not a minimum per order.** At fixed \(k,b\), the order conditions for \(4758,4578,4587\) are \(k\le b\le l\), \(b\le k\le l\), and \(b\le l\le k\), respectively; the first also has \(k\ge1\). Orders \(5478,5487\) require \(b=1\) and respectively \(l\ge k,l\le k\). Order \(5847\) has \(b=l=1\). Ties include both genuine orders; no inequality is made strict to decide an exterior order. In \(l\ge3\), \(N\) is independent of \(l\). Arriving at a tie \(k=l\) adds \(4578\) with score \(-116N+99\min(N,b+2)+9<0\); if \(5478\) is also added, it contributes \(-50N+207\). The only positive possibility for the latter is \(+7\) at \(N=4\), paid by the first term (then \(-158\)). Leaving a tie removes \(4587\), whose score is \(-50N+99\min(N,b+2)+9\), at least 56 in the real low room, and \(5487\), also positive when present. No other transition changes the orders. Thus the \(l\ge3\) columns are nonincreasing and the minimum over an actual prefix \(2\le p\le5\) is at 2 or 5.

For reproducibility, at either endpoint \(p\), intersect the six order conditions with \(b\le l\le p\), \(1\le k\le q\), and split at \(k=h,l=h\). In each interval \(N=1+h+\#\{g_i\le h\}\) and \(L_5\) are constant; \(L_7\) is the minimum of that constant \(N\) and \(k+1+\operatorname{pos}_0(7)\). Summing the interval-length multiples of \(11K+27N+9\), with a split at this kink, gives the following arithmetic checkpoints. The supplier lower bound in the last column is from the original disjoint early accounts on that same \(q,p\), not on the \(p\) attaining the displayed both-late minimum.

| \(h\) | \(q=1,2,3,4,5\): pairs (prefix 2, prefix 5) | Net floors after the real early accounts |
|---|---|---|
| 1 | (277,−386), (1205,−163), (2368,954), (3531,2797), (4694,5366) | 984, 2443, 4980, 8427, 12112 |
| 2 | (154,−764), (704,−2122), (1730,−2074), (2756,−1036), (3782,992) | 823, 414, 1779, 4682, 9123 |

The tight \(h=q=2\) has \(-2122+78+3348-1612=-308\) before the unclaimed two-early-roof blocks. Those are exactly \(g_5=g_8=0,\ g_4=1,\ g_7=1,2\), with \(5<8\) and \(4<7\) (including within the tie) on the same actual exterior. Since 5 is early, 0,1,2 are early; 3 is also genuinely early by its original cutoff. All post-base choices are legal in the real two-early-roof formula above. Each \(N=3+h+[1\le h]+[g_7\le h]=7\) supplies \(31N+144=361\). The old 78 discarded both of these blocks, the \(T\) block has 4 early, and \(D\) has 5 late. They are also outside the both-late calculation, and are distinct by the real \(g_7\). Adding them once leaves 414.

This retires only the low \((1,2),h=1,2\) pair of matrix obligations. The exact interval sums are ordinary arithmetic in the analytic proof; the former per-cut and per-base minima are not inputs. r7 inherits the reduction only by its actual source isomorphism; the narrow result alone does not upgrade either whole original reference.


## Paper replacement at the asymmetric short root (2,1)

This keeps the same exterior and literal score, and proves all four genuine \(h=1,\ldots,4\) rooms at \((x,y)=(2,1)\). Now \(b=1\) and \(a=1,2\) subject to \(a\le k\); \(q\ge2\), \(p\ge1\). Again use the [first-base reduction](./D9_W4_NATIVE_498_R1_LONG_ROOTS_AND_FULL_REFERENCE_2026-12-10.md) on each full \(b\le l\le p\) prefix. Once \(\alpha=0\) is used for a lower bound, genuine \(\beta\in\{0,1\}\) gives the two scores \(F=8K+27N+3P+9\), \(S=11K+27N+9\). For any set of orders in a single cell \((k,l)\) a lower bound is the smaller of their two sums. This relaxes the choice of \(\beta\) only after full-order summation, and never pays a negative charge with a changed endpoint or a changed actual word.

**Each added \(k\ge3\) pays its own \(l\) prefix.** Here \(4758\) is absent. For \(a=1\), the orders are:
- \(l=1:\ 4587,5487,5847\);
- \(1<l<k:\ 4587,5487\);
- \(l=k:\ 4578,5478,4587,5487\);
- \(l>k:\ 4578,5478\).

For \(a=2\), they are:
- \(l=1:\ 5847\); \(l=2:\ 5487,5847\);
- \(2<l<k:\ 5487\);
- \(l=k:\ 5478,5487\); \(l>k:\ 5478\).

These follow from the original named order and weakly increasing true gaps, not from an internal mirror. In the order list \(4578,4587,5478,5487,5847\) the \(Q\)'s are \((-7,-1,-1,5,5)\); \(L_5=3\) for the first two and 2 for the rest. Set \(N_a=2+h+[a\le h]+[k\le h]+[l\le h]\). The \(L_7\) value is \(f_a=\min(N_a,k+3)\) on the two forwards, \(r_a=\min(N_a,k+4)\) otherwise. These formulas verify the following bounds directly:

* \(l=1,2\) each have four orders, summing \(Q\) to 14 and \(L_5\) to 9. For \(h\ge2\) the two \(N_a\)'s coincide, and \(K_{\rm sum}=14N+81-24r\ge81-10N\). Hence the two score sums are at least \(762+28N\) and \(927-2N\), both at least 909. For \(h=1\), the real \((N_1,N_2)\) are \((5,4),(4,3)\) respectively, \(r_a=N_a\); direct substitution gives the exact minima 883 and 836.
* For \(3\le l<k\), on \(a=1\) the two reverse orders give at least \(408-10N_1\) and \(513-34N_1\) under \(F,S\), strictly positive since \(N_1\le9\). The \(a=2\) reverse order is positive by itself. For \(l=k\), there are three forwards and three reverses. If \(h\ge2\), \(N_1=N_2=N\); the common \(K_{\rm sum}=126-18(f+r)\). Thus \(F_{\rm sum}=1116+162N-144(f+r)\) and \(S_{\rm sum}=1440+162N-198(f+r)\). At \(k=3\), \(h=2\) gives \(N\le5\); \(h\ge3\) gives \(N\ge8,f=6,r=7\). Both ranges are positive. If \(k\ge4\), the same two formulas are at least \(-810\): at \(k=4\) split \(N\le7\) and \(N=8,9\) with \(f=7,r\le8\), while \(k=5\) has \(N\le7\). The \(h=1\) tie has exact lower sum 538 from \(N_1=4,N_2=3\).
* With \(l>k\ge3\) only the three forward orders occur. If \(h\ge2\), the sums are \(9N+531-144f,\ 720-18N-198f\). For \(k=3\), use \(f\le6,N\le9\); for \(k=4,l=5\), use \(f\le7,N\le8\). The joint lower bound is \(-810\). For \(h=1\) the same direct insertion ranks give \(-94\). Thus the only possibly negative columns are \(l=4,5\), each bounded by \(-810\).

Consequently \(p=1\) gives at least 883, and every \(p\ge2\) gives at least \(883+836-2(810)=99\). Each new \(k\) pays within its own real prefix; no extra early reserve is spent on it.

**Initial true \(k=1,2\) and disjoint reserves.** For these mandatory \(k\)'s, using the same six named orders with actual \(a\le k\), the first column and the \(p=5\) lower sum are respectively \((1381,980),(1744,59),(2060,127),(2376,195)\) for \(h=1,2,3,4\). One way to evaluate these is to split \(l=1,2\) and \(3\le l\le5\) at \(l=h\). Above \(l=2\) the forward-only coefficients do not increase the prefix: both evaluated sums, or their shared lower bound by cell, give nonpositive optional columns. For explicit arithmetic, the \(k=1,2\) combined lower columns are \( (1381,565,-322,-322,-322)\), \( (1744,385,-690,-690,-690)\), \( (2060,545,-894,-792,-792)\), and \( (2376,705,-996,-996,-894)\). These are the two mandatory ordinal rows calculated from the score identity, not minima over any external cutoff vectors; \(p=2,3,4\) need no separate sign decision. Hence the four true \(q=2\) prefix floors are \(980,59,127,195\). Combining them only once with the real, disjoint \(78+T-D+U\) above, whose respective uniform floors for \(q\ge2\) are \(2874,2897,3193,3349\), gives at least \(3854,2956,3320,3544\). Larger actual \(q\) can only add the self-paid amount already proved. The original early reserves are used without changing their true \(q,p\) applicability.

The four \((2,1)\) obligations are paper-replaced. With both \((1,2)\) low obligations and the earlier high and long reductions, the shared r1/r7 dependency is now only the three \((2,2),h=2,3,4\) matrices. The two original references do not yet become overall paper.


## The last equal-short-root guard

For the true \((x,y)=(2,2)\), \(h=2,3,4\) keep the same genuine outer tape. Then \(p,q\ge2\). Apply the true-prefix first-base reduction as before. The remaining real \(\beta\) is \(0,1,2\). After summing the legal true orders of any group, write its three scores as \(F,F+U,F+U+V\), with \(F=\sum(8K+27N+3P+9)\), \(U=3\sum(K-P)\), and \(V=3\sum_{a=b=2}(K-2P)\). The only \(s=2\) room is \(a=b=2\) because these are the genuine two positive cutoffs. This preserves the same real \(p\), and the actual \(\beta\) never changes within a score. When combining disjoint rows we may lower-bound each real row by the minimum over these three scores.

**Added \(k\ge3\) rows.** For \(l\ge3\), the forward and reverse orders are identical to the \(y=1\) list for \(b=1\). For \(b=2,a=1\) add forward \(4578\) and reverse \(4587\); for \(a=b=2\) add forward \(4578,5478\), and reverse \(4587,5487\). Forward is legal at \(l\ge k\), reverse at \(l\le k\), both at equality. At \(l\ge3\) there is no \(4758\) or \(5847\). Within this cell \(N=3+h+[k\le h]+[l\le h]\) is common to all \(a,b\) (both are at most 2). Put \(f=\min(N,k+3)\), \(r=\min(N,k+4)\).

The forward six have \(\sum Q=-24,\sum L_5=18,\sum L_7=6f\). They therefore satisfy
\[
 F_f=1332-30N-288f<0,\qquad U_f=3(-24N+168-36f)<0,\quad V_f=3(-8N+67-12f)<0
\]
since \(N,f\ge5\). For the reverse six, \(\sum Q=12,\sum L_5=18,\sum L_7=6r\). Using \(r\le N\le9\), their \(F_r\ge1440-30N\), \(F_r+U_r\ge1836-102N\), and \(V_r\ge3(43-8N)\), so each of the three reverse scores is positive. Thus the same actual \(p\)-prefix grows for \(3\le l<k\) and falls for \(l>k\), with just one tie increment of arbitrary sign. Its minimum on \(2\le p\le5\) is at 2 or 5. This is for each fixed true \(\beta\).

Evaluate the two endpoint sums with that same \(\beta\) and only then take their minimum over \(0,1,2\). At \(l=1\) use only \(b=1\); at \(l=2\) allow \(b=2\), with the newly enabled \(5847\) in its \(a=b=2\) block; the \(b=1\) orders remain as in the preceding proof. For independent reproduction, at \(l=2\), list the allowed orders for \((a,b)=(1,1),(1,2),(2,1),(2,2)\):
- \(k=1:\ (4758,4578,5478), (4758), \varnothing,\varnothing\);
- \(k=2:\ (4578,4587,5478,5487), (4758,4578,4587), (5478,5487,5847),\) all six;
- \(k\ge3:\ (4587,5487),(4587),(5487,5847),(4587,5487,5847)\).

The forward/reverse rules on \(l\ge3\) above, intersected with the genuine \(l\)-interval, give the rest. The following explicit paired sums after the common-\(\beta\) lower choice are obtained by substituting the formulas, splitting at \(l=h,k\) and using interval lengths:
 
| \(h\) | \(k=3\) | \(k=4\) | \(k=5\) |
|---|---:|---:|---:|
| 2 | (2844,1920) | (2844,4008) | (2844,6096) |
| 3 | (3492,444) | (2745,2415) | (2745,4935) |
| 4 | (4104,993) | (3393,1803) | (2646,3774) |

Each real added row therefore pays itself by at least 444 after all true \(l\)'s have been combined. No early reserve is allocated to an added row.

**Mandatory \(k=1,2\) and the two actual early roots.** With these \(k\)'s, \(l\ge3\) permits only the same fixed forward orders; substituting the legal \(a\le k,b\le l\) roof orders gives all true \(l\ge3\) increments negative for all \(\beta\). For reproducibility, the coefficient triples \(F,U,V\) for \(l\ge3\), combined over the mandatory \(k\)'s, depend only on \(l\le h\): they are \((-372,-810,-162)\) when \(h=2\); \((-684,-1170,-252),(-528,-990,-207)\) when \(h=3\) and \(l\le h,l>h\), respectively; \((-840,-1350,-297),(-684,-1170,-252)\) for \(h=4\). Thus \(p=5\) is a common lower bound on the actual mandatory prefix. The remaining \(l=1,2\) additions follow from the six literal orders with true tied ranks. Over \(l=1,\ldots,5\) the coefficient triples are \((2604,-3510,-666),(2550,-4320,-864),(2496,-5130,-1062)\). The lower sums are respectively \(-1572,-2634,-3696\) with the true \(\beta=2\) lower choice. The decrements or the prefix minima of the old three matrices are not used.

Apply the original disjoint \(78+T-D+U\) (here \(U\) in that expression denotes the early-roof reserve) at the actual \(q\). Its lower limits for \(h=2,3,4\) are \(2897,3193,3349\); for \(h=4,q\ge3\) it is at least 4936. The only branch requiring the sharper early-5 bound is \(h=4,q=2\). There the [original early-5 scalar improvement](./D9_W4_NATIVE_498_R1_BOTH_ROOT_CUTOFFS_TWO_COMMON_GUARD_2026-12-10.md#three-residual-guards-paid-by-the-real-two-early-roof-family) substitutes 963 for 78 without using the real \(T\) or \(U\) suppliers or the both-late rows. The latter bound is (3612-345-2136-168=963); it omits the both-roots-early (T) bank and the two-early-roof (U) bank entirely. The resulting floors are at least \(1325,559,538\) for \(h=2,3,4\); for \(h=4,q\ge3\) the base alone with the real early account is at least 1240. Thus the three equal-short-root obligations can be removed without replaying any of the original \(5\times5\) sign matrices. These are local native proof grades; transport to r7 uses the full original actual isomorphism, not an internal reflection.
