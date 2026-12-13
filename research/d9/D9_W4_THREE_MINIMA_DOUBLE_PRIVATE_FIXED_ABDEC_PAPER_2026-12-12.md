# Three true minima, two private children: b qualified, c after both children

Keep genuine D9, the three true minima a,b,c and the **complete** real second layer \(\mathcal C\). Assume \(d,e\) have full strict predecessor set \(\{a\}\) and \(\mathcal C\setminus \uparrow b=\{d,e\}\). In a fixed original majority reference assume its induced real order is \(a,b,d,e,c\). With **fixed** edges \(b\to d\to e\to c\) the true full-extension law satisfies
\[
\Pr(d\prec b)+\Pr(e\prec d)+2\Pr(c\prec e)>4/3.
\]
Thus those three original forward comparisons cannot all be strictly >2/3. This is the intended \(0,1,1,2\) weighting of the induced four adjacent edges; no price depends on a retained word. No c-middle or frozen-key claim.

## Exact common five-point moment

As in the independently checked c-first proof, remove the five names and keep each full actual retained order, integrating its true simplex. The marks have cutoffs \(A,B,C,D,E\) for their first genuine retained successors (or the true endpoint 1). Their joint domain is \(a\in[0,A], b\in[0,B], c\in[0,C], d\in[a,D], e\in[a,E]\). The full layer assumption implies \(\min(B,D,E)=\xi\), the first actual retained coordinate: every retained point has some genuine second-layer predecessor weakly below it, hence is above b,d or e. By transitivity \(A\le\min(D,E)\). D9 gives ranks of B and C at most six (four marked incomparable points), D and E at most seven (three marked incomparable points). Endpoint 1 has rank \(M+1\), with M the true retained size; if none exist all lengths are 1. Do **not** drop \(a>\xi\); unlike the c-first score, the first edge is not charged here.

Define the following exact moments (all lengths are conditional on the same true simplex):
\[
\begin{aligned}
J &= A DE-A^2(D+E)/2+A^3/3,& L(T)&=AT^2-A^2T+A^3/3,\\
K(T,U,V;u)&=u VT^2-\tfrac{u^2}{2}(2VT+T^2)+\tfrac{u^3}{3}(V+2T)-\tfrac{u^4}{4}
 -(T-U)_+^2(uV-u^2/2),\\
G_{DE}&=\begin{cases}L(D)&D\le E,\\2J-L(E)&D>E.\end{cases}
\end{aligned}
\]
\(K\) is just \(\int_0^u (V-t)[(T-t)^2-(T-U)_+^2]\,dt\), where \(u\le\min(A,T)\). Under the true five-mark density \(BC(D-t)(E-t)\) at a=t, integrate \([d<b]\) with \(K(B,D,E;\min(A,B))\), \([e<c]\) with \(K(C,E,D;\min(A,C))\), and \([e<d]\) with the genuine length ratio. The exact unnormalized integral of \(3([d<b]+[e<d]+2[c<e])-4\) is
\[
P=2BCJ+\tfrac32 C K(B,D,E;\min(A,B))+\tfrac32 BC G_{DE}
   -3 B K(C,E,D;\min(A,C)).
\tag{*}
\]

## Rank envelope; no rank-box sign check

Always use the actual joint Dirichlet simplex. In increasing cutoff order the unnormalized Gamma increments have shapes \(1,i,j,k\) if \(A=\xi\), using the four numeric cutoffs B,C,D,E (then insert A at the first coordinate); if \(A>\xi\), use the five cutoffs in order, starting with \(B=\xi\), and Gamma shapes \(1,h,i,j,k\). A rank gap may be zero. The actual respective total gap is at most six, improving to five if C is one of the maximal lengths: if C is the terminal role in the chosen weak order, its rank≤6 caps every rank. Choose any tie ordering consistent with first B,D/E when \(A=\xi\), and with B then A before D/E when \(A>\xi\). Homogeneity of (*) converts the unnormalized Gamma expectation to its exact Dirichlet expectation by a common positive radial factor.

Write \(I_2(x)=\binom{x}{2}\). For signed Gamma expectation \(p\) of (*), the following symbolic coefficient envelopes hold:
\[
\begin{aligned}
F_{\rm last}(i,j,k)={}&95+85i+19j-11k-9jk-6I_2(j)-22ik-8ijk\\
 &-4i I_2(j)-10 I_2(i)k-2 I_2(i)j,\\
F_{\rm not}(i,j,k)={}&95+85i+19j+34k-3jk-6I_2(j)-2ijk\\
 &-4i I_2(j)-2 I_2(i)(k+j).
\end{aligned}
\]
In each row choose “last” if C is the largest **cutoff role** (this has nothing to do with its fixed reference position). For \(A=\xi\), \(p\ge F\). For \(A>\xi\), \(p\ge F+127h+99hi-hR\), where \(r=h-1\) when \(h\ge1\), and
\[
\begin{aligned}
R_{\rm last}={}&27k+12jk+6I_2(j)+20ik+10rk+4ijk+2i I_2(j)+5I_2(i)k+I_2(i)j\\
 &+2rjk+rI_2(j)+\tfrac52 rik+\tfrac56 r(r-1)k,\\
R_{\rm not}={}&3jk+6I_2(j)+ijk+2i I_2(j)+I_2(i)j+\tfrac12 rjk+rI_2(j).
\end{aligned}
\]
If h=0 ignore this increment.

