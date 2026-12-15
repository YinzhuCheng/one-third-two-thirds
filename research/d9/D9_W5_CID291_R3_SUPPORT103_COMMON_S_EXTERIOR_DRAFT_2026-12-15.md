# W5 cid291/r3: a paper score with a genuine 103 roof and an s-supported exterior

**Status:** mathematical subfamily proof, not a catalogue promotion or a complete proof for the original key. Frozen identification supplied for the task: width five, cid291/r3, ord1007, phase 0/mode 0, `records[290].rows[2]`, literal `012354678`. The old proof is recorded at `proofs/d9-w313-q9-support2-audit.md:162` (support 19/111; not used below).

## Statement

Let \(P\) be D9 (each label has at most nine incomparable partners), with uniform linear extensions. Write \(<\) for the true order and \(\prec\) for extension order. Assume the true lower ideal \(K_c=P\setminus U(c)\), where \(U\) is the complete strict successor set, has the full lexicographically least predecessor-mask labeling with the specified first five labels fixed. Its first nine labels are
\[
  (a,b,u,v,c,r,s,p,q),\qquad (0,0,1,1,2,7,7,47,79)
\]
with zero-based mask bits. Assume there is a further true \(K_c\) label \(t\) with complete support mask 103, i.e. \(D(t)=\{a,b,u,r,s\}\). Impose just the following exterior condition:
\[
                        U(c)\subseteq U(s).
\]
Then, for the original fixed score,
\[
 \sum_{\sigma\in\mathcal L(P)}
     \bigl(3[\,c\prec r\,]+3[\,s\prec c\,]-2\bigr)>0 .
\]
In particular the two fixed inverses of the designated literal cannot both have probability below \(1/3\). The argument does not need the separate comparison \( \Pr(b\prec a)<1/3\) or the exact width. Exterior points can be incomparable with \(r\); no external order or rank cap is enumerated.

## True roof constraints

The eight labels \(a,u,v,r,s,p,q,t\) already spend eight incomparable partners of \(c\). Every further \(K_c\) label except \(c\) and \(b\) is incomparable with \(c\), since \(D(c)=\{b\}\). Thus there is at most one more \(K_c\) label \(z\).

If \(z\) waits for neither \(r\) nor \(s\), it cannot wait for \(p,q,t\) by transitivity. No exterior point is its predecessor because \(K_c\) is an ideal. Its mask would be at most 15, and moving it just before \(p\) contradicts full canonical labeling. If \(z\) waits only for \(r\) of the two roots and does not wait for \(v\), its mask is exactly 39 (it then waits for none of \(p,q,t\)). It again preempts \(p\), whose mask is 47. Dually for the other named side, if \(z\) waits only for \(s\) but not \(v\), its mask is 71 and it preempts \(q\), whose mask is 79. Each preemption leaves the true earlier names fixed and is extendible to a full order of \(K_c\), since the complete predecessor set of the moved label is already present. Therefore any \(r\)-only or \(s\)-only roof has to wait for \(v\).

Consequently there are at most two \(r\)-only \(K_c\) roofs, \(p\) and perhaps \(z\); \(q\) follows \(s\) and \(t\) follows both. The only other possible letter between the first \(r\)-successor and the first \(s\)-successor in an \((r,s)\)-erased word with the \(r\) successor first is \(c\). Indeed \(a,b,u,v\) have already appeared, and every exterior letter follows \(s\) by the stated exterior condition. In particular a first \(r\)-successor strictly before the first \(s\)-successor must be one of the \(r\)-only \(K_c\) roofs.

## Exact original score on a held word

Fix a real whole word after erasing \(r,s\). Both can first be inserted after the last of their shared strict predecessors \(a,b,u\). Let \(A,B\) be their actual numbers of consecutive legal holes, with the last legal hole just before the first respective strict successor. These holes have a common left endpoint. The total number of restorations is \(AB+\min(A,B)\), since using the same hole gives both internal orders. In particular we sum over held words with their full restoration counts, not their conditional average scores.

