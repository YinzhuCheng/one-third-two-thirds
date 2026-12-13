# Fixed comparisons when the first s-support need not precede b

## Statement, fixed orientations, and first support

Let \(P\) be a finite poset of maximum incomparability degree at most nine. Its actual lower ideal of seven marked names \(a,b,u,v,c,r,s\) has complete raw strict predecessor masks
\[
(0,0,1,1,2,7,d_s),\qquad d_s\in\{9,13,15\}.
\]
Thus \(r\) waits for a,b,u; \(s\) waits at least for a,v, additionally u for masks 13/15, and additionally b for mask 15 only. For every complete genuine retained exterior order, assume its first element, when present, truly succeeds either all of \(a,b,c\), all of \(a,b,u,r\), or all of \(D(s)\cup\{s\}\). This is the actual upward first-support family \(\{19,39,64+d_s\}\), not a normalized or artificial cutoff classification. All upper continuations beyond it are unrestricted.

In the same original uniform law,
\[
\Pr(v<u)+\Pr(c<v)+\Pr(r<c)+\Pr(b<a)+\tfrac12\Pr(s<r)>3/2 .
\tag{1}
\]
Consequently (1) excludes any original strict-majority literal with fixed projected forward directions \(u<v<c<r<s\) and \(a<b\). The additional half-weight comparison is the actual s before actual r, not a first-to-occur representative. There is no claim of unconditional positivity of the old literal three-comparison score. All five true comparisons are fixed together on every exterior. Source proof must separately identify every genuine alias and those orientations.

Fix the complete genuine exterior order and its actual ordered simplex. Write \(\xi\) for the first exterior coordinate, or the endpoint if none; denote actual caps by \(A,B,U,V,C,R,S\). Each initial support caps a at \(\xi\) and implies one of these three geometric cases:
- C first: \(A=B=C=\xi\).
- R first: \(A=B=U=R=\xi\).
- S first: \(A=V=S=\xi\); also \(U=\xi\) for masks 13/15, and \(B=\xi\) for mask 15. For masks 9/13 there is **no artificial b cutoff**.

The actual ranks imply that the Gamma shape of \(R-\xi\) is at most 6, since r has three marked incomparables v,c,s. The shape of \(C-\xi\) is at most 4, since c has five marked incomparables a,u,v,r,s. The shape of \(S-\xi\) is at most \(5,6,7\), respectively, since the actual marked incomparables of s are b,u,c,r (mask 9), b,c,r (mask 13), or c,r (mask 15). Each retained label before that genuine successor spends one further incomparable place; the endpoint has the same real count. No independence of these true prefix blocks is asserted: only disjoint consecutive increments are independent in the exponential representation.

## Real low areas and their signed coefficients

Split all coordinates at the true \(\xi\); write \(N\) for the number of low names. Normalize the low region by \(\xi\). Within each status pattern, all genuine high coordinates are kept in their actual domain; if a high mark needs a specific high predecessor, its lower endpoint really uses that predecessor. The centered integer score will be
\[
6([v<u]+[c<v]+[r<c]+[b<a])+3[s<r]-9.
\tag{2}
\]
A low signed coefficient reported here is in units \(1/N!\), so multiplying by the originally restored \(\xi^N\) and integrating the genuine unit-shape first Gamma gap cancels that factorial. All terms share degree seven and hence the same original simplex/Gamma normalization.

For reproducibility the elementary moment prescription is as follows. With the true low base names among a,b,u,v fixed, \(u,v\) when low are above a. The actual low factors for c,r,s (when present) are
\[
1-b,\qquad 1-\max(b,u),\qquad 1-\max(v,\,[u\text{ if }u<s],\,[b\text{ if }b<s]).
\]
Any low mark has all its true predecessors low, so absent high variables do not occur in its factor. A low c<v replaces c's factor by \((v-b)_+\). For r<c both low replace their two factors by \((1-\max(b,u))^2/2\). For low s<r, if the two genuine lowers are \(L_s,L_r\), the area is \((1-L_s)(1-L_r)-(1-L_r)^2/2\) when \(L_s\le L_r\), and \((1-L_s)^2/2\) otherwise. The base b<a and v<u are exact indicators on each symbolic order or on its mixed low/high status. For any high-high comparison record no hit at this stage and restore the needed actual area below. There are at most eight fixed symbolic base orders (if both u,v low, choose their order after a and insert b if low). Apply
\[
\int_{0<x_1<\cdots<x_m<1}\prod_i x_i^{p_i}\,dx
=\prod_{i=1}^m(p_1+\cdots+p_i+i)^{-1}
\]
to each resulting polynomial. This table concerns only symbolic low-area coefficients, not signs of ranked or genuine exterior configurations.

