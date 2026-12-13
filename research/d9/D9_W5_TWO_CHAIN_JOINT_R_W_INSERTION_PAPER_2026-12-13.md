# Width five, pure \(W\): joint reinsertion of the two fixed exterior labels

## Scope and result

Use the same full width-five D9 two-chain gate as the fixed-cutoff paper: true minima \(a,b\), genuine ideal \(\{a,b,u,v,c\}\), \(D(u)=D(v)=\{a\}\), \(D(c)=\{b\}\); every exterior point below the true cutoff of \(c\) is above \(b,u\), and every exterior point is above \(b\) and at least one of \(u,c\). The latter assertions refer to actual predecessor relations, not merely reference order. Fix two actual incomparable exterior labels \(R,W\) with complete predecessor sets
\[
D(R)=\{a,b,u\},\qquad D(W)=\{a,b,u,v\}.
\]
The original reference has \(v<_T R<_T c<_T W\). Thus \(c<R,\ R<v,\ W<c\) are three fixed inverse directions. Write \(B_E=3N_E-Z\), where the event count is under the complete original law. We prove
\[
10 B_{c<R}+B_{R<v}+2 B_{W<c}>0
\tag{A}
\]
under the following true continuation gate: in every retained linear extension \(\theta\) after deleting \(\{a,b,u,v,c,R,W\}\), either its first point is above \(c\), or R can be reinserted after its first point (\(h_R\ge1\)), or W has at most its first two insertion gaps available (\(h_W\le1\)), or at most two retained points precede the first actual c-successor (\(m_0\le2\)), or \(m_0=3\) and \(h_W\le2\). An empty retained word has \(h_W=0\). No unnamed comparison or conditional choice of score is used.

In particular, failure of the gate requires a genuine first retained point \(z\) with \(z\parallel c\), \(R<z\), \(W\parallel z\), followed by a genuine second retained point \(z'\parallel W\), with at least a third retained point before the first actual c-successor. In particular all three points are in the true complement of the strict successor set of c. The complete predecessor set of \(z\) must be either \(\{a,b,u,R\}\) or \(\{a,b,u,v,R\}\). The third possibility \(D(z)=\{a,b,u,v,R,W\}\) has \(h_W=0\) and is covered. The second retained point must be minimal after deleting \(z\) in the genuine retained poset; lack of a source reference to \(z'\) is not a restriction. The source appendix proves this gate for specific original obligations; the statement is not a blanket claim about all pure-W sources.

## Exact slots and common continuous mass

Fix a true retained word \(\theta\). Its two actual insertion upper gaps \(h_R,h_W\) are cut by the first remaining successors, or the terminal gap when a successor is absent. Both lower gaps are zero since the full predecessor sets of R,W are inside the five removed inner names. They are actually incomparable, so both orders in a same-gap insertion occur once each. Define \(m_0,n_0\) as the numbers of retained labels before the first actual c-successor and v-successor, using all retained labels if a cap is terminal. Since c is incomparable to \(a,u,v\) and both R,W, \(m_0\le4\). Also W is incomparable to c and R, giving \(h_W\le7\). This uses true D9 over full P. There is no separate weighting of slots: after choosing a completed exterior word we use its ordered simplex. All such words carry the same normalization \(\int \xi^5\), where \(\xi\) denotes their respective first exterior coordinate and the exterior simplex dimensions agree. True factorial/collision contributions are thus retained.

For slots \(0\le i\le h_R,\ 0\le j\le h_W\), let \(o=[W<R]\) in the completed exterior word. Necessarily \(o=1\) if \(j<i\), \(o=0\) if \(j>i\), and both are used if \(j=i\). The completed ranks counted after its first point are
\[
 r=i+o,\qquad w=j+1-o,\qquad
 m=m_0+[i\le m_0]+[j\le m_0],\qquad
 n=\min\!\left(w,n_0+[i\le n_0]+[j\le n_0]\right).
\tag{B}
\]
These are actual numbers of gaps from the first coordinate to R, W, c's cap and v's cap, respectively. In (B), W itself is a true successor of v, R is not, and both are incomparable to c. In particular \(m\le6\), \(n\le w\), and \(r,w\) are distinct.

