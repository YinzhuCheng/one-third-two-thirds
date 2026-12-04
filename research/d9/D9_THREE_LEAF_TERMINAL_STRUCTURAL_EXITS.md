# D9 three-leaf terminal cases: two structural rules

These rules replace the stopping inequalities in all thirteen already-indexed terminal cases of the singleton-minority, one-point-private-stem, three-direct-successor continuation. They leave the 161 nonterminal entries, the initial entrance inequalities and the coverage of the continuation tree unchanged. Their proofs use the original uniform measure, not a redraw after removing points.

Let $D(x)$ and $S(x)$ denote the full strict lower and upper sets in the original finite poset. Write $x\prec_L y$ for order in a uniform random linear extension.

## 1. One unmatched successor

Suppose $D$t$=D$w$$, $t,w$ are distinct, and $|S$t$\setminus S$w$|\le1$. Then $\Pr(w\prec_L t)\ge1/3$. Start with a linear extension with $t\prec_L w$. Swap $t,w$ if no $t$-only successor lies between them. Otherwise there is a unique such point $c$ between them. At their three original positions replace $t,c,w$ by $w,t,c$, keeping all other positions unchanged. This is legal: moving $w$ left crosses no predecessor because the lower sets agree; $t$ crosses no successor before the old $c$ position; every successor of $c$ is in (S$w$), hence remains after the old $w$ position. Moving $c$ right retains all predecessors, including the moved $t$. Each operation has at most one inverse: the swap is fixed and the rotated point $c$ is a fixed label, not an arbitrary position. The two inverse types can collide, so the reverse-orientation class has at least half as many words as the forward class.

## 2. Three roots and directed containment

Suppose $u,v,w$ are distinct, pairwise incomparable, and have the same complete strict lower set. If (S$u$\setminus S$v$\subseteq S$w$), then
$
2\Pr(v\prec_L u)+\Pr(w\prec_L v)\ge1.
$
Fix every coordinate except those of $u,v,w$ in the original order polytope. The three conditional laws are independent uniforms with a common lower endpoint, at the latest common predecessor (or zero), and genuine upper endpoints at the first respective successors (or one). Let $U,V,W$ be the three lengths. If $U\ge V$, the first probability is at least $1/2$. If $U<V$, the earliest $u$-successor cannot succeed $v$. By containment it succeeds $w$, so $W\le U<V$. The conditional probabilities are $U/(2V)$ and $1-W/(2V)$, giving $1+(2U-W)/(2V)\ge1$. The fixed comparisons therefore satisfy the bound after averaging under the original measure; ordering a uniform point of the order polytope gives the uniform extension law because all extension simplices have the same volume. The rule excludes a strict-majority reference $u,v,w$: both reverse probabilities would otherwise be strictly below $1/3$.

## Application and scope

At a genuine $w$-exhausted terminal, every point outside the marked ideal succeeds $w$. Only here can missing $w$-successors be read from the ideal without making assumptions about the exterior. In twelve original terminal entries at least one of the preceding leaves has at most one unmatched successor; Rule 1 then excludes that reference. In the remaining type, the two marked points not succeeding $w$ that matter are a chain, with both points above both $u$ and $v$. Hence every genuine successor of $u$ that does not succeed $v$ is in the exterior and succeeds $w$. Rule 2 covers this type with a fixed 2:1 comparison, not by proving the old score. Independent source checks bound the exact thirteen reference entries to these two rules. Rule 2 also applies to some of the first twelve, so coverage is a union, not a sum of all matches.

Genuine exhaustion is essential for that source-level inference. A cutoff of zero in one exterior ordering does not imply the required global upper-set containment. This is a shorter proof of the same thirteen stops, not a new count or an analytic proof of the entire D9 dispatch.
