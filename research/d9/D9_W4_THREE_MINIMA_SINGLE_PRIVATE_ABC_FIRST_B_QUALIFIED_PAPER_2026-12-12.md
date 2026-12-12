# Single actual a-private child, b qualified, a,b,c first in the marked reference

Let P have genuine maximum incomparability degree at most nine, with exactly three minimal elements a,b,c, and let \(\mathcal C=\min(P\setminus\{a,b,c\})\) be its complete true second layer. Suppose \(\mathcal C\setminus\uparrow b=\{d,e\}\), with d having actual strict predecessor set \(\{a\}\) and e having actual strict predecessor set \(\{c\}\) or \(\{a,c\}\). Assume the fixed original reference puts a,b,c in that order before both d,e. No assumed order of d versus e is needed. In the full original uniform extension law we prove
\[
3\Pr(b\prec a)+2\Pr(c\prec b)+\Pr(d\prec c)>2.
\]
Thus these three prescribed forward comparisons cannot all be strictly >2/3. If e lies between c and d in the reference, c→d still names the same original comparison. Under the global no-balanced-pair hypothesis the strict >2/3 majority tournament is transitive: three cyclic edges would have expected total >2 whereas a total order satisfies at most two. Thus the fixed strong ordering legitimately supplies c→d without requiring that it be literally consecutive. This is not a change of reference, and no source join is done here.

## True conditional geometry and safe truncation of a

Remove the five names, retaining each complete exterior order with its own true weight. Let their actual first retained-successor cutoffs be \(A,B,C,D,E\), or 1 for an absent successor; let \(\xi\) be the first true retained coordinate (1 if none). All cutoffs are ≥\(\xi\). There are no retained predecessors of these marks. The joint domain is \(a\in[0,A],b\in[0,B],c\in[0,C],d\in[a,D]\), with \(e\in[c,E]\) in the private case and \(e\in[\max(a,c),E]\) in the shared case. Always \(A\le D,\ C\le E\); shared also \(A\le E\). By completeness of \(\mathcal C\), each actual retained point is above at least one of b,d,e, so
\[
\min(B,D,E)=\xi.
\]
The actual ranks of B,C,D,E are at most \(6,7,7,7\) in the c-private case and \(6,7,7,8\) shared, counting their already used marked incomparabilities. These bounds include the true endpoint 1 with rank \(M+1\) for M retained points.

The piece \(a>\xi\) is already solvent in the same three-edge score. If \(B=\xi\), then the inverse b<a alone contributes 3. Otherwise, if this piece is nonempty then \(D\ge A>\xi\) forces \(E=\xi\). This cannot occur in the shared case, and in the private case \(C=E=\xi\). On this piece, conditional on a and the exterior, d<c is false, b uniform on \([0,B]\), and c has density proportional to \(\xi-c\) (true e insertion), hence \(\Pr(c<b)=1-\xi/(3B)\). As \(a>\xi\), the conditional score is at least \(3\xi/B+2(1-\xi/(3B))>2\). We may therefore prove signed positivity on \(a\le\xi\) and add the literal complement; no true mass is retitled as an independent distribution.

## Same signed integral for both types; only one correction

Write \(\epsilon=0\) for private e and 1 for shared. Put \(t=a\le\xi\) and define
\[
\begin{aligned}
V&=EC-C^2/2,\qquad
G(u)=(E-C)u^2/2+u^3/6,\\
F&=EC^2/2-C^3/3-G((C-B)_+),\\
Q&=\int_0^\xi [G(C-t)-G((C-D)_+)]\,dt,\quad
J_0=D\xi-\xi^2/2,\quad J_1=D\xi^2/2-\xi^3/3.
\end{aligned}
\]
The exact raw signed integral of \(3[b<a]+2[c<b]+[d<c]-2\) over \(a\le\xi\) is
\[
P_\epsilon=3VJ_1-2FJ_0+BQ-\frac76\epsilon\left(D\xi^4/4-\xi^5/5\right).
\tag{1}
\]
To see the correction directly, integrate b over its actual interval: the first inverted event gives t, and \(2[c<b]-2=-2[b<c]\) gives \(-2\min(c,B)\). In the private case integrating e at fixed c gives E−c. The shared case removes precisely \((t-c)_+\) from that factor. It removes \(t^2/2\) from the integrated c mass and \(t^3/6\) from the c-weighted \(\min(c,B)\) term, since \(c<t\le B\) throughout the removed triangle. Where this removal occurs d<c is impossible (d≥t). The resulting signed correction is exactly \(-\frac76\int_0^\xi(D-t)t^3dt\), included once in (1). This uses the genuine full shared mass in its own calculation; it is not a comparison of independently normalized diagrams. It shows that it suffices to prove positivity of the shared-sign polynomial at any cutoff profile allowed after this true truncation, allowing E rank eight, which also contains all private truncation profiles.

## Three short rank envelopes

