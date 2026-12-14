# TWO r8: an analytic replacement for the fully late reverse-leaf packet bound

Take the eight genuine retained labels in the order of names (a,b,u,v,c,d,w,x), with complete strict predecessor masks (0,0,1,1,2,18,5,5). These are two *selected* distinguishers, not necessarily the only ones. Fix one literal genuine exterior word and count its actual completions. We restrict to the sector u,v,c,d genuinely after the first exterior point, with cutoff ranks
\(1\le h_u\le h_v\le3,\ h_u\le h_w<h_x\le4,\ 1\le h_c\le h_d\le4\).
The original minimum-zero rule gives \(h_b=0\), and \(h_a=0\). Thus before the first exterior, a,b appear in either of two orders, each with the same count. We prove strict positivity of the original raw signed score \(3(N(vu)+N(cv)+N(xw)+N(wc))-4Z\) for this sector of every actual exterior word. No output is assumed for early or ordered-leaf sectors.

For the actual physical c,d gaps \(1\le r\le s\), retain c,d in their genuine order, including at a common gap. Write \(F(h)=h+[r\le h]+[s\le h]\) and \((U,V,W,X)=F(h_u,h_v,h_w,h_x)\). For the actual u slot \(i\in[1,U]\), put
\[
A=W-i+1,\quad B=X-i+1,\quad M=\max(0,\min(A,r-i+1)).
\]
The original exact kernel (see [the original four-event proof partition](D9_TWO_DISTINGUISHERS_ALL_TEN_REFERENCES.md)) is
\[
\Phi(A,B,M;f)=(3f-4)A(B+1)+\tfrac32 A(A+1)+3M(B+1).
\]
Indeed the w,x count is \(A(B+1)\) (two labeled orders in a shared gap), and their two hit counts are \(A(A+1)/2\) and \(M(B+1)\). For the \(i\) genuine v positions before u, the score is
\[
P_i=i\Phi(A,B,M;1)+3(i-r)_+A(B+1).
\]
For each true v slot \(l=i,\ldots,V\) after u, add
\[
L_{il}=\Phi(A+[l\le W],B+[l\le X],M+[l\le\min(r,W)];[l>r]).
\]
These partitions fix the chronological order even in a tie. All calculations below are per early a,b order. Dropping nonnegative terms or charging unoccupied negative terms produces a lower bound on this same sum; it never changes a probability measure. The artificial splits at \(r\) or \(W\) are applied only to the actual v slots.

Two convenient identities: if \(i>r\),
\[
P_i=A[(2i-3r)(B+1)+\tfrac32i(A+1)].
\]
For any after-u slot with \(l>r\), write its updated counts as \(A',B'\) (with \(M\) unchanged). Its score is \((3M-A')(B'+1)+3A'(A'+1)/2\). If \(M\ge1\), this is nonnegative: \(A'\le6,\ B'+1\le8\); for \(A'\le3\) both terms are nonnegative and for \(4\le A'\le6\), \(3A'(A'+1)/2-8(A'-3)>0\). For \(M=0\) the score is \(A'(\tfrac32(A'+1)-(B'+1))\). Always \(V\le5\); if \(r=4\) then \(V\le3\).

## 1. \(h_w=1\)

