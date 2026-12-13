# A fixed three-comparison bound from two earliest-successor cutoffs

Write \(p(x,y)=\Pr(x\prec y)\) under the original uniform extension law of a finite poset. Assume:
- \(a,b\) are the only minimal elements, and the complete strict predecessor sets of \(u,v,c\) are \(\{a\},\{a\},\{b\}\), respectively.
- Put \(K=P\setminus U^+(c)\), where \(U^+(c)\) denotes the strict successors of \(c\). Every element of \(K\setminus\{a,b,u,v,c\}\) is actually above both \(b\) and \(u\), and there are at most six such elements.
- A fixed \(R\in K\setminus\{a,b,u,v,c\}\) is actually above \(v\).

Then the three fixed comparisons satisfy
\[
p(b,a)+p(v,u)+p(c,R)>1 .
\]
All are genuine incomparable pairs. In particular, a majority reference that places \(a\prec b,\ u\prec v,\ R\prec c\) cannot have all three of those directions above \(2/3\).

## Proof, with no finite sign checks

Condition on a fixed real order of the labels retained after deleting \(a,b,u,v,c\). Use the order-polytope model: the ordered coordinates of these retained labels are uniform on their order simplex before multiplication by the volume of the admissible deleted coordinates. There is no uniform-fibre assumption for original extension counts. Let \(\xi\) be the first retained coordinate; let \(U,V,C\) be the first true retained successors of \(u,v,c\), with missing successor given endpoint 1. Call the coordinate of the fixed \(R\) by \(r\).

Every retained label is either in \(K\), hence above \(b,u\), or above \(c\), hence above \(b\). Therefore \(b<\xi\), and \(\xi=\min(U,C)\). The proof below uses \(a<\xi\) only when \(U=\xi\), when it follows from \(a<u<U\). If \(C=\xi\), \(c<R\) is true word by word; choosing \(0<b<a<\xi\) and placing the remaining deleted points sufficiently early shows \(p(b,a)>0\) on every such retained order. These fibres give a strictly positive three-comparison sum minus one without any further bound on \(a\).

Suppose now \(U=\xi<C\). Put \(B=(V-\xi)/\xi,\ D=(C-\xi)/\xi,\ A=(r-\xi)/\xi\). Because \(v<R\) in the poset, \(A\ge B\). The true joint deletion volume divided by \(\xi^5\) is \(Z_*=(1/3+B/2)(1/2+D)\): on scaling \(a,b\) by \(\xi\), they range independently over \([0,1]\), with density \((1-a)(1+B-a)(1+D-b)\). At fixed \(a,b\), the coordinates of \(u,v,c\) are uniform on their respective true intervals. Directly integrating their events gives true unnormalized volumes, all in the same \(\xi^5\) units:
\[
\begin{aligned}
N_*(b,a)&=1/15+B/8+D/12+BD/6,\\
N_*(v,u)&=(1/6)(1/2+D),\\
N_*(c,R)&=(1/3+B/2)(1/2+\min(A,D)).
\end{aligned}
\]
For example, the second event is an interval triangle of area \((1-a)^2/2\), and the third uses the actual upper cutoff \(\min(r,C)\).

Before multiplying by \(Z_*\), integration in gap coordinates under the factor \(\xi^5\) gives a Dirichlet law with first parameter 6 and all remaining parameters 1, including the terminal gap. Let \(n,m\) count the consecutive gaps from \(\xi\) to \(V,C\), and \(l=\min(n,m)\). As at most six retained labels before \(C\) can lie in \(K\), \(m\le6\), also when \(C=1\). The two gap blocks are initial segments from the same \(\xi\), so their true overlap has size \(l\). With \(T=\min(B,D)\),
\[
E B=n/5,\quad ED=m/5,\quad ET=l/5,\quad
E(BD)=(nm+l)/20,\quad E(BT)=(nl+l)/20.
\]
These follow by the factorial simplex integral for one or two marked gaps: with the factor \(\xi^5\), dividing by \(\xi\) contributes \(1/5\), dividing by \(\xi^2\) contributes \(1/(5\cdot4)\), and a repeated gap in the product has the additional factorial \(2!\).

Since \(\min(A,D)\ge T\), the integrated three-event score \(3(N_1+N_2+N_3-Z)\), in these common positive integration units, is at least
\[
9/20+3n/40-m/20-(nm+l)/20+l/5+3(nl+l)/40.
\]
For \(n\le m\) this is \(9/20-m/20+n(6-m)/20+3n^2/40\ge3/20\). For \(n\ge m\) it is \(9/20+7m/40+(nm+3n)/40>0\). These two algebraic cases exhaust the true orders; no individual event was optimized over different retained words. Summing the unnormalized true scores over all retained orders proves the claim.

## The same exact moments when the fixed R is incomparable with v

