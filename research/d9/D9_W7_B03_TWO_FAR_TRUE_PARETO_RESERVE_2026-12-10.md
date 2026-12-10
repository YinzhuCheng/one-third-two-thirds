# W7 two-far B03: a two-candidate true endpoint theorem pays all 80 keys

This is a complete paper score guard for the exact q233 B03 native set, not just one marked placement of the two far labels or an internal reverse segment. It uses the [true Pareto endpoint variant](./D9_TRUE_INTERVAL_EXTREME_ENDPOINT_PRICE_2026-12-10.md) and the disjoint-cofactor reserve first used in [B04](./D9_W7_B04_TRUE_EXTREME_COFACTOR_PAPER_2026-12-10.md). No search over real paths or real wing allocations is needed.

## Actual window family and three common templates

On the left orientation, require two actual left pure deep marks, two actual mixed marks, and three other pure marks with at least one on the right. The two deep pure left types are 20 and 20/30; 30 is unique if present. Capacity \(n_2+f_2+f_3\le2\) forces the two mixed marks to be 11 and 11/12 (21 would use an additional slot at this cap). Pure left leftovers are 10. With \(r\) pure right marks, \(r=1,2,3\), their base type is 01, at most the two deepest can become 02, and only the deepest can become 03; when \(r=3\) at least one remains 01. All real \(n_0+f_0+f_1\le2\) and true full-window uniqueness are retained in counting native keys. Proof below relaxes this last coupling among the flags in the upper price only. In q233, LLLUUU and LLULUU are the only actual outer orders.

On labels \(1,\ldots,7\) take roles: two deep pure left, two mixed, \(3-r\) pure left shallow, \(r\) pure right. Use baseline gaps listed by role here. Intervals below number integer gaps 0–6 in the chosen exterior order:
\[
\begin{array}{c|c|c|c|c}
 & 20 & 11 & 10 & 01\\
\texttt{LLLUUU}&[1,3]&[2,4]&[2,3]&[3,4]\\
\texttt{LLULUU}&[1,2]&[2,4]&2&4
\end{array}
\]
In each true order add gap0 to the second left deep name under \(x\), gap5 to the second mixed under \(u\), gap5 to the second-to-last right name under \(b\) when \(r\ge2\), gap5 to the last pure right under \(c\), and gap6 to that same last name under \(d\). A flag's support is a disjoint actual gap of that mark and weighted by that flag. In a real window \(d\le c\), and the last pure right is at least as deep as any other pure right.

## A true two-candidate endpoint price

The second deep-left role is a genuine earliest interval on the separated exterior. The actual inequality \(a_i\ge0\) makes the last pure right start last, but if all pure right marks are shallow and the second mix is 12, that mixed mark ends later than it. Replacing this by an imaginary single right anchor would be wrong. Instead, any actual path's right endpoint is coordinatewise no later than either the last pure-right interval or the second actual mixed interval: every role except possibly that mixed interval ends no later than the last pure right, and begins no later. The genuine Pareto endpoint theorem pays the needed interior-range change while moving the upper price to a suitable distinct pair. Set \(P^*(T_0)\) to the larger of the two anchored true endpoint prices for \(E=2\), \(F=7\) or \(4\), with exactly the endpoint-discount weights. In particular \(14H_0\le P^*(T_0)\) for every fixed actual path. A maximum of two sublinear anchored prices is sublinear. We use this as an algebraic price on separate cofactor pieces, not on a probability model that replaces the two real endpoint candidates by one.

Write \(Z_0,T_0\) for separated mass and moments and \(Z_+\) for the additional true mass. The common reserve, in \(13!\) units, obeys
\[
14(40Z-3H)\ \ge\
D(Z_0,Z_+,T_0):=14(40Z_0-80Z_+)-3P^*(T_0).
\]
This uses only the trivial maximal score 40 per genuine added word, without a separate choice of path in the added order. The reserve \(D\) is superadditive.

## Fixed cofactor accounting, not a test of individual profiles

For each of the three templates, form the true marked support length polynomial. Apply the factorial functional that sends \(\prod g_i^{n_i}\) to \(\prod n_i!\), and for comparisons replace the two respective length factors by the signed distinct-gap kernel. Apply \(D\) to the fixed support coefficients. The table gives the reserve at the constant term and the sum of the absolute negative coefficients; all optional monomials have coefficients between zero and one when the flags are applied. Therefore each possible real window multiset is covered by the same inequality for that template:

| Number of pure right names | Base component reserve | All optional debts | Whole family's lower bound |
|---:|---:|---:|---:|
| 1 | 13890840 | 4441656 | 9449184 |
| 2 | 12708952 | 7394608 | 5314344 |
| 3 | 13791540 | 7603398 | 6188142 |

For reproducibility, index a cofactor by the sum of its flags' bits \(x=1,u=2,b=4,c=8,d=16\). A cofactor containing both \(c,d\) vanishes because they extend the **same** real role; the flag \(b\) does not exist at \(r=1\). The individual optional debts (zero if the cofactor is positive) from the fixed factorial expressions are:

