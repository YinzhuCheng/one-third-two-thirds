# C77 r8: true double-zero windows replace the width-four antichain gate

Let \(P\) satisfy D9 and have the named true lower ideal
\[
(a,b,u,v,r_0,r_1,r_2,E,X),\qquad (0,0,1,1,7,7,7,23,39).
\]
As in the native mode-0 entrance, name the full \(K_v=P\setminus U_{\rm strict}(v)\) by a complete lexicographically least topological predecessor-mask sequence after fixing its initial four names. The displayed nine entries are the start of that sequence, not necessarily all of it. For the literal \(\texttt{012354867}\) the frozen unit bank \(\texttt{[[5,1],[15,2]]}\) is \(S=\delta(53)+2\delta(68)\), where \(\delta(ij)=3N(i\prec j)-Z\) uses the uniform law on all original extensions. The true r8 continuation satisfies \(S>0\), in particular at width five.

The following argument supplements the [original r8 width-four paper](D9_W4_NATIVE_498_R8_SHARED_PRIVATE_SLOT_GUARD.md). Use the symbolic supplements there, not its historical finite table. Fix a true exterior word; \(h_i\) is its genuine upper gap for label \(i\). Put \(e=h_6,d=h_8\). If \(e\le d\), the word swap puts 6 before 8, since 6 has the smaller predecessor set and 8 remains within its true upper bound; it preserves the other event. If \(d=0<e\), use the old zero-right-cap paper calculation. If \(0<d<e\) and either \(h_3=0\) or \(h_7=0\), the old positive-cap paper calculation already applies. The antichain gate was used to remove exactly the remaining case \(h_3,h_7>0,\ 0<d<e\).

## The actual first exterior point has mask 55

In that remaining case, the first actual exterior point \(F\) has no exterior predecessor; by the positive caps its full predecessors are contained in \(\{0,1,2,4,5\}\), and it belongs to \(K_v\). If it waits for neither root \(4,5\), its complete mask is at most 7 and it can take the eighth name in place of \(E\) of mask 23. If it waits only for root 4, its complete mask is 23, and after the first eight names it can replace the displayed mask 39. If it waits only for root 5, it has exactly the same complete predecessors as physical \(X\). Instead keep \(0123\), name the physical roots in order \(5,4,6\), then choose physical \(X,F\). The masks of the roots stay \(7,7,7\), and the next two masks become \(23,23\) rather than \(23,39\). Each proposed prefix consists of legal choices in the same full canonical domain and can be extended there. In every case it contradicts minimality. Therefore \(F\) waits for both roots; it has mask 55 and \(h_4=h_5=0\). We did not identify the first exterior point of this true exterior word with the tenth canonical name.

## One bound for every true late slot of label 7

Hold the true exterior word, the genuine gap \(g\) of 7, and the relative order of \(4,5,7\), omitting \(3,6,8\) for now. The base \(012\) is all in gap zero because label 5 is there. Let \(A,B\) be one plus the number of zero-gap marked labels among \(4,7\) before and after 5 respectively. Then \(A+B\ge3\) because 4 is in gap zero. The private-before, shared, and private-after hole counts of 6 relative to the true window for 8 are
\[
A,\quad Q=B+d+[1\le g\le d],\quad R=e-d+[d<g\le e].
\]
In particular \(Q\ge1\). By D9, 6 has exterior incomparable budget at most four (it has five marked incomparables). Therefore \(R\le5-d\le4\).

For any such actual stem with 3 restored, let the three hole counts be \(p,q,r\). The divided score is
\[
q(p-r)+[5<3]q(p+q+r+1).
\]
The first identity counts shared orders with both same-hole labelled orders, so equal-slot ties are not silently discarded. In the true early restores of 3, the three base orders \(012,021,102\) give five choices before the latest base label, \(3A\) choices after the base but before 5, and \(3B\) choices after 5. In these three cases the first and second hole counts change by \((0,0),(1,0),(0,1)\), respectively. Consequently the entire early contribution is
\[
F=5Q(A-R)+3AQ(A+1-R)+3B(Q+1)(2A+Q+2).
\]
It decreases with \(R\). Substitute \(R=4\) and retain the actual \(Q\). If \(A=1\), \(B\ge2\), so replacing \(B\) in the positive last term by 2 gives \(F\ge6Q^2+9Q+24>0\). If \(A\ge2\), replace \(B\) in that term by 1; at fixed \(Q\) the resulting expression is increasing for \(A\ge2\), and at \(A=2\) it is \(3Q^2+5Q+18>0\). These inequalities keep all the actual \(g\)-dependent late debt in \(R\). In each late restore of 3, \(5<3\), so the formula with the actual new holes becomes \(q(2p+q+1)\ge0\), strictly positive for nonempty restorations. There is no payment across different words, different slots of 7, or different references.

With the three earlier disjoint branches this gives the full original r8 score. The only numerical bound needed in the new window argument is \(R\le4\); one cannot substitute the zero-window argument for the width bound on unrelated genuine exterior configurations.

## Scope and examples

The mathematical transfer follows the external return supplied by the project owner; the new inequalities and the canonical admissibility were independently checked here. The original score is retained, not replaced by an arbitrary balanced pair. The two exact diagnostic tails \((55,11,831)\) and \((55,11,1035,831)\) give, respectively, \((Z,N(ba),N(uv),S)=(21360,6336,16215,7143)\) and \((82269,23895,57132,93897)\); both keep the native source gate and are genuinely outside the old width-four antichain inference. They are not a sign certificate. Whole-key accounting is separate.

## Exact width-five source receipt

Independent full 085 replay, phase 0/mode 0, confirms **one normalized obligation and its only complete alias cid499/r8**. Physical prefix `(0,0,1,1,7,7,7,23,39)`, literal `012354867`, bank `[[5,1],[15,2]]`, normalized tag `('v_first',(0,(0,1,2,3),(0,0,1,1,7,7,23,7,39),0))`. Tagged/grouped SHA-256 `20b3d2591eb5761376f870ac1fdff581eed8aa497b65897f0ab5da79b8afd80e` / `971e84c9b07fc20b89cebedf0e5899df138d387cb1302c8102a357f28eefe13e`. True direction 5<3 has weight one, 6<8 weight two.

The active predecessor ledger blob `94bbf9c4acaf790e4150146e09221a20266b6e3f` classifies the key U. Full 622/702/834 manifests give zero normalized and raw intersections. The earlier C77 r2/r4/r5/r6/r11 have distinct tags; the subsequent #107 is a `two_chain` obligation. Audit of earlier published gate transfers and exact accepted references finds no P or F match. The original raw row SHA-256 `ecb57d902cb249bc3cf7981811d20f473d2476a5f67d5410d388b9ee1e2ca3e8` does have a whole-proof match in the separately archived and independently verified 3466 hybrid, with genuine finite subdivision and crop signs. This was not an active F grade; the exact current transition is U→P, not F→P.
