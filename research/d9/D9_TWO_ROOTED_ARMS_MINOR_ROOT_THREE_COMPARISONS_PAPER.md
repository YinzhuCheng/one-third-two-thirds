# Fixed three-comparison inequality with two rooted arms and a minority minimum

## Full theorem and exact scope

The eight actual named points \(a,b,u,v,c,r,s,t\) form a true lower ideal, with full strict predecessor masks, in the indicated label order, \((0,0,1,1,2,7,11,47)\). Thus \(t\) is genuinely above \(r,v\), \(s\) genuinely above \(b,v\), c has only b below it, and d/dummy omissions are **not** added to this ideal. Suppose the actual degree of s is at most 9. Suppose every possible true first exterior to this ideal contains at least one of \(\{a,b,c\}\), \(\{a,b,u,r\}\), \(\{a,b,v,s\}\) in its complete predecessor set. All upper continuations allowed by these genuine incidences may occur. Then
\[
\Pr(r\prec c)+\Pr(s\prec t)+\Pr(b\prec a)>1 .
\tag{1}
\]
In particular, with the separate original source premise \(\Pr(b\text{ first})<1/3\), the **unchanged original literal two-comparison score** satisfies
\[
\Pr(r\prec c)+\Pr(s\prec t)>2/3 .
\tag{2}
\]
Indeed there are exactly two actual minima a,b: they are the only minima inside the named ideal, and a first minimal exterior must have a,b as genuine predecessors. Thus \(b\prec a\) is exactly b first in the full law. If a source did not axiomatically establish the b-minority premise before this bank, this note would prove (1) but would not by itself certify its old numeric readout (2).

All subsequent conditional signs use the same signed score
\(3([r<c]+[s<t]+[b<a])-3\), without changing pairs or their weights by a retained word.

## True first exterior and shared cutoffs

Fix the actual complete order of every exterior to the eight named points. Denote its first coordinate by \(\xi\) and the true first retained successor coordinates of a,b,c,u,v,r,s,t by \(A,B,C,U,V,R,S,T\), using the actual endpoint when absent. The genuine first gate implies
\[
A=B=\xi,\qquad C=\xi\;\text{or}\;R=\xi\;\text{or}\;S=\xi .
\]
Every later exterior is retained; if an original ninth mark w is genuine, it is just a named retained point, never silently removed from the actual law. True \(U\le R\le T,\ V\le S,T\) follow from the stated predecessor sets. In the original eight-mark neighborhood s is actually incomparable with u,c,r,t; thus \(S-\xi\) uses at most five actual subsequent gaps. No restriction for the cap of t is inferred from s until \(T\le S\) is imposed below.

Use the original ordered simplex coordinates of the fixed exterior. All homogeneous signed terms of degree eight share one positive radial normalization under independent standard exponential spacings. In particular the true first gap \(\xi\) has shape 1 and the subsequent real prefixes share exactly their actual Gamma blocks. Below, a symbol for a cap difference denotes its actual real length, and a Greek shape parameter denotes the number of these genuine gaps.

## Low parts: exact moments, not configuration scans

Call an inner name low if at most \(\xi\), and scale these low coordinates by \(\xi\) for this calculation. a,b are always low. All nontrivial coefficients used below have c low; high c in the R- or S-first branch will be paid directly. Conditional on genuine a,b and (when low) r,v, write
\[
L_s=\max(b,v),\qquad L_t=\max(r,v).
\]
For r,v low, u’s low volume is \(r-a\), c volume \(1-b\), and its \(r<c\) moment is \(1-r\). The low volumes of s,t are \(1-L_s,1-L_t\) and the true low overlap \(s<t\) is
\((1-L_t)[(1+L_t)/2-L_s]\).
If one of s,t is high, remove the corresponding low factor; s<t is then certain exactly when s is low and t high. If v is high, both s,t are high, remove v from the low integration and ignore the \(s<t\) moment until the exact high overlap is computed. If r is high, the u-low volume is \(1-a\), or no u factor if it is high; \(r<c\) is zero. The s/v low integrals in this last branch are the true intervals above a and \(L_s\). The \(b<a\) moments simply restrict to that very root order.

