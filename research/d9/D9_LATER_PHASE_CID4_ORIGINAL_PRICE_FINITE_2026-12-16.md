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

The first implementation removes the maximal head \(z\), fixes its actual gap \(j\), then re-inserts the remaining eight. For each remaining head point \(x\), its induced deadline is \(\min(h_x,j)\) if \(x<z\), and \(h_x+[j\le h_x]\) otherwise. In this smaller head, count \(x\prec z\) by clipping \(x\)'s induced deadline to \(j\) (and obtain \(z\prec x\) by the complement). Thus the splitting by \(j\) preserves each real extension, including an in-gap order where \(x\) precedes \(z\). The sum over \(j\) is positive, but an individual layer need not be. For example with phase 6 head append one true exterior point with full predecessor mask 255. The original r1 more finely partitioned scores are \(569,-41\) at the two legal \(z\)-gaps, with total original count \(702\). This does not contradict the complete score lower bound.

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

## Appendix A. Two original r3 rows: a common paper replacement

The append-only result below applies **only** to phase 4 and phase 6 cid4/r3, mode 0, under the same exact physical-exterior hypotheses as the original note. Both references are `012354867` (last order \(z,S,T\)), with the original masks and normalized positions already recorded above. With physical \(p=D(T)\), the two heads are \((0,0,1,1,3,7,7,p,47)\), \(p=39,55\), and we keep all genuine exterior relations. The phase-4 original colex entries are \((13,1),(15,1)\), the two-term price \(\delta(TS)+\delta(Sz)\); phase 6 uses \((7,1),(13,1),(14,1)\), the three terms below. Tagged-key / full-source SHA-256 of these two single-alias keys are `2cdaa2caaa142a97087e8ba6d69356ab4de57454e940c254061eafadd7ec960c` / `fbd2d53a4b20f9782e9a720a8b8c18f1eb9918008bcc524eb20151db793a34fa`.

Define the fixed score
\[
C=\delta(WR)+\delta(zW)+\delta(Sz).
\]
We prove \(C(E)>0\) for every complete true exterior word \(E\). It is a **fixed legal reverse replacement** in phase 4 and the original price in phase 6. All three named directions are incomparable reversals of both original r3 references. We do not impose any conditional strict \(b\)-minority after fixing \(E\). This appendix is independent of the old per-vector r3 checks; it does not provide replacements for the other rows or itself alter the formal grade.

### A.1. Signed pairs on the same true skeleton

Since \(R<z\) genuinely, the per-word \(C/3\) is \([Sz]-[RWz]\), where \([RWz]\) denotes \(R\prec W\prec z\). If \(W\) must precede \(R\) on the actual skeleton, the negative term is impossible; if \(S\) must precede \(R\), both events can occur but their difference is nonnegative per word. Otherwise focus on the groups in which both labels can reach the actual \(R\) hole.

Fix \(E\) and the genuine skeleton obtained by deleting the three labels \(W,S,z\) (so \(T\) keeps its own actual position). Let \(n,m\) be the numbers of \(W,S\) slots strictly before \(R\), and \(x,y\) the numbers of corresponding late slots after \(R\), before inserting \(z\). The early \(S\) slots form a suffix of the early \(W\) slots, since \(S\) waits for \(u\) in addition to \(a,b\). The late positions are initial segments. In the \(p=55\) head both \(R,W<T\) genuinely, so the late \(W\) segment is already clipped to the portion before \(T\); there is no such extra clip for \(p=39\).

Insert \(z\) at a real position \(j\ge1\) after \(R\) (one-based). The real late hole counts for \(W,S\) grow by \([j\le x]\), \([j\le y]\). For \(S<z\), there are \(m+\min(j,y)\) options for \(S\), and \(n+x+[j\le x]\) options for \(W\), plus an extra word for each common authorized hole before \(z\). In \(R<W<z\) there are \(\min(j,x)\) options for \(W\) and \(m+y+[j\le y]\) options for \(S\), plus the extra order in a common late hole before \(z\). The two extra late-hole counts are the **same** \(\min(j,x,y)\); they cancel. The residual early shared-hole count for \(S<z\) is \(m\), because \(S\)'s early slots are contained in \(W\)'s. Thus the original score in this recovered group is exactly
\[
C/3=F=(m+\min(j,y))(n+x+[j\le x])+m-\min(j,x)(m+y+[j\le y]).
\tag{A.1}
\]
If \(j>y\) then \(F\ge nm+m\), positive on all groups in the case under consideration: a true early \(S\) slot immediately before \(R\) exists. If \(j\le y\), (A.1) decreases in \(x\le j-1\) and increases in \(x\ge j\), separately. The two endpoint expressions are
\[
F_{j-1}=nm+m+nj+(j-1)(j-y-1),\qquad
F_j=nm+2m+nj+j(j-y).
\tag{A.2}
\]
They provide a bound uniform in the actual \(W\)-cutoff \(x\). In particular clipping at \(T\) for \(p=55\) cannot spoil the endpoint bound, without claiming that a true new edge commutes with unconditional averaging.

### A.2. First and later \(R\) groups

