# Width 8 to 7: integrated shell interchange and one-sweep fibre pricing

## Q1: four separated profiles

Scope: a named 10 window, two 11 windows, 20 with either 20 or 30, 02 with either 02 or 03. Physical reflection treats 01. Use the completely separated exterior order, fixed path and all seven actual window lengths. No central-only label is manufactured. The hard same-wing comparison has a paper proof by pairing; the full conclusion uses a small shared scalar moment calculation, not four comparison matrices.

Use independent unit exponentials for the seven gaps; homogeneous degree-seven expectations equal 13! times the simplex integrals. Let c be the central gap, x,y the nearest left/right gaps, l,t the next two left gaps, r,u the next two right gaps. Put s=c+x, v=c+y, M=s+y, A=s+l, A'=A+ηt, B=v+r, B'=B+ξu with η,ξ in {0,1}. Common weight W=s M² A A' B B'. The anchor is s. Let N be the magnitude of the signed residual on the deepest cross edge and R the range of anchor potentials.

If η=1, the pointwise residual magnitudes on A'→A and A'→B' are (t/A')(l/A) and (1−s/A')(1−c²/(sB')). Write B'=B₀+z using the outermost active right gap z; U=sB₀−c² and P=M²B. After multiplying the cross-minus-same difference by W, the result is
\[
P[A l U + A t U + s A l z - s B_0 l t + s^2 t z].
\]
P is independent of t and nondecreasing in z. Pairing the actual gaps z,t in the symmetric gap law justifies replacing the positive term P sAl z by P sAl t in the lower bound on the integral. The resulting coefficient of Pt is s²B₀−Ac²+sAl ≥ cs(s−c)+l(s²−c²)+sl²≥0. This proof does not assume W invariant or assert pointwise extremality. If η=0 the left-same residual vanishes.

Coordered pure-left/right residuals grow with the two actual wing depths; left/M is also dominated since y/M≤1−c²/(sB'). The mixed anchor potentials lie between the two extremes. For the remaining comparisons integrate l,t,r,u first. Set L=s²+(2+η)(s+1), K=v²+(2+ξ)(v+1), U_L=(1+η)s+2+η. With expectation over c,x,y:
\[
\begin{aligned}
Z&=\mathbb E[sM^2LK],\\
N&=\mathbb E[M^2U_L(sK-c^2(v+1))],\\
R&=2Z-\mathbb E[s^2M^2(s+1)K]-\mathbb E[c^2M^2L(v+1)],\\
J&=\mathbb E[M^2L(s(v+1)-c^2)] \quad (\xi=1;\text{ otherwise the right-same residual is zero}),\\
T_j&=\mathbb E[yML(sK-(sv+cx)(v+1+j\xi))]\quad (j=0,1).
\end{aligned}
\]
J is the right-same magnitude and T₀,T₁ are the two mixed/right residuals. Independent factorial substitution E[c^i x^j y^k]=i!j!k! reproduced the respective minima: Z−5N ≥11732; 9Z−10R≥13858; T₀,T₁≥332; N−T₀≥4584, N−T₁≥4812; N−J≥1528 on ξ=1. These are scaled homogeneous moments; some far gaps have already been integrated. Thus E=N≤Z/5 and R≤9Z/10; 21R+102E≤39.3Z. No assertion about crossed orders follows.

## Q2: explicit prices versus a proof of the budget

On the named q233 two-order fibre, build each skew matrix T under its own original four-account weight. For fixed distinct s,t, legal edges exclude i=t, j=s, i=j and s→t. Put h_i=Σ_j T_ij/7 and remove endpoint-adjusted potentials α_i=(7−[i=s])h_i, β_j=−(7−[j=t])h_j from w_ij T_ij, leaving D_ij. Their total is 6(h_s−h_t).

For fixed other nonnegative row prices, c_j=max(0,max_{k≠i}(D_kj−u_k)). The exact cost depending on u of the current row, up to a constant, is u+Σ_j(D_ij−c_j−u)_+. Its minimum is attained on the interval between the two largest nonnegative breakpoints (with zeros padded), because the slope jumps from nonpositive to nonnegative there. Thus taking the lower endpoint never raises the joint budget. Starting with half the positive row maximum and making a single ordered row sweep gives explicit feasible prices α_i+u_i and β_j+max(0,max_i(D_ij−u_i)). This is a general real-matrix lemma, not a budget bound. A column contested by multiple rows buys the maximum residual, not their sum. Under physical reflection and path reversal the pricing vectors transpose and the endpoints exchange; the sweep need not itself commute with reflection.

The submitted verifier was inspected for endpoint filtering, sign/reflection, factorial weighting, and integer scaling (actual scale 14; the opening scale-28 comment is stale). A separate implementation checked both weights and 42 endpoint pairs on the earlier true four-account fixture; all passed, maximizing at 7.11907 and 7.46245 times Z on that fixture. The reported maximum over 157,044 relaxed profiles is approximately 10.89836Z; that full new sweep was not independently rerun here. The earlier independently audited Hungarian certificate remains the proof-bearing uniform result. The next mathematical task is a uniform bound for the cost of the displayed sweep, not another matching computation. This is a distinct open analytic step from feasibility and coordinate monotonicity.
