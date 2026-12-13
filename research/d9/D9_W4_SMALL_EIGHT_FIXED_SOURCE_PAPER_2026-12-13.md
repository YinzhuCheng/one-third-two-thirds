# Eight small-bank obligations: exact source and the private fork/diamond inequalities

## Exact original obligations and target

Use the pinned Fathi v22 archive `research-session-20261106-0758-fathi-v22-delta9-audit.zip`, SHA-256 `37ba683847007a7fe80a5682d079ccbccce82c1614487d4ebdd9bb672027cc0c`. Source `independent-remaining-audit/small_lemmas/metadata.json`, SHA-256 `bbab5dbdfb130a966aecc6a86e03346df73e388b1478ea54399ec8451c93ddf4`. The family is `small`, formal key is the pair (bank, local row); there is no phase/mode/literal-order normalization across banks. Each key has one original score-vector alias. The 49,461-key paper ledger before this transfer does not contain these eight; none meets the independently matched structured-finite set. These are among the 26 recovered source obligations and are not eight new mathematics results.

| Formal key (bank, row) | Actual label order, strict predecessor masks | Complete alias vector; corresponding original fixed score |
| --- | --- | --- |
| (diamond, s<t) | bstz, (0,1,1,7) | [[-1,0,1],[1,2,1]]; \(S+\Pr(s<t)\) |
| (diamond, t<s) | bstz, (0,1,1,7) | [[-1,0,1],[2,1,1]]; \(S+\Pr(t<s)\) |
| (fork, s<t) | bst, (0,1,1) | [[-1,0,2],[1,2,1]]; \(2S+\Pr(s<t)\) |
| (fork, t<s) | bst, (0,1,1) | [[-1,0,2],[2,1,1]]; \(2S+\Pr(t<s)\) |
| (private_three_fixed_parent, case1) | auvbcdw, (0,1,1,0,8,24,3) | [[5,6,1]]; \(\Pr(d<w)\) |
| (singleton_three_initial, aubvw) | abuvw, (0,0,1,1,1) | [[1,2,1],[3,1,1],[4,3,1]]; \(\Pr(b<u)+\Pr(v<b)+\Pr(w<v)\) |
| (singleton_three_initial, auvbw) | abuvw, (0,0,1,1,1) | [[1,3,1],[4,1,1],[3,2,1]]; \(\Pr(b<v)+\Pr(w<b)+\Pr(v<u)\) |
| (singleton_three_initial, auvwb) | abuvw, (0,0,1,1,1) | [[1,4,1],[3,2,1],[4,3,1]]; \(\Pr(b<w)+\Pr(v<u)+\Pr(w<v)\) |

Normal key JSONL SHA-256 `52eebfd22668eb977feca1b94307522c7a5fac7faaa21a0c7f4583d1dc97cd66`; full alias JSONL SHA-256 `89b4705c19a7520d6c07ad14b5716f99333998bc32660c2d4b2e0fb437eaea0a`. In the source, -1 in a term denotes first letter, not another point.

For the three singleton opening rows, use `D9_FOUR_MINIMA_AND_THREE_LEAF_OPENING.md`, blob `2c5fa6e2c7427212f0b17024120e94e52ee4af36`: the three fixed reverse probabilities sum to more than one. True \(D(u)=D(v)=D(w)=\{a\}\); after deleting \(a\), the prescribed \(b,u,v,w\) are all actual minima. The second original preimage only occurs when the shortened word starts \(b\), paying its adjacent reverse comparison with the same fixed reference. No conclusion about the separately routed abuvw continuation comes from these keys.

For the shared-stopper row use `D9_SHORT_CHAIN_ANALYTIC_CROSSWALK_AND_SHARED_STOPPER.md`, blob `64c47cc4ea82b15a01b2f5d6a01f6a9bd58e241a`, section “Paper proof for the shared stopper”. Its actual \(h_a=0\), \(\min(h_b,h_v,h_w)=0\), and \(h_d=h_w\le5\) are the source's genuine conditions, not after seeing a preferred comparison. The proof is \(\Pr(d<w)>1/3\) and does not cover cases 2 or 3 of the same bank.

## The original two-minimum entrance

The pinned `Boundary_Balance_in_Finite_Posets.pdf`, §4, page 4, states exactly: under the no-balance hypothesis \(a,b\) are the two true minima, \(b\) is chosen with \(S=\Pr(b\text{ first})=\Pr(b<a)<1/3\), and the entire actual private ideal is \(B=P\setminus\uparrow a\). The fork \(b<s,t\) and diamond \(b<s,t<z\) are the only nonchain shapes left; both comparisons \(s<t,t<s\) are separately fixed original events. The fork and diamond rows are not assumed to be signed inverses of one fixed total reference. Their pair of inequalities bounds both directions simultaneously and prevents choosing an orientation per conditioned word. For diamonds the source reports the stronger \(S+R\ge107/140\); actual exclusion only uses \(S+R\ge2/3\) in both directions, which is what the unit-weight proof below provides.

