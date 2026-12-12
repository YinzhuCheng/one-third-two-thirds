# Native #1092/#1099: G above the roof, W moving in the last three gaps

Use the same exact genuine D9/W4 setup, true roof chains \(A=(r,6,8,10),B=(s,7,9)\) with \(A_c<B_3\), \(c=1,2\), actual roof-free \(K_1<K_2\) both incomparable to u, and exactly five other exterior names \(W,D,F,G,X\). Here \(W\parallel K_2\), the other four truly above \(K_2\), \(X>D,F\), and \(X\parallel G,W\). In this note G truly succeeds the entire roof and \(W\parallel G\). W's true roof predecessor ideal has at least five names; in particular this covers the requested case of omitting just one actual roof maximum. Always \(W\parallel D,F\) by the true K2 and X relations. All signed costs use original fixed \(15Q+2V\), \(Q=3N_q-Z,V=3N_{v_0}-Z\), \(q=[u\prec b]\), \(v_0=[v\prec u]\). A nonnegative score means the two original directions cannot both be strictly above \(2/3\); a balance conclusion from the score also uses both original directions as true majorities. No claim concerns arbitrary early W or a moving G.

## 1. Contract only actual W gap choices at the same genuine roof word

Fix an actual relative order of D,F, naming them in that order inside this count. The three base names are then \(D,F,X\) in their true actual order. Let \(m\in\{0,1,2\}\) be the deepest actual predecessor of G among D,F (counting both when appropriate). G cannot truly precede either, since \(G\parallel X\). Denote the effective true cutoffs of D,F,X by \(x\le y\le z\). In each roof word, \(z\) is exactly the last rank in the same true ideal \(I_X\), and G's cutoff is 7. W is eligible in actual gaps \(w,\ldots,7\), where \(w\ge5\). Every original later word partitions by W's actual gap; nothing changes G's real predecessor requirements.

Start with the W-gap-7 stratum alone across all actual roof words, *not* a new original poset. The exact signed contraction \(L(x,y,z,m,\epsilon,\eta=1)\) is the one in the joint-late W/G theorem, with \(\epsilon=[W\parallel K_1]\) and \(\eta=[W\parallel G]=1\). In that proof the two signed floor rows, on \(z=2,\dots,7\), were
\[
A_1=(-968,-788,-510,-188,94,117),\qquad
A_2=(1146,1164,1195,1101,513,117).
\tag{1}
\]
Choose \(\tau\) to be a true roof root from the first D's nonempty genuine roof ideal, fixed across all roof words, and use row 1 if \(\tau\) is actual first, row 2 otherwise. These rows are scalar lower bounds at actual z. The joint-late proof's two-chain binomial count gives a total for each genuine \(I_X\) and \(\tau\) of at least 3627 across the actual roof words. Its hypotheses for this arithmetic are exactly that \(I_X\) contains literal 7, that G and W are now both in gap7, and that W/G and W/base are independent. Its upper-terminal construction needs no assumption that the original W was forbidden to appear earlier. The true roof7 allowance four indeed forces \(X>7\), since any omitted roof point would be incomparable with K1,K2,D,F,X, at least five points. Thus we may use (1) as the actual W@7 backbone contribution, retaining independent signed measures from the other W gaps.

## 2. Extra W@j and G@7 use actual gap multiplicities

For an actual base assignment \(d\le f\le l\) to D,F,X, let \(n_7\) and \(n_j\) count its names in gaps 7 and j. With W at \(j<7\) and G at7, there are exactly
\[
g_7=1+n_7-[m+n_7-3]_+
\]
real G positions, each after its deepest true predecessor in the final gap. If \(d<j\), every W placement gives \(S(d)\); if \(d=j\), exactly one of \(1+n_j\) W placements makes W literally first (the others give \(S(d)\)); if \(d>j\), W is automatically first. Let
\[
E_j=\sum_{d,f,l}g_7
\begin{cases}
(1+n_j)S(d),&d<j,\\
n_jS(d)+H(j,d),&d=j,\\
H(j,d),&d>j,
\end{cases}
\tag{2}
\]
summing only actual \(d\ge x,f\ge y,l\ge z\) with their named base order. Here \(S=(-36,-18,5,27,42,44,27)\) and
\[
H(j,d)=S(j)+(d-j+1)L_j+\epsilon\binom{d-j+2}{2}J_j,\quad
L=(7,18,23,22,15,2,-17),\quad J=(17,11,5,-1,-7,-13,-19)
\]
are the genuine K-chain reinstatement sums. The true b-positive insertions have individually nonnegative Q,V contributions, just as in the earlier b-zero root lower bound. Formula (2) does not lend the W@7 stratum twice.