Here are the resulting centered coefficients. For all rows with s high, they are independent of which of the three actual masks is used. The rows are grouped by the proof in which they occur; a letter in a row is an actual high name, all other marks low. A dash means that true mask prohibits the row.
\[
\begin{array}{c|l|l}
\text{branch}&\text{high s, common values }(H:\delta)&\text{low s }(H:\delta_9,\delta_{13},\delta_{15})\\\hline
C&uvrs:3,\ vrs:0,\ urs:18,\ rs:-18,\ vs:15,\ s:6&
\varnothing:165,81,81;\ r:72,24,30;\ ur:42,-,-\\
R&vcs:-3,\ cs:9,\ vs:15,\ s:6&
\varnothing:165,81,81;\ c:87,51,45\\
S&\text{not possible}&
\varnothing:165,81,81;\ r:72,24,30;\ c:87,51,45;\ cr:-12,-18,-12;\\
&&ur:42,-,-;\ ucr:6,-,-;\ bcr:-6,-6,-;\ bucr:0,-,-
\end{array}
\tag{3}
\]
For the three negative compensation rows, the low masses before centering are: rs is 20 (its needed high s<r carries weight \(3\cdot20\)); vcs is 3 (its high c<v weight is \(6\cdot3\), although it will safely be dropped); and cr in S is 15,10,8 in the three types (its actual high r<c weight is six times that mass). The bcr row in S has masses 3 and 2 in masks 9 and 13. One can check that last key row without expanding any polynomial: with b,c,r high and u low, a,u,v,s are low; their legal orders are \(auvs,avus,avsu\) at mask 9 and \(auvs,avus\) at mask 13. Thus \(v<u\) hits twice or once, \(s<r\) hits all, and the other low hits are zero, giving −6 in either case. In bucr (only mask 9) the low chain a,v,s gives both \(v<u\) and \(s<r\) certain, leaving zero before its additional true high r<c area.

## C first: exact two-upper comparison

Retain C first and set \(\rho=R-\xi,\sigma=S-\xi\), with shapes \(r_0,s_0\). All patterns in (3) are nonnegative, even after discarding unneeded positive high-high comparisons, except rs. In that row u,v,b are low, so high r and s are independent on the actual intervals \([\xi,R]\), \([\xi,S]\), despite the different actual s parents. Its centered contribution after the true xi factorial is
\[
-18\mathbb E(\rho\sigma)+60\,\mathbb E[\text{actual high area }s<r].
\]
If \(S\le R\), that area is at least \(\rho\sigma/2\), so rs itself pays. For \(R\le S\), the area is \(\rho^2/2\), and the true nested prefix identity gives \(\mathbb E\rho\sigma=r_0(s_0+1)\). Adding the positive all-low base and r-only donor (and safely discarding the nonnegative s-only donation) gives
\[
\begin{cases}
165+30r_0^2+(84-18s_0)r_0&d_s=9,\\
81+30r_0^2+(36-18s_0)r_0&d_s=13,\\
81+30r_0^2+(42-18s_0)r_0&d_s=15 .
\end{cases}
\]
Using the respective true \(s_0\le5,6,7\), the three quadratics have strictly positive continuous minima (at least \(164.7,37.8,22.2\)). No cutoff profile is checked individually.

## R first: the shared v/s upper volume pays

Here u,r are low. The only possibly negative row in (3) is vcs. When v,s are both high, their true ordered domain has mass
\[
J=\beta(\sigma-\beta)+\beta^2/2,\qquad \beta=V-\xi,\quad \sigma=S-\xi.
\]
This formula applies to any of the three s parents: other than its high predecessor v, they are all low in R first. The true high c cap is \(\gamma=C-\xi\). Keep the same \(J\) in the vcs contribution and the vs contribution; c-high adds a nonnegative \(c<v\) area, which can be discarded. The cs pattern has v low and is not used in this payment. Combine vcs with vs: their common expectation contribution is at least \(15\mathbb E J-3\mathbb E(\gamma J)\). The actual positive monomial expansion of J in the true gaps has total degree two. Under either true one-gap collision or two-gap tilt in J, the expectation of \(\gamma\) rises by at most two, so, since its true shape \(g\le4\), this is at least \(-3\mathbb E J\). As \(J\le \sigma^2/2\), adding the all-low base and s-only term gives
\[
81+6s_0-\tfrac32s_0(s_0+1)>0,\qquad 0\le s_0\le7,
\]
by concavity and the endpoints (81,39). This argument keeps the genuine overlap of the s/v volume and c cap; no unrelated worst-case maxima are multiplied.

