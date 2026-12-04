# Three original comparisons for a two-element minority-private chain

## Abstract and reading guide

For three exact original degree-nine certificates (#737, #727, #728), we replace the exterior-cutoff sign checks by one argument for the original three fixed comparisons. The conclusion is
\[
\Pr(v<u)+\Pr(c<v)+\Pr(x<c)\ge1.
\]
The three directions and their three unit weights are unchanged. This excludes the strict two-thirds reference order for these rows: all three reverse directions cannot simultaneously have probability less than \(1/3\). It does not prove every row of the two-point minority-private branch or all of D9.

1. **Localize the true exterior.** The private marker \(c\) already has six genuine marked incomparables, so at most three actual exterior points can precede its first successor. On each such true exterior order, count exactly the original placements of \(b<c\). There is no resampling of an exterior or of a marked restriction.
2. **Pay only the real deficits.** If one of those exterior points truly needs \(x\), use a direct matching within the same exterior. In the sharp three-hole pattern the deficit is 17; the donor pays 15 from two leaf orders with \(v<x\), and 3 from a third actual order with \(x<v\). These three labeled restoration sets are disjoint. When no hole needs \(x\), a scalar late-gap formula gives a two-endpoint inequality. The roofs never need \(v\); the valid roof-before-\(v\) orders are retained.
3. **Transfer the real roof orders.** In #727/#728 the two roofs have the same marked downset but different exterior behavior is allowed. Split by their actual order and adjoin only the edge that every word in that group already satisfies. Every labeled word survives exactly once in its group, and the marked shape becomes #737 without changing the original bank or \(c\)'s exterior cutoff.

**Proof grade and limits.** The finite arithmetic is the transparent early-rank arithmetic of at most five base words per early set, with up to three named insertions and explicit scalar endpoint values. It is not a new scan of the original certificate's exterior-cutoff profiles, and it is not arithmetic-free. Source identification and checksum are recorded separately from the proof.

## 1. Original source and proof contract

Source: Fathi v22, verification/degree_nine/two_chain/length_two_certificates.json. Number rows from zero in the literal file; the archival digest is recorded in §8. In labels \((a,b,u,v,c,x,p,q)\), the three exact rows considered here are:

| Row | Marked predecessor masks | Original reference | Scope flag | Literal bank |
|---|---|---|---:|---|
| 737 | (0,0,1,1,2,7,39,103) | 01234567 | 0 (full) | [[3,1],[6,1],[8,1]] |
| 727 | (0,0,1,1,2,7,39,39) | 01234576 | 0 (full) | [[3,1],[6,1],[8,1]] |
| 728 | (0,0,1,1,2,7,39,39) | 01234567 | 0 (full) | [[3,1],[6,1],[8,1]] |

The source enumerates incomparable pairs in upper-label/lower-label index order, then orients them against the listed reference. In all three rows this gives exactly \([v<u]+[c<v]+[x<c]\), with all three weights one. In particular #737 is not a terminal-only source row. Its marked order has \(x<p<q\) and \(a,b,u<x\); no element of that chain requires \(v\). In #727 and #728 the two roofs \(p,q\) are genuinely incomparable and both have the true strict marked downset \(\{a,b,u,x\}\). The marked graph, not just the relative reference positions, matters.

The ambient assumptions are the actual source entry: \(\Delta(P)\le9\); actual minimum labels \(a,b\) with a two-element minority-private chain \(b<c\); the indicated \(Q\) is a real marked ideal; each unmarked point lies above \(a\) and at least one of \(b,u,v\). This last condition follows from the native two-pure-leaf entry of the opposite private ideal. The proofs below sign the same three-direction bank for every full actual exterior order; they do not need to continue assuming that the frequency of b-first remains below \(1/3\) after conditioning. The signed assertion is
\[
 \Pr(v<u)+\Pr(c<v)+\Pr(x<c)\ \ge 1.
\]

## 2. Common exact count for the chain roof #737

Fix the actual relative order \(E\) of \(P\setminus Q\). Let \(h\) be the number of its actual initial points before the first actual successor of \(c\) (all of \(E\) if there is no such successor). Since \(c\) has six genuine marked incomparables, \(0\le h\le3\). The initial actual holes, denoted \(e,f,g\) as needed, together with \(Q\) form an actual ideal. Any exterior predecessor of a hole must be earlier in the fixed \(E\) and thus is an earlier hole. Their fixed chronological order and placement before the remaining \(E'\) are properties of this conditioned word set, not artificial comparabilities in \(P\). If \(E'\) is nonempty, its first point is truly above \(c\); if \(E'\) is empty the first marked gap means the entire tape. This is enough to force both \(b,c\) before the first \(E'\). For \(h=1,2\), the proof does not assume all later points of \(E'\) compare to \(c\).

Delete only \(b,c\) temporarily, keeping every other actual label and the complete actual exterior. When \(k\) marked labels occur before the first \(E'\) member, their two original restoration slots satisfy
\[
 0\le i_b\le i_c\le k,\qquad i_b\le B,
\]
where \(B\) is the slot before the first genuinely b-dependent remaining marked point, or \(k\) if there is none. For \(g_i=\min(B,i)+1\), put \(G(r)=\sum_{i<r}g_i\) and \(N=G(k+1)\). If \(x,v\) have actual ranks \(r_x,r_v\) in that gap, then the integer excess of original hits over the number of restored words is
\[
 C=\mathbf 1[v<u]N+G(r_v)-G(r_x).
\]
When \(x\) is late, use \(G(r_x)=N\). If \(v\) is late, \(c<v\) occurs pointwise; if \(v\) is early and \(u\) late, \(v<u\) occurs pointwise. Consequently both real leaves may be kept early for the remaining signed grouping without claiming that either leaf is needed by a roof.

## 3. An actual hole awaits x

This case occurs only for \(h\ge1\). Then \(x\) is early. There are at most two of the true holes before \(x\), necessarily an initial segment of their existing chronological order. Both original roofs truly await \(x\). Fix the set of genuine early spectators and the complete genuine late suffix.

If no hole precedes \(x\), \(x\) is the first spectator. The two legal placements putting both leaves before \(x\) have combined \(N_3-11>0\), where \(N_3=4k-2\). Every other v-slot is after \(x\), hence has nonnegative excess.

If just \(e\) precedes \(x\), use the original ranks before \(x\). For e's actual extra root set in order \(b,u,v,bu,bv,uv,buv\), the sums over placements with v before \(x\), at the minimal two-hole length \(k=6\), are \(16,-1,17,0,12,4,3\). To obtain them, insert the two leaves in the actual slots before the word \(e,x\), restricting each leaf before any spectator that genuinely needs it, and use both labeled orders in a tied slot. Then evaluate \(G\) with the true first b gate. If there are three holes, the extra after-\(x\) label increases \(N\) in the zero-slot v-before-u word by at least one while leaving its early rank differences unchanged, so this subgroup is nonnegative. If there are just two holes, the at-most-one-unit debt is paid by the unique order moving \(e\) immediately after \(x\) in the same late suffix and same early spectator set. Its zero-slot pair alone has at least 11. No other case borrows from that two-hole donor.

If \(e,f\) both precede \(x\), \(g\) truly follows \(x\). This is a three-hole case; neither \(e\) nor \(f\) can truly require \(x,p,q\). At minimal \(k=7\), sum over the v-before-x positions in the real prefix \(e,f,x\). Using the same finite rank recipe with possible spectator slots 0,1,2 gives the following minima across the actual second-root set for each first-root set:
\[
\begin{array}{c|rrrrrrr}
e\text{ roots}&b&u&v&bu&bv&uv&buv\\
\min\ \text{original excess}&2&-17&12&-10&8&-1&-1
\end{array}
\]
For the thin \(u,u\) case the four distinct reduced words after \(a\) are
\[
 uv e f x g,\quad vu e f x g,\quad u e v f x g,\quad u e f v x g
\]
with actual excesses \(-15,15,-11,-6\). More after-\(x\) spectators do not reduce these sums; extra v-after-x placements are nonnegative.

To pay the debt 17, map a source spectator order \(e,f,x,S\) to \(x,e,f,S\), fixing the early spectator set, the entire true late suffix, the true exterior tape, and all relative orders in \(S\). This is a real legal move: \(e,f\) do not require \(x\) or anything after it in the source tape, no old marked point requires an outside hole because \(Q\) is an ideal, and the original \(e,f,g\) chronology remains unchanged. Each donor has a unique inverse, obtained by moving just its immediate next two spectators \(e,f\) before \(x\). The zero- and one-earlier-hole source groups do not borrow from these donors.

The donor's two true zero-slot words (both have \(v<x\)) pay \(N_3-11\ge15\). The **distinct** donor word \(a,u,x,v,e,f,S\) is valid because \(x\) does not need \(v\), and placing \(v\) ahead of the following spectators satisfies any of their true \(v\)-requirements. It pays \(G(4)-G(3)=3\); all its actual restorations have \(x<v\) and hence are disjoint from the +15. Therefore the real injective donor has at least \(18>17\). This is one fixed exterior argument, not a rescored selection of comparison pairs.

## 4. No actual hole awaits x: scalar bound across the true q-window

Every actual hole then misses \(x,p,q\). The three genuine exterior caps against \(E'\) satisfy
\[
 h_x,h_p,h_q\le 7-h
\]
because each of \(x,p,q\) has marked incomparable degree two in \(Q\) and the actual \(h\) holes miss it. They are three actual caps, not one artificially common cap.

For each genuine late exterior gap \(r\) of \(q\), the actual late \(p\) gaps are \(j=1,\ldots,Z=\min(h_p,r)\), with the only true named order \(p\) then \(q\) if they tie. At each such real \(p,q\) placement, \(x\) has exactly \(L_j=\min(h_x,j)\) late slots before \(p\). Both possible x statuses keep the actual original suffix. Let \((A_0,A_1,D_p,D_q)\) be the early hit-excess sums when the early set of \(x,p,q\) is respectively \(\emptyset,x,xp,xpq\). The actual late-\(q\) subtotal and early-\(q\) subtotal are exactly
\[
 D_p+\sum_{j=1}^{Z}(A_1+A_0 L_j),\qquad D_q .
\]
All the \(A_0\) coefficients or lower bounds below are negative. Therefore \(L_j\le j\) gives a valid lower bound, and the decreasing increments \(A_1+A_0j\) imply the lower partial sum is minimized at \(Z=0\) or \(r\). A per-\(r\) lower bound is thus
\[
 F_r=D_p+\min\{0,rA_1+A_0r(r+1)/2\}.
\]
The \(\min\) expression is nonincreasing in \(r\): after the partial sum first turns negative, the subsequent increments are still negative. Consequently \(F_r\) has at most one change from nonnegative to negative sign, and the cumulative lower bound \(D_q+\sum_{r=1}^{h_q}F_r\) is minimized at \(h_q=0\) or \(7-h\).

### Reproducible early rank arithmetic

This calculation does not enumerate actual exterior cap profiles. It uses only the following original early words, written after \(a\) and first deleting the genuine holes:
\[
 uv,vu;\quad uvx,vux,uxv;\quad
 uvxp,vuxp,uxvp,uxpv;\quad
 uvxpq,vuxpq,uxvpq,uxpvq,uxpqv .
\]
For an early word, insert the named holes in their actual order into base slots following their true root requirements, placing holes in their original order at equal slots. Old rank \(r\) is shifted once for each inserted hole in a slot strictly before it. Each hole has its own true b-dependence when finding \(B\). One may remove a root already required by an earlier hole from a later hole's counting constraints because the original conditioned chronology already places the root before both. This is not a new physical relation, and does not move the earliest actual b gate. The scalar primitive is
\[
 G_B(r)=
 \begin{cases}
 r(r+1)/2,&r\le B+1,\\
 (B+1)(B+2)/2+(r-B-1)(B+1),&r>B+1.
 \end{cases}
\]
Applying the exact signed formula to those rank patterns produces the coefficients below. Retaining \(uxpv,uxpvq,uxpqv\) is essential: these are legal roof-before-v configurations, not synthetic exceptions to a true edge.

For \(h=0\) the coefficient row is \((-1,6,16,29)\); the truncated term in \(F_r\) vanishes for \(r=1,\ldots,7\).

For \(h=1\), the coefficients and the endpoint with \(h_q=6\) are:

| Root set of e | A0 | A1 | Dp | Dq | Complete lower endpoint at 6 |
|---|---:|---:|---:|---:|---:|
| b | −2 | 28 | 89 | 190 | 724 |
| u | −11 | 14 | 69 | 163 | 252 |
| v | −3 | 17 | 51 | 102 | 408 |
| bu | −8 | 15 | 67 | 157 | 413 |
| bv | −2 | 15 | 46 | 94 | 370 |
| uv | −6 | 9 | 38 | 84 | 162 |
| buv | −5 | 9 | 37 | 82 | 206 |

For \(h=2\), first-root classes other than u use componentwise lower coefficients over their effective second-root possibilities. These remain valid because the true coefficient multipliers in the exact formula are nonnegative. The four u cases must retain their linked coefficients:

| First root set, or u and added f roots | A0 | A1 | Dp | Dq | Complete lower endpoint at 5 |
|---|---:|---:|---:|---:|---:|
| b | −16 | 39 | 167 | 417 | 1203 |
| v | −9 | 33 | 126 | 292 | 922 |
| bu | −18 | 12 | 103 | 300 | 365 |
| bv | −6 | 27 | 106 | 252 | 782 |
| uv | −12 | 12 | 77 | 205 | 350 |
| buv | −9 | 12 | 73 | 195 | 422 |
| u; ∅ | −29 | 22 | 189 | 550 | 810 |
| u; b | −25 | 24 | 188 | 545 | 970 |
| u; v | −23 | 6 | 103 | 311 | 111 |
| u; bv | −21 | 7 | 103 | 310 | 195 |

For \(h=3\), each of the \(3-|D|\) roots not already required by first-hole set \(D\) can first be required by f, first by g, or never. This gives \(3^{3-|D|}\) effective gate types for that D, 37 over all nonempty first root sets. Again use componentwise lower coefficients for e≠u, and retain the nine linked coefficients for first u:

| First root set, or u and added (f,g) roots | A0 | A1 | Dp | Dq | Complete lower endpoint at 4 |
|---|---:|---:|---:|---:|---:|
| b | −35 | 50 | 287 | 834 | 1767 |
| v | −16 | 54 | 256 | 688 | 1712 |
| bu | −31 | 6 | 149 | 529 | 565 |
| bv | −10 | 42 | 206 | 568 | 1392 |
| uv | −19 | 15 | 138 | 433 | 755 |
| buv | −13 | 15 | 128 | 403 | 803 |
| u; (b,∅) | −43 | 36 | 410 | 1405 | 2545 |
| u; (b,v) | −39 | 4 | 238 | 873 | 1085 |
| u; (∅,b) | −52 | 30 | 416 | 1435 | 2359 |
| u; (∅,∅) | −57 | 27 | 416 | 1439 | 2233 |
| u; (∅,v) | −50 | −6 | 233 | 878 | 750 |
| u; (∅,bv) | −47 | −4 | 234 | 878 | 834 |
| u; (v,b) | −35 | −8 | 144 | 549 | 345 |
| u; (v,∅) | −37 | −9 | 144 | 550 | 296 |
| u; (bv,∅) | −31 | −5 | 144 | 544 | 450 |

Every displayed early endpoint \(D_q\) and corresponding complete late endpoint is positive. Thus the common scalar bound signs all true exterior orders in the no-x cases. Together with the earlier real injections, this proves the exact original three-direction bank for every true exterior order in the #737 marked geometry.

## 5. Exactly which source rows follow by chronological conditioning

For the same marked downsets and literal bank of #727/#728, take both actual chronological roof groups, not just the group in the reference. Inside one such true group, call its earlier roof \(p\) and later \(q\) and adjoin \(p<q\) to the **full** actual parent, closing transitively. Because every word in the group already has that order, the new full poset has exactly those original labeled words; the same actual exterior order \(E\) can be held fixed on both sides, so this preserves original counts.

Any newly ordered pair is \(s\le_P p<q\le_P t\). The marked set remains an ideal since an exterior \(s\) cannot precede marked \(p\). Within Q, \(q\) originally has no marked successor, and every old marked strict predecessor of \(p\) was already a predecessor of \(q\) (equal mask39). The only new marked edge is therefore \(p<q\), giving exactly the canonical masks of #737 after naming these two roof labels in their actual chronological order. The five entry labels and the scored \(x\) are not permuted. They were either genuinely below both roofs or genuinely incomparable to both, so their genuine comparisons, including all exterior successors of \(c\), are unchanged. Thus \(h_c(E)\) and the native guarded entry remain true; degree only decreases. The actual roof caps can change under closure and need not have been equal. Their true new cutoffs are the ones used in the #737 proof. Neither of these arguments assumes that a conditional b-first probability or candidate majority word survived adding the edge.

Consequently #737 signs the identical original bank in each of the two true roof orders of #727 or #728; summing the two original labeled word sets gives its result for each sibling. This is a scoped transfer of one original unit bank, not a rule to count more archival certificates without exact source matching.

## 6. Physical checks on the new three-hole geometry

For the x-forced thin transfer, on \((a,b,u,v,c,x,p,q,e,f,g,U)\) use actual masks \((0,0,1,1,2,7,39,103,5,261,815,1855)\). The true exterior is \(e,f,g,U\), \(h=3,\Delta=9\), width 4. With both roofs genuinely late, the real pre-x source bin \(efxg,v<x\) has \(N=132,C=-17\); the legal donor \(xefg,v<x\) has \(N=52,C=15\), and the immediate post-x v word supplies the distinct +3. These values show why stopping at the zero-slot donors alone would fail.

For the thin no-x scalar case, on \((a,b,u,v,c,x,p,q,e,f,g,U_1,\ldots,U_4)\) use actual masks \((0,0,1,1,2,7,39,103,5,269,781,1823,3871,7967,16159)\). The real exterior fills \((h_x,h_p,h_q)=(4,4,4)\) against \(E'\). It realizes the first-u, f-adds-v, g-adds-nothing row. Original phase scores are \(550,98,15,-105,-262\), whose exact total is 296; independently counting labeled extensions gives \(N=14022\) and original hits \((3944,3495,6879)\). These are checks on physically realizable scopes, not substitute computations for the proof.

## 7. Scope of the finite arithmetic

The finite arithmetic above is the explicit count for finitely many **actual early marked order patterns** formed by controlled leaf/hole insertions and chronological root types, followed by scalar endpoint inequalities on the genuine late windows. It does not replay the original certificate's list of synthetic cutoff profiles or assert a paper proof for every native private-chain case. The unscored maximal-roof transfer is used only for the exact same-mask and same-literal-bank rows in §1. Neither the original reference order nor a marked-level equality of two roof downsets is interpreted as an exterior automorphism.

## 8. Source integrity record (not a premise of the mathematical proof)

The literal v22 member named in §1 has SHA-256
`7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83`.
This identifies the file used to transcribe the original flags, references, masks, and integer weights. Re-reading the literal record confirmed flag 0 in all three selected rows, and decoding against their three references confirmed the same ordered terms \((3,2,1),(4,3,1),(5,4,1)\). The digest establishes file identity only; coverage of the actual orders is proved by the partitions, signed rank formulas, and transfers in §§2–5.
