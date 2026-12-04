#!/usr/bin/env python3
"""Exact shared marked-prefix moments for a fixed literal exterior order.

A poset is specified by transitive strict predecessor bitmasks on the real
marked labels. A bank is a constant plus weighted indicators x<y. An exterior
gate is its exact marked predecessor ideal. No data source or parent scan.
"""
from functools import lru_cache


class PrefixMoments:
    def __init__(self, pred, comparisons, constant):
        self.pred = tuple(pred)
        self.nmarks = len(self.pred)
        self.full = (1 << self.nmarks) - 1
        self.comparisons = tuple(comparisons)
        self.constant = constant
        assert all(isinstance(w, int) and 0 <= x < self.nmarks
                   and 0 <= y < self.nmarks and x != y
                   for x, y, w in self.comparisons)
        assert isinstance(constant, int)
        for i, mask in enumerate(self.pred):
            assert 0 <= mask <= self.full and not (mask >> i & 1)
            assert all(not (mask >> j & 1) or (mask & p) == p
                       for j, p in enumerate(self.pred))
        self.ideals = [s for s in range(self.full + 1)
                       if all(not(s >> i & 1) or (s & p) == p
                              for i, p in enumerate(self.pred))]
        self.index = {s: i for i, s in enumerate(self.ideals)}
        self.maximals = sum(1 << i for i in range(self.nmarks)
                            if all(not(p >> i & 1) for p in self.pred))
        increments = [[] for _ in self.pred]
        for x, y, w in self.comparisons:
            increments[y].append((x, w))
        self.adj = [
            [(self.index[s | 1 << i], sum(w for x, w in increments[i] if s >> x & 1))
             for i, p in enumerate(self.pred)
             if not(s >> i & 1) and (s & p) == p]
            for s in self.ideals
        ]
        self.ZERO = (0,) * len(self.ideals)
        prefix = list(self.ZERO)
        prefix[0] = 1
        self.initial = self.forward(tuple(prefix), self.ZERO)
        b, u = list(self.ZERO), list(self.ZERO)
        b[-1] = 1
        for i in range(len(self.ideals) - 1, -1, -1):
            for j, w in self.adj[i]:
                b[i] += b[j]
                u[i] += u[j] + w * b[j]
        self.b, self.u = tuple(b), tuple(u)

    def forward(self, counts, moments):
        n, v = list(counts), list(moments)
        for i, edges in enumerate(self.adj):
            for j, weight in edges:
                n[j] += n[i]
                v[j] += v[i] + weight * n[i]
        return tuple(n), tuple(v)

    @lru_cache(maxsize=None)
    def allowed(self, gate):
        if gate not in self.index:
            raise ValueError("not an exact marked predecessor ideal")
        return tuple((s & gate) == gate for s in self.ideals)

    def insert(self, data, gate):
        """Insert one typed exterior at any valid marked cut, then continue.

        The continuation includes zero marked steps, so distinct true outside
        labels with the same cut stay in their fixed literal order.
        """
        yes = self.allowed(gate)
        return self.forward(*(tuple(z if y else 0 for z, y in zip(a, yes)) for a in data))

    def columns(self, data):
        """Count and original score at each marked cut before next exterior."""
        n, v = data
        return tuple((n[i] * b, v[i] * b + n[i] * self.u[i]
                      + self.constant * n[i] * b)
                     for i, b in enumerate(self.b))

    def collapse_forced_suffix(self, tape):
        """Cut at the first actual exterior forced after ALL marks.

        If the cumulative union first reaches Q at exterior e_i, all marks
        occur before e_i in that true E. Drop e_i and all its true followers.
        A marked word with the retained exterior prefix extends uniquely by
        appending the dropped labeled suffix, with the original score.
        """
        union = 0
        for i, gate in enumerate(tape):
            self.allowed(gate)   # validate the actual gate, not just its union
            union |= gate
            if union == self.full:
                return tuple(tape[:i])
        return tuple(tape)

    def evaluate(self, tape, collapse=True):
        """Exact count and score of one genuine fixed exterior order."""
        tape = tuple(tape)
        for gate in tape:
            self.allowed(gate)
        if collapse:
            tape = self.collapse_forced_suffix(tape)
        if not tape:
            n, v = self.initial
            return n[-1], v[-1] + self.constant * n[-1]
        data, union = self.initial, 0
        for gate in tape[:-1]:
            union |= gate
            data = self.insert(data, union)
        last = union | tape[-1]
        count = raw = 0
        for yes, (c, r) in zip(self.allowed(last), self.columns(data)):
            if yes:
                count += c
                raw += r
        return count, raw

    def maximal_compatible_parent(self, tape):
        """Same literal supports, maximal exterior order compatible with E.

        Each earlier label may be below a later one only if its actual
        marked gate is a subset. Add every such edge. The resulting order is
        transitive, preserves the exact gates, and minimizes incomparability
        degrees/width among parents compatible with this tape.
        """
        tape = tuple(tape)
        for gate in tape:
            self.allowed(gate)
        return self.pred + tuple(gate | sum(1 << (self.nmarks + j)
                                             for j, old in enumerate(tape[:i])
                                             if old & gate == old)
                                 for i, gate in enumerate(tape))

    @staticmethod
    def incomparability_degrees(pred):
        return tuple(sum(i != j and not (s >> j & 1) and not (t >> i & 1)
                         for j, t in enumerate(pred))
                     for i, s in enumerate(pred))

    def maximal_support_reserve(self, data, required_maximals):
        """Uniform lower bound for the final support's maximal membership.

        All final masks with that membership lie in Q minus excluded maxima.
        Charge negatives only at columns containing the required maxima.
        """
        if required_maximals & ~self.maximals:
            raise ValueError("membership must be a subset of genuine maxima")
        cap = self.full ^ (self.maximals ^ required_maximals)
        stock = debt = 0
        for j, (_, r) in zip(self.ideals, self.columns(data)):
            if j & cap == cap and r > 0:
                stock += r
            if j & required_maximals == required_maximals and r < 0:
                debt -= r
        return stock, debt, stock - debt



