# W590. Actual BU then V, both early, true x<R
Original #74 (74,1), visible lower ideal abuvwxyz with closed masks (0,0,1,1,1,7,15,111). Exact K adds p={a,b,u}, q={a,v} in true marked predecessor sets, both incomparable with x,y,z; opposite support makes p∥q. True a below all held exterior labels, Δ≤9. Fix an actual exterior tape after deleting x,y,z whose prefix is p,q,R, with R its genuine first w-successor. Assume true x<R. Native raw 3([u<b]+2[v<u]+3[w<v]+2[x<w]+2[y<x])−10. No reverse order or other occupancy in scope.

The three x columns are before p, between p,q, and after q before R. In the complete exterior restored with x,y,z, the genuine caps are a1, B=U=min(x,y,p), V=min(y,q), W=R. In particular the first BU stops both b and u; q stops v, but its lack of u is not grounds for postponing U. R's true v relation is irrelevant once q is before it. This is not the reversed W589 computation.

For h held labels before z, count actual y slots in order (before z), including both within-gap orders with x. Reproduction: enumerate permutations of the original five marked labels a,b,u,v,w respecting a before u,v,w, then weakly increasing zero-based exterior gap tuples in each permutation order, each index strictly below its label's first-stopper rank. Sum the native raw; [x<w] holds iff the w gap is at least the one-based x rank. This gives:
|h|x before p|p<x<q|q<x<R|
|---|---|---|---|
|0|338,−60|—|—|
|1|338,−60,−59|290,366,−161|—|
|2|338,−60,−59,−59|290,366,−161,−161|242,300,300,−210|
|3|289,−52,−42,−42,−25|241,308,−144,−144,−127|193,242,242,−202,−194|

Each h increment after h3 repeats the late y score −25,−127,−194 in the three columns. Thus h0..3 packet sums are +278,+714,+1126,+543, then slope −346. At H8 cumulative bound is 278+714+1126+6·543−15·346=186; positivity for earlier h prefixes by cumulative concavity and positive starting sums. The legal z gaps form an initial segment through H≤8 (visible ideal, true z misses w and every held label before it). A true y deadline is R or later since both p,q miss y; it can only remove negative late entries. The actual packet can have large negative final h, so proof remains a same-E prefix account rather than pointwise positivity.

Physical width5 Δ9 control on a,b,u,v,w,x,y,z,p,q,R,U1,U2,U3,U4 masks (0,0,1,1,1,7,15,111,7,9,831,1855,3903,7999,16191). Degrees (1,5,4,5,8,5,9,8,6,7,2,2,2,2,2); antichain {w,x,y,p,q}, cover (a,u,p,R,U1,U2,U3,U4),(b,x,z),(v,q),(y),(w). Actual tape p,q,R,U1,U2,U3,U4 h0..7 raw +278,+714,+1126,+543,+197,−149,−495,−841, total N11065/raw+1373. No other occupancy or source count.

Independent check verified that the true first BU label cuts both b and u, while the true second V cuts v. Three genuine late layers are negative, but the same original exterior order is positive; the +186 bound is uniform, not claimed physically sharp. Together with W589 this covers both directions for the exact both-early support pair under true x<R only. No tally changes.