Drop the assumption \(v<_P R\), with all other hypotheses unchanged. Keep the *same* actual cutoffs and the same named \(R\); the identities for \(Z_*\) and the event volumes above are still exact. They no longer imply \(A\ge B\). Let \(j\) count gaps from \(\xi\) to \(r\), and \(\tau=\min(j,m)\). The two-event score \(3N(b,a)+3N(c,R)-2Z\), for a fixed retained order with \(C>\xi\), is exactly the following times the common positive integral of \(\xi^5\):
\[
\frac{11}{30}-\frac m{12}+
\frac{(5-m)n-\min(n,m)}{40}
+\frac\tau5+\frac{3(n\tau+\min(n,\tau))}{40}.
\]
Indeed, before integration this score divided by \(\xi^5\) is
\(11/30+(5/8)B-(5/12)D-BD/2+(1+3B/2)\min(A,D)\).
The only new mixed moment uses the intersection of two genuine initial gap segments, of sizes \(n,\tau\); its size is \(\min(n,\tau)\).

If \(m\le4\), the first two terms are at least \(1/30\), and \((5-m)n\ge\min(n,m)\). If \(R\) is not the first retained point, \(j\ge1\), so \(\tau\ge1\) in this branch. Using \(m\le6\), \(11/30-m/12+\tau/5\ge1/15\), while the remaining terms are nonnegative since \((5-m)n-\min(n,m)+3n\tau\ge(7-m)n\). With \(C=\xi\) the event \(c\prec R\) itself makes the two-event score strictly positive. Hence:
- if the actual set \(K\setminus\{a,b,u,v,c\}\) has at most four elements, the two fixed inverse probabilities always sum to more than \(2/3\), regardless of where the fixed \(R\) sits relative to \(v\) in the poset;
- with up to six such elements, only words whose **first retained label is the fixed \(R\)** and whose \(c\)-cutoff spans five or six gaps can owe negative mass. No paperwork about source prefixes makes this true-word condition automatic.

A true diagnostic for the second point is supplied by masks \((0,0,1,1,2,7,15,15,15,79,719,19)\), extending raw cid350 with original marked reference \(\texttt{012354786}\). The actual degrees of incomparability in label order are \((2,3,4,5,9,8,5,6,7,5,4,8)\); the antichain \(\{4,5,6,7,8\}\) and chain cover \((0,2,5),(1,4,11),(3,6,9,10),(7),(8)\) certify exact width five. In the real retained word \((5,6,7,9,10,8,11)\), one has \(m=6,n=1,j=0\) and the normalized two-event score is \(-11/60\). But the entire poset has \(Z=31,365\), \(N(b,a)=10,530\), so the whole-poset fixed event \(b\prec a\) already exceeds \(1/3\). This is a failure of pointwise sign, not an obstruction to the global score. No new source keys follow from this extension of the theorem without proving their full admissible continuations.

## Source applications and scope

The original width-five double-chain convention has \(|K|\le11\) and \(Q_0=\{a,b,u,v,c\}\) as the fixed initial topological naming prefix; the actual full remainder of \(K\) is canonically named by lexicographically minimizing the strict predecessor masks. For the three literal source occurrences below, all displayed additional labels are actually above \(b,u\) and there is a displayed mask at least \(15\) because the fixed \(R\) is actually above \(v\) as well. If a true unmarked \(K\)-label is not above \(b\), choose a minimal such unmarked label. It cannot have a displayed additional predecessor or an unmarked predecessor also above \(b\). Its strict predecessors are among \(\{a,u,v\}\), so its mask is at most \(13\). Move it before the first displayed mask at least \(15\), keeping its true predecessors ahead of it. This contradicts canonicality of the real full naming. The same reasoning for a label not above \(u\) gives mask at most \(11\). Thus *every* legal continuation has the required \(K\)-support, not just the labels shown in the source row. The original source gives \(D(c)=\{b\}\) and the two-minimum assumption before this canonical comparison.

| one-based cid/reference | raw strict predecessor masks | literal reference | fixed R raw index |
|---|---|---|---|
| 8/1 | 0,0,1,1,2,15 | 012354 | 5 |
| 34/1 | 0,0,1,1,2,7,15 | 0123645 | 6 |
| 54/1 | 0,0,1,1,2,15,15 | 0123645 | 6 |

All three are phase 0, mode 0, with the same fixed inverse directions. The normalized identity audit for these three keys gives SHA-256 5837165983195b6356e079e790f8784a374c32d7d8f202c4f6c76ae916055239; its complete original-alias payload digest is 459103ed049b32a03ca33ad4e9dee4d28006b988612fb072f95d303b56b9ec68. This proof does not transfer to the remaining 192 keys in the same source family, where the actual fixed \(R\) is incomparable with \(v\). An extra later marked \(v\)-successor does not imply \(A\ge B\) for this fixed \(R\).
