# W4 original phase-0 mode-0: a true branch antichain of size three closes the whole continuation

## Actual source entrance and assertion

Take the original phase-0 mode-0 continuation gate described below. Its ten-name Q is a true lower ideal of the original D9 width-four poset P. The true roots a,b have no predecessors; D(u)=D(v)={a}; every other point besides b is above a. The original source has no third private minimum after removing the true upper cone of b: the two are u,v. Its six-name roof \(R=Q\setminus\{a,b,u,v\}\) is above b,u and incomparable with v. The two actual roof roots are r,s, and \(r\) is least in \(R'=R\setminus\{s\}\). Use the same actual fixed reference, with a,b,u,v,r,s in their original relative order. Under the supposition of no balanced pair all its relevant directions \(b<u,u<v,v<r,r<s\) are strict majorities in the full original extension law, not asserted as poset relations.

**Theorem.** If \(\operatorname{width}(R')=3\), this original no-balance entrance is impossible for every true exterior continuation. In particular the conclusions do not require true exhaustion of v or put any cutoff restriction on the true continuation.

## Exhaustive actual W branching

The already named \(b,u,R\) are eight actual points incomparable with v. Thus either every exterior is a genuine successor of v, or there is just one true exterior \(W\parallel v\), with every other exterior a genuine successor of v. An exterior cannot precede v because Q is a true lower ideal. W has no actual exterior predecessor: any such point is above v and would make v<W. In particular \(Q\cup\{W\}\) is a true lower ideal whenever W exists.

If W has any true predecessor in R′, then r<W. The original eleven-mark saturated dominating-r theorem applies to the genuine ideal \(Q'=Q\cup\{W\}\): its seven roof marks are above b,u and incomparable with v; r remains least after deleting s; the original marked predecessors of a,b,u,v and reference comparisons are unchanged; W follows r in the reference by true r<W, so no earlier reference position is changed; the entire exterior of Q′ is genuinely above v. This is exactly the full adoption domain of [the audited saturated first-successor theorem](https://github.com/YinzhuCheng/one-third-two-thirds/blob/research/d9-analytic-sync/research/d9/D9_W4_V_FIRST_ONE_MARKED_ROOF_SUCCESSOR_PAPER_2026-12-12.md), with no new restrictions on how true s successors are ordered.

If W has no predecessor in R′, then it is incomparable with every member of R′ (it cannot precede a marked point by idealhood). Choose any genuine three-antichain \(A\subset R'\) using the hypothesis of the theorem. The five named points \(A\cup\{v,W\}\) would be an antichain: v is incomparable with all roof marks and with W. This contradicts exact width four. Thus this entire W branch is impossible. For general parent shapes this branch would have one of the literal full predecessor sets \(\{a,b\},\{a,u\},\{a,b,u\},\{a,b,u,s\}\). There is no \(\{a\}\) case, since each exterior must lie above one of b,u,v by the original true two-private-minimum entrance; a roof-free W is not above v, and if s<W then s forces a,b,u as predecessors. No exterior point appears in any of these predecessor lists for W.

It remains to prove the full W-absent branch, done next.

## W absent: the actual three-antichain replaces the old exterior degree bound

Let \(E=P\setminus Q\); all its points are truly above v. The strong original direction b before u forces an actual \(E\setminus U(u)\) point. Indeed if every E is above u, \(D(u)\setminus D(b)=\{a\}\) and \(U(b)\setminus U(u)=\varnothing\): in Q the only possible successor of b lies in R, already above u. Thus reversing b before u has at most one true blocker (a), giving \(N(b<u)\le2N(u<b)\), a contradiction. Let X be a genuine minimal point of \(E\setminus U(u)\). Any exterior predecessor of X would also lie in this complement (if above u, then so would X); hence X is minimal in the true E order. It is incomparable with u and each actual roof label, since all roof labels are above u, no exterior can be below any mark, and X is not above u.

Keep the already chosen true three-antichain \(A\subset R'\). It contains no r, because r lies below every other point of R′. If any actual exterior \(Y\parallel X\) failed to be a successor of at least one member of A, then it would be incomparable with all A (it cannot be below a mark), yielding the five-antichain \(A\cup\{X,Y\}\). Hence every true exterior point incomparable with X must have a **nonroot** real R′ predecessor and thus also r as a true predecessor. Any other exterior besides X is above X; none is below X by its true minimality. This replaces the seven-roof theorem's old bound on the *number* of exterior exceptions. Here the number need not be assumed small.

Delete only a,b,u,v,s and fix a complete actual retained word \(\sigma\) on R′ and E. Let t be the number of branch letters before the first E; if there is no E use the end sentinel. Whenever t≤1 the first exterior must be X. No other actual point above X can be first E, and any point incomparable with X must follow at least two branch letters (r and a real nonroot). In particular if t=1 the genuine prefix of \(\sigma\) is r,X; if t=0 it begins X. Let z denote the first marked s successor in the fixed branch order, with branch rank \(\ell\) (or infinity if absent). The name z, when present, is not r and has \(\ell\ge2\).

## Exact same original four-comparison accounting

Use the same score as the saturated theorem,
\[
 F=27[u<b]+20[v<u]+11[r<v]+2[s<r]-20.
\]
Under the original fixed no-balance strong majority all four reverse events have probability less than one third, so the full expected F would be negative. The following slot accounting uses original completion counts, not a uniform auxiliary measure on retained words.

After temporarily restoring s, a retained word beginning in the roof with n roof letters before first E and \(e=[s<r]\) has \(8+3n\) true full completions when restoring a,b,u,v. Its four reverse counts are \(3+n,4,3(n-e),e(8+3n)\): a,b,u are all forced before first roof, the three base orders are abu,aub,bau, v is allowed after a and before first E, and each equal gap preserves its actual orders. Summing F gives \(1+e(6n-17)\).

For \(t\ge1\), if the true z does not occur before first E, every one of the \(t+1\) early s slots is legal; exactly one gives \(s<r\). Early s slots give n=t+1, and each of the m true slots strictly after first E (up to the true first s successor) gives n=t and e=0. The total is therefore \(7t-10+m\). If z occurs before first E, s instead has exactly \(\ell\) early slots and no late slot; t≥\(\ell\ge2\), giving raw total \(\ell+6t-11\ge3\). These formulas only use actual slot ranges and do not require seven roof names. In particular \(t\ge2\) never owes.

For \(t=0\), we know the first E point is X. Since X∥s, the true slot immediately after X and before any remaining retained point is legal for s. It is before r. The sole early s slot, before X, has n=1 and e=1 and gives raw score \(-10\). The immediately-after-X s slot gives at least \(17\): taking b,u in the zero slot gives the eight true full orders of the four roots, with their ordinary base score 1, plus \(2\cdot8\) from \(s<r\). Every other true completion with retained first letter X has nonnegative contribution outside those eight: v is forced before X, so if u is not in the zero gap the event \(v<u\) pays the baseline 20; if u is in the zero gap and b is later, \(u<b\) pays 27. If both are in zero one again has the full eight-order block with ordinary score 1, and the \(2[s<r]\) term is nonnegative. Thus every t=0 word supplies at least 7. This derivation and the slot formulas use \(U(v)\supseteq E\), exactly the conditional W-absent hypothesis.

A t=1 debt word starts r,X. X is not an s successor, so the true immediately-after-X slot exists, m≥1, and a debt occurs only when m=1 or 2, at most 2 units. Exchange the adjacent original r,X to X,r without moving any other retained name. This is legal because X∥r, preserves the actual branch order and all other names, and has a unique inverse; the image has t=0. Neither X nor r is a successor of s, so the true initial after-X s slot remains legal and the image supplies at least 7. Debts and supplies are disjoint and each image is used once. All other real retained words are nonnegative. Original raw totals thus give \(\mathbb E_P F\ge0\), contradicting the stated original majority orientation. This closes the entire W-absent case. No comparison is selected from a sampled order.

## Exact coverage boundary and structural source decision

Together with the W branching, this closes every true continuation for the literal parent predicate \(\operatorname{width}(R\setminus\{s\})=3\). Independent source reconstruction by the librarian finds 33 normalized keys and 51 full raw aliases in the 77-key mother gate (structural, without reading original scores). The width gate has an example phase-0 one-based cid/ri (778,1), literal-normalized \((0,0,1,1,7,7,23,23,55,87)\). Independent mathematics and source reviewers confirmed the complete-continuation proof and each original alias.

For \(\operatorname{width}(R)=3\) but \(\operatorname{width}(R')=2\) (18 keys externally identified), any **roof-free** W is still ruled out by using a true triple in R rather than in R′, but s-only \(D(W)=\{a,b,u,s\}\) is not ruled out. In the W-absent branch a true X exception Y may be above s alone, because the true roof triple may contain s, so the present proof cannot force a genuine nonroot branch predecessor. The other 26 of the 77 have roof width two; without further hypotheses none of the four unsaturated W predecessor types is structurally removed by the three-antichain argument. The previously closed b-only with no Z or with the actual three-roof premise remains valid, but cannot be taken as exhaustive for those sources.

To emphasize the last point, D9 does not force an exterior E to have three roof ancestors. Use the already identified actual #845r2 key Q and add W,Z,Y with complete transitive predecessor masks \(3,11,1035\), giving
\((0,0,1,1,7,7,23,87,247,215,3,11,1035)\).
Then \(D(W)=\{a,b\}\), \(D(Z)=\{a,b,v\}\), \(Y>v,W\), \(Y\parallel Z\), and Y has **zero** roof predecessors. The degrees are \((1,3,5,9,5,8,5,5,5,6,9,9,8)\); antichain \(\{3,4,5,10\}\) and chain cover \((0,2,4,6,7,9),(1,10,12),(5,8),(3,11)\) verify true width four. This is a genuine structural continuation, not a counterexample to the full fixed-majority implications: original \(v<r\) for this fixture is \(26556/46926<2/3\). Thus it disproves the proposed structural consequence of D9 and the marked entrance, not its possible derivation after additional true majority constraints.

## Independent source receipt

In the frozen source, require phase 0 and mode 0, ten genuine named elements, the actual prefix `abuv`, normalization by original reference positions, predecessor masks (p_4=p_5=7) and low five bits (23) on (p_6,ldots,p_9). Test actual width three on ({4,6,7,8,9}) after removing the named (s) at position 5. This gives **33 complete new keys, 51 aliases**. The structural predicates exclude each prior credited source family, including the old anchored four-mark gate, whose actual predecessor-containment predicate was independently checked false on every mother key. Exact compact normalized numeric-tuple JSON sorted LF digest: `d97e8faaae0f8c0df32aad5b58c08b0086330ef16f3c4cc217f3f140d8b3fdcd`; phase/cid/ri alias digest `a4c0f871e60aa956efad724f92e42cde1ff490245fd2b91b27fadb32c0556326`. For the representative `(0,778,1)`, masks `(0,0,1,1,7,7,23,23,55,87)` admit the actual antichain at positions `{7,8,9}` after removing (s). No original score sign was used.

## Boundary of the neighboring width gate: a common-tail theorem and a fixed-price obstruction

### Scope and the two fixed prices

Use the true phase-0 mode-0 18-parent structure: Q is the ten-name genuine lower ideal on a,b,u,v and roofs R; D(a)=D(b)=empty, D(u)=D(v)={a}; all roofs are above b,u and incomparable with v. The two actual roots r,s of R have r least in \(R'=R\setminus\{s\}\); width(R)=3 and width(R′)=2. The original global reference fixes b before u before v before r before s, with their strict majority directions assumed in seeking a no-balanced continuation. The branch is literal \(D(W)=\{a,b,u,s\}\), \(W\parallel v\), no other outside point incomparable with v. Since Q+W is a true lower ideal, \(W\parallel R'\). Let \(X\) be an actual minimal outside point not above u; it exists by original strict b-before-u exactly as in the parent memo. It is genuinely above v, incomparable with W and all roof points, and has no true exterior predecessor. The fixed W-before-r reverse orientation is legitimate: original r before s has probability >2/3 and s<W is a real relation, hence \(r<W\) has probability >2/3 as well.

The baseline word score is
\[
 F=27[u<b]+20[v<u]+11[r<v]+2[s<r]-20.
\]
For any event A adding its centered price means adding \([A]-1/3\) to each full original word. This note shows the W-before-r unit price fails on an entire true poset, and gives a limited positive theorem for the **different** fixed unit price \(F_s=F+[s<r]-1/3\). Neither statement retires all continuations of an original source key.

### Whole true width-four D9 countercontrol to the W unit price

Take exact source phase0 one-based cid787/ri1 with normalized Q masks \((0,0,1,1,7,7,23,23,87,151)\), and append only W=10, X=11 with complete true masks 39,11. Thus D(W)={a,b,u,s} and D(X)={a,b,v}. In \(R'\) the two true branch chains after r are 6<8 and 7<9, with no extra relation; s has no marked roof successor. Degrees in role order are \((1,3,3,9,4,7,6,6,6,6,7,8)\). The antichain \(\{v,W,6,7\}\) and chain cover \((0,2,4,6,8),(1,7,9),(3,11),(5,10)\) verify exact width four. In particular this is not an arbitrary ranking distribution.

Retain the true branch word on R′, delete a,b,u,v and X,s,W. Every one of the \(\binom42=6\) true branch words is equally counted by the following exact root and branch-slot computation, because the actual removed-name incidences to R′ are identical in all six words. Here X,s,W have gaps 0..5; only s<W is imposed among these three. Completion counts preserve exactly the allowed named same-gap orders. Using the analytic counts derived below gives:

| True placement type | Number of three-label placements | Full mass | Raw F | \(W<r\) count |
|---|---:|---:|---:|---:|
| X first overall (\(p=0,k=0\)) | 21 | 231 | 153 | 11 |
| \(p=0,k=1\) | 6 | 66 | -60 | 11 |
| \(p=0,k=2\) | 1 | 14 | -37 | 14 |
| \(p\ge1,k=0\) | 35 | 490 | 35 | 0 |
| \(p\ge1,k=1\) | 50 | 970 | 95 | 0 |
| \(p\ge1,k=2\) | 55 | 1400 | 210 | 115 |
| Total per true branch word | | 3171 | 396 | 151 |

Thus on the full original poset \(N=19026\), total F \(=2376\), and \(N(W<r)=906\). The W-unit score has total \(2376+906-19026/3=-3060\), and the largest nonnegative fixed coefficient of the centered W event allowed by this example alone is \(2376/(19026/3-906)=66/151<1/2\). This is incompatibility with demanding the **old local** root-first triple pay by itself at W-price 1, not incompatibility of two whole posets for every coefficient.

Original comparison counts are \(N(a<b)=13356,\ N(b<u)=12474,\ N(u<b)=6552,\ N(u<v)=14616,\ N(v<u)=4410,\ N(v<r)=9306,\ N(r<v)=9720,\ N(r<s)=13590,\ N(s<r)=5436,\ N(r<W)=18120,\ N(W<r)=906\). These follow from the same ordinary retained-order count (or the true ideal recurrence); no abstract completion weights are involved. In particular r-before-W really is strong, but b-before-u and v-before-r are not. The negative score therefore refutes a uniform one-unit bound under the actual structural sector, not the original no-balance conclusion under all fixed strict-majority assumptions. On this example an additional unit of the centered r-before-v event supplies 3378 and makes the W-unit score total 318; that fact does not prove a different universal coefficient.

### Positive common-tail theorem with the original s/r comparison

Assume that every genuine exterior other than W and X is truly above both X and W. Its internal relations and incidences to R′ may be arbitrary, i.e. this does **not** assume an ordinal sum or uniform tails. Then \(b<X\): W and all its true successors are above u, so if b were not a predecessor of X, the original direction b before u would have only the one real blocker a. The complete D(X) is consequently {a,b,v} in this branch. Our claim is
\[
 \sum_{\pi\in\operatorname{Ext}(P)} F_s(\pi)\ge0,\qquad F_s=F+[s<r]-1/3.
\]
Together with the same fixed original strict-majority comparisons this is a contradiction.

Delete a,b,u,v and X,s,W; fix the complete true retained word on R′ and the other actual exterior names. The former all follow r, and the latter are the actual common successors of X,W. Let n be the number of initial branch names before the first other exterior (or 5 if there is none), so \(0\le n\le5\). Each of X,s,W must be inserted in gaps 0..n; \(s<W\) remains the true order, and s must precede its first actual marked roof successor, if present. These are the only further constraints on their slots: r/W and all branch/W, r/X and all branch/X are true incomparabilities; first true exterior s successors follow W and so are not an extra cutoff before the already fixed first exterior. Thus the legality of the retained skeleton is not changed when clipping s's actual later slots. Every count below is in raw full words with the specified frozen retained word and exactly the actual same-gap orders.

If a placement is X-first (gap p=0 and no s,W before X), a,b,v are forced before X. Either u is in the zero slot (eight actual orders), or u is in the gap directly after X before the next roof (three orders). That next real retained letter after X is necessarily a roof in this scenario, including n=0: s,W both must occur before any other exterior. Hence \(N_0=11\), \(F=1+22[s<r]\). If the placement starts in the roof, let \(k\in\{0,1,2\}\) be the number of s,W actually before X, and p the gap of X. There are \(d=p+k\) roof names before X, the true first v-successor. Let \(\rho\) count s,W before r, exactly the number of s,W in gap 0. The three actual a,b,u orders and eight true zero-slot four-root orders imply \(N_0=8+3d\), with reverse counts
\[
 N(u<b)=3+d,\quad N(v<u)=4,\quad N(r<v)=3(d-\rho)_+,\quad
 N(s<r)=[\rho>0]N_0 .
\]
The cutoff r is actual: r is the least in R′ and follows exactly those s,W in gap 0, but it may follow the true v cutoff X. Substitution gives \(F=1+[\rho>0](6d+16)-33\min(d,\rho)\). The count for W<r is \(N_0\) if W is in gap 0, otherwise 0.

Every placement discarded by the real first roof successor of s has s after r: any such successor is in R′ and not r (indeed its branch rank is at least three in this width sector), and s must occur no later than the gap before it. Whenever s is after r, W is also after r and the exact old score is 1, for either X-first or roof-first. Therefore \(F_s=1-N_0/3<0\) in every such clipped placement. Removing these illegal negative placements only increases the true sum. This compares the unnormalized score in the **same** retained word, so no mass ratio or best separate normalization is used.

It remains to sum the enlarged set of slots with no marked cutoff. For p=0, X-first has \(\binom{n+2}{2}\) placements of s<W, exactly n+1 of which have s<r; k=1 has n+1 placements and k=2 one. These give total 3 times \(F_s\)
\[
 -8\binom{n+2}{2}+91(n+1)-83.
\]
For each \(p=1,\ldots,n\), put \(q=n-p\). In type k the total number of three-label placements is \(M=\binom{p+k}{k}\binom{q+2-k}{2-k}\); those with s before r number \(S=\mathbf1_{k\ge1}\binom{p+k-1}{k-1}\binom{q+2-k}{2-k}\), and those with W before r number \(\mathbf1_{k=2}\). Here \(\rho\le k\le d\), so the total 3 times \(F_s\) is \(M(-5-3(p+k))+(27(p+k)-27)S-99\mathbf1_{k=2}\). This is the same primitive count used in the whole-poset countercontrol with \(F\) instead of \(F_s\).

For clarity one may sum the three types explicitly. Writing \(x=p-1\), the three summands are
\[
\begin{aligned}
 k=0:\;&-(8+3x)\binom{q+2}{2},\\
 k=1:\;&(q+1)\left(5+7\binom{x}{1}-6\binom{x}{2}\right),\\
 k=2:\;&-33+75\binom{x}{1}+16\binom{x}{2}-9\binom{x}{3}.
\end{aligned}
\]
Summing by the elementary binomial convolution \(\sum_{x+q=n-1}\binom{x}{i}\binom{q+j}{j}=\binom{n+j}{i+j+1}\) and adding the displayed p=0 term gives the exact enlarged score
\[
 \sum F_s=13n+20\binom n2+\binom n3-6\binom n4 .
\]
For \(0\le n\le5\) we have \(6\binom n4\le3\binom n3\) and \(\binom n3\le\binom n2\), so this is at least \(13n+18\binom n2\). Thus every actual retained skeleton contributes nonnegatively even after its actual s-slot clipping, and those with n≥1 strictly positively. Legal all-delayed exterior words exist because the entire roof is a true lower ideal within this retained partition, so the full total is in fact strict. Nonnegativity alone suffices against the original strict majority directions.

### Still unproved

This analytic subgate includes arbitrary genuinely common X/W tails, but not a real common-v exterior that succeeds X and is incomparable with W (there can be genuine later W slots past the first such point). It also does not include the single permitted X-exception Y (an early such Y must follow W). The same clipping argument cannot regard these actual extra late slots as absent. No whole normalized source key is credited.

The independent review confirmed the complete original countercontrol and the same-weight common-tail proof. The older three-order local block has total 36 and deficit 24 with every completion satisfying W before r; a unit is necessary for that block alone. The full-poset countercontrol admits at most (66/151) units for this price. These two constraints only refute requiring that local block to be paid by itself, not any possible full-poset fixed comparison combination. No additional source key is credited.
