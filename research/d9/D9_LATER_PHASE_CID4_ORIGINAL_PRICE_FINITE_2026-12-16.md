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
