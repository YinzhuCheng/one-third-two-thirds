# A bound from the order ideal of elements incomparable with the first tail element

Write \(<_P\) for the partial order and \(\prec\) for order in a uniformly chosen linear extension. The following estimate concerns one fixed comparison, not a pair chosen after conditioning.

## An insertion inequality

**Proposition.** Let \(b\) be a minimal element of a finite poset \(P\). Suppose \(A=P\setminus\uparrow b\) is the ordinal sum of a chain \(a_1<\cdots<a_m\) and a nonempty poset \(H\). Fix a minimal element \(x\) of \(H\), and let \(B\) consist of the elements of \(H\) incomparable with \(x\). Suppose there are numbers \(c_y\ge0\), \(y\in B\), such that
\[
 \frac{|D|}{m+1+|D|}\le \sum_{y\in D}c_y
 \qquad\text{for every order ideal }D\subseteq B.
\]
Then
\[
 \Pr(b\prec x)\le \frac{m+1}{m}\Pr(b\prec a_m)
                 +\sum_{y\in B}c_y\Pr(y\prec x).
\]

**Proof.** Delete \(b\) using the probability law induced by the uniform original extension. Given the retained word, let \(n\) be the number of legal insertion positions for \(b\), and \(D\) the set of elements of \(H\) preceding \(x\). Since \(x\) is minimal in \(H\), the ideal \(D\) is contained in \(B\); order-ideal closure is preserved when it is viewed in \(B\). Its size \(r\) gives private ranks \(m\) and \(m+1+r\) for \(a_m\) and \(x\), respectively. Thus the conditional probabilities are \(q=\min(1,m/n)\) and \(p=\min(1,(m+1+r)/n)\). For \(n\le m\) the difference \(p-(m+1)q/m\) is nonpositive. Otherwise it is \(1-(m+1)/n\) up to \(n=m+1+r\), and \(r/n\) thereafter. Its maximum is \(r/(m+1+r)\). Use the hypothesis and take expectations under the same induced law; deleting \(b\) does not change \(y\prec x\). \(\square\)

## Application with a two-element initial chain

In the singleton-minority branch of the degree-nine proof, the fixed majority order on the private ideal and \(b\) is \(a_1,a_2,b,x,\ldots\) in the absence of a balanced pair. Thus \(x\) is minimal in \(H\), and the original probabilities satisfy \(\Pr(b\prec a_2)<1/3\), \(\Pr(y\prec x)<1/3\) for every \(y\in B\), and \(\Pr(b\prec x)>2/3\).

Suppose \(|B|=3\). If \(B\) has a least element \(y\), give it coefficient \(1/2\) and the other two coefficient zero: every nonempty ideal contains \(y\), and \(r/(3+r)\le1/2\). If \(B=\{u,v,w\}\) with \(u,v<w\) its only strict relations, give \(u,v\) coefficient \(1/4\) each. An ideal containing just one minimum has size one; an ideal containing both has size at most three. In either case the proposition gives \(\Pr(b\prec x)<2/3\), contradicting the fixed majority order. The three-element antichain is impossible here: together with \(x\) it would give width four in \(H\), whereas \(b\) is incomparable with all of \(H\) and the ambient width is four.

The remaining three-element shape, a chain of two elements and an isolated element, is not covered. Indeed both minima would require coefficient at least \(1/4\), and the two-element chain would require total coefficient at least \(2/5\). The method cannot provide a total of \(1/2\) on that shape. This is a limitation of the estimate, not a counterexample to a balanced pair.

## Appendix: proof and source scope

The comparison law and majority-order input are the same as in the [first-tail argument](./D9_W4_STEM2_FIRST_TAIL_TWO_INCOMPARABLES_PAPER_2026-12-12.md). The parent finite reference catalog is the original Fathi 085 stem2 family in the [frozen index](./D9_W4_085_FORMAL_OBLIGATION_LEDGER_2026-12-12.md). No finite sign check enters the proposition. Source classification is a separate accounting step.

In the tail's original reference coordinates, \(x\) is position zero. Select exact \(|B|=3\), keeping width at most three in the actual tail. Exclude every key that has a minimal tail element with at most one incomparable partner, since these are already covered. Then the least-element case has 1,909 keys and the common-upper-element case has 2,168. Every selected normalized key has a single raw reference. Sorted decimal tuple digests (comma-separated with LF):

| Shape | Count | SHA-256 |
|---|---:|---|
| Least element | 1,909 | 1b881af95e0b930da4dd7a91dd82813b6f2de00d0ae3b3250a2d551d1b93df13 |
| Two minima with a common upper element | 2,168 | ad11f28c591a59b4d0e6a232cc49481a27750f9905a4358d63d3978f64338439 |
| Disjoint union | 4,077 | 862f0a6d2a695f53e1d6dc22b8ed26bb1933d67dba47addb60c803632f553fbb |

A separate proof and source review reproduced the classification, including the exclusion of the three-point antichain. There are 6,415 as yet uncredited keys in the remaining chain-plus-isolated shape of this degree-three part. Those keys are not claimed to be original-certificate-only.
