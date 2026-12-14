# Two original inverse comparisons for native #110/r2

Let the named downset $(a,b,u,v,c,R,W,S)$ have complete predecessor masks $(0,0,1,1,2,5,13,39)$. Every actual exterior point is assumed to be strictly above $c$, $R$, or $W$. Then
$$2\delta(u<b)+\delta(c<R)>0,\qquad \delta(E)=3N(E)-Z,$$
where all counts are on the full original poset.

The exterior hypothesis follows from complete canonical naming of the true $K_c=P\setminus U_{\rm strict}(c)$ with the first five names fixed. If it fails, choose a minimal exterior point failing it. An exterior predecessor would likewise fail, so all predecessors are among the eight named points. They cannot include $c,R,W$, or $S$ because $R<S$. This point has complete mask at most 15, belongs to $K_c$, and is available before the displayed eighth name, which has mask 39. It gives a strictly smaller extendible topological mask prefix. No width or degree constraint is needed for this implication.

For one full extension, put $U=[u\prec b]$, $C=[c\prec R]$. The score divided by three is $2U+C-1$. For $C=1$ it is nonnegative, and the extendible prefix $a,u,b,c$ gives a strict contribution. For $C=0$, delete the genuine minimal point $b$ and hold a full extension of the remaining poset. Reinsert $b$ in every gap before its first true successor. By the true exterior hypothesis and $R\prec c$, the head through $u$ is $a,u$ or $a,v,u$. The letter immediately after $u$ must be $v$, $R$, or $W$; all are incomparable with $b$. In particular there are at least two genuine after-$u$ gaps for $b$.

A held word starting $a,u$ but not $a,u,v$ has just two before-$u$ gaps, so its score is nonnegative. Pair $a,v,u,\tau$ with $a,u,v,\tau$ by the adjacent exchange of $u,v$, legal since both have exactly the predecessor $a$. The first successor of $b$ is in $\tau$, and its place does not change. If the first word has $K\ge2$ after-$u$ gaps, the second has $K+1$, against a joint total of five before-$u$ gaps. Thus $2K+1\ge5$ proves the required sign. Each retained extension is used once and each legal completion is counted once. The law after forgetting $b$ need not be uniform.

## Source and active grade

085 phase 0/mode 0, zero-based case #110, cid111/r2, flattened ordinal 349 zero-based (350 one-based). Literal `01235476` has the original five physical reversals $u<b,R<v,c<R,S<c,W<S$ with weights $1:1:2:1:1$. The new inequality uses two of the original reversals with a different globally fixed ratio, not the same numeric certificate. Since both reverse the original literal, positivity excludes simultaneous original strong majorities. The reference-relative mask tuple is $(0,0,1,1,5,2,23,13)$.

Complete frozen replay yields a unique normalized key with its one actual alias. Tag/group SHA-256 `9a86a83f47e73e09e7f3b8ee4798f471799d0e315cffe54d3c1b6a637f444a01` / `9959940fe51a75ce898dd62838a785606a5ff4532729b292daee4e2e885b49b4`. Live prior F was confirmed in the old fourteen bank and the V315 held255 record; P overlap is zero. The proof uses neither finite replacement. Frozen length-two certificate source SHA-256 `7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83`.
