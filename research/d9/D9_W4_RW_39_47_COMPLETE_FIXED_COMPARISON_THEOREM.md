# A complete width-four R/W entrance with the two true masks 39 and 47

## Statement

Let \(P\) be the true finite poset with width at most four and maximum incomparability degree at most nine. Consider the genuine lower ideal \(K_c=P\setminus U(c)\), where \(U(c)\) is the strict successor set. The seven real heads \(a,b,u,v,c,R,W\) have complete strict predecessor masks \((0,0,1,1,2,7,15)\) in that order. The complete strict lower sets of two genuine nonhead roofs are
\[
D(f)=\{a,b,u,R\},\qquad D(t)=\{a,b,u,v,R\}.
\]
The original fixed reference has \(a\prec b\prec u\prec v\prec R\prec c\prec W\) in the indicated head projection, and has \(c\prec f,t\), irrespective of the \(W,f,t\) order. Every genuine nonhead roof of \(K_c\) follows \(R\) or \(W\). All exteriors are genuine successors of \(c\); no further exterior hypotheses are imposed.

Then at least one fixed original inverse comparison has probability \(>1/3\) under uniform original linear extensions. The proofs establish this by exhibiting a positive fixed weighted bank after choosing a branch by actual true relations in the original \(P\), not by the extension/readout. All available events are among
\[
A=[R<v],\quad C=[c<R],\quad D=[W<c],\quad F=[f<c],\quad T=[t<c],\quad V=[v<u].
\]
Every one of these is a genuine inverse of the original reference. If the source uses a separate no-balanced-pair/strict majority contradiction, combine this probability assertion with the source's existing fixed comparison semantics; do not silently replace it with a general claim that an arbitrary inverse \(>1/3\) is balanced without those semantics.

This theorem is stated for width at most four. It is **not** a width-five theorem.

## Genuine finite entrance, not proof-data as hypotheses

Write \(H=K_c\setminus\{a,b,u,v,c,R,W\}\). The real \(c\) is incomparable with the five given heads \(a,u,v,R,W\), and with every element of \(H\): no such roof is a successor of \(c\) by the actual ideal, and its complete strict lower set is only \(\{b\}\). Thus \(|H|\le4\) by D9, including hidden roofs. The real \(f,t\) are both \(R\)-private, \(f\parallel v\), \(t>v\), and \(f\parallel t\). The actual \(W\)-descendant count \(m\) is taken among \(H\), including hidden labels. Count \(k\) of actual \(v\)-dependent \(R\)-private roofs likewise from the complete original \(P\), including \(t\). In particular \(1\le k\le3\), and any \(W\)-descendant is already \(v\)-dependent even though it does not contribute to \(k\).

When the native source invokes a lexicographically least **full true** naming with fixed earlier heads, this also certifies that every genuine nonhead roof follows \(R\) or \(W\): otherwise take a minimal true unsupported roof; none of its predecessors can be truly above \(R\) or \(W\), and minimality leaves only head predecessors (it cannot have \(c\) as predecessor). It can be inserted immediately after the two real \(R,W\) heads among the same-length full named list, with predecessor mask at most 15, strictly before the observed first nonhead true mask 39. This contradicts the lexicographic choice at that first differing slot. The native source rule has independently been checked on the same phase and naming set, not on the displayed subset alone or on the fixed majority reference.

## Exhaustive proof dispatch

1. **At most two actual \(W\)-free nonhead roofs**. In particular this includes \(m\ge2\), or \(m=1\) and \(|H|\le3\). Use fixed \(A+6C+2D\). Proof: the at-most-two-roofs section of [signed subtheorem](D9_W4_RW_AT_MOST_TWO_W_FREE_ROOFS_PAPER.md). The proof uses the true implication \(x\le2\) or \(z\le2\), the same-\(W\)-slot budget, and automatic exterior-first/R-late positivity. This theorem is not invoked merely because two roofs were displayed.

2. **Exactly one actual \(v\)-dependent \(R\)-private roof** (\(k=1\), necessarily \(t\)). The only cases not covered by 1 are \(m=0\) or \(m=1,|H|=4\). The actual other free roofs all follow \(R\) and are \(v\)-free; they form a true chain because each is incomparable with the actual antichain \(\{c,W,t\}\). Its first is \(f\) by its complete strict lower set.
   * If \(m=0\), fixed \(2C+F\).
   * If \(m=1,|H|=4\), call the unique \(W\)-descendant \(w\), so the fourth roof labels are precisely \(f,g,t,w\) with actual \(f<g\). If \(f<w\), use fixed \(2C+F\). Otherwise \(f\parallel w\), also \(g\parallel w\), and use fixed \(3A+7C+2D+2F\) for either true \(t<w\) or \(t\parallel w\). The latter proof partitions true words by actual chronological \(t<w\) or \(w<t\) with the same bank, not changing the original comparison. The impossible true \(w<t\) contradicts the complete elementary lower set of \(t\).
   
   Proof: [signed subtheorem](D9_W4_RW_ONE_TRUE_DEPENDENT_PRIVATE_ROOF_PAPER.md). The strict host-slot budgets are: no-W / true \(f<w\) same held exterior+\(g,w\) f-first reserve; \(t<w,f\parallel w\) exact triangular ordered slots and outside-range concavity; and the \(w<t\) literal chronology (when true \(t\parallel w\)) same held f-first reserve.

