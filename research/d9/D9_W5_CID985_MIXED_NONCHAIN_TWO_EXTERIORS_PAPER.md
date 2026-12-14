# A fixed comparison on the mixed nonchain continuation of cid985

Let the true eleven-point ideal on \(a,b,u,v\) and seven roof points have complete strict predecessor masks \((0,0,1,1,7,7,23,23,39,119,215)\). Work in D9. Assume the exterior points incomparable to every roof point are exactly two named points \(x,y\), with
\[
 x\parallel_P y,\qquad D(x)=\{a,b,v\},\qquad D(y)=\{a,b,u,v\}.
\]
Keep all other exterior relations. For the original uniform law put \(U=3N(u\prec b)-Z\) and \(V=3N(v\prec u)-Z\). Then
\[
                          16U+3V>0 .
\]
In particular this is a two-direction exclusion whenever the real original reference contains \(b\prec u\prec v\). This argument deals with one physical nonchain continuation and does not assert that every continuation of any original key satisfies its hypotheses.

## The actual held word and legal gaps

The true \(v\) is incomparable to \(b,u\) and the seven roof labels, so D9 and the genuine lower ideal force every exterior point above \(v\). Every remaining exterior point (other than \(x,y\)) lies above some roof and hence above \(u,b\). Call their set \(G\).

Keep a genuine word of the roof labels and \(G\), with \(n\) initial roofs before its first \(G\) (seven if \(G\) is empty). Denote the last legal gaps of \(x,y\) by the zero-based integers \(X,Y\). There is no lower constraint from the held word: both true predecessors sets are entirely among the four deleted heads. All seven roofs are incomparable to each of \(x,y\). As \(x\) is also incomparable to \(u,y\), it spends all nine places and every real point of \(G\) follows \(x\); such a point cannot precede \(x\) because it lies above a roof. Hence \(X=n\). The \(y\)-budget allows at most one point of \(G\) incomparable with \(y\), so \(Y=n\) or \(n+1\). The first real \(G\) has a roof predecessor, so \(1\le n\le7\).

Let \(a_0=X+1\) and \(b_0=Y+1\). There are \(M=a_0b_0+\min(a_0,b_0)\) actual restorations of \(x,y\): a pair of equal gaps gives both distinct literal orders. In \(K=b_0\) restorations \(x\) is physically first, counting only \(x\) before \(y\) in their shared zero gap. The sum \(S\) of the numbers of leading roofs over all restorations is
\[
 S=\sum_{k=1}^n\big[(a_0-k)(b_0-k)+\min(a_0,b_0)-k\big].
\]
Indeed at least \(k\) roofs lead precisely when both labels are restored at or after gap \(k\). The tie contribution in this restricted rectangle still counts actual labeled extensions.

## The fixed head score

In a restored word with \(i\) leading roofs, the eight legal orders in which all four heads precede the word give three hits for \(u\prec b\) and four for \(v\prec u\). Placing \(v\) after any one of the \(i\) leading roofs, but before the first exterior, gives three additional choices for \(a,b,u\), with one hit for \(u\prec b\) and none for \(v\prec u\).

The only further possibility is \(u\) after the physical first label \(x\). If \(x\) is first then every other retained label actually needs \(u\), so \(u\) goes immediately after \(x\), while \(a,b,v\) have the three legal orders with \(a\prec v\). All three have \(v\prec u\) and none has \(u\prec b\). This includes \(x\) before \(y\) in the same zero gap if that is their genuine literal order. If \(y\) comes first, it already requires \(u\).

Thus on the entire fixed held word the signed components are \(U=M-3K\) and \(V=4M+6K-3S\), and the fixed proposed score is \(28M-30K-9S\). Set \(a_0=k\), so \(2\le k\le8\), \(b_0=k\) or \(k+1\), and \(n=k-1\). Summing the displayed polynomial gives \(S=k(k-1)(3b_0-k+2)/6\). At \(b_0=k\) the score is \(k(-3k^2+28k+1)\). At \(b_0=k+1\) add \(k(65-9k)/2-30\). For \(2\le k\le6\) this increment is nonnegative by concavity and its endpoint values. The diagonal is at least 90: at 2 and 3 its values are 90 and 174, and on \([4,8]\) the cubic is concave with endpoint values 260 and 264. The off-diagonals at 7 and 8 give 327 and 206. Thus there are at least 90 units on each actual held word, without a finite-domain sign test. Add the counts over the genuine words to conclude.

The valid control is obtained by appending \((11,15)\) to the displayed eleven-point masks. Its exact \((Z,N(b\prec a),N(u\prec b),N(v\prec u))=(100464,29120,34944,28392)\); the fixed score is \(24024\), with width five and maximum incomparability degree nine. This continuation has genuinely incomparable \(x,y\). Conditioning on one of their two orders and then simply reusing a proof requiring the same missing \(u\)-predecessor would not be legitimate: in the order \(y\prec x\), transitivity makes \(u\prec x\). No paper grade has been assigned to other continuations.