## The elementary inequalities on true exterior words

Fix a genuine outside word of the ideal \(B\). For each mark, its actual upper gap is immediately before its first true outside successor, or at the end if there is none. There are no outside predecessor restrictions because \(B\) is an ideal, and every ordering within a gap must be counted. Write \(p\) for the \(b\) cutoff and \(u\le v\) for the two child cutoffs, without assigning a fixed event to the smaller one. Then \(p\le u\le v\le8\), the last bound because the children are genuinely incomparable and each has degree at most 9. Let \(N,S_b,R_\to\) denote the unnormalized counts of the whole fixed outside fiber, b first, and one fixed actual child direction, respectively.

In the fork, given the gap \(k=0,\ldots,p\) of \(b\), the smaller directional count of the two child orders is \(\binom{u-k+2}{2}\); the larger is \(\binom{u-k+2}{2}+(v-u)(u-k+1)\). To see this, in the larger direction the earlier child has the shorter cutoff, so late placements of the longer-cutoff child contribute the extra rectangle; orders tied in a gap appear once per prescribed direction. At \(k=0\) the sum is \(S_b=(u+1)(v+2)\). The largest possible count of the complement of either fixed direction is at most
\[
\binom{u+3}{3}+(v-u)\binom{u+2}{2}
\]
by extending the true \(p\) to \(u\) in its nonnegative summands. This is at most \(2S_b\): the difference multiplied by \(6/(u+1)\) is \(2u^2+u+18+(6-3u)v\), positive for \(u=0,1\), and for \(u\ge2\) minimized over \(v\le8\) by \(v=8\), where it is \((2u-11)(u-6)\ge0\) for integer \(u\). Thus \(2S_b+R_\to\ge N\) on every true fiber, simultaneously for either fixed direction.

For the diamond fix actual gap \(j\in[0,h_z]\) of its true last mark \(z\). Removing \(z\) gives precisely the fork with caps \(\tilde p=\min(p,j),\ \tilde u=\min(u,j),\ \tilde v=\min(v,j)\); \(z\) returns last in that B-gap. Keep this actual \(j\) as part of the count. Let \(C=\sum_{k=0}^{\tilde p}\binom{\tilde u-k+2}{2}\) and \(A=\sum_{k=0}^{\tilde p}(\tilde u-k+1)\). Then \(N=2C+(\tilde v-\tilde u)A\), \(S_b=(\tilde u+1)(\tilde v+2)\), and the count of the same fixed direction is at least \(C\). The signed unit-weight balance satisfies
\[
3S_b+3R_\to-2N\ge
(\tilde u+1)\left(3(\tilde v+2)-(\tilde v-\tilde u)(\tilde u+2)-\frac{(\tilde u+2)(\tilde u+3)}6\right).
\]
Indeed after the \(S_b\) term, the lower bound is \(-C-2(\tilde v-\tilde u)A\), whose terms are nonpositive, so extend \(\tilde p\) to \(\tilde u\). For \(\tilde u=0\) the bracket is \(\tilde v+5>0\). For \(1\le\tilde u\le\tilde v\le7\) the bracket is nonincreasing in \(\tilde v\), hence bounded by its value at \(\tilde v=7\), namely \((5\tilde u^2-35\tilde u+72)/6>0\) by negative discriminant. At \(\tilde v=8\) the value is \((5\tilde u^2-41\tilde u+78)/6\), with roots \(3,26/5\); slopes and integral cutoffs show its only strictly negative possibilities are \(\tilde u=4,5\). The respective whole lower bounds are \(-5,-2\) per such actual \(j\). Because \(h_z\le9\), only \(j=8,9\) can create any such cost. If it arises, the *same* outside word contains the genuine \(j=7\) slice, with the same \(\tilde u=4\) or 5 and \(\tilde v=7\); its lower bounds are respectively \(10,22\), sufficient to pay both possible copies. The \(j=0\) slice is strictly positive independently. Thus \(\sum_j(3S_b+3R_\to-2N)>0\) on every genuine outside word for either fixed actual direction. No source deadline vectors or signs are audited to prove this inequality.

Summing raw counts over the genuine outside words and dividing by the original total proves both fixed inequalities. For a fork they imply both child-direction probabilities are at least \(1-2S>1/3\). For a diamond the original unit weights give each direction more than \(2/3-S>1/3\). Since the directions sum to one, the fixed actual pair \((s,t)\) is balanced either way. Neither proof uses exact ambient width; all cutoffs come from genuine incomparability degree and the true private ideal. This is the original entrance conclusion, not the stronger reported constant for the old diamond table.
