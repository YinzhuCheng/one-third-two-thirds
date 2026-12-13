# V311 A: two fixed inverse comparisons, with actual exterior-word compensation

**Mathematical statement.** In the original finite poset, keep the actual lower ideal labelled \((a,b,u,v,c,r)\) with full predecessor masks \((0,0,1,1,2,5)\); thus \(a<u,v\), \(b<c\), \(u<r\) and no further comparisons on these labels beyond transitivity. The maximum incomparability degree is at most nine. Every actual exterior point succeeds \(c\), succeeds \(r\), or succeeds both \(u,v\). In addition assume one of the following two source-faithful conditions:

* There are two fixed distinct exterior labels \(q_1,q_2\), both minimal in the induced exterior, both above \(u,v\), both incomparable with \(c,r\).
* There is a fixed exterior label \(q\) above \(u,v\), incomparable with \(c,r\), and every other actual exterior label not strictly above \(c\) is above \(q\).

Then, under the original uniform law of all linear extensions,
\[
 \Pr(u\prec b)+\Pr(c\prec r)>\frac23.
\]
The two comparisons are unchanged even when debt is paid by selecting a different exterior word. No minority assumption is used for this inequality. The strict majority reference application uses \(b\prec_T u,r\prec_T c\).

## 1. Exact word measure and first point

Delete only the six marked labels; every legal order of the remaining actual labels is an exterior word, with the same number \(m\) of labels. Fix one word. For each marked letter its upper cutoff is the position of its first actual successor in the exterior word (or the final sentinel); the lower inequalities are exactly the displayed ideal. The lower ideal has no exterior predecessor. Put an independent exponential of rate one on each of the \(m+1\) actual gaps; use the cumulative sums as positions, including the sentinel. The integral of any degree-six homogeneous signed marked volume in these variables times the same positive constant \([m!\,\mathbb E(\sum_{i=1}^{m+1}E_i)^6]^{-1}\) gives its integral over the uniform genuine order simplex of the exterior coordinates in \([0,1]\). This follows by writing independent exponentials as total times independent uniform-Dirichlet proportions. Each complete order has its usual equal volume in \([0,1]^{m+6}\), including all distinct orders of marks in the same exterior gap. In particular we may sum the raw expected signed marked volumes over exterior words, without normalizing each word separately.

Write \(\xi\) for the first exterior position. The marked letters preceding it constitute a lower ideal \(J\) in the six letters. It contains the true support of the first exterior; thus it contains \(19=\{a,b,c\}\), \(37=\{a,u,r\}\), or \(13=\{a,u,v\}\), in the original bit convention. Partition word types by first exterior: \(c\)-first if it succeeds \(c\); otherwise \(r\)-first if it succeeds \(r\); otherwise \(uv\)-first. With first cutoff \(\xi\), the contribution from a low marked order on \(k=|J|\) names has the factor \(\xi^k/k!\), whose expectation is one and which is independent of all residual gaps. In particular the same integer low coefficients apply directly to the expected signed mass for all three kinds of words.

Use score \(3([u\prec b]+[c\prec r])-2\). Here is the complete low calculation; a '*' denotes a comparison for which both letters remain genuinely high. The columns are \(J\), number of low orders, winning low-order counts for the two already determined comparisons, and the constant signed coefficient (unresolved comparison not yet added).
\[
\begin{array}{c|rrrr}
J&\#&[u\prec b]&[c\prec r]&\text{constant}\\\hline
13&2&2&*&2\\
15&8&3&*&-7\\
19&3&0&3&3\\
23&6&1&6&9\\
27&6&0&6&6\\
31&20&4&20&32\\
37&1&1&0&1\\
39&4&2&0&-2\\
45&3&3&0&3\\
47&15&8&0&-6\\
55&10&3&6&7\\
63&45&15&26&33
\end{array}
\]
This is only the computation on the fixed six-mark ideal, not an exterior or cap sign table. It can be reproduced by deleting one last maximal letter at a time; to count a winning low comparison with both names low, add its indicated precedence to the low partial order before using the same recurrence. With one name low, its direction is deterministic. A row is discarded if it omits an actual predecessor of the first exterior; the active base support lists below already discard all rows incompatible with the displayed base support. Further first predecessors cause no problem: a post-first cutoff of zero for any additional such mark automatically forces each term with it still high to vanish.

