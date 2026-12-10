# Native #108 references 5–6: a shared true-tape hybrid proof

Pinned actual core p=(0,0,1,1,2,5,13,15); reference words 01235467 and 01235476, both mode 0 [[1,1],[9,1]], pay 2<1 and 4<5. Score S=3(N21+N45)−2N. Label 7 is never scored but is kept in every actual order and every cutoff. This is a shared native local replacement, not an ambient-width denominator.

For a fixed genuine exterior order, let h_i count actual exterior points before the first successor of i (all exterior points if no successor). No exterior point lies below a core point because the core is a true lower ideal. The true source canonical gate h4>0 forces 2 before the first exterior point: that first point is in K, misses 4 and has old predecessor mask at least 15; if it misses 2 it misses 5,6,7 and has mask at most 11, contradicting the canonical last choice. Thus h2=h0=0, since 0<2, only when this gate is used. We do not assume all exterior points succeed 4.

## Paper cases
When h4=0, delete the actual chain 1<4 and fix the retained word. Let b count gaps before first 4 successor, a that for 1 (also capped by the real rank of 7), and t,u be the one-based ranks of 2,5. Then a≤b≤7. The ordered pair of actual insertions contributes N=ab−binom(a,2), U=N21=Σ_(i=t)^(a−1)(b−i), V=N45=Σ_(j<min(u,b)) min(a,j+1), with equal gap allowing the single real order 1,4. If b≤u, V=N and S>0. Otherwise 5 and hence 2 occur before the first exterior label. If 7 is after 5, a≥u+1 and t≤u−1; using b≤7 gives S≥1+(5/2)(u−3)(u−4)≥1 for integer u≥3. If 7 is before 5, then u≥5 and b−u≤2 (only 6 can be after 5 in the retained early core). For b−u=1, N/a≥(b+1)/2>3 gives N−3(N−V)>0. For b−u=2, u=5,b=7 and a≤4 give N−3(N−V)≥−2 while U≥b−t≥4. So this entire slice is strictly positive without another source assumption.

For 0<h4≤h5, the only negative full words have 1<2<5<4, scored −2. If 0<1, swap 1↔2 and 4↔5 together, giving two paid comparisons (+4). The shifted 2 respects predecessor 0, the shifted 1 remains before true 7 and the first exterior, and new 5 does not exceed its genuine cutoff because h4≤h5. If 1<0, it is first since 0 precedes the first exterior. Use two separate +1 words: move 1 immediately after 2, or swap only 4↔5. Both inverses recover the exact negative source; the two singly paid image types and the doubly paid type are mutually disjoint. Sufficient positive surplus remains (a real all-early doubly paid word cannot exhaust +4 with one source of −2). Thus no paid word is used twice.

## Remaining h4>h5: independently audited common cutoff guard

The actual core and D9 imply
\[
1\le h_4\le3,\quad 0\le h_5<h_4,\quad h_1\le h_4,\quad h_0=h_2=0,\quad
0\le h_3\le h_6\le5,\quad \max(h_1,h_3)\le h_7\le6.
\]
In particular h4≤3 because 4 already misses six real core points. We do not need the extra true implication h4,h5>0 ⇒ h3=0. The exact common integer recurrence records placed exterior prefix length k and mask m of placed original core labels, initially (N,S)=(1,−2) at (0,0). Append a real core label i only when k≤h_i and its original strict predecessor mask is included. Accumulate N along each move and S plus 3N when i=1 with 2 placed or i=5 with 4 placed. The next exterior letter has one actual placement and adds no score. Use tape length 7: if the real tape is shorter, appending forced suffix symbols with no allowed new core insertions preserves each order once; if longer, all beyond index 7 are forced suffix. Independent replay over 2,023 ordered common hats gives:

| (h4,h5) | Count | Sharp finite-envelope minimum |
|---|---:|---:|
| (1,0) | 218 | 239 |
| (2,0) | 313 | 208 |
| (2,1) | 313 | 374 |
| (3,0) | 393 | 177 |
| (3,1) | 393 | 331 |
| (3,2) | 393 | 539 |

The exact true width-five Δ7 fixture with appended full masks (19,19,37) and exterior order (10,8,9) has h=(0,1,0,3,1,0,3,3). Holding g4=1,g5=0 has signed subaccount −151 even over all g7, but the same *entire* external tape gives (N,S)=(2590,1114). No uniform pointwise positivity or monotonicity in individual h3/h6 is claimed. Combined, the two original references now have one hybrid proof on their original mode-0 scope.
