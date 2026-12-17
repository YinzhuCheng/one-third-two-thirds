# The same three fixed comparisons with six or seven retained elements

## Whole mathematical theorem

Let \(a,b,u,v,c,r,s\) be a true lower ideal, with complete strict predecessor masks \((0,0,1,1,2,7,11)\) in that order. In particular \(r\) really has predecessors \(a,b,u\), not merely \(a,u\); \(s\) really has \(a,b,v\). Assume the degree of incomparability of r is at most 9. Suppose each possible **first actual exterior to this ideal** has complete predecessors containing at least one of
\[
\{a,b,c\},\qquad \{a,b,u,r\},\qquad \{a,b,v,s\}.
\tag{1}
\]
No other upper-layer restriction is used. Then in the full original law
\[
\Pr(v<u)+\Pr(c<v)+\Pr(r<c)+\Pr(b<a)>4/3.
\tag{2}
\]
The same result holds in the six-mark variant: omit s entirely from the marked ideal, retain the true first six masks \((0,0,1,1,2,7)\), require only one of the first two supports of (1), and no degree bound on r is needed. In either variant, if the authentic original entrance has \(b\) first with probability below \(1/3\), the **original literal unit triple in (2)** has sum greater than 1. There are only two true minima, a,b, by the ideal and first-exterior premises, so \(b<a\) is exactly the original b-first event. This uses one fixed original comparison, never a different pair on a different word.

## True cutoffs and finite low moments

Fix a complete genuine retained exterior order and integrate its ordered simplex. Write \(\xi\) for the first coordinate (endpoint when empty). All actually possible first supports include a,b; these marks both have the true upper cutoff \(\xi\). The first support caps c, r, or s at \(\xi\), respectively. A cap on r at \(\xi\) truly also caps u, and a cap on s at \(\xi\) caps v. Denote the original upper cutoffs for r,c by \(R,C\). Since r is incomparable to \(v,c,s\), its actual post-\(\xi\) cutoff shape is at most 6; any retained point before its true first successor spends an incomparable place. Endpoints, including empty exterior, follow the same rule.

Split low (at most \(\xi\)) from high using this actual coordinate. a,b are always low. Given a,b and the low u/v (when present), the following exact low intervals, on scaling \(\xi=1\), account for the entire genuine low law:
\[
c\in[b,1],\qquad r\in[\max(b,u),1],\qquad s\in[\max(b,v),1].
\]
Whenever r or s is low, its own true predecessors force the corresponding u or v low as appropriate. The low u,v themselves range from a to 1; any high u or v automatically satisfies its marked lower bound. High r or s attaches to u/v in its genuine upper interval if that predecessor is also high; that true tail mass is not replaced by an independent product in the proof.

Here is the exact low coefficient computation. Integrate the base a,b and any low u,v in their at most eight fixed symbolic orders: u,v (when present) follow a, and b is inserted in any base position. A low c factor is \(1-b\), a low r factor is \(1-\max(b,u)\), a low s factor is \(1-\max(b,v)\). For the corresponding comparison \(c<v\) with both low, replace c's factor by \((v-b)_+\). For \(r<c\) with both low, replace their two factors by \((1-\max(b,u))^2/2\), their true area in the low rectangle (r has the later lower endpoint). Comparisons \(b<a\) and low \(v<u\) are indicators on these known symbolic orders. For mixed low/high ordinal comparisons, use the true deterministic sign; where both compared names are high, record zero here and preserve their genuine overlap when needed. Each polynomial integral in fixed order is given by
\[
\int_{0<x_1<\cdots<x_j<1}\prod_i x_i^{p_i} dx
=\prod_{i=1}^j (p_1+\cdots+p_i+i)^{-1}.
\]
In units \(1/n_0!\) for the \(n_0\) actual low labels, the required elementary coefficients are:
\[
\begin{array}{c|rrrrr|r}
\text{actual high names}&Z_0&b<a&v<u&c<v&r<c&3\text{(hits)}-4Z_0\\\hline
\varnothing&102&36&51&30&36&51\\
s&40&15&14&18&14&23\\
r&40&15&26&12&0&-1\\
rs&20&8&10&9&0&1\\
ur&9&4&9&3&0&12\\
urs&6&3&6&3&0&12\\
vs&9&4&0&9&3&12\\
vrs&6&3&0&6&0&3\\
uvrs&3&2&0&3&0&3\\
c&22&6&11&0&22&29\\
cs&11&3&4&0&11&10\\
vcs&3&1&0&0&3&0\\
cr&11&3&7&0&0&-14\\
ucr&3&1&3&0&0&0
\end{array}
\tag{3}
\]
Zeros in comparisons of two high names in (3) deliberately omit their actual nonnegative comparison area; only the cr row will need it. The last column includes the fixed four-comparison threshold 4. To facilitate exact reproduction, in the base orders \(abuv,aubv,auvb,bauv,abvu,avbu,avub,bavu\), the all-low tuples (mass, b<a, v<u, c<v, r<c) in units \(7!\) are respectively
\[
(15,0,0,7,6),\ (12,0,0,4,6),\ (6,0,0,0,3),\ (18,18,0,10,6),\
(15,0,15,3,4),\ (12,0,12,0,4),\ (6,0,6,0,3),\ (18,18,18,6,4).
\]
For the important cr row, the low labels are a,b,u,v,s and the only interval factor is \(1-\max(b,v)\). The same base orders have masses \(1,1,1,1,2,2,1,2\) in units \(5!\), with sum 11. Restrict b<a to the two initial-b orders (mass 3), and v<u to the last four (mass 7); these give the displayed -14 without any check over actual upper tails. The same formulas with s high are exactly the low coefficients for the six-mark version after deleting s from that high-name list: the high volume of s then is simply absent.

