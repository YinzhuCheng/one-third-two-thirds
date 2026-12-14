# Exact signed increment for one genuine insertion slot

## Ledger-independent statement

Fix a genuine linear extension of the full exterior of a marked lower ideal, a genuine head cut U in that exterior, and the same fixed named comparisons with the same weights. Number the genuinely available gaps **after** U by 0,1,... in the true exterior order. The last endpoint, if a label has no exterior successor, is the actual terminal gap, not an extra fictitious gap. Let each late marked label i have its real upper cap \(c_i\), so its post-U slot lies in \(0,\ldots,c_i-1\). A lower ideal has no outside predecessor of a marked label; an additional genuine lower slot bound, if used in another setup, must be retained separately.

Fix the marked set S occurring before U, its feasible early data, and a full literal order \(\pi\) of the marked labels that genuinely respects their internal true partial order. The suffix of \(\pi\) consists of the late marks. Suppose the early-head reduction has given a signed weight \(A(S,\pi)\), possibly depending on the fixed real exterior or earlier coordinates, but **independent of the choice among the allowed late slot tuples for this fixed \((S,\pi)\)**. One can obtain such a weight directly by counting early placements. Alternatively the uniform ordered-simplex integral assigns \(G^j/j!\) to the literal order of j labels in one real spacing; after passing to the common homogeneous Gamma law, \(E G^j=j!\) for an unweighted spacing, so each allowed late weak tuple represents precisely one occurrence of that literal order. The signed weight may also be a separately proved lower coefficient on those same genuine tuples, as in the clipped C57 calculation. Equal exterior words or different literal orders need not have equal signed weights.

Let \(N_{S,\pi}(\mathbf c)\) count all weakly increasing late slot tuples in \(\pi\)-order satisfying the respective true upper caps. Each tuple and literal order gives exactly one completion of the late suffix. Compare the same coefficient family and exterior word at \(c_j=x\) and \(c_j=x+1\), **holding U, all other caps, and all genuine literal orders and weights fixed**. Then
\[
F(\mathbf c+\mathbf e_j)-F(\mathbf c)
 =\sum_{S:\,j\notin S}\ \sum_{\pi} A(S,\pi)\,
 \#\{\mathbf z:\ \mathbf z\text{ is a legal weak tuple in }\pi,\ z_j=x\}.
\]
The formula is exact, including same-slot orders. Proof: the old allowed tuples are identical in the two sums; a newly admitted tuple has exactly the one new value \(z_j=x\). If j is early there is no change in that sector. At a tie the tuple alone does not specify a completion; the genuine literal order specifies it, and is counted once. The same identity applies to a conservative signed coefficient family as an identity for that lower comparison, not as an identity of the original score.

**What the lemma does not say.** The right side is signed, not automatically nonnegative; an included negative literal may need a genuine reserve among other completions of the very same carrier. The two V305 proofs use different banks and different reserves; neither sign is a consequence of the other. Shrinking a cap after proving this monotonicity is an arithmetic lower comparison, not an assertion that the modified cutoffs arise from a new poset or that individual original probabilities no longer matter.

## Roof55: the marked roof is part of the real carrier

See the [two-parent-roof theorem](D9_W5_V305_ROOF55_FIXED_COMPARE_PAPER.md) for the signed estimate in this case.

In the roof55 clipped kernel the opened label is the original \(r_0\), at its new gap x. Hold a legal slot h of the actual H, where \(h\ge x\); if \(h=x\), the legal order has \(r_0<H\) inside that gap. Hold an actual late slot i for \(r_1\) if present. Since both marked roots precede H in the true partial order, \(i\le h\), and a tie at i=h retains the true order before H. For the specific bad orientation \(r_0<r_1\) there is at most one carrier order for each
\[
x\le i\le\min(c_{r_1}-1,h).
\]
There is also a distinct favorable orientation when \(i=x\) and \(r_1<r_0\); both orientations still precede H even when all three occupy the same gap. This is why it is wrong to count one total completion for the three coincident marks.

The remaining real late \(r_2\) is incomparable with each carrier mark. If its cap is s, the **exact** number of legal \(r_2\) insertions in a fixed carrier literal order is
\[
s+[x<s]+[i<s]+[h<s].
\]
Each slot supplies one position plus one for each actual carrier mark already in that slot. If a carrier label is early it contributes no late-slot indicator. More precisely, if \(n_\ell\) are the carrier occupancies, then
\[
\#(r_2<r_1)=
\sum_{0\le\ell<\min(s,i)}(1+n_\ell)
+[i<s]\{1+n_i^{<r_1}\},
\]
where \(n_i^{<r_1}\) counts carrier marks before \(r_1\) inside the slot. In particular this is at least \(\min(s,i+1)\). An analogous formula using slots after h and same-slot occupancy after H counts \(H<r_2\). The published inequality only needs the preceding lower bound, allowing the last hit term to be dropped as nonnegative. Its bad carriers and its actual disjoint good early-order contributions are not borrowed from a different exterior word, a different h, or a different bank. The root parent relation keeps H's tie order fixed, rather than making it another independent endpoint comparison.

