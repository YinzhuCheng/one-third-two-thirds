# Width six: double insertion on a shared core

For a fixed exterior coordinate vector, let A,J,K,B be actual windows in nondecreasing left and right endpoint order. Suppose J⊆A, K⊆B, and A∩B=J∩K, including when the common core is empty. For positive lengths write p=1−|J|/|A|, q=1−|K|/|B|, and λ=|J∩K|²/(|J||K|) in [0,1]. If m is the conditional forward comparison 2Pr(X<Y)−1, the equal-weight four-window chord correction is
```
r=m_AJ+m_JK+m_KB−m_AB = (1−λ)(p+q)+λ p q.
```
For endpoint-ordered windows X,Y, the reverse event has area exactly |X∩Y|²/2, so m_XY=1−|X∩Y|²/(|X||Y|). Substitute this four times and use |J||K|/(|A||B|)=(1−p)(1−q). In particular pq≤r≤p+q. On the common core the shell effects pay the single product pq; outside it they pay the two single terms through the coefficient 1−λ. Retain that coefficient under the original six-window length-product density rather than averaging the two factors separately.

## Exact sign and a candidate check
Write bold R for the integrated signed chord correction, computed with the full original six-window mass. In the candidate 40→31→21→12→13→04, take (A,J,K,B)=(31,21,12,13). The assumptions hold because the two intersections are the same outer interval [L3,U2] when nonempty. The necessary forward blocker upper-bound inequalities are simultaneously feasible using low allocations s=(4,3,2,2,1,0). This is not an assertion that all edges are an actual strong majority in any particular conditioned fiber.

If H_sp is the three-edge spine score with weights (5,6,5), exact algebra is 28Z−3H=(16Z−3H_sp)+12Z−18R. The raw forward comparison on 13→04 is a cost, not a credit. Its overlap credit relative to charging the edge the full 5 units is 15 times the true mass-weighted |13∩04|²/(|13||04|). The distinction between conditional m and integrated M is essential: do not multiply integrated matrices by the window-length product a second time.

Exact independent check for this single candidate (14! scale): separation balance 459096; separation spine balance 16Z−3H_sp is −109092, so it cannot be assumed positive. Worst single legal outer word is LLULULUU, with Z=4185, H=56688, H_sp=48084, R=1434 and balance −52884. The sum of nonseparation outer-word net deficits is 411984, so this fixed candidate satisfies the strong guard with reserve 47112 by finite checking. Termwise negative monomial coefficients across the whole nonseparated region give only the weaker debt bound 569192, which fails to close. The shared-core identity is a paper local result, not yet a paper proof of the strong guard for all configurations. If J,K add a different core or meet a different actual ordering, re-derive the chord identity rather than presuming this sign.