For the first \(R\) hole, \(a,b,u\) are first and before \(R\). If \(v\prec R\), the eight base orders of \(a,b,u,v\) give \((\#, \sum n,\sum m,\sum nm)=(8,18,11,26)\), by the early slot pairs \((3,2),(3,1),(1,1)\) twice each and \((2,2),(2,1)\) once each. There are at most six late \(S\) slots: in the head \(S\) is incomparable to \(v,W,R,T,z\), so at most four actual exterior slots precede its first true exterior successor; inserting \(T\) can split one slot. For the common actual \(j\), summing (A.2) gives
\[
48+18j+8j(j-6)\ge20,\qquad
37+18j+8(j-1)(j-7)\ge27 .
\]
The minima are fixed comparisons of integer quadratics. If \(j>y\), \(nm+m\) summed over the same bases is 37, so the 20 bound still holds.

If \(v\) is after \(R\), for a fixed actual place of \(v\) the three early orders \(abu,bau,aub\) give \((3,5,3,5)\). The extra slot split by \(v\) increases the late \(S\) bound to seven. Its position can also shift the real \(z\) index by one: use the \(j\) in the skeleton **after** this insertion for (A.1) and (A.2), rather than assigning the same index to both types. Uniformly over this actual \(j\) the two endpoint sums are
\[
11+5j+3j(j-7)\ge-10,\qquad
8+5j+3(j-1)(j-8)\ge-8 .
\]
Again \(j>y\) is nonnegative. For fixed \(E\), and fixed genuine \(T,z\) positions and mutual order relative to \(E\) before adding the first-hole base, a late \(v\) may go between \(R\) and the first of \(T,z\), or between \(T\) and \(z\) only when \(T\) is first-hole and precedes \(z\). There is no third position: \(v\) is before all true outside points (and \(v<z\)). Either case leaves all eight early-\(v\) prefixes available. Thus the whole first-hole group at these fixed \(T,z\) choices has score \(C/3\ge20-2\cdot10=0\). The genuine choice \(z\prec T\) with both in the first hole is always present (they are incomparable, \(R\) first, and no exterior point is yet present). There is then only one late-\(v\) position, so its whole first-hole group contributes at least \(20-10>0\).

For a later \(R\) hole, \(v\) is forced into the very first hole by the entire exterior. At fixed actual \(u\) hole, the base means of \((n,m,nm)\) are at least \((13/4,1,13/4)\) coordinatewise: if \(u\) lies first, in the first later \(R\) hole the eight base orders give \((\#, \sum n,\sum m,\sum nm)=(8,26,19,63)\); if \(u\) is late the three first-slot orders give at least \((3,11,3,11)\). Increasing the \(R\) position only increases available early slots, and the minimum already uses the true \(u\) slot. Now \(y\le5\). For fixed actual \(j\), apply (A.2) to the common late lengths and take these means; four times the respective lower bounds are
\[
21+13j+4j(j-5)\ge18,\qquad
17+13j+4(j-1)(j-6)\ge27.
\]
Or, if \(j>y\), use the positive \(nm+m\). No sign check over exterior lengths is used. Combining these disjoint genuine groups with the strictly positive first-hole group proves \(C(E)>0\) for each original \(E\). Summing by original word counts proves the two r3 entries with the fixed reverse score above.

### A.3. Genuine limits of simpler price choices

Use head \(p,47\) and append the same five absolute complete masks \((303,815,1839,3903,8063)\) with \(p=39\) or \(55\). In the latter exactly the true edge \(W<T\) is added, with no changes to the remaining complete masks. Both models are true width four, D9 and strict \(b\)-minority. Independent true-ideal counts using (A.1)'s original statistic (not conditioned probabilities) give:

| \(p\) | \(Z\) | \(N(ba)\) | \(N(TS)\) | \(N(Sz)\) | Old \(TS+Sz\) score | \(C\) |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 39 | 6064 | 1806 | 2286 | 2011 | 763 | 2655 |
| 55 | 4309 | 1311 | 1207 | 1447 | −656 | 1458 |

The addition of \(W<T\) removes 1755 true original words, of which 1079 and 564 meet \(TS,Sz\) respectively. The deleted subfamily's original two-term score is \(3(1079+564)-2\cdot1755=1419\), exactly the old-price loss. This does not make the original phase-4 proof invalid: it obstructs reusing that price for the new head.

There is also a boundary to using only directions shared by **all three** r1/r2/r3 references. For \(p=55,z=47\) append absolute masks \((47,559,1583,3631,8063)\), giving a true width-four D9 model with \(Z=22540,N(ba)=6830\). In physical-direction order
\[
(10,21,31,32,42,43,45,53,63,64,65,73,76,84),
\]
the fourteen genuine common reverse directions have centered scores
\[
(-2050,-1210,-8260,-475,-14425,-6685,-10,-1420,
  -14980,-400,-11665,-21370,-4270,-7285).
\]
All fourteen **are legal** but negative, so no nonzero nonnegative combination supported only on the shared directions can certify all three references on this domain. For \(p=39\) one more common direction is \(74=TW\); in \(p=55\) its opposite is a true relation, so it cannot be migrated as a scoring comparison. The different final reference orders are genuinely relevant; this is a scoring obstruction, not a counterexample to the conjecture.

The old seven-row replay is retained unchanged as historical exact evidence. The two r3 proofs above do not need cutoff-vector signs, but the shared 4,032 and 5,605 parameter families are not declared wholly retired for the other rows.
