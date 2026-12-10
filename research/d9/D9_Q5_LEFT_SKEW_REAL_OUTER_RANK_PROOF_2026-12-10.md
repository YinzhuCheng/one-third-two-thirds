# Paired true outer ranks: one extra point to the right of the movable endpoint

Under the fixed roles, equal outer coefficients and full nested domain in the [signed-ledger synthesis](D9_MARKED_LEDGERS_AND_OUTER_GATES_CONSOLIDATION_2026-12-10.md), put \(r=(1+a)/2\) and \(J(y)=\int_0^{\min(y,a)}H(u,a)\,du\). For \(0<t<b<a<1,\lambda\ge0\), let \(G\) denote the paired signed quantity defined there. Then for every integer \(j\ge0,q\ge1\),
\[
\int_a^1 (R-a)^j(1-R)^{j+1}\int_b^R (y-b)^{q-1}(R-y)^q G(y)\,dy\,dR>0 .
\]
The proof also allows real \(j\ge0\), and \(q=1\) or real \(q\ge2\), and any extra nonnegative exponent on \(y-b\). Integer exponents are those with the direct rank interpretation.

**Boundary and single sign change.** If \(H(b,a)\ge0\) (including when \(H(0,a)\ge0\)), positivity is immediate. Otherwise \(G>J\), \(J\) has exactly one negative-to-positive change at \(y_0\in(b,a)\) and stays constant above \(a\). With \(K_{j,q}(y)=\int_a^1(R-a)^j(1-R)^{j+1}(R-y)_+^q\,dR\), the weight ratio to \(y^{q-1}K_{j,q}(y)\) is \((1-b/y)^{q-1}\) on \(y>b\) and zero below. It is nondecreasing, also after multiplying by any nonnegative power of \(y-b\). It suffices to verify \(J\) against the boundary weight.

**\(q=1\).** For \(X=(R-a)/(1-a)\) under the normalized outer law, \(EX=m=(j+1)/(2j+3)\) and \(EX^2=m/2\). For \(R\ge a\) the inner boundary integral divided by \(c_a=(1-a)/240\) is a quadratic \(B(R)\): writing \(T=J/c_a\), it is
\[
B(R)=\int_0^a(R-y)T(y)\,dy+\tfrac12T(a)(R-a)^2.
\]
The normalized outer average is affine in \(m\in[1/3,1/2]\), so it is bounded by the \(j=0\) and fixed midpoint cases. The latter is known; the former equals \(a^3(1-a)^2P_1(a)/1008\) before normalization.

**\(q\ge2\).** Put \(L=(13+18a)/32\). In the nontrivial case \(a<4/5\), \(a<L\le r\). Positive-moment log-convexity gives \(ER^q/ER^{q-1}\ge ER^2/ER\ge L\), since the ratio of the latter moments is increasing in \(m\) and at \(j=0\) exceeds \(L\) by \(3(2a-1)^2/[32(2a+1)]\). On \(0<y<L\),
\[
\frac{d}{dy}\frac{K_{j,q}(y)}{(L-y)^q}
=\frac q{(L-y)^{q+1}}\int (R-y)_+^{q-1}(R-L)(R-a)^j(1-R)^{j+1}\,dR\ge0 .
\]
Indeed, starting with the \(R^{q-1}\)-tilted outer law, multiply by \((1-y/R)_+^{q-1}\), a nondecreasing function of \(R\), so the mean remains at least \(L\). This compares against the fixed-\(L\) boundary integral; the unused \(y>L>a\) region is positive.

At this lower \(L\), \(B(L)=a^3P_2(a)/14336\). The folded density \(F(x)=(1-x)T(Lx)+xT(L(1-x))\) has at most one negative-to-positive change. In the capped portion, the derivative of \(F(x)/x\) is positive whenever \(T(Lx)<0\) by the increasing negative portion of \(T'\). In the uncapped portion, \(F=Lz[Q(Lx)+Q(L(1-x))]\), \(z=x(1-x)\), \(T(y)=yQ(y)\) below \(a\). The bracket is a quadratic in \(z\) with negative linear and quadratic coefficients, as in the midpoint proof (linear coefficient increases with \(L\) after dividing by \(L^2\)); at \(z=1/4\) it is \(2Q(L/2)=2P_3(a)/3221225472>0\). Thus the fixed-\(L\) inequality for \(q=1\) lifts to all nondecreasing folded rank powers.

**Exact algebraic signs.** In ascending order the coefficients are
\[
\begin{array}{c|rrrrrr}
P_1&210&-840&1134&-1148&1520&-435\\
P_2&5915&-23205&24171&-10752&22556&-7360\\
P_3&632746647&2330269422&3421687128&-62737589008&94743237168&-21445050528
\end{array}
\]
For each interval \([\ell,u]\), substitute \(a=(\ell+us)/(1+s)\), clear \((1+s)^5\), and take the minimum coefficient. On the four intervals with endpoints \(0,2/5,1/2,3/5,4/5\), the respective floors of the three minima are \((16,314,302948213),(11,191,62399008),(11,191,62399008),(29,722,322552848)\). The coefficient formula is \(\sum_i [a^i]P\, [s^k](\ell+us)^i(1+s)^{5-i}\); these rational identities were independently reconstructed from the stated kernel. No sample-based sign checks.

**Further true gates and application.** For the \(J\)-minorant, the inner integral as a function of \(R\) itself crosses at most once from negative to positive. Once it is nonnegative at \(R_1\), necessarily \(R_1>y_0\); increasing \(R\) multiplies the old support by the increasing ratio \(((R-y)/(R_1-y))^q\) and adds only positive new mass. Consequently an extra nondecreasing factor of \(R\) or a genuine lower gate on \(R\) is also harmless under the same support assumptions. This does not authorize an extra upper gate or another right-side rank beyond the stated hypotheses.

The nested region and equal outer measure must come from the original poset. Four distinct outside groups (in \((a,R),(R,1),(b,y),(y,R)\)) produce the product density when within-group orders are fixed but **all** permitted interleavings of overlapping groups are retained. A genuine additional relation can remove that factorization. The result proves the paired integral, not a globally fixed balanced pair without the outside coverage proof.