def verify_author559():
    q = (0,0,1,1,7,7,23,39,119,503,503)
    engine = PrefixMoments(q, ((2,1,12),(5,4,6),(8,7,3)), -7)
    assert engine.evaluate(()) == (522,420)
    assert engine.maximals == 8+512+1024
    B = [9-d for d in engine.incomparability_degrees(q)]
    assert [B[i] for i in (3,9,10)] == [0,7,7]
    gates = [g for g in engine.ideals if g & 11 == 11]
    assert gates == [11,15,31,47,63,95,127,175,191,255,383,511,1023,1535,2047]
    assert len(engine.ideals) == 36
    C = engine.columns(engine.initial)
    negative = [(j,r) for j,(_,r) in zip(engine.ideals,C)
                if j & 11 == 11 and r < 0]
    assert negative == [(11,-180),(31,-158),(95,-68)]
    assert all(j & 95 == j for j,r in negative)
    assert C[engine.index[511]][1]==348
    assert C[-1][1]+C[engine.index[511]][1]+sum(r for _,r in negative)==362

    from collections import Counter
    count, indebted = Counter(), Counter()
    minimum=[None]*8
    def walk(chain,data):
        if chain:
            k=len(chain)+1
            count[k]+=1
            col=engine.columns(data)
            debt=sum(max(0,-r) for _,r in col[:-1])
            indebted[k]+=bool(debt)
            bound=col[-1][1]-debt
            assert bound>0,(chain,bound)
            minimum[k]=bound if minimum[k] is None else min(minimum[k],bound)
        if len(chain)==6:
            return
        prev=chain[-1] if chain else 0;i=len(chain)+1
        for g in gates:
            if g & prev == prev and all(i<=b or g>>a&1 for a,b in enumerate(B)):
                walk(chain+(g,),engine.insert(data,g))

    walk((),engine.initial)
    assert [count[k] for k in range(2,8)]==[15,107,510,1872,5712,14214]
    assert [indebted[k] for k in range(2,8)]==[5,19,61,169,393,506]
    assert minimum[2:]==[420]*6
    tape=(11,31,47)
    actual=engine.maximal_compatible_parent(tape)
    assert actual[11:]==(11,2079,2095)
    assert max(engine.incomparability_degrees(actual))==9
    assert engine.evaluate(tape)==(26864,16444)
    C=engine.columns(engine.insert(engine.insert(engine.initial,11),31))
    assert (C[engine.index[255]],C[engine.index[511]])==((2004,-492),(4792,2876))
    print("author exhausted-b bank: -7+12[2<1]+6[5<4]+3[8<7]")
    print("marked ideals / allowed exact supports:",len(engine.ideals),len(gates))
    print("uniform fixed-order lower bounds 0..7:", [420,362]+minimum[2:])
    print("guarded cumulative chains for lengths 2..7:", [count[k] for k in range(2,8)])
    print("actual intermediate short debt / disjoint stock:",C[engine.index[255]],C[engine.index[511]])

if __name__ == "__main__":
    verify_author559()
