# True center, opposite long windows, and a deep split pure wing

Let the true six named windows be \(00,A=31,B=13,Q=01,L=k0,P\), \(k=3\) or \(4\), \(P\in\{10,20\}\); include their physical reflections. Keep true factorial weights and every fixed original path with weights \(5,6,6,6,5\). The \(00\) window forces separation. Then \(H/Z<73/8\) for \(k=3\), and \(H/Z\le232/25\) for \(k=4\). In particular the margins are respectively \(>5Z/8\) and \(\ge4Z/25\).

Together with [low pure depths](D9_W6_REAL_CENTER_OPPOSITE_LONG_SPLIT_LOW_PURE_PAPER_2026-12-11.md) and [the all-shallow case](D9_W6_OPPOSITE_LONG_MIXED_SHALLOW_REAL_CENTER_PAPER.md), this closes the actual \(31,13\) mixed pair in the one-center, three-pure sector with two pure windows on one side and a single depth-one pure on the other. Indeed \(n_3+f_3+f_4\le2\) with the actual \(f_3=1\), and \(f_4\le1\), so the two same-wing pure windows cannot both have depth at least three. No claim is made for other mixed pairs.

## Common central transfers

Write \(z\) for the central slot and \(x_i,y_i\) for left and right slots from nearest to farthest. Let \(d_i=M_{i,00}/Z\). For the mass of a fixed outside gap \(g\), reserve any actual remaining window factor \(V\) not containing \(g\). Under the true one-outside cofactor law, the proportion of its own terms selecting \(z\) is at least \(2/(2+\operatorname{depth}V)\): for each actual shell term \(s\) of \(V\), split \(z+s\) while keeping the genuine anchor and remaining factors. Selecting \(z\) has at least twice that term's mass because every remaining real window containing \(s\) also contains \(z\), and \(g\ne s\). With several reserved factors, expand their actual selections jointly. A term with \(m\) central selections has a transfer ratio at least \(2+m\) when \(g\) moves to \(z\), by the one-anchor Beta split of \(z+g\). Taking expectations adds the individual lower bounds on the selected-central probabilities, with no independence assumption.

For \(A\) and \(L\), the left \(x_1\) ratio is at least \(8/3\) from \(Q\); at \(x_2,x_3\) it is at least 3 from \(Q,B\). For \(L=40\) at \(x_4\), reserve \(A\) as well, giving \(10/3\). This proves \(d_A^+\le25/49\), \(d_P^+\le17/41\), and \(d_L^+\le25/49\) or \(161/281\), respectively. For right gaps, \(L,P\) give ratio at least \(29/10\) for \(k=3\), and \(17/6\) for \(k=4\); for \(B\) at \(y_2,y_3\) the latter improves to \(19/6\) by including \(A\). Therefore with \(k=3\), \(d_B^-\le30/59\), \(d_Q^-,d_A^-\le10/39\); with \(k=4\), \(d_B^-\le318/641\), \(d_Q^-,d_A^-\le6/23\). The single left gap of \(B\) gives \(d_B^+\le3/11\) from \(Q\).

## Residues and path incidence

Write \(E_{ij}=M_{ij}/Z-d_i+d_j\), so center edges have zero residual and common same-wing squares cancel. Use the pair-moment notation and disjoint denominator blocks of the [low-depth proof](D9_W6_REAL_CENTER_OPPOSITE_LONG_SPLIT_LOW_PURE_PAPER_2026-12-11.md). The only additional rates involving \(L\) are:
- \(k=3\): \(A\to L,Q\to L\le3/17\), \(B\to L\le1/3\), \(L\to B,P\le1/7\), \(L\to A,Q\le0\), \(P\to L\le0\).
- \(k=4\): \(A\to L,Q\to L\le1/5\), \(L\to A\le3/35\), \(L\to B,P\le1/7\), \(B\to L\le20/61\), \(L\to Q,P\to L\le0\).

