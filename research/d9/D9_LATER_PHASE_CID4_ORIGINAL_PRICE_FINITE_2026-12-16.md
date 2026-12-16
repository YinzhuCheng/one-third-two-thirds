# Seven actual cid4 entries with the original reverse scores

**Grade of the mathematical evidence: structured finite.** This note treats exactly mode 0 at phase 4 cid4/r1–r3 and phase 6 cid4/r1–r4. It gives a separately reproducible finite proof under the complete original continuation conditions. It does not remove the per-vector integer check. Phase 4 cid4/r4 retains its previously accepted paper proof and is not a new entry.

## Origination and exact keys

The frozen 085 archive has SHA-256 `37ba683847007a7fe80a5682d079ccbccce82c1614487d4ebdd9bb672027cc0c`. Its `continuation_085/verification/degree_nine/singleton_two_leaf/independent/packet.json` has SHA-256 `31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1`. The adjacent original `PROOF.md` has SHA-256 `6562a0340e9cbaaa4e423b3f35d5acf37f2adc339b2252df5afd4b6d7e2e3bc9`. Read its §§ on the true ideal, complete-exterior counting, and completed pivot moves (lines 5, 7, 11–15). The 0-based phase is part of the key; cid and r are 1-based. For each phase, `records[3]` is cid4, with physical predecessor masks \((0,0,1,1,3,7,7,39,47)\) at phase 4 and \((0,0,1,1,3,7,7,55,47)\) at phase 6. Both phases record `fixed=[3,1],pivot=4`. The already exhausted pivots are \(v,b\); \(W\) is the **current** pivot, not presumed exhausted. With physical roles \((a,b,u,v,W,R,S,T,z)\), the head \(Q\) is a true lower ideal, and **every remaining exterior point is truly above \(a,b,v\)**. The argument does not require that every exterior point is above \(W\), or that the original exterior itself be a chain.

Let \(\delta_{xy}=3N(x\prec y)-Z\) on a complete exterior-word fiber, with 0-based physical indices \(x,y\). The exact normalized key is (phase, positions of the eight fixed labels in the reference, complete masks written in the reference order, mode 0). The fixed position vectors are determined by the literals below; in order r1–r4 they are \((0,1,2,3,5,4,6,7)\), \((0,1,2,3,5,4,6,8)\), \((0,1,2,3,5,4,7,8)\), \((0,1,2,3,6,4,7,8)\). Re-index each original colex incomparable pair by the literal to get the reverse orientation, and keep every original positive coefficient.

| Phase, r | Sole reference alias | Complete normalized masks | Original score | Minimum |
| --- | --- | --- | --- | ---: |
| 4, 1 | 012354678 | (0,0,1,1,7,3,7,23,31) | \(2\delta_{45}+2\delta_{64}+2\delta_{76}+\delta_{87}\) | 946 |
| 4, 2 | 012354687 | (0,0,1,1,7,3,7,31,23) | \(2\delta_{45}+2\delta_{64}+\delta_{86}+\delta_{78}\) | 1056 |
| 4, 3 | 012354867 | (0,0,1,1,7,3,31,7,23) | \(\delta_{76}+\delta_{68}\) | 520 |
| 6, 1 | 012354678 | (0,0,1,1,7,3,7,55,31) | \(\delta_{45}+\delta_{87}\) | 323 |
| 6, 2 | 012354687 | (0,0,1,1,7,3,7,31,55) | \(2\delta_{45}+2\delta_{64}+\delta_{86}+\delta_{78}\) | 666 |
| 6, 3 | 012354867 | (0,0,1,1,7,3,31,7,55) | \(\delta_{45}+\delta_{84}+\delta_{68}\) | 153 |
| 6, 4 | 012358467 | (0,0,1,1,7,31,3,7,87) | \(\delta_{48}\) | 823 |

Numeric-key-sorted, compact JSONL with a final LF: tagged-key SHA-256 `1433928c0c8d5bec818eaa24a719cab6997c4ce5108eaf5f4f71db9f66a7505b`, full-source SHA-256 `72cce1f73436301c9d4b90d4f95ba3f3fbf5c51c1026dbeb93c4a63c0de04e48`. The tagged record is `[family,key]`; the full record is `{family,key,sources}` with the sole source \((phase,cid,r,\text{physical masks},\text{literal},mode,\text{original colex terms})\), and family `v_first`. All seven are one-alias keys. This matches the reviewed second recovery batch; neither the original archive nor the batch package is copied here. The old certificate remains historical evidence.

## Full exterior-word reduction

