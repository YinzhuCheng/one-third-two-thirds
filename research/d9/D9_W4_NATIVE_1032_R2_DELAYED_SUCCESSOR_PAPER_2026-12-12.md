# W4 isolated-roof #1032 r2: true four-exterior subcase via one adjacent exchange

An independently audited paper proof for the four-exterior subcase; no increment of the whole frozen key. Use the original nominal T order of the key (0,0,1,1,7,7,23,23,87,471,215), names \(a,b,u,v,r,s,w,z_0,\tau,i,j\). The original no-balanced assumption makes all stated reverse edges have probability \(<1/3\). The true marked Q is a lower ideal, \(v\) has nine marked actual incomparables, so real exterior \(E=P\setminus Q\) is above \(v\). The roof consists of a six-name branch \(R'\) with least root \(r\), plus a true isolated roof point \(s\); all roof names succeed \(b,u\), none compares to \(v\), and every branch point is incomparable with \(s\). The needed fixed comparisons reverse \(b\to u\to v\to r\to s\).

## The real four-point exterior forces a delayed successor gate

In the fixed original T, each of these dominant pairs needs at least two directional blockers by the accepted stable swap/three-point cycle argument.
- \(b\to u\): only marked blocker \(a\) (the predecessor difference), hence some \(X\in E\) succeeds \(b\) but not \(u\).
- \(w\to z_0\): equal marked predecessor sets, and the only marked successor of \(w\) not also of \(z_0\) is \(\tau\). Thus some \(Y\in E\) succeeds \(w\) but not \(z_0\).
- \(i\to j\): \(D_Q(j)\subset D_Q(i)\) and both Q-maximal. Thus at least two actual \(Z_1,Z_2\in E\) succeed \(i\) but not \(j\).

The classes are disjoint: \(w>u,b\); \(i>z_0,w\). With exactly four actual exterior labels these exhaust \(E\). The point \(X\) is incomparable to \(s\), since \(s>u\) and no exterior point is below \(s\). Each other exterior point is above the actual nonroot branch point \(w\). This proves the only structural gate needed below:
\[
\text{Every true exterior successor of }s\text{ has a nonroot branch ancestor.} \tag{G}
\]
No relative order of the four exterior labels is assumed. Additional consequences not needed below: \(X\) has exact predecessor set \(\{a,b,v\}\) and no exterior predecessor, so D9 forces at least two true exterior successors of \(X\); \(j\) is a true maximal element and incomparable with all four exterior labels.

## Delayed-successor lemma on the true retained words

Assume the roof structure above and (G), with no restriction on the number of exterior labels. Use fixed full-word score
\[
F=27[u<b]+20[v<u]+11[r<v]+2[s<r]-20.
\]
Its full expectation would be strictly negative under the fixed original strict majority, since 27+20+11+2=60.

Delete \(a,b,u,v,s\), retaining a genuine word \(\sigma\) on \(R'\cup E\). Let \(t\) be the number of branch labels before the first E (all branch labels when no E); let \(m\) be the number of actually legal late slots for \(s\) after the first E. In this reduced word the only restrictions of \(s\) are to precede its first real successor (a sentinel at the end if none), since its real predecessors are among the deleted roots \(a,b,u\). All conditional counts below are genuine raw counts of full words, not equal averaging of retained words.

Recall the independently checked insertion identity: when a retained word after deleting only \(a,b,u,v\) begins on the roof, with \(n\) roof letters before first E and \(e=[s<r]\), its unnormalized F score over full completions is \(1+e(6n-17)\). Indeed there are \(8+3n\) completions, event counts \(3+n,4,3(n-e),e(8+3n)\) for the four terms. For each \(t\ge1\), the \(t+1\) early s slots give \(n=t+1\), exactly one with \(e=1\), while the \(m\) late slots give \(n=t,e=0\). Thus the exact raw F over the whole reduced word is \(7t-10+m\).

Any four-root insertion word beginning in E has nonnegative F total, even without the \(2[s<r]\) term: \(a,v\) must be in gap zero; if \(u\) is later its reverse edge against \(v\) pays 20; if \(u\) is zero and \(b\) later the \(u<b\) edge pays 27; if \(b,u\) both zero the eight true root orders contribute 1. If \(t=0,m\ge1\), the early s slot gives -10, while the s slot immediately after the first E lies before \(r\). Its 8 full completions with \(b,u\) in zero alone give \(1+2\cdot 8=17\); the remaining completions described above are nonnegative. So this reduced word has raw F at least +7.

Now use the real (G) gate. The first genuine s successor must occur after the second actual branch label, since a nonroot branch point must precede it. Thus \(t=0\) forces \(m\ge1\) and pays; \(t\ge2\) always pays; and \(t=1\) forces \(m\ge2\). Only \(t=1,m=2\) has a debt (exactly 1). That reduced word necessarily begins \(r,e,L,y,\ldots\), where \(e\) is the first E, \(L\) the second branch letter, and \(y\) the genuine first s successor: the only two late slots are after \(e\) and \(L\). Swap the adjacent fixed retained occurrences \(e,L\) to obtain \(r,L,e,y,\ldots\). This is legal in the actual P: idealhood rules out \(e<L\), and the source word rules out \(L<e\). No other label moves. The resulting genuine first s successor stays \(y\) in the same position, because \(e,L\) are both incomparable with \(s\). The image has \(t'=2,m'=1\), hence raw F =5. Reverse by swapping positions 2 and 3, so at most one debt word uses each image; images (t'=2) and sources (t=1) are disjoint. Raw signed full-word totals give combined surplus at least 4 per such pair; no false equality of retained-word mass is required.

This proves full original expectation F nonnegative, contradicting the fixed strict-majority directions. Original width-four #1032 r2 with exactly four actual exterior points is thus paper-closed. The genuine gate (G), not a merely observed zero cutoff, is the portable statement. A larger exterior can fail (G) if an s-successor has no nonroot branch ancestor. The known global F-negative fixture realizes such a failure.

## Real class-order fixture

The four exterior labels need not form a chain and \(X\) need not be below both \(Z\)'s. Append four masks \((11,2143,3071,1023)\) to the exact Q above, assigned in order to \(X,Y,Z_1,Z_2\). Then \(X<Y,Z_1\) but \(X\parallel Z_2\), and \(Y,Z_1,Z_2\) form an actual antichain. These masks are transitive. The maximum incomparable degree is 9, and width is 4: the 4-antichain used earlier persists, and chains \((a,v,X,Y),(b,s,Z_2),(u,r,w,\tau,i,Z_1),(z_0,j)\) cover all points. This real fixture does not realize the required strict T: full exact extension count 148738 and \(\Pr(b<u)=48811/74369<2/3\). The argument of (G) uses none of the class comparisons that vary in this example.

## Independent audit

The original predecessor masks, the three disjoint directional blocker classes, and the insertion counts were rederived independently. The delayed-successor part holds for any number of exterior labels whenever (G) holds and the original roof, ideal and comparison hypotheses are retained; exact four is used only to derive (G). The case with an exterior successor of the isolated mark and no nonroot branch ancestor is not proved here.