The envelopes are fixed coefficient arithmetic, computed in the Newton basis of the rank gaps, not by testing any cutoff ranks. For direct hand extraction, substitute each cutoff by the corresponding prefix of \(U_0,U_1,\ldots\) in (*), according to the comparisons in the order rule above. Replace \(U_0^n\) by \(n!\), and every other \(U_\ell^n\) by \(\sum_{m=1}^n n!\binom{n-1}{m-1}\binom{k_\ell}{m}\) for n>0 (or 1 for n=0). For \(A=\xi\) use all orders of B,C,D,E starting in B,D,E, then “C last/not last.” For \(A>\xi\), order B first; among subsequent roles A,C,D,E only require A before both D,E. There are two orders with C last and six others. Among the coefficients not involving h, the following suffice (all unlisted omitted coefficients are nonnegative):
\[
\begin{array}{c|rrrrrrrrrrr}
 &000&100&010&001&011&020&101&111&120&201&210\\ \hline
C{\rm\ last}&95&85&19&-11&-9&-6&-22&-8&-4&-10&-2\\
C{\rm\ not\ last}&95&85&19&34&-3&-6&0&-2&-4&-2&-2
\end{array}
\]
For h-dependent coefficients the displayed \(127h,99hi\) and the negatives in \(hR\) are the corresponding lower envelope; other omitted coefficients are nonnegative. For example with sorted roles \(B,A,D,E,C\) the coefficients of \(h,hi,hk,hjk,\binom h3 k\) are \(127,99,-27,-12,-5\) exactly. This gives a straight-line moment recipe for all coefficient entries, with inequalities in the actual ranks proved below.

## Paper sign under the same rank budget

For \(F_{\rm last}\), the terms not involving i have combined value at least
\(95+22j-11(5-j)-9j(5-j)-3j^2=34+6(j-1)^2\).
For i≥1, write \(v=i-1\); \(v+j+k\le4\). The debt per i of the terms involving i is at most
\[
k[22+8(4-k)]+2(4-k)(3-k)
=24+40k-6k^2\le 91,
\]
where the second factor bound applies when \(j>0\) and is zero at \(k=4\). The maximum of the quadratic on the real line is \(24+400/6<91\). Thus \(F_{\rm last}\ge34-6i\ge4\), since i≤5. For \(F_{\rm not}\), the i-free part is \(95+j(22-3(j+k))+34k\ge95\). When i≥1 the debt per i is bounded by \((2j+i-1)(j+k)\le50\), using \(i-1+j+k\le5\). Hence \(F_{\rm not}\ge95\).

For h≥1 and C last, \(r+i+j+k\le4\). The i-dependent part of \(R_{\rm last}\), divided by i if i>0, is bounded by
\[
k[20+4(3-k)] + j(j-1)+(i-1)j/2\le66<99
\]
from \(i-1+j+k+r\le3\). This spends only 99hi. The remaining debt is
\[
k[27+12j+10r+2rj+\tfrac56r(r-1)]+(6+r)I_2(j).
\]
Use \(r+j\le4-k\) and \(2rj+\frac56r(r-1)\le(r+j)^2\). This bounds it by
\(k[27+12(4-k)+(4-k)^2]+(10-k)\binom{4-k}{2}\), which at the five possible scalar k=0,…,4 is bounded by 120, less than127. There is no remaining h-dependent debt.

For h≥1 and C not last, \(r+i+j+k\le5\). The i-dependent part of \(R_{\rm not}\) per i is at most \(j[k+j-1+(i-1)/2]\le20<99\). The rest is at most \(5.5jk+11I_2(j)\le22j\le110<127\) by \(j+k\le5\). This also leaves no remaining h-dependent debt.

Consequently every retained simplex has strictly positive true signed integral. In particular, summing with its real original mass keeps the indicated fixed three-comparison sum strictly above 4/3. No conclusion uses an independently chosen score in a slate of outer words, and no conditional word has been uniformly reweighted.

## Review and exact source scope

Independent review verified the common true integration domain, the extra tail when A is greater than the first true exterior coordinate, and the nonoverlapping coefficient payments. The original no-balanced-pair reference survives projection by strong-majority transitivity. In particular, no choice of the scored comparisons varies across retained words.