- (r=1): `1:188568, 2:183144, 3:266508, 8:718032, 9:551508, 10:352576, 11:219668, 16:718032, 17:551508, 18:546548, 19:145564`
- (r=2): `1:240736, 2:222298, 3:246752, 4:0, 5:329940, 6:324204, 7:163140, 8:539616, 9:398388, 10:324204, 11:163140, 12:738936, 13:330432, 14:363900, 15:184740, 16:539616, 17:398388, 18:388074, 19:102726, 20:804840, 21:209190, 22:301864, 23:79484`
- (r=3): `1:480768, 2:327180, 3:314256, 4:0, 5:365736, 6:344516, 7:173396, 8:577672, 9:444240, 10:344516, 11:173396, 12:643248, 13:282228, 14:350892, 15:157536, 16:577672, 17:444240, 18:387814, 19:113104, 20:617316, 21:176232, 22:239844, 23:67596`

These are fixed support monomials of three common polynomials. Their reserve inequality does not enumerate, list, or check signs of the 44 actual profiles, nor choose a path at any monomial. Direct actual named-gap accumulation independently reproduced the fixed moments but is not used to assert the universal inequality.

## Exact original key set

The three right counts give \(12,16,16\) genuine left-oriented keys by the capacity exclusions above, total 44. Physical reflection \(ab\mapsto ba\) fixes the cut q233 and reverses the same marked path; it gives 44 right-oriented keys, 8 in common, so the resulting 80 distinct keys are exactly the B03 direct set from the C01 original directory audit. Each has a shallow mark and at least two mixed marks, passes the true adjacent capacities, and is on the nonseparated cut q233. It is outside all old pure buckets (including the separated two-deep theorem), and distinct from the C01 B04 proof at q223 and q133. All 80 are therefore additional full paper keys. **Genuine q333 consequence.** The same reserve bounds the separated account by itself: its bound was obtained by subtracting the entire possible additional debt (80Z_+), so removing that charge only increases it. This is a direct consequence of the inequality, not an inference from positivity of an arbitrary pooled account. Each of the 80 multisets has a valid native separated q333 cut. Twelve have exactly two deep labels and already belong to the old separated two-deep paper theorem; the remaining 68 have at least three deep labels and are the exact C01 q333 same-law residual set. These add 68 different full native paper keys, with no new moment check. A cut with an additional nonempty physical order beyond LLULUU still needs a new budget; a particular old B03 wing geometry cannot justify treating it as empty in the complete native law.


## All other admissible cuts of the same original B03 window multisets

For a true left-oriented template the native cut condition leaves only q222, q223, q233, q333 if a left shallow 10 is present. If 10 is absent, there are three pure right marks, at least one right 01; the cuts are q133, q233, q333. The \(\{a_i,b_i\}\) constraints may exclude some of those cuts, as checked below. Physical reflection transports them to the corresponding right templates. Our common separated price stays unchanged. Only the added *actual masses* enter its budget.

The three extra words, relative to the existing one-interleaving bound, have smaller true allowed supports. For each word the following are baseline supports for roles of type \(20,11,10,01\), and the real gap additions for flags \(u,b,c,d\). Flag \(x\) always adds gap0 for its real far-left window. A blank set means no legal gap, not a virtual central point.
\[
\begin{array}{c|cccc|cccc}
 &20&11&10&01&u&b&c&d\\
\texttt{LLUULU}&[1,2]&[2,3]&2&\varnothing&\{4,5\}&5&5&6\\
\texttt{LLUUUL}&[1,2]&[2,3]&2&\varnothing&4&\varnothing&\varnothing&6\\
\texttt{LULLUU}&1&[3,4]&\varnothing&4&5&5&5&6
\end{array}
\]
These come from \(I_{ab}=[\operatorname{pos}L_{3-a},\operatorname{pos}U_{b+1}-1]\) in the *actual* word. For example, in LLUULU the mixed 12 gains both gaps 4 and 5 relative to 11, and the pure 02 can use only gap 5 rather than an imagined gap before its true lower bound.

The q223 reserve subtracts \(1120\) times the mass of LLUULU from the corresponding q233 coefficient charges. The q222 reserve subtracts the same for LLUULU and LLUUUL. The q133 reserve subtracts \(1120\) times the LULLUU mass. These updates alter **only** the true mass polynomial, not the separated matrix, endpoint price, or original path. Expand the displayed linear length supports using the same fixed gamma functional (and the same flag basis as above); deduct each optional component's negative charge at most once. The uniform lower bounds on \(14(40Z-3H)\) under these conservative envelopes are:
\[
\begin{array}{c|rrr}
r& q223&q222&q133\\
1&4268064&2110944&9449184\\
2&3409224&3409224&5314344\\
3&6188142&6188142&4832942
\end{array}
\]
Some cells simply certify a wider formal coefficient envelope than the set of native keys; only actual admissible keys are counted. As a check, the sums of all nonnegative mass coefficients for the three extra words are, by \(r=1,2,3\), \((4626,1926,0),(1701,0,0),(0,0,1290)\). The exact coefficients are obtained by the single prescribed product integral, verified independently on all true tuples against their actual endpoint positions. No extra order is treated as empty merely because a particular wing placement vanishes.

There are 216 genuine normalized B03-family keys across all these cuts and their true reflections: 80 at q233, 80 at q333, 24 at q223, 24 at q133, and four each at q222/q033. The last four cuts add 32 beyond current paper credit: 12 each at q223/q133 and four each at q222/q033. The other 24 at q223/q133 are precisely the already counted B04 keys; none of the new ones has a star/no-shallow, 00, one-deep, non-capacity, or single-mixed old-paper exit. This includes all the remaining C01 locally hit keys and eight additional original keys. Across the whole B03+reflection family the only other previously paper overlap is the separately recorded 12 two-deep q333 keys. These are native key comparisons, not counts of exterior chambers.
