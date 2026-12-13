# Width-four W13, q before W before t: fixed 8:4:6:3:3 paper bank

This proof was independently audited. It does not use the symmetric W-before-both bank and does not cover a t-before-W reference without a second actual D39 label.

## True scope

The nine real marks \(a,b,u,v,c,r,W,t,q\) are a true lower ideal with full strict predecessor masks \((0,0,1,1,2,7,13,39,39)\). The poset has D9 and width at most four. Its genuine \(K=P\setminus U_P(c)\) exterior labels all succeed at least one of W,t,q: any one failing all would be incomparable to c,W,t,q, giving a true five-antichain. This does not identify the upper sets of t and q. Exterior points above c are unrestricted.

For the genuine fixed projected reference \(a,b,u,v,r,c,q,W,t\), the five fixed inverse comparisons satisfy
\[
8P(c<r)+4P(W<c)+6P(t<W)+3P(q<c)+3P(W<q)>8.
\tag{1}
\]
Every probability uses the same original full uniform extension law. The exact native literal is cid330/r3 \(012354867\). The earlier symmetric W-before-both literal is separate.

A simpler candidate is false: complete strict masks \((0,0,1,1,2,7,13,39,39,77)\) give actual width four / maximum incomparable degree at most nine, b-first minority 540/1776, and counts \(N(c<r)=624,N(t<W)=480,N(q<c)=576\). The unweighted three-edge score \(3(624+480+576)-3\cdot1776=-288\), though \(W<c\) is strong (916 extensions). Width four is witnessed by antichain (4,6,7,8) and chain cover (0,2,5,7),(1,4),(3,6,9),(8). The count follows by the true legal-last-letter recurrence for this fixed example only. This is not a counterexample to the native balance assertion.

## One genuine exterior law

For a complete true exterior order use its actual ordered coordinate simplex, with first coordinate \(\xi\) or sentinel. Homogeneous degree-nine scaling to a common rate-one exponential gap law multiplies all signed and unsigned masses by exactly the same positive scalar. The independent first gap gives \(E[\xi^{|J|}/|J|!]=1\) for each genuine low mask J. Write C,V,S,T,Q for the true upper excess cutoffs after \(\xi\) of c,v,W,t,q (all are actual nested prefix sums). Their respective shapes \(c,v,s,\tau,k\) satisfy \(c\le2,v\le3,s\le4,\tau,k\le5\), by the seven, six, five, four, four real marked incomparables. Each actual exterior before a real successor is truly incomparable, including the sentinel case. Always \(V\le S\).

Use \(D=\delta(c<r)+\tfrac12\delta(W<c)+\tfrac34\delta(t<W)+\tfrac38[\delta(q<c)+\delta(W<q)]\) with \(\delta(E)=3[E]-1\). Its low coefficients below are exact signed ordered-simplex counts, omitting only positive genuine high-high wins. Check by ordering the low ideal with its true masks: each readable hit adds \(3,3/2,9/4,9/8,9/8\) respectively, each legal low word pays 3. This small fixed recurrence evaluates low coefficients only, not true outer profiles.

Use the actual areas
\[
F=\int_0^S\min(V,w)dw,\quad H=\int_0^S w\min(V,w)dw,\quad
A=\int_0^S(C-w)_+dw,\quad G=\int_0^S(C-w)_+\min(V,w)dw,
\]
\[
B_0=\int_0^S\min(T,w)dw,\quad B=\int_0^S\min(T,w)\min(V,w)dw .
\]
When \(T\le S\), \(B_0=ST-T^2/2\ge ST/2\) and \(B\ge TF/2\), since \(\min(T,w)\ge Tw/S\) and the increasing weight \(\min(V,w)\) has weighted mean w at least \(S/2\). When \(S\le T\), \(B_0=S^2/2,\ B=H\). Always \(F\le S^2/2\) and \(H\ge SF/2\). An enclosing actual prefix X with shape x increases the expected enclosing multiplier of any homogeneous degree-d polynomial on its initial gaps to \(x+d\); for a nonnegative sum of gap monomials even a non-enclosing prefix gives at most this multiplier. The nonnegative form \(F=V(S-V)+V^2/2\) is useful. For nested prefixes with sorted shapes \(x_1\le\cdots\le x_j\), their exact joint moment is \(\prod_i(x_i+i-1)\).

## True C-first exterior

