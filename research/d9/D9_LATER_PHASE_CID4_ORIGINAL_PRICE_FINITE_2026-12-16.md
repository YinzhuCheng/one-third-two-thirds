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

## Appendix B. The four r1/r2 obligations: structured finite replacements only

The following proof separates the remaining r1/r2 prices from the paper r3 result. The two original r2 prices are retained exactly. Both r1 prices are replaced by one legal reverse score; for phase 4 this replacement has an existing separate finite proof. No line here upgrades an r1/r2 key to paper or changes the previously recorded phase-6 r4 price.

Keep the same two complete true nine-heads \((0,0,1,1,3,7,7,p,47)\), \(p=39,55\), with all exterior points above \(a,b,v\) and no exhaustion of \(W\). For shorthand use \(Y=\delta(WR)+\delta(SW)\), \(G=\delta(TS)\). The original r1 reference is `012354678`, last order \(S,T,z\); the original r2 reference is `012354687`, last order \(S,z,T\). All directions in each applicable row are true incomparable reversals of that same full reference:

| Source | Original price | Proof input for the replacement |
| --- | --- | --- |
| phase 4 cid4/r1 | \(2Y+2G+\delta(zT)\) | \(A=3Y+2G+\delta(zT)\), [existing unit-fourth proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/5911b3ecd9bdb0850820a8958d7a69f365f98c3e/research/d9/D9_PHASE3_4_YOUNG_HEAD_LATE_R_PAPER_2026-12-16.md#L158-L221), common 120 actual-cutoff vectors and two tests at each, under its actual \(a,b,v\) exhaustion |
| phase 6 cid4/r1 | \(\delta(WR)+\delta(zT)\) | \(A=3Y+2G+\delta(zT)\), new structured finite common calculation below |
| phases 4 and 6 cid4/r2 | \(B=2Y+\delta(zS)+\delta(Tz)\) | Same original score \(B\), new structured finite common calculation below |

The price is fixed for an entire original entrance. The proof below shows each applicable score is positive on every **complete** true exterior word \(E\); partial \(z\)-position layers may be negative. The proof uses no conditional majority or minority assumption.

### B.1. Signed pair counts, actual \(v\) position and the prefix mean

Fix \(E\). First insert every head label other than \(W,S\) in a true skeleton. In particular \(R<T,z\) is genuine, and \(T,z\) are incomparable. Let \(r\) be the actual \(R\) hole relative to \(E\). If either \(W\) or \(S\) cannot reach this hole, the original word necessarily satisfies at least one of \(WR,SW\), so \(Y\ge1\) as a per-word score; \(A,B\) are nonnegative word by word. Otherwise let \(n,m\) be the early \(W,S\) positions before \(R\), and \(x,y\) their late positions after \(R\), counting the appropriate sides of split holes. \(S\)'s early positions are a suffix of \(W\)'s; both late ranges are initial segments. Let \(c_T,c_z\) count the late positions **before** the respective fixed labels. In \(p=55\) truncate \(x\) to \(\min(x,c_T)\) because \(W<T\). Set \(k=\min(x,y)\) and \(\epsilon=[T\prec z]\).

The exact total for restoring \(W,S\) is
\[
Z_0=nm+m+ny+mx+xy+k .
\]
The added \(m,k\) are the second legal order in each same-hole region. The signed triple count for \(Y\) then gives
\[
Y_0=Z_0+3\bigl(\binom{m+1}{2}-ky+\binom{k}{2}\bigr).
\]
The number with \(Q\prec S\), for \(Q=T,z\), is \(L(c_Q)\), where
\[
L(c)=(n+x)(y-c)_++(k-c)_+ .
\]
The last term counts the extra same-hole order when the true \(S\) slot lies beyond \(Q\). Therefore, with \(D_0=\binom{m+1}{2}-ky+\binom{k}{2}\),
\[
A_0=3(1-\epsilon)Z_0+9D_0+6L(c_T),\qquad
B_0=3\epsilon Z_0+6D_0+3L(c_z). \tag{B.1}
\]
This is only a rewrite of the original integer weight in each group, using the exact same \(Z_0\).

For a true prefix group, (B.1) is linear in its five moments \((N,\sum n,\sum m,\sum nm,\sum\binom{m+1}{2})\). For \(R\) first, with \(v\) early relative to \(R\), use \((8,18,11,26,14)\). For each actual place of a later \(v\), use \((3,5,3,5,3)\). These follow by the early position pairs in Appendix A, including their actual shared early slots. At a later \(R\) hole, \(v\) is necessarily first. Fix the **actual \(u\) hole** and all actual \(R,T,z\) positions. If \(u\) is first, first-later-\(R\) values are \((8,26,19,63,33)\); for \(u\) late the three prefix orders give at least \((3,11,3,11,3)\). An even later \(R\) cannot remove early positions given their real cutoffs reach \(R\). Consequently their **average** is bounded by \((4,13,4,13,4)/4\) coordinatewise, with the first coordinate exactly one. Use this averaged bound multiplied by the real number of prefixes; it does not change their original total \(N\) to four. In (B.1), only the terms independent of \(n,m,nm,\binom{m+1}{2}\) can have negative coefficients, so keeping the actual first-coordinate normalization is essential. A payoff established for this common fourfold-mean lower bound certifies every true group with its own actual count.

### B.2. Complete rectangles in the same true exterior word

Use \(w,s\) for the cutoffs of \(W,S\) in \(E\) before either \(T,z\) is inserted, and \(t,j\) for the actual \(T,z\) holes relative to \(E\). For any fixed \(r\) where \(w,s\ge r\), both \(T,z\) have their real holes \(t,j\ge r\). When the holes coincide, keep both orders. The counts before any later \(v\) split are
\[
\begin{split}
x&=w-r+1+[j\le w]+[t\le w],\qquad y=s-r+1+[j\le s]+[t\le s],\\
c_T&=t-r+1+[z\prec T],\qquad c_z=j-r+1+[T\prec z].
\end{split}
\]
When \(r=0\), first account for \(v\) already before \(R\). There is a genuine later-\(v\) branch before both \(T,z\), adding 1 to \(x,y,c_T,c_z\) prior to the \(p=55\) clip. A **second** later-\(v\) branch exists only at \(t=0\) and \(T\prec z\), with \(v\) between \(T\) and \(z\). It adds 1 to \(x,y,c_z\) but **not** \(c_T\); if \(p=55\), the late \(W\) cutoff still ends at \(T\). In fact \(v\) cannot be after \(z\) and cannot cross the first true exterior point. These are all true choices and their own weights, not a Cartesian product with an imaginary \(v\) slot.

D9 gives \(w\le3\) for \(p=39\), \(w\le4\) for \(p=55\), \(s\le4\), \(t\le5\) for \(p=39\), \(t\le6\) for \(p=55\), and \(j\le6\) in both. For \(r\ge1\), subtract \(r-1\) uniformly from these four cutoff/hole numbers and work with \(r'=1\). The genuine rectangular endpoint is preserved in the new coordinates, the maxima above are only relaxed, and true early-prefix means are still those for the original \(r,u\) positions. On the first hole partition \(s=0,1\), \(s=2\), \(s=3\), \(s=4\); on a later hole take a common lower bound over both \(w,s\). At each fixed \(t,j\) first **sum** the actual \(T,z\) orders (both if the same hole) and the actual prefix branches, then lower the result by minimizing the local score over the indicated \(w,s\) group. For \(A\) use only \(p=55\); for \(B\) use either head where that position exists. This is a minimization of signed lower bounds, not a per-position choice of price in the original law.

After fixing \(E\) and \(r,u\) (or the first \(R\) slot as above), the true \(T,z\) choices run through a rectangular initial block: there are no exterior predecessors in the true ideal, and the first true exterior successors impose two independent upper cutoffs. Both named orders at a shared hole remain valid as skeleton choices, with \(W<T\) then enforced in the explicit late clip. The common rectangle lower bounds are:

| Group | \(A\), minimum | \(B\), minimum |
| --- | ---: | ---: |
| first, \(s=0,1\) | 870 | 666 |
| first, \(s=2\) | 1518 | 942 |
| first, \(s=3\) | 1578 | 822 |
| first, \(s=4\) | 192 | 309 |
| later, fourfold-mean lower bound | 402 | 273 |

They are exact integers. In particular all actually present rectangles in these groups add positive original score. For fixed \(E\), a first-\(R\) group always occurs (e.g. all head labels in its first hole respecting their true order), so the total is strictly positive. If any later group lies outside \(w,s\ge r\), it has already been covered pointwise and need not contribute. This reasoning accounts for the whole true original extension weight.

### B.3. Reproducible remaining finite calculation

The proof requires \(4\cdot7^2+6^2=232\) rectangle endpoints, each for **two** prices (464 positivity checks), derived from **3,001** local parameter combinations, 1,200 at head 39 and 1,801 at head 55. Counts for equal-hole orders and actual \(v\) branches are already inside each local evaluation, not additional keys. This is the structured finite kernel for the three rows governed by (B.1). The separate phase-4 r1 link retains its **120 vectors × two expressions** as its own load-bearing kernel. The small exact evaluator for this appendix is:

```python
from itertools import product
INF = float("inf")

def value(p, x, y, ct, cz, eps, q):
    if p == 55:
        x = min(x, ct)
    k = min(x, y)
    N,n,m,nm,lm = q
    Z = nm+m+n*y+m*x+N*(x*y+k)
    D = lm+N*(-k*y+k*(k-1)//2)
    L = lambda c: (n+N*x)*max(0,y-c)+N*max(0,k-c)
    return 3*(1-eps)*Z+9*D+6*L(ct), 3*eps*Z+6*D+3*L(cz)

low = [[[[INF,INF] for _ in range(7)] for _ in range(7)] for _ in range(5)]
sizes = []
for p,maxw,maxt in [(39,3,5),(55,4,6)]:
    nn = 0
    for r in (0,1):
        for w,s,t,j in product(range(r,maxw+1),range(r,5),range(r,maxt+1),range(r,7)):
            nn += 1
            sums = [0,0]
            for eps in ((1,) if t<j else (0,) if t>j else (0,1)):
                x = w-r+1+(j<=w)+(t<=w)
                y = s-r+1+(j<=s)+(t<=s)
                ct = t-r+2-eps
                cz = j-r+1+eps
                if r:
                    terms = [(x,y,ct,cz,(4,13,4,13,4))]
                else:
                    terms = [(x,y,ct,cz,(8,18,11,26,14)),
                             (x+1,y+1,ct+1,cz+1,(3,5,3,5,3))]
                    if t == 0 and eps:
                        terms += [(x+1,y+1,ct,cz+1,(3,5,3,5,3))]
                for a,b,c,d,q in terms:
                    vals = value(p,a,b,c,d,eps,q)
                    sums = [u+v for u,v in zip(sums,vals)]
            group = 4 if r else max(0,s-1)
            if p == 55:
                low[group][t][j][0] = min(low[group][t][j][0],sums[0])
            low[group][t][j][1] = min(low[group][t][j][1],sums[1])
    sizes.append(nn)

minima = []
for group in range(5):
    r = int(group == 4)
    pref = [[[0,0] for _ in range(8)] for _ in range(8)]
    best = [INF,INF]
    for t,j in product(range(r,7), repeat=2):
        for q in range(2):
            pref[t+1][j+1][q] = (low[group][t][j][q] + pref[t][j+1][q]
                                + pref[t+1][j][q] - pref[t][j][q])
            best[q] = min(best[q],pref[t+1][j+1][q])
    minima.append(tuple(best))
assert sizes == [1200,1801]
assert minima == [(870,666),(1518,942),(1578,822),(192,309),(402,273)]
```

For a complete true boundary on the 55 head, append the six masks \((47,559,1583,3711,7807,15999)\). Directly restoring all original words gives width four, degree nine, \(Z=27824,N(ba)=8475\), and total \(A=5631,\ B=8628,\ C=22110\). Yet \(B=-213\) in the real \(z\)-hole 3, and \(A=-840,-2193,-3546\) at holes 4,5,6. The new bounds do not assert positivity of those separate \(z\) layers: it is the fixed price's same-word rectangular sum that is positive.

The original seven-row note and its exact replay stay frozen as historical evidence. Appendix A proves the two r3 rows by paper. For these four r1/r2 prices this appendix records dependency substitutions **within structured finite**; it does not close phase-6 r4, promote any of the four rows to paper, or add any keys to the accepted union.

## Appendix C. One true two-terminal price for the four r1/r2 keys

The only native obligations addressed here are phase 4/6 cid4 r1/r2, one original alias each. In each original reference let \(A\) be its earlier terminal and \(B\) its later terminal (so physical \(A,B=T,z\) for r1 and \(z,T\) for r2). The common fixed reverse price is
\[
\mathcal D=2\delta(WR)+2\delta(SW)+\delta(AS)+\delta(BA).
\]
It is the **exact original price** for each r2; for each r1 it is a fixed legal replacement using true inverse incomparable directions, not an identity with the archived price. The physical ideal and fixed exhausted pivots are as recorded above. In fact the argument works for all nine ordered pairs of complete terminal masks \(39,47,55\) in role order \((a,b,u,v,W,R,S,A,B)\). This enlargement is mathematical only. All exterior points truly wait for \(a,b,v\); \(W\) need not be exhausted. The only independent exterior caps needed are \(h_S\le4,\ h_B\le6\), both guaranteed at the native entries. Each mask waits for \(R\); 47 also waits for \(v\), whereas 55 waits for \(W\) but **not** for \(v\). No cap-vector grid is needed for the proof.

### C.1. Exact simultaneous recovery and safe truncation

Fix a complete true exterior word. Delete \(W,S\) and hold the other actual labels in order. Before/after \(R\), write \(n,x\) for the actual slot lengths of \(W\), \(m,y\) for \(S\). A terminal that waits for \(W\) cuts the \(W\) slots at its real position. The \(m\) slots of \(S\) before \(R\) form a subset of \(W\)'s, since only \(S\) must also wait for \(u\); after \(R\) both sets start at the same gap. With \(k=\min(x,y)\), the actual total and signed \(WR,SW\) excess are
\[
Z_0=nm+m+ny+mx+xy+k,\qquad
D_0=N(WR)+N(SW)-Z_0=\binom{m+1}{2}-ky+\binom{k}{2}.
\]
The excess is \(+1\) on \(S\prec W\prec R\) and \(-1\) on \(R\prec W\prec S\), including the exact oriented same-slot orders. If \(c\) is the number of \(S\) slots after \(R\) and before \(A\), and \(e=[B\prec A]\), the fixed skeleton has exact score, in units \(\mathcal D/3\),
\[
2D_0+(n+x)(y-c)_++(k-c)_++eZ_0. \tag{C.1}
\]
The second positive-part term counts the split slot of \(W\) shared with \(S\) after \(A\). If \(W\) or \(S\) is forced before \(R\), \(WR\) or \(SW\) hits on every word and the score is nonnegative. The remaining skeletons have both labels able to reach the \(R\) gap.

First clip \(h_A\) to \(\min(h_A,h_B)\) in this same real exterior-word completion problem. The removed words have \(B\prec A\), so with \(e=1\)
\[
Z_0+2D_0\ \ge\ nm+m+m(m+1)+ny+mk-ky+k^2
\]
by \(x\ge k\). Fix the true \(R\) gap, post-\(R\) skeleton and, if \(u\) is late, its actual gap. The post-\(R\) lengths do not depend on early order. In gap zero the two naked moments, with the actual late \(v\) position fixed in the second row, are:

| prefix | count | \(\sum n\) | \(\sum m\) | \(\sum nm\) | \(\sum\binom{m+1}{2}\) |
| --- | ---: | ---: | ---: | ---: | ---: |
| \(v\prec R\): \(a,b,u,v\) | 8 | 18 | 11 | 26 | 14 |
| \(R\prec v\): \(a,b,u\) | 3 | 5 | 3 | 5 | 3 |

For late \(R\), \(v\) is in gap zero. If \(u\) is also in gap zero the eight true prefixes have at least one additional pre-\(R\) slot beyond their gap-zero counts. If \(u\) is later and held in its actual hole, the three actual orders \(abv,avb,bav\) have \(n\ge4,3,4\), respectively, and \(m\ge1\). Thus in any such fixed back part \(\bar n\ge5/3,\bar m\ge1\). Since \(1\le y\le8\) (five original \(S\) slots plus two terminals and possibly \(v\)), the averaged last four terms are at least \(5y/3-(y-1)^2/4>0\), by completing the square in \(k\); the concave lower has positive endpoints at \(y=1,8\). This proves nonnegative payment for **the actual removed group**, including real \(W\) truncations. Then clip \(h_W\) to \(\min(h_W,h_S)\); every removed word of this second, disjoint part hits \(SW\), hence is nonnegative. These operations censor placements with the same real exterior word; they do not assert a new poset with unchanged unrelated cutoffs. Now \(h_A\le h_B\le6,\ h_W\le h_S\le4\).

### C.2. Real post-R slots and the later-R bound

For actual hole \(r\) of \(R\), shift its gap to zero. Let \(w,s\) be the remaining \(W,S\) caps, \(i,j\) the actual \(A,B\) holes, and \(e=[B\prec A]\). For now omit a \(v\) later than \(R\); if present it is treated by the next subsection. The true lengths are
\[
c=i+1+e,\quad c_B=j+2-e,\quad
x=w+1+[i\le w]+[j\le w],\quad y=s+1+[i\le s]+[j\le s].
\]
Clip \(x\) at \(c\) or \(c_B\) if the corresponding terminal waits for \(W\); then \(x\le y\). At a common hole use both physical orders. When fixing \(i\), all \(j\le i\) in the \(B\prec A\) direction really exist by \(h_A\le h_B\), including its same-hole order. For \(A\prec B\), retain the negative part and extend the count to the maximal cutoff only as a lower bound.

For \(r\ge1\) there is no late \(v\), \(s\le3\), \(i,j\le5\). The prefix argument above now gives, in units of four times an actual prefix mean, moment lower bounds \((4,13,4,13,4)\) in the table's order: \(\bar n\ge13/4,\ m\ge1\) imply both mixed bounds. In (C.1) each coefficient of a prefix moment is nonnegative, so these are legitimate in either terminal order. With \(c=i+1,\ i\le s\), every one of the \(c\) actual \(B\prec A\) supplies (here \(y=s+3\)) contributes at least
\[
25+13y+13(y-c-1)-(c+1)^2.
\]
For \(A\prec B\), the negative part is no worse than \(8+13(y-c)-(y+c+1)^2\), by completing the square in the real \(x\); the concave expression is bounded on \(c+1\le y\le6\) at its ends. Using at most \(7-c\) such losses gives:

| \(c\) | each supply | each loss lower bound | row lower bound |
| ---: | ---: | ---: | ---: |
|1|73|0|73|
|2|81|−21|57|
|3|87|−53|49|
|4|91|−87|103|

If \(i>s\), at least \(s+2\) earlier \(B\) slots have supply \(\ge37+7s\): omit the nonnegative \(AS\) term, complete the square in \(25+13y+4x(x+1-y)\), and use \(y=s+1\) or \(s+2\). The late debts have \(y=s+1\), and \(x\le y\) gives at least \(8-4y(y+1)=-4s(s+3)\) per slot. The row lower bound \((s+2)(37+7s)-4(5-s)s(s+3)\) is \(74,68,84,146\) at \(s=0,1,2,3\). Thus every actual later-\(R\) row is strictly positive in its own group.

### C.3. First-R arithmetic with the two actual v prefixes

For \(r=0\), combine the eight prefixes with \(v\prec R\) and the three with \(v\) immediately after \(R\) (but before either terminal). The latter adds one to \(x,y,c\), even when a terminal truly cuts \(W\). Using (C.1) and the two true prefix moments, set
\[
J(x,y,c)=(26+11x)(y-c)_++11(x-c)_+,
\]
\[
\begin{aligned}
P(x,y,c)&=28-6y+11x(x-1)-22xy+J(x,y,c),\\
H(x,y,c)&=87+20y+11x^2+(17-11y)x+J(x,y,c).
\end{aligned}\tag{C.2}
\]
The first sum is for \(A\prec B\) and the second for \(B\prec A\). An additional \(v\) position, when genuinely present in the first gap, uses the three-prefix function
\[
V_e(x,y,c)=6+3x(x-1)-6xy+(5+3x)(y-c)_++3(x-c)_+
 +e(8+5y+6x+3xy).
\tag{C.3}
\]
In particular \(V_1\ge14+5y-\tfrac34(y-1)^2>0\) for \(y\le8\). One can omit unneeded positive \(B\prec A\) extra positions, but not the \(B\prec v\) donations identified below. Extra \(v\) positions for \(A\prec B\) can occur only if \(i=0\), since \(v\) is in the real first gap.

**First terminal i=0.** Write \(y=s+3\) when \(j\le s\), and use \(y-1\) for \(j>s\). When \(A\) waits for \(W\), \(x=1\) for the \(A\prec B\) common term, whose score is \(9(y-1)\); any \(v\) after \(A\) leaves \(x=1\) and is nonnegative by (C.3). The actual earlier-\(B\) group is strictly positive by the argument of C.1. Otherwise suppose \(A\) does not wait for \(W\). When \(j\ge1\), the only extra \(v\) position can be after \(A\) and before \(B\), of score \(V_0(x+1,y+1,1)=2y+3x^2-3xy\), with the row's actual \(y\). In evaluating losses use
\[
\min(0,P(x,y,1),P(x,y,1)+2y+3x^2-3xy).
\]
The integers nearest the two quadratic vertices (or a truncated endpoint if outside \(1\le x\le y\)) give, for \(y=2,3,4,5,6,7\), respectively \(0,0,0,-16,-36,-67\). At \(y=7\) limiting \(x\le3\) increases the lower bound to \(-56\).

If \(B\) waits for \(W\), the same-hole \(B\prec A\) supply uses the true \(B\prec v\prec A\) position, available since \(B=55\) does not wait for \(v\). Its cut remains \(x=1\) at \(B\), so the combined donation is \(H(1,y,2)+V_1(1,y+1,3)=56y+47\). The opposite common order gives \(P(2,y,1)=13-2y\); the two optional extras (between the terminals and after both) give \(12-4y,\ 3-y\). These are nonpositive for \(y\ge3\), so even if some extras are absent the lower bound is \(28-7y\). In the tight \(s=4,j=1\) case the true cutoff at \(B\) gives \(x\le3\), hence that loss at most 56; three subsequent \(j\le4\) losses are at most 67 each and two \(j>4\) losses at most 36. The row thus has
\[
439-21-56-3\cdot67-2\cdot36=89.
\]
For \(s=0,1,2,3\), the same counts with the table give at least \(222,271,288,213\) respectively. In particular the donation is uniformly at least 89 in the only branch that can later accumulate debts.

If \(B\) does not wait for \(W\), the \(B\prec A\) common donor has \(x\ge3\) and score at least \(H(3,y,2)=46y+130\). At \(j=0\) there can be two extra late-\(v\) positions, so allow one more loss of at most 22 (the minimum of \(V_0(x+1,y+1,1)\) on \(y\le7,\ x\ge3\)). The bound is \(46y+130+(s+1)M(y)+(6-s)M(y-1)-22\), where \(M\) is the above loss table. Even at \(s=4\) this is \(452-5\cdot67-2\cdot36-22=23\); the smaller \(s\) values are larger. This closes the first row.

**Middle rows \(1\le i\le s\).** Put \(c=i+1,\ y=s+3\), so \(2\le c\le5,\ c+2\le y\le7\). Now \(A\prec B\) has no extra late \(v\). The (C.2) vertex for \(x\ge c\), and monotonicity up to \(c\) for \(x<c\), give
\[
P(x,t,c)\ge L_c(t)=28+20t-37c-\tfrac{11}{4}(t+c)^2,\qquad t=y,y-1.
\]
Including the same-hole \(A\prec B\) order, the full allowed count of negative contributions is bounded below by
\[
T_c(y)=(y-c-1)L_c(y)+(9-y)L_c(y-1).
\]
All these \(L_c\) are negative in this range, so extending the cutoff to count possible missing positions is conservative.

If \(w\ge i\) and \(B\) does **not** wait for \(W\), each of the \(c\) true \(B\prec A\) donors has \(x\ge c+1\), even when \(A\) itself cuts \(W\). As \(H\) is increasing there, the row is at least \(cH(c+1,y,c+1)+T_c(y)\). If \(w\ge i\) and \(B\) **does** wait for \(W\), the \(j\le i\) donors have \(x=j+1\); \(j=0\) supplies the extra \(B\prec v\) term \(V_1(1,y+1,c+2)\), feasible before the real \(A\) in positive gap \(i\). For the actual same-hole \(A\prec B\) term, the true \(W<B\) further gives \(x\le c+1\), and hence reclaims \(11(y-c-2)^2/4\) relative to the unconstrained vertex \((y+c)/2\). Therefore this row is at least
\[
\sum_{j=0}^{c-1}H(j+1,y,c+1)+V_1(1,y+1,c+2)+T_c(y)+\tfrac{11}{4}(y-c-2)^2 .
\]
The following are *four times* the endpoint bounds at \(y=c+2,7\); the second differences of the two scaled polynomials in \(y\) are \(-220+22c\) and \(-198+22c\), respectively:

| \(c\) | \(B\) does not wait \(W\) | \(B\) waits \(W\) |
| ---: | ---: | ---: |
|2|597,180|369,171|
|3|532,374|−156,−190|
|4|1075,1122|−317,−219|
|5|2490,2490|106,106|

Concavity gives the interval lower bounds. Integer rounding leaves respective uniform bounds \(43,-47,-79,27\) in the \(B\)-waits branch, while all four bounds in the other branch are positive.

If \(w<i\), then \(x\le c-1\) for every \(A\prec B\) term, so evaluate that quadratic at \(x=c-1\), using monotone decrease up to this point. For each \(B\prec A\) term minimize \(H(x,y,c+1)\) at the integer nearest its true vertex (here \(x=1,1,2,2\) for \(c=2,3,4,5\)). At \(c=2\), total donations are at least 376 and there are at most six losses each \(\ge-19\); at \(c=3\), the corresponding bounds are 591, five, and \(-108\). The three larger cases give these exact short arithmetic bounds:

| \((c,y)\) | donors | negative part | extra if \(B\) waits \(W\) | donors if \(B\) does not wait \(W\) and \(w=i-1\) | loss if \(w\le i-2\) |
| ---: | ---: | ---: | ---: | ---: | ---: |
| (4,6) |804|−841|42|872|−610|
| (4,7) |988|−906|52|1056|−620|
| (5,7) |995|−1026|44|1165|−850|

In the \(B\)-waits case the extra donor is the same real \(B\prec v\) in gap zero. Otherwise \(w=i-1\) gives \(x\ge c-1\) for every \(H\) donor, explaining the stronger column; \(w\le i-2\) gives \(x\le c-2\) on \(P\), explaining the other. These disjoint alternatives supply all low-\(w\) rows.

**Final rows \(i>s\).** In the earlier-\(B\) order \(y\in\{s+1,s+2\},c_A\ge y\), so \(J=0\) and \(H\) reduces to one integer quadratic over \(1\le x\le y\); for \(y=1,\ldots,6\) the minima are \(124,133,142,151,155,153\). There are at least \(s+2\) such donors. In the later-\(B\) order \(y=s+1,\ x\le y,\ c\ge y\); the decreasing quadratic gives at least \(28-17(s+1)-11(s+1)^2\) per debt, with at most \(6-s\) possible debts. These give row bounds \(248,149,80,107,254\) for \(s=0,\ldots,4\).

In the only branch with possible middle debts, use the **initial segment of real \(A\)-positions**, not individual pole positivity. If the \(c=3,4\) middle rows with their two negative bounds occur, the \(c=2\) predecessor is a genuine row as well (and its low-\(w\) bound is even stronger). The successive total lower bounds are \(89,\ 89+43,\ 89+43-47,\ 89+43-47-79=6\); later rows add positive terms. In the other branch all rows are positive. Strict first-\(R\) positivity and nonnegative remaining fibers give \(\mathcal D_E>0\) for every complete actual exterior word, with its own original extension multiplicity.

### C.4. True boundary and exact scope

For clarity, the extra \(B\prec v\) position is not an artificial extension of the fiber. It follows exactly from the native complete \(B=55\) predecessor set, and is disjoint from both early \(v\) types in the common proof of (C.2). To see the limit, keep the common seven-head prefix masks \((0,0,1,1,3,7,7)\), follow with the listed \(A,B\) masks and then the actual complete exterior masks below. The counts are on the full true words; define \(Y=\delta(WR)+\delta(SW)\).

| \(D(A),D(B)\) | complete exterior masks | \(Z\) | \(N(ba)\) | \(Y\) | \(\delta(AS)\) | \(\delta(BA)\) | \(\mathcal D\) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
|39,47|47,559,1583,3647,7935,16127|33202|9927|−1868|8894|4103|9261|
|39,47|175,703,1727,3775,7935,16127|5847|1832|−828|6003|−3864|483|
|39,55|47,559,1583,3775,7935,16127|21532|6605|−1019|9632|−6832|762|
|39,63|same as previous|21034|6421|−1076|9410|−7504|−246|

The first is true width five, the others width four, all with maximum incomparable degree nine and strict \(b\) minority. In the first, requiring that the fourth exterior letter genuinely precede both terminals gives \(Z=2504,N(ba)=754,Y=-202,\delta(AS)=-1454,\delta(BA)=-521\), a score of \(-2379\) in that true slice. In the last pair replacing 55 by 63 adds only \(v<B\), deleting 498 full words. They carried \(57,222,672\) in the last three centered quantities, hence \(1008\) original score. Here the full score becomes negative, not just a conditional slice.

The proof uses fixed true prefix moments, explicit one-variable polynomial inequalities and the displayed endpoint calculations. It does not use the old per-cutoff proofs of either Appendix B branch. In these actual four keys it can replace the \(120\times2\) signs (phase 4/r1), and the three others' common \(232\times2\) signs with their 3,001 local estimates. The five-head mathematical extension using the former proof, the phase-6/r4 shared historical 5,605 obligation, and earlier independently accepted r3 proofs are not amended here. No new original key, source receipt or official grade is declared by this appendix.

## Appendix D. A terminal genuinely waiting for both v and W: square sums and a one-hole extension

Retain the nine-point true lower ideal \((a,b,u,v,W,R,S,A,B)\) of complete masks \((0,0,1,1,3,7,7,p,63)\) with \(p\in\{39,47,55,63\}\), and all true exterior points waiting for \(a,b,v\). Keep the same fixed four-price \(\mathcal D=2\delta(WR)+2\delta(SW)+\delta(AS)+\delta(BA)\). For every complete real exterior word \(E\), with \(h_X\) its actual last allowable exterior hole, assume \(h_S\le4\). Then either
\[
h_A\ge h_B,\quad h_B\le9,\qquad\text{or}\qquad h_A=h_B-1,\quad h_B\le6
\tag{D.1}
\]
suffices for \(\mathcal D_E>0\). The four-head uniform threshold 9 for the first alternative is sharp; no assertion that each of its four separate thresholds is sharp is needed. There is no width assumption or other absolute degree bound in this mathematical statement, and \(W\) is not assumed exhausted.

### D.1. A true exterior-set test, including the one-step extremizer

Let \(R_0=P\setminus H\), \(M=R_0\setminus U(B)\), and \(J=M\cap U(A)\). This \(M\) is an exterior lower ideal. Define \(d=0\) for empty \(J\), otherwise \(d=|M|-\min_{Y\in J}|D(Y)\cap R_0|\). Then
\[
d=\max_E(h_B(E)-h_A(E))_+ .
\tag{D.2}
\]
Indeed, when \(h_A<h_B\) the first real \(A\)-successor \(Y\) belongs to \(J\); at that occurrence all its exterior predecessors have appeared, and the \(h_B\)-prefix still lies in \(M\). This gives the upper bound. For equality choose \(Y\in J\) with minimum exterior predecessor size \(k\), list this true predecessor ideal, then \(Y\), then complete \(M\), then the rest of the exterior. Every step is possible by ideality and the chosen predecessor set. No exterior predecessor of this \(Y\) can already lie in \(J\): it would have a strictly smaller exterior predecessor ideal. Hence in the same complete word \(h_A=k,\ h_B=|M|\), including the convention of appending a final off-word boundary if \(B\) has no true exterior successor. When \(J\) is empty the inclusion \(U(A)\cap R_0\subseteq U(B)\cap R_0\) instead gives \(h_A\ge h_B\) in every true word. The equality \(d=1\) is equivalently \(J=\{Y\}\) with \(Y\) strictly above every other member of \(M\): equality forces its predecessor ideal to be \(M\setminus\{Y\}\), which precludes any second member of \(J\).

### D.2. Real insertion functions and the late-R exception

Use the exact two-leaf restoration of (C.1). As there, a forced early \(W\) or \(S\) gives wordwise nonnegativity; clipping \(h_W\) to \(h_S\) discards only words with \(SW\) already hit. In the remaining groups \(x\le y\); use the same real prefix moment vectors \((8,18,11,26,14)\), \((3,5,3,5,3)\) for \(v\prec R\) and \(v\) immediately after \(R\) in gap zero. The latter increases \(x,y,c\) together by one. Denote the two aggregate functions from (C.2) by \(P\) for \(A\prec B\) and \(H\) for \(B\prec A\); for this appendix these letters denote scores, not new posets. In particular, no \(B\prec v\) is legal: \(v<B\) is now true.

For a fixed late \(R\) hole and actual \(u\) hole, the moment lower bound in units of four times the same prefix mean is \((4,13,4,13,4)\) as in C.2. Write \(P',H'\) for its two functions under (C.1). Substitution gives
\[
11P'-4P=24(y-1)+39(y-c)_+\ge0,\qquad
11H'-4H=-73+63y-24x+39(y-c)_+ .
\]
The second comparison is positive for \(y\ge2\), since \(x\le y\). **For \(y=1\) it is not a valid transfer bound:** actual \(x=1\), \(P'=0,\ H'=42\) by direct substitution, so these cells are nonnegative separately. The normalization factor \(4/11\) can be applied to a full sum of the other real cells; it is constant for the chosen late-\(R\) prefix fiber. No mixing of different \(R\) holes is needed.

A group removed by clipping \(h_A>h_B\) to \(h_B\) has true \(B\prec A\). Its \(H\) is at least \(87+20y-(11y-17)^2/44>0\) for \(1\le y\le7\) by the two endpoints of the concave polynomial, with the separate late-\(R\), \(y=1\) payment just given. There is no extra late \(v\) after \(B\) in such a group. Both clips merely restrict the completion set of the same exterior word. After shifting the actual \(R\) gap to zero, the two relative cases in (D.1) now reduce to an equal cutoff or a one-hole larger \(B\) cutoff, with the same upper bound on the latter's remaining hole.

Write \(w,s\) for the remaining \(W,S\) caps, and \(i,j\) for real \(A,B\) holes. Before any extra \(v\)-position use
\[
c=i+1+e,\quad c_B=j+2-e,\quad
y=s+1+[i\le s]+[j\le s],\quad
x=\min(w+1+[i\le w]+[j\le w],c_B),\quad e=[B\prec A].
\]
Both orders in a common true hole are retained. If \(A\) also waits for \(W\), clip \(x\) to \(c\); for \(B\prec A\) the earlier true \(B\) already does so more tightly. For \(A\prec B,\ x\ge c\), the identity \(P(x,y,c)-P(c,y,c)=11(x-c)(x-y)\le0\) shows this extra clipping improves the \(P\) lower bound (and if \(x<c\) it changes nothing). This also improves the scaled lower bound in the later branch; at \(y=1\) both versions have the same nonnegative direct values.

Any extra \(v\) order in the first \(R\) gap can only be \(R\prec A\prec v\prec B\), requiring \(i=0,e=0\) and an \(A\) not waiting for \(v\). Substitution into (C.3) gives \(2y+3x^2-3xy\) if \(A\) does not wait for \(W\), and \(2y\) otherwise. For \(j\le s\) the base \(y\le7\); for \(j>s\) it is \(\le6\). The first polynomial's integer vertex gives losses at most 22 and 15 respectively. It is safe to deduct these amounts even when that optional order is absent; in the late-\(R\) estimate this can equally be done before applying the positive scale.

### D.3. The square and the one actual extra column

Set \(g=s+1,\ a=w+1\), \(1\le a\le g\le5\). At layer \(l=\max(i,j)\), the added square boundary includes \(A\prec B,\ j=l,\ 0\le i\le l\) and \(B\prec A,\ i=l,\ 0\le j\le l\). At \(i=j=l\) these are exactly the two disjoint real orders. With a one-hole longer \(B\) cutoff, restore the square to \(l-1\) and only the actual extra column \(A\prec B,\ j=l,\ i<l\); no same-hole order at \(i=j=l\) is then legal.

For \(l\le s\), put \(d_0=l+1,\ y=g+2,\ a_0=\min(a,d_0)\). Let
\[
M(d_0,a_0,y)=\sum_{k=1}^{d_0}P(a_0+[k\le a_0],y,k),\qquad
C(d_0,a_0,y)=M(d_0,a_0,y)+\sum_{k=1}^{d_0}H(\min(k,a_0),y,d_0+1).
\]
The square increment is at least \(C-22\); the extra column at least \(M-P(a_0+[d_0\le a_0],y,d_0)-22\). These formulas use one common real \(a_0\), not a worst cutoff chosen separately for each cell. They follow from the actual \(B\) clipping \(x\le c_B\) in the two orientations. Write \(T_d=d(d+1)/2\). For fixed \(d=d_0,y\),
\[
\begin{aligned}
\Delta_a M&=11\{2(d+2)a-(d+1)y-T_d+2\},\\
\Delta_a C&=\Delta_a M+(d-a)(22a+17-11d).
\end{aligned}
\]
Both are discrete convex, with \(\Delta_a^2 C=55d-44a+5>0\). The extra column is convex as well: away from the last step the subtracted \(P\) term has second difference 22, whereas \(M\)'s is \(22(d+2)\); at the last step the subtracted second difference is \(11(d+3-y)\le11\). Use the nearest integer crossing of the first differences. The scores are affine in actual \(y\) for \(d+2\le y\le7\), so it suffices to take the two endpoints. Arithmetic, already allowing the loss 22:

| \(d_0\) | square at \(y=d_0+2\) | square at \(y=7\) | extra column left | extra column right |
| ---: | ---: | ---: | ---: | ---: |
|1|164|340|—|—|
|2|311|509|−17|−56|
|3|375|507|−108|−193|
|4|295|356|−328|−400|
|5|17|17|−710|−710|

If \(l>s\), write \(l=g+k,\ k\ge0\). In the boundary's first \(g\) cross-hole positions the other label still has \(y=g+1\), giving the same \(C(g,a,g+1)\) or \(M(g,a,g+1)\). At the remaining positions both terminals are after the \(S\) cutoff, and \(y=g,x=a\); neither terminal creates an extra legal \(S\) slot. Put
\[
P_0=P(a,g,g)=28-6g+11a(a-1-2g),\qquad
D_0=P(a,g,g)+H(a,g,g)=115+14g+22a^2+(6-33g)a .
\]
The two lower bounds are
\[
\Delta_l\ge C(g,a,g+1)+D_0-15+kD_0,\qquad
X_l\ge M(g,a,g+1)-15+kP_0 .
\tag{D.3}
\]
The square has \(k+1\) such two-order repetitions, while the extra column has only \(k\) additional \(A\prec B\) groups. For \(C,M\), apply the same discrete convex difference at \(y=g+1\); adding \(D_0\) keeps convexity. For the independent slope bounds minimize the displayed quadratic \(D_0\) at the nearest integer vertex and use that \(P_0\) decreases up to \(a=g\). This yields:

| \(g\) | first square tail increment | square slope | first extra column | extra slope |
| ---: | ---: | ---: | ---: | ---: |
|1|251|124|−6|0|
|2|362|105|−49|−50|
|3|347|59|−177|−122|
|4|194|−9|−456|−216|
|5|−141|−99|−897|−332|

The exceptional **late** \(R,\ g=1\) case is not treated by multiplying the \(y=1\) parts of this table. Instead all its \(y=1\) repeats are the actual \(P'=0,H'=42\) cells, and are put aside as nonnegative. The \(y=2\) portion has square bound \(C(1,1,2)-15=127>0\) and column bound \(M(1,1,2)-15=-6\) before the common scale. The first square has \(y=3\) and supplies at least 164 before that same scale. Thus this case is positive for an equal cutoff, and also for a single extra column (at least \(164-6\) before scaling), without an invalid ratio at \(y=1\).

### D.4. Finishing the two absolute ranges without assuming layerwise positivity

For an equal cutoff at most 9 and \(g\le4\), every square increment is positive; even the weakest possible \(g=4\) tail layer is \(194-5\cdot9=149>0\). For \(g=5\) the true \(y\) is 7 in the early square, which supplies
\[
340+509+507+356+17=1729 .
\]
The negative lower bounds of the five possible \(l=5,\ldots,9\) tail layers cost at most \(5\cdot141+99(0+1+2+3+4)=1695\). Thus each real initial segment is positive, with \(1729-1695=34\) retained if the entire tail is present. Earlier prefixes need not pay any missing tail. At the first \(R\) hole some actual group always exists (the true ideal can be listed first); other \(R\) holes use the fixed prefix-mean bound, with the \(y=1\) exception treated above.

For exactly one extra column with \(l\le6\), use the square through \(l-1\) and then \(X_l\). In the early-part case \(l\le s\), the first donation alone minus the first possible extra-column debt is at least \(164-56=108\); the other early columns are paid by the additional square increments using the first table. For a tail column in the two worst \(g=5\) rows, the bounds are \(1729-897=832\) at \(l=5\) and \(1729-141-897-332=359\) at \(l=6\). More explicitly, for \(g=1,\ldots,5\) the lower minima over \(1\le l\le6\) using the two displayed tables are \(158,108,108,108,284\), respectively (the special scaled late \(g=1\) argument preserves \(158\) before scaling). Hence the one-column extension is also strictly positive on the real complete word. This is the sum of disjoint true position sets with the original fixed score.

Under D9, the mask-63 label \(B\) has the two head incomparables \(S,A\), so \(h_B\le7\); \(h_S\le4\) also follows from its five head incomparables. By (D.2), \(d=0\) fits the first alternative for all actual words. If \(d\le1,\ |M|\le6\), each actual word fits one of the two alternatives. The complete original total is positive by adding real word counts. Without a degree bound on the terminals, equal exterior successor sets give equal cutoffs; more generally the inclusion \(U(A)\cap R_0\subseteq U(B)\cap R_0\) suffices with \(|M|\le9\).

### D.5. Complete sharp controls and source boundary

The following models all use the true nine masks stated above and the listed complete exterior masks. In each, the exterior is a genuine chain so the full original count is for one real exterior word. The hits are ordered \(WR,SW,AS,BA\).

| \(p\) and complete exterior masks | \((h_A,h_B)\) | \(Z\) | \(N(ba)\) | four hits | \(\mathcal D\) |
| --- | ---: | ---: | ---: | --- | ---: |
|39: 47,559,1583,3647,7935,16127|4,6|25552|7797|8536,8056,10712,7185|−69|
|47: 47,559,1583,3647,7807,15999,32511|6,7|36463|11038|12350,11849,10984,13530|−42|
|47: 47,559,1583,3647,7807,15999|6,6|32090|9730|11080,10154,9670,13530|4464|
|39: 47,559,1583,3647,7807,16127|5,6|29506|9002|9971,9342,10712,10097|1269|
|39: 47,559,1583,3647,7807,15999,32383,65151,130687|9,9|63745|19372|21135,21632,15113,26955|336|
|39: preceding row plus 261759|10,10|75924|23055|25038,26104,16580,32472|−1536|

All have true width four and strict \(b\) minority; the initial four meet D9. In particular \(-42\) already occurs with \(d=1\) and \(h_B=7\) in D9, so the extra-hole cap six cannot be raised uniformly. In the last two models the terminals have the same exterior successor sets (both empty), and \(h_S=4\) still. At ten holes the full incomparable degrees are \((1,3,3,6,8,3,9,14,12,4,4,4,3,2,2,2,2,2,2)\); only the terminals exceed nine. Thus nine is the best **uniform** integer cutoff over the four-head family, not necessarily the best for each head separately, and \(-1536\) is an expanded-domain counterexample, not a D9 counterexample.

The source family check is separate from these true models. In the original same-mechanism \(\texttt{v\_first}\) phase entrance, a newly marked unfixed terminal must be incomparable with the pivot (frozen source PROOF, lines 11–17). At the \(W\) pivot the mask 63 already waits for \(W\), and at the applicable \(v,b\) pivots it waits for them too; this tail is not one of the fixed start roles. Thus this mathematical expansion is not a new native \(\texttt{v\_first}\) case of that family. No statement is made about other catalogue families. This appendix neither alters the four original admissions of Appendix C nor adds source keys, aliases, catalogue grades, or replacement claims for their unrelated kernels.

## Appendix E. The remaining phase-6 cid4/r4 unit score is paper

This is the exact native phase-6 mode-0 cid4/r4, literal \(\texttt{012358467}\), physical complete masks \((0,0,1,1,3,7,7,55,47)\), colex \([[13,1]]\), with the original single \(\delta(Wz)\). Its normalized key is \([6,[0,1,2,3,6,4,7,8],[0,0,1,1,7,31,3,7,87],0]\). Both widths have the same singleton alias. The tagged / complete alias SHA-256 pair is `b585bc841f1721fd99eee598733dcd56d499c9f9b14971b390485ea2e9bc941f` / `ff4340dd216aec054533e9e58b9f2a46606fc4bf25cc0d723871e35a094bfdfb`. This is not phase-4 cid4/r4, nor the phase-6 cid3/r4 with final physical mask 15.

Fix any complete real exterior word \(E\); all its points truly wait for \(a,b,v\) by the exact original entrance, without assuming \(W\) is exhausted. The head satisfies \(W<T\), \(v<z\), and \(v\parallel T\); \(z\) waits for \(R,v\) but not for \(T\). On \(T\prec v\), every true extension has \(W<T\prec v<z\), so contributes \(+2\) to the unchanged signed unit score. On \(v\prec T\), add the true edge \(v<T\) for that part of the count and take its closure. This cannot increase the degree of incomparability. The eight labels other than \(T\) in the old head form a true lower ideal and have the same full masks \((0,0,1,1,3,7,7,47)\): \(T\) is not a predecessor of any remaining head label. The new exterior \(T\) and all original exterior labels genuinely wait for \(a,b,v\).

Split this second group by the **actual** position of \(T\) in \(E\). Each resulting augmented exterior word is legal for the new partial order; all of its restorations are precisely the original words in its group, with the same unit score. The [existing eight-point 47 result, §§1–3](https://github.com/YinzhuCheng/one-third-two-thirds/blob/f5e3469877634d020bbe78dfbc59fe92e833dfe0/research/d9/D9_WZ_FIRST_TRUE_SUCCESSOR_FOUR_NATIVE_PAPER_2026-12-16.md#L1-L51) gives a strictly positive sum on each such nonempty group. This uses its mathematical true-head/true-exterior scope, **not** a new canonical-source identity or conditional strict minority. The groups are disjoint and counted with their full recovery multiplicities, not equal weight. Combining both \(T,v\) directions proves \(\delta_E(Wz)>0\) on each original true exterior word.

Hence the old 5,605-profile final sign step (original minimum 823) no longer carries this one original score. This receipt does not re-retire any of the six earlier scores or modify unrelated uses of their verification domains.
