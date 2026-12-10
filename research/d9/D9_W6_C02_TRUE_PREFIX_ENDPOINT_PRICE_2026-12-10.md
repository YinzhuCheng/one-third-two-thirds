# Width-six C02: endpoint prices pay all true outer prefixes

Use the same three named window multisets A, B, C as in [the original true two-order common-price note](./D9_W6_C02_TRUE_ORDER_COMMON_PRICE_2026-12-10.md). The present guard covers all original legal cut prefixes, with a single separated reservoir in each multiset, and does not check path endpoints pairwise.

## General endpoint-credit refinement

For a fixed true moment matrix \(M\) in width \(w\ge3\), use \(k_i=\sum_j M_{ij}\), \(A_{ij}=wM_{ij}-k_i+k_j\), \(U_i=\max_j A_{ij}\), \(V_i=-\min_j A_{ij}\), including the zero diagonal. Put \(\rho=\max_i k_i-\min_i k_i\). For an arbitrary **fixed actual** weighted path with endpoints \(s,t\), the same gradient telescoping and residual price imply
\[
2wH \le w\sum_i(U_i+V_i)
 + [2(w-1)k_s-wV_s-U_s]
 + [-2(w-1)k_t-wU_t-V_t]+2\rho.
\]
This uses the true original weighting \(w-1,w,\dots,w,w-1\): the absent inbound price for \(s\) and absent outbound price for \(t\) are \(V_s,U_t\); the two endpoint discounts charge only their actual edge. The remaining gradient term involves the two inner neighbors and is at most \(2\rho\) on this scale. Bound the two bracketed terms by their separate one-name maxima. This is an upper bound for every path, not selection of a different path for any conditioned account. Denote the resulting upper bound on \(2wH\) by \(P(M)\).

## One separated reserve; mutually disjoint real outer orders

All three multisets contain the real 10, so an exterior order giving nonzero mass is among
\[
 \omega_j=\texttt{LLL}\texttt{U}^{j}\texttt{L}\texttt{U}^{4-j},
 \quad 0\le j\le4 .
\]
The original valid cuts are the allowed prefixes, \(q=(3,\ldots,3,4,\ldots,4)\) with \(k\) initial threes admitting \(j\le k\), subject to the original window endpoints. A has a 03, so \(k=4\) is not a normalized A key (its would-be added order has zero mass). B and C have all five legal cuts. All outer words are true events disjoint by their named exterior order; each uses its own exact signed mass. For any prefix, at fixed path, the separated surplus can pay all restricted deficits with no reuse. More strongly, it covers any subset of the four additive orders, when the separated order is retained.

Explicit evaluation uses only the same two-body fixed polynomial moments as the linked proof. With each of the actual positions read from \(\omega_j\), let \(L_0=0,U_5=9\), \(\ell_i=\sum_{g=L_{4-a_i}}^{U_{b_i+1}-1}y_g\). The mass is the product integral, and a comparison replaces its two factors by the signed distinct-gap binomial kernel. Send every gap monomial to the product of its gap factorials. Each line below is a value of this fixed expression, not optimization across window assignments or paths. At \(j\ge2\) in A and B, the lone pure-right window is disjoint from the other five; the moments scale exactly with its allowed gap count, \(4-j\) for A and \(5-j\) for B. In particular A's fourth added order cannot contribute. Values are \(14!\)-scaled; the fourfold net lower bound is \(112Z-P(M)\).

| Original multiset | Quantity | j=0 | j=1 | j=2 | j=3 | j=4 |
|---|---|---:|---:|---:|---:|---:|
| A | Z | 14140 | 2420 | 952 | 476 | 0 |
| A | 12H upper | 1240600 | 367280 | 135912 | 67956 | 0 |
| A | 4 net lower | 343080 | -96240 | -29288 | -14644 | 0 |
| B | Z | 16185 | 2481 | 1467 | 978 | 489 |
| B | 12H upper | 1501452 | 353996 | 200760 | 133840 | 66920 |
| B | 4 net lower | 311268 | -76124 | -36456 | -24304 | -12152 |
| C | Z | 32385 | 8445 | 4787 | 2593 | 1067 |
| C | 12H upper | 2898496 | 1142482 | 705060 | 398112 | 164748 |
| C | 4 net lower | 728624 | -196642 | -168916 | -107696 | -45244 |

The separated accounts minus the **sum of their own possible outer deficits** leave fourfold surplus at least 202,908 (A), 162,232 (B), and 210,126 (C). These strict signs follow directly by the displayed moment identities; direct true-gap accumulation was used only as an independent check.

## Native rejoin

A, B, and C retain their original real labels and native D9 capacity. The true opposite orientation reverses every full word and the path together, transports the weights, and maps \(q_j\) to \(\#\{t:q_t\ge4-j\}\); no normalization is made by duality. The eligible native keys number 8 for A and 10 each for B and C, including true physical mirrors. Of these 28, 12 were credited earlier from the two-cut theorem; the additional 16 are new. As before, every added multiset has three or more nonshallow labels, disjoint from the original 1,130 first-paper credit. No unrelated original key or first-exit branch is promoted.