These formulas integrate as polynomials in at most two successive low triangles, or directly via
\[
\int_{0<x_1<\cdots<x_j<1}\prod x_i^{p_i}\,dx
=\prod_{i=1}^j(p_1+\cdots+p_i+i)^{-1}.
\]
For r,v low the actual five orders are avbr, abvr, abrv, bavr, barv. For example their all-low tuples in units \(1/8!\) are
\((44,26,31,0),(57,26,40,0),(22,16,11,0),(49,18,35,49),(14,8,7,14)\)
in the order (mass, r<c, s<t, b<a), obtained with the actual \(L_s,L_t\) just above. If r is high and v low, the only orders of a,b,v are avb,abv,bav. With high v and low r, integrate in the two possible a,b orders with \(r\ge \max(a,b)\). If both are high only a,b remain for these lower-coordinate integrations. This gives:
\[
\begin{array}{c|rrrr|r}
\text{true high set}&Z_0&N_{r<c}&N_{s<t}\text{ from low}&N_{b<a}&3(N_{r<c}+N_{s<t}+N_{b<a})-3Z_0\\\hline
\varnothing&186&94&124&63&285\\
s&51&25&0&18&-24\\
t&102&36&102&36&216\\
st&40&14&0&15&-33\\
vst&9&3&0&4&-6\\
rt&40&0&40&15&45\\
urt&9&0&9&4&12\\
rst&20&0&0&8&-36\\
urst&6&0&0&3&-9\\
vrst&6&0&0&3&-9\\
uvrst&3&0&0&2&-3
\end{array}
\tag{3}
\]
Each row is in units \(1/k!\) for its k true low names. For rows in which both s,t are high, zero in the overlap column means **not yet integrated**; the real high area, times \(3Z_0\), is included below. The table contains elementary coefficients of the one joint volume, not positivity checks on any cap or exterior. When recovering the original \(\xi\) powers, Gamma integration of that independent unit-shape gap exactly cancels these factorials.

## S-first

If \(S=\xi\), then \(V\le\xi\). A high t has \(s<t\) certain, hence pays the threshold 1 pointwise. With low t, the true predecessors force r,u,v low. Then any high c has \(r<c\) certain. The remaining all-low piece is strictly positive by the coefficient 285 in (3).

## C-first and R-first: one exact common high overlap

