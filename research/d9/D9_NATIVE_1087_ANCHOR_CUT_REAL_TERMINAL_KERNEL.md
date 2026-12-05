# Native #1087: earliest universally anchor-containing cut, six true terminal states, and a new full first-gate subgroup

**Source and scope.** Exact original #1087 flag0, marked ideal \(Q=(0,0,1,1,2,7,11,47,175)\) on \((a,b,u,v,c,x,y,z,t)\), native bank in hit units \(C=[v<u]+[c<v]+[x<c]-1\) and integer raw \(R=3C\). Original source v22 verification/degree_nine/two_chain/length_two_certificates.json SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83, identity reference/entries [[3,1],[6,1],[8,1]]. The predecessor note's public transcription of the depth-two example was read at bf86479022bb7046d35b6afbc7d07e17000d0fd4, blob 2d7963aa22cad1640b57fcec25ced13897e98fc4. That old example is not replayed here. This note gives an exact all-E cut-selection and suffix law, plus a strictly positive rank-nine proof when the first actual outsider really waits for all four original comparator endpoints. No all-#1087 alternative claim from this note alone, no change to the source ledger. Independent review reproduced all fifteen moments, the exact terminal formula and the three original controls.

## 1. The earliest rank at which all genuine prefixes contain every anchor

Fix a genuinely realized exterior order \(E=(e_0,\dots,e_{k-1})\). Form \(P_E\) by imposing just that chronological order among the exterior labels; its labeled extensions are *exactly* the original conditioned words. This is a counting device, not a claim of genuine extra exterior comparabilities. For \(w\in Q\) let \(h_w\) be the number of actual exterior labels before its first genuine successor in \(E\), or \(k\) when no genuine successor exists. Because Q is a lower ideal, adding the exterior order cannot create an exterior predecessor to any mark or change any marked-to-marked relation. In \(P_E\) the external inclusive upper tail of \(w\) is exactly the \(k-h_w\) exterior suffix after that actual first threshold. Thus
\[
|U_{P_E}[w]|=|U_Q[w]|+k-h_w .
\]
For any fixed anchor set \(A\subseteq Q\), the earliest rank every ideal of \(P_E\) contains \(A\) is
\[
r(A)=|P|+1-\min_{w\in A}|U_{P_E}[w]|.
\]
Indeed, the largest ideal omitting \(w\) is the literal complement of its inclusive upset, and all smaller ranks occur inside that ideal. This is an if-and-only-if criterion for containing all anchors, a sufficient condition for resolving the score. It does not claim there is no earlier cut that determines the score by other information. In #1087, \(A=\{u,v,c,x\}\) suffices to resolve every original comparison in every prefix. Its inclusive marked upset sizes are \(4,4,1,3\), respectively, giving
\[
r(A)=10+k-\min(4+k-h_u,\ 4+k-h_v,\ 1+k-h_c,\ 3+k-h_x).
\]
If advantageous, add actual \(y\) as an optional anchor (inclusive marked upset size 1), but that may delay the cut. At or after \(r(A)\), any further true adjacent-rank transition simply transports the completed original score; it never imputes a comparison to a missing endpoint.

## 2. Exact terminal kernel: a real pair with one truly independent sleeper

At any such fixed rank \(r\), the omitted marked labels are a final segment of the genuine chain \(z<t\), of size \(q=0,1,2\), possibly together with \(y\) (\(\epsilon=0,1\)); other marked labels have appeared, and \(y\) is genuinely incomparable with \(z,t\). The remaining exterior labels form the unique literal suffix of \(E\) of length \(m=|P|-r-q-\epsilon\). Each pair \((q,\epsilon)\) specifies at most one true ideal: reject if \(m\) is not in \([0,k]\) or any missing mark \(\eta\) already has an actual tester among the first \(k-m\) exterior labels, equivalently \(k-m>h_\eta\). Conversely these are sufficient because the missing marked set is an upper ideal of \(Q\) and the exterior remainder is a real suffix. There are at most six tail states, or three if \(y\) has been anchored.