## Three genuine first-support arguments

All calculations preserve the same centered score \(3([v<u]+[c<v]+[r<c]+[b<a])-4\). The Gamma conversion uses a common overall degree (7 for the seven-mark ideal and 6 for the six-mark ideal), so comparing its integrals is equivalent to comparing the original simplex integrals. In particular integration of the independent unit-shape \(\xi\) gap cancels each low-volume factorial in (3).

**C first.** c is truly low. In the seven-mark case the table includes every possible high pattern. All coefficients are nonnegative except r alone, which costs one, in units \(1/6!\), times its true high length \(R-\xi\). The all-low coefficient is 51, in units \(1/7!\). The actual rank bound gives a Gamma loss at most 6 against available 51; all remaining tail contributions are nonnegative even after dropping the unneeded upper comparison areas. In the six-mark case use the rows containing s with that high label deleted. Every low coefficient is nonnegative and the all-low coefficient is 23. No r bound is used there.

**R first.** r,u are truly low. Possible high patterns in the seven-mark version are s,c,cs,vs,vcs or empty. All displayed coefficients are nonnegative, with strict all-low contribution51. In the six-mark version use the s-containing alternatives, again with all-low coefficient23. Genuine high \(c<v\) comparisons can be dropped only because the table already pays without them.

**S first (seven-mark only).** v,s are truly low. If u is high then r is high and the ur/ucr rows give nonnegative signs without any high comparison. When u is low, the only potential debt has r,c both high. Put \(\rho=R-\xi,\gamma=C-\xi\). The two high names then occupy genuine independent intervals \([\xi,R]\) and \([\xi,C]\): their actual marked parents are low, and no other high mark remains in this branch. The high comparison area for \(r<c\) is \(\gamma^2/2\) when \(C\le R\) and is at least \(\gamma\rho/2\) when \(R\le C\). Thus the exact joint lower signed Gamma expression before that overlap is
\[
51+29\,\mathbb E\gamma-\mathbb E\rho-14\,\mathbb E(\gamma\rho),
\]
to which the genuine \(33\) times the true high \(r<c\) area must be added. If \(R\le C\), this gives at least \(51+29\mathbb E\gamma-\mathbb E\rho+(5/2)\mathbb E(\gamma\rho)>0\), since \(\rho\) has shape at most 6.

When \(C\le R\), let \(g,p\) be the actual shapes of \(\gamma,\rho\); \(p\le6\). Their shared true prefix gives \(\mathbb E(\gamma\rho)=g(p+1)\), and the overlap contributes \((33/2)g(g+1)\). The resulting expression is
\[
51+29g-p-14g(p+1)+\tfrac{33}{2}g(g+1)
\ \ge\
45-\tfrac{105}{2}g+\tfrac{33}{2}g^2>0.
\]
The inequality uses \(p\le6\). The last quadratic has positive minimum \(45-(105/2)^2/66>3\) over the entire real line, not just integer ranks. This retains the true \(r<c\) high area and both shared-prefix moments, instead of lower bounding each high event on its own law.

Every genuine exterior order has strict positive centered signed weight and the score is fixed globally. Summing proves (2). Authentic b-minority then gives the original unit triple bound, without any finite Bernstein coefficients.


## Original-reference and source interface

The authentic original \(\S4.2\) continuation fixes exactly two true minimal elements and gives \(P(b\prec a)=P(b\text{ first})<1/3\). Thus the original three-event inequality follows from the four-event one under its original premise. Some independent normalized recipients use different old literal weights or a different subset of comparison labels; for them this fixed set of genuine inversions excludes the same original strict majority reference. The weights of such older proofs are not claimed to be identical to the new bank.

