# W562: #363 h2 first109 and any true second q support

Author analytic proof for this new exact family, independent of the audit of first111. For every true E the original (N,U,X,raw) is (528,289,154,273) if f truly requires b, and (540,301,154,285) if f truly misses b. No other first support or a second missing q, no source grade, tally, connector or publication.

Original binding inherited from W513: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83. Original zero-based #363 flag0, Q=(0,0,1,1,2,5,13,77) on (a,b,u,v,c,x,p,q), reference 01235467, original [[1,1],[9,1]] for unit [u<b]+[c<x]. First actual mask109={a,u,v,x,p} genuinely omits b,c,q. Its old ideal is closed because x needs a,u and p needs a,u,v, all present. A c-free marked ideal that truly needs q must include a,u,v,p,q, and both b and x are independently optional. Thus the exact native second supports in this family are 205,207,237,239. They automatically meet the native a-plus-one-of-b/u/v entry guard.

## Two genuinely different b positions and actual e/f incidences

Fix true E=(e,f,E') at h_c=2 with D_Q(e)=109 and one of the four actual second supports. A real f<e would imply q<e, contrary to e's exact support. A real e<f requires f to contain every actual old predecessor of e, including x, so the possible chain supports are **237 and239**, not just 239: first109 does not carry b into f. The genuine chain at 237 is realized below. On all other selected fibers the holes are actually incomparable. The full actual E keeps whatever real e<f incidence exists, and is never reweighted by exterior symmetry.

Q+e+f is a true ideal. If E' is nonempty its first actual point succeeds c, so all b,c and the two holes occur ahead of that point. Q ideal prevents an exterior predecessor of the old c; neither leading hole itself succeeds c. Later E' c-incomparables do not affect this. Temporarily delete b,c,e,f, preserving the whole residual tape and the actual exterior suffix. The first e needs the five old marks a,u,v,x,p, and the second f needs q, so all six residual old marks occur before f. Its actual old gap is exactly j=6. The first old gap i=6 is always legal, and i=5 is the one extra genuine option precisely when q is last in the six-mark tape. That extra option places e before q without violating the second's real q requirement. No genuine requirement of either hole is removed.

In the old tape with e,f added, restore b,c at true gaps 0≤B≤C≤8, b then c at a tie. The first e really misses b. If f truly succeeds b, f is the actual first exterior b stopper and sits at position8, yielding B≤7 regardless of first gap i. Both B=6 and B=7 can be between holes when i=5. If f truly misses b, allow B≤8: there is no cutoff at either hole, and b<c and the actual first c successor in E' already take care of the later exterior requirement. The E'=empty case likewise permits B=C=8. All marked points and the two holes then precede the actual E' so its full order restores uniquely. No other old label besides c needs b. These conditions exactly describe original labeled words.

## Exact counts, including real between- and after-hole words

Let r=rank_old(u) and s=rank_old(x); both old marks occur before e for either genuine i. The native hit conditions are B≥r and C<s. Set ε=1 if f really misses b, and 0 otherwise. For each actual (old tape,i,j), the counts with the real b cap are
N=Σ_(B=0)^(7+ε)(9−B)=44+ε,
U=N−[9r−binom(r,2)],
X=binom(s+1,2).
For X every B≤C<s≤6 is counted and satisfies the genuine b cap. The first numerator subtracts just the B<r placements, each with 9−B actual c positions. In particular original raw 3(U+X)−2N at any such actual slot is at least 2+ε: r=2 has s≥3 and raw≥11+ε, while r=3 has s≥4 and raw≥2+ε. This is stronger than the overall sum and does not use the first111 proof.

There are seven old tapes. If x before v, the only old tape is a,u,x,v,p,q with r=2,s=3. Otherwise u/v take the two adjacent positions after a, and x can be before, between, or after the true p<q chain, with s=4,5,6. The always-genuine i=6 contributes (N,U,X)=(308+7ε,168+7ε,98), raw 182+7ε. Five genuine tapes admit i=5: x-before-v and either root order with s=4,5. The extra gap group contributes (220+5ε,121+5ε,56), raw91+5ε. Thus all original words in a fixed E sum to
(N,U,X,raw)=(528+12ε,289+12ε,154,273+12ε).

The extra b placements are not artificial. If i=6, the real gap B=7 between e and f gives 14 original words over the seven tapes. At i=5, actual between-hole b gaps B=6 and B=7 yield three and two C positions per each of the five tapes, giving another25. Thus in either cutoff regime there are precisely39 genuine e<b<f words. When f is b-free, B=C=8 adds precisely twelve f<b words, seven base and five extra. All these original words hit [u<b] and not [c<x]; each adds +1 to raw. The thin original old a,v,u,x,p,q extra i=5 has raw+2 or +3, while an incorrect first-stop restriction B≤i would give raw−3 at that slot.

## Physical width4 Δ9 in both b regimes and both real chain cases

Take Q plus literal masks (109,S,1023,5) on (e,f,T,l), for each S=205,207,237,239. Here e∥f, T really succeeds c and all ten vertices before it, and l really needs only a,u. Original E=(e,f,T,l) has exactly two initial c holes, since the later true c-hole l occurs after T. The core without l has width3: an antichain containing e can use at most one from b<c and one from q<f among its possible other incomparable labels; the part omitting e is old Q plus f, which waits for q so its remaining incomparable old set lies in {b,c,x} of width at most2. Old {c,x,p} gives the lower bound. After adding l the antichain {c,x,p,l} witnesses width4. Original old degrees at most6 grow by at most two in the core, e and f each have degree at most4 there, and l itself has degree9 after appending, giving exact Δ9.

The genuinely b-gated f207 example admits e<b<f in the word a,u,v,x,p,e,b,q,f,c,T,l. The genuinely b-free f205 example admits f<b in a,u,v,x,p,e,q,f,b,c,T,l. Their f supports really miss x, even though chronology in these words puts x first. Replace S by the actual closed masks 493=256+237 or 495=256+239 to obtain a real e<f chain in both b regimes, again width4 Δ9. Full original labeled traversal for all four incomparable examples and both real chains confirms the exact base/extra tuples above, 39 original between-hole words, and the additional twelve after-both words exactly when b-free. This confirms the changed actual incidence scope, not any claim on a different first or second support.

Independent word-level replay covered all four literal supports and the two true comparable controls. No new original index credit.
