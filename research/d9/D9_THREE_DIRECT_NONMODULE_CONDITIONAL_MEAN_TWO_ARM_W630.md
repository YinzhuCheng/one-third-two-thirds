# W630: conditional mean rank and two legal exchanges for the seven-point two-arm case

This is a scoped corollary of [W629](D9_THREE_DIRECT_NONMODULE_TWO_HEAD_SYMMETRIC_LOSS_W629.md) and its original stable rotation. It uses genuine ambient incidences, not independent uniform exterior choices, and adds no original D9 ledger keys.

## Setting and mean-rank version of W629

Keep the whole-poset hypotheses: incomparable roots $u,v$ have equal strict downsets, $U(v)=C$, and $U(u)=C\mathbin{\dot\cup}S$. Here $S$ has seven points, a true least $e$, and exactly two heads $x,y$ above $e$. The strict $S$-successors of $x$ are three points in $L$, and $y$ has just one strict $S$-successor; the two successor sets are disjoint and there are no cross-arm edges. Put $p=\Pr(v<u)$. As in W629, it suffices to address $10/63<p<1/6$.

A rotation target is an original word with $v<u$. For a head $i$, measure $f_i$ as the uniform target fraction in which $i$ is the first head; $z_i$ denotes the probability of that orientation in the original whole law. An $i$-first target places $i$ at rank 2 in $S$. If the conditional mean of its rank in the other targets is at most $R_i$, the original inverse-fiber count gives
$$
 h_i=\Pr(v<i)\le (R_i+1)p-(R_i-2)pf_i.
$$
The whole orientation gives independently $h_i\le 1-z_i+3pf_i$. Eliminating $pf_i$, as in W629, yields
$$
 (R_i+1)h_i\le3(R_i+1)p+(R_i-2)(1-z_i).
$$
The two target orientations, rather than the two whole masses, are what are averaged in the first inequality. The second keeps their genuine original masses. If both heads have $R_i\le5$ and both $h_i>2/3$, it follows that each $z_i<2/3$. Hence the one fixed head pair balances. W625 supplies $h_i\ge3/9$ and the earlier root or least options. The long head $x$ automatically has rank at most 4 in the $y$-first targets.

## Clause A: adjacent original-word swaps

Use strict ambient downsets and upsets, and abbreviate restriction outside $S$ by subscript $\mathrm{ext}$. Suppose $D_{\mathrm{ext}}(y)\subseteq D(l)$ and $U_{\mathrm{ext}}(l)\subseteq U(y)$ for every $l\in L$. The earlier assumption that every such predecessor of $y$ lies below $x$ also suffices, but is not needed.

In an $x$-first target in which $y$ has rank $r>3$, its immediately preceding $S$-label is some $l\in L$. Swap these two occupied slots without moving any other point. The first inclusion permits $y$ at the earlier slot; the second permits $l$ at the old slot of $y$. Only incomparable $S$-points change order, and no root or target orientation changes. The inverse swaps $y$ with its next $S$-point, so the genuine rank populations satisfy $n_3\ge n_4\ge n_5\ge n_6$. Their conditional mean is at most $9/2$ (pair opposite indices). The same fixed head conclusion follows.

## Clause B: a chain-tail rotation that needs no guard on the first long point

Suppose $L$ is a chain $r<s<t$. It suffices instead to require
$$
D_{\mathrm{ext}}(y)\subseteq D(s),\qquad
U_{\mathrm{ext}}(t)\subseteq U(y),\qquad
U_{\mathrm{ext}}(s)\subseteq U(t)\cup U(y).
$$
No incidence condition is imposed on $r$.

A rank-6 $x$-first target has $S$-order $e,x,r,s,t,y$ followed by the short successor. Cycle the actual slots $(s,t,y)$ to $(y,s,t)$. Moving $y$ earlier preserves its actual prerequisites by the first condition and its two earlier internal points $e,x$. Delayed $s$ takes old $t$'s slot: its outside successors follow old $t$ or old $y$, hence remain later. Delayed $t$ takes old $y$'s slot and its outside successors remain later by the second inclusion. The order inside each arm is unchanged and there are no cross-arm comparabilities. The inverse reads the next two $S$-points after rank-4 $y$. This gives a genuine injection $n_6\le n_4$, so $\sum_{j=3}^6(j-5)n_j=-2n_3-n_4+n_6\le0$. A pointwise rank cap of 5 is unnecessary.

## Exact physical controls

In the common label order (a,b,u,v,w,e,x,y,r,s,t,z,c,T), closed predecessor masks for Clause A are (0,0,1,1,1,5,55,53,119,375,887,181,511,8191). The original counts are N=8148 with 1356 targets, and the x-first rank bins for y are (360,288,144,48); 480 distinct adjacent exchanges are legal. A strict improvement of the lower guard is witnessed by replacing x's mask 55 by 39 only (w is below y and every long body, but not x). Its counts are N=9469 with 1531 targets and bins (435,348,174,58), with 580 distinct legal exchanges.

The Clause B witness has closed predecessor masks (0,0,1,1,1,5,53,55,117,375,887,183,511,8191), with b<y,s but b incomparable with x,r. Thus it does not meet the all-body lower incidence guard. Its counts are N=9138, 1492 targets, rank bins (420,384,192,64), and 64 distinct legal rank-6 to rank-4 cycles. The hit counts for v<e, v<x, v<y and y<x are (2984,4791,5961,2556). All three controls are genuine width four and degree ten; they test scope and preservation, not new D9 source rows or simultaneous failure of the head comparisons. The proofs and these controls were independently checked. Removing the ambient conditions entirely remains open here.