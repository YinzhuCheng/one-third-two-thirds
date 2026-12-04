# D9 #74: two V-only extras, exactly one early, true x<R

The actual selected exterior keeps both original extras. The late V label imposes no extra v deadline because the earlier V already does, but its own position stays in the original word. Only true x<R is asserted. Independently reviewed, no source-key change.

## W584. Two true V-only extras, exactly one early, true x<R
Original #74 (74,1) with genuine visible ideal abuvwxyz, closed masks (0,0,1,1,1,7,15,111). K adds exactly two distinct p,q with true marked strict predecessor set {a,v}; both miss x,y,z. Assume true a precedes all exterior labels and Δ≤9. Fix an actual held exterior tape after deleting x,y,z, with p its only label before R, the first true w-successor, and q later than R, not necessarily immediately. Here x<R in the poset. True p,q may be comparable or incomparable as long as this actual tape is legal. Native raw 3([u<b]+2[v<u]+3[w<v]+2[x<w]+2[y<x])−10.

The only x locations are before p or between p,R. Restore x,y,z and use actual one-based ranks: a cap1, B=U=min(x,y), V=min(y,p), W=R. There is no u stopper at p, q, or any held point preceding x; b and u already stopped at x before R. The late q genuinely starts v but its rank is after the actual early p, so it cannot change the true V. No assumptions on R-v truth. Those identities explain why the actual early-x arithmetic agrees with the U-late W573 count, but all original labels and their tape order are retained on this branch. In particular no equality of extension masses over different tapes is asserted.

Reproduce raw by enumerating permutations of a,b,u,v,w respecting a before u,v,w, and weakly increasing zero-based gap indices in permutation order with each index strictly below its actual cap. Each vector/permutation is a distinct original word. [x<w] is the w gap at or beyond the one-based rank of x; [y<x] reads actual exterior order. For h held labels before z, retaining both orders inside a shared x/y held gap, the exact scores of the y positions are:
|h|x before p|p<x<R|
|---|---|---|
|0|289,−52|—|
|1|289,−52,−52|241,540,−72|
|2|240,−44,−44,−36|192,432,−90,−108|
After h2 each new y gap repeats the same late score −36,−108 respectively. The h packets are 237,894,542 and then have slope −144. Their cumulative bound at H8 is 237+894+7·542−21·144=1901; all smaller actual prefixes positive by concavity and the positive initial packets. Legitimate z occupies an initial gap segment with H≤8 because it misses w and all held points before it, and the visible ideal can be restored initially. Actual y deadline can be R or later only (p misses y), so removes only negative late y words. No changed actual weights.

Physical width5 Δ9 control with labels a,b,u,v,w,x,y,z,p,q,R,U1,U2,U3,U4 and closed masks (0,0,1,1,1,7,15,111,9,9,55,1855,3903,7999,16191). Degrees (1,6,5,5,8,5,9,8,8,8,5,2,2,2,2); antichain {w,x,y,p,q}, cover (a,v,p,U1,U2,U3,U4),(q),(b,x,R),(u,y,z),(w). Actual tape p,R,q,U1,U2,U3,U4 gives h0..7 (N,raw) (147,237),(528,894),(610,542),(760,398),(910,254),(1060,110),(1210,−34),(1360,−178), summing N6585/raw+2223. Adding true p<q (change q mask to 265) preserves exactly the chosen tape's words. Author only; no R∥x, other occupancy or native count.
