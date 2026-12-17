# V314 321/r5 and 322/r5: real first c, private chain, and positive Z-rank prefixes

**Scope.** This is an independently reconstructed structured-finite replacement for the first-\(c\) part of two already finite V314 routes. It keeps the original fixed price. It does not upgrade any native key and is not a claim about other first exterior gates.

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
