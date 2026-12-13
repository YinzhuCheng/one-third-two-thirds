# Two actual unsupported exteriors below a common support: the entire D9 neighbor range

## Original geometry and precise extent

Use the true canonical mixed-two-root entrance with fixed original reference \(a,b,u,v,W,r,\ldots\), genuine marked lower ideal \(Q\), and
\[
 D(u)=D(v)=\{a\},\quad D(r)=\{a,b,u\},\quad D(W)=\{a,b\},\quad W<s,\quad r\parallel s,W.
\]
The full actual \(v\)-incomparable roof \(H\), of size 4 through 6, is above \(b,u\), and every one of its names is at or above an actual root \(r\) or \(s\). (This is supplied by the already proved canonical entrance argument even if the original marked ideal has size 9 or 10.) The actual remaining exterior \(E\) is above \(v\). Suppose **exactly two** of \(E\), called \(e_1,e_2\), are above neither \(r\) nor \(W\), with the genuine relations
\[
 e_1<G,\qquad e_2<G,\qquad W<G,\qquad G\parallel r
\]
for one actual \(G\in E\). No comparison between \(e_1,e_2\) is needed: they may be truly comparable in either order or incomparable. In the incomparable case they, together with any roof antichain, are a true antichain, so width four forces \(\operatorname{width}(H)\le2\). The proof below does not need this stronger width bound. Arbitrary further true exterior and roof relations are allowed. Moreover \(e_1,e_2\parallel H\) **on the whole true \(P\)**: a genuine \(h<e_i\) for \(h\in H\) would imply \(r<e_i\) if \(r\le h\), or \(W<s\le h<e_i\) otherwise. A genuine \(e_i<h\) would imply \(v<e_i<h\), contradicting \(v\parallel h\). This is a consequence of actual unsupportedness, not an additional measured cutoff or a feature of the calibration example. Write
\[
 I=\{x\in (H\setminus\{r\})\cup E: x\parallel r\},\quad d=|I|,\quad c=|I\cap H|.
\]
The deleted points \(v,W\) are genuinely incomparable with \(r\), so \(d\le7\). Since \(s,e_1,e_2,G\) have the stated true relations, \(s\in I\), the three indicated exterior names are distinct in \(I\), and \(1\le c\le4\).

Define the three original reverse events \(V=[v\prec u],J=[W\prec v],K=[r\prec W]\). On the actual original extension set, the fixed signed statistic
\[
 F_\theta=(11+3\theta)V+9J+7K-(9+\theta),\qquad
 \theta=
 \begin{cases}
 2&c=1,\\
 8/5&c=2,\\
 4/3&c=3,\\
 1&c=4
 \end{cases} \tag{1}
\]
has nonnegative total. Its coefficients sum to three times the constant. Thus the three original opposite directions cannot all be strict two-thirds majorities. The single choice of \(\theta\) depends only on the actual full-poset \(c\), never on any conditioned order or normalized count.

## 1. Exact two-cutoff score and harmless complete words

If an original word has some actual \(E\) before \(u\), then \(V=1\) and (1) is already positive. Restrict to words with \(u\) before all \(E\). Delete \(a,b,u,v,r,W\) and hold one complete actual order \(\eta\) of the remaining names. Let \(A,B\) be the last genuine gap indices for \(r,W\) before the first respective true successor, counting gap zero and both legal same-gap orders. Their actual predecessors are all among the deleted labels, so these two ranges are full initial intervals. In particular \(A\le d\le7\).

If the first held name is an exterior above \(r\) or \(W\), it forces \(A=0\) or \(B=0\), respectively. The simple early root counts below, with at most one genuine roof \(r\) before the first \(E\), give nonnegative contributions. If the first name is unsupported, it is one of the two actual designated points; which one occurs first affects its true \(b\)-cutoff but not the signed score or any bound below. The common initial gap rectangle for \(r,W\) handles the both-late words when \(A\le B\): the \(F_0\) part cancels paired terms or has positive extra \(r\prec W\) terms, and the additional \(\theta(3V-1)\) sums positively on each actual pair of late slots. When \(A>B\), both cutoffs are positive and \(B\le2\): every label before both first successors is above neither support, so it must be \(e_1\) or \(e_2\).

Here is the exact joint count for \(A>B\). Let \(\beta\) be the true first \(b\)-successor index of \(\eta\) (one more than length if no such successor). If the earlier of \(r,W\) occupies positive gap \(i\), the number of actual root orders is \(2\nu_i\), where
\[
 \nu_i=4+\min(i,\beta-1).
\]
The eight roots preceding first \(E\) and the two additional per permitted late \(b\) gap explain this expression; \(V\) has exactly half the mass since \(u,v\) both precede first \(E\). Their score \(F_0\) is \(\pm7\nu_i\) according to the actual \(r,W\) order. Pair the common real rectangle, including both legal tied orders; the unmatched \(F_0\) terms are precisely \(W\) in gap \(i=1,\ldots,B\) and \(r\) in one of the \(A-B\) later gaps. The added \(\theta(3V-1)\) contributes \(\theta\nu_i(A+B-2i+2)\) over the late placements whose earlier gap is \(i\). The early placements have \(F_0\) sum \(43+22B\); the extra raw \(3V-1\) is \(9A+4\) for \(W\)-zero first, \(-2\) for the \(r,W\) true tie in opposite order at zero, and \(+1\) for each of the \(B\) late \(W\) positions with \(r\) in gap zero. Thus the exact score for \(\eta\) is
\[
 43+22B+\theta(9A+2+B)
   +\sum_{i=1}^B\nu_i\left(\theta(A+B-2i+2)-7(A-B)\right).
 \tag{2}
\]
No late-\(b\) mass or actual tied order is replaced by an assumed equal weight across ordinary extensions.

