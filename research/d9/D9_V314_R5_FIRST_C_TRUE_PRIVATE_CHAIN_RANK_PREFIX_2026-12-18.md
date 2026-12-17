# V314 321/r5 and 322/r5: real first c, private chain, and positive Z-rank prefixes

**Scope and current status.** This file preserves the independently reconstructed structured-finite predecessor route for the first-\(c\) part of two already finite V314 routes. The final section now gives a **paper** replacement of its 1,152 checks on this branch only. It keeps the original fixed price. It does not upgrade any native key and is not a claim about other first exterior gates.

Take a true nine-label ideal of the complete poset, in physical order \((a,b,u,v,c,R,S,T,Z)\), with complete zero-based predecessor masks
\[
 (0,0,1,1,2,7,13,15,M),\qquad M=39\text{ or }47.
\]
Keep the true private chain \(P\setminus\uparrow a=\{b<c\}\), with \(\uparrow a=\{y:a\le y\}\); all actual exterior labels genuinely wait for \(a\). Fix one complete actual exterior word after deleting the head. Its first label must genuinely wait for \(c\), so \(a,b,c\) are in hole 0. In the original D9 law define the fixed word score
\[
J=3[R\prec c]+3[Z\prec S]+6[T\prec Z]-4.
\]
This equals the original \(\delta(Rc)+\delta(ZS)+2\delta(TZ)\) with \(\delta(XY)=3[X\prec Y]-1\); the computations take unnormalized sums. No strict \(b\)-minority assumption is needed for this fixed-word positive-prefix result.

For each admissible \(k_*\), take all genuine restorations with at most \(k_*\) ordinary exterior labels before real \(Z\). The total of their original scores is at least **30**. In particular the sum over the complete fixed exterior word is strictly positive. The cutoff \(h_X\) is the number of ordinary exterior labels that can precede \(X\) when only its actual relation with that exterior word is read; the head's complete relations are imposed separately. The index \(\operatorname{pos}(Z)\) among exterior holes is not a conditioned probability.

## The two leaves early: the actual zero and positive Z ranks

