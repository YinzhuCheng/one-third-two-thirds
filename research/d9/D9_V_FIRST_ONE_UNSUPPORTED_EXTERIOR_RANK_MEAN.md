# One genuinely unsupported exterior: original U score, exact same-slot reduction and monotone rank mean

This is a mathematical theorem on true continuations, irrespective of the number of exterior labels. It is not a claim that any displayed native prefix forces its hypotheses.

## True setup and the same actual comparison

The actual \(K_v=P\setminus U(v)\) has heads \(a,b,u,v\), with \(a,b\) the only true minima, \(D(u)=D(v)=\{a\}\), and exactly seven true roofs H, all above \(a,b,u\) and incomparable with \(v\). Here \(D\) denotes the full strict predecessor set. \(K_v\) is a genuine lower ideal, and all actual exterior points are above \(v\). D9 is the maximum actual incomparable degree bound. In the original fixed majority reference \(b\prec_T u\); use the **one fixed inverse** \(U=[u<b]\). It suffices to show \(\Pr(U)\ge1/3\), equivalently nonnegative centered score \(3N(U)-Z\), because the original strict-majority premise requires \(\Pr(U)<1/3\).

Suppose there is at most one true exterior point \(X\) which is not above **both** \(b,u\). All other actual exterior points are called \(C\). They may have any genuine full relations to the roofs, to one another, and to \(X\); in particular they need not have roof ancestors. If no \(X\) exists, the quick proof below already gives strict positivity. If \(X\) does exist, it cannot have any predecessor from H or C: both would transfer \(b,u\), losing its actual exception. Thus \(X\parallel H\) and its true lower set is \(D(X)=\{a,v\}\cup P_X\), with \(P_X\subsetneq\{b,u\}\). No statement about the existence or order of \(X\) is inferred from a conditional fiber.

Fix the actual relative word on \(H\cup C\) after removing \(a,b,u,v,X\), respecting genuine all relations. Let \(w\) denote the number of literal retained names before the first actual \(X\)-successor, or all retained names if none. There are exactly \(w+1\) true physical slots for \(X\) after the first three head labels in the first main stratum: \(X\) has no retained predecessors, and each of its genuine successor restrictions is expressed by the first such successor. This is a statement about real literal chronological positions, not a "tie of depth bounds."

For each such legitimate \(X\) placement after **all of** \(a,b,u\), temporarily remove \(v\). These three true heads precede all \(H,C\) and the chosen \(X\), so the only actual initial words are \(abu,aub,bau\). Put \(k\) equal to the number of roofs before the first true exterior (now either \(X\) or a \(C\) point). Restoring the genuine \(v\) must put it after \(a\) and before **every** exterior, and it is incomparable with all roofs. Hence the exact original \(v\) counts are \(k+3,k+3,k+2\), respectively. The middle prefix supplies the exact \(U\) count. Its centered reading is therefore
\[
 3(k+3)-(3k+8)=1.
\]
Thus there is literally one positive raw unit for every actual such \(X\) slot. The same argument, without \(X\), gives strict positivity for the case of no real outside exception.