If r is high, c<r is certain and all other weights sum two, so D is nonnegative pointwise. Otherwise a,b,u,c,r are low. The only relevant low masks with q low are \(311,319,383,439,447,511\) and their exact centered low coefficients are \(-14.625,-82.875,-28.5,23.625,148.5,435\). Their actual high t<W bonus gives
\[
P=435-28.5\tau+148.5s-82.875E ST+148.5E B_0+23.625EF-14.625E FT+27E B .
\tag{2}
\]
If \(T\le S\), the v-dependent terms are nonnegative using \(B\ge TF/2,\ E FT\le(\tau+2)EF\); \(148.5B_0\) leaves at worst \(-8.625E ST\), which \(148.5ES\) pays since \(\tau\le5\). If \(S\le T\), apply \(H\ge SF/2\) and true enclosing moment tilt, and bound the resulting affine expression at \(\tau=5\), which is worst:
\[
292.5-274.5s+74.25s^2+(-51.75+13.5s)EF.
\]
For s=0,1,3,4 this is positive by \(EF\le s(s+1)/2\) when its coefficient is negative. At s=2 retain the exact \(EH=v(s+1)(s+2)/2-v(v+1)(v+2)/6\), so the v-cost before the all-low base40.5 is \(-78.75EF+27EH\ge-22.5\) by the actual scalar \(v=0,1,2\) (values \(0,-22.5,-20.25\)). Thus the full q-low C-first part is positive.

For q high, consider t low as a true donor. The low masks \(183,191,255\) have positive coefficients \(9,46.5,183\) with actual high masses \(FQ,SQ,Q\), and their W<q bonus is nonnegative. For t,q both high, masks \(55,63,127\) contribute at least \(-9E FTQ+20.25EBQ,\ -42E STQ+90EB_0Q,\ 43.875E TQ\) respectively; here the ignored positive W<q shares the actual weight. If \(T\le S\), both adverse terms already pay with the corresponding t<W bonuses. If \(Q\le S\le T\), combine with the t-low donors. The resulting lower guard is
\[
[183+43.875(\tau+1)]k+
[46.5-42(\tau+2)+45(s+2)]E SQ+
[9-9(\tau+3)+10.125(s+3)]E FQ .
\]
When s=0 it is nonnegative directly, and for s≥1 it is decreasing in τ, so use 5. Then \(E SQ=(s+1)k\), \(E FQ\le(s+1)(s+2)k/2\) by the same Q tilt and \(F\le S^2/2\). The two adverse coefficients cost at most \(228k\) from the convex quadratic \((45s-157.5)(s+1)\), and \(75k\) (the negative v coefficients only at s1,2,3 give costs \(67.5,74.25,22.5\)). The true donor is \(446.25k\), sufficient.

For \(S\le T,Q\), dropping the W<q bonus and keeping the same real t-low donors yields
\[
\begin{split}
&183k+43.875 \min(\tau,k)(\max(\tau,k)+1)
+46.5s(k+1)-42s(\min(\tau,k)+1)(\max(\tau,k)+2)\\
&\quad+45(k+2)s(s+1)+[9-9(\min(\tau,k)+2)(\max(\tau,k)+3)+10.125(k+3)(s+2)]EF .
\end{split}
\tag{3}
\]
Here using \(9EF\le9EFQ\) in the donor is safe. For fixed k, (3) is affine on each side of \(\tau=k\), so test only \(\tau=s,k,5\). At \(\tau=s\) the joint W and v pieces are already nonnegative by their coefficients. On \(\tau=k=y\) it is a quadratic in y with leading coefficient \(43.875-42s-9EF\), nonpositive for s≥2 and also s=1,EF=1. Thus minimize at \(y=s,5\). When s=1,EF=0 its linear coefficient is 237.375 and leading coefficient positive, so again the lower endpoint works; s=0 trivial. At \(\tau=5\), the expression is affine in \(k\in[s,5]\). For k=s>0, the non-v donor is \(446.25s\) and the other terms are bounded below by \(-228s-213.75s\): use the same convex quadratic \((45s-157.5)(s+1)\) and \([9+(s+2)(10.125s-41.625)]EF\) with \(\ EF\le s(s+1)/2\le2.5s\). These are sufficient. Finally at \(\tau=k=5\) the expression is
\[
2231.25+315s^2-1170s+(81s-333)EF>0
\]
(the quadratic debt ≤1087, the v debt ≤540 on the actual scalar s range). This proves the entire C-first chart.

