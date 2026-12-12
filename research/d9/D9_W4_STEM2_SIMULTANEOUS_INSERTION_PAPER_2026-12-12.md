# Simultaneous insertion of two elements in the two-element private stem

Let \(\prec\) denote order in a uniformly chosen linear extension. Let \(b\) be a minimal element of a degree-nine poset \(P\), and suppose its incomparable ideal is
\[
 A=P\setminus\uparrow b=\{a_1<a_2\}\oplus H .
\]
Fix a minimal element \(x\) of \(H\), and put \(B=\{z\in H:z\parallel x\}\). In the two cases below,
\[
 \Pr(b\prec x)\le \tfrac32\Pr(b\prec a_2)+
 \begin{cases}
 \tfrac12\Pr(y\prec x),& B\text{ has least element }y,\\
 \tfrac14(\Pr(u\prec x)+\Pr(v\prec x)),&
 B\text{ has two minima }u,v\text{ below every other element of }B .
 \end{cases}
\]
Here the assertion concerns the full poset. There is no bound on the number of exterior incomparables beyond the original degree-nine hypothesis.

## Conditional insertion counts

Delete \(b,x\) from the original extension and fix the resulting complete word. All legal restorations of that word have equal conditional probability. Write \(C=P\setminus(A\cup\{b\})\); every element of \(C\) lies above \(b\). If the first element of \(C\) is before \(a_2\), then the conditional probability of \(b\prec a_2\) is one, and the bound follows. Otherwise the retained word begins with \(a_1,a_2\). The legal positions for \(x\) begin just after \(a_2\) and end just before its first successor, or at the end if it has no successor.

Use unnormalized conditional counts. Write \(p,q\) for the counts of \(b\prec x,b\prec a_2\). If \(x\) cannot pass the first element of \(C\) (including the case \(C=\varnothing\)), its legal positions have \(r=0,\ldots,s\) elements of \(B\) before it, for some \(s\). Let \(N_0\) be the number of insertion positions for \(b\) in the retained word. Here \(N_0\ge s+3\). An \(x\)-position has \(N_0+1\) extensions by \(b\), including both orders in the common gap. Of these, 2 contribute to \(q\), and \(r+3\) to \(p\). Thus \(p-\tfrac32q=s(s+1)/2\). In the least-element case there are \(s(N_0+1)\) extensions with \(y\prec x\). In the two-minima case there are at least \((2s-1)(N_0+1)\) root-comparison events counted with multiplicity for \(s\ge1\), because a prefix of size at least two contains both minima. Half or one quarter, respectively, of these counts bounds \(s(s+1)/2\); the case \(s=0\) is trivial.

Now suppose \(x\) can pass the first element of \(C\). Let \(j\) be the number of elements of \(B\) before that exterior element, and \(N\) the number of legal \(x\)-positions after it. Since all \(j+N\) elements crossed are incomparable with \(x\), and so is \(b\), we have \(N\le8-j\). The \(j+1\) early positions are as above, with \(N_0=j+3\). Each late position has \(j+3\) extensions by \(b\), two contributing to \(q\) and all contributing to \(p\). The residual count is therefore \(j(j+1)/2+jN\).

If \(j=0\) there is no positive residual. In the least-element case with \(j\ge1\), there are \(j(j+4)+(j+3)N\) extensions with \(y\prec x\). Half of this is sufficient since
\[
 3j+(3-j)N\ge0.
\]
For \(j>3\) use \(N\le8-j\) and \((j-4)^2+8>0\). In the two-minima case with \(j=1\), there are at least \(5+4N\) root-comparison events. If \(j\ge2\) there are at least \((2j-1)(j+4)+2(j+3)N\). One quarter of this bounds the residual since \(5j-4+(6-2j)N\ge0\); for \(j>3\) it is bounded below by \(2j^2-17j+44>0\). Divide each bound by the fiber size, and average over the actual induced law of the retained word. This proves the assertion.

## Application

In the original singleton-minority branch with two fixed initial private elements, absence of a balanced pair forces the true majority reference to start \(a_1,a_2,b,x,\ldots\), where \(x\) is the first tail element of that reference. Therefore the probabilities on the right of the displayed inequality are each strictly less than \(1/3\), whereas \(\Pr(b\prec x)>2/3\). The contradiction applies in either of the two shapes of \(B\). No label depends on the conditioned word. The proof applies to more than three elements of \(B\), unlike the [single-deletion estimate](./D9_W4_STEM2_IDEAL_BEFORE_FIRST_TAIL_PAPER_2026-12-12.md).

## Appendix: original obligations replaced

The [085 formal width-four index](./D9_W4_085_FORMAL_OBLIGATION_LEDGER_2026-12-12.md) counts finite proof obligations, not actual posets. To measure the new credit in its stem2 family, require width at most three in the tail, at least four elements incomparable with the first reference element, and one of the two shapes in the theorem. Exclude tails with a minimal element incomparable with at most one other tail element, since those were already proved. These membership checks do not verify a comparison sign.

The least-element shape yields 805 distinct keys; the common-upper-neighborhood shape yields 797. All aliases are singletons. Numeric-tuples sorted with comma-separated entries and LF give digests def8d5d997084d2c7dda7700530dad60027049a2f39913633d7dc0da32cf22c3 and ab5e552c10c79d75e1a5698af974311fd01645505589b407cdd672b2c334d06b, respectively; union SHA-256 072ae262246f010e0634322c79dbad1677b81e38555b1cc033472aa206978246. Proof and source correspondence passed separate review. The theorem does not handle the two-element chain plus isolated element by means of this estimate.
