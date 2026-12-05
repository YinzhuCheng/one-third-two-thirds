# Native #1087: first external waits for u,v,x but misses c

**Theorem.** Keep the exact #1087 flag0 marked ideal \(Q=(0,0,1,1,2,7,11,47,175)\) on \((a,b,u,v,c,x,y,z,t)\), with source identity reference and original score in hit units
\[
C=[v<u]+[c<v]+[x<c]-1,\qquad R=3C
\]
for native integer raw. In any genuine full exterior order \(E\), suppose its first literal outsider truly succeeds \(u,v,x\) and genuinely misses \(c\). In the original \(\Delta\le9\) domain, the total original score is strictly positive for every such \(E\), with arbitrary true later exterior supports/comparabilities. This is exactly the c-only-missing first-score-endpoint family; the possible literal first masks are \(47,111,175,239,431,495\) because the base support includes \(a,b,u,v,x\), optional \(y\), and a true lower segment of the \(z<t\) chain. For source binding see the [fixed-rank terminal-gap theorem](D9_NATIVE_1087_ANCHOR_CUT_REAL_TERMINAL_KERNEL.md) (v22 length_two_certificates.json SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83, native entries [[3,1],[6,1],[8,1]]). The new argument does not redo the first gate testing all four, nor claim an all-#1087 replacement or any source-ledger change.

## 1. Actual prefix stopped at the later of x and v

The fixed earliest rank that always resolves all score endpoints would be \(9+h_c\), where \(h_c\) counts actual exterior labels before the first genuine c tester, or all if absent. Instead use the earlier **word-dependent** stop at the later of \(x,v\). This is before the first exterior in every original conditioned word; \(x\) already forces \(a,b,u\), and both \(z,t\) genuinely need \(x,v\), so cannot be in this initial prefix. Precisely the core \(\{a,b,u,v,x\}\) is seen, with independent flags saying whether \(c\) and \(y\) are already seen. When \(c\) is still out, \([x<c]\) is guaranteed and \([c<v]\) impossible; hence **all three original comparisons already have definite truth values** at this stop, although \(c\) need not have been seen. The flag for \(y\) records an actual slot, not a new gating assumption.

The complete fixed prefix moments are:
| ending mark | c already? | y already? | \(N,H_{vu},H_{cv},H_{xc}\) | excess |
|---|---|---|---|---:|
| \(x\) | no | no | \(8,4,0,8\) | \(+4\) |
| \(v\) | no | no | \(3,0,0,3\) | \(0\) |
| \(x\) | no | yes | \(11,7,0,11\) | \(+7\) |
| \(x\) | yes | no | \(20,10,9,0\) | \(-1\) |
| \(v\) | yes | no | \(9,0,9,3\) | \(+3\) |
| \(x\) | yes | yes | \(40,26,12,0\) | \(-2\) |

Qualifying words ending at \(v\) cannot contain \(y\) since \(v<y\). For those ending at \(x\) without \(y\), the earlier group uses \(a<u,v\), \(b\) free (eight words; symmetric \(v<u\)), or \(b<c\) as a separate chain (20 words; same symmetry). The \(c<v\) hits in the latter are \(6+3=9\), from placing \(b<c\) in weak gaps of the two possible \(a,u,v\) words before \(v\). For ending at \(v\), fix one of the three genuine orders of \(a,b,u\) then \(x\); either no \(c\), or \(c\) legal anywhere after \(b\), giving \(3+2+4=9\) words and exactly three \(x<c\). For \(y\) seen before last \(x\), the backbones with \(u,c\) deleted are \(abvy,avby,bavy\). If \(c\) is absent, the true \(u\) slot counts are \(4,4,3\), and \(v<u\) hits \(2,3,2\). If \(c\) is present, restore \(u\) after \(a\), \(c\) after \(b\); same old gap has both named orders. The actual per-backbone triples \((N,H_{vu},H_{cv})=(15,8,5),(10,8,0),(15,10,7)\) prove the last row.

Rows with the **same completed set** use exactly the same suffix words despite their ending marks differing: the chronological exterior first gate has not yet occurred, and that actual original prefix has already satisfied the same predecessor set. Concatenating any authorized suffix preserves the later-of-\(x,v\) stop in that prefix. Thus the two c-present/y-absent rows give \(+2\) per genuine common suffix, and the two c-absent/y-absent rows give \(+4\). Keep the c-present/y-present negative \(-2\) as an actual debt.

## 2. True c-clock and exact joint suffix masses

For an old mark \(w\in\{c,y,z,t\}\), let \(h_w\) be the number of actual earlier exterior labels before its first genuine tester in \(E\), or \(k=|E|\) if absent. Number genuine exterior gaps by \(0,\ldots,k\). Absent marked \(z,t\) are restored in weak gaps
\[
0\le i\le h_z,\qquad i\le j\le h_t
\]
with original tie \(z<t\); \(h_z\le h_t\) follows from that real edge. For each such pair, the genuine number of positional slots of a single remaining independent mark with deadline \(d\) is
\[
L_d(i,j)=d+1+[i\le d]+[j\le d].
\]
In particular this applies to \(y\) and \(c\) (their old prerequisites have already been placed, and neither has a true predecessor or successor among \(z,t\), nor are they comparable to each other). It counts both allowed extra positional slots when \(z,t\) share their legal exterior gap. No marked point can have an exterior predecessor since \(Q\) is a true ideal.