## True first K exterior succeeds W or t

If first succeeds W, a,u,v,W low but genuine b-high is possible. The low signed coefficients for \(77,79,95,111,127,239,255,367,383,495,511\) are \(-.75,-3.75,48.75,-7.875,43.875,18.375,183,10.5,-28.5,132,435\), before extra positive \(q<c\) and \(c<r\) in joint high cells. In J95 the genuine r/t/q high area is
\[
L_r=\int_0^R(T-r)(Q-r)dr
=R(T-R)(Q-R)+R^2[(T-R)+(Q-R)]/2+R^3/3,
\]
since R≤T,Q. J79 mass \(CL_r\) and J77 mass at most \(C^2 L_r/2\) preserve real b dependence (integrate C−b and only enlarge the r area). Since \(L_r\) is a nonnegative degree-three gap polynomial, the two debts together cost at most \((.375\cdot30+3.75\cdot5)E L_r=30E L_r\), below J95's48.75. J127 pays J111 because \(E CTQ\le4ETQ\), and the all-low constant pays the only-t-high J383 (\(28.5\tau\le142.5\)). All others are nonnegative.

If first succeeds t, a,b,u,r,t low. The only possible adverse low rows are J167 (\(-2.25 CFQ\)) and J175 (\(-10.5 CSQ\)), before genuine positive high reads. Their true whole moment debts are at most \(11.25 EFQ\) and \(42 ESQ\). Rows J183,191 supply \(9 EFQ\) and \(46.5 ESQ\); the possible \(2.25 EFQ\) remainder is at most \(6.75 ESQ\) by the degree-one tilt \(EFQ\le3 ESQ\). Thus a net at most \(2.25 ESQ\) remains, more than paid by J255's \(183EQ\). All both-roof-low coefficients are positive and give strict. No assumption on t/q common successor sets is used.

## True first K exterior succeeds q

Then actual a,b,u,r,q low, but t or W can be high. The portion with c low is exactly (2), with no changed density or cap. For c high, the remaining actual masks \(295,303,367,423,431,495\) have low coefficients \(-5.625,-26.25,10.5,2.25,12.75,132\). Their extra high overlaps give the following full same-measure expectation:
\[
P-5.625E CFT+4.5EGT+6.75E CB-26.25E CST+21E AT+31.5E C B_0
 +10.5 E CT+2.25 E CF+9E G+12.75E CS+51EA+132c .
\tag{4}
\]
Only the real high \(W<c\) and \(t<W\) contribute additional hit areas here; \(q<c\) is already read as a real mixed event. We check its genuine cap cones.

### \(T\le S\)

Combine all ST and CST terms through the exact B0 identity: the joint contribution is
\[
65.625E ST-74.25E T^2+5.25E CST-15.75E CT^2+21E AT.
\]
The combined v-related adverse block is at most \( (1.125+2.25(c+3))E FT-23.625EF\), since \(B\ge TF/2\) and \(ECFT\le(c+3)EFT\); genuine other v incomes can be discarded. If \(T\le C\) as well, \(A\ge CT/2\) cancels the cubic debt after \(CST\ge CT^2\). The ST block is at least \(-8.625\tau(\tau+1)\), and \(\tau\le2\) gives ≤51.75 debt. The v block costs at most \(25.875 EF\le258.75\). The constant \(435-28.5\tau\ge378\) pays both. 

If \(C\le T\le S\), the cubic block is at least \(-10.5 c(\tau-c)(\tau+2)\), by evaluating \(5.25c(\tau+1)(s+2)-15.75c(\tau+1)(\tau+2)+10.5c(c+1)(\tau+2)\) at the minimum \(s=\tau\). Include \(148.5s\ge148.5\tau\) and \(EF\le9\) (true \(v\le3,s\le4\)). All remaining costs then give the uniform strict lower bound
\[
424.875-13.875\tau^2-2.625\tau^3\ge34.875
\]
by \(c(\tau-c)\le\tau^2/4,\ \tau\le4\). The v estimate here used \(E FT\le(\tau+2)EF\) and \(1.125+2.25(c+3)\le12.375\).

### \(S\le T\) with \(S\le C\)