Here \(h_u=1\). For \(r\ge2\), only \(i=1\), and \(W=M=1\). The before-u and \(l=1\) terms sum to \(2B+5+(5-2B)=10\). At most two more slots \(2\le l\le\min(r,V)\) owe anything (if \(r=4\), then \(V\le3\)); each is \(2-B-[l\le X]\ge-5\), so the total is nonnegative. At \(r=1<s\), \(W=2,M=1,i=1\) for the first u position. The pre and \(l=1\) terms give \(16-5X\), and \(l=2\) gives 18; all later slots nonnegative. There is also the actual u slot \(i=2\): its pre term is \(X+6\), and \(l=2\) gives \(7-2X\); their sum \(13-X\) is positive. At each further actual \(l\ge3\) the \(i=2\) term is at least \(2-X\) (it is after W), while the \(i=1\) term at the very same \(l\) is at least \(X+10\) (\(A'=2,M=1\)). Thus the additional v slots contribute nonnegatively on the same carrier. At \(r=s=1\), \(W=3,X\le6,U=3\). For \(i=1\), the pre and mandatory \(l=1,2,3\) give \(84-12X\ge12\), and remaining slots are nonnegative. For \(i=2,3\), the joint lower bound is nonnegative as follows: \(P_i=A[(2i-3)(B+1)+3i(A+1)/2]\) with \(A=4-i\); all after-u scores are at least \(-5\) (here \(B'+1\le7\)), at most four for \(i=2\) and three for \(i=3\). The pre terms respectively are at least \(2(4+9)=26\) and \(3\cdot3+9=18\), more than these debts. Thus the always-legal \((r,s)=(1,1)\) is strict.

## 2. \(h_w=2\)

First assess only \(i=1\) when \(r\ge2\). At \(r=s=2\), \(W=4,M=2\), pre \(2X+32\), and at most two negative \(l\le2\) each \(23-11X\). Bound \(78-20X\ge-42\). At \(r=2<s\), \(W=3,M=2\), pre \(3X+21\), and at most two negative \(l\le2\) each \(16-7X\). Bound \(53-11X\ge-13\). In both applications the early term is indeed negative, since \(X\ge W+1\). At \(r\ge3\), \(W=M=2\), pre \(4X+13\), \(l=1,2\) cost at most the negative part of \(12-3X\), and there is at most one further early slot \(l=3\), costing at most the negative part of \(5-2X\). Its lower bound is \(2X+18\) for \(X\le4\), \(42-4X\) for \(X\ge4\). After-\(r\) terms are all nonnegative by \(M\ge1\). There is at most one \(r=s=2\) and two \(r=2<s\), so debt at most \(68\) for \(i=1\).

Additional real u slots for \(r\ge2\) occur only if \(h_u=2\). For \(r=s=2\), \(i=2\) has pre \(36\) and mandatory \(l=2\) score \(20-10X\); hence at worst \(-4\), with all later slots nonnegative. At \(i=3,4\), pre at least \(12\), and every after-u slot at least \(-3\), because \(M=0,\ A'\le3,\ B'+1\le6\). At most three such slots. For \(r=2<s\), \(i=2\) gives pre plus mandatory \(l=2\) equal to \(30-4X\ge6\) and the remaining terms nonnegative. The other possible \(i=3\) has pre \(9\) and at most three after-u terms each at least \(-3\), including those after \(W\). For \(r\ge3\) the only additional u slot is \(i=2\), whose pre \(4X+6\) and mandatory \(l=2\) score \(7-2X\) dominate the possible \(l=3\) debt \(2-X\). All later slots nonnegative. Combined \(r\ge2\) debt is at most \(72\).

At \(r=1<s\), both u slots \(i=1,2\) are real. For \(i=1\), pre and mandatory \(l=1,2\) give \(56-11X\) if \(W=3\), \(87-17X\) if \(W=4\); additional l slots nonnegative as \(M=1\). For \(i=2\) pre is \((W-1)X+3(W-1)W\). If \(W=3\), \(l=2\) has score at least \(-3\) (here \(A'=3\)), and up to three other slots each at least \(-5\), including after W (here \(A'\in\{2,3\}, B'+1\le7\)). This leaves \(8\) if \(X\le5\), or \(12\) if \(X=6\); both cover the \(i=1\) term. If \(W=4\) all four possible slots are at least \(-3\) (here \(A'\in\{3,4\}\), \(B'+1\le7\)); pre at least \(51\) leaves \(39\), covering the \(i=1\) term. At \(r=s=1\), \(W=4\) and the mandatory \(i=1,2,3,\ i\le l\le3\) gives \(255-21X\ge129\); the three \(P_i+\sum_{l=i}^3L_{il}\) are respectively \(128-19X,\ 88-5X,\ 39+3X\) by substitution. The only further slots for these three u gaps are \(l=4,5\), nonnegative for \(i=1\), at least \(-3\) each for \(i=2,3\). Thus the genuine earliest packet contributes at least \(117\). In either \(r=1\) sector any u slot not already read has \(i\ge3\), with pre at least \(12\), all after-u slots at least \(-3\) (as \(B'+1\le6\)) and at most three of them. Therefore the earliest packet pays all \(72\) raw debt of its own true exterior word, leaving at least \(45\).