If the c-cap is the first coordinate \(\xi\), then \(c<R\) holds everywhere and the contribution to (A) is \(\ge17Z\), irrespective of other comparisons. Otherwise the true u-cap is \(\xi\); hence the first exterior point is above a as well as b, irrespective of whether all later exterior points are above a. With \(z=(V-\xi)/\xi,t=(C-\xi)/\xi\), the normalized inner a,b two-variable density is \((1-a)(1+z-a)(1+t-b)\). The first two moments of a group of \(k\) gaps divided by \(\xi\), under the common exterior normalization, are \(k/5\) and \(k(k+1)/20\); cross moments for nested k and l are \((kl+\min(k,l))/20\). These follow directly by simplex factorial moments with the first gap raised to power 5. In these units define
\[
\begin{aligned}
40 Z&=20/3+8m/3+(2+m)n+\min(n,m),\\
40 G(k)&=20/3+2n+8k/3+nk+\min(n,k),\\
40 L&=(m+2)(n-r)_++(\min(n,m)-r)_+ .
\end{aligned}
\tag{C}
\]
Here \(G(\min(m,r))=N_{c<R}\), \(G(\min(m,w))=N_{c<W}\), and \(L=N_{R<v}\). For G, the normalized c-length averaged over b is \(1/2+\min(C-\xi,R-\xi)/\xi\) or the same expression with W, times \(1/3+z/2\). For L it is \( (z-(R-\xi)/\xi)_+(1/4+t/2)\); taking a true nested gap difference gives the last line of (C). The contribution \(\mathcal Q\) to (A) is exactly
\[
\mathcal Q=30G(\min(m,r))-6G(\min(m,w))-7Z+3L .
\tag{D}
\]

## Structural bounds, without source/poset or cutoff scanning

Since \(G(\min(m,w))\le Z\) and \(L\ge0\), for \(m\le2\) we use \(40\mathcal Q\ge40(30G(0)-13Z)\). With (C), the lower bound is at least
\(17(20/3+2n)-13(16/3+2n+2)=18+8n>0\).
If \(m_0=0\), all non-c-first contributions have \(m\le2\), so this finishes that true split.

For any \(r\ge2\) with \(m\ge2\), use \(40\mathcal Q\ge40(30G(2)-13Z)\). Since \(20/3+16/3=12\) in \(40G(2)\), the last expression is bounded below by
\[
196/3+16n+30\min(n,2)-13\min(n,6)>0.
\]
Indeed \(16n-13\min(n,6)\ge0\). Thus any inserted R in slot \(i\ge2\) is self-paying, and \(r=2\) terms can also be kept inside a group.

For \(m_0\ge1\), retain \(i=0,1\) whenever \(h_R\ge1\). Here \(m\ge r\); at fixed \(n,r,w\) increasing \(m\) in (D) cannot increase the score. Indeed \(G(\min(m,r))=G(r)\) is fixed, \(G(\min(m,w))\) nondecreasing, and \(40(-7\Delta Z+3\Delta L)\le-56/3-4n\) by (C). Therefore for \(j\le4\) use \(m=6\) as a lower bound and for \(j\ge5\) use \(m=5\), the latter since \(m_0\le4\) and \(j>m_0\).