## S first: b may be high, with the true common lower retained

Now s,v are low. If u can be high (mask 9), the applicable ur/ucr/bucr rows from (3) are already nonnegative, keeping any high r<c event as a positive addend. We therefore work with u low. For the low-b contribution set \(\gamma=C-\xi,\rho=R-\xi\), with shapes \(g\le4,p\le6\). For the possible b-high contribution (masks 9/13) write \(\beta=B-\xi\); its actual cap satisfies \(\beta\le\min(\gamma,\rho)\) because b is below c and r. On fixing its genuine high coordinate \(x=b-\xi\), c and r are on \([x,\gamma]\) and \([x,\rho]\), respectively; the real b lower cannot be replaced by zero.

If \(R\le C\), the actual high comparison r<c has conditional probability at least \(1/2\), with or without conditioning on a high b. Every high-b row is thus nonnegative: bcr is bounded below by −6 plus half of \(6\cdot3\) or \(6\cdot2\). On low b, the cr row is also nonnegative by the same argument (its coefficients become −12+45, −18+30, −12+24). All other low-b coefficients in S are already nonnegative and the all-low coefficient is strict.

Let \(C\le R\). With low b, the real high r<c area is \(\gamma^2/2\); the actual prefix moment is \(\mathbb E(\gamma\rho)=g(p+1)\). The low-b signed contribution, from (3) and the genuine high overlap, is exactly
\[
\begin{array}{c|l}
d_s=9&165+72p+(120-12p)g+45g^2\\
d_s=13&81+24p+(63-18p)g+30g^2\\
d_s=15&81+30p+(57-12p)g+24g^2 .
\end{array}
\]
For the possible high-b term the mass at x is \((\rho-x)(\gamma-x)\) and the real r<c area is \((\gamma-x)^2/2\). With d_s=13 its signed integrand is exactly \(-6(\rho-\gamma)(\gamma-x)\), combining the −6 mass coefficient and 12 area coefficient of bcr. For d_s=9, whose area coefficient is 18, there is the same negative term plus \(3(\gamma-x)^2\), safely dropped. Therefore the actual integrated deficit of high b is at most
\[
6\mathbb E\left[(\rho-\gamma)\int_0^\beta(\gamma-x)\,dx\right]
\ \le\ 3(p-g)g(g+1).
\]
This uses \(\beta\le\gamma\), disjoint true increment \(\rho-\gamma\), and the same Gamma law as the low-b payment. No separate cutoff normalization or return of high b twice is involved.

With \(p\le6\), subtract this debt from the two respective low-b polynomials to get \(165+30g+30g^2+3g^3>0\) for mask 9 and \(81-63g+15g^2+3g^3>0\) for mask 13; in the second case the quadratic part already has minimum \(81-63^2/60>14\). Mask 15 has no high b and is at least \(81-15g+24g^2>0\). Hence even the genuinely non-b-capped first supports pay.

All comparisons of cap roles above only select a proof for the same centered score. Fixed true retained words are integrated with their actual common masses. Thus the strict inequality (1) holds on the full original law. Any source transfer must now match each authentic alias, actual first-support family, and all required genuine inversions.

### Source status

Mathematics only at first delivery. For any selected native candidate, omitted raw8/9 names are retained as actual exterior; their literal full predecessor masks are independent possible first supports and cannot be excluded by canonical rules for nonnative points. A proof of the appropriate upward family after retaining raw0..6 is required for every alias. No historical finite grade or source count is graded by this argument alone.

### Verified original-source transfer

The full independent alias census finds 128 formal keys/146 original aliases in each width-four and width-five catalog. All genuinely use the indicated true upward first support after keeping every omitted actual label in the exterior. The 21 true terminal-mode keys and aliases were already paper, and no credit is added for them. The net is **107 formal keys/125 aliases** in each width (9/9 for mask 9, 43/50 for mask 13, 55/66 for mask 15). They are genuine original-reference applications; not all old certificate numerators used the same exact comparison weights. Every joined original reference has all five fixed inverse orientations stated in the theorem. Thus the proof provides an alternative fixed comparison when the old score differs; it does not purport to prove that old literal score outside the proven inequality.

Of the net 107/125, 104 keys/121 aliases replace verified structured finite proofs and 3 keys/4 aliases had been unclassified. Net key/alias digests are `f199149547718d3c6cf3dc58d4f9c7705d80d596b923356bce0d6b3a0af4092a` and `a2b32afd822016742a5878b11daa2b3088a6269a8a5aa8fc26238ff7b224c758`. The source implication, the original majority direction and non-overlap with active grades were audited separately from the signed inequality.
