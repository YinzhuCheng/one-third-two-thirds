# TWO r8, fully late ordered leaves and nonnested v cutoff

Use the original complete eight masks (0,0,1,1,2,18,5,5), in the order \(a,b,u,v,c,d,w,x\). These are two selected distinguishers, not necessarily the only two. Fix an actual exterior word; its completion counts, not an induced uniform law after deletion, are used throughout. This proof treats exactly the fully late sector \(u,v,c,d\) all after the first exterior and
\[
1\le h_u\le h_v<h_w\le4,\quad h_v\le3,\quad h_u\le h_x\le h_w,
\quad 1\le h_c\le h_d\le4 .
\]
The original minimum-zero rule forces \(a,b\) early. The intended original four unit events are \(v<u,c<v,x<w,w<c\); write the signed raw score as \(3\sum N-4Z\). No other sector's funds appear below.

## Exact same-word normalization

Retain the actual \(c,d\) gap pair \(1\le r\le s\) and their true literal order. Put \(F(h)=h+[r\le h]+[s\le h]\), so \(U,V,W,X=F(h_u,h_v,h_w,h_x)\) are eligible positive gap counts on the retained word. At the actual \(u\) slot \(i\in[1,U]\) set
\[
 A=W-i+1,\quad B=X-i+1,\quad M=\max(0,\min(A,r-i+1)),\quad N=V-i+1,\quad n=i+N,\quad m=\min(N,M).
\]
Thus \(1\le B\le A\le6\). Before \(u\), there are \(i\) true \(v\) placements and \((i-r)_+\) also have \(c<v\). After \(u\), all \(N\) true \(v\) placements lie at \(l=i,\ldots,V\), and therefore increment \(A\) by one. The first \(m\) of these are \(l\le r\); just these increment \(M\) by one. The first \(q=\min(N,B)\) increment \(B\) by one, since \(l\le X\) is exactly that condition. This interpretation includes both true orders with \(u,v\) in the same physical gap, never two copies of one true order.