Let \(W_0,W_1\) be the exact suffix populations with \(c\) already seen, and \(y\) still out (0) or seen (1). Let \(V_0,V_1\) be their analogues with \(c\) still out. In the fixed pair's reduced exterior-and-two-mark tape, the legal position sets for omitted \(y,c\) are **both prefixes of the same actual gap list**, so they overlap in exactly \(\min(L_{h_y},L_{h_c})\) gaps. Each tie adds exactly one extra true labeled arrangement, because \(y\parallel c\). Therefore
\[
\begin{aligned}
W_1&=\sum_{i,j}1,&W_0&=\sum_{i,j}L_{h_y},\\
V_1&=\sum_{i,j}L_{h_c},&
V_0&=\sum_{i,j}\big(L_{h_y}L_{h_c}+\min(L_{h_y},L_{h_c})\big).
\end{aligned}
\]
These are calculated with actual first-test caps and the unchanged literal \(E\), including real weak ties; no chronological exterior edge is inferred ambiently. Equivalently, fix a genuine suffix with \(c\) deleted and restore \(c\) before its actual first tester. In particular \(V_\delta\ge(h_c+1)W_\delta\), since each old exterior gap through \(h_c\) affords at least one slot in the suffix. In this exact first-gate family \(h_c\ge1\); its two possible values in \(\Delta9\) are 1,2 since \(c\) already has seven old incomparable marks. No need to discard the additional positive c-restoration slots from true marked ties in the exact formula.

The resulting *exact original total* is
\[
C(E)=2W_0-2W_1+4V_0+7V_1.
\]
In particular
\[
C(E)\ge(4h_c+6)W_0+(7h_c+5)W_1>0.
\]
Both \(W_0,W_1\) are genuine positive populations: one may always put their residual marks in the core's first exterior gap in a genuine marked order. This proves the stated branch by an actual stopping-cut alignment, six immutable prefix counts, and the real true-deadline kernel, without fixed-rank profile sign evaluation. In particular a whole original cohort may be negative if one insists on its exact stopped prefix \(c,y\) both present; the c-restoration mass in the same E is essential for this proof. The adaptive cut does not contradict the formula for the earliest **fixed** rank containing all comparison endpoints.

## 3. Independent labeled physical controls

1. **Both real c-holes with extreme true y reach:** chain exterior literal \((47,47,63,63)\), appended absolute masks \((47,559,1599,3647)\). True width 4 (antichain \(\{c,y,z,e_0\}\); chains \(a<u<x<z<t,\ b<c<e_2<e_3,\ v<y,\ e_0<e_1\)); degree vector \((2,3,4,4,9,3,9,6,6,4,4,3,3)\). Actual \((h_c,h_y,h_z,h_t)=(2,4,4,4)\), and \((W_0,W_1,V_0,V_1)=(105,15,504,63)\). Real c-and-y-already cohort \(N=600\), hits \((390,180,0)\), signed \(-30\). Since the four genuine component scores are \(210,-30,2016,441\), their exact whole \(C=2637\) (raw 7911); direct original labeled check \(N=9882\), hits \((3897,2070,6552)\).
2. **One real c-hole with nontrivial distinct caps:** chain exterior literal \((47,127,255,511)\), absolute \((47,639,1791,4095)\), true width 4, \(\Delta=8\le9\). Actual \((h_c,h_y,h_z,h_t)=(1,1,2,3)\), \((W_0,W_1,V_0,V_1)=(28,9,120,28)\). The genuine c-and-y-seen-negative cohort \(N=360\), hits \((234,108,0)\), has \(C=-18\); whole \(N=2800\), hits \((1190,612,1712)\), \(C=714\) (raw 2142).
3. **No fictitious common support:** absolute exterior \((47,7,1663,3839)\) gives chosen \(E\) literals \((47,7,127,255)\), first two genuinely incomparable, and the second truly misses \(x,v,c\). True width 5 (antichain \(\{c,y,z,e_0,e_1\}\); chains \(a<u<x<z<t,\ b<c<e_2<e_3,\ v<y,\ \{e_0\},\{e_1\}\)), \(\Delta=9\). This *selected* true E has \((W_0,W_1,V_0,V_1)=(60,14,324,60)\): whole original \(N=6524\), hits \((2680,1248,4404)\), \(C=1808\); full ambient, including other E, has \(N=18414,C=4243\). It demonstrates the first true gate guard does not require every external to have its support. The other genuine E orders were never counted within the selected E.

Every control retains the original hit vector, and any isolated negative stopped prefix concerns this exact partition only, not an original poset conjecture counterexample. All six prefix rows, the joint actual c/y suffix counts, and the whole controls were independently reviewed. No source ledger increment.