The verified shared width-four/width-five transfer has 8 full keys/11 aliases in the six-mark gate and 29 full keys/33 aliases in the seven-mark gate, all disjoint and previously structured finite. The matched true predecessor and first exterior constraints treat omitted real marks as exterior labels, rather than imposing a false canonical exclusion on them. Full normalized delta SHA-256 `33b2f6bb497638895e9215e296ff8ea06f431b5675416b5e7c2728708cfd8bdd`; exact original aliases SHA-256 `c8a3643aca3ec29ef55a17a7df11153a36ffc14775c6b86b4f31fa95b1c5cf8f`.


## Variant: the sixth element has exactly the two minimal predecessors

This is an additional fixed weighted comparison, not a claim of original-key coverage. The marked six-point **actual lower ideal** \(a,b,u,v,c,r\) has complete strict predecessor masks \((0,0,1,1,2,3)\). In particular r needs both a,b and has no u parent. The first actual exterior point, whenever present, truly succeeds \(\{a,b,c\}\) or \(\{a,b,r\}\), the upward support family {19,35}. All remaining exterior continuation is arbitrary subject to D9. Then
\[
\Pr(v<u)+\Pr(c<v)+2\Pr(r<c)+\Pr(b<a)>5/3.
\]
Thus with native \(\Pr(b<a)<1/3\), the first three fixed inverse probabilities with weights \(1,1,2\) are \(>4/3\). On the fixed original reference 0123456 all four actual comparisons are inverse. The additional real edge is on the same original law and not a per-fiber choice.

Fix a true exterior order, and use normalized simplex coordinates, then its homogeneous exponential-gap form. The genuine first gap \(\xi\) is independent shape one before the common Gamma normalization; normalize each low area by \(\xi^{|J|}/|J|!\). In no-exterior case \(J=63\) is the only status. All other low ideals contain 19 or 35. Let \(U,V,R\) be the true respective upper caps after \(\xi\) (relative to \(\xi\)). They are actual nested prefix sums of the **same** independent post-\(\xi\) exponential gaps. On the full genuine law the centered score is \(3[v<u]+3[c<v]+6[r<c]+3[b<a]-5\).

For each low pattern, the following are its exact raw low signed counts with all-positive high-high hits temporarily omitted:
\[
\begin{array}{c|rrrrrr}
J&19&23&27&31&35&39\\\hline
N_J&0&-3&6&-19&5&11\\
J&43&47&51&55&59&63\\\hline
N_J&26&63&11&34&58&136
\end{array}
\]
For direct reproducibility: a low word orders the true base a,b,u,v (if u/v present, both after a). Insert c after b and r after both a,b if the respective mark is low; same-slot two possible orders are both counted when legal. Score a mixed comparison by the actual forced direction, and for low-low use those real placements. Equivalently for a direct elementary integral, fix the coordinates of the true low base in their ordered simplex; low \(c\) ranges over \([b,1]\), low \(r\) over \([\max(a,b),1]\). In the \(c<v\) numerator replace \(1-b\) by \((v-b)_+\) when both low; in the \(r<c\) numerator replace their product by \((1-\max(a,b))^2/2\) when both low. The two base terms are their literal signed orders. For example J23 has six low words and its old centered contribution is \(-6\), with three b<a hits, giving \(-6+9-6=-3\); J31 has twenty low words, old centered contribution \(-23\), eight b<a hits, giving \(-19\). J55 has sixteen low words, old centered contribution \(26\), eight b<a hits, giving \(34\); the all-low row has seventy words, old centered contribution \(116\), thirty b<a hits, giving \(136\). These are low-dimensional common area coefficients, not a sign test over the allowed real exterior.

In J23 only v,r are high, with independent conditional intervals from \(\xi\) to their true cutoffs, because real \(D(r)=\{a,b\}\). Its debt is \(-3VR\). J31 only r is high, yielding \(-19R\). J55 only v is high, earning \(34V\); all-low earns 136. All these use the same Gamma expression after low factorial cancellation. R has shape at most six, because three distinct actual marked points u,v,c are incomparable to r, and an exterior before its first successor is truly incomparable to r. For nested Gamma increments \(E[VR]=(k\ell+\min(k,\ell))\le7\,E[V]\), where \(k\le6\) is the shape of R and \(\ell\) that of V. Thus the aggregate fixed-exterior-order reserve is at least \(136-19\cdot6+(34-3\cdot7)E[V]=22+13E[V]>0\).