Put \(s=h_S\le4\), \(t=h_T\le5\), by the real D9 budgets. In a positive \(Z\) rank \(k\le t\) write \(A=k,\ B=t-k+1,\ C=\min(s,k),\ D=(s-k+1)_+\); these are the positive holes for \(T\) before and after \(Z\), and for \(S\) on the two sides. In the common early \(R\) case, sort the first-hole memberships of \((S,T)\) as (both early, only \(S\), only \(T\), neither). The actual first-hole \((N,N(Rc))\) are \((312,126),(91,35),(87,33),(40,14)\). In the late \(R\) case, \(1\le i\le\min(h_R,k)\), they are \((76,0),(30,0),(28,0),(20,0)\); \(R\) splits one hole before \(Z\), giving \(A'=k+1,\ C_i=C+[i\le s]\). These small head coefficients follow by taking available labels in the displayed true ideal, holding each stated membership; for two eligible labels on the same side with \(x,y\) nested slots, restore them in \(xy+\min(x,y)\) ways. The early \(R\) score and the score per actual late \(R\) hole are
\[
\begin{aligned}
E={}&1002+287A-259B+273C+534D+122(AC+\min(A,C))+242AD-118BC+2(BD+\min(B,D)),\\
H_i={}&152+60A'-120B+56C_i+140D+40(A'C_i+\min(A',C_i))+100A'D-80BC_i-20(BD+\min(B,D)).
\end{aligned}
\]
Both decrease with \(B\), so \(B\le6-k\) gives the lower bound. If \(s<k\), substituting \(D=0\) gives \(546k-552+(240k-313)s\) and \(180k-508+(120k-344)C_i\). For \(k=2,\ s=0,1\), the total is at least \(244,99\) respectively; for \(k=1,\ s=0\), the early layer owes at most 6 and the only possible late layer at most 328. For \(k\ge3\), each layer is positive. If \(s\ge k\), set \(C=k,\ C_i=k+1\), and use monotonicity in \(D\) to take \(D=1\). At \(k=1\) the early and late lower amounts are \(709,-556\), giving at least 153 in total. At \(k=2\) they are \(1902,-120\), leaving a positive total; at \(k\ge3\), even \(D=0\) is positive per layer. If \(k>t\), the true \(TZ\) hit alone gives at least 2 per word.

At rank 0 with \(v\prec Z\), the four real roof memberships give exactly
\[
1965+732s-234t+24(st+\min(s,t))\ \ge\ 795+876s.
\]
The extra \(Z\prec v\) rank-0 two-early recovery possible only for head 39 is nonnegative: \(R\prec Z\prec v\prec S,T\); fixed remaining roof order and the three possible orders of \(a,b,u\) give exactly six \(c\)-positions before \(R\) of score \(-1\), and at least three after \(R\) of score 2. This accounts for the remaining two-early words only once.

## At least one late leaf: real R-prefix minima

Hold the actual holes \((\alpha,\beta,i,k)\) of \(u,v,R,Z\), and hold the genuine positive-hole order when any coincide. The first hole has \(m=6\) head restorations if exactly one leaf is late and \(R\) is late; \(m=3\) if both leaves and \(R\) are late. Neither group can hit \(Rc\), so put \(\eta=0\). If \(R\) is in hole 0, \(u\) is early and \(v\) is late, and there are \(m=9\) restorations, 3 hitting \(Rc\); put \(\eta=1\), the mean score contribution from \(Rc\) over those 9.

Let \(j=\max(\alpha,\beta)\), the hole of the actual later leaf and thus the common release of the roofs. If \(Z\) is ordered before that release, take \(A=C=0,\ B=t-j+1,\ D=s-j+1\). Otherwise with \(\epsilon=[R\text{ follows the release leaf}]\), use the actual split hole
\[
 A=\min(k,t)-j+1+\epsilon[i\le t],\quad B=(t-k+1)_+,\quad
 C=\min(k,s)-j+1+\epsilon[i\le s],\quad D=(s-k+1)_+.
\]
These formulas are for admissible roof releases, \(j\le\min(s,t)\). The total for the fixed recovery skeleton is
\[
 m\{(2+\eta)(AC+\min(A,C))+(5+\eta)AD+(-4+\eta)BC+(-1+\eta)(BD+\min(B,D))\}.
\]
The two minimum terms are the additional legitimate same-hole order. The 39 head allows \(Z\prec v\); the 47 head retains the actual \(v\prec Z\) condition. If \(k>t\) keep the earlier per-word bound. If \(1\le k\le t\), extend \(t\) to 5 as a lower bound: any added \(T\) hole lies after \(Z\), and both associated coefficients \(-4+\eta,-1+\eta\) are nonpositive. The mathematical bounding computation therefore has a fixed small domain, not a scan of all true deadline vectors.

Generate \(s=1,\ldots,4,\ k=1,\ldots,5,\ \alpha=0,\ldots,\min(s,k),\ \beta=0,\ldots,s\), excluding \((\alpha,\beta)=(0,0)\), and also exclude \(\beta>k\) for head 47. For each input sweep \(i=\alpha,\ldots,k\). Within a positive hole, keep each actual order consistent with the displayed true predecessors of \(u,v,R,Z\). Sum those scores at each \(i\) before forming prefix sums in \(i\). Retain the minimum of these prefix sums and 0; \(R\)'s actual deadline only takes a true prefix of this sequence. Group the resulting debit bounds by \(s\), with the columns in order \(u\)-only-late, \(v\)-only-late, both late:

| \(s\) | M39 debits | M47 debits |
|---:|---:|---:|
| 1 | \(336,585,447\) | \(336,549,429\) |
| 2 | \(546,1035,1089\) | \(546,873,993\) |
| 3 | \(252,855,1101\) | \(252,423,807\) |
| 4 | \(102,1008,1098\) | \(102,150,444\) |

Independent reconstruction by actual roof reinsertion gives the same table. It uses **1,152** initial-segment tests, **585** for one late leaf (170 inputs) and **567** for both (215 inputs). For the 39 head these split as \(305,294\); for the 47 head, \(280,273\). They are counts of real partial-sum checks, not counts of the exterior words, comparable pairs or prior certificate nodes.

At rank 0 there can be a late leaf only for head 39, with real \(R,Z\) early and \(v\) late; the 12 zero-hole restorations include 6 hitting \(Rc\), and both roofs are after \(Z\), so this contribution is nonnegative. With \(s=0\), both leaves are early and ranks 0–1 jointly leave at least \(795-334=461\), with higher ranks separately positive. With \(s\ge1\), the two-early positive-rank amounts are nonnegative. For all three real late-leaf types, pay the whole debit once from the two-early rank-0 amount \(795+876s\). Only the 39 head with \(s=2\) needs the independent two-early rank-1 amount 153 as well; that rank is included in every nonzero-rank prefix, so the same genuine rank-0 donor is never reused. This worst case gives \(795+2\cdot876+153-(546+1035+1089)=30\). The prefix consisting of rank 0 alone is already positive.

Two real negative rank layers show why a separate bound on each rank would fail. On head 39 add absolute exterior masks \((27,607,367,367,2431)\) and keep the complete exterior order \(9,10,11,12,13\) (zero-based labels in the full roster); the true width-four D9 model has \((N,N(ba))=(106875,35595)\). The only-\(u\)-late groups at ranks 1,2 each have 144 restorations of total \(-144\). On head 47 add \((23,95,383,383,1407)\) and keep the same named order; the true width-five D9 model has \((N,N(ba))=(189576,62964)\), and the only-\(v\)-late groups at ranks 1,2 are \((354,-273),(249,-231)\). Neither is a counterexample to the complete original score or the cumulative assertion.

## Original reference binding and replacement scope

The source is [the V314 two-chain structured-grade acceptance](https://github.com/YinzhuCheng/one-third-two-thirds/blob/b778e692b9606d2ce5201e7021edbd20b77504d1/research/d9/D9_TWO_CHAIN_ARCHIVE_STRUCTURED_GRADE_RECONCILIATION.md#L9-L18). These are separate phase 0/mode 0 `two_chain` keys, each with one original alias; both original words are `012345687`. Exact original identities are M39 cid321/r5 (ord1109, V314 new native bind 106, colex `[[8,1],[17,1],[18,2]]`) and M47 cid322/r5 (ord1116, bind 110, colex `[[8,1],[16,1],[17,2]]`). The old 84 and 66 actual-deadline flags are part of the original V314 key bindings, not counts of this prefix check. The older common 3,822-node flow (with 1,345 nonzero edges in that certificate) need not be invoked on this first-\(c\) branch; its node/edge counts and the alternate-input counts 2,426 or 3,202 are not comparable to the number of prefix checks. Other first gates retain their proof routes. Both reference bindings were already admitted as F in both widths, and no P/F/U coverage numerator changes here.

## Paper replacement of the first-\(c\) 1,152-check initial-segment kernel

For the **same two true private-chain heads, first \(c\) gate, and original score** as above, the following short sums supersede the entire preceding fixed finite kernel for this gate. The earlier 1,152 initial-segment checks remain only a historical reproducibility and audit record. Independent audit verified the new paper inequalities without scanning the head cutoff vectors or the original flow. **Every actual \(Z\)-rank prefix now has original total at least 461**, and ranks \(k\ge3\) alone are strictly positive. No native key grade changes: this is only the first-\(c\) branch, not any other original first gate.

### Zero rank and the true before/after split for \(T\)

Write \(s=h_S,\ t=h_T\). In rank 0, take both leaves early and split the fixed first-hole moments by (both roofs early, only \(T\) early, only \(S\) early, both late). The four original moment coefficients are
\[
 (2013,750,-216,36)\quad(M=39),\qquad (1965,732,-234,24)\quad(M=47)
\]
with multipliers \(1,s,t,st+\min(s,t)\); these retain the extra legal same-hole order. The M39 rank-0 subset with \(v\) late has \(R,Z\) early and both roofs after \(Z\); its 12 fixed early orders contain six \(Rc\) hits, so its total contribution per such true late layout is \(3\cdot6-12=6\ge0\). For \(s\le 5\) both moment sums are nonincreasing in \(t\); putting \(t=5\) gives a common lower bound. In particular rank 0 is at least \(933+930s\) for M39 and \(795+876s\) for M47.

For fixed true \(T\)-deleted recovery, write \(\gamma=3[R\prec c]+3[Z\prec S]-4\). If \(T\) is allowed in the actual \(Z\) hole, split that hole into legal positions before and after \(Z\): if their counts are \(m_<,m_>\), its score is \(m_<(\gamma+6)+m_>\gamma\). It is possible that \(m_<=0\), for example if \(Z\) actually precedes the common release leaf \(v\). When \(k>t\), every genuine word hits \(TZ\), so its score is at least 2 and there is nothing to pay. For \(1\le k\le t\), enlarging \(t\) to 5 adds only \(Z\)-after \(T\) holes. In late-leaf groups \(R\) late gives nonpositive scores in these new holes; \(R\) early averages exactly one point from \(Rc\) in the nine-order group and still gives a nonpositive net score in such holes. The M39 \(Z\prec v\) additional early-\(R\) group is again nonnegative at rank 0 and gives zero for the newly added late holes at positive rank. For the two-early formulas \(E,H_i\) already displayed, the only altered variable is \(B\), and their \(B\)-increments are nonpositive: for \(E\) the increment is at most \(-259-118C+2(D+1)<0\), and for \(H_i\) all \(B\)-increments are negative. Thus the genuine score is bounded below by using \(t=5\) in the following estimates.

### One short sum for all late-leaf debits

Put \(d=\min(s,k)\), \(B=6-k\), \(D=(s-k+1)_+\), \(P_j=3j(j+5)/2\), and write \(x_-=\max(0,-x)\). For roofs released by the later actual leaf, \(A,C\) are the \(T,S\) legal holes before \(Z\), with \(A\ge C\). A fixed early \(R\) layout (mean per early restoration) or a late \(R\) layout (score per early restoration) has respectively
\[
 G(A,C)=3C(A+1-B)+6AD,\qquad
 F(A,C)=2C(A+1)-4BC+5AD-BD-\min(B,D).
\]
This is the earlier true-hole product after substituting \(\min(A,C)=C\); the last minimum keeps the genuine ordering of the roofs when both use the same post-\(Z\) hole. For \(1\le j\le d\) take \(A=k-j+1,\ C=d-j+1\) before splitting a hole by \(R\). With \(Z\) after the release leaf the entire debit is bounded by the sum over \(j\) of
\[
 9G(A,C)_-+P_jF(A,C)_-
 +6(j+2)\bigl(CF(A+1,C+1)_-+(k-d)F(A+1,C)_-\bigr).
\]
The terms count disjoint genuine positions of \(R\):
- For \(R\) early there are nine first-hole orders and the later leaf is \(v\).
- For \(R\) late but before the release leaf (again \(v\)), at hole \(1\le i\le j\) there are six first-hole orders with \(u\) early and \(3i\) with \(u\) late; \(\sum_i(6+3i)=P_j\) includes \(u\prec R\) in a shared hole.
- For \(R\) after the release leaf there are twelve first-hole orders with only one late leaf and \(6j\) with both late leaves, counting both true leaf orders when they share a hole. There are at most \(C\) positions splitting both roof windows before \(Z\), and \(k-d\) splitting only \(T\)'s window. Enlarging the allowed \(R\) initial segment separately for these negative parts is only a bound, and does not reuse any positive score as a donor.

The M39 head additionally permits \(Z\prec v\). When \(R\) is late, its extra debit is at most
\[
 P_k\sum_{j=k}^{\min(s,4)}
 \bigl((6-j)(s-j+1)+\min(6-j,s-j+1)\bigr).
\]
The bound \(j\le4\) uses real \(v\)'s five head-internal incomparable labels in M39, so still holds when only \(S\)'s degree is enlarged. Here both roofs follow \(Z\). At \(j=k\) this last sum counts only \(Z\prec v\) in their true shared hole, and the earlier sum counts its distinct \(v\prec Z\) order. The early-\(R\) group with \(Z\prec v\) has zero score at such positive ranks. The two bounded short sums give the following arithmetic; the M39 extra term can be used as a bound on both heads without charging it twice.

| Actual \(s\) | \(k=1\) | \(k=2\) | \(k=3\) | \(k=4\) | \(k=5\) |
|---:|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 1 | 666 | 549 | 180 | 0 | 0 |
| 2 | 675 | 1,356 | 774 | 0 | 0 |
| 3 | 747 | 1,020 | 759 | 72 | 0 |
| 4 | 846 | 963 | 612 | 270 | 0 |
| 5 (ten-degree boundary only) | 945 | 1,050 | 828 | 324 | 0 |

### Pay with the two-early score at the same rank where possible

The first-hole counts and \(E,H_i\) previously displayed are literal true-order identities, not parameter checks. With \(t=5,\ s<k\) their closed lower forms are \(546k-552+(240k-313)s\) and \(180k-508+(120k-344)C_i\), respectively, where \(C_i=s+[i\le s]\). With \(s\ge k\), set \(C=k,\ C_i=k+1\) and use increasing dependence on \(D\). For \(k=1\) the early-\(R\) expression is \(-79+788s\), and the one possible late-\(R\) expression is \(-776+220s\). This gives the safe aggregate \(153+786(s-1)\) for \(s\ge1\), whether or not the late hole is present. For \(k=2,\ s\ge2\), early \(R\) gives at least 1,902 and each of two possible late holes at least \(-120\). For \(k\ge3\), the early layer is at least 1,086 and the late ones nonnegative, including \(D=0\).

These estimates give the following two-early bounds before paying the preceding table: at rank 1 use \(-334\) for \(s=0\), 153 for \(s=1\), and \(153+786(s-1)\) for \(s\ge2\). At rank 2 use 244, 99 and 1,662 in those three cases. At ranks \(3\le k\le t\), use 1,086 in all cases. For D9 \(s\le4\):
- If \(s=0\), only the first-rank deficit at most 334 needs the true rank-0 reserve at least 795, leaving at least **461**.
- If \(s=1\), rank 1 and rank 2 owe at most 513 and 450, paid together once from a true rank-0 reserve at least 1,671, leaving 708.
- If \(s\ge2\), ranks 1 and 2 are each positive using their own two-early terms; specifically for \(s=2\) they leave at least 264 and 306. The previous conservative cross-rank borrowing for the \(s=2\) column is gone.
- Every actual rank at least 3 is independently positive: through \(t\) the displayed lower amount is at least \(1086-774=312\), and after \(t\) all restored words hit \(TZ\).

The M47 head with full exterior masks \((95,607,1919,3967,8063)\) is true width four, maximum degree nine, and \((N,N(ba))=(4218,1358)\), so it is strict \(b\)-minority. Its actual three rank totals are \((795,-334,244)\): the first nonzero-rank prefix attains **461**. The corresponding M39 scores are \((933,-334,244)\). These are full original signed counts on the actual exterior word, not averages of differently weighted suffixes.

### Only \(S\) at degree ten does not imply an actual larger \(S\) window

For both heads append true masks \((19,607,1919,3967,8063,959,17343,50111,115647)\) and fix the actual exterior order \(9,10,\ldots,17\). The resulting true width-four models each have only \(S\) of degree ten. The last four exterior labels form an actual chain; they wait for all head labels except \(S\), and occur here after the true cutoff of \(S\). The actual \(h_S\) remains 1, not 5. At rank 2 both have comparison counts \((N,N(Rc),N(ZS),N(TZ))=(2919,488,0,1627)\), giving \(J_2=-450\); the complete rank totals are \((1935,-513,-450)\) and \((1671,-459,-450)\). Thus this is a countercontrol to **individual-rank** positivity if only actual degree ten is assumed. Neither complete model is strict \(b\)-minority: their original counts \((N,N(ba))\) are \((363489,134274)\) and \((344673,126350)\).

If instead \(S\) is uniquely allowed degree ten **and \(h_S=5\) on the held actual exterior word**, the \(s=5\) row proves each actual rank positive, using the same early/late inequalities. Appending \((19,543,1855,3903,7999)\) gives an actual \(h_S=5\) example with \(J_2=7740\) for both heads. The distinction is the real first successor position of \(S\), not the unspent total of incomparable labels. Independent exact-head and original-extension reconstructions corroborate both boundaries, but are not used for the paper positivity proof.
