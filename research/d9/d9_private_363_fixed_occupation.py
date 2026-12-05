"""Fixed occupied-slot coefficients for the native D9 #363 bank.
No external input, dependencies, or varying cutoff-profile sign checks.
"""
from functools import lru_cache
from itertools import combinations_with_replacement, product

Q = (0, 0, 1, 1, 2, 5, 13, 77)
ALL = (1 << len(Q)) - 1
IDEALS = tuple(I for I in range(ALL + 1)
               if all(not (I >> j & 1) or not (need & ~I)
                      for j, need in enumerate(Q)))


@lru_cache(None)
def slot(allow, required):
    """Transfer (count, additive score moment) for each old ideal."""
    ans = {}
    for start in IDEALS:
        counts, sums = {start: 1}, {start: 0}
        for I in IDEALS:
            if I not in counts:
                continue
            for j, need in enumerate(Q):
                bit = 1 << j
                if not allow & bit or I & bit or need & ~I:
                    continue
                T = I | bit
                hit = 3 * ((j == 1 and bool(I & 4)) or
                           (j == 5 and bool(I & 16)))
                counts[T] = counts.get(T, 0) + counts[I]
                sums[T] = sums.get(T, 0) + sums[I] + hit * counts[I]
        ans[start] = [(I, n, sums[I]) for I, n in counts.items()
                      if not required or I != start]
    return ans


def count(slots, nbase):
    d = {0: (1, -2)}
    for i, mask in enumerate(slots):
        new = {}
        moves = slot(mask, i >= nbase)
        for I, (n, s) in d.items():
            for J, u, v in moves[I]:
                a, b = new.get(J, (0, 0))
                new[J] = (a + n*u, b + s*u + n*v)
        d = new
    return d.get(ALL, (0, 0))


def extensions(B, started=0):
    if started == B:
        yield ()
    for i, need in enumerate(Q):
        bit = 1 << i
        if B & bit and not started & bit and not (need & B & ~started):
            for tail in extensions(B, started | bit):
                yield (i,) + tail


def occupations(length, limit):
    if length == 0:
        yield ()
    else:
        for k in range(limit + 1):
            for tail in occupations(length - 1, limit - k):
                yield (k,) + tail


def layer(h):
    all_count, nonzero_count, floors = 0, 0, {}
    for F in IDEALS:
        if not F & 1 or not F & 14 or bool(F & 16) != (h == 0):
            continue
        B = (4 + 8 + 32 + 64 + 128) & ~F
        d = B.bit_count()
        bands = [(0,) + p for p in combinations_with_replacement(range(d+1), h-1)] if h else [()]
        bs = (0,) if F & 2 else range(1, h+1)
        floor = None
        for beta, ps, order in product(bs, bands, tuple(extensions(B))):
            suffix = [B]
            for j in order:
                suffix.append(suffix[-1] ^ (1 << j))
            base = [ALL] + [suffix[p] | 16 | (2 if g <= beta else 0)
                            for g, p in enumerate(ps, 1)]
            dead = ps[-1] if ps else 0
            for k in occupations(d-dead, 6-h):
                late = [mask for mask, n in zip(suffix[dead:], k) for _ in range(n)]
                N, S = count(base+late, h+1)
                assert S >= 0, (h, F, beta, ps, order, k, N, S)
                all_count += 1
                nonzero_count += bool(N)
                if not any(k):
                    floor = S if floor is None else min(floor, S)
        assert floor is not None and floor > 0
        floors[F] = floor
    return all_count, nonzero_count, floors


if __name__ == "__main__":
    assert count([ALL], 1) == (196, 172)
    expected = [(5139,1294), (4128,1664), (5310,2779), (6492,4350)]
    for h, totals in enumerate(expected):
        n, nonempty, floors = layer(h)
        assert (n, nonempty) == totals
        print(h, n, nonempty, floors)
