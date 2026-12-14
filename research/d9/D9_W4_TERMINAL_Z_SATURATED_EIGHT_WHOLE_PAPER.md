# Saturated width four: a terminal private roof

## Theorem

In the exact width-four D9 setting, retain the actual lower ideal \(K_v\) with heads \(a,b,u,v\) and seven roofs \(H\). The only minimal elements are \(a,b\); \(D(u)=D(v)=\{a\}\). Every point of \(H\) succeeds \(a,b,u\) and is incomparable with \(v\). There are two incomparable roots \(r,s\) of \(H\) with equal complete lower sets. Of the remaining five roofs, two follow \(r\) but not \(s\), one point \(z\) follows \(s\) but not \(r\), and two follow both. The actual \(z\) has no strict successor in \(H\). Suppose the original strict-majority reference has \(b\prec u\prec v\) and \(r\prec s\). Then the original poset has a balanced pair or that fixed reference is impossible. No scores or comparison labels are chosen from individual extensions.

## Why the exterior regimes are exhaustive

The nine fixed incomparables of \(v\) are \(b,u,H\), so every actual exterior label follows \(v\). Call an exterior label *ordinary* if it follows both \(b,u\). Otherwise its support is neither head, \(b\) only, or \(u\) only. Such a label is incomparable with all \(H\): being above any roof would transfer both heads, and being below a roof is forbidden by the true lower ideal.

An exterior missing both heads is already at nine incomparable points and therefore comparable with every exterior. The true such labels form an initial chain. The two single-head types cannot be comparable to each other. If both occur, they each spend their last incomparable place on the other, leaving one point of each type, with identical actual successors and predecessor sets differing just by \(b\) versus \(u\). The [one-blocker exchange](D9_SATURATED_MULTIPLE_HEAD_MISSING_EXTERIORS.md) gives a fixed balanced pair. If two actual labels of the same single-head type are incomparable, both use their last place on one another. They are then twins: any other exterior must compare the same way to both by transitivity, and the true marks already treat both alike. Swapping them gives probability \(1/2\). Otherwise all unsupported labels form one true chain, with any labels missing both heads first.

Each ordinary label cannot precede any unsupported label, since that would transfer both heads. Relative to the final unsupported label, therefore, every ordinary exterior is above it except possibly one truly incomparable \(C^*\); there is one incomparable place left at most. No cardinality or exceptional-support condition is inferred from a sampled exterior order.

## Fixed comparisons in the real regimes

Write \(U=[u\prec b], V=[v\prec u], S=[s\prec r]\); these are the three original inverse directions. When excluding the original strict-majority reference, all three would have probability less than \(1/3\), so any fixed nonnegative bank in the centered counts of these comparisons with at least one positive coefficient gives a contradiction.

| Actual regime | Complete original-law proof |
|---|---|
| No unsupported exterior, or one that succeeds \(u\) only or neither head | [Single exterior theorem](D9_V_FIRST_ONE_UNSUPPORTED_EXTERIOR_RANK_MEAN.md) uses the same fixed \(U\) on all lawful completions. |
| One that succeeds \(b\) only | [Terminal-\(z\) one-point theorem](D9_W4_TERMINAL_Z_ONE_B_ONLY_PAPER.md). Preserve the actual first exterior and legitimate same-gap permutations. Uses two fixed comparisons or one additional \(S\), according to genuine support. |
| Two in a true chain, not both \(b\)-only | [Two serial cases](D9_SATURATED_MULTIPLE_HEAD_MISSING_EXTERIORS.md#two-serial-unsupported-labels-except-true-bb) keep the real head and late counts with any true exception. |
| Two \(b\)-only in a true chain, no \(C^*\) | [No-exception theorem](D9_SATURATED_MULTIPLE_HEAD_MISSING_EXTERIORS.md#no-exception-choosing-a-price-once-from-the-true-minimal-exterior-structure) chooses a bank by the actual minimal ordinary labels. Each root here has at least three genuine successors in \(H\), as required in the one-roof-predecessor case. |
| Two \(b\)-only in a true chain, with \(C^*\) | [Terminal-\(z\) theorem with the actual exception](D9_W4_TERMINAL_Z_TWO_B_ONLY_PAPER.md). Here \(C^*\) is ordinary and above \(b,u,v\), but its actual predecessors in \(H\) are arbitrary. |
| At least three in the true chain | [Long-chain theorem](D9_SATURATED_MULTIPLE_HEAD_MISSING_EXTERIORS.md#one-fixed-inverse-bank-for-every-serial-chain-m3), using the single bank \(2\delta(U)+\delta(V)\). |

The two middle proofs use the same root counts for the real prefix \(v<X_1<\cdots\). The role of terminality is concrete: \(z\) already misses five other roofs, \(v\), and the unsupported labels. This limits the remaining genuinely \(z\)-missing exteriors; it also lets the positions of \(s,z\) range over an actual initial prefix when the first \(z\)-successor is fixed. In that prefix, the centered contribution for \(s\prec r\) at a fixed \(z\)-position \(j\) is \(2-\min(c,j)\), where \(c\) is the number of actual roofs before the first common roof in the order with \(s,z\) removed. Independent reviews checked the complete true prefix and the distinct legal late completions. The structural split above exhausts all actual continuations, rather than selecting an outside support type from the marked diagram.

## Exact original scope

The eight original singleton keys are cid984/r1,r2,r3; cid986/r1,r2,r3; cid992/r1; cid993/r1. Each is a phase-0/mode-0 native reference with the actual terminal \(z\) and the stated order of \(r,s,b,u,v\). Whole-key anti-joins matched all eight original aliases and excluded all prior accepted keys. Exact key and alias payload SHA-256 are respectively `6e5689fde25fcafe2722cc0f5edc7cf3b08000b0c9676201658d21ddebf76ea8` and `ce42b34572c31783dec754df04cf845c26a2340df559053a0396213b3f0b4bc6`. In particular cid988/r1,r2 have a true \(H\)-successor of \(z\) and are **not** covered by this theorem. This is a width-four result, not an automatic width-five transfer or a statement that a single bank works across all actual exterior support types.