Do not apply to r with only a,u or with a,b,u because its real high cutoff budget and J23 mass then change.

## Appendix: six-point recovery with an actual independent-roof witness

This is a separate fixed two-inverse theorem, not the earlier \(Rc\) price or the seven-mark support gate above. Write
\[
 H_6=(a,b,u,v,c,R),\qquad (0,0,1,1,2,7)
\]
for a true lower ideal with the given complete predecessor masks. Assume true D9, all exterior points genuinely above \(a\), and every exterior point not above \(c\) genuinely above both \(u,v\). For a complete actual exterior word \(E\), set \(\delta_E(i j)=3N_E(i\prec j)-Z_E\), and use
\[
 Q_E=2\delta_E(vu)+\delta_E(cR).
\]
All words have original weights. The theorem is that \(Q(P)>0\) if there is **any actual exterior point incomparable with \(R\)**, with no width or strict-minority hypothesis beyond the given D9 and true support. For the original independent-roof heads below, there is a stronger statement: \(Q_E>0\) for each complete actual exterior word of the genuine eight-mark ideal.

### 1. Exact negative fibres after holding the real six-point exterior

Put \(C=h_c,V=h_v,r=h_R\), actual maximum allowed numbers of exterior labels before \(c,v,R\). Each label counted before its true first exterior successor is genuinely incomparable with it. The four head incomparables of \(c\) are \(a,u,v,R\), and those of \(v\) are \(b,u,c,R\), so \(C,V\le5\). If the first true exterior waits for \(c\) then \(C=0\); otherwise it waits for \(u,v\) and both are early, so \(C+V\le5\) (also true for an empty exterior).

After fixing true late labels and actual holes, keep each lawful same-hole order. The unit score is \(Q/3=2[vu]+[cR]-1\). Removing the possible true maximal last labels of the six-head word gives the small early-prefix table:

| Late suffix | Early word count | \(N(vu)\) | \(N(cR)\) | sum \(Q/3\) |
|---|---:|---:|---:|---:|
| empty |40|14|26|14|
| \(R\) only |20|10|20|20|
| \(c\) only |11|4|0|−3|
| \(v\) only |9|0|6|−3|

For a direct count the only maximal last labels are \(R,c,v\); splitting by them yields \(20,11,9\). The \(R\)-last word uses an unconstrained \(u,v\) exchange in the early block. With \(c\) last, for \(v\prec u\) the early ordered \(a,v,u,R\) allows four placements of \(b\) before \(R\). With \(v\) last, \(c\prec R\) occurs in the six interleavings of the actual two chains \(a<u\) and \(b<c\) followed by \(R\).

When \(C=0\), \(b,c\) are early and every word with late \(R\) gains a nonnegative \(c\prec R\) price. If \(R\) is early the only possible late label left is \(v\), since \(a,b,u\) must precede \(R\). When \(C>0\), \(a,u,v\) are early. With \(R,c\) both late, interchange \(u,v\) in the true early block, holding \(b\) and all late holes/order unchanged. No early label distinguishes \(u\) from \(v\); in particular all early \(u,v\) precede the late \(R\). Thus \(2N(vu)-Z=0\) in that actual group, and it retains only nonnegative \(N(cR)\). If \(c\) is early and \(R\) late the same pointwise nonnegativity as before holds; if \(R\) is early, only \(c\) may be late. Consequently
\[
 \frac{Q_E}{3}\ge14+20h_R-3(h_c+h_v)\ge20h_R-1 .
\]
When \(r=0\) the listed terms exhaust the word, so the first displayed lower bound is exact. The only possible negative true exterior has \(h_R=0,\ h_c+h_v=5\), and there its exact original \(Q_E=-3\).

### 2. Recover one true exterior witness, keeping the same lower law

If any exterior point is incomparable with \(R\), all such points form an exterior ideal (none can be below the marked \(R\), and being above it would propagate upward). Fix one actual minimal point \(X\) of this ideal; it is also minimal in the whole exterior. Delete \(X\) and hold all other exterior names in a complete true order \(\tau\). Its actual reinsertion places form an initial interval \(0,\ldots,L\), clipped by its first genuine exterior successor or the actual end. Every earlier label at the terminal permitted position is truly incomparable to \(X\); charging \(R\) already gives \(L\le8\). At place 0, \(X\) does not wait for \(R\), so \(h_R\ge1\) there and the bound is at least 19 in units \(Q/3\). Every other place costs at most 1. Thus the full return of the same real label pays \(\ge19-L\ge11\) in each group, and every original word has a unique shortened word and return place. The sharper \(L\le6,7\) holds when \(D(X)=13,15\) with respect to \(H_6\), since \(X\) then misses respectively \(b,c,R\) or \(c,R\) in the head.

