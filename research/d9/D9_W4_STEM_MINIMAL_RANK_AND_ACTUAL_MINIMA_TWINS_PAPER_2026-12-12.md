# Two paper reductions for width-four posets

Write \(\prec\) for the order in a uniformly chosen linear extension of a finite poset. A pair is balanced if its comparison probability belongs to \([1/3,2/3]\).

## 1. A fixed element of low rank in a private tail

**Proposition.** Let \(b\) be a minimal element, and suppose that its incomparable ideal \(A=P\setminus\uparrow b\) is the ordinal sum \(\{a_1<a_2\}\oplus H\). Suppose \(H\) contains a minimal element \(y\) incomparable with at most one element of \(H\). Then
\[
 \Pr(b\prec y)\le 2\Pr(b\prec a_2).
\]

**Proof.** Delete \(b\) while keeping the induced probability measure on the remaining word. If there are \(n\) permissible reinsertion positions, they are conditionally equiprobable. A fixed element of private rank \(j\) is preceded by \(b\) in exactly \(\min(n,j)\) of those positions. The private rank of \(a_2\) is 2. Because \(y\) is minimal in \(H\), every tail element comparable with \(y\) lies above it; at most one other tail element can precede it. Its private rank is therefore at most 4. On each retained word, \(\min(1,4/n)\le2\min(1,2/n)\). Average this inequality in the induced measure. There is no uniform reweighting of the retained words. \(\square\)

**Application to the original degree-nine route.** In the singleton-minority branch with two initial private elements, the original majority-order argument gives \(\Pr(b\prec a_2)<1/3\) and, in the absence of a balanced pair, \(\Pr(b\prec z)>2/3\) for every element \(z\) of the tail. The proposition contradicts these inequalities whenever the stated \(y\) exists. The label \(y\) is fixed in \(P\), even when it is not the first tail element in that majority order.

## 2. Identical successors of two minima

**Proposition.** Let \(M=\min P\), and set \(C=\min(P\setminus M)\). If distinct \(u,v\in M\) both precede every element of \(C\) in \(P\), then \(\Pr(u\prec v)=1/2\).

**Proof.** Each element of \(P\setminus M\) lies weakly above some element of \(C\). Thus each of \(u,v\) has strict successor set \(P\setminus M\) and no predecessors. Exchanging \(u,v\) is an automorphism of \(P\) and induces a bijection between the two comparison events. \(\square\)

**Application.** In the original three-minima route, the second layer is precisely the complete set \(C\). Intersect its predecessor sets within \(M\). Two common minima satisfy the proposition. The conclusion would not follow from an arbitrary proper subset of \(C\).

## Appendix: dependencies and source correspondence

The two propositions themselves have no finite hypotheses on width and no finite sign check. Their use here relies on the complete second-minima construction and the original majority-order argument in Fathi v22 085. For the latter, see the exact first-tail proof [and its entry lemma](D9_W4_STEM2_FIRST_TAIL_TWO_INCOMPARABLES_PAPER_2026-12-12.md). The [fixed formal source catalog](D9_W4_085_FORMAL_OBLIGATION_LEDGER_2026-12-12.md) counts obligations, not actual posets.

- **Stem.** The source family is stem2. After excluding the previously proved first-tail degree-at-most-two family, select a predecessor-mask position with no predecessors and at least \(h-2\) strict successors in the \(h\)-element tail. There are 2,529 distinct keys, each with one raw reference. The digest of sorted numeric tuples in comma-separated LF format is 918609ed12fd6cfb1224ba6f3dfb63129a672671cc4aaab2219807a66beae85f.
- **Three minima.** Select width-at-most-four exposed types with at least two elements in the intersection of the predecessor masks of the full second layer. Source type identifiers: 2, 3, 9, 11, 12, 29, 31, 34, 35, 77, 81, 84, 85. These give 101 distinct normalized keys and 948 raw references. The analogous digest is d2ace2d8dffa77e27bb4f7c81a0655e8f1b62fc859e0fdbd3723b30033436097.

Independent review confirmed both source selections and both proofs. The 2,630 disjoint keys raise the conservative paper credit to 23,512 / 52,234 without changing the denominator. The remaining cases with three possible tail reversals require more than the first two scalar rank moments; neither proposition claims that residue.
