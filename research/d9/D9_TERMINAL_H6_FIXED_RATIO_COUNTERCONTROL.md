# A genuine six-roof continuation obstructing one fixed two-event ratio

This is a counterexample to a proposed score, not to a balanced pair. In label order \(a,b,u,v,H_1,\ldots,H_6,F_1,F_2,N_1,N_2,Y,X,X'\), take complete strict predecessor masks
\[
(0,0,1,1,7,7,23,23,39,119,11,1035,1023,5119,3103,16383,49151).
\]
The strict sets are transitive. The maximum incomparable degree is nine. The indices are zero-based; an antichain of size four is \(\{3,5,6,7\}\), and four chains cover all labels, for example \((0,2,4,6,9,12,13,15,16)\), \((1,5,8)\), \((3,10,11,14)\), and \((7)\).

In the actual terminal ideal \(P\setminus U(v)\) there are six roof points and two roots, each with private roof successors. Exactly two genuine exterior points are incomparable with \(u\), and \(F_1<F_2\). The actual common successor \(Y\) has \(H_1\) as its sole retained predecessor after removing the four heads and the two \(F\)'s; it is not bare. The other actual common successors need more support. Here
\[
 (Z,N(u\prec b),N(v\prec u),N(H_1\prec v))=(156004,52544,48857,56940).
\]
One may reproduce each number by the linear-extension recurrence \(L(S)=\sum_{x\in\max S}L(S\setminus\{x\})\), \(L(\varnothing)=1\), applying it to the given transitive closure or to the closure after requiring the indicated event. In particular \(53\delta(u\prec b)+10\delta(v\prec u)=-8046\), where \(\delta(A)=3N(A)-Z\); \(H_1\prec v\) is nevertheless a balanced original pair in this example. It is the fixed two-event weighting on the whole class that fails, not the possibility of a different weight, a structural split, or a balanced pair.