### 3. Exact native entrance and whole eight-point original-law result

For the matched phase-0 mode-0 sources, the genuine physical nine-mark ideal is
\[
(a,b,u,v,c,R,X,Y,T),\qquad(0,0,1,1,2,7,m,15,47),\quad m=13,15.
\]
The true private ideal \(P\setminus\uparrow a=\{b<c\}\) puts all exterior points above \(a\). To justify the other assumed support, suppose some exterior point of \(H_6\) lacks \(c\) and at least one of \(u,v\) in its true predecessor set. Take a minimal such point in the exterior; the set of violators is downward closed there, so all its actual predecessors are within \(H_6\). It belongs to the complete \(K_c\). If it does not wait for \(R\), its complete mask is at most 11, and would preempt the actual 13 or 15 in the prescribed canonical \(K_c\) prefix. If it waits for \(R\), then it waits for \(u\), so it misses \(v\) and its mask is at most 39, preempting the genuine 47 after the two independent roofs. The actual \(X,Y,T\) all wait for \(u,v\), so none can be this omitted name. This argument uses the true whole canonical \(K_c\), not its exhaustion at the nine labels.

For each fixed true exterior word of \(H_8=H_6\cup\{X,Y\}\), keep the real \(T\) in that word. Insert \(Y\) into each legal position while leaving \(X\) temporarily erased. For each such actual word apply §2 to the one fixed \(X\parallel R\), whose complete predecessor set is 13 or 15 within \(H_6\). The resulting components are disjoint and exhaustive, including the lawful \(X,Y\) orders in a shared hole. No equality of their upper sets is imposed, and \(b\parallel X\) for \(m=13\) is not replaced by \(b<X\). This gives strict \(Q_E>0\) for every actual eight-point exterior. In particular the same fixed two genuine inverses are legal for the original full literals \(\texttt{012354678}\), \(\texttt{012354687}\), and \(\texttt{012354768}\); they are an alternative, not equality to those old scores.

### 4. Reproducible true controls and scope

For the two native physical heads append the same complete masks \((47,559,1855,3903,8063)\). Both models are true width-five D9, with strict original \(b\)-minority. Ideal recursion with fixed exterior order, independently cross-checked against recursion deleting actual maximal elements, gives:

| \(m\) | \(Z\) | \(N(ba)\) | \(N(vu)\) | \(N(cR)\) | \(N(Xc)\) | \(19\delta(cR)+4\delta(Xc)\) | \(Q\) |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 13 |15702|4866|6069|5106|4680|−13944|4626|
| 15 |15432|4866|5934|5052|4410|−14052|4464|

In both, the genuine \(Y\) of mask 15 misses \(c,R,X\), so the old single-designated-roof gate does not hold. Each complete model has 144 actual six-point exterior words; exactly 36 are negative, all with \((h_a,h_b,h_u,h_v,h_c,h_R)=(0,0,0,0,5,0)\). Each such group gives \((Z_E,N_E(vu),N_E(cR))=(95,34,26)\), score −3. To reproduce, enumerate all actual linear orders of the exterior induced poset; in the full-ideal recursion allow each exterior addition only when it is the next fixed name of that order, accumulating the two hit counts. The new proof does not depend on any of these enumerations.

With all exterior points above \(R\), the six-point equality \(Q_E=3(14-3(h_c+h_v))\) applies. For example append the absolute masks \((47,111,239,495,1007)\) directly to \(H_6\): there is a unique true exterior word, \(Z=95,N(ba)=30,\delta(vu)=7,\delta(cR)=-17\), so the complete \(Q=-3\) despite true D9 and strict \(b\)-minority. Another actual chain \((55,119,247,503,1015)\) gives \(h_c=0,h_v=5\), \(Z=85,N(ba)=35\), again \(Q=-3\); it is not a strict-minority example. Neither negative example refutes a balanced pair. Both mark the boundary of this fixed score without a witness.

This paper argument is the six-head short algebra plus true witness reinsertion. It has no residual external cutoff grid. The native proof-grade crosswalk, when accepted, is separate from the mathematical arbitrary-witness extension; the distinct ord1107, a different roof entry, is not covered by that intake.

## Appendix: ord1107, a structured alternative with the late \(R\) layers paid analytically

