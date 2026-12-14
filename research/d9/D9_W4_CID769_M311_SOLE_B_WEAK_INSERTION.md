# The sole B branch of M311: a monotone acceptance argument

For the actual width-four D9 native cid769/r1, fix the ten-point marked ideal of complete masks $(0,0,1,1,7,7,23,23,39,87)$, literal reference 0123456789, and the true extra roof of mask 311. Thus the seven-point roof $H$ consists of $r,s,6,7,z,9,M$, with $6<9$ and $M$ waiting for $r,s,z$ but not for the three private names 6,7,9. Every exterior label waits for $v$ by D9. Suppose there is exactly one exterior $X$ incomparable with $u$, with complete predecessors $a,b,v$. Every other exterior waits for both $b,u$. The unique possible exception $C^*$ incomparable with $X$ may be absent or have arbitrary allowed roof support. Then for the original law
$$
\frac{21}{2}\delta(u<b)+\delta(v<u)+\frac{1}{60}\delta(s<r)>0.
$$
All three comparisons reverse the fixed original reference. This is only the stated M311 branch, not all cid769.

## Real exteriors and the ordinary-first sum

Point $X$ spends eight incomparable labels on $u,H$; hence there is at most one $C^*$. Every other ordinary point waits for $X$. A weak point is an ordinary exterior missing $z$; the other ordinary points are strong. There are at most three weak points because $z$ already spends six incomparable labels. Fix the entire real roof word, the literal ordinary order, and the physical roof gaps of every strong and later weak label. Write $K$ for the first strong gap (or the true terminal gap 7 if no strong), and $k$ for the number of weak labels literally preceding that first strong. Same-gap literal orders count separately. For $k\ge2$, 7 must already be out at that boundary: it has seven fixed incomparables, and two such weak points plus the first strong would use three more if 7 were absent. For $k=3$, 9 must be out by the same argument with six fixed incomparables. At a true strong boundary $z$ is already out. Thus $K\ge4$ or $K\ge6$ respectively; these also hold at the sentinel. A real $K=2$ requires $s,z$ as the first two roof labels.

If the first ordinary label is a normal (not $C^*$) at physical gap $n$, restore $X$ before it. After the genuine head orders $abu,aub,bau$, the slots for $v$ for each $X$ roof gap $j=0,\ldots,n$ number $j+3,j+3,j+2$; the hits for $v<u$ are $2,1,1$. There are also exactly three head placements in which $X$ precedes $u$. Thus the completion count and score excluding the root event are
$$Z(n)=11+11n+3\binom n2,\qquad g(n)=-11+13n-\tfrac32n^2.$$
The root event adds $\sigma Z(n)/60$ with $\sigma=2$ or $-1$ according to the actual order of $s,r$ in the held roof word.

For $k\ge1$ early weak labels, their physical gaps are ordered, with the first at $n$ and the others in $[n,K]$. They must meet their actual roof lower cuts; exterior incidences are already enforced by the held literal order. Conditional on $n$, the uncut number is $\binom{K-n+k-1}{k-1}$. The fraction meeting all the cuts is nondecreasing in $n$: add $0,\ldots,k-2$ to the ordered remaining gaps to obtain a uniformly chosen fixed-size subset of $[n,K+k-2]$. Use common independent random priorities for sites, choosing the smallest priorities from each interval. Removing its leftmost site can only move the sorted chosen sites to the right. This also accommodates the first gap's own cut. Equality of weights across different exterior words is not assumed.

In the adverse root order the scaled head is $60h_-(n)=-671+679n-183\binom n2$, negative only at $0$. Its average under the uncut multiplicities is
$$-671+\frac{679K}{k+1}-\frac{183K(K-1)}{(k+1)(k+2)}$$
by the binomial convolution. A nondecreasing acceptance fraction preserves any positive uncut sum with this single change of sign. For $k=1,2,3$, take $K$ in respectively $[3,7],[4,7],[6,7]$; the quadratic is concave, and the endpoints in each range have positive numerators $987,2547$; $616,3274$; $1460,2659$. The good root order dominates the adverse one. The one remaining possible $K=2,k=1$ has the good root order and uncut sum $-1.5+69/30>0$. For $k=0$ evaluate at $n=K$ directly. All true cut restrictions are retained.

## Exceptional-first is independent

If $C^*$ is literally first at roof gap $n$ and the first normal boundary is $m$, use the exact number of positions of $X$ on each side of $C^*$, including the actual tied order:
$$
G(n,m)=g(n)+(m-n+1)(29/2-3n),\qquad
W(n,m)=Z(n)+(m-n+1)(3n+8).
$$
The first terms are the $X$-before side. For $X$ after $C^*$ the number of roof positions is $m-n+1$ and $v$ must precede $C^*$; summing the same three actual head orders gives the second terms. For $n\le6$, $G\ge3.5$ and $W\le180$, so even the adverse root order gives at least $0.5$. At $n=m=7$, $G=0$ and all exterior roof lower cuts have already been satisfied. Fix the actual roof word $\tau$ after deleting $s,z$, and write $h$ for the rank of $M$ in it. The actual root positions are $0\le i\le j\le h-1$, with $s$ preceding $r$ exactly when $i=0$. The sum of their coefficients is $h(5-h)/2\ge0$. A strictly positive all-roof-first group exists: if $C^*$ exists, put it first among ordinary labels (a genuine ordinary predecessor would transmit $X$), and take $\tau=(r,M,6,7,9)$, giving $h=2$; otherwise the ordinary head at the all-roof-first gap is already positive. No positive amount from one first-label case is used for the other.

Independent review checked the true gap acceptance argument, degree budgets, actual same-gap orders, and both endpoint calculations. The legal three-weak calibration extends the ten-point masks by $(311,11,2047,2063,10399,26847)$; its fixed score is $55101.2$. No exact whole-key grade is changed.