### If z≥6, each extra W@5 or W@6 is nonnegative in isolation

Put \(B_x(k)=\sum_{d=x}^k S(d)\) and \(M_{x,y}(k)=\sum_{f=y}^k B_x(f)\). The elementary floors used here are \(B_x(4)\ge-22\), \(B_x(5)\ge20\) for \(x\le5\), \(M_{x,y}(4)\ge-161\), \(M_{x,y}(5)\ge-141\); empty portions contribute zero. Also \(H(5,5),H(5,6),H(5,7)\ge50,51,45\), and \(H(6,6),H(6,7)\ge33,9\). All follow from the displayed rows by consecutive sums; e.g. removing S1,S2 can only improve early prefixes, and the lowest full prefix-of-prefix through the relevant endpoint is at \(x=y=1\).

For W@5 fix the actual X gap \(l\in\{6,7\}\). For F≤4, W is earlier than X and later than both D,F; whole G multiplier is \(1+[l=7]\) (D/F already before final), and the F-layer sum is \(B_x(f)\) times that multiplier. If \(y\le4\), the total early debt in this l stratum is at most \(161(1+[l=7])\). In the **same l stratum**, F=5 contributes at least
\[
(1+[l=7])(2B_x(4)+2S(5)+H(5,5))\ge90(1+[l=7]).
\]
For F=6 the analogous lower bound is
\[
(1+[l=7])(B_x(4)+S(5)+H(5,5)+H(5,6))\ge121(1+[l=7]).
\]
All printed d slots are then truly available since x≤y≤4; their net pays 161. If y or x is larger, only the actually allowed nonnegative portions of the two layers remain (no negative early F in that branch). For F=7, necessarily l=7. At d≤6 G has the fixed multiplier \(3-[m=2]\); the early \(B_x(4)\) debt (if present) is paid by d5 and d6 as in the F=6 layer. At d7 also \(H(5,7)>0\) with real count \(4-m>0\). Thus \(E_5\ge0\).

For W@6, in each actual \(l=6,7\) stratum, F≤5 carries multiplier 2: either W shares actual X=6 or G shares actual X=7. The F≤5 debt is thus at most 282 per l. For F=6 when x≤y≤5, l=6 has W/G completion value at least \(3B_x(5)+3S(6)+H(6,6)\ge225\), and l=7 has at least \(4B_x(5)+2(2S(6)+H(6,6))\ge322\). When F=7,l=7, the d≤6 terms share G multiplier \(3-[m=2]\ge2\); d≤5 give \(B_x(5)\), d6 gives \(S(6)+H(6,6)\ge77\), and d7 gives \(H(6,7)(4-m)\ge18\). Its total at least212. If z=6 both l strata really occur, their debt at most564 is paid by \(225+322+212\); if z=7 use only the l7 payments for the one debt. If x or y≥6, there is no F≤5 debt; F6/F7 simply retain nonnegative portions. Therefore \(E_6\ge0\) as well. Different l orders were never considered independent reservoirs before summing the actual permitted l strata.

## 3. The only early-slot debt with low z

Suppose \(z\le5\) and an earlier W slot truly occurs. If W omitted any A-chain name, it would omit literal 10, whose exterior allowance five would then prohibit X also omitting 10: the two K,D,F,X and W would be six true incomparable points. Hence X would succeed both 10 and 7, forcing \(z\ge6\). Thus W includes the entire A-chain. Since its true ideal has at least five names, the only omissions possible here are 9 alone or both 7 and 9. For W to be eligible at gap5 with these omissions, the actual last two roof names must be 7 then9 (only two missing names), whence \(X>7\) again forces z≥6. Therefore the only possible earlier slot at low z is **W@6, with literal 9 actually last**. Both W and X omit literal 9; the latter follows from z≤5. In #1092 this would violate the same five-allowance calculation at 9. In #1099 allowance six permits it; no artificial extra W slot at5 is included there. These arguments also give the requested one-maximum specialization: omitting only 10, or in #1092 only 9, forces genuine X above the omitted point. If it occurs in last place, then z7.