This is separate from the independent-roof paper intake above. The exact existing W5 finite singleton is cid321/r3, one-based ord1107, phase 0/mode 0 of the frozen 085 \(\texttt{two_chain}\) packet (same source packet SHA-256 \(\texttt{7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83}\)). Its true physical ideal \((a,b,u,v,c,R,X,Y,T)\) has complete masks \((0,0,1,1,2,7,13,15,39)\), and its original reference is \(\texttt{012354867}\), colex \(\texttt{[[8,1],[14,1],[16,1],[17,1]]}\). The exact typed key/group hashes are \(\texttt{bde3c281d1513ff42183c3f67741a2a0c489116502581264ebbc4123ebf519b8}\) and \(\texttt{77e7d750bd93b3249cf6f524bea3eb4392cd869a67b28a9131e239a994f82fd4}\).

Use \(\delta(xy)=3N(x\prec y)-Z\) in the true original law. The original \(J=\delta(cR)+\delta(Tc)+\delta(XT)+\delta(YX)\) is strictly positive by the route below. For the full actual canonical entrance with true width \(\le5\), a second, fixed alternative is \(J_3=5\delta(cR)+3\delta(Tc)+2\delta(XT)>0\). These are **structured finite** proofs, with two explicit early-\(R\) checks. They coexist with the previous preferred V312 proof; there is no grade change or asserted retirement of that proof. The old exact V312 binding is item 25 (one-based) of \(\texttt{ledger/LARGE34D6_AUDIT_BIND.json}\), archive SHA-256 \(\texttt{8803996e074033151e25960b4525f0670688e018d5c62299f2a9522522472340}\), member SHA-256 \(\texttt{1d8090eea02977f330360b0a0851081f93f0f48b70c13c7fe8fe88da4a3c60f5}\). It retains all nine labels, with true support gates 19/39/77/143 and \(32+40+12+12\) old branch geometries (minimum \(1417/4\) in its old units). Those 96 symbolic branches are not a comparable count of integer tests.

### B1. Actual gate and late \(R\), with no cutoff scan

All exterior points really wait for \(a\) by the native private ideal \(P\setminus\uparrow a=\{b<c\}\). Relative to a complete true exterior word the upper bounds on their latest head holes in label order are \(0,5,6,4,2,5,4,5,5\), including the actual zero cap on \(a\). If a first exterior point waits for none of \(c,R,X,Y\), it also cannot wait for \(T\); its true full mask is at most 15 and it would preempt the displayed physical 39 in the complete canonical \(K_c\). Thus \(\min(h_c,h_R,h_X,h_Y)=0\). This uses the actual original prefix inside \(K_c\), not its exhaustion. Hold the complete true exterior word and an actual late \(R\)-hole \(r\ge1\).

**True \(h_c=0\).** This means \(c\) is forced early by the first genuine exterior, not that a word with \(h_c>0\) happened to put \(c\) early. Here \(c\prec R\prec T\), and \(J_3\) is at least 5 per word. For \(J\) it remains to prove \(3N(XT)+3N(YX)-Z>0\) after summing in the true layer. Erase \(v,X,Y\) and hold every other actual name, including \(R,T,c,b\), at its position relative to the complete exterior. Restore \(v\), then \(X,Y\). Any extra \(X\) placement before \(b\) already gives \(X\prec T\), and can be paid separately with strictly positive price. The remaining placements begin after the common prerequisites \(a,b,u,v\).

If the restored \(v\prec T\) and either \(X\) or \(Y\) must precede \(T\), then the two comparisons \(XT,YX\) jointly hit at least once in every word (if only \(Y\prec T\), either \(X\prec T\) or \(Y\prec T\prec X\)). Otherwise there are \(p\ge1\) common holes before \(T\) and \(A=p+e,B=p+f\) total holes for \(X,Y\), respectively, with \(1\le e,f\le5\). The latter cap follows from the true exterior bounds and \(T\)'s positive hole, with no retained late head after \(T\) in this case. The exact counts on these common-release returns are
\[
 Z=AB+\min(A,B),\quad N(XT)=p(B+1),\quad
 N(YX)=
 \begin{cases}
 A(A+1)/2&A\le B,\\
 AB-B(B-1)/2&A>B.
 \end{cases}
\]
For \(A\le B\), the score is at least \(3p(B+1)-(B-\tfrac12)^2/6>6\). To see the strict inequality, for \(B=2,3\) use \(p\ge1\), and for \(B\ge4\) use \(B\le p+5\le6p\). For \(A>B\), the remaining term \(2AB-\tfrac32B^2+\tfrac12B\) is already positive. If \(T\prec v\), the common-release slots have \(p=0\): for \(Y\)'s remaining length \(f=1,\dots,5\), the same formula minimized over \(X\)'s length gives \(1,0,-1,-2,-3\), respectively. These lengths are distinct as the actual late \(v\) position moves over the retained exterior letters, since all remaining head points lie before \(v\) in this case. A fixed held word therefore owes at most six. Whenever such a \(T\prec v\) return exists, move \(v\) immediately before \(T\); \(D(v)=\{a\}\), \(T\) does not wait for \(v\), and the late \(X,Y\) slots of the old completion still exist after \(T\). This single legal donor of score \(>6\) is chosen in the same erased word, with no alteration of the true exterior order. The remaining possible \(v\prec T\) groups are positive.