For \(A\le4\) a positive lower bound is obtained already at \(\theta=1\) (the exact right side is increasing in \(\theta\)); at \(B=1\) a lower bound is \(108-21A\), and at \(B=2\) it is \(255-57A\), using \(\nu_1\le5,\nu_2\le6\) when their coefficients are negative. For \(A\ge5\), throughout \(1\le\theta\le2\) every such coefficient is negative, so the following lower bounds apply:
\[
 P_1(A)=100-35A+\theta(14A+8)\quad(B=1),\qquad
 P_2(A)=241-77A+\theta(20A+14)\quad(B=2).             \tag{3}
\]
In particular for \(c=1,\theta=2\) these are positive even at \(A=7\), and for \(c=2,3\) all \(A\le5\) are settled.

## 2. Every held roof-first word is nonnegative

For a restored order let \(t\) be the number of actual roof labels before first \(E\), counting \(r\) if it is there. With \(W\) initially before \(r\) and \(E\), the true root totals are \(N=18+5t,N(V)=9,N(J)=7+5t,N(K)=0\), giving \(\theta(9-5t)\). With \(r\) before \(W\) before first \(E\), and \(j\) roofs before \(W\), they are \(N=11+3t,N(V)=4,N(J)=3(t-j+1),N(K)=N\), giving \(49+\theta+(21-3\theta)t-27j\). This includes the \(j=1\) \(r,W\) initial tie, of score \(22+\theta+(21-3\theta)t\). With \(r\) before first \(E\) before \(W\), they are \(N=8+3t,N(V)=4,N(J)=0,N(K)=N\), giving \(28+4\theta-(6+3\theta)t\). These are the same ordinary eight root orders and three per available later \(v\) gap of the earlier true-slot model, with the \(W\)-first root split counting additional \(u\) orders before first roof/exterior.

If \(A=0\), \(r\) is fixed in gap zero. Both it and the first held roof precede first \(E\), so \(2\le t\le6\). The \(r,W\) initial tie supplies at least \(24+15t\) by \(\theta\le2\), while the single \(W\)-first term may owe at most \(2(5t-9)\). An early \(W\) after \(r\) with \(j\le4\) is positive (the \(\theta=2\) lower bound is \(51+15t-27j\ge3\)); for \(j=5\) there is at most one early slot, owing at most 9. No \(j\ge6\) slot exists since \(s>W\) and \(|H|\le6\). Late \(W\) has \(t\le5\), at most \(7-t\) actual slots by D9 on \(W\) (incomparable with \(u,v\) and all held names before \(W\)). The \(\theta=2\) lower frame for each is \(36-12t\), negative only at \(t=4,5\), and total debt at most 48. For \(t\ge4\), the residual is at least \(24+15t-2(5t-9)-57=5t-15>0\); for \(t=2,3\) there is no additional debt besides the one \(W\)-first term.

If \(A>0\), first roof is above \(W\) because it is not above \(r\), so \(B=0\). Let \(f\ge1\) be the number of held roofs before first \(E\) and put \(t=f+1\) for the \(r,W\) zero-gap tie. The exact complete group is that tie plus \(\min(A,f)+1\) \(W\)-first terms \(\theta(9-5t)\) and \(A-\min(A,f)\) such terms \(\theta(14-5t)\).
* At \(f=1\), \(t=2\), it is at least \(64-7\theta>0\).
* If \(f>c\), some one of the early roofs is a true \(r\)-successor, so \(A\le c\) and all \(r\) placements precede first \(E\). The lower bound is \(22+21t+\theta(1-3t+(c+1)(9-5t))\). At the choices (1), these are positive for \(t\le6\): decreasing in \(t\), their values at 6 for \(c=1,2,3,4\) are respectively \(30,20,40/3,26\).
* If \(2\le f\le c\), both types of \(W\)-first terms are negative, so \(A=7\) is a lower bound. With \(A\ge f\), the exact full score is
\[
 \Phi(A,f)=43+21f+\theta\bigl[2+9A-(13+5A)f\bigr].
 \tag{4}
\]
As a function of \(f\), \(\Phi(7,f)\) is decreasing at all choices (1). For \(c=2,3,4\), the terminal values \(\Phi(7,c)\) are \(177/5,2/3,0\), respectively. All are nonnegative.

This proves all such individual roof-first signs. We shall still use selected roof-first positive mass from the same genuinely shuffled prefix below; these individual groups have not been spent elsewhere.

## 3. Two legally free early names followed by genuine lower index cuts

