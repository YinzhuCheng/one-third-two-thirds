# One real center, width six, all other depths at most two

Take a true separated width-six window model with one actual 00. Require all five other true windows to have \(a+b\le2\), so they belong to \(10,01,11,20,02\). On every fixed original path with weights \(5,6,6,6,5\),
\[
 H/Z\le 167/18<28/3 .
\]
The proof uses no cut, profile, or path sign search.

Use the actual 00 as a comparison potential \(d_i\) and the anchored residual \(E_{ij}\) as in the [genuine-center beta theorem](./D9_TRUE_CENTRAL_ANCHOR_TOPOLOGY_THEOREM_W6_W10_2026-12-10.md). Its gap exchange identity for \(p=1\) gives \(|d_i|\le1/2\), and \(d_{00}=0\). The same oscillator-free pair proof used at two real centers works with \(p=1\): the both-outside selected mass from sets of sizes \(a,b\), with distinct selected gaps, satisfies
\[
 C/Z\le ab/(ab+2(a+b)+6).
\]
Indeed one c/g beta transfer gives \(2B_{gh}\le A_g,A_h\), while transferring the other gives \(3A_g\le D\). The true mass includes \(D\), every occurrence of a one-outside term, and \(C\). The actual row degrees in that chosen pair set then give the displayed bound. Thus every residual is at most \(2/9\). An edge involving a true depth-one mark has absolute residual at most \(1/7\). The same \(1/7\) bound applies if an endpoint is 11: its residual versus 11 is zero; against 20 or 02, the shared same-wing portion cancels by true exchange, leaving two opposite signed pieces each with at most two first slots and one second slot. Center incidences have zero residual.

If the actual center is at one endpoint, the telescoping potential costs at most \(7/2\), and the residual edges weigh at most \(23\); total at most \(155/18\). If the actual center is second or penultimate, the true inner potential term has one zero, giving cost at most \(11/2\), while residual weights total at most \(17\). This yields \(167/18\).

It remains to place the actual center in position 3 or 4. The potential costs at most six and the residual edges form a two-name segment and a three-name segment, with total weights \(5+6+5=16\).
- If a true depth-one or 11 mark occurs, it is incident with at least one of these residual edges, of weight at least five. Its reduced charge yields \(6+16(2/9)-5(2/9-1/7)=577/63\).
- Otherwise all five remaining marks have type 20 or 02. In the three-name segment a same-type edge has zero residual. If both edges are different-type, their actual signed residuals are opposite and equal in magnitude by exchange of the genuinely equal-type first and last marks of that segment. Thus that segment contributes at most \(6(2/9)\), and the two-name segment at most \(5(2/9)\). This gives \(76/9\).

This proves the uniform bound while preserving the same original path and all factor weights, including where its true in-gap ordering cancels.

There are \(\binom95=126\) genuine native q4444 multisets with exactly this one center and five listed depth-at-most-two types. Of these, 21 with no deep, 30 with one deep, and 30 with two deep were already in older shallow/deep paper buckets. The remaining **45** are new, disjoint from the real two-or-more-center proof and the single-center both-pure-depth-at-least-three family. The count is not an ingredient of the sign proof.