Here \(B_0=S^2/2,\ B=H,\ A=CS-S^2/2,\ G=CF-H\). If \(T\le C\), then \(\tau\le2\). The base part of (2) is at least 378, its v-debt ≤104.625 since \(EF\le3\). The J303 cubic terms are at least \(-5.25ECST\ge-126\), because their other two terms combine to \(15.75(C-T)S^2+5.25 TS^2\). The J295 terms are at least \(-1.125ECFT\ge-67.5\) because \((6.75C-4.5T)H\ge0\), and \(ECFT\le4\cdot5\, EF\). The spare is positive even ignoring the other positive rows.

If \(S\le C\le T\), (4) is affine in the enclosing \(\tau\in[c,5]\), so check 5 in addition to already paid \(\tau=c\). At \(\tau=5\) its base (non-v) is
\[
292.5-274.5s+74.25s^2+195c+27s(c+1)+(15.75c-67.5)s(s+1).
\]
The v part is \(2.25ECF-78.75EF+(6.75c+2.25)EH\ge-78.75 s(s+1)/2\). Substitute \(c=s\) in the increasing base coefficient of c. Actual \(s\le2\) gives positive reserves at s0,1,2 (respectively 292.5,159,140.25).

### \(C\le S\le T\)

Again the expression is affine in \(\tau\in[s,5]\), so use 5 and the already proved endpoint \(\tau=s\). At \(\tau=5\) its exact non-v base is
\[
292.5-274.5s+74.25s^2+
c[(s+1)(15.75s-139.5)+99(c+1)+195].
\tag{5}
\]
The remaining exact v part is
\[
V_*=-42.75 ECF+45EG+6.75ECH-78.75 EF+27EH .
\]
In particular by the true inequalities \(H\ge SF/2\) and enclosing S moments,
\[
V_*\ge(3.375s-32.625)ECF+(13.5s-51.75)EF+45EG .
\tag{6}
\]
Here the following elementary bounds on the actual two c-cap degrees and the true s range suffice; they are not cut-profile signs.

- \(c=0\): \(V_*=f_s(v)\), where
\[
f_s(v)=v[(s+1)(13.5s-51.75)+(v+1)(30.375-4.5v)].
\]
For s≥3, this is nonnegative for real available integer \(1\le v\le3\), since \((v+1)(30.375-4.5v)\ge51.75\); v0 gives zero. For s=0,1,2 the same scalar formula and actual v≤s give respective lower bounds \(0,-24.75,-22.5\), paid by the corresponding base.
- \(c=1\): if v=0, the base is a positive quadratic (complete square). Otherwise \(C\le V\le S\), so by real prefix moments \(V_*=f_s(v)+g_s(v)+45\) with
\[
g_s(v)=(v+1)[3.375s^2-25.875s-29.25+15.75v-1.125v^2].
\]
At s4, \(g_s(v)\ge-315\), base393 and \(f_s\ge0\). At s3 its derivative is negative on \([0,3]\) (the derivative is increasing and still negative at 3), so \(g_s(v)\ge-157.5\), paid by base161.25, plus45 and \(f_s\ge0\). At s2 the derivative similarly bounds \(g_s\ge-121.5\) for v≤2; base109.5, \(f_s\ge-22.5\), plus45 gives strict 10.5. At s1 there is just v=1 or0 and base237.75 pays.
- \(c=2\): actual s≥2. If v≥1, \(EG\ge3\) (increase V from the first gap, using true C≤S, giving \(EG=c(c+1)/2=3\) at v1); when v≥2, \(V\ge C\), hence \(EG=E C^3/6=4\). At s2 use \(EF\le3,ECF\le4EF\) in (6), with base376.5 and \(45EG\ge135\) if needed. At s3 and v≤2 the same bound with EF=3 or5 and EG=3 or4 suffices (base383.25); when v=3 retain the exact genuine \(ECF=c(v+1)(s+1-v/2)=20\), EF=6 and EG=4, giving strict 45.75. At s4 use dropping the nonnegative EF term, \(ECF\le4EF\le36\), base601.5 and \(45EG\ge135\) when v nonzero. v0 never owes.

This proves every first-q cone. Together with the genuine remaining first types it proves (1) on the full original probability law. No relabeling of the scored t versus q takes place. In particular when first exterior succeeds both, the t chart and q chart are two valid checks on the same domain, not duplicate weights; use one fixed branch priority. Width-five extensions with a fifth all-incomparable point in K do not satisfy this exhaustive first-support argument.
