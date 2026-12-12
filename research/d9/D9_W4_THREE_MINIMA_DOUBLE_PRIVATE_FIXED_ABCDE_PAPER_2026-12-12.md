# Three true minima, two private children: b qualified, c precedes both children in the original reference

Let P be a genuine D9 poset with exactly three true minima a,b,c. Let C be the **complete** second minimal layer (delete the three minima). Assume d,e are actual elements with full strict predecessor set {a}, and \(C\setminus\uparrow b=\{d,e\}\). Fix the original reference so its restriction to these names is \(a,b,c,d,e\), naming d/e accordingly. Then those four consecutive comparisons in the **restricted original reference**, namely \(a<b,b<c,c<d,d<e\), cannot all have probability greater than \(2/3\) in the original uniform full-extension law. The proof is not a source-key claim; in the frozen 220 gate the b-qualified keys with c between or after the children need a different argument. We do not choose names by the order of a sampled extension.

## Exact retained order and the first real coordinate

Delete the five named points, and condition on a complete retained order. Fix its increasing real coordinates. Write \(A,B,C_0,D,E\) for the coordinates of the first true retained successors of a,b,c,d,e, respectively (or 1 if absent). The order-polytope domain for these five marked points is precisely
\[
a\in[0,A],\quad b\in[0,B],\quad c\in[0,C_0],\quad d\in[a,D],\quad e\in[a,E].
\]
Indeed the only induced marked relations are a<d,e, and no retained name can be a predecessor of any mark. The retained order itself is not made uniform: we integrate the displayed five-dimensional true volume. Degree nine gives \(\operatorname{rank}(B),\operatorname{rank}(C_0)\le6\) (four marked incomparable already spent), and \(\operatorname{rank}(D),\operatorname{rank}(E)\le7\). Rank 1 denotes the first real retained coordinate \(\xi\), with the usual endpoint rank \(M+1\) for 1 if M retained names.

Every retained point is above some true second-layer point, so every retained point is above at least one of b,d,e. Thus \(\min(B,D,E)=\xi\), even without information about descendants past C. Also \(A\le\min(D,E)\). If \(A>\xi\), necessarily \(B=\xi\); on the portion \(a>\xi\) the single inverse event b<a is certain. We score
\[
h=10[b<a]+6[c<b]+6[d<c]+3[e<d];
\]
that portion automatically has \(h>25/3\), so it suffices to integrate a over \([0,\xi]\) in every retained word. If there are no retained points, take all five cutoffs equal to \(\xi=1\); all following identities apply. No second layer or real cutoff is altered by this truncation of the scoring integral.

## Exact five-degree signed moment

For this section use \(C_0\) as the numerical length of c. Put \(L(T)=\int_0^\xi (T-t)^2\,dt\), and define
\[
J=\int_0^\xi(D-t)(E-t)\,dt,\quad R=\int_0^\xi t(D-t)(E-t)\,dt,\quad
K=\int_0^\xi(E-t)\big[(C_0-t)^2-(C_0-D)_+^2\big]\,dt.
\]
Let \(F_{BC}=B^2\) if \(B\le C_0\), and \(F_{BC}=2BC_0-C_0^2\) otherwise. Let \(F_{DE}=L(D)\) if \(D\le E\), and \(F_{DE}=2J-L(E)\) otherwise. Then the exact integral of \(3h-25\) over marked coordinates with \(a\le\xi\) is
\[
P=30 C_0R+9 F_{BC}J+9 B K+\tfrac92 BC_0F_{DE}-25BC_0J.
\]
For example, fixing a=t, the d<c conditional probability is \(((C_0-t)^2-(C_0-D)_+^2)/(2C_0(D-t))\), and the b<a conditional probability is t/B. Multiply all by the same true \(BC_0(D-t)(E-t)\), then integrate. For e<d, the length ratio is \((D-t)/(2(E-t))\) when \(D\le E\) and \(1-(E-t)/(2(D-t))\) otherwise. These formulas require only \(t\le\xi\le B,C_0,D,E\).

## One coefficient argument using the true maximum rank