Now restore the disjoint original extensions in which \(X\) precedes at least one of \(b,u\). Then \(X\) is truly before **all** H and C; the actual first five names consist of exactly \(a,b,u,v,X\), and each genuine initial order follows only its real fixed constraints. At fixed \(H/C\) word the exact additional centered counts are:
\[
\begin{array}{c|ccrr}
P_X &&(\#\ \text{true initial orders})&N(U)&3N(U)-Z\\\hline
\{b\}&&3&0&-3\\
\{u\}&&2&2&4\\
\varnothing&&7&3&2 .
\end{array}
\]
The b-only words are \(abvXu,avbXu,bavXu\); u-only \(auvXb,avuXb\); with neither parent add \(avXbu,avXub\) to those five. All are available in the same retained order since no true \(X\) successor is before them. Thus the exact full original centered score in each retained \(H/C\) word is
\[
 w+1+\Delta(P_X),\qquad \Delta(\{b\})=-3,\quad \Delta(\{u\})=4,\quad \Delta(\varnothing)=2.
\]
Only the genuine b-only, \(u\)-missing \(X\) can owe; its entire problem is \(w-2\), not a local sign depending on \(v\)'s unweighted conditional rank.

## True monotone rank mean: arbitrary remaining exteriors

Fix a genuine H order \(h_1,\dots,h_7\) and a genuine C order \(C_1,\dots,C_m\). If \(X\) has no actual successor in C then \(w=7+m\) always, so assume \(Y=C_j\) is its **first actual successor in this held C order**. This label may differ between held orders, but no scored comparison changes; \(U\) is fixed. Let \(n_j\) count roofs before \(Y\). Then \(w=j-1+n_j\).

Encode the true H/C interleavings by \(\xi_i\), number of C labels before \(h_i\). These are weakly increasing nonnegative integers subject to their actual upper constraints \(\xi_i\le b_i\), from first genuine C successors; no C is below H by the true lower ideal. This coordinate system counts every literal shuffle exactly once when both inner words are fixed. Each \(h_i\) is truly incomparable with both \(v,X\), so \(b_i\le7\) by D9; use any genuine smaller common bound \(B\le7\) (and also \(B\le m\)). In particular \(n_j=\#\{\xi_i<j\}\). If \(j>B\), all H precedes \(Y\).

For \(1\le j\le B\), compare to the uniform weak sequence \(\xi_1\le\cdots\le\xi_7\) over \(\{0,\ldots,B\}\), optionally conditioned on \(n_j\ge p\) for any true forced lower rank \(p\). **The exact acceptance probability of the actual coordinate cutoffs is nondecreasing as a function of \(n_j\)**. For a full proof, conditional on \(n_j=n\), the lower block of n values is an independent uniform weak histogram over \(0,\ldots,j-1\), and upper block of \(7-n\) values is an independent uniform weak histogram over \(j,\ldots,B\). Couple these distributions for adjacent n by drawing independent probability vectors uniform on each simplex (Dirichlet parameters all 1), then iid category sequences conditional on those vectors. Sorting the first n low draws and the first \(7-n\) high draws gives the claimed histogram law: integration of the multinomial probability for any fixed histogram cancels its factorials, giving the same \(\ell!(d-1)!/(\ell+d-1)!\) for each weak d-category histogram of \(\ell\) draws. In the coupled n+1 word add one low value and remove the last high draw, then sort. This moves every ordered coordinate weakly downward because the new value is smaller than any removed high value. Every actual upper-cutoff condition is a downward event, so its conditional acceptance increases. Thus conditioning on the genuine legal set cannot lower the mean of \(n_j\), by the elementary nonnegative covariance of two increasing functions of a scalar. This reasoning never replaces real completion weights by equal weights across different H/C words; it compares only a uniform counting reference inside each fixed pair of genuine inner words, then computes its actual accepted subset.

The uniform all-weak histogram has mean \(E n_j=7j/(B+1)\) by category symmetry. A particularly useful forced condition for \(j=1\) is \(\xi_1=0\) if \(Y\) has a genuine H predecessor. The remaining six ordered values are themselves a uniform weak histogram on \(0,\ldots,B\), so the real accepted mean is at least \(1+6/(B+1)\).

Consequently in the sole genuinely difficult \(P_X=\{b\}\) case the original \(U\) score is nonnegative, separately after summing same real H/C inner words, in each of these genuine situations:
* \(j\ge3\), or \(w\ge2\) already forced by actual required predecessors;
* \(j=2\), even if \(Y\) has no H predecessor: \(Ew\ge1+14/(B+1)>2\) by \(B\le7\) (if j exceeds B all seven roofs are early);
* \(j=1\), \(Y\) has at least one actual H predecessor, and \(B\le5\): \(Ew\ge1+6/(B+1)\ge2\);
* \(j=1\), no required H predecessor, and \(B\le2\): \(Ew\ge7/(B+1)>2\).
These choices do not count the same positive mass twice. Equality at a rank boundary is sufficient to contradict the source majority; do not claim strictness just from a weak mean.

A particularly clean consequence is the prior **whole two-exterior mixed-incidence family**, with \(C=\{Y\}\) and \(Y\) having a nonempty real roof-predecessor ideal, otherwise arbitrary partial support. Its whole proof can also be read directly: hold an actual H order, and for each \(Y\) place it after \(n=p,\ldots,7\) roofs, where \(p\ge1\) is its actual latest roof predecessor. If \(X\parallel Y\), there are exactly 9 actual late X slots, giving raw at least \(+6\) per Y slot. If \(X<Y\), the real \(n+1\) slots give raw at least \(n-2\); their same-H suffix sum is positive (minimum 14 over \(p=1,\ldots,7\)). This corollary counts full actual continuations of the given exact two-exterior geometry, not any complete frozen source key that may allow more exteriors.

## The actual weak-support j=1 doorway: a next real support threshold

Still use the same \(U\) and same complete proof law; assume actual b-only \(X\). In a fixed true C order starting at its first true successor \(Y\), delete \(Y\) and hold the actual H/rest-of-C word. Let \(p\) be the latest genuine H predecessor rank of \(Y\) within H, or zero if there is none, and \(n_0\) the true number of roofs before the next retained C (or seven when no next C). For any carrier in which some Y placement exists, all actual Y insertions in the same fixed C order occur after precisely \(i=p,p+1,\ldots,n_0\) roofs; no held exterior can precede Y since it is first in C order, and no exterior can be below H. These genuine Y placements contribute together
\[
 \sum_{i=p}^{n_0}(i-2)=(n_0-p+1)(p+n_0-4)/2 .
\]
Hence when \(Y\) has a single true H predecessor (so \(p\ge1\)), a genuine next C of at least three roof predecessors suffices, and when \(Y\) has none, next C of at least four roof predecessors suffices. This can hold even when the elementary \(B\le5\) condition fails. A positive reserve comes from the same true roof/rest-of-C word.

More generally, if the first \(k\) labels of the held C order all have the **same actual complete predecessor ideal within H** (before the same next C cutoff), delete those \(k\) genuine labels simultaneously. Their genuine chronological roof-gap indices satisfy \(p\le i_1\le\cdots\le i_k\le n_0\), where p is the true latest H rank of their common predecessors. All true ties retain their fixed C order, so this is exactly one completion per weak ordered tuple and preserves all actual C constraints. Uniform occupancy over the \(n_0-p+1\) gaps is a uniform weak histogram, giving \(\mathbb E i_1=p+(n_0-p)/(k+1)\) (equivalently, sum the tail counts \(\binom{n_0-p-d+k}{k}\)). Since the true X successor Y is the first C, the centered sum is nonnegative when \(n_0\ge2(k+1)-kp\). The \(k=1\) case is the preceding identity; these are genuine grouped cutoffs, not proof bearing finite signs.

If there is another true exterior that also omits b or u, the unique X substitution above is **not** applicable. In the distinct case of exactly two genuine u-missing exteriors which are truly incomparable, D9 already forces each to have b as predecessor (u+seven roofs+the other exception use nine incomparables), and every other actual exterior must truly follow each: it cannot precede an u-missing point while it follows u; being incomparable would exceed degree nine. They have identical true predecessor and successor sets and hence are true twins, with fixed orientation probability \(1/2\). A chain of two u-missing points or any further outside exception remains a separate structure and cannot be plugged into the unique-X formulas. No remote grade or source promotion is asserted.
