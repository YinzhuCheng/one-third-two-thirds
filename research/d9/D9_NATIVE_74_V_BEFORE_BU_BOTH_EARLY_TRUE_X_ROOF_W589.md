# W589. V then BU, both early, true x<R
Original #74 (74,1), visible lower ideal abuvwxyz with masks (0,0,1,1,1,7,15,111). Exact K adds p={a,v}, q={a,b,u} (true marked strict predecessor sets); both miss x,y,z. Opposite support makes p∥q. True a below all exterior labels and Δ≤9. Hold an actual exterior tape after stripping only x,y,z with literal prefix p,q,R, R first genuine w-successor, and true x<R. Native raw 3([u<b]+2[v<u]+3[w<v]+2[x<w]+2[y<x])−10. No reverse extra order or other occupancy in scope.

The three real x columns are before p, between p and q, or between q and R. Using ranks in the fully restored exterior, the exact caps are a1, B=U=min(x,y,q), V=min(y,p), W=R. Thus q actually stops both b and u before sufficiently late x/y; omitting its b support would change the third-column arithmetic. Any R-v gate is redundant since p already stops v. For reproduction enumerate permutations of a,b,u,v,w respecting a before u,v,w and assign weakly increasing zero-based gap indices less than each corresponding cap. Keep each original permutation in a shared gap; read [x<w] by whether w's gap is at least the one-based rank of x and [y<x] by actual ordering. This gives the scores of the real y slots in each x column, with h=#held labels before z:
|h|x before p|p<x<q|q<x<R|
|---|---|---|---|
|0|338,−60|—|—|
|1|338,−60,−60|290,648,−54|—|
|2|338,−60,−60,−60|290,648,−54,−54|242,558,558,−144|
|3|289,−52,−52,−52,−44|241,540,−72,−72,−90|193,450,450,−162,−180|

Beyond h3 the additional late y slot repeats raw −44,−90,−180 respectively. Thus h0..3 sums 278,1102,2202,1387, then slope −314. Cumulative H8 lower bound 278+1102+2202+6·1387−15·314=7194; positivity for all earlier prefixes by initial values and cumulative concavity. True y deadline is at R or later since p,q miss y, deleting only negative later slots. z admits an initial segment H≤8 since the visible lower ideal allows initial restoration and truthful z misses w and each held label preceding it in a genuine word. No removed or redrawn original label.

Physical width5 Δ9 control on labels a,b,u,v,w,x,y,z,p,q,R,U1,U2,U3,U4 with closed masks (0,0,1,1,1,7,15,111,9,7,831,1855,3903,7999,16191), degrees (1,5,4,5,8,5,9,8,7,6,2,2,2,2,2). Antichain {w,x,y,p,q}; cover (a,u,q,R,U1,U2,U3,U4),(b,x,z),(v,p),(y),(w). Actual tape p,q,R,U1,U2,U3,U4 has h0..7 raw 278,1102,2202,1387,1073,759,445,131, total N11937/raw+7377. This tests the true q-b cutoff in the third x column. Author only, no native count.

Independent review reproduced every genuine slot and the full original fixed-order count. The exact supports {a,v} and {a,b,u} force the two actual extras to be incomparable, although both exterior directions can occur; this proof is only the literal V-before-BU direction. The real added BU simultaneously limits b and u, and the selected root/body packets have different signs from the U-only case. No tally changes.
