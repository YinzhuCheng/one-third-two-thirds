# Three fixed unit comparisons with a genuine third first-exterior support

## Theorem

Keep the actual marked lower ideal \((a,b,u,v,c,r,S)\) with complete strict predecessor masks
\[
(0,0,1,1,2,5,11).
\]
In particular \(r\) waits for \(a,u\), and \(S\) waits for \(a,b,v\). Assume D9, every actual exterior point is above \(a\), and every actual exterior is above at least one of \(c,r,S\). Use the original uniform linear-extension law. Then
\[
\Pr(v\prec u)+\Pr(c\prec v)+\Pr(r\prec c)>1.
\]
The labels and comparisons do not depend on the exterior order. There is no ambient width restriction in the signed count once the true hypotheses hold.

## Exact signed count in a fixed genuine exterior word

Use the per-extension score \(3([v\prec u]+[c\prec v]+[r\prec c])-3\). If it is negative none of the inverse events occurs, so the original extension has \(u\prec v\prec c\prec r\). Retain all extensions in the initial domains below, chosen by the first true exterior point, with priority in the given order. Outside them the score is nonnegative.

1. First exterior succeeds \(r\): retain the prefix requiring all six marks \(a,b,u,v,c,r\) before it (mask 63). The extra requirements on losing words follow from \(u\prec v\prec c\prec r\) and \(b<c\).
2. Otherwise first exterior succeeds \(c\): require \(a,b,u,v,c\) before it (mask 31), again using the losing order and the true \(a\) relation.
3. Otherwise first exterior succeeds \(S\): require \(a,b,u,v,S\) before it (mask 79). The only added condition is \(u\), forced in losing extensions by \(u\prec v\).

Write \(r,c,s\) for the actual number of positive late gaps available to the corresponding marks (\(s\) here measures \(S\)'s gap availability). A genuine further predecessor of the first exterior has zero late gaps. For a recorded order \(xy\) of two late labels, let \(W_{xy}\) count their weak increasing allowed positive gap pairs, retaining the stated literal order at a common gap. Their actual lower constraints are already in the initial block. Thus \(W_{xy}+W_{yx}=xy+\min(x,y)\).

For each allowed late suffix in the three domains, append its fixed label order to every legal initial marked order and sum the score. The nonzero coefficients are:
\[
\begin{array}{c|r|l|l}
\text{mask}&\text{empty}&\text{one late}&\text{two late}\\
63&54&S:24&\\
31&54&S:24,\ r:-6&rS:-3,\ Sr:-3\\
79&54&r:-6,\ c:36&cr:-12,\ rc:21 .
\end{array}
\]
These fixed core coefficients follow, for example, by adding each actual last maximal mark to an initial order and adding three for every now-decided inverse hit, with terminal threshold three per order. This is arithmetic on the single seven-label ideal, not a profile sign check.

The first row gives at least 54. The second equals \(54-6r+24s-3(rs+\min(r,s))\), at least \(24+6s\), since \(r\) is genuinely incomparable with the four marks \(b,v,c,S\), hence \(r\le5\).

For the last row, if \(c\ge r\) then \(W_{rc}\ge W_{cr}\), so the score is at least \(54-6r\ge24\). If \(c\le r\), it is exactly
\[
54-6r+c\bigl(40.5+16.5c-12r\bigr).
\]
For integer \(c\ge2\), the last bracket is positive using \(r\le5\). At \(c=1\) the correction is at least \(-3\); at \(c=0\) it vanishes. The whole fixed-word signed count is therefore at least 21, even without the nonnegative omitted extensions. Every genuine exterior order retains its true completion multiplicities, so the assertion follows on the full original law.

## Exact native source

This closes ord318 and ord320, phase 0, mode 0, cid101/r2 and cid102/r2, original literal 01234567. The eighth actual mask is respectively 37 or 39, so its genuine \(T\) succeeds \(r\). For the source bridge, choose any actual exterior point minimal among those above none of \(c,r,S\). Its complete predecessor mask lies among \(a,b,u,v\): an exterior predecessor would also violate the three-way condition, and the true \(T\) as predecessor would give \(r\). It lies in the genuine \(K_c\) and has a mask at most 15, hence would legally precede the shown eighth point under the canonical lexicographic rule on full predecessor masks. This is impossible. The seven retained marks and the omitted true eighth point are never exchanged for dummy labels. The two fixed original aliases were independently audited. Different actual \(S\) masks 7 and 15 are not included.