On a surviving state the omitted marked point \(w\) can use exactly the initial exterior gaps \(0,\ldots,d_w\), where \(d_w=h_w-(k-m)\). These are genuine deadlines because there is no exterior predecessor to any missing mark. The weak gaps for two genuine ordered marks \(z<t\) give one actual marked ordering in a tie. Write \(b=d_t\) when \(t\) is present; for \(q=2\) write \(a=d_z\le b\); for \(\epsilon=1\) let \(d=d_y\). The \(y\)-free continuation count \(Z\) is respectively \(1,\ b+1,\ (a+1)(b+1)-a(a+1)/2\) for \(q=0,1,2\). For \(\epsilon=1\) the exact count is
\[
(d+1)Z+
\begin{cases}
0,&q=0,\\
\min(b,d)+1,&q=1,\\
(u+1)(b+1)-u(u+1)/2+
(w+1)(w+2)/2+(v-w)(a+1),&q=2,
\end{cases}
\]
where \(u=\min(a,d)\), \(v=\min(b,d)\), \(w=\min(v,a)\). To verify, for each marked chain insertion into exterior gaps, \(y\) has \(d+1\) base placements plus one for each chain label in a genuinely \(y\)-legal gap, including both extras when \(z,t\) share a gap. For a pair \(i\le j\) of gaps, these extras are the two exact counts of \(i\le d\) and \(j\le d\). No independent re-pairing of missing labels or of exterior tails occurs.

When no omitted mark is genuinely tested before the true end, the terminal law is exactly \(\binom{|P|-r}{q}\binom{|P|-r-q}{\epsilon}\). When a deadline is present, counts need not agree with this formula even for identical cardinalities and marked-tail order. The direct adjacent recursion of the kernel uses only currently available labels: remove the head of the remaining marked chain if any, or remove \(y\) if present, or remove the first remaining literal exterior if its genuine remaining marked requirements are all met. This is an exact terminal identity on the actual reachable states, not an exchange-relaxation vector. In particular in the truly untouched chain-only case the three weights at tail size \(s\) are \(1,s,\binom s2\); Pascal transitions extend the former two-rank terminal equality to arbitrary \(s\) in this shape. If endpoints have been resolved, the original total is the true original prefix moment at each surviving state times this exact terminal weight.

## 3. New subgroup: first actual exterior genuinely waits for \(u,v,c,x\)

Now suppose the first true exterior label in the chosen \(E\) genuinely requires all four comparator endpoints (same result for empty \(E\)). Equivalently all six bits 0,…,5 belong to that label's true marked predecessor set; \(a,b\) are already implied by the endpoints. **Later actual exterior labels need not genuinely wait for those marks.** The fixed chronological \(E\), not new actual dependences, forces the already-completed marks before those later labels in its particular words. Then each \(h_w=0\) for the four endpoints, and the earliest universally anchor-containing rank is universally \(r=9\), independent of the total exterior length or the genuine \(y\) deadline.

At that rank the number of early exterior labels is exactly \(q+\epsilon\le3\). The old prefix is the true marked ideal omitting \(y\) if \(\epsilon=1\) and the appropriate final segment of \(z<t\); all its extensions are restored with the real early exterior order. The following are all exact old prefix moments \((N,H_{vu},H_{cv},H_{xc};C)\). The tuple of masks in the middle column refers **only to the effective tests on the true early exterior prefix** within this fixed chronological E: use base 63 plus displayed \(y,z,t\) requirements. An earlier actual side test bounds later ones chronologically, without adding a true relation. If a label already omitted at the cut is actually tested in that early prefix, the cut state is simply absent and is not given a numerical weight.
| omitted old marks | effective early literals | original prefix moments |
|---|---|---|
| \(\emptyset\) | empty | \(292,125,66,174;73\) |
| \(t\) | \((63)\) | \(419,181,132,183;77\) |
| \(t\) | \((127)\) | \(288,135,78,130;55\) |
| \(t\) | \((191)\) | \(237,102,66,119;50\) |
| \(t\) | \((255)\) | \(186,84,48,94;40\) |
| \(y\) | \((63)\) | \(153,54,54,75;30\) |
| \(y\) | \((191)\) | \(113,40,36,61;24\) |
| \(y\) | \((447)\) | \(62,22,18,36;14\) |
| \(z,t\) | \((63,63)\) | \(182,79,66,64;27\) |
| \(z,t\) | \((63,127)\) | \(142,65,48,50;21\) |
| \(z,t\) | \((127,127)\) | \(102,51,30,36;15\) |
| \(y,t\) | \((63,63)\) | \(131,46,54,53;22\) |
| \(y,t\) | \((63,191)\) | \(91,32,36,39;16\) |
| \(y,t\) | \((191,191)\) | \(51,18,18,25;10\) |
| \(y,z,t\) | \((63,63,63)\) | \(40,14,18,14;6\) |