If \(C=\xi\), c is low. If \(R=\xi\), every high c gives \(r<c\) certain and may be dropped as nonnegative; keep c low. Thus in both cases we may work on the common c-low domain with (3). If \(T>S\), then on the actual slice \(t>S\), \(s<t\) is certain and the three-edge signed score is nonnegative. Restricting to the remaining slice simply gives the true effective cutoff \(T'=\min(T,S)\); any earlier restrictions \(r,v,u\le T'\) are enforced by the original relations to t. We henceforth use \(T\) for \(T'\). All the effective bounds are still genuine retained cutoffs, \(U\le R\le T\), \(V\le T\le S\).

Write \(\tau=T-\xi,\sigma=S-\xi,\omega=\sigma-\tau\ge0\). Put \(p=\operatorname{shape}(\tau)\), \(\ell=\operatorname{shape}(\omega)\), so \(p+\ell\le5\). Write \(U'=U-\xi\). When r,v are high write their differences from \(\xi\) as \(r',v'\); in a high comparison its low member is represented by 0, which is exactly the lower end of a high interval, and the original low probability has already been integrated in (3). Thus on **both s and t high** the t-lower is \(M=\max(r',v')\), and s-lower is \(v'\). This uses the true s lower \(\max(b,v)\): with high v it equals v, and with low v and b the high part begins at \(\xi\). The literal unnormalized high comparison area is
\[
\int_M^\tau (z-v')\,dz=(\tau-M)(\tau+M-2v')/2 .
\tag{4}
\]
There are no independently assigned cutoffs, and relative orders of s,t in the same real gap are all in this area.

### Positive base and the only five possible debts

First keep r,v,u low and sum the first four rows of (3), including the actual area (4) for st high. Directly with \(s=p+\ell\) as a shape (not the name s), the signed Gamma expectation is
\[
P_0=285-24s+216p+p(60p+27-33s)
\ \ge\ 165+p(78+60p).
\tag{5}
\]
Indeed \(\mathbb E(\sigma\tau)=p(s+1)\) and \(\mathbb E(\tau^2)=p(p+1)\). If \(p=0\), only \(285-24s\) remains, already positive.

For \(p>0\) normalize the genuine coordinates in the interval \(0\) to \(\tau\) by \(\tau\). The proportions of all true preceding Gamma blocks are independent of \(\tau\) and of its genuinely disjoint subsequent block \(\omega\); their restrictions give actual random truncation limits on the inner integration. In each contribution first average the one true \(\omega\) factor to its shape \(\ell\), and account for a positive \(\tau^d\) via its rising-factorial moment \((p)_d\); an additional \(\tau\) contributes the exact factor \(p+d\), with no change of the ratio law. This is the same homogeneous original volume throughout.

After this common operation the remaining rows are five groups. Each signed expression below can be lower-bounded by minus its negative part integrated over the *full* displayed interval or square. This preserves any actual positive contribution in the discarded remainder and requires no rank-specific restrictions on the inner prefixes.

1. **r high, u and v low.** Combine rst and rt in (3) on the same interval \(x=r'/\tau\). The expression is
\[
(p)_2(1-x)[45-36\ell+(p+2)(30x-6)] .
\]
Indeed the high-overlap part is \((\tau-r')[30r'-6\tau-36\omega]\); rt adds \(45(\tau-r')\) in the appropriate xi degree. Set \(p_1=36\ell-45+6(p+2), q_1=30(p+2)\). The debt is bounded by
\[
A=(p)_2\Psi(p_1,q_1),\quad
\Psi(d,q)=\int_0^1(1-x)(d-qx)_+dx
=\begin{cases}0&d\le0,\\d^2/(2q)-d^3/(6q^2)&0\le d\le q,\\d/2-q/6&d\ge q.\end{cases}
\]
2. **r,u high, v low.** Combine urst and urt. The high u integral gives \(\min(r',U-\xi)\), so its ratio is \(\min(x,U'/\tau)\le x\). The expression without this factor is
\((p)_3(1-x)[12-9\ell+9(p+3)x]\).
Consequently the debt is at most \(B=(p)_3(9\ell-12)_+/6\), since \(\int_0^1 x(1-x)dx=1/6\).
3. **r,v high, u low.** From vrst use \(x=r'/\tau,y=v'/\tau,m=\max(x,y)\). The expression is \(9(p)_3(1-m)[(p+3)(x-y)_+-\ell]\). On \(x\le y\) the negative integral of the bracket including \(1-m\) is \(\ell/6\). On \(x>y\) put \(z=x-y\) and integrate \(y\), yielding \(\tfrac12\int_0^1(1-z)^2(\ell-(p+3)z)_+\,dz\le \ell^2/[4(p+3)]\). Thus the debt is at most
\[
C_*=9(p)_3\left[\ell/6+\ell^2/(4(p+3))\right].
\]
4. **r,u,v high.** From uvrst the expression is
\[
3(p)_4\min(x,U'/\tau)(1-m)
[(p+4)((1-m)/2+2(x-y)_+)-\ell].
\]
All terms inside the bracket except \(-\ell\) are nonnegative. Since \(\int_{[0,1]^2}x(1-m)\,dxdy=1/8\) (split along x=y), the debt is at most \(D_*=3(p)_4\ell/8\).
5. **r low, v high.** From vst only, the expression is
\((p)_2(1-y)[(15/2)(p+2)(1-y)-6\ell]\).
Substitute \(z=1-y\), and extend a positive-part integral to its full nonnegative support. The debt is at most
\[
E_*=(p)_2(6\ell)^3/[6((15/2)(p+2))^2].
\]

These are the *same* overlaps of (4). In particular the positive \(r-v\) term in group 3 and the same real high interval in group 1 have not been dropped across unrelated masses. The upper bounds only enlarge a negative part of an already combined signed integral. No presumed independent r/v order is used.

Each displayed upper debt is nondecreasing in \(\ell\) at fixed p, so use \(\ell\le5-p\). Only a scalar Gamma shape remains:
- At \(p=1\), the direct bounds on \((A,B,C_*,D_*,E_*)\) are \((87,24,90,36,10)\), less in sum than (5)'s 303.
- At \(p=2\), they are \((144,60,206,135,7)\), with sum 552 below 561.
- At \(p=3\), they are \((114,60,270,270,3)\), with sum 717 below 939.
- Uniformly for \(4\le p\le5\), \(\ell\le1,p_1\le27,q_1\ge180\), \((p)_2\le30,(p)_3\le210,(p)_4\le1680\). Thus \(A\le61,B=0,C_*<383,D_*\le630,E_*<1\); their sum is below (5)'s 1437.

The three small scalar values are direct substitutions into the preceding one-dimensional estimates, not exterior or rank-profile checks; every other actual cutoff has been removed from the inequality. This proves strict positivity in the C- or R-first branch. Together with S-first and the genuine common Gamma normalization, it proves (1), hence (2) in the actual minority-root source gate.

## Literal source join and exact limits

The original pair ord1045/1070, native cid305/r2 and cid312/r2, mode 0, has literal \(012345867\) and original unit score [5<4]+[6<8]. Its complete raw masks are \((0,0,1,1,2,7,11,39,47)\) or \((0,0,1,1,2,7,11,47,47)\). The eight-mark ideal here retains raw 0..6,8 (mask383), and leaves the true named raw7 in the exterior. That omission is legitimate because the actual full D(8)=47 does not include 7; the omitted label is the **same original random point** wherever it is inserted.

The independently reconstructed minimal feasible first nonnative supports on this held tape are in the upward family \(\{19,47,75\}\); the raw supplement 167 has bit128 and cannot be first when raw7 is still held exterior. The real omitted raw7 itself can be first with mask39 or47, giving total genuine first support within \(\{19,39,75\}\). This is exactly the geometric premise of the theorem. Verify every alias independently and verify that the original two-chain continuation has the actual **b-minority** restriction before using (2) as a grade replacement. The mathematical proof is of (1) without that restriction; it is deliberately not an unconditional proof of the old two-term score outside its native premise.

Independent source reader update: the pinned archive member `continuation_085/verification/degree_nine/two_chain/PROOF.md`, lines 3 and 5, explicitly sets the true minima a,b and the original b-first restriction strictly below one third. Both literal Q9 members listed above are singleton original aliases in phase/mode 0; their order 012345867 has all three fixed terms of (1) as inversions. This is a source audit separate from the signed mathematical proof. No unconditional two-term assertion outside that premise is imported.
