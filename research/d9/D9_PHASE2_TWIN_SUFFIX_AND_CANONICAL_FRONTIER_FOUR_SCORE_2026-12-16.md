# Phase 2: same-release four-score proof and three canonical-frontier transfers

This document separates two proof grades on the complete **original** mode-0 continuations. For cid7 and cid12 r1+r2 the original four-score is certified by a shared 582-value structured finite proof. For cid8, cid9 and cid13 r1 the four-score is a fixed replacement by true reverse comparisons, certified on the actual canonical entrance by a paper proof. No catalogue status follows merely from this mathematical note.

## 1. Frozen rows, true roles and the counting law

The source is the frozen 085 `singleton_two_leaf/independent/packet.json` (SHA-256 `31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1`) and its adjacent `PROOF.md` (SHA-256 `6562a0340e9cbaaa4e423b3f35d5acf37f2adc339b2252df5afd4b6d7e2e3bc9`, lines 5, 7, 11–17). Phase 2 has seven fixed physical labels, starting masks \((0,0,1,1,3,7,7)\), exhausted pivots \(v,b\) and current pivot \(W\). The marked full head is a true lower ideal. All true exterior points lie above \(a,b,v\); **do not assume** they lie above \(W\).

In the physical source, roles \(R,S\) are raw \(5,6\) for cid7,8,9 and raw \(6,5\) for cid12,13. Roles \(T,z\) are the two final letters in the **fixed** reference order, not reselected inside a fiber. In the resulting role order \((a,b,u,v,W,R,S,T,z)\), the same-release head is \((0,0,1,1,3,7,7,47,47)\); the cross heads are \(47/79\) and \(47/111\) at the final two slots.

| Source | Original reference(s) | True physical tail masks | Original oriented price (physical indices, \(\delta\) implicit) |
| --- | --- | --- | --- |
| cid7 r1,r2 | 012354678, 012354687 | 47,47 | \(2(45)+2(64)+76+87\), \(2(45)+2(64)+86+78\) |
| cid12 r1,r2 | 012364578, 012364587 | 79,79 | \(2(54)+2(46)+75+87\), \(2(54)+2(46)+85+78\) |
| cid8 r1 | 012354678 | 47,79 | \(45+64\) |
| cid9 r1 | 012354678 | 47,111 | \(45+64\) |
| cid13 r1 | 012364578 | 79,111 | \(54+46\) |

The normalized phase is 2 and the mode is 0 throughout. The masks in reference order have prefix \((0,0,1,1,7,3,7)\); the tail is \((31,31)\) for cid7/12, \((31,79)\) for cid8 and \((31,95)\) for cid9/13. The positions of fixed raw labels are \((0,1,2,3,5,4,6)\) for cid7/8/9 and \((0,1,2,3,5,6,4)\) for cid12/13. Exact compact JSONL in numeric key order with final LF:

| Scope | Normalized keys / original aliases | SHA-256 (tagged key) | SHA-256 (full source) |
| --- | --- | --- | --- |
| cid7,12 r1+r2 | 2 / 4 | `f4f1da3c70cbf728e1f298b9096f1dfd2a6b7706b06eddf24a5429f503818b79` | `6155a22ac22c92ee7a1886be59885b9b7f179eb80b5db66d0010116351ee3d7b` |
| cid8,9,13 r1 | 3 / 3 | `3d3d1c3487e5bc6553f4ab00204db0ac4c61039632f4fda133e10a5f9053b45a` | `f4e15e696b0346bf40e5f48ed65e656641a44a3c28648a756c5ed548b0fe399a` |

Let \(\delta(XY)=3N(X\prec Y)-Z\) for the actual original count. The common score in these fixed roles is \(Q=2\delta(WR)+2\delta(SW)+\delta(TS)+\delta(zT)\); its per-word value divided by three is
\[
q=2([WR]+[SW]-1)+[TS]+[zT].
\]
A negative word must have \(R\prec W\prec S\). Every comparison used is a true reverse of that original reference (same-price in the first group, replacement in the second). No conditioning is claimed to preserve a majority inequality. If the assumed strict-majority reference held without a balanced pair, all its true reverse probabilities would be less than \(1/3\), contradicting a positive sum after genuine full-law averaging.

