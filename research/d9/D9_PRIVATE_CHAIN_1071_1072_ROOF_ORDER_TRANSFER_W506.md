# Exact native D9 private-chain #1071 and #1072 via roof-order conditioning

**Scope.** This proves the original three-term inequality on the entire genuine degree-nine domain of the zero-based flag-0 private-chain certificates #1071 and #1072. It uses the previously published fixed-exterior proof for #1087 as a lemma. That proof uses small exact rank/endpoint arithmetic, so the resulting proof is not claimed to be table-free. Neither of the two source records is new.

The marked ideal has labels `(a,b,u,v,c,x,y,z,t)` with transitive predecessor masks `(0,0,1,1,2,7,11,47,47)`. The references differ only by the order of the roofs: identity for #1071 and (0,1,2,3,4,5,6,8,7) for #1072. Their original bank is `[v<u] + [c<v] + [x<c]` (unit coefficients). For an actual exterior order \(E\), let \(C(E)\) be the total of those hits over all original extensions respecting \(E\), minus the number of those extensions. We prove \(C(E)\geq0\), separately for both roof orders, before summing with their original multiplicities.

## Order-conditioning lemma

Let \(z,t\) be incomparable elements of a finite poset with the same **strict lower set in the full poset**. For the set of linear extensions putting \(z\) before \(t\), impose \(z<t\) and take the transitive closure, keeping every relation of the original poset. This is exactly the same set of labeled words: each word satisfying the old relations and the new inequality automatically satisfies their transitive consequences. The only genuinely new comparisons are \(z<t\) and \(z<s\) for original successors \(s\) of \(t\) which were not already above \(z\). Indeed each predecessor of \(z\) was already below \(t\) and its successors. Reverse the roles to treat \(t<z\). In particular, adding the edge does not increase incomparability degree or width, and it introduces no relation on two exterior elements when both roofs lie in a marked ideal.

## Application

The roofs have the same original strict lower set \(\{a,b,u,v,x\}\), since all their predecessors are inside the ideal. In one of the two real roof orders call the earlier roof \(p\), the later \(q\), and use the lemma. On the marked ideal the only new relation is \(p<q\). In the order `(a,b,u,v,c,x,y,p,q)` the masks are now `(0,0,1,1,2,7,11,47,175)`, exactly those of #1087. The ideal stays an ideal and the actual exterior order \(E\) is unchanged. The fixed bank has no roof endpoint. In particular all of the comparisons of \(c\), and hence its first true exterior stopper, are unchanged by the closure. Each old exterior point remains above the same original `a`, `b`, `u`, `v`, `c`, `x`, and `y` predecessors; only the earlier roof can become a new predecessor. Such a changed roof cutoff must be computed in the conditioned poset. It is not required to equal the cutoff of the other roof.

Now apply the [fixed-exterior result for #1087](https://github.com/YinzhuCheng/one-third-two-thirds/blob/808d16aa3692cf9d46f28ca426905b399afca663/research/d9/D9_PRIVATE_CHAIN_1087_ORIGINAL_THREE_HITS_W505.md). Here \(c\) has seven marked incomparables, so its true number of exterior elements before its first successor is \(0,1,\) or \(2\); that result covers all three values. The lemma is an exact word-for-word identification in each partition. It preserves the original hit totals and counts without assuming the two roof orders have equal weight. The #1087 inequality we use is for each fixed exterior order and its original score; it does not require preserving a global first-position probability after conditioning. Both partitions of each \(E\) therefore have nonnegative score, proving the original claim for both references. A proposed strict-majority reference would require all three opposite directions to have probability below 1/3, contrary to this inequality. Neither reference order dictates how to weight the true roof partitions.

## Unequal-cutoff checks

These examples use masks with the exterior labels following the marked labels in the listed order. The predecessor masks specify the original ambient posets, prior to either conditioning. Each entry lists `(number of extensions, hit excess)` in the two roof orders; direct ideal recursion provides these checks, not the proof.

| True \(h_c\) | Exterior masks | \(z<t\) | \(t<z\) |
|---|---|---:|---:|
| 0 | `191` | `(642,147)` | `(354,87)` |
| 1 | `5,543,1567,3615,7775,16127` | `(37253,989)` | `(28468,1126)` |
| 2 | `5,525,1567,3615,7775,16127` | `(51938,1917)` | `(39720,2132)` |

The positive unequal partitions show why the two roof orders cannot simply be replaced by a single order of twice its mass. The proof instead relies on exact partition and exact transfer.
