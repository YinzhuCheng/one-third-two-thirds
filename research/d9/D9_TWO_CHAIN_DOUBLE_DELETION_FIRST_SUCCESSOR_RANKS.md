# Two fixed inverse comparisons from the first-successor ranks after double deletion

Let \(a,b\) be distinct minimal labels, \(P\setminus\uparrow a=\{b,c\}\) with inclusive upward closure, \(D(c)=\{b\}\), and \(D(u)=\{a\}\); all strict predecessor sets are complete. Take a real label \(R>u\) with \(R\parallel c\). All comparisons are in the original linear-extension law, with \(\delta(A)=3N(A)-Z\). We want \(F=2\delta(u<b)+\delta(c<R)>0\).

## Exact signed fiber, including overlapping releases

In the \(R\prec c\) sector delete the same two actual labels \(b,u\), and fix a retained word. It starts with \(a\): every other retained label except \(c\) is above \(a\), and \(R\prec c\). Let \(j,l\) be the one-based ranks of the actual first retained strict successors of \(u,b\) respectively. Both exist (at least \(R,c\)), and each is at least two. Also \(u\parallel b\).

The possible insertion positions of \(u\), before restoring \(b\), are exactly \(q=2,\ldots,j\). If \(q\le l\), restoring \(b\) has \(l+1\) true slots, \(q\) of them before \(u\); score divided by 3 at that fixed \(q\) is \(l+1-2q\). If \(q>l\), only \(l\) slots exist, all preceding \(u\), giving \(-l\). Consequently the exact fiber margin is
\[
F_{\rm fiber}/3=
\begin{cases}
(j-1)(l-j-1),& j<l,\\
1-l(j-l+1),& j\ge l.
\end{cases}
\]
Insertion orders count complete actual words once (first remove b, then u in the inverse reconstruction); no uniform projection law was used. Thus for this score the strict ordering \(j<l\) is both sufficient and necessary for fiber nonnegativity, though not required for the global score. In the \(c\prec R\) sector, the contribution divided by three is \(2[u\prec b]\) extension by extension. The extendible true prefix \(a,u,b,c\) gives strictness.

A useful original-poset condition for \(j<l\): every strict \(b\) successor in \(K_c=P\setminus U_{\rm strict}(c)\) has an actual strict predecessor \(z>u\). Then the earliest actual \(b\) successor in a retained word either waits for such a retained \(z\), or is \(c\) or above \(c\) and hence follows \(R\). This is a paper theorem without a D9 bound. In the one-intruder example whose new minimal support is \(D(X)=\{a,v\}\), the remaining named roofs have the old supports, and outsiders except \(X\) genuinely wait for \(c,R,W\), where \(W>u\) and \(W\parallel b\). Thus the condition holds even with arbitrary actual successors of \(X\). It can also hold for arbitrarily many actual early points, including \(b\)-successors, provided the true predecessor condition remains satisfied.

A real boundary: the nine-point masks \((0,0,1,1,2,5,7,13,39)\) have \(D(X)=\{a,b,u\}\) at label 6. Using \(a,v,X,R,W,S,c\) after deletion gives \(j=l=3\) and fiber score \(-6\), not a global counterexample. The nine-point counts are \((Z,N(ub),N(cR),N(ba))=(1188,486,450,336)\), so global \(F=702>0\); adding five common top incomparable labels (each mask 511) realizes true width five, preserves D9, and multiplies every count by \(5!\).

## Canonical clean-entry consequence and source boundary

When the originally named \(R,W\) are followed by a first displayed additional roof with mask \(>15\) and each additional named roof genuinely waits for \(R\) or \(W\), a minimal actual unmarked outsider missing each of \(c,R,W\) has complete predecessor mask at most 15. It belongs to \(K_c\) and would preempt that displayed mask. Thus the ordinary clean-entry property of [the earlier two-head proof](D9_W5_NATIVE110_R2_TWO_INVERSE_TRUE_HEAD_INSERTIONS_PAPER.md) is a special case, as is its [D47 application](D9_W5_NATIVE112_R1_R2_D47_TWO_HEAD_APPLICATION.md). Any new application still requires the whole native entrance and both inverse comparisons in the actual reference. In particular, checked cited examples cid116/r1 and cid117/r1 are already paper; no ledger key is claimed here.
