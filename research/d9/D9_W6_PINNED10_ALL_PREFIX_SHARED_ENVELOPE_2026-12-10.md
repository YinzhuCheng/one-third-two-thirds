# W6 pinned 10: all five true prefixes share one slot envelope

**Status.** An independently checked common finite arithmetic guard for all cuts of the specified fixed-path sector. This is not yet zero-table and not a claim about paths with a differently placed 10. The earlier first-crossing separate ratio is no longer a dependency for the aggregated prefix sign.

True windows are \(ab=[L_{4-a},U_{b+1}]\), \(a+b\le4\), with unique extreme types. The fixed score path is \(40\to10\to v_3\to v_4\to v_5\to04\), edge weights \((5,6,6,6,5)\), and none of \(v_3,v_4,v_5\) is \(00,01,02,03\). Since 40 and 04 cannot recur, each of these three labels has \(1\le a\le3\). The genuine 10 forces \(L_3<U_1\). All allowed outer orders are a prefix of the five \(\omega_j=\texttt{LLL}U^jLU^{4-j}\), \(j=0,\ldots,4\). In fact the first upper bound asking for all four left labels disallows exactly the later positions of \(L_4\); all smaller lower-chain requirements already hold.

## Genuine slot labels and integer score

In order \(j\) the allowed gap \(g\) for \(ab\) is determined by \(\#L\text{ before }g\ge4-a\) and \(\#U\text{ before }g\le b\). In particular the two end masks and the fixed 10 mask are
\[
 P_0=[0,4],\ P_{j>0}=[0,3],\quad Q_0=\{3,4\},\ Q_{j>0}=\{3\},\quad T_j=[4+j,8].
\]
For the other three windows put \(u_j(b)=4+b-[b<j]\). Six disjoint named slot groups are \(S_0^j=Q_j,\ S_1^j=\{2\},\ S_2^j=\{1\}\) and \(S_{2+t}^j=[u_j(t-1)+1,u_j(t)]\) for \(1\le t\le3\). The actual label set \(E(ab)\) consists of 0, the first \(a-1\) left groups and the first \(b\) right groups. It is independent of \(j\) and has at most three optional labels. The maximal optional lists are \(\{3,4,5\},\{1,3,4\},\{1,2,3\}\), coming from (1,3), (2,2), (3,1); those lists are used as lower-envelope relaxations, even if additional capacities would exclude one.

Write \(C_{\alpha\beta\gamma}^k\) for the sum through \(\omega_k\) with the three intervening labels in the indicated groups. For a tuple \(g=(p,q,x,y,z,t)\) its exact signed contribution is \(\prod_h n_h!(28-3\sum_i w_i\operatorname{sgn}(g_{i+1}-g_i))\). Parts are disjoint in each actual outer word, and the same vector in more than one outer word genuinely occurs more than once. In the submitted closed formula, the extra intersection of the two end factors is exactly their shared gap 4 in order zero. This arises on integrating \(y_p y_t\) after the central 10 and the three intervening labels were fixed, so the same-slot correction is required; the formula does not double-pay a release.

Independently calculating by direct true factorial weights, without the submitted insert-order formula, recovers the five lower bounds \(101160,77372,51014,31334,26100\). For each \(k\) these use \(C^k_{0\beta0}\) plus all optional negative outer-column entries at that \(\beta\), then the three most negative optional middle slots. Keeping the actual three maximal middle masks alone slightly improves the first two nontrivial prefix bounds to \(78518,51570\).

## New: a single envelope proves every prefix at once

Define \(D_{\alpha\beta\gamma}=\min_{0\le k\le4}C_{\alpha\beta\gamma}^k\), the **block-wise** common lower envelope after summing each actual prefix. Its sums over each true product of window labels lower-bound every prefix simultaneously; this is not selecting a prefix adaptively for the claimed original score.

Using the previous over-relaxation, the six lower coefficients (central plus optional middle groups) are
\[
 (88350,\,-20578,\,-22158,\,-25720,\,-31870,\,-31240).
\]
They give only \(-480\) under the three optional middle labels, so cannot prove the claim. The fix is already in the true model: \(v_3\), too, may use at most three optional groups. At \(\beta=0\) the optional negative row totals of \(v_3\) are \((-2010,-2010,-3120,-2550,-3120)\). Restoring the cap drops at least 4020 of the bogus debt, proving a uniform \(3540\) even if the other \(\beta\) rows are left unchanged.

More precisely let
\[
r_\alpha(\beta)=\sum_{\gamma:\,(\alpha,\gamma)\ne(0,0)}\min(0,D_{\alpha\beta\gamma}).
\]
For each middle slot \(\beta\) keep \(r_0(\beta)\) and the minimum sum over the three *actual maximal* lists of \(v_3\) above. The resulting six coefficients are
\[
 (92370,\,-12678,\,-22158,\,-25180,\,-31870,\,-31240).
\]
Together with the middle-window capacity they give a single common lower bound \(4080>0\) on **all** five real prefixes. The original per-prefix bounds are sharper; this alternative is a smaller common sign target. Neither version uses depth-three adjacent capacities or individual complete-path sign tests. The arithmetic remains proof-bearing; the value \(-480\) is merely a failure of the over-relaxed block envelope, not a real prefix.

## Coverage audit

This closes all legal cuts for **this fixed path** and middle-window family. To claim a whole original normalization key covered under this argument, prove the original fixed majority path has this order or separately cover every remaining admitted path shape. There is no new strict table-free credit from the common envelope alone. A good further target is proving the small block debt inequality after restoring the real \(v_3\) cap, not solving five different prefix problems.