Use the same original `minima/coverage.json` and normalization procedure as the [c-first companion](D9_W4_THREE_MINIMA_DOUBLE_PRIVATE_FIXED_ABCDE_PAPER_2026-12-12.md); source member SHA-256 `87e83f77484aa6dc6048077962394c7ab54681cc74cd2851ab945ac7207206bd`. From the independently reconstructed 172-key, 510-alias b-qualified parent difference, 32 keys and all of their 86 aliases have fixed projected order a,b,d,e,c. These are disjoint from the 80 c-first keys and the earlier 3,207-key three-minimum floor. No partially covered keys occur. The 32 sorted comma-numeric LF tuples have digest `bcee22a17c9a5c0c1bc09bb3850f33d82667547bc9cd3de63dbdf2aa02d909f9`. For example, type 4 normalized (0,0,1,1,0) has original aliases 01342,01432,02341,02431, all eligible. Type 14 (0,0,1,1,0,2) has original aliases 013425,014325, both eligible. The separate c-middle 60 keys and 178 aliases are not added.

## Extension: no qualification of b is needed

Let \(a,b,c\) be exactly the original true minima of a D9 poset, and \(d,e\) the two actual labels with strict full predecessor set \(\{a\}\). Assume the **complete actual second layer outside \(d,e\) is contained in the union of the true strict successor sets of \(b,c\)**. Equivalently for precisely three minima, all other second-layer labels have b or c in their actual full predecessor mask. Fix the original reference restriction \(a,b,d,e,c\), keeping these named roles. On the full original uniform extension law,
\[
\Pr(d<b)+\Pr(e<d)+2\Pr(c<e)>4/3.
\]
The three forward comparisons cannot all be strict \(2/3\) majorities. No score is chosen per conditioned word.

Delete the five marks and retain a complete genuine exterior order, integrating its whole true simplex, with cutoffs \(A,B,C,D,E\) at the first actual retained successor of each mark or the real endpoint 1. Since no mark has a retained predecessor, their exact joint region is \(a\in[0,A], b\in[0,B], c\in[0,C], d\in[a,D], e\in[a,E]\); \(A\le D,E\). The old real rank bounds still hold: \(r_B,r_C\le6,\ r_D,r_E\le7\), since each already spends four or three marked incomparable places, respectively. Endpoint rank is the actual retained size plus one.

By the full layer assumption, each retained point is above d or e or b or c: choose a true second-layer point weakly below it. Consequently the first real exterior coordinate \(\xi\) satisfies \(\min(B,C,D,E)=\xi\). This is the only change to the earlier b-qualified argument.

**One of B,D,E is a first cutoff.** In this branch \(\min(B,D,E)=\xi\). Use the exact signed five-degree integration from the common five-point moment above, not the earlier stronger theorem hypothesis. Explicitly, with
\[
\begin{split}
J&=\int_0^A(D-t)(E-t)\,dt,\qquad L(U)=\int_0^A(U-t)^2\,dt,\\
K(T,U,V;z)&=\int_0^z(V-t)[(T-t)^2-(T-U)_+^2]\,dt,\\
G_{DE}&=L(D)\text{ if }D\le E,\quad 2J-L(E)\text{ otherwise},
\end{split}
\]
its sign integral for \(3([d<b]+[e<d]+2[c<e])-4\) is exactly
\[
2BCJ+\tfrac32 C K(B,D,E;\min(A,B))+\tfrac32 BC G_{DE}
     -3B K(C,E,D;\min(A,C)).
\]
This identity uses the actual \(A\), including all \(a>\xi\) mass. The previously checked Gamma proof of positivity uses only \(A\le D,E\), the above rank bounds, and the cutoff-order split from \(\min(B,D,E)=\xi\). In particular its positive fixed rank envelopes were proved over the budget \(\sum g\le6\) or \(\le5\) when C is terminal; for \(A>\xi\) first B is forced, and the same early-gap envelope applies. No original b-qualification enters any of these integrations or inequalities.

**C is a first cutoff.** Now \(C=\xi\le D,E\). Fix genuine exterior coordinates and \(a=t\) where the true mass is positive. The variables c,d,e are conditionally independent uniforms on \([0,C],[t,D],[t,E]\). The last two first-order stochastically dominate c by the endpoint coupling at a uniform parameter. Conditional e is independent of both c and d, so \(\Pr(e<d)\ge\Pr(e<c)\), and \(\Pr(c<e)\ge1/2\). The same real adjacent inverse terms therefore satisfy pointwise
\[
\Pr(e<d)+2\Pr(c<e)\ge 1+\Pr(c<e)\ge3/2>4/3.
\]
The third inverse \(d<b\) is nonnegative. This pays the whole true marked mass \(BC(D-t)(E-t)\) on this branch, including every \(t>\xi\). Ties may use either valid branch.

Thus the old 32 cases and the new 28 are applications of one real first-cutoff theorem, without swapping \(b,c\), excluding a true layer, or optimizing edge weights per word. The previous 32 are not counted again; the audited source difference is 28 complete new keys / 74 aliases, with sorted numeric tuple-comma-LF SHA-256 `7f4d5474b8f5895648a47ad2bfe3c74b33d31320bd6bc3b7931c6ee7c9eb7c7d`. These keys are the remaining true double-private `abdec` originals. The 18 keys with both extra opposite-supported children and the 10 with only a c-supported extra child share the same extension, regardless of their other true second-layer names.