Sort the four numeric cutoffs increasingly, breaking first ties in favor of one of B,D,E (this is always possible from \(\min(B,D,E)=\xi\)). Let \(i,j,k\) be the successive **rank gaps**. They are nonnegative integers with \(i+j+k\le6\) since every cutoff rank is at most 7. They can be zero even for different names. For the ordered simplex of the retained word, replace normalized gaps by unnormalized independent Gamma increments of shapes \(1,i,j,k\) and the leftover. A shape zero is deterministic zero. Since P is homogeneous degree five, replacing the normalization changes the expectation by a common positive factor independent of the monomials, by Gamma/Dirichlet independence. Thus we need only show its unnormalized expected value \(p(i,j,k)\) positive.

For clarity the symbolic coefficient bound is given here, including a direct way to derive each entry. In the table the columns give componentwise lower coefficients of \(p\) in the tensor Newton basis \(\binom{i}{u}\binom{j}{v}\binom{k}{w}\); constant is 110 in all four rows. Unlisted coefficients are nonnegative. Only the displayed sign-dependent cutoff orders are used; there is **no scan of the cutoffs**.
\[
\begin{array}{c|rrr|rrrr|rrrr}
\text{first cutoffs}&100&010&001&020&110&101&011&210&120&201&111\\ \hline
B&196&58&0&0&0&-1&-18&-8&-22&-4&-20\\
D,\ {\rm second}\ne C_0&124&58&0&0&-14&-10&-5&-10&-14&-14&-7\\
D,\ {\rm second}=C_0&124&28&0&-6&0&0&-3&0&0&0&0\\
E&178&82&34&0&-5&-26&-18&-10&-14&-14&-16
\end{array}
\]
Here is a fixed symbolic extraction rule, so none of the table relies on finite rank or cut signs. Write \(T_1=U_0, T_2=U_0+U_1, T_3=U_0+U_1+U_2, T_4=\sum U_j\); substitute sorted cutoffs \(B,C_0,D,E=T_{\pi(1)},\ldots,T_{\pi(4)}\). In the polynomials above use \(J=\xi DE-\xi^2(D+E)/2+\xi^3/3\), \(R=\xi^2DE/2-\xi^3(D+E)/3+\xi^4/4\), \(L(T)=\xi T^2-\xi^2 T+\xi^3/3\), and
\[
K=\xi EC_0^2-\tfrac{\xi^2}{2}(2EC_0+C_0^2)+\tfrac{\xi^3}{3}(E+2C_0)-\tfrac{\xi^4}{4}-(C_0-D)_+^2(\xi E-\xi^2/2).
\]
Then use \(E(U_0^{n_0})=n_0!\) and replace each \(U_s^{n_s}\) for \(s>0\) by \(\sum_{m=1}^{n_s}n_s!\binom{n_s-1}{m-1}\binom{k_s}{m}\) if \(n_s>0\), or 1 if \(n_s=0\). This follows directly by choosing the nonempty arguments in a weak composition counted by the rising factorial. For example the successive order \(B,C_0,D,E\) has exact coefficients \(-1,-6,-20\) on \(101,011,111\); the other order with first \(B\) and \(E\) before \(C_0,D\) gives the \(-18\) envelope on \(011\). The row groups use respectively the six orders after B, four after D with second not \(C_0\), two after \(D,C_0\), and six after E. These are arithmetic coefficients of a fixed five-point moment, not inequalities established by testing the ranks of any model.

Now verify positivity of all four envelopes by the *same* constraint \(i+j+k\le6\). Write \(s=j+k\).
- In the first row completing in j gives lower bound
\[
110+i[196-(2i-1)s]+[58-18s-i(20s+2i-14)]j+(9i+18)j^2.
\]
For i=0 it is ≥ \(110-50^2/72>0\). For integer i≥1 we have \((2i-1)s\le18\); the middle bracket is at least \(-50-88i+18i^2>-158\) by \(s\le6-i\). Thus the expression is at least \(288-158^2/108>0\).
- For D first, second not \(C_0\), arrange the row as
\[
110+i[124-(7i+3)s]+[58-i(7s-2i-1)]j-5jk.
\]
Here \((7i+3)s\le73\) and \(i(7s-2i-1)\le i(41-9i)<47\); so the bound is ≥ \(110-5\cdot 9=65\).
- For D first, second \(C_0\), the row gives \(110+124i+j(31-3s)\ge110\).
- For E first, complete in j to obtain lower bound
\[
110+i[178-(7i+19)s]+34s+[48-18s-i(16s-2i-26)]j+(9i+18)j^2.
\]
For i=0 it is ≥ \(110-60^2/72=60\). For i≥1, \((7i+19)s<133\) and the middle bracket is at least \(-60-52i+18i^2>-98\). Thus it is ≥ \(155-98^2/108>0\).