Here is the short slot calculation in full. For \(m\ge r\) and \(k=\min(m,w)\), (D) gives
\[
\begin{split}
40\mathcal Q={}&(340-56m)/3+80r-16k
 +(34+30r-6k-7m)n\\
&+30\min(n,r)-13M
 +3(m+2)(n-r)_++3(M-r)_+,\quad M=\min(n,m).
\end{split}
\tag{E}
\]
We used \(\min(n,k)=M\), since \(n\le w\). For \(j=0\) the three triples \((r,w,n)\) are \((0,1,1),(1,0,0),(2,0,0)\), so (E) at \(m=6\) sums to \(228\), in units \(40\mathcal Q\). For \(j=1\) the three triples are \((0,2,1),(1,2,0),(2,1,0)\) if \(n_0=0\), giving \(158\); if \(n_0\ge1\), they are \((0,2,2),(1,2,2),(2,1,1)\), giving \(266\). These groups include the two same-gap orders.

For \(j\ge2\), \(w=j+1\) in the two terms \(r=0,1\). If \(n_0=0\) their n values are 1 and 0, so (E) gives \((152-114j)/3\), for \(j=2,3,4\) (values \(-76/3,-190/3,-304/3\)); for \(j\ge5\) the sum is \(-60\). Thus any genuine prefix through \(j=h_W\le7\) has lower bound at least \(228+158-190-180=16>0\) if it contains j=1, and \(228\) otherwise.

If \(n_0\ge1\), the two n values are both \(\min(j+1,n_0+1)\ge2\). Adding (E) at \(r=0,1\) yields exactly
\[
(920-112m)/3-32k+(110-12k-8m)n+21-3m-20\min(n,m).
\]
For \(j=2,3,4\) this becomes \(257/3-32(j+1)+(42-12(j+1))n\), with lower bounds \(5/3,-199/3,-493/3\) using \(2\le n\le j+1\). For \(j\ge5\) it becomes \(-34+10n-20\min(n,5)\ge-84\). A prefix through j≥2 has bound at least \(228+266-199/3-493/3-3\cdot84=34/3>0\), because omitting the positive \(5/3\) is safe; with all eight j slots its bound improves to \(13\). Shorter prefixes containing j=0,1 only are already positive. This proves the \(h_R\ge1\) part.

Finally if \(h_R=0,h_W\le1\), only i=0 survives. The j=0 group gives \(200\) in units \(120\mathcal Q\) at \(m=6\); its two triples are \((0,1,1),(1,0,0)\). If j=1 is present, it has \((0,2,n)\) with \(n=1\) or 2, giving \(-110\) or \(-128\) in the same units. Thus the joint contribution is at least \(72/120>0\) in the common simplex scale. If \(h_R=0,\ 1\le m_0\le2\), this last guard extends to all \(h_W\le7\). Only i=0 survives. Apply the same monotonicity in m with \(m=4\) for \(j=0,1,2\), and \(m=3\) for \(j\ge3\). The two j=0 terms have \((r,w,n)=(0,1,1),(1,0,0)\) and total \(448\) in units \(120\mathcal Q\). The single j=1 term, with r=0, w=2, \(n=1\) or 2, has \(120\mathcal Q=20+6n\ge26\). For j=2 it is \(120\mathcal Q=-28-12n\ge-64\) since \(n\le3\). For \(j\ge3\) we have \(r=0,k=3\) at \(m=3\) and (E) gives \(40\mathcal Q=28/3+10(n-\min(n,3))>0\). Thus every prefix has lower bound at least \(410/120\); the actual case \(m_0=0\) was handled before. This extension uses the common price, not a conditional switch to a different score.

For \(h_R=0,m_0=3,h_W\le2\), keep i=0 and use \(m=5\) in all supported j-groups. In units \(40\mathcal Q\), (E) gives \(8+100=108\) in the two true same-gap orders at j=0, and \(-12-2n\ge-16\) at j=1 and \(-28-8n\ge-52\) at j=2, using \(n\le j+1\). Thus all genuine prefixes have lower bound at least 40.

Equation (A) follows by summing all retained words in its stated gate, not by counting any source model or changing any reference comparison.

## A fixed-label corollary for sources

