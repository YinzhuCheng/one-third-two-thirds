# M183 with a single B point: a common paper price

In the original width-four D9 native 085 phase 0/mode 0 cid769/r1 continuation, keep the true ten marks \((0,0,1,1,7,7,23,23,39,87)\), original 0123456789, and \(M=183\) as the only extra roof. Let the unique exterior point incomparable with \(u\) be \(X\) with true mask 11, \(D(X)=\{a,b,v\}\). All other actual exterior points are above \(u,v\). We preserve the complete canonical entrance and actual continuation. With \(U=u\prec b,V=v\prec u,S=s\prec r\), the original extension score
\[
(53/5)\delta(U)+\delta(V)+(1/60)\delta(S)
\]
is positive on the entire one-B branch. If there is no exceptional \(C^*\parallel X\), the old M311 price \(21/2:1:1/60\) also works. This subfamily is not a cid769 source-key upgrade.

## True fifth-letter endpoint and counts

The fixed eight incomparable labels of \(X\) are \(u\) and the seven actual roofs, so at most one other exterior point can omit it; call that point \(C^*\) if present. Each roof is in a downset, so an exterior non-successor of a roof is actually incomparable. If \(C^*\) omitted all of \(6,7,z\), then \(X,C^*,6,7,z\) would be a five-antichain. Thus \(C^*\) waits for at least one of these roofs and hence for \(b\). The last roof in any true roof word is \(z,9\), or \(M\); respectively they can omit only 2,3,4 other exterior points after counting the fixed \(X\). Therefore the fifth exterior letter in the word with \(X\) deleted, and all later letters, occur after all roofs.

Fix a true roof word and the actual exterior word with \(X\) deleted. Let \(\alpha=21/2+\varepsilon\). If the first exterior letter \(O_1\) really waits for \(X\), and \(n\) roofs are ahead of it, the exact head quantities are
\[
Z_n=11+11n+3{n\choose2},\quad
N_U=(n+1)(n/2+3),\quad N_V=4(n+1)+3,\quad
g_\alpha(n)=-11+13n-\tfrac32n^2+\varepsilon(n-2).
\]
Indeed, for \(u<X\), putting \(X\) in roof gap \(j\), the three head orders \(abu,aub,bau\) have \(j+3,j+3,j+2\) choices for \(v\), with U hits \(0,j+3,0\) and V hits \(2,1,1\). When \(X<u\), append \(X,u\) to the three legal \(a,b,v\) orders, all hitting V and not U. Sum over \(j=0,\ldots,n\); the same-gap order \(X,O_1\) is counted exactly as required.

## Ordinary point first: the true conditional acceptance is monotone

Let \(k\le4\) be the number of variable exterior labels (all exterior labels if fewer than four). In the temporarily uncut domain, fixed first gap \(n\) gives \({7-n+k-1\choose k-1}\) continuations. An ordered weakly increasing vector of the remaining gaps becomes a uniform \((k-1)\)-subset of \([n,7+k-2]\) by shifting its successive entries by \(0,1,\ldots,k-2\). Use a single independent continuous priority for each site and choose the smallest priorities. As \(n\) increases, if a chosen site disappears its replacement is to its right, so every ordered coordinate is nondecreasing under this coupling. Every actual lower cutoff, including that of the first exterior letter, is then accepted with a probability \(a(n)\) nondecreasing in \(n\). All labels and actual suffix orders stay fixed; once \(X\) is restored ahead of the first ordinary point its other true successors remain legal.

Take the worse S order. The integer weight \(P_\varepsilon(n)=60g_\alpha(n)-Z_n=-671+679n-183{n\choose2}+60\varepsilon(n-2)\) is negative only at \(n=0\) for \(\varepsilon=0,1/10\) (endpoint checks on the concave restriction \(1\le n\le7\)). Put \(q=k+1\). The uncut weight-average multiplied by \(q(q+1)\) is \(-671q^2+4082q-2933\) for \(\varepsilon=0\), and \(-683q^2+4112q-2891\) for \(1/10\), from the binomial moments \(\mathbb En=7/q,\ \mathbb E{n\choose2}=42/[q(q+1)]\). The endpoint values on \(2\le q\le5\) are \((2547,702)\) and \((2601,594)\). Replacing \(a(n)\) by \(a(0)\) gives a lower estimate on the accepted signed sum; if \(a(0)=0\) a nonempty group still contains a positive term. An empty exterior word uses the genuine endpoint \(n=7\). No sign between different actual orders is borrowed.

## Special point first: group by the genuine endpoint

Let \(n\) roofs precede \(C^*\) and \(m\) precede the first actual ordinary point (or the true endpoint 7). When \(X<C^*\) in the extension use the preceding head count at \(n\). When \(C^*<X\), there are exactly \(m-n+1\) actual slots for \(X\), counting the one same-gap order. As \(C^*\) waits for \(u,v,b\), each such slot has \(3n+8\) completions and U,V hits \(n+3,4\). Therefore
\[
G_\alpha=g_\alpha(n)+(m-n+1)(\alpha+4-3n),\qquad
W=Z_n+(m-n+1)(3n+8).
\]
With \(\varepsilon=1/10\), for \(n\le6\), \(G_\alpha\ge17/5\) and \(W\le180\). To check the former, at the old price the minimum over \(m\) for \(n\le4\) is at \(m=n\) with value \(7/2+10n-3n^2/2\); for \(n=5,6\) minima at \(m=7\) are 15 and 6. The price change contributes \((m-1)/10\). The latter follows by maximizing \(W(n,7)=75+51n/2-3n^2/2\) on the allowed integers. Hence each legal incomplete roof gap is positive even with the adverse S order, without use of a different \(C^*\) order or a manufactured roof successor. At \(n=m=7\), all 111 true roof words share the actual exterior word. The centered S count is \(-3\): after deleting \(s,z\), \(h=\operatorname{rank}M=3,4,5\) has multiplicities \(1,2,3\), giving 15,18,20 insertions respectively and six S hits per word. Now \(G_\alpha=3/5,\ W=180\); net \(111(3/5)-3(180)/60=288/5>0\).

For a true strict-minority width-four D9 countercontrol to the old price on the *whole* one-B branch, append \((183,11,2047)\) to the true ten marks. There is only the all-roof \(C^*\), no ordinary tail. Its original counts \((Z,N_U,N_V,N_S,N_J,N(ba))=(19980,6882,4329,6480,8100,5994)\) give \(-9\) at the old price and \(288/5\) at the new one. This is not a counterexample to the new uniform fixed score. The special-first and ordinary-first arguments were independently checked, including actual same-gap counts and the fifth-letter endpoint.