Fix the complete true exterior word \(E\). For \(x\in Q\), let \(h_x\) be the number of exterior letters before its first true exterior successor, using \(|E|\) if none. Then \(h_a=h_b=h_v=0\), \(h_x\le h_y\) for \(x<y\), and \(h_x\le9-\#\{y\in Q:y\parallel x\}\) because each exterior letter before the first successor is incomparable with \(x\) (an exterior point cannot be below a member of the ideal). These inequalities contain all original words' vectors, not necessarily only realizable vectors. Every legal extension of \(P\) restricted to this fiber is obtained exactly once by a head extension with weakly increasing gaps not exceeding these true cutoffs. The order within a shared gap is retained. Positivity on each fiber adds under the original counts; the exterior words are not assigned equal weight. All original reverse comparisons are genuine and would each have probability below \(1/3\) in the assumed strict-majority order, so their fixed positive combination cannot have positive centered score if there is no balanced pair.

The first implementation removes the maximal head \(z\), fixes its actual gap \(j\), then re-inserts the remaining eight. For each \(x\) waiting for no earlier slot than required by the true exterior word, the induced deadline is \(\min(h_x,j)\) if \(x<z\), and \(h_x+[j\le h_x]\) otherwise. In this smaller head, count \(x\prec z\) by clipping \(x\)'s induced deadline to \(j\) (and obtain \(z\prec x\) by the complement). Thus the splitting by \(j\) preserves each real extension, including an in-gap order where \(x\) precedes \(z\). Only the sum over \(j\), not every individual layer, is positive. For example with phase 6 head append one true exterior point with full predecessor mask 255. The original r1 more finely partitioned scores are \(569,-41\) at the two legal \(z\)-gaps, with total original count \(702\). This does not contradict the complete score lower bound.

The independently implemented check below also counts the nine-point head directly: at each gap \(g\), append the last label \(x\) of a true ideal \(I\) from \(J=I\setminus\{x\}\), or leave the gap empty. It adds \(x\)'s event contribution exactly when \(x\) is the second name of a requested comparison and the first name is in \(J\). The numeric order of ideals is an inclusion-respecting schedule within the same gap. This proof uses 4,032 and 5,605 fixed integer tests; the eight-point projections, calibration models, and third exact count are checking aids, not reductions of that size. Results:

| Phase | Deadline vectors | Sum of fiber counts over these vectors | Minima in row order | Minimum centered score divided by its fiber count |
| --- | ---: | ---: | --- | --- |
| 4 | 4,032 | 82,122,835 | 946 / 1056 / 520 | 2467/17846, 678/2173, 104/1067 |
| 6 | 5,605 | 129,445,688 | 323 / 666 / 153 / 823 | 599/3329, 102/2497, 119/893, 3029/5287 |

## Standalone exact-integer replay

Requires only Python 3. Copy this code into a file and run it. It has no inputs other than the constants bound above, does not execute an original or submitted verifier, and does not determine catalogue grades.

```python
#!/usr/bin/env python3
"""Exact original-law check for the seven mode-0 cid4 rows in phases 4 and 6.

No input archive, generated witness or dependency is needed for the integer
kernel. The separate source receipt binds these constants to the 085 rows.
"""
from fractions import Fraction
from itertools import product

HEAD = {
    4: (0, 0, 1, 1, 3, 7, 7, 39, 47),
    6: (0, 0, 1, 1, 3, 7, 7, 55, 47),
}
# Zero-based physical indices: a,b,u,v,W,R,S,T,z.
SCORES = {
    4: (((4, 5, 2), (6, 4, 2), (7, 6, 2), (8, 7, 1)),
        ((4, 5, 2), (6, 4, 2), (8, 6, 1), (7, 8, 1)),
        ((7, 6, 1), (6, 8, 1))),
    6: (((4, 5, 1), (8, 7, 1)),
        ((4, 5, 2), (6, 4, 2), (8, 6, 1), (7, 8, 1)),
        ((4, 5, 1), (8, 4, 1), (6, 8, 1)),
        ((4, 8, 1),)),
}
EXPECTED = {
    4: (4032, 82122835, (946, 1056, 520),
        ("2467/17846", "678/2173", "104/1067")),
    6: (5605, 129445688, (323, 666, 153, 823),
        ("599/3329", "102/2497", "119/893", "3029/5287")),
}

def check_phase(phase):
    p, banks = HEAD[phase], SCORES[phase]
    n = len(p)
    full = (1 << n) - 1
    pairs = tuple(sorted({(x, y) for score in banks for x, y, _ in score}))
    loc = {pair: i for i, pair in enumerate(pairs, 1)}
    caps = tuple(
        0 if x in (0, 1, 3) else
        9 - sum(x != y and not (p[x] >> y & 1 or p[y] >> x & 1)
                for y in range(n))
        for x in range(n)
    )
    ideals = tuple(I for I in range(full + 1)
                   if all(not (I >> x & 1) or not (p[x] & ~I) for x in range(n)))
    transitions = {
        I: tuple((J, x, tuple(i for i, (a, b) in enumerate(pairs, 1)
                             if x == b and J >> a & 1))
                 for x in range(n) if I >> x & 1
                 for J in (I ^ (1 << x),) if J in ideals)
        for I in ideals
    }
    count = total_all = 0
    normalized = [None] * len(banks)
    minima = [None] * len(banks)
    for h in product(*(range(c + 1) for c in caps)):
        if any(h[x] < h[y] for x in range(n) for y in range(x) if p[x] >> y & 1):
            continue
        # prev represents all placements through gap g-1 for each true ideal.
        prev = {I: (int(I == 0),) + (0,) * len(pairs) for I in ideals}
        for g in range(max(h) + 1):
            cur = {}
            for I in ideals:  # J subset I precedes I in numeric order
                a = list(prev[I])  # no point of I in gap g
                for J, x, fresh in transitions[I]:
                    if h[x] < g:
                        continue
                    b = cur[J]  # append the last point of I at gap g
                    for i, k in enumerate(b):
                        a[i] += k
                    for i in fresh:
                        a[i] += b[0]
                cur[I] = tuple(a)
            prev = cur
        total, *hits = prev[full]
        assert total > 0
        for r, bank in enumerate(banks):
            score = sum(w * (3 * hits[loc[x, y] - 1] - total)
                        for x, y, w in bank)
            assert score > 0, (phase, r + 1, h, score)
            exact = Fraction(score, total)
            normalized[r] = exact if normalized[r] is None else min(normalized[r], exact)
            minima[r] = score if minima[r] is None else min(minima[r], score)
        count += 1
        total_all += total
    result = count, total_all, tuple(minima), tuple(map(str, normalized))
    assert result == EXPECTED[phase], (phase, result)
    return result

if __name__ == "__main__":
    for phase in HEAD:
        print(phase, *check_phase(phase))
```