If at most one element of the actual \(K\setminus\{a,b,u,v,c,R,W\}\) is incomparable with the fixed \(W\), then (A) holds. Indeed, only the case where the retained word starts in \(K\) and \(h_R=0,\ h_W\ge2\) needs another argument. In that case its first two labels are incomparable with \(W\), since its full predecessor set is already deleted. The second retained label is not in \(K\), so \(m_0=1\). The enlarged gate applies. The label \(W\) and the comparison directions in this application are fixed by the source reference, not by the retained word.

## What cannot be removed yet

If some retained word starts in true K with a private R successor, followed by a second W-incomparable retained label and at least three retained points before the first c-successor, then \(h_R=0,h_W\ge2,m_0\ge3\). The genuinely unresolved support of this conditional argument is \(m_0=3,h_W\ge3\) or \(m_0=4,h_W\ge2\), in both cases with \(h_R=0\); the preceding inequality does not cover it; an aggregate proof must pay its full capped W tail using other retained words or find a genuinely fixed alternate comparison. A scalable source use must exclude such a first pair in every genuine continuation, not merely in the exposed prefix. The certified source scopes are listed in the appendix.

## Exact whole-poset guardrail for (A)

In zero-based order, take the full strict predecessor masks
\((0,0,1,1,2,7,15,39,39,39)\), with \((a,b,u,v,c,R,W)=(0,1,2,3,4,5,6)\) and all three remaining labels true private successors of R. Use the exact cid357/r1 reference \(0,1,2,3,5,4,8,6,7\), continued by the new label 9. Actual incomparability degrees are \((2,3,3,7,8,3,5,5,5,5)\). The antichain \(\{3,4,7,8,9\}\) and the five chains \((0,2,5,7),(1,4),(3,6),(8),(9)\) give exact width five. In the full extension law, exact \((Z,N_{c<R},N_{R<v},N_{W<c},N_{b<a})=(3240,1008,1440,1080,1080)\), so the fixed score (A) is \(-1080\); \(b<a\) itself is at the balance endpoint, and the final three labels are also actual twins. Thus this is a genuine full-law failure of this auxiliary price with no failure of the 1/3–2/3 target. Counts can be reproduced by the ideal extension recurrence, using the true masks shown. In the frozen canonical naming, the appended label has the same complete predecessor mask as the two preceding 39 labels. Thus the old marked prefix and its literal reference are preserved.

## Exact source applicability, proved without scanning true continuations