For reproducibility using only the labeled marked ideal: choose an old marked prefix word \(\pi\) of length \(9-q-\epsilon\). For each listed early exterior, let \(b_i\) be the largest position in \(\pi\) of its effective marked requirements. Its exact multiplicity is the number of weak ranks \(b_i\le j_i\le|\pi|\), \(j_1\le\cdots\le j_{q+\epsilon}\). Multiply its three real score indicators and count by that multiplicity. Equivalently append each eligible original label in the pinned, at-most-nine-label prefix poset, accumulating its original hit when the second endpoint is appended. The last row leaves precisely the six anchors and three forced-after exterior points, giving the original 40 anchor words. The only non-base effective tests are on present \(y,z,t\); \(t\) genuinely requires \(z\); when two exterior labels are present with just one unscored marked label, its first effective test is first, second, or absent. Thus the 15 intrinsic prefix constants exhaust the subgroup; they do not check any true full exterior cutoff vectors or assign equal continuation weights. Every prefix coefficient is strictly positive, hence so is each actual whole E, irrespective of its subsequent true deadlines. The terminal kernel in §2 further gives exact original numerators if wanted.

## 4. New genuine controls separating terminal cardinality from terminal law

Take actual native Q plus exterior chain with literal supports \((63,63,63,63)\), absolute append \((63,575,1599,3647)\), original width 3, \(\Delta=9\), no true first holes at \(c\). The earliest uniformly anchored cut is rank9, while anchoring \(y\) would force the complete rank13: \(y\) has no exterior successor. At rank9 all six tail states exist. In order \(\emptyset,t,y,(z,t),(y,t),(y,z,t)\), exact terminal multipliers are \((1,4,4,6,12,12)\). At the original \(y\)-outstanding state with \(q=0,\epsilon=1\), the actual prefix has fixed moments \((153,54,54,75;30)\); ignoring \(y\) or asserting it already earlier changes the exact count. The full original enumeration is \((N,H_{vu},H_{cv},H_{xc})=(5724,2259,2070,2394)\), hence \(C=999,R=2997\). In the truly untouched \(k=0,1,2,3,4\) model, the exact rank9 prefix coefficients \(73,77,30,27,22,6\) also give \(C=73+107k+71\binom{k}{2}+18\binom{k}{3}\) by the real terminal multinomials.

Now add a **genuine late \(y\) test**, changing only the last two supports to 127, hence absolute outside \((63,575,1663,3711)\); actual width 3, \(\Delta=7\le9\). The very same selected y-outstanding state keeps its original prefix moments exactly but has real \(y\) cap \(d=1\) in the three-label outside suffix, so weight **2**, not 4. The whole true original parent is now \((3890,1615,1314,1652)\), \(C=691,R=2073\). Keeping \(\Delta=9\) instead and adding only genuine late \(z\) tests uses literal \((63,63,191,191)\), absolute outside \((63,575,1727,3775)\). The same true rank9 paired-\(z,t\) state retains \(C=27\) at its prefix and has suffix weight 3 instead of 6, with \(a=0,b=2\) and two remaining outside labels. Whole true parent \((4698,1854,1656,2034)\), \(C=846,R=2538\). These are actual labeled original laws, not negative relaxed rays or a failure of the original bank. All degree/count statements were checked directly from the actual closed masks.