For updated counts \(A',B',M'\), the exact leaf mass is \(B'(A'+1)\) (two labeled orders on common slots). The \(x<w\) count is \(B'(A'+1)-B'(B'+1)/2\); the \(w<c\) count is \(M'B'+\min(M',B')\), the second term counting the extra same-slot leaf order only in genuinely shared slots before \(c\). If \(f=[v<u]+[c<v]\), the resulting signed contribution is
\[
 (3f-1)(A'+1)B' +3M'B'-\tfrac32B'(B'+1)+3\min(M',B').
\]
Throughout one \(i\) packet, normalize its total by the true \(B\) (not by each updated \(B'\)). The formula is an algebraic function \(S(B)/B\) of integer \(B\in[1,A]\), holding all other parameters fixed. The base expression ignoring the \(B'=B+1\) updates, after collecting terms independent of \(B\), is
\[
 \mathrm{const}-\tfrac32nB+
 3\big[(n-m)\min(M,B)+m\min(M+1,B)\big]/B .
\]
For \(l\) after \(u\), put \(K_0=-A+1+3M\) for its early \(l\le r\) range and \(K_1=2(A+2)+3M\) for its late range. The correction from each actual unit update \(B\mapsto B+1\) is
\((K_j-3(B+1)+3[B<M'])/B\), with \(j=0,1\) as appropriate. This follows by subtraction of the displayed signed expression, including the min term.

The normalized expression is nonincreasing in \(B\):
* If \(B\le M\), the min terms in the base are constant after normalization; each updated slot is early and its correction is \((K_0-3B)/B\). The total correction is \(q(K_0-3B)/B\). For \(B\le N\) it decreases. For \(B\ge N\), its positive discrete variation, when \(K_0<0\), is at most \((A-1)/(B+1)\le5/2\), less than the base drop \(3n/2\ge3\).
* If \(B\ge M\), the min numerator in the base may be written \(Mn+m\) and the correction at updated slots may omit \([B<M']\). Both conventions hold even at \(B=M\) because the resulting \(3m/B\) excess of the base cancels the omitted \(3m/B\) updates (there are exactly \(m\) such early updates). If \(B\le N\), use \(q=B,\ m=M\): the expression is
\[
 \mathrm{const}-(3n/2+3)B+3M(n-A)/B .
\]
Any upward variation from its reciprocal term is at most \(3(6-n)/(B+1)\), since \(M\le B,A\le6\). On a step wholly in this range \(N\ge B+1\); hence \(n\ge3\) and the upward variation is at most \(9/2<3n/2+3\). If \(B\ge N\), the reciprocal numerator instead is
\[
 N(2A+1+6M)+3Mi-3Am .
\]
It is nonnegative: for \(M=0\) this is immediate, and otherwise \(m\le N\) and \(A\le6\) give a lower bound \(N(1+6M-A)>0\). Thus the base linear drop and this reciprocal term both decrease. At \(B=N\) the formulas agree; the argument never needs a rank that is not in the original count.

Consequently the actual packet satisfies \(S(B)\ge (B/A)S(A)\) per u slot, where \(S(A)\) is the algebraically evaluated equal-leaf cap count on this same \(u,c,d\) packet. We do not assume that \(B/A\) is constant across packets. In particular negative lower terms will be charged with multiplier at most one, and positive donors with their own genuine lower multipliers.

## Equal-cap algebra, and a real donor before rescaling

At \(B=A\) the before-u contribution is
\[
 P=(A+1)\{i(A/2+3M)+3(i-r)_+A\}.
\]
For each of the \(m\) after-u early placements its score is
\(L=(A+2)[-5(A+1)/2+3(M+1)]\), and for each after-u late placement it is \(R=(A+2)[(A+1)/2+3M]>0\). So the exact equal-cap total is \(P+m L+(N-m)R\). If \(i>r\), everything is positive.

Suppose \(i\le r\le h_v\). The true retained v cap has \(V\ge r+1\). Hence \(m=M=r-i+1\), and there is at least one late after-u slot. Replacing \(i\) by 1 only in \(P\), the equal-cap score is bounded below by
\[
 g(A,M)=(1-5M/2)A^2+(2+3M/2+3M^2)A+1+10M+6M^2 .
\]
It is concave for \(M\ge1\), hence bounded below by its endpoints on \(1\le A\le6\): at 1 all combined coefficients give \(4+9M+9M^2>0\); at 6 it is \(24(M-1)(M-2)+M+1>0\) for integer \(M\ge1\).

If \(r>h_v\), then \(V=h_v\le3\), \(N=V-i+1\) and \(M\ge N+1\) (both \(r\) and \(W\) exceed \(V\)). All \(N\) after-u slots are early. The expression \(P+NL\) increases with \(M\); lower \(M\) to \(N+1\). If \(i\ge2\), \(A\le5,N\le2\); after dividing by \(A+1\), possible negative contribution is at most \((4/3)N(9-3N)\le8\), while \(i\cdot3(N+1)\ge12\) already pays it. If \(i=1\), the resulting polynomial in \(A\) is concave with leading coefficient \((1-5N)/2\). On the true interval \(N+1\le A\le6\), at \(A=N+1\) both contributions are nonnegative, and at \(A=6\) it equals
\[
 42-71N+24N^2=24(N-1)(N-2)+N-6\ge-5
\]
for \(N=1,2,3\). Thus in the entire actual fiber only the \(i=1,\ r>h_v\) slots may owe, and at worst 5 each even after scaling by \(B/A\le1\). There are at most six admissible pairs of gaps \(r,s\) with \(r>h_v\), because \(1\le r\le s\le4\) and \(h_v\ge1\).

Finally \((r,s)=(1,1)\) is always a genuinely legal pair in this late sector. After retaining \(c,d\), the actual \(i=2,3\) u slots both exist, since \(h_u\ge1\). Here \(M=0,\ W\ge4,\ X\ge3\). On these two slots the before-u equal-cap reserves alone are at least \(48,45\) respectively: for \(i=2\) it is \(4A(A+1)\) with \(A\ge3\), and for \(i=3\) it is \(15A(A+1)/2\) with \(A\ge2\). Their actual rescaling multipliers are at least \(2/5\) and \(1/4\) respectively, since the true \(A\) are at most 5 and 4, and true \(B\) at least 2 and 1. Both slots have only positive after-u terms at the equal cap. Thus the two separate donors supply \(48(2/5)+45(1/4)=609/20>30\), which covers the whole worst bill in genuinely different pairs of this same exterior word. The same argument applies to each of the two actual early \(a,b\) orders. No finite sign table, reweighted exterior law, or early-c/u/v inventory enters. This proves precisely the nonnested ordered-leaf fully-late branch.


**Review and scope.** The exact same-gap counts, the threshold equalities, the monotone normalization and the two donor capacities were independently checked. Together with the other fully late branches, this leaves only early u for the four-inverse reference once the disjoint v-early/u-late result is included. No whole-key grade is changed.
