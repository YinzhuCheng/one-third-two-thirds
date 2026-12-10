# Q03 second round: true central 00 and both real full wings

Scope: original-capacity separated width-seven profiles with **exactly one physical 00** and both true types 30 and 03. The new mechanism covers the 63 such literal multisets, including the globally tight one-00 profile; it does not use their enumeration as proof. The 238 one-extreme and 220 no-extreme profiles remain covered by the earlier finite certificate only.

## Common true weighting and largest signed chord

For the central gap c, near-left/second-left/far-left gaps x,l,t and near-right/second-right/far-right y,r,u set A=x+l+t, B=y+r+u. Let P be the product of the other four real middle window lengths. The seven-window product is c(c+A)(c+B)P. A real 00 anchor is always in c; a label with left/right lengths A_i,B_i has conditional anchor potential (A_i−B_i)/(c+A_i+B_i). Hence R is attained by the two actual full-wing labels. Their signed chord is strictly negative, of magnitude N=E[cPAB] under the common exponential moment convention. The weighted path guard based on this true chord is
\[
G(P)=\mathbb E[cP\,\{40c^2+19c(A+B)-104AB\}].
\]

Original capacity with f0=f3=1 implies at most one middle label using l, at most one using r, and at most two mixed middle labels. With X=c+x, Y=c+y, C=c+x+y, the real four middle factors therefore have base type X,Y or C (at most two C), possibly one shell l and one shell r, on distinct factors. The far gaps t,u occur only through the two true extrema. In the comparisons after clearing their own lengths, their powers are at most one, so their unit means can be inserted.

For an oriented non-extreme pair i,j write A_i≥A_j. In the coordered case B_i≤B_j, the chord numerator is the sum of the two same-wing terms (A_i−A_j)A_j and (B_j−B_i)B_i minus the nonnegative cross determinant \(A_iB_j-A_jB_i\). The cross determinant is pointwise bounded by the extreme cross product after division by the two actual lengths. A single nonzero same-wing term is bounded by taking the corresponding full wing instead of its deeper label. The resulting extreme-to-middle comparison has a term B−H; its only delicate case is y+r−l after the outer means. Every remaining term uses l to degree at most one, and the moment of y+r−l against each such monomial is nonnegative. Both same-wing terms can be active only in the 21/12 pair. For this case the other two factors are independent of l,r; expanding the joint cleared numerator and integrating l,r gives a polynomial with 25 nonzero nonnegative monomial coefficients in c,x,y. Independent factorial expansion verified the supplied formula. This bounds their *sum*, not two unrelated maxima.

In the nested case the numerator is \((\Delta A+\Delta B)(A_j-B_j)\). Compare the two opposite-sign candidate terms separately to N. For the left candidate with H=ΔA+ΔB, the difference separates as
\[
B L_i(A L_j-A_j L_p)+A_j L_p(B L_i-HL_q)
\]
where p,q are the pure full wings. The first is pointwise nonnegative. When ΔA=0 the second is as well. In the only remaining case with A_j>0, ΔA=l, ΔB≤y, so B−H≥r+1−l after the far means. The remaining factor has left-shell degree at most one and its true moments again give a nonnegative difference. Reflect for the right candidate. Thus all residual magnitudes are bounded by the same genuine chord N.

## Paper reduction of the joint budget to elementary shell charges

In the marked expansion of P, let m of the four factors use an outside gap and k of these use a left gap. Put K=6−m. The exact charge from this choice is its baseline factorial mass in cP times
\[
40K(K+1)+19K(6+m)-104(3+k)(3+m-k).
\]
It is negative whenever m≥2. If a middle factor gains an additional allowed exterior position, retain only the center and one chosen true nearest option of each of the other three factors: all discarded newly created terms have negative charge, so the resulting 3-factor sum is an upper bound on that increment. For respectively 0,1,2,3 retained left-nearest options, the increments are (−14100,−11052,−20876,−59844) for an added near-left x, and (−14100,−1832,−168,−7860) for an added second-left l. Reflections handle the right shell. All are negative. Hence dominating by full capacity can only lower G: add missing near options to obtain two C factors, and add the two distinct shell options when absent. This is a change to an extremal admissible product for a *charge bound*, not an assertion of unchanged pair probability under modifying a true window.

The full base is C²Y² up to mirror, or C²XY. For same-wing bases, the base charge is 93280, and the left/right/mixed charge lower bounds are −23320,−35440,−13790, respectively, giving G≥20730. For opposite-wing bases, base 135584 and the two single-shell bounds −39808 each and joint bound −21696 give ≥34272. Independent factorial expansion reproduces every charge and the near-shell increment table. The actual extremal family (00,01,02,03,11,21,30) attains 20730. Its old E/Z≤1/5 sufficient bound fails because the added *actual* l/r shells increase 5N−Z; the mixed term alone is not the whole explanation. This is a common symbolic exchange plus elementary shell-charge arithmetic, with no per-window-family check in the new proof.

## Remaining one-00 branches (diagnostic)

Independent exact moment stratification for the 521 one-00 families: 63 have both extrema (now controlled as above), 238 have one, 220 have none. For one/no extrema, extrema of \(R/Z\) are below .797/.709, and even the unsigned mass of any particular pair landing in *distinct* exterior gaps is below .181/.146, respectively. This is diagnostic, not a new paper bound. In these two branches an analytic proof may exploit the large slack and need not identify a largest signed chord. For example, in the union of the missing-extreme branches it would suffice to show \(R\le Z\) and the distinct-exterior pair mass at most \(19Z/102\) with at least one strict inequality. The ordered path theorem and original outer reduction already hold by the previously audited finite certificates.