All possible negative \(\eta\) groups occur at \(A=6,7\), or at \(A=5,c=4,B=2\). For such a group fix the actual prefix **label set** at the first genuine \(r\) successor (size \(A\)), the entire actual later suffix, and the two actual internal orders of roof names and exterior names in that prefix. All prefix names are in \(I\), since \(A\) is the first real successor cutoff. For \(A=6,7\), the prefix contains both designated names \(e_1,e_2\): omitting either would also omit their genuine common successor \(G\), impossible when at most one member of \(I\) is omitted. For the possibly negative \(A=5,c=4,B=2\) groups, the first two actual held names precede both the genuine \(r\) and \(W\) cutoffs (here \(A=5>B=2\)). Thus they are exactly the two distinct unsupported names in their actual original order, and both are in the prefix. This argument does not require \(e_1<e_2\). Every other prefix exterior is truly above \(W\) because it is not above \(r\) and is not one of the two unsupported names. Every prefix roof is likewise above \(W\).

Write \(a,b'\) for the respective numbers of roof and exterior prefix names, so \(a+b'=A\). A true shuffle between their fixed internal orders has vector \(0\le x_1\le\cdots\le x_{b'}\le a\), where \(x_i\) counts the roofs before actual exterior index \(i\). The only between-order constraints are \(x_i\ge L_i\) for the largest index of an actual roof predecessor of that exterior: \(E\) names above \(v\) cannot be predecessors of a \(v\)-incomparable roof. The true prefix is a lower ideal in the held poset, so all such shuffles retain the entire true suffix. Both \(e_1,e_2\) are incomparable with all prefix roof names (each roof is above \(r\) or \(W\), and every exterior lies above \(v\)), so the two respective \(L_i\) are zero.

The main difficult fixed exterior word begins with the two genuine unsupported names, in whichever of their actual orders occurs (the one possible other type is treated next). For this fixed internal word, \(x_1=x_2=0\) gives \(B=2\) and lower score \(P_2(A)\); \(x_1=0<x_2\) gives \(B=1\), lower score \(P_1(A)\); \(x_1=f\ge1\) gives the exact roof-first score (4). If \(b'\ge3\), fix \(x_3=t\) and the later coordinates, and combine **all** actual \(x_1,x_2\) slots. The signed lower sum is
\[
 T(t)=P_2(A)+tP_1(A)+\sum_{f=1}^{t}(t-f+1)\Phi(A,f).
 \tag{5}
\]
For \(b'=2\) it is simply \(T(a)\).

For \(b'\ge3\) with the actual lower cuts, the fraction of permitted \(x_4,\ldots,x_{b'}\) among weakly increasing tuples in \([t,a]\) (including the indicator \(t\ge L_3\)) is nondecreasing in \(t\). Indeed shifting successive coordinates by \(1,\ldots,b'-3\) identifies each such tuple with a uniform fixed-size subset of an integer interval whose lower endpoint rises with \(t\). Give all integers common independent continuous priorities and select that fixed number of smallest priorities in the allowed interval. Each time the smallest numerical candidate is removed, any selected removed value is replaced by a larger one; the sorted coordinates only increase. This couples every actual lower-index predicate monotonically, including the one at \(t\). We apply this comparison to the **raw** \(T(t)\) carrier after summing all root completions, never to normalized original-extension weights.

Here are the scalar values of (5) needed, scaled by the indicated common denominator. Each row has at most one sign change from negative to positive. For \(b'\ge3\) the unrestricted number of completions at \(t\) is \(\binom{a-t+b'-3}{b'-3}\); the possible \((a,b')\) and the corresponding unrestricted signed lower sums with that same scaling are given in the last column. For \(b'=2\) that column uses \(T(a)\).
\[
\begin{array}{c|c|r|l|l}
 c&A&\text{scale}& \text{scaled }T(0),T(1),\ldots & ((a,b'),\text{scaled sum})\\\hline
2&6&5&-33,577,1372   &((1,5),478),\ ((2,4),2427)\\
2&7&5&-258,321,1077  &((2,5),492)\\
3&6&3&-127,155,572,1015 &((2,4),501),\ ((3,3),1615)\\
3&7&3&-278,-29,351,733 &((3,4),236)\\
4&5&1&-30,46,178,349   &((2,3),194),\ ((3,2),349)\\
4&6&1&-87,-28,86,233,391 &((3,3),204),\ ((4,2),391)\\
4&7&1&-144,-102,-6,117,240 &((4,3),105)
\end{array}
\]
These are evaluations of the fixed scalar moment (5), not original poset, reference, or cut-profile enumeration. The true ranges in the last column exhaust the needed groups: at \(A=7\) we have \(a=c\); at \(A=6\), \(a=c\) or \(c-1\); and at \(A=5,c=4\) a negative \(B=2\) group has \(e_1,e_2\) present and at most one other \(I\)-exterior (namely \(G\)), yielding \(a=2,3\). Multiplying a signed sequence with one negative-to-positive crossing by a nondecreasing nonnegative retention probability preserves a nonnegative total: bound the factor below on the positive terms and above on the negative ones by one common cutoff probability. Thus the genuinely cut sum is nonnegative for each row and each fixed actual suffix and pair of true inner words.

If the exterior own word starts with a true supported name, no exterior-first negative score exists. If it starts with either unsupported name but its second name is supported instead of being the other unsupported name, \(B=1\) whenever an exterior is the very first name. Formula (3) shows a negative possibility only at \(c=3,A=7\): all \(c=4\) potentially negative rows begin their exterior own word with the two unsupported points in their actual order, followed possibly by \(G\), since these are the only three genuine \(I\)-exterior names and \(G\) is above both. At \(c=3,A=7\) we have \((a,b')=(3,4)\). The single-variable lower sequence in \(x_1=f\) (only \(L_1=0\) is needed) is
\[
 (-11,260,131,2)/3,\qquad f=0,1,2,3.
\]
Sum the true \(x_1=0,\ldots,x_2\) first; the partial sums have one negative-to-positive crossing. The same lower-cut coupling applies with \(t=x_2\). The unrestricted multiplicities at \(f=0,1,2,3\) are \(20,10,4,1\), giving positive lower sum \(2906/3\). This closes the last true order without changing the score.

The positive and signed groups above use a partition by true prefix labels, tails and **complete named inner orders**. In particular the portions with \(e_1\prec e_2\) and \(e_2\prec e_1\), if both exist, have disjoint sets of actual extensions. Each raw signed moment is nonnegative within its own complete named inner orders; no group uses the sign or any multiplicity of the opposite relative order, and no equal-probability assertion across exterior orders is made. A positive roof-first \(\eta\) placed in a group is counted only there, not added again as a separate positive group.

Thus the same comparison coefficients prove (1) on the whole original poset whether the two genuine unsupported points form a chain or a true antichain. This needs their common actual \(G\) (otherwise an \(A=6\) prefix could contain only one of them), and does not treat more than two unsupported points or claim whole frozen-key retirement.

For an incomparable calibration with raw masks \((0,0,1,1,3,7,23,55,183,9,9,1563)\), the actual \(r\)-incomparable roof count is \(c=1\). Thus the theorem uses \(17V+9J+7K-11\). The original counts \((Z,N(V),N(J),N(K))=(15662,8280,4326,4710)\) give signed total \(40382>0\); these counts are only calibration and are not a proof input.

## Original scope, not a complete-key claim

The independent checks, including the incomparable case, recovered the exact joint gap count, both same-gap orders, and the monotone retained lower cuts. The signed groups preserve the original labels and true extensions, with no repeated use of the early contributions. The few scalar inequalities used for the parameter \(\theta\) do not scan original configurations.

A native example is one-based cid360/r1, marked strict predecessor masks \((0,0,1,1,3,7,23,55,55)\), literal \(\texttt{012345678}\), followed by actual masks \((9,521,1563)\) for the two unsupported points and \(G\). The true relations \(e_1<e_2<G,\ W<G,\ G\parallel r\) hold here. For the general theorem only \(e_1,e_2<G\) is necessary; the two original exterior orders then have disjoint supports and use the same fixed coefficients. This is a legitimate continuation and not an entire source obligation by itself. The corresponding 52-key mixed-root bank still allows other relations, so this proof does not move its full keys into the paper union.


# Further complete case: the W-supported branch misses both exterior points

## Precise true subfamily

Use the canonical mixed-two-root geometry and original fixed reference \(a,b,u,v,W,r,\ldots\). In particular \(D(u)=D(v)=\{a\}\), \(D(r)=\{a,b,u\}\), \(D(W)=\{a,b\}\), \(r\parallel s,W\), \(W<s\); the full true roof \(H\), of size 4 through 6, consists of \(v\)-incomparable names above \(b,u\) and each at or above \(r\) or \(s\). Let \(E\) denote all actual exterior successors of \(v\). Work in exact width four, D9. Exactly two genuine exterior names \(e_1,e_2\) are above neither \(r\) nor \(W\), and they are truly incomparable. Write \(F\) for the actual set of remaining exterior points above \(W\) and incomparable with \(r\). The hypothesis for this gate is that **every member of \(F\) is genuinely incomparable with both \(e_1,e_2\)**; \(F\) may be empty. This includes the requested true case of a unique W-supported exterior \(F\parallel r\), not above either original unsupported name.

As before \(e_i\parallel H\): an actual \(h<e_i\) would support it via \(r\) or \(W\), whereas \(e_i<h\) would imply \(v<h\). Also each \(h\in H\setminus\{r\}\) with \(h\parallel r\) is genuinely below **every** \(f\in F\). Indeed if not, \(f<h\) is impossible because \(v<f\) and \(v\parallel h\); then \(\{e_1,e_2,r,h,f\}\) would be a true five-antichain. The same width argument with \(\{e_1,e_2,r,f_1,f_2\}\) shows \(F\) is a genuine chain. These are relations in the actual poset, not sampled earlier/later constraints. In particular \(s<f\) follows and need not be independently assumed.

Define
\[
 I=\{x\in (H\setminus\{r\})\cup E:x\parallel r\},\quad
 c=|I\cap H|,\quad k=|F|.
\]
Every exterior in \(I\) is \(e_1,e_2\) or a member of \(F\), so \(|I|=c+k+2\le7\) by D9 on \(r\) (the other two actual \(r\)-incomparables are \(v,W\)). Thus \(c\ge1\) and \(c\le4\) if \(F\ne\varnothing\); the only new \(c=5\) possibility has \(F=\varnothing\).

On the full original extension law use the fixed readouts \(V=[v\prec u],J=[W\prec v],K=[r\prec W]\), and
\[
 S_\theta=(11+3\theta)V+9J+7K-(9+\theta),\qquad
 \theta(1)=2,\quad \theta(2)=8/5,\quad \theta(3)=4/3,\quad
 \theta(4)=\theta(5)=1.
\]
The signed sum is nonnegative. It exits the same three original forward strong majorities, without choosing a price per retained order.

## 1. The common exact slot count, without any common \(G\) assumption

Discard only positive words with some actual \(E\) before \(u\), then delete \(a,b,u,v,r,W\) and fix a real full retained order \(\eta\). Write \(A,B\) for the actual final insertion gaps of \(r,W\) before their respective first genuine successors. The exact two-cutoff computation of the previous paper uses only that there are exactly two unsupported names, not any common \(G\): when first \(\eta\) is unsupported and \(A>B\ge1\), \(B\le2\) and the original signed sum over its true slots is
\[
 43+22B+\theta(9A+2+B)+
 \sum_{i=1}^{B}\bigl(4+\min(i,\beta-1)\bigr)
      \bigl[\theta(A+B-2i+2)-7(A-B)\bigr].
\]
Here \(\beta\) is the true first \(b\)-successor index, and the joint count includes both legal same-gap orders. For \(A\ge5\) its respective lower bounds at \(B=1,2\) are
\[
 P_1(A)=100-35A+\theta(14A+8),\qquad
 P_2(A)=241-77A+\theta(20A+14).                       \tag{1}
\]
The direct actual bounds for \(A\le4\), for \(A\le B\), and for a supported exterior first remain nonnegative as in that same computation.

For a roof-first \(\eta\) with \(A>0\) the real first roof is above \(W\), so \(B=0\). If \(f\) held roof names occur before first true exterior, and \(A\ge f\), its exact score is
\[
 \Phi(A,f)=43+21f+\theta(2+9A-(13+5A)f).               \tag{2}
\]
This sums the \(r,W\) initial tie and the actual \(r\) gaps before/after first exterior. The earlier elementary proof of nonnegativity for \(A=0\), and for \(A>0,c\le4\), is unchanged: only first-roof \(W\)-support and the true count \(c\) are used. For \(c=5\), where \(\theta=1\), it still holds whenever \(A\le5\) (the crude one-roof supply leaves at least \(77-12t\ge5\) at \(t=f+1\le6\)), or whenever \(f\le4\) (at \(A=7\) the worst scalar is \(108-27f\ge0\), with \(f=1\) directly safe). Thus the only further possibly negative roof-first words now have \(c=5\), \(A=6,7\) and \(f=5\); these will be included in the same true prefix sums below.

## 2. The genuinely forced order at a W-supported exterior

For the nonnegative proof it suffices to group the possible debt heads with \(A=6,7\), or \(A=5,c\in\{4,5\}\) and \(B=2\). Fix their actual prefix of \(A\) real \(r\)-incomparable labels before the first true \(r\) successor as a **set**, the entire actual later word, and the actual internal orders of the roof and exterior names of this prefix. The prefix is a true lower ideal in the held poset. Consequently any new legal shuffle inside it preserves the full later word and its genuine constraints. The attachments of \(b,u,v,r,W\) are counted by (1)–(2), not by an equal extension mass for different shuffles.

If a prefix contains any \(f_0\in F\), it contains all \(c\) true \(r\)-incomparable roofs, each preceding \(f_0\). In every legal shuffle, the first such support \(F\)-name literally follows all \(c\) roofs. The only exterior names that can precede it in their fixed exterior inner order are the zero, one, or two genuinely unsupported names; all named order restrictions are preserved. Thus:
* If the outside inner order starts with an \(F\)-name, all \(c\) roofs come before the first exterior and its actual score is \(\Phi(A,c)\), nonnegative from (2) and the previous pointwise bound (here \(c\le4\)).
* If that order starts with exactly one unsupported point before first \(F\)-name, all its true \(x_1=0,\ldots,c\) placements are available. When \(x_1=0\), the genuine cutoff is \(B=1\); the other positions give \(\Phi(A,x_1)\). For \(c=2\), \(P_1\) is nonnegative throughout. For \(c=3\), only \(A=7\) needs a sum: its lower values are \((-11,260,131,2)/3\), giving \(382/3>0\). For \(c=4\), at \(A=6\) the true lower sum is \(-18+77+55+33+11=158\), and at \(A=7\) it is \(-39+81+54+27+0=123\). The \(c=1\) case was already individually nonnegative.
* If that order starts with both actual unsupported names before first \(F\)-name, every genuine pair \(0\le x_1\le x_2\le c\) occurs in the same true order of these two labels; the \(F\)-name and all later exterior names have all roofs before them. The total is bounded below by
\[
 T_{A,c}(c)=P_2(A)+cP_1(A)+\sum_{f=1}^{c}(c-f+1)\Phi(A,f).       \tag{3}
\]
The first term is only the joint \(x_1=x_2=0\) mode, so the shared early roof slots are not paid twice. For \((c,A)=(2,6),(2,7),(3,6),(3,7),(4,6),(4,7)\), the previous exact scalar moment values are respectively \(1372/5,\ 1077/5,\ 1015/3,\ 733/3,\ 391,\ 240\), all positive. The \(c=1\) case has no negative terms. At \(A=5,c\ge4\), an actual prefix containing an \(F\)-name and both unsupported names is impossible (at least \(c+3>5\) labels are required).

In these counts true exterior dependencies or incomparabilities within \(F\), and actual remaining exterior orders, were fixed when taking inner words; none was ignored. Two original relative orders of \(e_1,e_2\) lie in disjoint true internal-order groups. Each is handled with its own actual completions and same fixed \(\theta(c)\); there is no equality-of-weights assumption across them.

## 3. Prefixes with no \(F\)-name

Every prefix exterior is then one of the unsupported names, and each is actually incomparable with every roof. Thus ordinary shuffles of the real two fixed inner words are genuinely allowed. At \(A=5\), negative \(B=2\) requires that both unsupported points occur as the first two true held labels and hence are in this prefix, so there are exactly three roofs; the \(c=4,5\), \(\theta=1\) lower sum from (3) with three roofs is 349. For \(A=6\), if both unsupported names are included then there are four roofs and the same \(\theta=1\) lower sum is 391; if just one is included then there are five roofs, so \(c=5,k=0\), and the full true one-name score is
\[
 -18+77+55+33+11-11=147.
\]
The \(-11\) here is the actual \(f=5\) roof-first debt already announced; it is not also counted elsewhere. For \(A=7\) with no \(F\)-name, the only possible prefix is five roofs and both actual unsupported names, so \(c=5,k=0\); (3) gives \(336\) because \(P_2(7)=-144\), \(P_1(7)=-39\), and the five positive-index roof values are \(81,54,27,0,-27\). This includes the \(f=5\) roof-first debt in its own true sum.

Every sole unsupported prefix at \(A=6\) therefore falls into an actual whole prefix sum, even though no common \(G\) forces both labels into that prefix. The casework partitions by true label sets, tails and complete named inner orders; a positive held word in any of these grouped sums is not re-used elsewhere. Hence \(S_\theta\) is nonnegative on this true full-poset subfamily for all actual \(d\le7\).

For the supplied calibration \((0,0,1,1,3,7,23,55,183,9,9,91)\), \(c=1\) and the supplied exact counts give \(17N(V)+9N(J)+7N(K)-11Z=35958\). This diagnostic count is not used in the proof.

**Boundary.** The proof does not cover a W-supported exterior \(f\parallel r\) genuinely above exactly one unsupported point, because then the five-antichain implication \(I\cap H<f\) need not hold. Nor does it independently cover a common \(G\) above both (the other paper does) or more than two unsupported names. No whole frozen source key is claimed.


Independent review verified the forced chain of W-supported points, the actual one-point prefix where no such chain is present, and the complete true-prefix weights. In particular, c=5 and a first real cutoff of 6 can genuinely omit one named point; the proof accounts for that case. The fixed-reference paper argument still does not treat a W-supported point above just one of the two unsupported labels.


# Unified gate: exactly two unsupported exterior labels

## Main theorem and original hypotheses

Use the true canonical mixed-two-root marked-\(W\) entrance with original fixed reference \(a,b,u,v,W,r,\ldots\) and a genuine marked lower ideal. The fixed roots have
\[
 D(u)=D(v)=\{a\},\quad D(r)=\{a,b,u\},\quad D(W)=\{a,b\},\quad r\parallel s,W,\quad W<s.
\]
The full real \(v\)-incomparable roof \(H\) consists of 4 through 6 labels above \(b,u\), each at or above an actual root \(r\) or \(s\). Every actual exterior \(E\) is above \(v\). There are exactly two genuine points \(e_1,e_2\in E\) above neither \(r\) nor \(W\). **There is no hypothesis on their true mutual comparison, or on which of them is a predecessor of any actual \(W\)-supported exterior.** In particular, no common supported point above both is needed. D9 is assumed throughout.

Write
\[
 I=\{x\in(H\setminus\{r\})\cup E:x\parallel r\},\qquad d=|I|,\qquad c=|I\cap H|.
\]
The actual \(r\)-incomparables \(v,W\) are outside \(I\), so \(d\le7\). The point \(s\) and both unsupported names belong to \(I\) (outside points cannot precede \(r\) by idealhood). Thus \(1\le c\le5\). Every member of \(I\setminus H\) other than \(e_1,e_2\) is truly above \(W\), and every member of \(I\cap H\) is truly at or above \(s\). Moreover \(e_i\parallel H\) in the whole actual poset: \(h<e_i\) would give it true \(r/W\) support, whereas \(e_i<h\) would imply \(v<h\).

On the actual full linear-extension law, with the same three original fixed reverse events \(V=[v\prec u],J=[W\prec v],K=[r\prec W]\), the summed score
\[
 F_\theta=(11+3\theta)V+9J+7K-(9+\theta),\qquad
 \theta(1)=2,\ \theta(2)=8/5,\ \theta(3)=4/3,\ \theta(4)=\theta(5)=1,
 \tag{1}
\]
is nonnegative. The coefficient is chosen once from \(c\) in the actual \(P\); no conditioned order modifies it. This excludes strict two-thirds majorities simultaneously for the three original forward directions.

This theorem combines the common-\(G\) and independent-support proofs and adds precisely the cases not covered by those hypotheses. It does not treat three unsupported points or assert full frozen-key retirement.

## 1. Common actual cutoff bookkeeping

Use the real counts of the common-support proof, which have no dependence on a common \(G\) until its later prefix argument. Omit only words with a true \(E\) before \(u\), which have \(V=1\) and positive score. Delete \(a,b,u,v,r,W\) and hold a genuine complete order \(\eta\) of the remaining points. Let \(A,B\) be the actual final insertion gaps of \(r,W\) before their true respective first successors. These are full initial intervals, respecting both genuine orders in a shared gap. The held prefix of length \(A\) is precisely the actual names in \(I\) before the first true \(r\)-successor (or the entire word if no successor), in particular a true lower ideal of the held poset.

When first \(\eta\) is unsupported and \(A>B>0\), we have \(B\le2\), since each of the first \(B\) held names precedes both cutoffs and thus is one of \(e_1,e_2\). The exact joint calculation including optional late \(b\) and real ties is
\[
 F_\theta(\eta)=43+22B+\theta(9A+2+B)
 +\sum_{i=1}^B (4+\min(i,\beta-1))\bigl[\theta(A+B-2i+2)-7(A-B)\bigr],
\]
where \(\beta\) is the first actual \(b\)-successor index. For \(A\ge5\) its lower bounds at \(B=1,2\) are
\[
 P_1(A)=100-35A+\theta(14A+8),\qquad
 P_2(A)=241-77A+\theta(20A+14).
 \tag{2}
\]
The common-interval swap when \(A\le B\), the individual check \(A\le4\), and the supported-exterior-first case are nonnegative as in the same paper. For \(c\le3\), \(A\le5\) is already nonnegative, and for \(c=1\) these exterior-first counts are positive at every \(A\le7\).

If \(\eta\) begins with a held roof and \(A>0\), its first roof is in \(I\), hence actually above \(W\) and \(B=0\). For \(f\) held roofs before first \(E\), and \(A\ge f\), its exact score is
\[
 \Phi(A,f)=43+21f+\theta\bigl[2+9A-(13+5A)f\bigr]. \tag{3}
\]
This is the one \(r,W\) zero-gap tie and the \(W\)-first slots, separately accounting for \(r\) before or after first exterior. If \(f>c\), some early roof lies truly above \(r\), so \(A\le c\) and all \(r\) slots precede first \(E\). The full common-support proof uses only this actual fact and D9 to give each held roof-first word nonnegative for \(c\le4\), including \(A=0\) by the ordinary true late-\(W\) bound. With \(c=5\), \(\theta=1\), that proof still gives nonnegative words at \(A\le5\) (the crude \(77-12(f+1)\) bound), or at \(f\le4\); the only further possible roof-first debt has \(A=6,7\), \(f=5\), and will be included in a complete shuffle group below.

## 2. A true prefix lemma, conditional only on the actual retained names

For a possibly negative \(\eta\) group fix the actual prefix label set before its first \(r\)-successor, its full genuine suffix, and the complete named internal orders of its roof and exterior names. Write \(a,b'\) for these two sizes. Since the prefix is a genuine lower ideal of the held poset, arbitrary legal interleavings inside it restore no lost relation with the suffix. The interleavings are weakly increasing vectors \(0\le x_1\le\cdots\le x_{b'}\le a\), with actual lower cuts \(x_j\ge L_j\) from roof predecessors of each named exterior; no exterior is below a roof because \(v<E\) and \(v\parallel H\). Each present unsupported name has \(L_j=0\).

If the exterior own word starts with both actual unsupported names, sum their first two unrestricted coordinates jointly, keeping the following names in their true order. With \(x_3=t\) fixed when \(b'\ge3\), the lower signed sum is
\[
 T_A(t)=P_2(A)+tP_1(A)+\sum_{f=1}^{t}(t-f+1)\Phi(A,f).
 \tag{4}
\]
This is \(B=2\) only for \(x_1=x_2=0\), \(B=1\) for \(x_1=0<x_2\), and genuine roof-first otherwise. If \(b'=2\), the entire sum is \(T_A(a)\). The actual lower cuts on \(x_3,\ldots,x_{b'}\) preserve positive unrestricted signs whenever \(T_A(t)\) has a single crossing from negative to positive. Indeed conditional on the first remaining index \(t\), the feasible retention fraction for later weakly increasing coordinates is nondecreasing: shift the successive coordinates by \(1,2,\ldots\) and couple uniform subsets of their integer intervals by common random priorities as the numerical lower endpoint rises. Coordinatewise values only increase. Comparing this nondecreasing factor at the sign crossing gives a nonnegative cut sum. This is a statement about the raw summed scores of the actual words, not normalized extensions of equal weights. It is exactly the previously proved genuine lower-cut lemma.

For one free unsupported exterior first, with the next exterior a genuine support, \(x_1=0\) gives \(B=1\) and bound \(P_1(A)\) while \(x_1=f\ge1\) gives (3). Hold the true \(x_2\) and combine all \(x_1=0,\ldots,x_2\) instead. The same monotone comparison applies when the resulting partial sums have one negative-to-positive crossing. If there is only one exterior in the prefix, all \(x_1=0,\ldots,a\) occur outright.

## 3. Complete actual case accounting

**\(c=1\).** At \(\theta=2\) the first-exterior bounded score (2) stays positive through \(A=7\), and roof-first is nonnegative. No prefix grouping is needed.

**\(c=2,3\).** The only possibly negative \(A=6\) words have \(B=2\) (the \(B=1\) bound in (2) is positive). Their actual first two held labels are both unsupported, so these labels genuinely belong to the prefix, without any common-successor hypothesis. At \(A=7\) the entire real \(I\) is the prefix, hence both are present again. If their actual exterior order begins with these two names (either legal relative order), use (4) and the old scalar rows:
\[
\begin{array}{c|c|c|l}
 c&A&\text{scale}&((a,b'),\text{scaled true-cut benchmark before restriction})\\\hline
2&6&5&((1,5),478),((2,4),2427)\\
2&7&5&((2,5),492)\\
3&6&3&((2,4),501),((3,3),1615)\\
3&7&3&((3,4),236).
\end{array}
\]
The scaled \(T\) rows respectively are \((-33,577,1372)\), \((-258,321,1077)\), \((-127,155,572,1015)\), \((-278,-29,351,733)\), displaying the required sign crossing. These scalar moments are independent of what creates the actual lower cuts. Counts of \(a\) listed exhaust the cases since \(A=6\) omits at most one \(I\)-name and \(A=7\) none. If an exterior own order begins with an unsupported name followed by a support before the second unsupported name, \(B=1\) whenever first \(E\) is first held. Only \(c=3,A=7\) can be negative here. The one-coordinate lower sequence is \((-11,260,131,2)/3\); the unrestricted multiplicities at \(f=0,1,2,3\) are \(20,10,4,1\) since \((a,b')=(3,4)\). Its total is \(2906/3>0\), and its partial sums have one negative-to-positive crossing. The one-free-coordinate form of Section 2 applies. A supported exterior first is harmless.

**\(c=4\).** There is at most one W-supported exterior name \(F\) in \(I\), with no assumption on its genuine preconditions. At \(A=5\) negativity requires \(B=2\), so both unsupported names belong to the actual prefix. Its possible \((a,b')\) are \((3,2)\) or \((2,3)\) according as \(F\) is present. Its exterior order for such a group must start with the two unsupported names. Formula (4) gives the same one-crossing scalar terms \((-30,46,178,349)\), with full lower sums \(349\) or \(194\) as before. If \(A=6\) has both unsupported names in the prefix, there are either four roofs and two exterior names, or three roofs and three exterior names. For an exterior order starting with both, (4) gives the old scalar terms \((-87,-28,86,233,391)\), with full lower sums \(391\) or \(204\). At \(A=7\) both unsupported names and \(F\) necessarily belong to the actual prefix; when the outside order begins with both, the analogous terms are \((-144,-102,-6,117,240)\), full sum \(105\).

It remains only the following actual one-free-coordinate groups. In each row the first exterior of the fixed outside order is one of the unsupported names and the next is \(F\); an exterior order beginning with \(F\) can never create negative words. The cases are exhaustive for \(c=4\): at \(A=6\) the prefix omits at most one element of \(I\), hence cannot lack both unsupported names; at \(A=7\) it omits none. If an unsupported name is absent from an \(A=6\) prefix, \(F\) really is present and the outside inner word contains exactly the present unsupported name and \(F\), in their genuine available order.
\[
\begin{array}{c|c|c|r}
 A&(a,b')&\text{pointwise lower values at }x_1=0,\ldots,a
 &\text{unrestricted signed sum}\\\hline
 6&(4,2)&-18,77,55,33,11&460\\
 6&(3,3)&-18,77,55,33&480\\
 7&(4,3)&-39,81,54,27,0&630
\end{array}
\]
These follow directly from (2)–(3) with \(\theta=1\), taking ordinary shuffle multiplicities \(\binom{a-f+b'-1}{b'-1}\). The partial sums have a single negative-to-positive crossing. The actual cut at \(F\) (and any later cuts) is retained by Section 2, so the corresponding genuine sums are nonnegative. In particular in the formal new case where \(F\) succeeds one fixed unsupported name and not the other, the two possible first unsupported labels are never combined by an assumed symmetry.

**\(c=5\).** There is **no** W-supported exterior in \(I\), since the five genuine roof names and the two unsupported names already use its seven places. At \(A=5,B=2\) both unsupported names are in an otherwise roof prefix; their exact ordinary two-word lower sum is \(T_5(3)=349\). At \(A=6\) either both are included (four roofs, \(T_6(4)=391\)) or exactly one is (five roofs). In the latter case all legal roof/sole-exterior shuffles are actual; the full lower sum is \( -18+77+55+33+11-11=147\). At \(A=7\), five roofs and both actual unsupported names are included, no \(F\) cut exists, and \(T_7(5)=336\). The last roof entry in these actual sums may be negative; these terms are exactly the \(f=5\) held roof-first debts from Section 1, not additional charges. For either relative order of the two unsupported names that truly occurs, the actual groups and weights remain separate.

All groups are indexed by true prefix labels, tails and complete named inner orders. Positive roof-first terms included in their signed prefix group are not also spent elsewhere. The argument combines every required actual order and keeps the same original fixed comparison coefficients throughout the full extension law.

For calibration, the supplied true case with \(F\) above exactly one unsupported point, \((0,0,1,1,3,7,23,55,183,9,9,539)\), lies at \(c=1\). The supplied raw score \(54885>0\) for its original counts is consistent with the fixed \(\theta=2\); no such finite evaluation is used in the theorem.

The independent check confirms that if an actual (A=6) prefix leaves out one of the two named unsupported labels, a supported (F) in that prefix cannot require the absent label. Such a prefix is an actual ideal on its held names. The one freely inserted present unsupported label is still incomparable with all true roof labels; the actual predecessor of (F), if any, remains in its true exterior order, and its actual roof predecessors remain in its true lower cutoff.