The per-word original score equals \(1-3([r\prec c\prec s]-[s\prec c\prec r])\). When \(A\ge B\), the restoration count for \(r\prec c\prec s\) minus that for \(s\prec c\prec r\) is nonpositive: the common interval cancels, and any surplus can only be an \(r\)-exclusive hole *after* \(c\) with \(s\) before \(c\). These held groups are positive.

When \(A<B\), let \(\rho\) count the \(r\) holes before \(c\) and \(\eta\) count the \(s\)-exclusive holes after \(c\). The same cancellation gives the exact score for this group:
\[
                         A(B+1)-3\rho\eta .
\]
The excess \(B-A\) counts the held letters from the first \(r\)-successor inclusive up to, but not including, the first \(s\)-successor. It is at most three by the true roof constraints. The group is positive if the excess is one: the lower estimate is \(A(A-1)\), and equality could only require \(A=1,\rho=\eta=1\). With \(A=1\), the first \(r\)-successor immediately follows \(L\), the last of \(a,b,u\); no old label \(c\) can lie strictly between \(L\) and that successor, as would be necessary for both indicators to be one.

For excess two, if \(\eta\le1\) the score is at least \(A^2>0\). If \(\eta=2\), \(c\) is strictly before the first \(r\)-successor, so \(\rho\le A-1\) (if all \(r\) holes are after \(c\), \(\rho=0\)). The score is at least \(A^2-3A+6>0\).

Excess three requires both \(r\)-exclusive roofs and \(c\) in the interval. Hence \(\eta\le2\), and for \(A\ge2\) the score is at least \(A(A-2)\ge0\). The only **negative** held group has \(A=1,\rho=1,\eta=2\), meaning the literal layout
\[
             L,\ \text{first }r\text{-only roof},\ c,\
                   \text{second }r\text{-only roof},\
                   \text{first }s\text{-successor}
\]
in consecutive positions. Its \(A,B\) are \(1,4\), so it has five restorations and score \(-1\).

Swap \(c\) left once across the first \(r\)-only roof in that held word. This preserves all true relations: \(b\) is present before this pair, and each roof is in \(K_c\) and incomparable with \(c\) (it cannot be a predecessor of \(c\) either). Its new parameters are \(A=2,B=4,\rho=1,\eta=2\). Thus the distinct image group has ten restorations and score \(+4\). The recipient determines its donor by swapping \(c\) back across the now immediately following first \(r\)-only roof. No recipient is itself negative, and none is used twice. Finally a held word with \(b,c\) as its literal first two entries exists since \(\{b,c\}\) is a lower ideal; it has \(\rho=0\) whenever \(A<B\) and is a positive group not used by the map. This proves strict positivity of the total original score.

## Genuine calibration and boundary

The eleven-point masks \((0,0,1,1,2,7,7,47,79,103,175)\) are a genuine calibration. Full canonical continuation after the five fixed heads is \(7,7,47,79,103,175\): exchanging the two D7 names and then the two roofs preserves the sequence through 103, but changes the final mask from 175 to 335, so the displayed assignment is canonical. Its incomparability degrees are \((2,3,3,6,9,4,5,4,5,5,4)\); its width is four. Original-word counts give \(Z=4135,\ N(c\prec r)=1378,\ N(s\prec c)=2610\), hence score \(3694\). In particular the held word \((0,1,3,2,7,4,10,8,9)\) contributes \(-1\) on five restorations; its genuine recipient \((0,1,3,2,4,7,10,8,9)\) contributes \(+4\) on ten. Neither held word is treated as equally weighted. One can append a five-point ordinal-sum antichain to obtain exact width five without changing the score sign or \(K_c\). The exterior condition is not merely the ordinal-sum case: for example first append a point of complete mask 87, above \(c,s\) but incomparable with \(r\), then put the width-five antichain above everything.

The proof does not cover a \(c\)-successor that can appear before the first true \(s\)-successor while being incomparable with \(s\); it may add additional \(s\)-exclusive holes after \(c\). It also does not cover the case with no genuine mask-103 roof, for which the c-free roof budget can contain two further distinct labels. No older W15 score or archive positivity was used.
