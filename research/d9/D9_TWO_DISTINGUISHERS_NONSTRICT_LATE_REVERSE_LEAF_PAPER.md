# TWO r8: an analytic replacement for the fully late reverse-leaf packet bound

Take the eight genuine retained labels in the order of names (a,b,u,v,c,d,w,x), with complete strict predecessor masks (0,0,1,1,2,18,5,5). These are two *selected* distinguishers, not necessarily the only ones. Fix one literal genuine exterior word and count its actual completions. We restrict to the sector u,v,c,d genuinely after the first exterior point, with cutoff ranks
\(1\le h_u\le h_v\le3,\ h_u\le h_w<h_x\le4,\ 1\le h_c\le h_d\le4\).
The original minimum-zero rule gives \(h_b=0\), and \(h_a=0\). Thus before the first exterior, a,b appear in either of two orders, each with the same count. We prove strict positivity of the original raw signed score \(3(N(vu)+N(cv)+N(xw)+N(wc))-4Z\) for this sector of every actual exterior word. No output is assumed for early or ordered-leaf sectors.

For the actual physical c,d gaps \(1\le r\le s\), retain c,d in their genuine order, including at a common gap. Write \(F(h)=h+[r\le h]+[s\le h]\) and \((U,V,W,X)=F(h_u,h_v,h_w,h_x)\). For the actual u slot \(i\in[1,U]\), put
\[
A=W-i+1,\quad B=X-i+1,\quad M=\max(0,\min(A,r-i+1)).
\]
The original exact kernel (see [the original four-event proof partition](D9_TWO_DISTINGUISHERS_ALL_TEN_REFERENCES.md)) is
\[
\Phi(A,B,M;f)=(3f-4)A(B+1)+\tfrac32 A(A+1)+3M(B+1).
\]
Indeed the w,x count is \(A(B+1)\) (two labeled orders in a shared gap), and their two hit counts are \(A(A+1)/2\) and \(M(B+1)\). For the \(i\) genuine v positions before u, the score is
\[
P_i=i\Phi(A,B,M;1)+3(i-r)_+A(B+1).
\]
For each true v slot \(l=i,\ldots,V\) after u, add
\[
L_{il}=\Phi(A+[l\le W],B+[l\le X],M+[l\le\min(r,W)];[l>r]).
\]
These partitions fix the chronological order even in a tie. All calculations below are per early a,b order. Dropping nonnegative terms or charging unoccupied negative terms produces a lower bound on this same sum; it never changes a probability measure. The artificial splits at \(r\) or \(W\) are applied only to the actual v slots.

Two convenient identities: if \(i>r\),
\[
P_i=A[(2i-3r)(B+1)+\tfrac32i(A+1)].
\]
For any after-u slot with \(l>r\), write its updated counts as \(A',B'\) (with \(M\) unchanged). Its score is \((3M-A')(B'+1)+3A'(A'+1)/2\). If \(M\ge1\), this is nonnegative: \(A'\le6,\ B'+1\le8\); for \(A'\le3\) both terms are nonnegative and for \(4\le A'\le6\), \(3A'(A'+1)/2-8(A'-3)>0\). For \(M=0\) the score is \(A'(\tfrac32(A'+1)-(B'+1))\). Always \(V\le5\); if \(r=4\) then \(V\le3\).

## 1. \(h_w=1\)

Here \(h_u=1\). For \(r\ge2\), only \(i=1\), and \(W=M=1\). The before-u and \(l=1\) terms sum to \(2B+5+(5-2B)=10\). At most two more slots \(2\le l\le\min(r,V)\) owe anything (if \(r=4\), then \(V\le3\)); each is \(2-B-[l\le X]\ge-5\), so the total is nonnegative. At \(r=1<s\), \(W=2,M=1,i=1\) for the first u position. The pre and \(l=1\) terms give \(16-5X\), and \(l=2\) gives 18; all later slots nonnegative. There is also the actual u slot \(i=2\): its pre term is \(X+6\), and \(l=2\) gives \(7-2X\); their sum \(13-X\) is positive. At each further actual \(l\ge3\) the \(i=2\) term is at least \(2-X\) (it is after W), while the \(i=1\) term at the very same \(l\) is at least \(X+10\) (\(A'=2,M=1\)). Thus the additional v slots contribute nonnegatively on the same carrier. At \(r=s=1\), \(W=3,X\le6,U=3\). For \(i=1\), the pre and mandatory \(l=1,2,3\) give \(84-12X\ge12\), and remaining slots are nonnegative. For \(i=2,3\), the joint lower bound is nonnegative as follows: \(P_i=A[(2i-3)(B+1)+3i(A+1)/2]\) with \(A=4-i\); all after-u scores are at least \(-5\) (here \(B'+1\le7\)), at most four for \(i=2\) and three for \(i=3\). The pre terms respectively are at least \(2(4+9)=26\) and \(3\cdot3+9=18\), more than these debts. Thus the always-legal \((r,s)=(1,1)\) is strict.

## 2. \(h_w=2\)

First assess only \(i=1\) when \(r\ge2\). At \(r=s=2\), \(W=4,M=2\), pre \(2X+32\), and at most two negative \(l\le2\) each \(23-11X\). Bound \(78-20X\ge-42\). At \(r=2<s\), \(W=3,M=2\), pre \(3X+21\), and at most two negative \(l\le2\) each \(16-7X\). Bound \(53-11X\ge-13\). In both applications the early term is indeed negative, since \(X\ge W+1\). At \(r\ge3\), \(W=M=2\), pre \(4X+13\), \(l=1,2\) cost at most the negative part of \(12-3X\), and there is at most one further early slot \(l=3\), costing at most the negative part of \(5-2X\). Its lower bound is \(2X+18\) for \(X\le4\), \(42-4X\) for \(X\ge4\). After-\(r\) terms are all nonnegative by \(M\ge1\). There is at most one \(r=s=2\) and two \(r=2<s\), so debt at most \(68\) for \(i=1\).

Additional real u slots for \(r\ge2\) occur only if \(h_u=2\). For \(r=s=2\), \(i=2\) has pre \(36\) and mandatory \(l=2\) score \(20-10X\); hence at worst \(-4\), with all later slots nonnegative. At \(i=3,4\), pre at least \(12\), and every after-u slot at least \(-3\), because \(M=0,\ A'\le3,\ B'+1\le6\). At most three such slots. For \(r=2<s\), \(i=2\) gives pre plus mandatory \(l=2\) equal to \(30-4X\ge6\) and the remaining terms nonnegative. The other possible \(i=3\) has pre \(9\) and at most three after-u terms each at least \(-3\), including those after \(W\). For \(r\ge3\) the only additional u slot is \(i=2\), whose pre \(4X+6\) and mandatory \(l=2\) score \(7-2X\) dominate the possible \(l=3\) debt \(2-X\). All later slots nonnegative. Combined \(r\ge2\) debt is at most \(72\).

At \(r=1<s\), both u slots \(i=1,2\) are real. For \(i=1\), pre and mandatory \(l=1,2\) give \(56-11X\) if \(W=3\), \(87-17X\) if \(W=4\); additional l slots nonnegative as \(M=1\). For \(i=2\) pre is \((W-1)X+3(W-1)W\). If \(W=3\), \(l=2\) has score at least \(-3\) (here \(A'=3\)), and up to three other slots each at least \(-5\), including after W (here \(A'\in\{2,3\}, B'+1\le7\)). This leaves \(8\) if \(X\le5\), or \(12\) if \(X=6\); both cover the \(i=1\) term. If \(W=4\) all four possible slots are at least \(-3\) (here \(A'\in\{3,4\}\), \(B'+1\le7\)); pre at least \(51\) leaves \(39\), covering the \(i=1\) term. At \(r=s=1\), \(W=4\) and the mandatory \(i=1,2,3,\ i\le l\le3\) gives \(255-21X\ge129\); the three \(P_i+\sum_{l=i}^3L_{il}\) are respectively \(128-19X,\ 88-5X,\ 39+3X\) by substitution. The only further slots for these three u gaps are \(l=4,5\), nonnegative for \(i=1\), at least \(-3\) each for \(i=2,3\). Thus the genuine earliest packet contributes at least \(117\). In either \(r=1\) sector any u slot not already read has \(i\ge3\), with pre at least \(12\), all after-u slots at least \(-3\) (as \(B'+1\le6\)) and at most three of them. Therefore the earliest packet pays all \(72\) raw debt of its own true exterior word, leaving at least \(45\).