3. **Exactly two actual \(v\)-dependent \(R\)-private roofs** \(t,q\) (\(k=2\)). Any remaining genuine fourth roof is either a \(W\)-descendant or a \(v\)-free \(g\). In the latter case \(f,g\) are each incomparable to the actual antichain \(\{c,W,t\}\), hence \(f<g\) by width four and exact \(D(f)\). A roof incomparable to \(t\) cannot itself have the same complete elementary \(D(t)\): then \(c,W,f,t,q\) would be a genuine five-antichain. It also cannot be below \(t\), since \(D(t)\) is complete.
   * **Linked true child \(t<q\)**. The only extra roof predecessors of \(q\) can be \(f\) and the optional \(g\) (with \(g\) requiring \(f\)); any true \(W\)-descendant predecessor would transfer \(W\). No other roof type exists. Without W-descendant and no extra free predecessor or just \(f\), fixed \(20C+4F+4T+A\). If both \(f,g\) truly precede \(q\), raise only the established original \(A\) to 2, fixed \(20C+4F+4T+2A\). With a true W-descendant and no extra \(f\) predecessor, use fixed \(7C+D+2T\) for every actual \(w,f,t,q\) relationship. With a true W-descendant, actual \(f<q\), and \(f<w\), use fixed \(20C+4F+4T+A\); if \(f\parallel w\) use fixed \(7C+D+2T\). In each case every real exterior and same-gap chronology stays. Proof: final stronger and linked-child sections of [signed subtheorem](D9_W4_RW_TWO_LINKED_DEPENDENT_PRIVATE_ROOFS_PAPER.md), not the superseded narrower W-cut variants. The key budgets are the new whole \(7C+D+2T\) W bank, the no-W same-exterior positive/late \(t,t'\) transfer, the actual \(f\)-extra with \(w\)-slot prefix sum, and the true \(f,g\)-extra only when no W descendant.
   * **Incomparable true \(t\parallel q\)**. Some actual nonhead roof predecessor must precede \(q\) after removing the heads, since otherwise it would be elementary as just ruled out. It cannot be \(t\) or a true W-descendant. Thus \(f<q\) is compulsory, and optional \(g<q\) is possible only with no W-descendant. Without W-descendant use fixed \(3C+F\); with a W descendant use fixed \(4C+F+3V\), irrespective of the genuine predecessor ideal of that W-descendant. Proof: the final whole no-W and true W-descendant sections of [signed subtheorem](D9_W4_RW_TWO_INCOMPARABLE_DEPENDENT_PRIVATE_ROOFS_PAPER.md). The proof keeps actual early roof shuffle multiplicity, the \(R\)-late \(u/v\) involution when \(W\) is forced initial, and exact fixed small \(w\)-early head sums (not old larger total-window signs).

4. **Three actual \(v\)-dependent \(R\)-private nonheads** (\(k=3\)). \(m=0\), \(|H|=4\), and the only v-free roof is \(f\). Genuine width of \(H\) is at most two because \(c,W\) are incomparable with all members. Both \(f,t\) are real minimal roofs and no third true minimal roof can occur. If both other roofs follow \(f\), use fixed \(3C+F\); otherwise if both follow \(t\), use fixed \(3C+T\); otherwise the true two separate chains have a fixed \(8C+2F+T+4V\) score. Proof: [signed subtheorem](D9_W4_RW_THREE_TRUE_DEPENDENT_PRIVATE_ROOFS_PAPER.md); it uses the two disjoint literal initial-pair exchanges (plus the extra \(t\)-first word) and the two-chain exact binomial multiplicity. No original exterior cutoff is scanned for signs.

The list has no missing \(m,k\) class: \(f,t\) already force two W-free nonheads; \(m\ge2\) closes in 1 and with the cap4 no third W descendant exists; \(m=1, |H|=4\) has enough room for no more than two private dependents; \(m=0\) allows \(k=1,2,3\) precisely as above.


## Exact original source and proof organisation

The source is one-based cid358/r1,r3,r4,r7,r9,r11, phase-0 mode 0. True raw masks are \((0,0,1,1,2,7,15,39,47)\); the original literals are respectively
\[
 012354867,\ 012354876,\ 012354786,\ 012354687,\ 012354768,\ 012354678.
\]
All six fixed references have the required comparisons, including \(c\prec f,t,W,\ v\prec R,\ u\prec v\); none relies on a fixed relative order of \(W,f,t\). In particular \(f,t\) are **not** twins, since \(v\) precedes \(t\) but not \(f\). There are six distinct normalized keys, not three. The signed fixed-source proof is supported by the separate case files above. Numerical low-head coefficients come from genuine small marked orders, while all variable outer slots are handled by analytical sums, disjoint literal exchanges and true capacity bounds. No sign scan over actual source configurations is needed.