In the original two-chain catalog, the marked ideal \(Q\) is a genuine prefix of the canonically numbered full \(K\) after the five fixed names \(a,b,u,v,c\) (raw 0–4). For the following thirteen normalized obligations the fixed \(R\) is raw 5 and \(W\) is raw 6, except that 355/r4 and 356/r4 use raw 7. In each literal reference \(v\prec R\prec c\prec W\). The strict predecessor masks of \(R,W\) are exactly \(7,15\). The source argument in the [first cutoff theorem](D9_W5_FIRST_SUCCESSOR_THREE_COMPARISON_TRANSFER_2026-12-13.md#source-applications-and-scope) forces all true additional \(K\)-points to lie above \(b,u\); it uses the existing genuine \(W\) of mask 15 as a canonical competitor.

Apply the [canonical-prefix promotion of an upward-closed requirement](D9_CANONICAL_PREFIX_LEAST_ROOT_SWAP_THEOREM.md#general-form-of-the-source-step-promote-an-upward-closed-requirement) to the condition of being above the named (W). The explicit competing-mask bounds are as follows. Let \(M\subseteq Q\setminus\{a,b,u,v,c,R,W\}\) consist of the displayed points incomparable with \(W\). If some actual unmarked \(K\)-point is incomparable with \(W\), choose a minimal such point \(X\). No point outside \(Q\) can precede \(X\): any such predecessor cannot be above \(W\), cannot be below \(W\) (the latter has complete predecessor set \(\{a,b,u,v\}\)), and would thus contradict minimality. Also \(c\) does not precede \(X\), and no displayed point above \(W\) can precede it. Its complete predecessor set is therefore contained in \(\{a,b,u,v,R\}\cup M\).

- For 355–356 the four additional raw masks are \(7,15,15,207/239\). For 363 and 368 they are \(7,15,39/47,239\). In both forms \(M\) has one label and it has raw index at most 7. All potential parents of \(X\) are before raw 8, but the possible predecessor mask of \(X\) is at most \(47+128=175\), smaller than the actual mask at raw 8. Put \(X\) at that position, retaining the previous numbering: this is a legitimate full topological numbering and lexicographically smaller, which is impossible.
- For the selected 369–374 references the raw tail is \(7,15,i,j\), where \(i,j\) are actual \(W\)-successors and \(i\ge79\). Here \(M\) is empty and all possible parents of \(X\) are before raw 7. At that place \(X\) has mask at most 47, less than \(i\), the same contradiction.

Thus the real \(K\) after the seven deletions never contains more than one point incomparable with this fixed \(W\). The program only read the source literals, normalized keys, and checked duplicates. Neither this continuation proof nor the sign proof enumerates all possible extensions of the exposed core.

The original phase-0, mode-0 aliases (one-based cid/ref) are \(355/r3,r4;\ 356/r3,r4;\ 363/r1,r2;\ 368/r1,r2;\ 369/r3,r4;\ 370/r3,r4;\ 371/r2;\ 372/r2;\ 373/r3,r4;\ 374/r1\). They give thirteen keys and seventeen aliases, both disjoint from the 125,720-key paper union. Sorted normalized key SHA-256 is \(\texttt{82ee3dae4acc08b2609228e51cb2e9aaf43c92cc1ec96973f884561e39d38a5d}\); full original-alias payload SHA-256 is \(\texttt{c2415fcdae8e57a994fc59f61a166ef9a1a108222601fd5afb27e1c7129b8155}\).

## Six further source obligations: exclude the first offending retained label

For cid353/r4,r5,r6 and cid354/r3,r4,r5 the four additional strict predecessor masks are, respectively, \((7,15,15,79)\) and \((7,15,15,111)\) in raw positions 5–8. Each row uses the literal references \(\texttt{012354678}\), \(\texttt{012354687}\), \(\texttt{012354768}\) in that order. Keep the first displayed \(D(W)=\{a,b,u,v\}\) label after \(c\) in the literal reference (raw 6, 6, 7), and the same actual \(R\) (raw 5). The previous canonical argument again ensures the complete \(K\)-support above \(b,u\).

Failure of (A)'s true geometric gate requires a first retained \(z\in K\) above \(R\) and incomparable with \(W\), with complete predecessor mask 39 or 47: no other retained label can be its predecessor, and \(c,W\) cannot be its predecessors. It is not displayed in these rows. All its actual predecessors are already named by raw position 5, so inserting it immediately before raw position 8 strictly decreases the canonical full mask tuple, since \(39,47<79,111\). This topological insertion is legal and contradicts canonicality. Thus every original continuation obeys the gate. This excludes the whole first-label obstruction, without declaring that the remaining labels are twins.

These six distinct obligations and six aliases have normalized key digest \(\texttt{d9ea0b01fdb0d60a4afb9567563fecd2503b3af6a85c862a811b636facdd16f7}\), full alias payload digest \(\texttt{05c1da2b49a07e401ce77c1fe34dcf93106db1d5a1da4c7f9fe256668c118b6b}\). Together with the first thirteen, the net increase is **19 formal keys and 23 original aliases**, with zero intersection in either ID system with the old accepted union. The joint digests are \(\texttt{be96cc2636eb47f347a35eb568a3a0d892d9bb858216750c06d2031026e9f80e}\) and \(\texttt{eebf532b3e7bc7344b3654c2072a4922a128e25226f5fb7ccd906078902b08bd}\), respectively. All applications use the same analytic comparison and the same original-law moments; the catalog read only identifies the hypotheses and deduplicates the original aliases.
