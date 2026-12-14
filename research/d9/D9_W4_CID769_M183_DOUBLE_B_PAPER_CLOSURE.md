# Pure-paper closure of the M183 double-B chain branch

**Statement and boundary.** In the original width-four D9 085 phase-0 mode-0 cid769/r1 setting with true ten marks (0,0,1,1,7,7,23,23,39,87), true extra v-incomparable roof \(M=183\), and the actual two-B chain \(b<X_1<X_2\) incomparable to \(u\), all genuine ordinary tails of the following branch are handled. Either all ordinary points actually wait for \(X_2\), or there is one exceptional ordinary point \(C^*\parallel X_2\), actually above \(u,v\), with \(C^*\parallel X_1\) or \(X_1<C^*\). All other ordinary points wait for \(u,v,X_2\). For four inverse events \(u\prec b,v\prec u,s\prec r,9\prec z\), use the fixed coefficient vector \((8,1,1,3/20)\) if there is no \(C^*\) or it actually waits for \(z\); use \((8,1,3/10,3/20)\) if \(C^*\parallel z\). No choice depends on an extension or exterior word. Each indicated score is strictly positive in the original law.

When \(C^*\parallel z\), use the separately audited [actual M predecessor case](D9_W4_CID769_M183_CSTAR_M_WITHOUT_Z.md) and [actual omission of M](D9_W4_CID769_M183_CSTAR_OMITS_M_AND_Z.md). When \(C^*>z\), [all ordinary-first fibers](D9_W4_CID769_M183_ALL_TEN_ORDINARY_FIRST_PAPER.md) are already paper. Only special-first is shown below. This is a continuation subfamily of cid769/r1, not a source-key promotion or a width-four percentage change.

## Special-first: cut at the first true ordinary point

Keep \(B\), the set of roofs out before the first ordinary point \(O_1\), and its exact following suffix, including every late roof with its actual label and order. The full prefix and all actual tests at this cut share \(B\); \(I=D(C^*)\cap H\) and \(D(O_1)\cap H\) are contained in \(B\), where \(H=\{r,s,6,7,z,9,M\}\). If there is no ordinary point use the true endpoint with \(B=H\). Let \(m=|B|\), \(n\le m\) be the number of roofs before C*, and use the shared head formulas \(G_t(m,n),W_t(m,n)\) from [the two-omission paper proof](D9_W4_CID769_M183_CSTAR_M_Z_WITHOUT_6_9_RANK_DIFFERENCES.md#special-point-first-k0). Same-gap C* is counted before \(O_1\).

After removing \(s,z\), the roof word \(\tau\) starts with r followed by a shuffle of \(6<9,7<M\). Put \(h=\operatorname{rank}_\tau M,\ p=\operatorname{rank}_\tau9\), and \(d\) equal to the last required rank in \(I\setminus\{s,z\}\), or zero. The actual release is \(n\ge 2+\max(d,j)\), where \(j\) is the number of \(\tau\) labels before \(z\), and \(i\) before \(s\) satisfies \(0\le i\le\min(j,h-1)\). At an admitted n with \(d\le n-2\), sum the full true range \(j=0,\ldots,n-2\). The root count is
\[
T_h(n)=\sum_{a=1}^{n-1}\min(a,h)
={n\choose2}-{(n-1-h)_++1\choose2}.
\]
The J hit count is \((T_h(n)-T_h(p+1))_+\); the centered roof coefficient in units 20 is \(V=-23T_h(n)+60(n-1)+9(T_h(n)-T_h(p+1))_+\). Each n contributes \(20T_h(n)G_t+VW_t\), and increasing a real predecessor rank removes a whole initial n interval, not selective same-gap orders.

For \(2\le n\le5\), \(V\ge(n-1)(60-23n/2)>0\). Put \(\ell=m-n\). Directly expanding the binomial head expression gives
\[
G_0=(6-3n/2)\ell^2+(12+6n-3n^2/2)\ell+(-n^3+6n^2+13n-36)/2,
\quad
G_1=(-3n^2+21n-12)\ell/2+(-n^3+6n^2+19n-60)/2.
\]
Over \(0\le\ell\le7-n\), \(G_0>0\); at n5 its quadratic/linear terms together are \(3\ell(3-\ell)/2\). The four \(G_1\) slopes are 9,12,12,9, with constants -3,12,24,30. The single exception \(m=n=2,t=1\) has \(T=1,V=37,W=108\), for net \(3936\) in units 20. All early n are therefore individually positive; no capacity scan is used.

The two families are M-last (\((h,p)=(5,3),(5,4),(5,4)\)) and 9-last (\((4,5),(4,5),(3,5)\)). The summed triples \((T,J\text{ hits},V)\) are
\[
\begin{array}{c|rr}
 &\text{M-last}&\text{9-last}\\
 n=6&(45,19,36)&(40,0,-20)\\
 n=7&(60,34,6)&(51,11,6).
\end{array}
\]
At \(m=6\) a nonempty actual group is one of these two families, never both; since \(I\subseteq B\), n6 is admitted for its entire family. The two t0 scores are 39204 and 5520, and the t1 scores are 43668 and 10840, respectively, before any positive early n. At \(m=7\) both families are available in the same genuine suffix. Denote \([M\notin I],[9\notin I]\) by \(e_M,e_9\). The n6+7 scores are
\[
15624+37368e_M-5160e_9\ge10464\quad(t0), \qquad
35256+50760e_M+10800e_9\ge35256\quad(t1).
\]
This pays the only potentially negative six-roof layer in its own group. The n7 entry is always legally available in a nonempty full-roof group without moving either roof or C* across an ordinary point. All legal early n only add positive terms. This proves special-first for all ten actual ideals containing z.

## No exceptional point

Use the ordinary-first proof with \(Y=O_2\) if there are at least two actual ordinary points. Its two capacity facts (z has eight fixed incomparable labels; 9 has seven) still hold; the shared M cut tests actual suffix legality and requires no extra count for C*. With just one ordinary point, put the cut \(b=7\) at the true terminal without adding a new label. The same seven-roof \(\Phi\) sum counts its possible true positions with the same first-ordinary head formula, giving the tested common lower bound. With no ordinary points the terminal head contribution is \(20g(7)T+Z_7 V=20\cdot18\cdot111+567\cdot12=46764>0\).

Independent reviews verified the genuine prefix/suffix tests, all original multiplicities and these combinations. This removes the need for the former 60-block finite certificate in this M183 double-B branch, including its actual no-exception alternative. It does not certify the remaining cid769 branches.
