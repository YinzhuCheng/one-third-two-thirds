# D9: all ten original two-distinguisher references have replacement proofs

**Scope.** This closes the comparison-certificate layer for the three-point minority-private chain with two selected distinguishing marks. It does not close the original structural routing or prove all of D9 by hand. The ten original strict-majority references use one shared domain of 5,900 abstract cutoff vectors; these are not 5,900 distinct posets. See the [previous checkpoint](./D9_TWO_DISTINGUISHERS_NINE_REFERENCES.md) for the first nine references, the native cutoff assumptions, and the distinction between selecting two marks and requiring exactly two. **Later acceptance for `abuvcwxd` (r8):** this page records the historical structured proof, including its local finite packet check. For the current whole-key paper route, see the [paper proof on the original four inversions](https://github.com/YinzhuCheng/one-third-two-thirds/blob/024d8e2fa101c2b6b3cef3e5423f8e02fe8b3422/research/d9/D9_TWO_DISTINGUISHERS_R8_COMPLETE_ORIGINAL_FOUR_INVERSES_PAPER.md) and the [width-four entrance and acceptance](https://github.com/YinzhuCheng/one-third-two-thirds/blob/5db8a113b8bcfafa1104c4d577c4a12bfbe3c6de/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L1683-L1701). The 5,900 shared cutoff shapes are a historical domain, not the number of elementary checks retired by that acceptance.

## Last reference and proof partition

For the final reference **abuvcwxd**, prove that the expectation of the sum of the four original indicators is at least $4/3$:
$$
[v<u]+[c<v]+[x<w]+[w<c].
$$
The genuine marked ideal satisfies $a<u<w,x$, $a<v$, and $b<c<d$. The two distinguished marks share the true lower set $\{a,u\}$, not necessarily an upper set. Fix one actual exterior order and use its original mass of valid completions throughout. The last event is $w<c$, not $c<w$; the latter was used by a different reference. The four reverse probabilities would all be strictly less than $1/3$ in a no-balance poset with this majority reference.

1. **At least one of $u,v$ is actually before the first exterior point.** First take all words with early $u$, then the disjoint words with late $u$ and early $v$. The early restriction is an exact clipping of a real word set, even when the original cap was later. The latter words' reverse-window reserve stays strictly within the late-$u$ set. In the early-$u$ nonnested sectors, use the entire actual distribution of $v$, not a claimed independent positivity of its late portion.
2. **Both $u,v$ are actually late.** The original minimum-zero rule forces $b$ early. If $c$ is also early, the only negative shape owes at two genuine $d$ positions; it is paid once by the early-$d$ group, itself strictly within $c$ early. If $c$ is late, then $d$ is late. The remaining cap shape splits into four disjoint mechanisms:
   - **Nested:** $h_x\le h_w\le h_v$. Genuine label exchanges give the inequalities within the fixed exterior order.
   - **Ordered leaves, nonnested:** $h_x\le h_w$ and $h_u\le h_v<h_w$. On the true $u,c,d$ tape, normalize the original signed score by the number of eligible $x$ slots. It is nonincreasing as this number rises to the $w$ slot count. At that equality only two deficit shapes survive; a disjoint second-$u$ slot or a whole same-$d$ early-$c$ packet supplies them. A used packet is replaced in the accounting, not counted again.
   - **Strictly later $u$ cutoff:** $h_v<h_u$. [One signed moment proof](D9_TWO_DISTINGUISHERS_STRICT_LATE_CUTOFF_PAPER.md) now replaces the 42 ordered rank charts in this fully late partition. It treats both actual leaf orders: a decreasing-density tent bound and joint ratio moments when $h_w\ge h_x$, and a bilinear signed numerator with common gamma moments when $h_w<h_x$. Nothing in the other early, tied, or non-strict partitions is promoted by this replacement.
   - **Reverse leaf cutoffs:** $h_u\le h_v$ and $h_w<h_x$. The following small genuine-slot calculation supplies the remaining sector.

## Reverse leaf cutoffs: a fixed-exterior packet bound

Fix the **actual** gaps $1\le r\le s\le4$ of $c,d$ after the first exterior point. Because $c<d$, a tie puts them in just one relative order. After retaining those two labels, the true eligible gap count before cap $h$ is
$$
F(h)=h+[r\le h]+[s\le h].
$$
Let $U,V,W,X$ be the four retained gap counts for $u,v,w,x$. For an actual $u$ gap $i$, set
$$
A=W-i+1,\qquad B=X-i+1,\qquad M=\max(0,\min(A,r-i+1)).
$$
These count eligible $w$ slots, $x$ slots, and $w$ slots before $c$, respectively. Given a placement of $v$ and the corresponding updated counts, the exact number of leaf placements is $A(B+1)$, including both orders when the leaves share a gap. The hit counts of $x<w$ and $w<c$ are $A(A+1)/2$ and $M(B+1)$. Define the original signed raw
$$
\Phi(A,B,M;f)=(3f-4)A(B+1)+\frac32A(A+1)+3M(B+1),
$$
where $f=[v<u]+[c<v]$. Before $u$, there are $i$ genuine $v$ slots, and $(i-r)_+$ of them also hit $c<v$. After $u$, index $v$'s slots by $l=i,\ldots,V$. Its insertion adds one to $A$, $B$, or $M$ precisely at $l\le W$, $l\le X$, or $l\le\min(r,W)$, respectively; here $f=[l>r]$. Thus the exact total for the fixed occupied $(r,s)$ packet, per early $a,b$ order, is
$$
\sum_{i=1}^{U}\left(
i\Phi(A,B,M;1)+3(i-r)_+A(B+1)
+\sum_{l=i}^V\Phi(A+[l\le W],B+[l\le X],M+[l\le\min(r,W)];[l>r])
\right).
$$
The inner sum has at most four constant intervals, split only at $r,W,X$. The elementary signed minima for the ten ordered gap pairs $(1,1),(1,2),\ldots,(4,4)$ are $57,11,11,11,-5,-5,1,5,5,0$, by direct substitution of the bounded four root ranks in this kernel, and were independently recomputed from original labeled words on each retained tape. The $(1,1)$ packet is always available because $c,d$ are truly late; its reserve of at least $57$ pays at most nine debts of at most $5$ each. Hence the aggregate score is positive without comparing differently weighted exterior orders or repaying a debt twice. In the only negative root-rank shape $(h_u,h_v,h_w,h_x)=(1,1,3,4)$, only $(2,2)$ and $(2,3)$ owe $5$ each and $(1,1)$ actually supplies $237$.

**Proof grade.** The last reference is replaced by a structurally routed proof with original comparisons and weights. It does not rely on rerunning the original verifier over all cutoff vectors. Exact bounded arithmetic remains in the reduced rank and slot inequalities, including the ten packet minima just displayed. This is not a claim of a table-free proof on this branch, a pointwise-in-continuous-time positivity statement, or a pure analytic proof of the complete D9 result. Independent audits cover all retained routes and preserve the original completion weights.