For the exceptional \(W@6\) plus \(W@7\) stratum take the exact joint \(L+E_6\), at that one actual roof word and true x,y,z,m. Just as in the joint-late proof, for \(h=1\) if \(\tau\) is the actual first roof root and \(h=2\) otherwise, its lower bound over \(x\ge h\) and \(x\le y\le z\) is the least of its values at \((h,h,z),(h,z,z),(z,z,z)\). Here is a direct proof for the new E term. When \(x\ge3\), raising the first two cutoffs to \(z\le7\) removes only nonnegative contributions. A W-first state at the literal all-seven gap can have \(H(7,7)=-9\), but it is never removed by this change; every removed state has a first or second gap at most six. Changing x=2 to1 adds only negative states since W cannot be first at d1 and the score is \(S(1)\). With x fixed in \(\{1,2\}\), increasing y removes the actual F layer at gap k. For \(k\le5\), D is likewise at most5, and the actual outer multiplier in this removed layer is positive and independent of d, so its sign is \(B_x(k)\). At \(k=6\) (only if z7) X is at7; G has two named positions, and W@6's term is \(4B_x(5)+2(2S(6)+H(6,6))>0\); W@7's removed term is also positive. Thus the removed-layer sequence has a single change from negative to positive, and the y minimum is at x or z. This proves the three-endpoint arithmetic rule without treating an added slot independently from its actual signed value.

At those three boundaries substitute the joint-late formula for L and exact (2) for the same actual \(E_6\). Minimizing over genuine scalar \(m=0,1,2\) and \(\epsilon=0,1\) gives the two endpoint rows for z2..7:
\[
A'_1=(-1304,-1034,-617,-134,289,216),\qquad
A'_2=(3268,3322,3415,3161,1481,216).
\tag{3}
\]
This is only substitution into one signed slot polynomial, not a search of true roof orders or source-key configurations. For example, z2 at the boundary \((1,1,2)\) with \(m=2,\epsilon=1\) gives L=-968 and \(E_6=-336\), as heard in the joint value \(-1304\). A literal debt is permitted in a roof stratum; it is not a whole-P counterexample. Rows (1),(3) give \(A'_2\ge A_2\). For row1 the loss is at most336, and at most246 when \(z\ge3\). If \(\tau=r\) and it is actual first, \(I_X\) includes this r and s,7, so \(z\ge3\). The only potentially losing roof words are in native #1099 ending in literal9. Among these there are exactly15 genuine roofs, the ordinary \((4,2)\) two-chain shuffles before the last B3 (its native cross condition is automatic as last). Ten start with r and five with s. Thus relative to (1) the total true joint-score lower bound can decrease by at most \(10\cdot246=2460\) for fixed \(\tau=r\), or \(5\cdot336=1680\) for fixed \(\tau=s\). The base 3627 binomial reserve remains sufficient, leaving at least
\[
\boxed{3627-2460=1167>0}.
\]
This is a comparison of signed floor sums on the same original P, not an invocation of a separately normalized W@7 distribution, and no roof word gets a different scored pair. It pays all allowed extra W gaps for the fixed actual D/F class; summing its genuine classes completes the statement. When W only omits one maximum the argument uses precisely original R-last words with their true roof suffixes; it never moves a W across a missing predecessor. This also gives the stronger \(|I_W|\ge5\) gate. The scope does not include W with four or fewer true roof predecessors, W<G, or moving G. No increase of native-key coverage is claimed.

## Independent audit

The W@7 subset uses the original counts, not a renormalized poset. Actual W@5/6 insertion counts, all signed cutoff bounds, and the count of fifteen true roof words ending in literal 9 were independently reproduced. The reserve 1167 remains. The one possibly negative all-seven state is never removed by the scalar endpoint comparison. No whole source key is reassigned.