## 3. \(h_w=3\)

Here \(h_x=4\), \(X=6\), \(V\le W\). Start with only \(i=1\) for \(r\ge2\). If \(s\le3\), \(W=5,M=r\), pre \(10+21r\), at most \(r\) early terms \(24r-105<0\). Lower bounds \(-62,-26\) for \(r=2,3\), respectively, with multiplicities at most two and one. If \(s=4,r\le3\), \(W=4,M=r\), pre \(2+21r\), at most \(r\) early terms \(24r-91<0\); bounds \(-42,8\). At \(r=s=4\), \(W=M=3\), pre \(60\), at most three early terms \(-2\). In each band later terms nonnegative. Thus \(i=1\) debt at most \(192\).

At \(r=1<s\), read the true first two u slots. For \(i=1\), pre and mandatory \(l=1,2\) give \(-15,-11\) at \(W=4,5\) respectively, remaining \(l\) nonnegative since \(M=1\). For \(i=2\), the pre term is \(6(W-1)+3(W-1)W\), while each \(l\le V\le W\) gives \(W(3(W+1)/2-7)\ge2\). Thus these two u slots together are positive. At \(r=s=1\), the true \(i=1,2,3\) terms with the mandatory \(i\le l\le3\) give \(28,104,105\); later terms respectively \(39,10,6\) if present, so the earliest packet offers \(237\).

Now include all remaining actual u slots. When \(i>r\), put \(\Delta=X-W\le2\), since \(r=s=4\) cannot occur here. All after-u terms are \((A+1)((A+2)/2-\Delta)\ge-1\), with at most \(A\) of them. The bracket of \(P_i/A\) exceeds 1: when \(i\le3\), \(2i-3r\ge3-i\ge0\); otherwise use \(B+1=A+\Delta+1\le A+3\) and \(2i-3r\ge3-i\) to bound that bracket below by \((3+i/2)A+9-3i/2>1\) for \(i\le5\). This covers all remaining \(r=1\) slots and all slots with \(i>r\).

For the other added slots \(i\le r\), \(r=2,3\) has \(M=r-i+1\), and all \(l>r\) nonnegative. At \(r=2\) there is just \(i=2\); pre plus mandatory \(l=2\) equals \((9A^2-65A+106)/2>-6\) by completing the square. There are at most three such packets. For \(r=3\), the common \(l\le r\) term is negative, so take all \(r-i+1\) such positions as a lower bound. The resulting joint lower bounds at \(i=2,3\) respectively are \(20+8(4-A)+6(4-A)^2\) and \(24-6(3-A)+6(3-A)^2\) (both positive for the true \(A\le4\)). At \(r=s=4\), \(W=3,M=A\), \(i=2,3\) have pre at least \(39\) and at most two early charges each no worse than \(-3\). So the debt for all these added u slots is at most \(18\). The earliest reserve \(237\) pays the entire \(192+18\) bill once within the same true exterior word, with at least \(27\) left.

No exterior rank scan or ten packet minima are used. This replaces only the fully late \(h_u\le h_v,\ h_w<h_x\) packet computation, not the other r8 branches.


**Independent scope check.** The grouped large positive reserves and the genuine negative packets are within the same retained real exterior word. This closes the stated remaining reverse-leaf sign kernel for true non-strict late u and v; it does not establish a whole-original P grade. The already-checked strict-late paper replacement is a different branch and is not recounted here.