## C57: two independent marks after the newly opened first-reference root

See the [three-root theorem with two fixed original references](D9_W5_V305_C57_THREE_ROOTS_FIXED_PROJECTIONS_PAPER.md) for the two signed estimates.

In C57 the opened label is the named root first in the original reference (W for \(W,r,s\), r for \(r,W,s\)). Let its added late slot be x. Call the other nonfinal root's cap y and the final root (s)'s cap z. There is no marked roof or other order constraint among these three roots.

* If both other roots are early, their two genuine literal orders contribute separately. Each has one late completion with the opened root at x.
* If only one other root is late with cap d, the exact late slot multiplicity is \(d+[x<d]\); the added occurrence at a tie is the opposite order with the opened root. A negative lower coefficient uses this upper cap (or \(d+1\)); a positive lower coefficient may use d.
* If both are late, the total number of completions with opened slot x fixed is
\[
yz+\min(y,z)+[x<y]z+[x<z]y+2[x<\min(y,z)].
\]
The \(yz\) baseline gives one order per pair of physical slots. Each single pair tie contributes one extra; the triple tie needs two beyond the three pair-tie extras, since there are six actual literal permutations. The unique potential bad literal has the newly opened root first, followed by the other nonfinal root and then s. Its **exact** count is
\[
\sum_{i=x}^{y-1}(z-i)_+,
\]
with exactly one word in each allowed tied pair for that specified literal, no factorial multiplier. Bounding by the same sum with x=0 gives \(yz-y(y-1)/2\) for \(y\le z\), or \(z(z+1)/2\) for \(y\ge z\). This is the common needed count, while the bank-dependent positive and negative coefficients in the two original C57 references are separate.

Thus roof55 and C57 are direct applications of the same one-slot identity, with different true carrier constraints. Roof55 holds two dependent roof parents at or before the roof and inserts a third free mark. C57 has three mutually incomparable roots and a possible triple tie. Treating either as the other's sign inequality would erase actual multiplicities.

## Where a migration needs additional work

1. **A cut does not move the actual head boundary.** The head coefficient is piecewise in the true stop and the early subset. If changing the successor relation of a root also moves the true first successor U of u, old tuples themselves acquire a different head coefficient and the increment lemma with fixed A does not apply. Example: with \(u<r\) and \(e_0<e_1\) exterior, starting with \(r<e_0\) and no other reason for \(u<e_0\), both cutoffs equal \(e_0\). Replacing that relation by only \(r<e_1\) can move both cutoffs to \(e_1\). This is not the formal one-slot comparison used in the proofs.
2. **Another root's cutoff or actual order may move.** For true \(r_0<H\), legal tuples in a new slot \(x\) vanish if H cannot use that slot or later. If both caps grow from one slot to two, the true combinations for this two-label chain grow from \((0,0)\) to \((0,0),(0,1),(1,1)\). One new tuple has the old \(r_0\) slot and a new H slot. It would be lost by charging only \(r_0=1\). The carrier proof treats h as a genuine fixed slot in the comparison.
3. **Late head constraints may depend on the root coordinate being moved.** The factor \(A(S,\pi)\) need not be independent of late positions. In C57 W does not need b, whereas r,s do. The added-b calculation first discards only the positive sector \(W<b\) (because \(u<W<b\)); only then can b be treated before all late roots in the counted lower sublaw. Without that sign argument, allowing W to cross b while moving W's cutoff would change the head coefficient even for the same early set and root order. In roof55 the B-to-\(\xi\) reduction is a separate same-law estimate; the slot lemma is used only after that reduction.
4. **Actual lower bounds / ties are hypotheses, not conventions.** A mark with a true exterior predecessor cannot be treated as having slots from 0, and a mark comparable to the would-be free inserted label changes its true tie count. The generic difference identity still holds if all those restrictions are built into legality and held fixed, but the explicit free-mark counts above no longer follow. A negative literal can then have no corresponding donor at the old slot. For instance with only one fixed opposite mark q in slot 0, opening a new slot 1 for a scored mark p adds a word \(q<p\) and decreases \(3N(p<q)-Z\). No bare cutoff monotonicity of a signed comparison should be asserted.

This consolidates the shared insertion/counting mechanism only. It neither asserts a common bank nor promotes a new original obligation.
