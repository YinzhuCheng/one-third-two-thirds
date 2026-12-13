# Q9 ord1119: unequal-root native four unit comparisons

**Paper theorem for the whole native cid323/r1 obligation.** The true held ideal \(a,b,u,v,c,r,s,H,T\) has full predecessor masks \((0,0,1,1,2,7,13,15,77)\), native cid323/r1, fixed literal \(012345678\), nonterminal. Use the actual original four unit inverse events \(v<u,c<v,r<c,s<r\). In particular r waits b,u, while s waits u,v and **not** b. H waits a,b,u,v but neither root; T waits s, thus u,v, and does not wait for b,r,H. Use D9 and the real canonical support: every exterior \(>a\), and \(>c\), \(>s\) or \(>H\). The latter follows from the genuine canonical K preemption proof: a minimal actual exception misses T too and has full predecessor mask at most 47, preempting raw8=77. No equal-root support is imported. We prove \(\Delta=3([v<u]+[c<v]+[r<c]+[s<r])-4\) strictly positive in expectation under the full original law.

Fix a complete actual exterior order. Common homogeneous spacing normalization gives rate-one exponential gaps and exact low factor \(E(\xi^j/j!)=1\) for each genuine j-mark low order. Upper excess caps \(C,R,S,H,T,U,V\) are true nested prefix sums, of shapes \(c,r,s,h,t,u,v\) with \(c\le2,r\le4,s,h,t,v\le5,u\le6\); physical relations \(U\le R,S,H,T,\ V\le S,H,T,\ S\le T\). Upper cap here always means first actual successor or true sentinel. The genuine nested moment operation
\[
M(x_1,\ldots,x_j)=\prod_i(x_{(i)}+i-1)
\]
is the expectation of the product of the actual prefixes of sorted shapes \(x_{(i)}\). More generally each real gap monomial of degree d shifts a prefix's expectation by the number of its factors inside that prefix.

For any actual low ideal J, its exact coefficient comes by appending legal low labels, adding 3 for each already-won original event, minus 4 per legal order. High-high wins are separate. In genuine s-first all these coefficients are nonnegative: masks \(77,79,95,111,127,207,223,239,255,333,335,351,367,383,463,479,495,511\) give \(1,5,42,36,56,9,92,104,192,1,6,48,78,182,15,155,287,816\). No b-low condition has been smuggled in. The true C- and H-first components are covered below; overlap is partitioned with c priority, then H, then s.

## c-first: first pay the u/v-release debt without any other row

Real a,b,c low. In J19 both u,v high; the low coefficient is −3 and the genuine \(v<u\) bonus is 9. J27 has high u and low v, baseline +3. We may drop the positive s<r bonuses in these two rows. For fixed high u,v coordinates, the actual r length is \(R-u\), while the product of H length and S/T area is
\[
G(z)=(H-z)\int_z^S(T-x)\,dx,\qquad z=\max(u,v).
\]
On the shared u/v cap swap \(u<v=x\) with its reverse; this does not change z, but it changes the real r length. The exact paired factor after integrating u from zero to x is \(3x(R-\tfrac32x)G(x)\), since the original bad length is \(R-u\) at −3 and the good swapped length \(R-x\) at +6. No exchange of u and v outside the common actual interval is made. Its primitive without \(G\) is \(\tfrac32 x^2(R-x)\ge0\) up to the actual common cap \(M\le U\le R\), so the paired mass is nonnegative against decreasing G. If \(V\le U\), the only other region \(u>V\) is favorable, and J27 is positive. The main issue is the true unilateral v>U region.