## 2. Counting true fibers, not imposing a new uniform law

Fix a complete actual exterior word and then a genuine restoration of the seven other head labels. For each of \(T,z\), the true available slots form an integer interval \(I_T,I_z\) cut out by its complete predecessors and successors. Put \(P_T\subseteq I_T\) for slots before \(S\). Then the joint count is \(J=|I_T||I_z|+|I_T\cap I_z|\) and the two hits are
\[
 N(TS)=|P_T||I_z|+|P_T\cap I_z|,\qquad
 N(zT)=\sum_{i\in I_T}|I_z\cap(-\infty,i]|.
\]
A common slot has two real orders, of which one hits \(z\prec T\); this gives both the intersection correction and the inclusive endpoint in the last sum. If the release positions agree, with lengths \(A,B\) and \(p=|P_T|\), these read \(AB+\min(A,B)\), \(pB+\min(p,B)\), and \(\sum_{i=1}^A\min(i,B)\). The seven-label score before recovering \(T,z\) is \((6[WR]+6[SW]-6)J+3N(TS)+3N(zT)\). Every result below sums over actual exterior words with their real counts.

## 3. Same-release heads: 582 remaining positive-cutoff values

Write \(h_X\) for the number of letters before the first exterior successor of \(X\), or the exterior length. For a true head, \(h_X\) is at most nine minus its head incomparability degree, and true relations give monotone deadlines. The first-gap part \(R\) forces \(u\) to that gap as well. Its nine-label head uses \(h=(0,0,0,0,w,0,s,t,l)\) with \(w\le3,\ s\le4,\ t,l\le6\).

In a later gap \(r\ge1\) of \(R\), if \(h_W<r\) or \(h_S<r\), the \(R\prec W\prec S\) negative type is impossible. Otherwise keep the base \(a,b,u,v,R\) and exterior order fixed. Keep \(W,S\) in gap \(r\) or later; the omitted words placing either before gap \(r\) cannot be negative. **When \(u,R\) share gap \(r\), also retain only \(u\prec W\) in this step.** The extra words \(W\prec u\prec R\) are nonnegative, since \(S\) truly waits for \(u\). All of \(R,S,T,z\) require \(u\). Thus after this restriction the five genuine restored head letters \(W,R,S,T,z\), with gap \(r\) relabelled zero, correspond bijectively to the five-head words of masks \((0,0,0,2,2)\), cutoffs \((w,0,s,t,l)\), with \(w\le2,s\le3,t,l\le5\). If \(u\) was in gap \(r\), the entire five-head part in that gap is now after \(u\), preserving the actual same-gap order.

For each of these five-head words in which \(W\) is the first of the five, add the distinct original word obtained by moving \(W\) in gap 0 immediately after the **last of \(a,b\)**, with every other named position, including \(v\), fixed. This is legal since \(D(W)=\{a,b\}\), not \(u\) or \(v\), and it is earlier than gap \(r\). It was not in the retained late block. The reverse removes \(W\) and returns it to gap \(r\) before the other five-head letters there, and **after \(u\)** when \(u\) also lies there, so there is one inverse and the supply is not reused. On both words \(WR=1,SW=0\), so the moved word has precisely \(q=[TS]+[zT]\ge0\), identical to the matched word. Thus weighting each five-head word by \(1+[W\text{ first of the five}]\) is valid. E.g. late cutoffs \((1,3,3,5)\) have bare sum \(-30\) but the extra true supply is \(+150\).

### Zero-cutoff cases

For either head the score of a fixed remaining positive-gap suffix is the sum over its true gap-zero prefixes. Such **fixed naked-head** coefficients follow by the displayed masks (and by the \(W\)-first weight in the late version); the small recurrence in the replay reproduces them. Let \(B,c,b,e,\gamma,\tau,\alpha,\beta\) denote the following coefficient combinations:

| Coefficients | First gap | Later gap |
| --- | ---: | ---: |
| \(B,c,b,e,\gamma,\tau,\alpha,\beta\) | \(286,11,9,2,83,161,124,28\) | \(22,1,1,0,7,11,8,2\) |