Here the shared-left/private-left positive moment \(T\) with private size \(r\) and shared size \(l\) has its distinct central reserves and actual shared-square reserve. The latter is at least \((l+1)T/r\) by near-slot replacement, with an extra factor of two in the same-slot term. Thus \(Z/T\ge1+2/l+(l+5)/r+6/(rl)\). This proves the \(L\to A,B,P\) positive rates, taking account of the absence of a private left slot for \(30\to A\). For \(B\to L\) with \(k=4\), the positive support is the \(3\times4\) reversed cross-wing rectangle. Replacement of its right slot uses the actual \(P\) and is at least \(12/5\): the central term of \(P\) has share at least \(2/5\) because one shell term may coincide with the fixed left slot. Replacement of the left slot uses \(Q\) and is at least \(5/2\): the central term has share at least \(1/2\) even if the fixed right slot is \(Q\)'s only shell. The double-central slot uses the latter replacement followed by a factor at least 3. The four separate denominator blocks therefore give the multiplier \(1+(12/5)/3+(5/2)/4+(15/2)/12=61/20\). No central term is counted twice.

Use the out/in prices \(A:(.10,.18), B:(.16,.13), Q:(.05,0), P:(0,.125), 00:(0,0)\), and \(L:(.02,.18)\) for the 30 case or \(L:(.02,.17)\) for 40. The decimals here denote exact terminating rationals. Every actual \(E_{ij}\le\alpha_i+\beta_j\), by the displayed rates and the carried-over low-depth rates. Start with \(6\sum_i(\alpha_i+\beta_i)\). The exact correction outside the middle two positions is
\[
(5d_1-\alpha_1-6\beta_1)+(d_2-\beta_2)+(-d_5-\alpha_5)+(-5d_6-6\alpha_6-\beta_6).
\]
For 30 the base is \(567/100\). The first two extras are at most \(125/49-11/10\) and \(25/49-9/50\). If \(B\) is last, the last two extras are at most \((10/39-1/20)+(150/59-109/100)\); otherwise they are at most \((30/59-4/25)+(50/39-3/10)\), a smaller bound. The sum is \(<73/8\).

For 40 put \(a=25/49,\ p=17/41,\ell=161/281,\ b=318/641,\ q=6/23\). Write \(s=5\ell-26/25,\ v=a-.18,\ t=5b-1.09,\ u=q-.05,\ \Gamma=5.61\). The remaining possibilities are exhausted by the actual roles at positions 1,2,5,6:

| Actual constraint | Upper bound on the same path |
| --- | --- |
| first not \(L\) | \(\Gamma+5a-1.18+\ell-.17+t+u\) |
| first \(L\), last not \(B\) | \(\Gamma+s+v+b-.16+5q-.30\) |
| first \(L\), last \(B\), second \(A\) | \(\Gamma+s+v+t+u-5(1/5-3/35)\) |
| first \(L\), last \(B\), second \(Q\) or \(00\) | \(\Gamma+s+t+u\) |
| first \(L\), last \(B\), second \(P\), penultimate not \(Q\) | \(\Gamma+s+p-.125+t+q-.10\) |
| first \(L\), last \(B\), second \(P\), penultimate \(Q\) | \(5\ell+p+q+5b+5(1/7+3/17)\) |

For the third line the first real edge \(L\to A\) replaces its posted price by \(3/35\). In the last line the middle two positions are \(A,00\) or \(00,A\); all intervening residues are nonpositive, so only the actual two end edges need payment. Each rational bound is below \(232/25\) by cross multiplication. Thus extra charge cannot occur merely because an expensive label appears as an endpoint and is also available for a fictitious adjacent role.

## Source join

On the pinned 48,120-row source, reading only model ID, window multiset and true cut, the 30 family and mirror hit **4252, 4885, 5275, 6072**; the 40 family hits **4538, 4888, 5278, 6358**. All are q4444. Both sets are disjoint from the old 3,659-key union and the named subsequently credited scopes (including the four split low-pure keys), by the actual window signatures. They are also mutually disjoint. Hence the width-six paper count increases by 8, without changing the denominator.