Use unnormalized independent Gamma spacings in the retained ordered simplex. The homogeneous degree-five raw polynomial changes by the common positive fifth radial moment factor. The first spacing has shape one, successive positive or zero rank gaps \(i,j,k\) with sum at most 7. If B or D is earliest, start with that role at \(\xi\) and order the other three preserving C≤E; in ties choose either of those first when possible. If neither B nor D is earliest, \(C=E=\xi\), so coalesce C,E and order B,D after them.

The following are componentwise lower product-Newton coefficients for \(P_1\) after taking the Gamma moments; all unlisted coefficients are nonnegative:
\[
\begin{array}{c|rrrrrrrrr}
 &000&100&010&001&111&120&201&210&300\\\hline
B\text{ first}&8&12&4&3&-1&-2&-1&-1&-1\\
D\text{ first}&8&8&4&1&-1&-1&0&0&0
\end{array}
\]
In the coalesced \(C=E\) case both role orders give constant 8 and coefficients \(4\) and \(1\) or \(3\) on the successive two gaps, with every other coefficient zero. For hand extraction, replace each cutoff in (1) by its partial sum of \(U_0,U_1,\ldots\) according to the cutoff roles, \(\xi=U_0\), and
\[
Q=\frac{E-C}{2}\left(C^2\xi-C\xi^2+\xi^3/3\right)
 +\frac16\left(C^3\xi-\tfrac32 C^2\xi^2+C\xi^3-\xi^4/4\right)-\xi G((C-D)_+).
\]
Use \(U_0^r\mapsto r!\); for \(\ell>0\) replace \(U_\ell^r\) by \(\sum_{m=1}^r r!\binom{r-1}{m-1}\binom{g_\ell}{m}\) if r>0, or 1 if r=0, the exact Gamma rising factorial. The first two rows use exactly the three orders each of the two roles C<E interleaved with the remaining role; the last uses the two orders of B,D. This is one joint symbolic degree-five moment, not a scan of actual cutoff vectors or original posets. As a check the all-cutoffs-tied values are 8 in the shared case and 15 private.

For B-first put \(s=j+k\). The row yields
\[
8+12i+3s-\tfrac12i(i-1)s-\binom i3+j(1-i(s-1)).
\]
It is positive if \(i=0\). For s=0 or1, use \(\binom i3\le5i\) (i≤7) and \(i(i-1)/2\le 3i\). If i≥1 and s≥2, the last coefficient is nonpositive, so replacing j by s yields the lower function
\[
G(i,s)=8+12i+4s-is(s-1)-\tfrac12i(i-1)s-\binom i3.
\]
This is concave in s, so it suffices to use the two actual budget endpoints s=2 or \(7-i\). At s=2 it is \(16+11i-i^2-\binom i3\ge16\) for i≤5, using \(\binom i3\le2i\). At the upper endpoint put \(z=i-2\in[-1,3]\): it is \(7-5z/6+z^2(11/2-2z/3)>0\).

For D-first the lower bound is \(8+8i+4j+k-i(jk+\binom j2)\). Since \(jk+\binom j2\le\binom{j+k}{2}\), it pays whenever \(s=j+k\le4\); if s=5, i≤2 and \(8+8i-10i\ge4\); if s=6, i≤1 and \(8+8i-15i\ge1\); if s=7 then i=0. The coalesced last case is immediately positive.

Thus the true truncated integral pays in every exterior word, plus the true nonnegative complementary region. Summation under the actual outer orders gives the fixed three-edge strict inequality. The proof does not use any comparison between d and e, works for either genuine e predecessor set, and does not handle a different original restriction with d before c.

## Independent review and original source alignment

The full actual late-a region is retained. In the shared-parent e case, the removed integration triangle has no contribution to the actual inverse d<c; its signed effect is computed under the same true measure rather than paying a pointwise absolute difference. Independent review reproduced the three strict fixed-degree Newton lower envelopes and their true rank-domain bounds, without testing individual actual retained orders as signs.

Freeze the same actual component `minima/coverage.json`, SHA-256 `87e83f77484aa6dc6048077962394c7ab54681cc74cd2851ab945ac7207206bd`, and normalize as in the [double-private c-first proof](D9_W4_THREE_MINIMA_DOUBLE_PRIVATE_FIXED_ABCDE_PAPER_2026-12-12.md). The existing true single-private 666-key two-blocker difference is filtered by actual b qualification and c before both d and e in the fixed reference. Both actual e predecessor types and both actual d/e orders are covered. This has exactly 376 complete keys and 824 raw aliases (188 keys per d/e order, 188 per e-parent type), no partial keys, and zero intersection with previous original paper scopes. Sorted normalized comma-numeric LF digest `7c1251c2ab556f5a6de38d1aabcbdd6900790d14428fbfc4137a1ccd920964de`. It includes 184 exclusively b-qualified and 192 dual-qualified keys. The separate d-before-c group and the exclusively c-qualified single-private group are not credited.