Hereafter capital \(B,C,R,V\), when used as cap variables, mean the true residual cutoffs measured after the first exterior. A variable of integer shape \(x\) is the sum of the next \(x\) genuine exponential gaps, with zero meaning an empty sum. Denote the shapes by \(b_*,c_*,r_*,v_*\) to separate them from the marks. We always have \(B\le C\) since \(b<c\). Since \(c\) and \(v\) each have four incomparable marks, \(c_*,v_*\le5\): all actual exterior letters up to but excluding a first successor are incomparable, and their number is the residual shape. The same interpretation holds for a missing successor and a sentinel cutoff.

## 2. Ordinary nonnegative words

**\(c\)-first.** The active rows contain 19, hence are \(19,23,27,31,55,63\). All determined coefficients are positive, and any allowed remaining high marked region has nonnegative volume. In particular row 63 gives 33.

**\(r\)-first.** The active rows contain 37 and are \(37,39,45,47,55,63\). Put \(K=BC-B^2/2\), the true area of the residual \(b<c\) pair. The exact expected signed margin is
\[
 \boxed{\mathbb E[(V+3)K]+33+7v_*-6c_*-2\bigl(v_*c_*+\min(v_*,c_*)\bigr).} \tag{R}
\]
Indeed row 37 is \(VK\), row 45 is \(3K\), row 39 is \(-2VC\), row 47 is \(-6C\), and row 55 is \(7V\). The product \(VC\) uses its genuine shared-cap moment: \(\mathbb E[VC]=v_*c_*+\min(v_*,c_*)\), not the product of the separate means.

When \(b_*\ge1\), \(\mathbb E K=b_*(c_*+(1-b_*)/2)\ge c_*\), using \(b_*\le c_*\). Also \(V\) and \(K\) are increasing functions of their common independent nonnegative exponential gaps, so the product inequality for increasing functions gives \(\mathbb E[VK]\ge v_*\mathbb EK\). Thus (R) is at least
\[
 33+7v_*-(3+v_*)c_*-2\min(v_*,c_*)
 \ \ge\ 18+2v_*-2\min(v_*,c_*)\ \ge18.
\]
When \(b_*=0\), \(K=0\) and (R) gives the exact result. For \(v_*,c_*\le5\), if \(c_*\le3\) it is at least \(15+v_*-2\min(v_*,c_*)\ge12\). For \(c_*=4\) it is \(9-v_*-2\min(v_*,4)\); it is nonnegative for \(v_*\le3\), equals \(-3\) at \(v_*=4\), and equals \(-4\) at \(v_*=5\). For \(c_*=5\) it is \(3-5v_*\). The true second exterior roof controls the only remaining debt, as follows.

**\(uv\)-first.** Active rows are \(13,15,31,45,47,63\). Row 13 contributes \(2RK\) plus a nonnegative \(c<r\) term, row 15 contributes \(-7CR+24A\), where \(A\) is the true area \(c<r\) in \([0,C]\times[0,R]\); the other terms are \(32R+3K-6C+33\). Ignoring nonnegative pieces gives
\[
 \mathbb E[-7CR+24A]+32r_*-6c_*+33.
\]
If \(C\le R\), then \(A=CR-C^2/2\) and \(-7CR+24A\ge5CR\). Consequently the margin is at least \(3+32r_*\). If \(R\le C\), then \(A=R^2/2\); the margin is at least
\[
 33-6c_*+r_*\{32-7(c_*+1)\}+12r_*(r_*+1)
 \ge 3+r_*(2+12r_*).
\]
If \(r_*=1\), the exact lower estimate in this second cone is \(82-13c_*\). These estimates hold with the genuine coupled cutoff moments, including \(C=R\).

## 3. The two true donor words

Under the second stated condition, no \(r\)-first word exists: a first exterior label not above \(c\) must be \(q\), since all the others of this kind must follow \(q\). The first letter \(q\) gives a \(uv\)-first word. Thus the strict estimates of §2 already suffice.