## 3. \(h_w=3\)

Here \(h_x=4\), \(X=6\), \(V\le W\). Start with only \(i=1\) for \(r\ge2\). If \(s\le3\), \(W=5,M=r\), pre \(10+21r\), at most \(r\) early terms \(24r-105<0\). Lower bounds \(-62,-26\) for \(r=2,3\), respectively, with multiplicities at most two and one. If \(s=4,r\le3\), \(W=4,M=r\), pre \(2+21r\), at most \(r\) early terms \(24r-91<0\); bounds \(-42,8\). At \(r=s=4\), \(W=M=3\), pre \(60\), at most three early terms \(-2\). In each band later terms nonnegative. Thus \(i=1\) debt at most \(192\).

At \(r=1<s\), read the true first two u slots. For \(i=1\), pre and mandatory \(l=1,2\) give \(-15,-11\) at \(W=4,5\) respectively, remaining \(l\) nonnegative since \(M=1\). For \(i=2\), the pre term is \(6(W-1)+3(W-1)W\), while each \(l\le V\le W\) gives \(W(3(W+1)/2-7)\ge2\). Thus these two u slots together are positive. At \(r=s=1\), the true \(i=1,2,3\) terms with the mandatory \(i\le l\le3\) give \(28,104,105\); later terms respectively \(39,10,6\) if present, so the earliest packet offers \(237\).

Now include all remaining actual u slots. When \(i>r\), put \(\Delta=X-W\le2\), since \(r=s=4\) cannot occur here. All after-u terms are \((A+1)((A+2)/2-\Delta)\ge-1\), with at most \(A\) of them. The bracket of \(P_i/A\) exceeds 1: when \(i\le3\), \(2i-3r\ge3-i\ge0\); otherwise use \(B+1=A+\Delta+1\le A+3\) and \(2i-3r\ge3-i\) to bound that bracket below by \((3+i/2)A+9-3i/2>1\) for \(i\le5\). This covers all remaining \(r=1\) slots and all slots with \(i>r\).

For the other added slots \(i\le r\), \(r=2,3\) has \(M=r-i+1\), and all \(l>r\) nonnegative. At \(r=2\) there is just \(i=2\); pre plus mandatory \(l=2\) equals \((9A^2-65A+106)/2>-6\) by completing the square. There are at most three such packets. For \(r=3\), the common \(l\le r\) term is negative, so take all \(r-i+1\) such positions as a lower bound. The resulting joint lower bounds at \(i=2,3\) respectively are \(20+8(4-A)+6(4-A)^2\) and \(24-6(3-A)+6(3-A)^2\) (both positive for the true \(A\le4\)). At \(r=s=4\), \(W=3,M=A\), \(i=2,3\) have pre at least \(39\) and at most two early charges each no worse than \(-3\). So the debt for all these added u slots is at most \(18\). The earliest reserve \(237\) pays the entire \(192+18\) bill once within the same true exterior word, with at least \(27\) left.

No exterior rank scan or ten packet minima are used. This replaces only the fully late \(h_u\le h_v,\ h_w<h_x\) packet computation, not the other r8 branches.


**Independent scope check.** The grouped large positive reserves and the genuine negative packets are within the same retained real exterior word. This closes the stated remaining reverse-leaf sign kernel for true non-strict late u and v; it does not establish a whole-original P grade. The already-checked strict-late paper replacement is a different branch and is not recounted here.

## NEON-D9-1218-C: a third true leaf with the same four-term score

**Returned structured-finite mechanism; project first review and independent integer reproduction, not an independently signed source transfer.** Keep a true ideal \((a,b,u,v,c,d,w,x[,z])\) with complete masks \((0,0,1,1,2,18,5,5[,5])\); \(m=2\) uses leaves \(w,x\), \(m=3\) uses \(w,x,z\). All genuine exterior labels are above \(a\). Assume D9 and actual width \(m+2\). On each fixed complete exterior word keep the score
\[
 Q_0=3\{N(vu)+N(cv)+N(xw)+N(wc)\}-4Z
\]
with the same named directions; \(z\) has **no direct score term**. No whole-law minority assumption is needed for this sign.

Read \(h_j\) from the first real exterior successor of \(j\), using the end of the word if there is none. Since \(v\) already misses \(m+4\) head names, \(h_v\le5-m\). The points \(b,c,d,w,x[,z]\) each already miss \(m+3\), giving cap \(6-m\). Also \(h_a=0,\ h_b\le h_c\le h_d,\ h_u\le h_w,h_x[,h_z]\). If the first exterior point missed \(b,v,u\), it would miss every point of the real antichain \(\{d,v,w,x[,z]\}\) and would enlarge it to size \(m+3\), since the head is an ideal. Thus \(\min(h_b,h_v,h_u)=0\). These are covering inequalities on cutoff vectors, not a claim that every formal vector has a physical model.

**Reproduce the finite kernel.** With \(L=6-m\), loop over all integral \(0\le h_b\le h_c\le h_d\le L,\ 0\le h_u\le L,\ 0\le h_v\le L-1\) and \(h_u\le h_w,h_x[,h_z]\le L\) subject to the minimum-zero gate. From the state \((I,k)\) (head ideal \(I\), \(k\) actual outside labels already passed), append any unused core label whose full local predecessors are in \(I\) and \(k\le h_j\). Append the next outside label only when all \(j\) with \(h_j\le k\) are present. Start with \((Z,Q_0)=(1,-4)\). On each core append add three times the incoming count per newly completed hit, and add the incoming count and score on every transition. Read the full-head state after \(L\) exterior steps. Longer true words have a unique fixed tail after all head names; for a shorter word its caps are bounded by its length, so any padding past that length is terminal and gives no extra weight. This counts both orders of genuinely distinct same-gap names when allowed.

| Domain | Covering cutoff inputs | Minimum \(Q_0\) |
|---|---:|---:|
| Two leaves (old comparison, not an additional certificate requirement) | 5900 | 182 |
| Three leaves | 5280 | 1104 |
| Included case \(h_z\ge\max(h_w,h_x)\) | 2600 | 1650 |

The three-leaf minimum is attained in the covering vector \((h_a,h_b,h_u,h_v,h_c,h_d,h_w,h_x,h_z)=(0,0,0,0,0,0,0,3,0)\) with \(Z=3864\); this index does not assert geometric realizability. Summing over actual outer words keeps the original completion counts. This is a structured finite proof for the stated head geometry, not a paper removal of the new kernel.

**Why the old sign cannot simply be multiplied.** Fix the genuine retained word without the leaves. The leaf intervals begin at the same true \(u\)-release; if their respective numbers of legal gaps in sorted order are \(a_1\le a_2\le a_3\), successively restoring them in increasing interval size gives \(a_1(a_2+1)(a_3+2)\). For an unscored \(z\) with a longest window of \(n_z\) genuine gaps this multiplies the entire two-leaf score of **that** fixed word by \(n_z+2\). The factor need not be constant between words. For the same true bare head, the two retained orders \((a,b,u,v,c,d)\) and \((a,b,c,v,u,d)\) have respective two-leaf \((Z,Q_0)=(20,-20),(6,21)\); adding the third leaf gives \((120,-120),(24,84)\). Their sum flips from \(+1\) to \(-36\). These are two actual subgroups, not a counterexample to the three-leaf whole-word sign. No native key has been matched, and no existing TWO proof grade or D9 count changes.

