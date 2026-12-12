# Three minimal elements: deleting the first reference element

**Proposition.** Let a finite poset have exactly three minimal elements (a,b,c) and no element whose set of strict predecessors is exactly ({a}). Write (x\prec y) for occurrence order in a uniformly sampled full linear extension. Then
\[
\Pr(a\prec b)\le 1-\tfrac12\Pr(b\prec c).
\]
In particular (a,b,c) cannot occur in this order in a strict two-thirds reference order.

**Proof.** Delete (a) from the sampled extension and condition on the complete retained word. The only minimal elements of the remaining poset are (b,c): a new minimal element would have had exactly (a) as a strict predecessor. Thus the first retained letter is one of (b,c) and is incomparable with (a). There are at least two legal slots for (a), before and after this letter. Their conditional distribution is uniform among **all** legal slots; the retained word itself has its induced distribution, not the uniform distribution on retained words. If (b\prec c), the first retained letter is (b), so exactly one legal slot places (a) before (b) and the conditional probability is at most (1/2). On the complementary event it is at most 1. Taking the original-law expectation gives the assertion. If (a\prec b\prec c) are the original majority comparisons with both probabilities above (2/3), the assertion contradicts (Pr(a\prec b)>2/3). The names are fixed before conditioning.

**Application to the original source.** The complete second minimal layer is the set of minimal elements after deleting the three original minima. A nonminimal element has only (a) as strict predecessor if and only if it lies in this layer and its parent mask is precisely ({a}). Thus the proposition applies whenever the complete source layer has no singleton mask of the first true minimum in the given reference. It needs no assumption on the omitted part of the poset. The original reference as a whole may interleave roots and children, but its first letter is a true minimum and its restriction to the three roots specifies the same fixed (a,b,c). We do not assert that every type qualifies in every possible reference.

## Reproducible coverage

The pinned three-minima source, `independent-remaining-audit/minima/coverage.json`, SHA-256 `87e83f77484aa6dc6048077962394c7ab54681cc74cd2851ab945ac7207206bd`, supplies the complete second layers and all reference aliases. Apply the predicate to **every** raw alias of each frozen width-four obligation. There are 2,071 covered keys and 6,011 aliases. Remove the 101 keys and 948 aliases previously accepted by the actual-twins argument. Net: **1,970** new keys with 5,063 native aliases, distributed by exposed core size (4,5,6,7) as (3,39,286,1642). Sorted numeric predecessor-mask tuples in comma-separated LF format have SHA-256 `28ed2a9bf84d5186eff7ffea705b0dbf9035985e5f0877346c3bad362ae8e07a`. The count is only a membership calculation; no comparison signs were tested on the source family. The proposition and membership were independently checked.


## Companion bound: the first reference element has one private child

Let \(a,j\) be distinct minimal elements of the original poset. Suppose that \(d\) is incomparable with \(j\), and every strict successor of \(a\) that is not above \(j\) is at or above \(d\). Then
\[
 \Pr(a\prec j)+\Pr(j\prec d)-1\ \le\ \Pr(a\prec j\prec d)\ \le\ \Pr(j\prec a).
\]
The first inequality is the union bound. For the second, exchange \(a,j\) on an extension with \(a\prec j\prec d\). Moving the minimal element \(j\) earlier is legal. A successor of \(a\) between the two would not be above \(j\), and hence would be at or above \(d\), which is impossible. Moving \(a\) later is therefore also legal. Swapping the same labels back recovers the input. Consequently the fixed comparisons \(a\prec j\) and \(j\prec d\) cannot both have probability above \(2/3\).

In the complete second layer of the three-minimum entrance, suppose \(d\) is the unique element supported only by \(a\), and every other second-layer element is above the same original minimum \(j\ne a\). Every nonminimal element has a second-layer element weakly below it. Thus a successor of \(a\) which is not above \(j\) must be at or above \(d\), as required. The two comparisons are fixed by the original reference provided \(j\) precedes \(d\) there. If either of the two other minima works, choose one from the reference once for the entire calculation.

The new gate holds for 804 previously uncredited formal keys and all 1,574 of their source aliases (exposed sizes \(4,5,6,7\): \(2,22,148,632\)), after removing the actual-twins gate. It is disjoint from the preceding no-private-child proof. The independently reproduced sorted tuple-LF digest is `1f6053e9986f4cb68e650b7ffc93595213fe3b175792c93d99e742bb39ca4f7c`. The proof does not enumerate exterior orders.