For example the empty positive-gap suffix has score \(B\); suffix \(S\) has \(3c\), \(W\) has \(\gamma\), \(T\) has \(\tau\), \(z\) has \(b\), \(ST,Sz,zS\) have \(-e\), \(zT\) has \(\alpha\) and \(STz\) has \(-\beta\). In the finite replay the weighted score of each full bare order contributes to each legal suffix of it consisting of \(W,S,T,z\); all earlier labels then lie in gap zero. This is just a fixed head calculation, not testing any exterior parameters.

- \(s=0\): all available suffix coefficients are nonnegative, with empty coefficient \(B>0\).
- \(w=0\): start with \(B_0=B+3cs+bl-e(sl+\min(s,l))\ge B\), the portion with no late \(T\). Given a late \(T\) in gap \(i\), drop additional positive terms to get a lower bound \(\tau-es+\alpha\min(i,l)-\beta\min(i,s)(l-i+1)_+\). In detail, \(zT\) contributes at least its \(\min(i,l)\) real \(z\)-positions, \(ST\) costs at most \(es\), and \(STz\) costs at most \(\beta\min(i,s)(l-i+1)_+\). For \(i\le l\) the first-gap and later-gap strata give the quadratics \(153-72i+28i^2>0\) and \(11-4i+2i^2>0\) respectively; \(i>l\) makes the last cost zero.
- \(t=0\): start with \(B_0\) and fix the gap \(i\) of late \(W\). There are \(L=l+[i\le l]\) real \(z\)-positions after accounting for \(W\); a late \(S\) in gap \(k\) adds its own same-gap position when \(k\le l\). The coefficients of \(SW,WS\) are \(3c,-c\); with the extra \(z\) they become \(c,-c\), independent of where that extra letter lies. Hence the additional sum is
  \[
  G_i=\gamma+cL+3c\min(i,s)-c(s-i+1)_+
  +c\sum_{k=1}^s([k\le i]-[k\ge i])(L+[k\le l]).
  \]
  The two actual orders at \(k=i\) are present, yielding the zero bracket. For \(i\ge2\), weights are nonincreasing in \(k\); pair the negative terms \(k>i\) against the positive terms \(k<i\). Since \(s\le4/3\) there is at most one remaining negative in the first-gap case and none in the later-gap case, and \(\gamma+cL\) absorbs it. For \(i=1\), \(s\le4,L\le7\) or \(s\le3,L\le6\) yields \(G_1\ge-115\) or \(G_1\ge-9\), respectively, safely paid by \(B_0\).
- \(l=0\): exchange the **entire positions** of \(T,z\) to the case \(t=0\) with the deadlines exchanged. They have identical complete predecessors. On the subset where both lie in gap zero this exchange is a bijection within that subset and the total sum is unchanged, not a word-by-word claim. When exactly one lies in gap zero, the \(z\)-early arrangement has \(z\prec T\), hence terminal sum at least one, while \(T\)-early has terminal sum at most one. The \(W\)-first weight remains unchanged under the exchange. This proves the lower bound on \(l=0\) without imposing identical actual exterior successor sets.

### Strictly positive parameters

The residual rectangular domains are \(1\le w,s,t,l\le(3,4,6,6)\) and \(1\le w,s,t,l\le(2,3,5,5)\) (coordinatewise). A fixed head word is counted by weakly increasing legal gaps using the replay below. In \(Q/3\) units the results are:

| Scope | Integer tests | Min | Sum |
| --- | ---: | ---: | ---: |
| First gap | 432 | 589 | 1414479 |
| Later gap | 150 | 65 | 27879 |

Hence one **shared** 582-entry structured finite proof applies for the four reference aliases, not four separate scans. The 5,212 complete head cutoff vectors are independent arithmetic diagnostics only. They are not a previously active source kernel being retired.

## 4. Nonmatching release: retain the physical canonical gate

For cid8/9/13 r1 fix an actual complete exterior word. Let \(F\) be its first letter, if any. Suppose \(F\) waits for none of \(W,S,T\) in the **reference role naming**. Then \(F\) cannot wait for \(z\) either, since \(z\) truly waits for \(S\) in these three entries. Also no previous exterior point is needed because \(F\) is first. Thus the complete head predecessor mask of \(F\) is supported on \(a,b,u,v,R\), and \(F\parallel W\) by true ideality. It belongs to the entire actual current pivot-incomparable neighborhood on which physical topological numbering is canonical.