**True \(h_c>0\).** First fix whether \(X\) is in its actual zero hole or late (which forces \(Y\) to be in its zero hole), and hold a complete delete-\(b,c\) skeleton in that branch. Restore **all** legal \(c\) positions, including ones that happen to be early, after restoring \(b\); these returns do not overlap the \(h_c=0\) case. If \(r>h_c\) then \(cR\) is automatic. In the \(X\)-early branch this and \(XT\) give \(J\ge2\); in the \(Y\)-early/X-late branch it and \(YX\) give \(J\ge2\), while \(J_3\ge5\) in either branch. Hence take \(r\le h_c\). Let \(\ell\) count the fixed bare letters before \(R\); it is at least five (the actual \(a,u,v\), an early roof, and first exterior). The true \(b\)-positions are a prefix \(j=1,\dots,B\) clipped by the first retained actual \(b\)-successor. The exact number of real \(c\)-returns between \(b\) and \(R\) in position \(j\) is \(p_b=\ell+2-j\), because \(D(c)=\{b\}\) and the true \(c\)-cap reaches \(R\)'s actual hole. Since \(B\le\ell+1\), the average is at least \(3.5\), and in particular at least 3.

With \(X\) early, \(XT\) always hits. A \(c\)-return strictly between \(R,T\) may owe, and there are at most three such places (two real exterior holes because \(r\le h_c\le2\), and at most one split by \(Y\)). Other places give \(cR\) or \(Tc\). For \(J\), each good before-\(R\) placement is worth at least 2, each bad placement costs at most 1; for \(J_3\) the bounds are 11 and 4. With \(Y\) early and \(X\) late, \(YX\) already hits for \(J\). The same payment works because there is at most one split by \(X\) instead of \(Y\). For \(J_3\), if \(XT\) hits it behaves as in the \(X\)-early payment. Otherwise \(R<T<X\) in the held word; the at most two positions between \(R,T\) cost 10 each, and \(c\) after \(T\) costs only 1. If there are two middle places, the after-\(T\) part has at most two places; if there is at most one middle place it has at most three. Moreover \(B\le4\), since \(Y\) is the fourth bare early label after \(a,u,v\) and \(b\) must precede it. Hence average \(p_b\ge\ell+2-5/2\ge9/2\), and \(5(9/2)-20-2=1/2>0\) pays even the two-middle case. Every payment is inside its own real skeleton and original \(b,c\) restoration.

### B2. The genuine first \(R\)-hole arithmetic, with or without width five