All rows therefore have a strict common sign, including ties and any endpoint rank. The true total over retained orders has \(\mathbb E h>25/3\), contradicting all four prescribed forward comparisons being strictly greater than \(2/3\). This uses the same original named edge events across the entire outer domain. Symbolic coefficient formulas verify the small sign table, while the rank variables themselves are handled by the four displayed scalar inequalities. No assertion on the c-middle or c-last induced reference is made.

## Independent review and original reference bridge

Independent review recovered the four Newton coefficient lower envelopes from the true signed polynomial. Their strict bounds on the rank simplex are (2951/54,65,110,1784/27). The outer coordinates are integrated over the full retained-order simplex, not assigned equal weight after conditioning on varying endpoints.

Under the no-balanced-pair hypothesis, the strict majority relation is transitive: two consecutive probabilities greater than 2/3 imply that the end comparison is greater than 1/3, and hence greater than 2/3 under that hypothesis. The four comparisons of the fixed induced reference are actual incomparable pairs. The same original strong orientation on each would contradict the signed moment. This does not apply to the alternative source orders with c between or after the two children.

## Authoritative data and exact join

Use pinned `research-session-20261106-0758-fathi-v22-delta9-audit.zip`, member ending `/independent-remaining-audit/minima/coverage.json`, SHA-256 `87e83f77484aa6dc6048077962394c7ab54681cc74cd2851ab945ac7207206bd`. Normalize by the published `research/d9/D9_W4_085_FORMAL_OBLIGATION_INDEX.py` on branch `research/d9-analytic-sync`: retain types with minima=3 and exposed width at most 4; let p=[0,0,0]+parents; for each original topological majority reference w, form the predecessor-mask tuple expressed in w coordinates. The raw alias is (type id, w); keep every alias.

First anti-join the old 3,207 three_minima paper keys. The five source predicates are: (i) two actual minima lie below all C; (ii) the first reference minimum a has no actual singleton-parent child; (iii) a has one singleton-parent child d and some other true minimum j precedes d in w with every other C above j; (iv) a has two actual singleton-parent children and at least one appears before the second true minimum b; (v) a true four-label antichain has, in w order, the first mark's predecessor set containing the predecessor sets of the other three. Here C is the complete actual second minimal layer, and a,b,c are the first, second and third true minima in w, not raw indices 0,1,2.

On the difference, take the actual two children d,e of a (parent mask {a}), in their order in w. Require C minus the strict upper set of b to be exactly {d,e}, with both d,e after b in w. This is the 172-key, 510-alias parent cohort. For this application add the single test that c precedes both d,e. Apply to every alias; do not rely on one representative to assert closure unless the Boolean is explicitly verified constant over all aliases.

## Exact result, no partial keys

| Scope | Normalized keys | Raw aliases | SHA-256 on sorted comma-numeric tuples, one LF per tuple |
| --- | ---: | ---: | --- |
| Two actual a-only children, b qualified | 172 | 510 | da5cee571ba1cf847e2fe0ff373ff614ad3b23a1881ec748062e94b2ae4873b2 |
| All aliases match a,b,c,d,e | 80 | 246 | c28663b6223f743df7b6388fbd37189384669a33332c73b5a35567b712161746 |
| Only some aliases match | 0 | 0 | e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 |
| No aliases match | 92 | 264 | d82108898b519172a491a3da0434c3124378b7db0842cbaea414eb36cea4684e |

The complete 80 have core sizes 5:1, 6:13, 7:66. Their native type counts by normalized key are 4:1, 14:4, 15:3, 16:3, 17:3, 44:15, 45:12, 48:12, 49:9, 50:6, 51:9, 52:3. All 80 have zero intersection with the old 3,207 on the frozen audit. Type 4 key (0,0,0,1,1) has the four aliases 01234,01243,02134,02143, all pass. Type 14 key (0,0,0,1,1,2) has aliases 012345 and 012435, both pass. Adjacent type 4 key (0,0,1,0,1) has aliases 01324,01423,02314,02413, all fail. No coverage is inferred for the separate c-only branch or the single-private-child parameter family.


The accepted disjoint source increment is 80 complete normalized keys; the denominator and the treatment of the other 92 keys do not change.