Keep the seven phase-fixed labels **and the actual raw label 7** in the original order. Now \(F\) is available at raw position 8 (one-based ninth): all its actual predecessors are already fixed, and \(F\) has no required upper constraint involving the already fixed labels because the marked head is an ideal. In the original physical numbering its eligible mask is at most 47 for cid8/9, at most 79 for cid13; these are strictly below the original raw-8 masks 79/111. Choosing \(F\) there and extending the entire remaining actual pivot neighborhood gives a strictly smaller valid topological mask sequence, contradicting the real canonical rule. No reordering of the fixed seven or of raw label 7 is used, and the calculation is in physical masks, not in the normalized reference words. Consequently, for every actual exterior word (including the empty word by convention),
\[
 \min(h_W,h_S,h_T)=0.
\]

### Paper positivity at the canonical four-score entrance

First consider the head normalized in comparison roles to \(47/111\), so \(R<T,z\) and \(S<z\). For late \(R\), \(h_T\ge h_R\ge1\), hence the gate puts \(W\) or \(S\) in gap zero and no late word can be negative. For first-gap \(R\) the four cutoffs satisfy \(w\le3,\ s\le5,\ t\le6,\ s\le l\le7\). Thus just the \(s,w,t\) zero faces matter.

- \(s=0\): legal suffix coefficients are nonnegative; the empty suffix gives 200.
- \(w=0\): the no-late-\(T\) score is \(B_1=200+9l-2\sum_{k=1}^{s}(l-k+1)\ge200\) (the \(S\) slot forces \(z\) no earlier than that slot). A late \(T\) in gap \(i\) gives at least \(152+124\min(i,l)-28\min(i,s)(l-i+1)_+\). For \(i\le l\) this is at least \(152-100i+28i^2>0\); otherwise it is positive directly.
- \(t=0\): start from the same \(B_1\). A late \(W\) in gap \(i\) contributes
  \[
  G_i=39+11(l+[i\le l])+11\sum_{k=1}^{s}
      \left\{([k\le i]-[k\ge i])(l-k+1)+[k\le i\le l]\right\}.
  \]
  This time a positive-gap \(S\) always requires a following \(z\), so its base placements number \(l-k+1\); a common \(W,z\) slot contributes the bracket's extra order when \(S\) precedes \(W\). The fixed coefficients are \(39\) for late \(W\), \(11\) for \(Wz,zW\), \(-11\) for \(WSz\), \(11\) for \(SWz,SzW\), and the terms of \(B_1\) above. For \(i\ge2,s\ge i\), keep the positive \(k=1\) term of weight \(l\) and use that there are at most three negative \(k>i\) terms, each of weight at most \(l-i\). Together with \(l+1\) and the \(i\) positive indicator terms this is at least \(1+4i-l>0\); if \(s<i\) there are no negative terms. When \(i=1,l<5\) the sum is positive directly; for \(l\ge5\) its only possible negative contribution is bounded by \(G_1\ge171-33l\ge-60\), paid by \(B_1\ge213\). Thus first-gap \(Q/3\ge153\), a strict lower bound for a whole fixed complete exterior fiber after adding the nonnegative later part.

For the actual \(47/79\) head, split the real original words into \(R\prec z\) and \(z\prec R\). The first part is exactly the word set obtained by adding the true order edge \(R<z\) to the fixed-word problem, hence uses the \(47/111\) count. Only the new true \(R\)-cutoff can change (to \(\min(h_R,h_z)\)): the predecessors of \(R\) were already predecessors of \(z\), so no change in \(W,S,T\) is induced. This preserves the **derived deadline gate** for the same exterior word, without requiring the modified poset to be canonical by itself. The second part has \(S\prec z\prec R\prec T\), so at least one of \(WR,SW\) hits and \(zT\) hits; each original word here is strictly positive. Fixed relabelling of the two roots covers cid13, not a label change by word.