If \(R\) is in its first (zero) hole, its actual prerequisites \(a,b,u\) are also early. For the remaining caps \(C,V,X,Y,T\) use \(C\le2,X\le4,Y,T\le5,V\le\min(X,Y)\), all nonnegative integers. The two score tables use the same seven-point skeleton after removing \(c,T\):
\[
 (a,b,u,v,R,X,Y),\qquad(0,0,1,1,7,13,15).
\]
Enumerate its actual bare head orders and all weakly increasing real hole assignments, \(a,b,u,R\) in hole 0, other maxima \(V=5,X=4,Y=5\) before filtering on each real vector. Although \(V=5\) is used as a skeleton generator cap, \(v<X\) and \(X\le4\) enforce the actual smaller cap. There are 653 reusable skeleton positions. Let \(L_j=j+\#\{\text{retained marks in holes }\le j\}\), and \(b_0,R_0,X_0,Y_0\) be the zero-based positions including exterior letters. With \(P=L_C-b_0,\ A=L_T-R_0,\ I=\min(L_C,L_T)-R_0\), the true two-insertion counts are
\[
\begin{aligned}
 Z_0&=PA+I,&N(cR)&=(R_0-b_0)A,\\
 N(Tc)&=I(L_C-R_0)-\binom I2,&
 N(XT)&=P(L_T-\max(R_0,X_0))_+
       +(\min(L_T,L_C)-\max(R_0,X_0))_+,\\
 N(YX)&=[Y_0<X_0]Z_0.
\end{aligned}
\]
The common-hole terms retain both true orders; \(T\) need not wait for \(v\). Summing these head moments and independently summing the original nine-head ideal recursion after constraining the real exterior positions give identical coefficients at every one of the 1,260 first-hole parameters. The minima for \(J\) by \(C=0,1,2\), each over 420, are **558, 1149, 1719**. These figures concern the alternate finite proof actually given here, not the previous default's number of sign evaluations.

For width at most five in the true canonical entrance, exclude \(C=2,V\ge1,X,Y,T\ge2\) as follows. Take the first two genuine exterior labels \(D,E\); neither waits for \(c,X,Y,T\), and \(D\) also does not wait for \(v\). Thus \(D\)'s true mask is at most 39 and, by the native minimal 39, equals 39. If \(D\parallel E\), the true \(c,X,Y,T,D,E\) form a six-element antichain. If \(D<E\), the only possibilities for the complete \(E\)-mask are 551 and 559 (original \(T\) in physical slot 8, \(D\) in slot 9). Use the alternative legal complete naming with \(D\) in slot 8, \(T\) in slot 9. They both have exactly 39 as full predecessors; the \(E\)-mask becomes 295 or 303, lexicographically smaller, without exchanging any physical relations. These are the only two extra \(K_c\) labels possible under D9 because \(c\) already has seven head incomparables. Both cases are impossible at the true width/canonical gate. This rules out exactly 128 of the residual cap vectors. The other \(420,420,292\) vectors have \(J_3\) minima **1830, 1282, 2030**. Thus the alternative has 1,132 load-bearing parameters even after eliminating \(YX\); it is not a paper upgrade.

### B3. Actual controls and the no-transfer boundary

A true width-six D9 failure of \(J_3\) with this physical head is obtained by appending \((39,39,1847,3903)\). The original \((Z,N(ba))=(37704,12300)\), with centered vector \((\delta(cR),\delta(Tc),\delta(XT),\delta(YX))=(-3072,1536,2418,18132)\), gives \(J_3=-5916\) but \(J=19014\). This is not a width-five native application.

For the distinct head with \(D(X)=D(Y)=15\), append \((47,559,1599,3903,7999)\), \((39,831,1983,4031,8127)\), or \((39,815,1855,3903,7999)\) in three separate complete true models. All are width five, D9, and strict \(b\)-minority. Original-law centered vectors are respectively \((396,-4662,5661,11700)\), \((780,-390,-1068,7728)\), and \((-972,4176,-3861,7542)\). Their positive integer combination with weights \(30,29,36\) is \((-492,-834,-138,846624)\). It forbids any common nonzero nonnegative price on just the first three directions there; it is not one failed poset or a balanced-pair obstruction. Thus neither alternative pricing nor grade is transferred to the double-15 head.

## Native ord1107: exact reuse of the six-label paper selector

For the single W5 \(\texttt{two\_chain}\) key and original alias in the appendix, keep the complete true nine-mark ideal and the actual \(\texttt{012354867}\) reference. The physical \(X,Y\) of masks 13 and 15 wait for \(v\); the physical \(T\) of mask 39 waits for \(R\). Keep all three as actual exterior points of \(H_6=(a,b,u,v,c,R)\) and leave them in the full original law.

If any exterior point misses all of \(c,R,v\), take a minimal such actual point. Every exterior predecessor would likewise miss all three, so its complete predecessor set lies in \(\{a,b,u\}\), of mask at most 7. It is in the whole original \(K_c=P\setminus U(c)\) and is available immediately after the first six labels. It would preempt the actual physical next mask 13 in that true canonical \(K_c\). Therefore every exterior point waits for \(c,R\), or \(v\) as required by the [already signed six-label selector](https://github.com/YinzhuCheng/one-third-two-thirds/blob/be39b98411aefa463715660922d477805915d352/research/d9/D9_W4_W13_DUPLICATE_ROOTS_FIXED_SYMMETRIC_COMPARISONS_PAPER.md#L232-L288). This does not treat a projected ideal as a canonical prefix or exhaust the whole \(K_c\).

The original reference places raw \(2\prec_T3\prec_T5\prec_T4\). Thus \(vu,Rv,cR\) are all genuine reverse comparisons of the original obligation. The selector fixes the score for the whole poset: if some actual exterior point misses both \(R,v\), use \(\delta(cR)>0\); otherwise \(2\delta(vu)+\delta(Rv)\ge0\). The weak inequality suffices to rule out both inverse probabilities being strictly below \(1/3\). No strict \(ba\)-minority or cutoff scan is used, and this is a legal replacement rather than equality with \(J\) or \(J_3\).

Precisely this W5 obligation can therefore use paper instead of its V312 finite source; the earlier two finite alternatives above remain as independent results, not part of the new proof. The previously accepted r1/r7 keys are distinct, and no neighboring key or W4 proof grade is changed.