Suppose \(U<V\), and put \(X=U,\ Y=R-U,\ W_{\rm act}=V-U,\ H'=H-U,\ S'=S-U,\ T'=T-U\). These are true independent initial-X and post-X gap factors. For an upper debt bound only, replace \(W_{\rm act}\) by \(W=\min(H',S')\), which is a true prefix and is at most \(T'\). At least one of \(A=H'-W,D=S'-W\) is zero. Write \(F'=S'T'-S'^2/2\) and
\[
(G_0,G_1,G_2,G_3)=(H'F',\ F'+H'T',\ T'+H'/2,\ 1/2).
\]
The actual \(G(x)\) for \(x\le X\) is \(\sum_{j=0}^3G_j(X-x)^j\); the enlarged late integral \(L=\int_0^W(H'-z)\int_z^{S'}(T'-s)\,ds\,dz\) is the integral of \(\sum_{j=0}^3(-1)^j G_j z^j\). The unilateral negative volume is at most \((XY+X^2/2)L\), to be charged by the actual J27 and paired common-u/v net together. After dividing all these three rows by their common score factor 3, their true paired-plus-J27 donor integral is
\[
\sum_{j=0}^3 G_j\left[
Y\left(\frac{X^{j+1}}{j+1}+\frac{X^{j+2}}{(j+1)(j+2)}\right)
+\frac{X^{j+2}}{j+2}+\frac{jX^{j+3}}{(j+1)(j+2)(j+3)}
\right].
\tag{1}
\]
This is obtained by integrating \(G(x)[R-x+x(R-\tfrac32x)]\) on \([0,X]\). All its displayed terms are positive. If u shape zero these rows do not owe. Otherwise average X with shape \(\alpha\ge1\). After extracting respectively \(\alpha Y\) and \((\alpha)_2/2\), each donor coefficient increases with \(\alpha\) by rising-factorial products, so \(\alpha=1\) provides lower coefficients. It suffices to prove
\[
E L\le E[G_0+3G_1+10G_2+42G_3],\qquad
E[Y L]\le E[Y(2G_0+2G_1+4G_2+12G_3)].
\tag{2}
\]

These are common true moment inequalities. Put \(B=T'-W\), \(F_0=DB-D^2/2\); \(A F_0=0\) because A or D vanishes. Re-expand about W. The late \(L\) equals
\[
\tfrac{W^2}{2}(F_0+AB)+\tfrac{W^3}{3}(B+A/2)+W^4/8.
\]
In the first difference (2), the coefficients of \(F_0+AB,\ B+A/2,\ 1\) are respectively
\[
W+3-W^2/2,\quad W^2+6W+10-W^3/3,\quad W^3/2+4.5W^2+15W+21-W^4/8 .
\]
In the second, before multiplying Y, these coefficients are
\[
2W+2-W^2/2,\quad 2W^2+4W+4-W^3/3,\quad W^3+3W^2+6W+6-W^4/8 .
\]
W's true shape \(w\le4\), since it follows one actual positive U prefix. For the Y-weight multiply inside \(W\) if \(Y\le W\), giving initial Gamma shift \(w+1\); if \(W\le Y\), expand \(Y=W+(Y-W)\), using a shifted part and a genuinely independent post-W factor. For ordinary shape \(w\le4\) the first set has nonnegative coefficient moments; its first coefficient can be negative only at \(w=4\), where all \(A,D,B\) vanish and so does \(F_0+AB\). In the second set, shape at most 5 has the same exception only at shifted shape 5. The other coefficients are nonnegative by the rising factors: the first set's middle is \(6w+10-w(w+1)(w-1)/3\ge w+10\), its constant adds \(4.5(w)_2+(w)_2(w+2)(1-w)/8\ge0\) to positive terms. For shape \(x\le5\) the second middle is \(x(x+1)(4-x)/3+4x+4\ge2x+4\), and its constant includes \((x)_3(5-x)/8\ge0\). Thus both donor differences (2) are nonnegative, retaining the actual r-release loss from swapping u,v. No other donor row was used.

## c-first: remaining signed polynomial

On the remaining C-first rows the exact low coefficients pay as follows. With normalized expected low orders, the only negative rows not yet handled are J23 (−6, bonus 18 for \(s<r\)), J31 (−23, bonus 60), J63 (−22), J159 (−43, bonus 84), J191 (−60). J55 is zero; J183/J247 are impossible because H low forces v low. Relevant genuine donors J95,J127,J223,J255,J351,J383,J479,J511 are \(42,56,92,192,48,182,155,816\). Write
\[
F=ST-S^2/2,\quad Q=\int_0^{\min(R,S)}(R-x)(T-x)dx,\quad
L_H=\int_0^V(H-v)\!\int_v^S(T-x)dx\,dv .
\]
Keep both true root bonuses of J31/J159, and in J23 **omit** its positive s<r bonus. The resulting exact lower estimate is
\[
\begin{split}
P={}&816+182h+192t-60 EF+56EHT-22E HF\\
&+42E RHT+92E RT+48E RH+155r
 -23E RHF-43E RF+60E HQ+84E Q-6E R L_H .
\end{split}
\tag{3}
\]
All positive terms are actual donors in this same chart; the last term is precisely the adverse J23 true mass at its coefficient −6. We enlarge only its V-dependent positive volume (negative in (3)) by \(V=\min(H,S)\) if needed. Then
\[
L_H=\begin{cases}
H^2 F/2-TH^3/6+H^4/24, & H\le S,\\
H(TS^2/2-S^3/3)-TS^3/6+S^4/8,&S\le H.
\end{cases}
\]
This distinguishes the true v cutoff rather than treating r,s as sharing v.

### If \(S\le R\), first clear the real extra R portion

On the shared equal-low-release r/s interval to S, J31 and J159 can be paired exactly before T. The bad half \(r<x=s\) has T length \(T-x\); the good swapped half true T length \(T-r\), since T waits s and not r. Thus paired totals are \(H(7TS^2+1.5S^3)\) and \(-TS^2+7.5S^3\), respectively. (The latter is positive in expectation since \(t\le5\).) Unpaired r>S is favorable, giving the extra \((37H+41)(R-S)F\). Bound \(L_H\le H \int_0^S x(T-x)dx\le H SF/2\) in the negative part. The excess R−S costs at most \(3 E[S(R-S)HF]\le3(s+3)E[(R-S)HF]\le21E[(R-S)HF]\), using actual degree at most three within S, since R−S is outside. This is paid by the real 37 coefficient. Replace R by S in the remaining nondecreasing R donors, leaving the following lower bound (with true H,S,T law):
\[
P_{\rm eq}=
816+182h+192t-60EF+56EHT-22EHF+42ESH T+92EST+48ESH+155s
+E[H(7TS^2+1.5S^3)]-ETS^2+7.5ES^3-3EHTS^3+2EHS^4.
\]
For fixed s,t this is affine in h on each genuine prefix-order interval, so check \(h=0,s,t,5\). For h=0,s,5 it is affine in t on \([s,5]\), so check endpoints \(t=s,5\). Their six lower expressions for the four actual scalar s degrees have minima at least \(1326,2038,2991,4224\), respectively; these follow by the sorted moment formula (the first \(h=0,t=s\) value gives each minimum). For the diagonal h=t use \(x=t-s\); its degree-two coefficient lists in increasing powers are
\[
(1986,735,72),\ (4070,1016,66),\ (7185,1060,20),\ (11172,558,-84).
\]
The only negative last coefficient is dominated by the positive first degree on \(x\le5-s\). These are bounds on one scalar degree after a real unpaid-strip inequality.

### If \(R\le S\), enlarge S alone to the true T cap for debt

Here Q is independent of S, and all S-dependent terms in (3) are negative increasing volumes, so use S=T for their upper cost. Then \(F=T^2/2,\ Q=R^2T/2-R^3/6\); enlarge V to \(\min(H,T)\) only in its genuine negative area. If r=0, the direct bound remains positive from \(816+192t-30t(t+1)\); the H terms are positive or paid by their 56HT companion since \(E[HT^2]/EHT\le t+2\) and even at t5 the extra 182h covers the possible excess. More directly, \(-11EHT²+56EHT\ge-21EHT\ge-126h\), so 182h pays.

Assume \(1\le r\le t\le5\). At H cap \(h=0\), (3) is the C-low no-H expression bounded in the next section (take c=0). On \(0\le h\le r\), after subtracting its value at 0, the quartic in h has coefficients of \(h,h^2,h^3,h^4\) bounded below per r by
\[
(392,-230,0,-2),\ (1079,-314,0,-2),\
(1996,-398,0,-2),\ (3013,-481,0,-2).
\]
For verification its exact \(h^2\) coefficient is
\(-1.5(r+2)(t+3)(t+4)+3(r+3)(t+4)-2.75(r+4)\), decreasing in t (use 5); its \(h^3\) coefficient is \((r+3)(t+4)-1.5(r+4)>0\), and the last is \(-(r+4)/4\). The first coefficient from (3) is
\[
\begin{split}
182+56(t+1)-11(t+1)(t+2)+42(r+1)(t+2)+48(r+1)\\
-11.5(r+1)(t+2)(t+3)+30(r+1)(r+2)(t+3)-10(r+1)(r+2)(r+3)\\
-1.5(r+2)(t+3)(t+4)+2(r+3)(t+4)-1.5(r+4).
\end{split}
\]
It is concave in t, giving the stated lower bounds at \(t=r,5\). These coefficient bounds imply positive increment (use \(h^2\le r h,\ h^4\le r^3 h\) for the negative terms).

For \(r\le h\le t\) the quartic's third derivative is \(r[6(t-h)+9]>0\), and second derivative at \(h=t\) is \(-5.5r\) (only the true \(L_H\) moment contributes these higher derivatives here). Thus concave, so compare \(h=r,t\). For \(t\le h\le5\) it is affine h, so also compare h=5. At h=t and h=5 the polynomials in \(x=t-r\) have coefficients:
\[
\begin{array}{c|rrrrr|rrrrr}
r&\multicolumn{5}{c|}{h=t}&\multicolumn{5}{c}{h=5}\\
1&2016&603&-116.25&-33&-.75&3516&394&-283.75&-5.5&.25\\
2&4250&823&-306.5&-61&-1.5&6230&193&-490.5&-9&.5\\
3&7815&888&-604.75&-95&-2.25&9847&-263&-718.25&-10.5&.75\\
4&12852&576&-1038&-135&-3&14250&-1031&-958&-10&1
\end{array}
\]
They are all concave on \(0\le x\le5-r\) (even the largest positive quartic gives second derivative addition at most 192, below the negative quadratic twice), and the endpoint values are positive, with smallest 264. This proves (3) with the same real caps and without degree-profile signs.

## H-first: genuine c-high surcharge

Now a,b,u,v,H are genuinely low. The c-low portion is exactly
\[
816+192t-60EF+92ERT+155r-43ERF+84EQ ,
\]
the H=0 C-first body. For the c-high portion J143 has low −20 with genuine high hits r<c and s<r. Its adverse volume is at most \(20E[ C\min(R,S)F]\): beyond \(r>S\) the s<r hit alone makes it positive. Other actual c-high donors J175,J207,J239,J463,J495 are \(5ECF,\ 9ECRT,\ 104ECT,\ 15ECR,\ 287c\), omitting their helpful extra high hits. If \(S\le R\), pair the same root segment in the c-low block, drop unpaired positive \(r>S\), and replace R by S in the c-high positive donors. The c-high debt was already charged only within S. Thus reduce to R=S. If \(R\le S\), Q independent S; the only potentially positive S-dependent term \(5ECF\) may be netted with \(-20ECRF\) since for every positive increment of F the true R tilt is at least r≥1. Hence enlarge S to T in these terms. If r=0 the c-high terms need no payment and c-low spare positive.

Both reductions use the same lower polynomial with actual degree domains \(S=T,\ 1\le r\le t\le5,\ 0\le c\le2\):
\[
\begin{split}
P_H={}&816+192t+155r-30ET^2+92ERT-\tfrac{43}{2}ERT^2+42ER^2T-14ER^3\\
&+\tfrac52 ECT^2+9ECRT+104ECT+15ECR+287c-10ECRT^2 .
\end{split}
\]
It is affine in c on each side of the genuine prefix-order boundaries r,t: for r≥2 only c=0,2 needed, for r=1 also c=1. In t it is concave on either side of c, with quadratic coefficient \(-30-21.5r+2.5c-10ECR\) when \(C\le T\), and \(-30-21.5r+2.5(c+2)-10(c+3)r\) otherwise. Thus compare t=r,5 and the true boundary t=c if inside. Substitution gives min scalar degree bounds \(1184,1052,1152,1504\) respectively for r=1,2,3,4, retaining the exact original events. The c-low case used above is just c=0 of this expression. This pays genuine H-first strictly.

Therefore all legal original exterior words have positive same-bank signed mass. The triangular and scalar degree bounds were derived after the actual shared-segment routing; there is no residual sign sweep over exterior profiles, paths, or posets.

## Source and scope

The fixed four-unit score is the native phase-0, mode-0 comparison bank with literal `012345678`. The two original roots have genuinely different predecessor sets, and the true (T) release depends on (s), not on (r). Independent review reproduced the original low-order counts, the two unpaired regions and the full first-exterior partition. The same audited source gate applies in widths four and five. The other literals of cid323 and the separate equal-root theorem do not enter this proof.
