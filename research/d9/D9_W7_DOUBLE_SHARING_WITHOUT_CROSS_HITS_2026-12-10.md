# Width seven: double shared blockers without cross-hits

Use the saturated original no-balance branch with two actual 11 labels as in the [single-sharing account](D9_W7_SATURATED_BLOCKERS_ONE_SIDE_SHARED_2026-12-10.md). Suppose both saturated side witnesses share their respective hidden blockers: z has actual lower incomparables {L1,L2,α}, no upper; w has actual upper incomparables {R1,R2,β}, no lower. The two alternate actual shallow witnesses supplied by the same capacity have shapes q: ({L1,L2},{μ}) and r: ({ν},{R1,R2}). Their hidden μ≠R1 and ν≠L1. Call μ=β or ν=α a cross-hit; these equalities are not excluded just by capacity.

## No-cross-hit case
Assume μ≠β and ν≠α. The leftward three-label argument for x,α,q in the single-sharing proof only used the nonsharing of w for either the global F bound or proof that α precedes β. Here the second premise has a replacement: α<q<β itself since μ≠β. In fact α<q<R1, and α<y whose only upper misses are R1 and β, so α precedes all real uppers. Bound the Q-side event D={μ<q} using y as witness because μ≠β; no reference to w is needed. The hard branch P(q<x)<1/3 falls to the same three disjoint image accounts, whose counts never use P(F). The other branch yields P(E)<1/6 from swapping x,α in x<q. By the physical dual and ν≠α, either a balanced pair already exists or P(F)<1/6. Hence under no balance P(E∪F)<1/3, forcing the original actual pair x,y to be balanced. This is a paper closure of the double-sharing but no-cross-hit case, not a claim for either cross-hit case. All probabilities on original extensions.

## Genuine cross-hits exist
Take each exterior side an antichain of five, all L below all R, with actual incomparable sets of p,w,x,y,z,q,t:
```
 p: (5,12)    w: (∅,124)   x: (15,1)  y: (1,14)
 z: (125,∅)   q: (12,4)    t: (145,∅)
```
Under true lower order L5,L4,L3,L2,L1 and upper order R1,…,R5, this is a genuine width-seven, maximum incomparability-degree-nine poset, visible depth families 02,02,11,11,20,20,10. Both share and both cross-hit (α=ν=L5, β=μ=R4). Full count 225681620, x<y count 128178976, so this example is balanced, not a conjecture counterexample. It rules out excluding cross-hits merely by saturation; the actual common blocker event geometry needs new work.

## One-cross-hit subcase with a visible opposite blocker
If μ=β but ν=L2, the original left argument can still be applied. Since α≠ν, α<r<β. Also Pred(q) is contained in Pred(r) (q misses L1,L2 whereas r misses just L2 on the lower side); r has only one directional blocker for r<q, namely β. Use r, instead of y or w, to bound D={β<q}: exchange β,q in D, with their real predecessor/successor conditions as before, yielding P(D)<1/6 under no-balance. α<R1 via q and α<β via r, so α below all uppers again. The three-account injection forces P(E)<1/6 or already contradicts no-balance. The dual no-cross-hit argument applies because ν≠α and forces P(F)<1/6, finishing. Thus the remaining exactly-one-hit left case requires ν not in {α,L1,L2}. No claim about two simultaneous cross-hits.