### NEON-D9-1218-F: fixing the actual \(u,d\) gaps, without fixing \(b,c\)

**Structured-finite refinement of the same score and covering domain; independently reproduced.** Keep the exact heads, width/degree hypotheses, cutoff bounds, and fixed complete actual exterior word from the preceding result. First hold the true exterior gap \(j_u\) of \(u\); then refine by the true exterior gap \(j_d\) of \(d\). A gap records the number of already passed exterior names, not the relative order of any core names sharing it. Use exactly the preceding \((I,k)\) recurrence but allow the distinguished core append only at its designated gap. Other names, in particular \(b,c\), remain in the joint restoration. Count only states giving nonempty complete groups.

| Leaves \(m\) | Covering cutoffs | Nonempty \(u\)-groups / min score | Nonempty \((u,d)\)-groups / min score | Smallest \(Q_0/Z\) in a nonempty \((u,d)\)-group |
|---|---:|---:|---:|---:|
| 2 | 5900 | \(9900/52\) | \(38400/21\) | \(27/558\) |
| 3 | 5280 | \(7120/156\) | \(22730/72\) | \(264/3162\) |

For a direct ratio check, in the physical head order use caps \((0,0,0,0,0,2,1,4)\) at \((j_u,j_d)=(0,2)\), or \((0,0,0,0,1,1,1,3,0)\) at \((0,1)\), respectively. These are minima of the covering calculation, not claims of physical realizability or of achieving both minima simultaneously. The bounds are on the refined **integer score sums**, not copies of the old minimum for a whole word and not retired-check counts.

**What survives on a fixed physical late-\(u\) word.** The actual relation \(u<w\) gives the wordwise four-label identity
\[
 [v\prec u]+[c\prec v]+[w\prec c]
 =1+[c\prec v\prec u]+[v\prec u\prec w\prec c]+[w\prec c\prec v]-[u\prec v\prec c\prec w].
\]
In a real \(u\)-gap beyond the true \(v\) cutoff, \(v\prec u\), so the per-word score becomes \(-1+3([cv]+[xw]+[wc])\). Hold the actual word after deleting the leaves. If at least one true \(w\)-hole is before \(c\), write \(n=n_w\), \(n_x\) for the two true hole counts after \(u\) up to the first corresponding external successor (or the word end). The common start gives \(\Pr(wc)\ge1/n\). For \(n_x\ge n\), counting the two genuine same-hole orders gives \(\Pr(xw)=(n+1)/(2(n_x+1))\). Here both counts are at most \(7\): after late \(u\), only \(b,c,d\) and at most \(L-1\) external labels can split a hole, where \(L=6-m\le4\). Thus this sum of two probabilities is at least \(1/n+(n+1)/16\ge9/16>1/2\); if \(n_x<n\), \(\Pr(xw)\ge1/2\) directly and \(\Pr(wc)>0\). This is a bounded true-hole argument, not the false claim \(1/n+(n+1)/(2(n+4))>1/2\) for all \(n\ge2\). For longest-window unscored \(z\), this fixed-word signed contribution is multiplied exactly by \(n_z+2\). No claim is made for the complementary fixed-word case with no \(w\)-hole before \(c\); the whole refinement still uses the finite recurrence.

**A further frozen gap can lose the sign.** On the actual two-leaf head append the complete chain tail \((9,315,895,1919)\) (width four, degree nine). The actual \((j_u,j_d)=(2,1)\) group has \((Z,Q_0)=(40,26)\), but fixing \(j_b=1\) within it gives \((4,-1)\). On the actual three-leaf head append \((269,831,1855)\) (width five, degree nine). The actual \((j_u,j_d)=(0,1)\) group has \((4476,588)\), and its \(j_b=1\) subgroup has \((252,-6)\). A separate full-ideal recurrence with these actual physical gap pins reproduces the signs. This does not contradict the union over legal \(b,c\) restorations. No original key, ledger grade, or proof count moves.

### NEON-D9-1218-I: early \(u,b\), late \(d\), and the two real \(c\)-layers

**Independently checked paper subdomain of the three-leaf score \(Q_0\).** Keep the exact head, D9/width-five hypotheses and original \(Q_0\) from C. For a fixed genuine exterior word, let \(p_i\) be the actual exterior gap of name \(i\), numbered by the number of already read exterior names; \(h_i\) remains its true last allowable gap. Assume \(h_v=0,\ p_u=p_b=0,\ p_d\ge1,\ h_z\ge\max(h_w,h_x)\). Sum the real \(p_c=0,1\) layers, or only the \(p_c=0\) layer when \(h_c=0\). Their score is strictly positive by the following bounded-hole proof. This neither covers \(p_c\ge2\) nor replaces the finite kernel on the larger C/F scope.

**Delete only \(w,x,z\), with real alignment.** The legal leaf-hole intervals share the release at \(u\). Put \(B_l=h_l+[p_d\le h_l]\) for each leaf \(l\), using \(d\)'s actual position. In a leaf-deleted word let \(r\) count the nonleaf head names after \(u\) in gap zero. For \(p_c=0\) there are \(r=0,\ldots,3\), and for \(p_c=1\) there are \(r=0,\ldots,2\). The early-order counts, sums of \([vu]+[cv]\), and sums of available base gaps before \(c\) (when \(w\)'s window reaches \(c\)) for the \(p_c=0\) rows are respectively \((6,9,0),(6,6,3),(5,3,8),(3,1,8)\). For \(p_c=1\) the counts and hit sums are \((3,3),(3,1),(2,0)\); a positive \(w\)-window has \(r+2\) gaps before \(c\) in each row, while a zero window lies wholly before \(c\). These are the fixed interleavings \(a<u,v\) with \(b<c\) in the early layer, or with \(b\) alone early in the next layer. In the common-start intervals, \(\Pr(w\prec c)\) is at least the proportion of its original holes before \(c\): if a shorter \(x\) is inserted first, it disproportionately splits earlier holes and cannot lower that proportion. The unscored \(z\) is longest, adding its actual factor \(n_z+2\) to that same leaf-deleted word.

**Two positive leaf windows.** Set \(a'=B_w,\ b'=B_x,\ c'=B_z\); here \(1\le a',b'\le c'\le4\). Align by \(s=r\) for \(p_c=0\), but \(s=r+1\) for \(p_c=1\). The latter has the extra real \(c\) split; only after this alignment are their true weights equal:
\[
 W_s=(s+1+\min(a',b'))(s+2+\max(a',b'))(s+3+c'),\qquad
 p_s=\Pr(x\prec w)=
 \begin{cases}
 1-(s+2+b')/[2(s+2+a')],&a'\ge b',\\
 (s+2+a')/[2(s+2+b')],&a'<b'.
 \end{cases}