## 5. True calibration and the first nontransfer

The cid7 head followed by true masks \((303,815,1855,3903,8063,16255)\) has width four, degree nine, \(Z=5568,N(ba)=1666\). For r1, \((N(WR),N(SW),N(TS),N(zT))=(1642,1896,1778,4802)\); for r2 it is \((1642,1896,3700,766)\). Thus r1 gives \(Y=-522,\ 2Y+\delta(TS)=-1278,\ Q=7560\); r2 gives \(-522,4488,1218\), respectively. The named successor sets have not been averaged away.

The widened \(47/111\) head with appended true masks \((47,575,1599,3775,7935,16127,32511)\) is a width-four D9 model, also with strict \(b\) minority, \(Z=13270,N(ba)=4094\). The four hits are \(5388,4398,4506,2390\), giving \(Q=-216\) while the original two-term price is \(Y=2818\). This is not an original canonical key: the first exterior mask 47 can preempt raw 8 without touching raw 7. Independent diagnostics on the gate-restricted cutoff boxes have 2062 and 2217 vectors, with respective minima 954 and 459; the paper proof above does not use those tests.

## 6. Standalone replay of the finite proof input

This independent replay uses only the printed small masks and fixed price, not the old verifier or a source archive. The first outputs give fixed naked-head coefficient tables (for both finite heads and the paper cross-head); the last outputs check only the residual 432 and 150 positive vectors. For each bare word, at gap \(j\) count all previously legal partial placements of last gap at most \(j\). It is exact with equal-gap real word order already fixed. The replay is not a proof input for the three paper transfers.

```python
from collections import defaultdict
from itertools import product

def words(p):
    def go(S, w):
        if len(w) == len(p):
            yield w
            return
        for x, prev in enumerate(p):
            if not (S >> x & 1) and not prev & ~S:
                yield from go(S | (1 << x), w + (x,))
    yield from go(0, ())

def weight(w, h):
    # v[j] counts all partial words whose last used gap is j.
    v = [1]
    for x in w:
        a = 0
        nxt = []
        for j in range(h[x] + 1):
            if j < len(v):
                a += v[j]
            nxt.append(a)
        v = nxt
    return sum(v)

def table(p, ids, late=False):
    W,R,S,T,z = ids
    mark = {W:"W", S:"S", T:"T", z:"z"}
    out = defaultdict(int)
    for w in words(p):
        Q = (2 * ((w.index(W) < w.index(R)) + (w.index(S) < w.index(W)) - 1)
             + (w.index(T) < w.index(S)) + (w.index(z) < w.index(T)))
        if late and w[0] == W:
            Q *= 2
        tail = ""
        out[tail] += Q
        for x in reversed(w):
            if x not in mark: break
            tail = mark[x] + tail
            out[tail] += Q
    return dict(out)

first_head = (0,0,1,1,3,7,7,47,47)
later_head = (0,0,0,2,2)
other_head = (0,0,1,1,3,7,7,47,111)
for p,ids,t in [(first_head,(4,5,6,7,8),False),
                (later_head,(0,1,2,3,4),True),
                (other_head,(4,5,6,7,8),False)]:
    print(table(p,ids,t))

def run(late):
    if late:
        p, (W,R,S,T,z) = later_head, (0,1,2,3,4)
        limits = 2,3,5,5
    else:
        p, (W,R,S,T,z) = first_head, (4,5,6,7,8)
        limits = 3,4,6,6
    q = []
    for w in words(p):
        step = (2*((w.index(W) < w.index(R))+(w.index(S) < w.index(W))-1)
                +(w.index(T) < w.index(S))+(w.index(z) < w.index(T)))
        q.append((w, step*(2 if late and w[0]==W else 1)))
    scores = []
    for c in product(*(range(1,k+1) for k in limits)):
        h=(c[0],0,*c[1:]) if late else (0,0,0,0,c[0],0,*c[1:])
        s = sum(v*weight(w,h) for w,v in q)
        assert s>0
        scores.append(s)
    return len(scores),min(scores),sum(scores)

assert run(False)==(432,589,1414479)
assert run(True)==(150,65,27879)
print(run(False))
print(run(True))
```