Under the first condition, the only possibly negative case is \(r\)-first, \(b_*=0\), \(c_*=5\), \(1\le v_*\le3\). To see this, for \(c_*=4\), at least one of the actual \(q_1,q_2\) must be among the four exterior letters strictly before the first true \(c\)-successor (or sentinel); otherwise there are at least six distinct actual exterior incomparables of \(c\). Thus \(v_*\le3\), since that letter succeeds \(v\). If \(c_*=5\), both \(q_1,q_2\) occur among the five exterior letters strictly before the \(c\) cutoff for the same incomparability-budget reason. The earlier has rank at most four, so again \(v_*\le3\). In the \(c_*=5\) case (R) is exactly \(3-5v_*\), giving debt \(2,7,12\) respectively.

From each negative exterior word, move each of \(q_1,q_2\), separately, to first place, and put half the original debt on the respective resulting word. The original relative order of every other exterior letter is retained. Both moves are legal because the moved point is minimal in the induced exterior poset. Each donor word is \(uv\)-first; its second exterior label is the original first exterior label, a real successor of \(r\). The new first exterior point \(q_i\) is incomparable with \(r\), so the post-first \(r\) cutoff has shape exactly \(1\). By §2 the margin of every such donor is at least \(17\) (or at least \(35\) in the \(C\le R\) cone).

For a fixed donor beginning in \(q_i\), each possible inverse position \(j\) of \(q_i\) in an original word determines at most one original word: delete the initial \(q_i\) and restore it at position \(j\). A negative inverse word must have \(2\le j\le5\), because it was \(r\)-first and both designated labels are among the five letters ahead of the true \(c\) cutoff. The true \(v\) cutoff of this original is at rank at most \(j\), since \(q_i>v\). Thus \(v_*\le\min(3,j-1)\), and the total incoming debt to this donor is at most
\[
 \frac12(2+7+12+12)=\frac{33}{2}<17.
\]
The two sets of possible donor words are disjoint because their first letters differ, and no donor is an adverse \(r\)-first word. Every negative word is therefore paid for with strict surplus, using the common factor of §1. All other words have nonnegative margin, and if there are no negative words, an exterior word starting with \(q_1\) also has strictly positive margin. This proves the original strict two-comparison inequality. There is no per-word change of comparisons or weights.

## 4. Actual native source application, separate from the signed inequality

Native scope: eight normalized original keys, ten aliases, in both width-four and width-five ledgers. The original ordinals are 331, 332, 333, 340, 341, 364, 366, 376, 377 and 400. Native raw tails are \((13,13),(13,15),(13,77),(13,79),(15,15),(15,79)\). The two fixed inverse directions \(u\prec b\), \(c\prec r\) are genuine on every original literal, including 01237546. The original late two named labels remain actual letters of the exterior word, never dummy or uniformly reweighted.

For the first-support assertion, take a minimal actual exterior violating the three filters \(>c\), \(>r\), and \((>u\ \&\ >v)\). No strict exterior predecessor can be present because such a predecessor would also violate all filters. Its full mask on these six therefore omits \(c,r\) and at least one of \(u,v\), so is \(\le11\). In the true \(K_c=P\setminus U(c)\), it canonically preempts the actual raw6 with mask 13 or 15 (the six marks are themselves the genuine canonical prefix). This is impossible. The displayed raw6/7 lie in \(K_c\); the canonical comparison is on genuine topological numberings, not the fixed majority literal.

For raw7=13 or 15, both raw6 and raw7 are actual minimal exterior points with full strict lower sets in the six marks and with \(r,c\) absent. They are incomparable with \(c,r\) because the six marks are a true lower ideal. This is exactly the first stated condition.

For raw7=77 or 79, write \(q=\text{raw6}\); raw7 is above \(q\). If there were any other actual \(K_c\) exterior not above \(q\), take a minimal such label in the full original poset. No strict exterior ancestor remains: an ancestor above \(c\) would force the point above \(c\), and one at or above \(q\) would force the point above \(q\). Its complete predecessor mask lies in the six marks and excludes \(c\), so is at most \(47\). It could come immediately after the true canonical seven-label prefix, preempting the displayed 77 or 79. The second stated condition follows, without requiring the actual \(c\)-exterior to be above \(q\).

**Evidence level:** independently reviewed paper proof. Original reference coverage and absence of any prior paper credit were checked separately in both widths. The sign proof has only fixed six-point low counts, genuine common Gamma moments, and an explicit bounded-multiplicity move on original exterior words. It does not use the old Bernstein signs.