\]
For the single \(p_c=0\) layer the four lower coefficients of \(W_0,\ldots,W_3\) are
\[
 (3+18p_0,\ -6+18p_1+9/(2+a'),\ -11+15p_2+24/(3+a'),\ -9+9p_3+24/(4+a')).
\]
For the **two legal layers together** they are
\[
 (3+18p_0,\ -9+27p_1+27/(2+a'),\ -20+24p_2+51/(3+a'),\ -17+15p_3+48/(4+a')).
\]
No extra \(p_c=1\) row with \(s=0\) is introduced.

For \(a'\ge b'\), the single-layer four bounds are \(12,9/2,-1/14,-3/2\); if \(a'=b'=1\), the fourth is \(3/10\), otherwise use \(W_3/W_1\le28/9,\ W_1/W_0\le5/2,\ W_2/W_0\le5\). For two layers the analogous bounds are \(12,9,-5/7,-7/2\), yielding at least \(467W_0/126\) with these same ratios; \(a'=b'=1\) instead has fourth coefficient \(1/10\). For \(a'<b'\) in the single layer, coefficients 0 and 2 are at least \(15/2,-3/5\) (the latter by AM–GM), with \(W_2/W_0\le21/5\). The bounds on (coefficient 1, coefficient 3, \(W_3/W_1,W_1/W_0\)) at \(a'=1,2,3\) are respectively
\[
 (15/7,-6/5,28/9,9/4),\quad
 (75/28,-3/2,14/5,2),\quad
 (123/35,-11/7,9/4,2).
\]
In each row pair \((0,2)\) and \((1,3)\) and sum to a positive result. The ratios follow directly from the three factors of \(W_s\), using \(b'\ge a'+1,\ c'\ge b'\). For two layers with \(a'<b'\): at \(a'=1\) coefficient 2 is at least \(1/4\) and pair \((1,3)\) has at least \(26W_1/105\); at \(a'=2\), pair \((0,2)\) has at least \(141W_0/25\) and pair \((1,3)\) at least \(-3W_1/4\), using \(W_3/W_1\le18/7\), so the sum is at least \(207W_0/50\). At \(a'=3\) coefficients 0 and 2 are at least \(21/2,-1\) and pair \((1,3)\) has at least \(3W_1/20\). These paired estimates leave a strict reserve for every actual shared layout.

**A zero window must use its own real weights.** In \(p_c=0\), the same four single-layer coefficients can use \(a'=0\) or \(b'=0\) without shifting any hole. With \(h_w>0=h_x\), write \(n=3+B_w\) in row 2: the coefficient is \(4-30/(n+1)+24/n\ge103/28\) for the actual \(4\le n\le7\). Row 3 is at least \(-3/2\), with \(W_3/W_2\le28/15\), leaving at least \(123W_2/140\); the first two rows are positive. With \(h_w=0<h_x\), rows 1 and 3 are at least \(33/14\) and \(-1/2\), with \(W_3/W_1\le21/5\), hence their pair has at least \(9W_1/35\); rows 0 and 2 are positive. If both are zero the four coefficients are \(12,15/2,9/2,3/2\).

In \(p_c=1\), a zero window misses the \(c\) split and has \(n_l=r+1\), while a positive window has \(n_l=r+2+B_l\). Do not apply the preceding shared-\(W_s\) alignment to this case. If \(h_w>0=h_x\), the three row coefficients are at least \(6,\text{strictly positive},-1/3\); if \(h_w=0<h_x\) they are at least \(6,\text{strictly positive},-2/3\). The row-2 to row-0 ratio of their **own** weights is at most \(63/10\), directly multiplying the three true interval factors. These bounds follow from the fixed early-order counts above and either \(\Pr(w<c)\ge(r+2)/n_w\) for a positive \(w\)-window or \(\Pr(w<c)=1\) for a zero window. Both bounds leave a positive sum. If both windows are zero the three coefficients are \(21/2,9/2,1\). This completes precisely the stated real layers, including \(h_c=0\) with only \(p_c=0\).

**Normalized sign is not monotone under one added edge.** On the same true width-five D9 head append \((15,767,1791)\), then change just the final mask to 2047, adding only \(z<e_3\). With \(b,u\) early, the real \(p_d=0,1\) groups have \((Z,Q_0)=(6210,4557),(6204,2772)\), changing to \((5472,3951),(5502,2400)\). The deleted groups have respectively \((738,606),(702,372)\), each with strictly higher normalized score than its retained group. This refutes normalized monotonicity, not positivity or balanced-pair existence. Separately, if each retained two-leaf word gains exactly one true insertion of \(z\) (or the longest \(z\)-window gains one genuine hole on every common leaf-deleted word), the total score increases by the two-leaf **signed baseline**. It is nondecreasing when that baseline is nonnegative; strictness is not claimed. No native key or catalogue grade is transferred.

### NEON-D9-1218-L: the two late \(c\) layers, with the endpoint proof repaired

Keep the exact three-leaf head and score \(Q_0\) above, true width at most five and D9, and the complete actual exterior word. Fix true gaps \(p_u=0,p_d\ge2\); assume \(h_v=0,\ h_c\ge2,\ h_z\ge\max(h_w,h_x)\), with all three leaf caps at most 3. Require the fixed gaps genuinely legal: \(p_i\le h_i\) and \(p_b\le p_c\le p_d\), so the true chain \(b<c<d\) is restored in that order even in one hole. For \(p_b=0\), the \(p_c=2\) layer and the sum of \(p_c=1,2\) are strictly positive; for fixed \(p_b>0\) every nonempty late layer is strictly positive (\((p_b,p_c)=(1,1),(1,2),(2,2)\)). No borrowing from \(p_c=0\). If \(h_c=1\), the \(p_c=2\) layer is absent and this result does not apply.

**Exact same-word pairs.** For a leaf-deleted word let \(k\) count real holes after \(u\) in exterior gap 0. Write
\[
 \Delta(h)=h+[1\le p_b\le h]+[1\le p_c\le h]+[1\le p_d\le h],\quad
 (A,B,D)=(\Delta(h_w),\Delta(h_x),\Delta(h_z)),\quad C=p_c+[1\le p_b\le p_c].
\]
Then \(n_w=k+A,n_x=k+B,n_z=k+D\), and \(w\) has \(b_w=k+\min(A,C)\) holes before \(c\). Restoring \(w,x\) gives weight \(W=\min(n_w,n_x)(1+\max(n_w,n_x))\); each such real word has \(n_z+2\) slots for the longest leaf \(z\). For \(n_w\le n_x\), \(N_2(x<w)=n_w(n_w+1)/2\), \(N_2(w<c)=b_w(n_x+1)\); otherwise the two numbers are \(n_x(2n_w-n_x+1)/2,\ n_xb_w+\min(n_x,b_w)\). Define \(f_\pm(k)=(n_z+2)\{3(\mathbf1_{+}W+N_2(x<w)+N_2(w<c))-4W\}\), with \(+\) for \(v<u\) and \(c<v\) absent in either late layer. The eight early orders at \(p_b=0\) sum exactly to
\[
 [f_+(1)+f_-(2)]+2[f_+(1)+f_-(3)]+[f_+(2)+f_-(2)].
\]
If \(b\) is late there are just the two early orders \(a,v,u\) and \(a,u,v\), giving the first bracket alone.

**Reduction before evaluating signs.** At \(p_b=0,p_c=2\), monotonicity in \(C\) permits the lower \(C=3/2\) with \(A,B\le5\). If all three leaf caps are at least 2, moving \(c\) from gap 1 to gap 2 preserves the three \(n_i\) and increments the \(w<c\) count linearly; the actual two-layer average is exactly the \(C=3/2\) expression. If a leaf cap is 0 or 1, the \(p_c=1\) layer instead has \(C=1\) and \(A\in\{0,2\}\) or \(B\in\{0,2\}\); it is separately positive. For \(p_b>0\) use \(C\ge2,\ A,B\le6\) and only \(k=2\) in the first bracket. The same-\(k=2\) bracket requires the two leaf probabilities to sum to more than \(5/6\). If \(A>B\), their lower bounds are \(>1/2\) and \(3/8\); if \(A\le B\) and not saturated, the bounds **in sum** are \((A+3)/16+(7/2)/(A+2)\ge1\) for \(C\ge3/2,A\le5\), or \(3/16+3/4\) for \(C=1,A\le2\). When \(A\le C\), \(w<c\) is certain. This uses the joint bound rather than an invalid constant lower bound on \(\Pr(x<w)\) alone.

**Short endpoint proof of the cross-\(k\) brackets.** At \(k=1\) the \(+\) two-leaf price is positive: when \(A\le B\), \(\Pr(x<w)\ge1/8,\ \Pr(w<c)\ge2/7\); when \(A>B\), \(\Pr(x<w)>1/2\). If the other two-leaf price is negative, normalize the bracket by \(D+3\). The negative term then carries \(1+(k-1)/(D+3)\), decreasing with \(D\), so its sign is controlled at \(D=\max(A,B)\). If both prices are nonnegative no comparison in \(D\) is needed. Let \(F=2(f_+(1)+f_-(k))\) at this lower endpoint. In the saturated case \(A\le C\), \(A>B\) is immediate from both probabilities; for \(A\le B\) put \(d=B-A\). Direct expansion has all nonnegative coefficients in \(A\), with constant \(16d+66\) for \(k=2\) and \(2(51+4d-d^2)>0\) for \(k=3,d\le5\).

When \(A\le B,\ A>C\), \(F\) is concave in \(d=B-A\). The two endpoint expressions at \(d=0,\max(B)-A\) are:
\[
\begin{array}{c|c|l|l}
 C&A,\ k&d=0&d=\max(B)-A\\\hline
 3/2&2..5,\ 2&(A+3)(76+9A-4A^2)&51A^2-481A+1298\\
 3/2&2..5,\ 3&-4A^3-12A^2+94A+336&2(27A^2-275A+703)\\
 2&3..6,\ 2&(A+3)(94+15A-4A^2)&3(19A^2-211A+702)
\end{array}
\]
The concave factors have positive endpoints; the standalone quadratics in the \(k=2\) rows have negative discriminants. Both \(k=3\) expressions are decreasing on \([2,5]\) and end at 6. The omitted \(C=1,A=2\le B\) branch gives the full polynomials \(-4(2d^2+d-60),-2(5d^2+14d-129)\) for \(k=2,3\); \(0\le d\le3\) gives at least \(156,84\).

When \(A>B,\ A>C\), \(F\) is concave separately below and above \(B=C\): the quadratic coefficient is \(-6A-3k-15\), and the formulas coincide at \(C\). For \(C=3/2,\ A\in[2,5]\), it suffices to use \(B=0,C,A-1\) where present. The corresponding \(k=2\) expressions are \(43A+165,(12A^2+298A+975)/4,-4A^3+7A^2+121A+165\); for \(k=3\) they are \(-2(A^2-22A-132),(2A^2+139A+660)/2,-2(2A+7)(A^2-3A-20)\). All are positive on the interval (the \(k=2\) cubic is concave). For \(C=2,k=2,A\in[3,6]\), dropping the nonnegative minimum term in \(N_2(w<c)\) gives a concave quadratic in \(B\), with endpoints \(34A+132\) at zero and \(-4A^3+13A^2+109A+48\) at \(A-1\), both positive. For \(C=1\) in this branch only \(B=0,2\) can occur. The same crude estimate yields \(16A+66,\ 4(A^2+4A+6)\) for \(k=2\), and \(-2(A^2-4A-51),\ 2(A^2+11)\) for \(k=3\). These prove the signs without a cutoff-grid check.

**True checks and scope.** The four absolute tails \((15,527,1599),(15,527,1855),(13,525,1599),(13,525,1855)\) are width five D9 and give full \((Z,Q_0)=(40524,15564),(34308,12732),(45420,17256),(38556,14262)\). The fixed \(p_d=2,p_b=0\) late scores are \((-252,1440)\) on the first and \((-189,1290)\) on the second; only \(w<c\) changes within each pair, with the same word count in its two layers. For the third tail the \((p_b,p_c)=(1,1),(1,2),(2,2)\) groups each have 1224 words and scores \(180,666,666\). The second and fourth tails have \(h_z=2<3=h_w=h_x\) and are **outside** the theorem; they check the actual word accounting only. A 90-envelope count merely cross-checks the signs (allowing \(p_d=4\) is a formal relaxation, since physical \(h_d\le3\)); no envelope signs carry the proof. This does not cover the other \(c\) layers or remove the broad C/F finite kernel, and no native key is attached.

### NEON-D9-1218-O: remove the longest-\(z\) premise only for the signed finite layers

Keep the actual three-leaf head, true width at most five, D9, and the fixed exterior word and original \(Q_0\) from L. Keep \(p_u=0,\ h_c\ge2,\ 2\le p_d\le h_d\), and use only genuine fixed gaps (\(p_b\le p_c\le p_d\) and each \(p_i\le h_i\)); all three leaf caps are at most 3. Now \(z\) need **not** have the longest window. The hole formulas are analytic, but the sign results below are **structured finite**; this is not a widening of the paper proof of L.

**Real restore weights when \(z\) is short.** On one actual leaf-deleted bottom word \(\beta\) write \(n_w,n_x,n_z\) for the initial-segment hole counts from \(u\) to the respective true deadlines, and \(b_w\) for the \(w\) holes before \(c\). After restoring \(w,x\), the \(z\) multiplicity is exactly
\[
 M_z=n_z+[w\text{ before the first actual }z\text{ successor}]
           +[x\text{ before that successor}],
\]
with virtual word-end if there is no successor. A same-hole restore contributes both actual orders, and each inserted name in the \(z\)-window splits a real hole. An \(x,w\) pair in one allowed \(z\)-hole thus yields \(n_z+2\) for either order **even when \(c<w\)**. For \(n_w=n_x=n>m=n_z\), if \(i\) is the \(w\) hole, \(x\) has \(n+1\) slots of which \(m+[i\le m]\) are in the true \(z\)-window. Hence \(\mathbb E(M_z\mid i,\beta)=(m+[i\le m])(1+1/(n+1))\). When \(0<b_w\le m\), this explains the strict conditional mean advantage for \(w<c\) within that \(\beta\); it gives no general normalized monotonicity after mixing bottom words. With \(v\) early and both late \(c\) layers legal, if no leaf cap is 1, moving \(c\) from gap 1 to gap 2 preserves the three \(n_i\); then \(\Delta Q_0=3\Delta N(w<c)\ge0\), not necessarily strict (for example, a zero \(w\) window is already saturated).

**Reproducible common integer calculation.** For sorted leaf counts \(s\le m\le\ell\), \(Z_\beta=s(m+1)(\ell+2)\). Define \(\Psi(a,b,d)=d(a+1)(a+2)/2\) for \(d\le a\), and \(a(a+1)(d+2)/2\) for \(d\ge a\), with \(a\le b\). The \(x<w\) count is \(\Psi(n_w,n_x,n_z)\) when \(n_w\le n_x\), otherwise \(Z_\beta-\Psi(n_x,n_w,n_z)\). To get \(N(w<c)\), write \(o_1\le o_2\) for the \(x,z\) counts in order and \(b_i=\min(b_w,o_i)\). For \(w\) shortest, middle, longest the counts are respectively
\[
 b_w(o_1+1)(o_2+2),\quad (o_1b_w+b_1)(o_2+2),\quad
 o_1(o_2+1)b_w+b_1(o_2+2)+o_1b_2 .
\]
These formulas insert leaves in order of nested windows, counting left splits; ties give the same values. The other two hit indicators are read in the named bottom word. Independently reproduce the sums by a true head-ideal/outer-pointer recurrence with the required gap pins on \(b,c,d,u,v\): a head move requires every true head predecessor and its fixed gap if pinned, and advancing the next actual exterior marker requires the head labels whose true deadline has arrived. A terminal outside suffix gives only its own fixed order.

**\(h_v=0\): closed finite layers and an actual failed layer.** Use the \(4^3\) leaf-cap triples and formal \(p_d=2,3,4\) (values at or above 4 have the same three-leaf window effect). There are 192 relaxed boxes, of which only 128 use the physical \(p_d=2,3\) allowed by \(h_d\le3\); even these are not asserted all realizable. All boxes give strict positivity for \(p_b=0,p_c=2\), \(p_b=0\) summed over \(p_c=1,2\), \(p_b=1,p_c=2\), \(p_b=1\) summed over \(p_c=1,2\), and \(p_b=2,p_c=2\); their respective minimum \(Q_0/Z\) are \(22/95,1/20,7/26,25/168,7/26\). The exact tail \((269,781,1855)\) gives true width five D9, \(Z=17064\), and at \((p_b,p_c,p_d)=(1,1,2)\) the row \((Z,N_{vu},N_{cv},N_{xw},N_{wc})=(252,72,0,126,136)\), hence \(Q_0=-6\). Replacing just the last mask by 1823 removes only \(d<e_3\) and gives a true width-five D9 model of \(Z=23184\) with the very same negative row now at \(p_d=3\). These disprove the all-single-late-layer extension, not the fixed-\(p_b\) late sum or L.

**\(h_v=1\): a distinct finite window on the same head.** Restrict to \(p_b=0\). The true five-antichain \(v,c,w,x,z\) forces \(\min(h_w,h_x,h_z)=0\): \(h_v=1,\ h_c\ge2\) make the first exterior point incomparable with \(v,c\), and the head is a true ideal, so that point must really wait for a leaf to avoid a six-antichain. This gives \(37\) leaf-cap triples and 111 relaxed boxes, or 74 at physical \(p_d=2,3\). Sum the true original counts for both \(p_v\) gaps, not their equally normalized scores. The \(p_v=0\) gap retains the eight L early orders; \(p_v=1\) leaves three \((a,b,u)\) orders at zero. When \(p_v=p_c=1\) keep both named \(v,c\) orders, rather than merging their conditional hit rates; for \(p_c=2\), \(v<c\) is forced in the \(p_v=1\) contribution. The \(p_c=1,2\) sum is positive on all 111 boxes for \(p_v=1\) alone, and also summing \(p_v=0,1\) (minimum \(17/271\) for the latter). The actual width-five D9 tail \((263,783,1855)\) gives at \(p_d=2\) the four real pairs \((Z,Q_0)=(1140,-150),(1140,264),(648,270),(324,-180)\), in order \((p_v,p_c)=(0,1),(0,2),(1,1),(1,2)\); the total is \((3252,204)\). Only these stated pinned layers and this true head are covered. The finite signs remain load-bearing, no dependency retirement is counted, and no native key or grade is asserted.

### NEON-D9-1218-Q: paper replacement for two late \(b\) branches, and the first late \(u\) hole

Use the same actual width-five D9 ideal, \(Q_0\), and fixed true exterior word as O, with \(h_c\ge2\), \(2\le p_d\le h_d\), \(p_i\le h_i\) and the named \(b<c<d\) order. Neither argument requires \(z\) to have the longest window.

**\(h_v=p_u=0\), \(p_b=1,2\).** With \(c\) in a late gap and the named \(b\) in gap 1 or 2, deleting the leaves leaves exactly the two zero-gap prefixes \(a,v,u\) and \(a,u,v\), followed by the same named remainder. Write \(k=(W,X,Z)\) for the first word's three leaf-hole counts, \(k'=k+\mathbf1\) for the second, and \(b_*=3\) when \(p_b=p_c=1\), \(b_*=4\) when \(p_c=2\). These are **uncapped** counts of holes after \(u\) and before \(c\); e.g. the first actual word has \(\min(b_*,W)\) usable early \(w\) holes. Indeed \(k_\ell=1+h_\ell+[p_b\le h_\ell]+[p_c\le h_\ell]+[p_d\le h_\ell]\) for each leaf \(\ell\), and the second prefix splits one common hole. Hence \(1\le W,X,Z\le7\). Write \(F(k)=Z_3(k)\) and \(X_w(k)=N(x<w)\) from O, and \(G(k;b_*)=N(w<c)\). The exact original sum on the two words is
\[
 Q_{\rm pair}=-F(k)-4F(k')+3\{X_w(k)+X_w(k')+G(k;b_*)+G(k';b_*+1)\}.
\]
For \(G\), sum \((o_1+[t\le o_1])(o_2+1+[t\le o_2])\) for \(1\le t\le\min(b_*,W)\), where \(o_1\le o_2\) are the \(x,z\) hole counts. This keeps both real orders in a shared hole.

**One-dimensional reduction.** Increasing \(Z\) increases the contribution of every \(w<c\) slot, so the \(Z\)-difference at \(b_*\ge3\) is bounded below by that at \(b_*=3\). Put \(L=\min(3,W)\). The difference of \(G\) is \(L(X+1)+\min(L,X)+[Z+1\le L](X+2)\) for \(Z<X\), or \(LX+\min(L,X)+[Z+1\le L]X\) otherwise. On the second word replace \(W,X,Z,L\) by their increments by one; the jump indicator is unchanged. Substituting \(F,X_w\) from O gives the following five rows of lower polynomials for the difference. The three entries in a row refer to \(Z<\min(W,X)\), \(\min(W,X)\le Z<\max(W,X)\), and \(Z\ge\max(W,X)\), respectively:
- \(W\le X,\ W\le3\): \(3W^2+WX+13W+10;\ 3W^2+(W-1)X+7W;\ 3W^2+(W-1)X+6W+1\). The first entry includes its mandatory jump \(6X+15\).
- \(X\le W\le3\): \(7WX+9W-3X^2-2X-5;\ 7WX+2W-3X^2+4X;\ 7WX+2W-3X^2+3X+1\).
- \(3\le W\le X\): \(3W^2-2W+40+(12-5W)X;\ 3W^2-8W+45+(17-5W)X;\ 3W^2-3W+28+(17-5W)X\).
- \(3\le X\le W\): \(WX-3X^2+10X+40;\ W(X-1)-3X^2+16X+27;\ W(X-1)-3X^2+15X+28\).
- \(X\le3\le W\): \(WX-3X^2+16X+22;\ W(X-1)-3X^2+22X+9;\ W(X-1)-3X^2+21X+10\).

In rows two, four and five take the minimum allowed \(W\), then use the indicated interval endpoints for the concave quadratic (row two is directly increasing). In row three take \(X=7\) for negative slope and \(X=W\) otherwise; the two completed squares and \(3W^2-43W+164=(W-7)(3W-22)+10\) give strict positivity. Thus the five rows have lower bounds \((52,10,10),(6,10,10),(10,10,27),(12,34,28),(38,28,28)\), without a cap-grid lookup.

At \(Z=1\) use \(L=\min(b_*,W)\): the two \(G\) values are \((L+1)(X+2)-(L-X)_+\) and \(2(L+2)(X+3)-2(L-X)_+\). When \(W\le b_*\) the scores for \(W\le X\) and \(X\le W\) become \((9W^2+35W-4X+26)/2\ge21\) and \((9X+13)(2W-X+2)/2\ge33\). When \(b_*\le W\le X\), take \(X=7\): for \(b_*=3\) the score is \(-6+\tfrac92(W-7)(W-76/9)\), and \(b_*=4\) adds 87. In the two remaining intervals \(b_*\le X\le W\) and \(X\le b_*\le W\), take \(W=7\) and the two endpoints of the concave quadratic in \(X\); the endpoint pairs are \((92,-6),(69,92)\) for \(b_*=3\) and \((141,81),(93,141)\) for \(b_*=4\). This proves \(Q_{\rm pair}(\cdot;3)\ge-6\), \(Q_{\rm pair}(\cdot;4)\ge21\). Thus \(p_c=2\) is strict at \(p_b=1,2\), and the two \(p_c=1,2\) layers at \(p_b=1\) together have score at least \(15\), even if their hole counts differ.

**True controls.** The two negative \((p_b,p_c)=(1,1)\) examples in O both have 252 words in each late \(c\) layer, with scores \(-6,+81\). In the first layer the signed masses in quadrants \(([w<e_1],[x<e_1])=00,01,10,11\) change from \((0,18,0,10)\) to \((-63,36,-12,33)\) upon real \(z\) restoration. In the second layer only the \(00,01\) scores change, by \(63,24\), respectively, in the full original restoration. The same head with absolute tail \((269,799,1855)\) is true width five D9 and has \(Z_{\rm full}=15420\); dropping \(h_c\ge2\) now leaves just the \(-6\) layer in this fixed late sum, so that hypothesis cannot be erased.

**\(p_b=0\), first late \(u\).** If \(h_u,h_v\ge1\), then the first exterior name misses all of \(v,c,w,x,z\) (use \(u<w,x,z\)) and cannot lie below any head name. This gives a six-antichain. Accordingly \(p_u=1\) and \(h_v\le1\) force \(h_v=p_v=0\); all three leaf caps are positive. The three \(a,b,v\) zero-gap orders give the same counts, and on one bottom word the score is \(3(N(x<w)+N(w<c))-Z_\beta\). At \(p_c=2\), the bare before-\(c\) count is 2, hence by the nonincreasing actual slot weights \(P(w<c)\ge\min(2,n_w)/n_w\ge2/5\) as \(n_w\le5\). At \(p_c=1\), pair the true orders \(c,u\) and \(u,c\). The former contributes at least \(-Z_3(k)\); the latter has \(k+\mathbf1\) and a single bare early hole. For \(n_x\le n_w\) its two probabilities sum to at least \(1/2+1/5\). Otherwise O's \(\Psi\), in the three true positions of \(n_z\), gives \(P(x<w)\ge(n_w+1)/12\), and \(P(w<c)\ge1/n_w\). Their sum is at least \(2/3\), since the difference is \((n_w-3)(n_w-4)/(12n_w)\ge0\). The joint score, after the common early factor, is therefore at least \(3(Z_3(k+\mathbf1)-Z_3(k))>0\). On actual tails \((11,783,1855)\) and \((11,527,1599)\) the four \((Z_{\rm layer},Q_0)\) in order \((p_u,p_c)=(0,1),(0,2),(1,1),(1,2)\) are respectively \((2268,-63),(1704,627),(342,360),(126,252)\) and \((3960,-252),(3960,1440),(990,873),(630,1071)\); both models are width five D9.

**Dependency boundary.** The paper argument replaces the indicated \(p_b=1,2\) signs in O, and proves the added \(p_u=1\) layers. The same 192 relaxed / 128 physical-cap boxes still supply the \(p_b=p_u=0,\ h_v=0\) contribution, and the separate 111 / 74 window still supplies \(h_v=1,\ p_u=0\). The combined result therefore retains finite inputs; there is no whole-kernel retirement, native key, or grade change. The source is the NEON Q mathematical return, with the cap/slot distinction, endpoint proof, and true fibres independently checked.

### NEON-D9-1218-T: paper replacement for the two remaining pinned \(p_b=p_u=0\) signs

Keep the true nine-head and width at most five, D9, fixed actual exterior word, \(h_c\ge2\), \(2\le p_d\le h_d\) and the true same-gap order of \(b,c,d\). Write \(Q_j(p)\) for the original score restricted to \(p_v=j,p_c=p\). There is no longest-\(z\) premise. The following replaces the sign certificates, not the original-law count.

**One recovery formula.** In a word with the three independent leaves deleted, write \(k\) for the number of real \(u\)-after holes before the first exterior point; the three true hole lengths are \(n_i=k+h_i+[p_c\le h_i]+[p_d\le h_i]+[p_v=1,\ h_i\ge1]\). If \(F\) denotes the sorted product \(F(l,m,n)=l(m+1)(n+2)\) for \(l\le m\le n\), then the total is \(F(n_w,n_x,n_z)\) and the \(w<c\) numerator is the same product with \(n_w\) clipped to the true before-\(c\) length. The \(x<w\) count is \(F(n_w,n_w,n_z)/2\) when \(n_w\le n_x\), obtained by swapping in the common shorter window, and \(F(n_w,n_x,n_z)-F(n_x,n_x,n_z)/2\) otherwise. Thus a zero-cap leaf lends a factor \(k\) to all three counts, also in the equal-window product used for \(x<w\).

**\(h_v=0\): the eight early words.** For \(k=1,2,3\) the total early multiplicities are \(3,3,2\) and the \(v<u\) multiplicities are \(3,1,0\). Put \(a,b,t=n_w-k,n_x-k,n_z-k\), respectively, and \(p=p_c\); the \(w<c\) cap is \(k+\min(a,p)\). The increment in \(F(k+i,k+j,k+t)\) upon increasing \(t\), for \(i\le j\), is \((k+i')(k+j')\) with \((i',j')=(i+1,j+2),(i,j+2),(i,j+1)\) in the three regions \(t<i,\ i\le t<j,\ t\ge j\). The two corresponding moment polynomials are
\[
 D_m(i',j')=8i'j'+15(i'+j')+33,\qquad D_v(i',j')=4i'j'+5(i'+j')+7,
 \qquad 3D_v-D_m=4i'j'-12 .
\]
Apply the effective-pair rule separately to each product in the exact score. For \(p=2\), if \(a\le2\) or \(b\le2\) the comparison term leaves at least \(60\) (use \(D_m\ge48,\ D_v\ge12\) at every effective pair). When \(2<b\le a\) all four differences are at least \(4ab-12b^2+20b+198\ge98\); when \(2<a<b\), substituting \(b=5\) in the four pieces (\(t<2,2\le t<a,a\le t<b,t\ge b\)) bounds them below by \(359,146,166,198\).

For the two late \(c\) layers with \(h_w,h_x\ge2\), \(a,b\) are common. Their joint unit differences in the five regions \(t=0,1,\ 2\le t<\min(a,b),\ \min(a,b)\le t<\max(a,b),\ t\ge\max(a,b)\) are:
- \(b\le a\): \(8ab+8a-24b^2+64b+553,\ 8ab+8a-24b^2+40b+460,\ 8ab+8a-24b^2+16b+367,\ 8ab-24b^2+64b+327,\ 8ab-24b^2+56b+327\).
- \(a<b\): \(24a^2-40ab-8a+80b+553,\ 24a^2-40ab-8a+56b+460,\ 24a^2-40ab-8a+32b+367,\ 24a^2-40ab-56a+72b+399,\ 24a^2-40ab-16a+72b+327\).

Take \(a=b\) in the first row and \(b=5\) in the second, then the resulting quadratic endpoints or minimum. The lower lists are \(513,300,87,247,207\) and \(505,292,79,119,207\). In \(h_z:0\to1\) the first layer alone crosses \(t=1\), at worst \(-67\); the shared \(t=0\) term suffices. In \(h_z:1\to2\) the second alone additionally crosses \(t=1\), with difference at least 60. For \(h_z:2\to3\), \(p_d=3\) crosses two shared steps, and the single shared steps at \(p_d=2,4\) are at least 87: the exceptional 79 in the second row requires \((a,b)=(4,5)\) and \(t=2,3\), so \(p_d=2\) but \(t\) would already be 4.

If \(h_w\le1\) or \(h_x\le1\), use the corresponding \(p=1\) positive low-cap branches of the same moment argument, **except** for the offset-2 corners omitted by the initial return. At \(a=2<b\) the four differences \(t=0,1,2\le t<b,t\ge b\) are \(270-12b,177-36b,145-16b,161-16b\); only \(t=1\) can cost 3 and it is crossed together with \(t=0\), which pays at least 210. At \(b=2\le a\) they are \(12a+222,12a+81,8a+121,8a+113\), with the middle interval ending at \(a\). Thus the genuine \(h_z\)-steps are positive also in these mixed cases.

At \(h_z=0\), the two moments of \(F(k,k+i,k+j)\) for \(i\le j\) are \(15ij+63i+48j+210\) and \(5ij+17i+12j+42\). The \(b\le a\le p,\ a\le p,\ a<b,\ b\le p<a\) branches give lower bounds \(231,171,231+144p-60\). The \(p=1\) missing low corners \(a=2<b,\ b=2\le a\) have \(441-57b\ge156,\ 351-12a\ge291\). For \(p=2,\ b>2,\ b\le a\) the exact score is \(-12a-45b^2/2+111b/2+609\ge264\). For \(p=2,\ 2<a<b\) the score \(45a^2/2-45ab-69a/2+78b+609\) is bounded below by taking \(b=5\), then \(a\le5\), giving 264. In the high/high late sum the respective formulas are \(-24a-45b^2+66b+1029\) and \(45a^2-90ab-69a+111b+1029\); in either case the lower bound is 114. Low caps have \(Q_0(1)\ge156\) and \(Q_0(2)\ge171\) at this base. This proves \(Q_0(2)\ge171,\ Q_0(1)+Q_0(2)\ge114\) throughout the 192 relaxed / 128 physical-cap boxes without sign enumeration.

**\(h_v=1\): one shortest leaf and two genuine \(v,c\) orders.** As in O, width five forces one leaf cap zero. With \(p_v=1\) the early multiplicities at \(k=1,2\) are \(2,1\). At \(p_c=1\) the two orders in the common gap have the same total \(F\); exactly \(c,v\) hits \(c<v\), and the two \(w<c\) lengths are \(k+1,k+2\) before clipping. At \(p_c=2\) the unclipped length is \(k+3\), and neither head hit occurs. Define
\[
 L(i,j)=4ij+14\min(i,j)+10\max(i,j)+36
       =2F(1,1+i,1+j)+F(2,2+i,2+j).
\]
So if \(Z_p,X_p\) are the true \(F,x<w\) sums over these early multiplicities (one copy for each named order), and \(W_s\) is \(N(w<c)\) with the cap clipped at offset \(s\), the late contributions are \(-5Z_1+6X_1+3W_1+3W_2\) and \(-4Z_2+3X_2+3W_3\).

For \(Q_0(2)+Q_1(2)\), let \(a,b\) be the other two leaves' **early-\(v\)** nonzero offsets; the late offsets are \(a+1,b+1\). Substituting the early moments and \(L\) gives the following short polynomial pieces:
- \(h_w=0\), order \(x,z\): for \(a\le b\) and \(b\le a\), respectively \(-4ab-30a+61b+236,\ -4ab-26a+57b+236\); both are at least 143.
- \(h_x=0\), order \(w,z\): for \(a\le b,a\le2;\ b\le a\le2;\ 2<a\le b;\ 2\le b\le a;\ b\le2<a\), respectively \(53ab+213a+73b+290,\ 53ab+160a+126b+290,\ -4ab-30a+187b+776,\ -4ab-26a+183b+776,\ -4ab-26a+240b+662\). The monotone endpoints are bounded below by 629.
- \(h_z=0\), order \(w,x\): for \(b\le a\le2;\ a\le2,a<b;\ b\le2<a;\ 2<b\le a;\ 2<a<b\), respectively \(53ab+160a-57b^2/2-3b/2+263,\ 57a^2/2-4ab+369a/2-26b+263,\ -4ab-26a-57b^2/2+225b/2+635,\ -4ab-26a-57b^2/2+111b/2+749,\ 57a^2/2-61ab-117a/2+88b+749\). Taking the affine and concave endpoints gives \(446,326,569,84,191\) as lower bounds.

At the double-zero edges the nonzero offset \(s\in[1,5]\) gives \(65s+254\) for only \(z\), \(239-22s\) for only \(x\), and \(152s+269\) for \(s\le2\), \(617-22s\) for \(s\ge2\) for only \(w\); at the common origin the score is 249. Thus the combined \(p_c=2\) score is at least 84.

**The stand-alone late-\(v\) sum, with its low corners.** For \(Q_1(1)\), if \(h_w=0\) then \(Q_1(1)=Z_1+6X_1\). If the other slots are positive, \(Z_1\ge L(3,3)=144\); if \(h_x=0\), \(X_1=Z_1/2\); if \(h_z=0\), \(6X_1=108\) and \(Z_1\ge36\). For \(h_x=0\) and \(h_w>0\), write \(s\) for the late offset of \(z\). Then \(X_1=Z_1-L(0,s)/2,\ W_j\ge L(0,s)\), which gives \(Q_1(1)\ge Z_1+3L(0,s)\ge144\). For just \(h_z=0\), with late offsets \(a,b\in[3,6]\), use \(4ab+10a-12b^2+38b+270\ge342-8(b-3)^2\) when \(b\le a\); for \(a<b\), use \(12a^2-20ab+2a+46b+270\) and put \(b=6\), giving a completed square above 255. Thus \(Q_1(1)\ge144\).

If \(h_w=0\), \(Z_1\ge Z_2\) and \(Q_1(2)=-Z_2+3X_2\), so their sum is at least \(9L(0,0)/2=162\). If \(h_x=0\), let \(a,s\) be the late \(w,z\) offsets at \(p_c=2\). Then \(Q_1(2)=-L(a,s)-3L(0,s)/2+3L(\min(a,3),s)>0\): for \(a\le3\) the bound is \(L(a,s)/2\); otherwise take \(a=6\) in the negative term to get \(25s+48\) or \(13s+84\) according to \(s\le3\) or \(s\ge3\). With only \(h_z=0\) and one small cap, the \(p_c=2\) late offsets have \(a=2\le b\) or \(b=2\le a\); the score is respectively \(86-18b\ge-22\) or at least 32. In the high/high case use the **early** offsets \(a,b\in[3,5]\) (both \(c\) layers have the same early offsets). The full late sum is \(-18b^2+18b+450\ge90\) for \(b\le a\), or \(18a^2-36ab-18a+36b+450\ge126\) for \(a<b\), by \(b\le5\). Consequently the stand-alone late sum is at least 90, and the union of \(p_v=0,1\) for \(p_c=1,2\) is at least \(114+90=204\) on this separate domain.

**True checks and dependency accounting.** T's tails \((271,783,1855)\) and \((15,527,1599)\) give the real \(p_v=0\) two-layer scores \((-150,264)\) and \((-252,1440)\) at \(p_d=2\). For the second tail the three \(k\)-group scores are \((1512,-324,-1440)\) and \((2016,324,-900)\) respectively. The sharper short-leaf factor \(k\), versus \(n_z+2\) for a longest leaf, explains the signed subgroups; neither single \(p_c=1\) assertion is made positive. The two paper replacements are the \(p_b=p_u=0,h_v=0\) **192 relaxed / 128 physical-cap** signs and the distinct \(h_v=1,p_b=p_u=0\) **111 relaxed / 74 physical-cap** signs, including the stand-alone late sum on the same \(111/74\) boxes. Each pair of numbers describes two levels of one domain, not two sets to add. To realize the physical caps, take a true three-point exterior chain, all waiting for \(a,b,u\); release \(c\) only at the third and \(d\) at none, and release each leaf and \(v\) exactly at its chosen cutoff. This gives \(h_d=3\) with both true \(p_d=2,3\) available. Any five-head antichain contains \(v,w,x,z\), so the first exterior name waiting for \(v\) or for a leaf rules out a six-antichain. The degree bounds follow from the displayed head and caps. The formal \(p_d=4\) is not a real fourth hole allowed by its degree. No new count on the older longest-window 90 check, native key or grade is made. Claims outside the pinned domains are not inferred. This is the independently corrected paper version of the NEON T return.
