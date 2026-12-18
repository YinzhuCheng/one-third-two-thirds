# Early prefixes: the coverage argument and a D9 stopping test

Status: source-reading note, not a replay or independent verification of the general proof. The project's working premise is to accept the external proof and study its architecture. Primary source: [Early prefixes and conditional insertion, 2612.02085v1](https://hexagonmath.org/2612.02085v1), [PDF](https://hexagonmath.org/pdf/2612.02085v1). The project also tracks [Fathi's Gold Certificates / balanced-pairs continuation](https://doi.org/10.5281/zenodo.23933091) as the native D9 baseline. The latter supplies a different D9 classification and certificates; it is not the ranks/minima input of Early prefixes, and D9 native keys are not words in the Early-prefixes tree.

## 1. From an arbitrary counterexample to an unavoidable opening

Write \(f(i)\) for the random one-based rank under the uniform law on **all** extensions, \(h_i=\mathbb E f(i)\), and \(d_i=\sum_{j\in D(i)}2^{j-1}\) for the complete strict-predecessor mask after labeling by increasing mean rank. A finite nonchain is a strict counterexample if both directions of every incomparable comparison avoid the closed interval \([1/3,2/3]\). Equivalently its balance constant is strictly below \(1/3\).

| Source | Input and fixed objects | Forced output / role |
|---|---|---|
| [§1, Theorem 1 and reduction](https://hexagonmath.org/pdf/2612.02085v1#page=2) | Any such nonchain. Remove the successive forced unique minima; if needed put a long chain above the poset. | These are ordinal-sum modifications: all remaining original comparisons and ranks after the deterministic index shift keep their laws. Now there are at least two minima and as many label positions as needed. |
| [§1 and its companion inputs; §3](https://hexagonmath.org/pdf/2612.02085v1#page=10) | The whole reduced poset and its original rank means. The companion ranks note is used for pair/rank estimates, not its large-width theorem. The first theorem of `minima/minimal_opening.pdf` supplies the reduction on minima. | Mean ranks are distinct, their order is topological and agrees with the strict majority directions under the counterexample hypothesis. The only minima are labels 1,2 and \(D(3)=\{1\}\). The basic displacement is at most 1.79301; §3 sharpens it to 1.68775440, feeding later caps. These two labels and the first four/five labels below are selected from the original law, not by conditioning on a sampled start. |
| [§1 p. 3; §2 Opening lemma, especially §2.7](https://hexagonmath.org/pdf/2612.02085v1#page=3) | Let \(d\) count all code-1 points and \(b\) count all code-2 or code-3 points. If \(d=1\), the three disjoint starts \(2,12,13\) exhaust the original extensions; each has mass \(<1/3\) (for \(12\), swap to \(21\)). | Thus \(d\ge2\). The opening lemma then forces \((d_1,d_2,d_3,d_4)=(0,0,1,1)\) and \(d_5\in\{2,3,5,7\}\). §2.7 starts from each undesired fourth/fifth code and extends by every eligible nonempty ideal; the earlier/later-child estimates justify the conditional scores used at pruning. |

## 2. How complete coverage is implemented

- **If \(b=0\), §5.** This is absence anywhere in the poset, not just in the named prefix. The proposition assumes the only minima are 1,2, \(d_3=d_4=1,d_5\ne1\), and neither 2 nor 3 occurs as a code. §§5.2–5.3 supply later-child and prefix-probability bounds. In §5.4 the parameter \(d\) is truncated by saturated category \(d\ge10\) before the first stage stops (not by deleting instances with many children). Tests distinguish all counts, exactly the named children, or strictly more than named. One specific seven-label case with \(d=2\) is transferred to §5.5, where all remaining legal continuations are closed by length eleven. §§5.4–5.6 prove this branch by conditional sums over complete fixed exterior words. [§5 proposition](https://hexagonmath.org/pdf/2612.02085v1#page=14), [§§5.4–5.6](https://hexagonmath.org/pdf/2612.02085v1#page=17).
- **If \(b>0\) and \(d_5\in\{2,3,5\}\), §§10–12.** §10 first treats all continuations of the three openings by the ordinary insertion test. Its remaining length-eight words with only two named children are split by whether a third exists anywhere; §§10.1–10.2 exclude the third-child side. For \(d=2\), fifth code 2 or 3 is then closed by ordinary scores or further present/absent splits on later masks; four named nine-label words go to §12. Fifth code 5 goes to §11, whose two-child result does not need \(b>0\) as a hypothesis. For each surviving prefix that requires a later-support split, absence restricts allowed first supports, while presence supplies a rank cap; both sides of each relevant split are checked. [§10](https://hexagonmath.org/pdf/2612.02085v1#page=28), [§§11–12](https://hexagonmath.org/pdf/2612.02085v1#page=30).
- **If \(b>0\) and \(d_5=7\), §§4, 9, 12, 13.** §4 excludes the first third child at any label, so all extensions of the named word forbid code 1. §13.1 prunes through length nine; the 35 residual words with \(d_6=7\) go to §9, eight with \(d_6\in\{23,31\}\) to §12. §§9 and 12 use the first genuinely delayed low-support label when it is required by the branch, with caps from §§7–8 and tighter bounds for particular words. §13.2–13.3 handle the other 45 roots: advance to ten/eleven labels, test the true \(D_{11}\subseteq[5]\) subcase where applicable, and use complementary existence tests \(L(q)\) in the last residual branches. In type p, the possible \(A_q\) are nested; in type s, the presence and absence of \(L(7)\) are complementary. A later code 2 or 3 was never assumed to occur in the first nine labels. [§4](https://hexagonmath.org/pdf/2612.02085v1#page=12), [§9](https://hexagonmath.org/pdf/2612.02085v1#page=25), [§12](https://hexagonmath.org/pdf/2612.02085v1#page=31), [§13](https://hexagonmath.org/pdf/2612.02085v1#page=33).

The traversal's exhaustiveness does not come from the number of rows. Each actual mean-rank prefix \(Q=[n]\) is a lower ideal. Its next point's **complete** predecessor set is an ideal of \(Q\). Thus branching over all its ideals, except those ruled out by necessary conditions already established in that branch, contains the actual path. For a branch split by an existential predicate, either that predicate or its complement applies on the whole poset. Handoffs between tables require that the exact residual words match the receiving roots; §13.5 reports checking those handoffs and requiring a closed leaf for every eligible child. A certificate found on a strict subset of possible continuations does not establish this step by itself.

## 3. Where the contradiction happens

[§2.7 and §6](https://hexagonmath.org/pdf/2612.02085v1#page=20). At a reached terminal branch the **same fixed score** \(G\) for a given poset has nonpositive unconditional expectation by the original rank caps and minority-comparison bounds. §§7–8 supply stronger caps, sometimes involving an original-law event, such as whether the first exterior point precedes the last member of a named ideal. Replacing the probability in a cap by its indicator builds a score; it does not condition the rank inequality on the event.

For each actual complete exterior word \(E\), choose its first point \(F\). Its full support \(D(F)\) lies in \(Q\), and equals the named points with first-position deadline. A gate is a required **subset** of that tied block; e.g. \(\{2\},\{1,3\},\{1,4\}\) (masks 2,5,9) cover the default two-child case. Declared absence of later supports can shrink the upper family. Every physical deadline vector admits an eligible gate at the start of some tie-broken ordering; the checker tests all such deadline orders and all nonnegative integer gaps. Positivity on this possibly larger domain is sufficient; realizability of every tested vector is not needed. The exact conditional sum includes every legal extension projecting to \(E\), with its actual multiplicity. Hence
\[
  0<\sum_E\sum_{\sigma:\,\sigma|_{P\setminus Q}=E}G(\sigma)
    =e(P)\,\mathbb E G\le0 .
\]
The two independent coverage obligations are therefore **every actual poset reaches a tested branch**, and **every original extension of that poset is included in one tested conditional sum for that branch**. Neither the external rank tests nor its integer kernels were run for this note.

## 4. D9 test: bound where the delayed label must first be named

Here D9 means each point has at most nine incomparable partners. For any topological numbering, label \(y\) has \(y-1-|D(y)|\) earlier incomparable partners, so \(y\le 10+|D(y)|\). This is independent of mean-rank estimates. In particular:

| Predicate in the source | Exact last label one needs to read under D9 |
|---|---:|
| some occurrence of code 1 or code 2 | 11 |
| some occurrence of code 3 | 12 |
| \(L(q)\), some \(y>n\) with \(D(y)\subseteq A_q\), \(q=3,7,23\) in §13.3 | 12, 13, 14 respectively |

The horizons are upper bounds, not claims of sharpness in mean-rank order. For any chosen horizon, if the poset ends earlier, simply stop at its last label, or use the same ordinal-sum padding as the external proof. Tighter bounds can use the actual support size or known later incomparable labels. Coupled with that bound, **a D9 trial is to stop at the first late code 2 or 3 on the §9 parent words (or certify its absence by label 12), then try to replace an actual marked rank estimate by a score on this extended ideal**. An initial target is the \(e_9\) term in §9's bound (21), not rechecking all 35 parents. A valid replacement must work over every genuine compatible D9 continuation of the chosen parent, using the original weighted conditional sums and explicit hypotheses. If ordinary caps and inverse-comparison scores cannot suffice, a finite conic obstruction built from true compatible word fibers would refute that proposed score family, not the comparison or conjecture. The trial was resolved by a direct physical exclusion, not by a new score: see §5 below.

This bound selects an entrance in the paper's **mean-rank labeling**, not in the project's [native lexicographic labeling of \(K=P\setminus U(c)\)](NATIVE_FIRST_SUPPORT_GATE_INTERFACE_2026-12-15.md). The first delayed mean-rank label is fixed for \(P\); the first exterior point varies with \(E\). An equality or transfer between those model choices would require its own lemma. The cutoff bound above does not prove such a transfer, alter a catalog grade, or retire an existing rank estimate. For the whole argument, the exact internal verifications of the two companion notes and archive checkers are accepted inputs, not independently checked here.


## 5. Trial result: the physical D9 Type-3 entrance is empty

The proposed score replacement is unnecessary in D9: there are **no** physical posets satisfying the hypotheses of the marked branch. This does not replace any of the width-free paper's conditional sums on abstract deadlines.

**Source scope.** [§9.3, equation (21), pp. 26–27](https://hexagonmath.org/pdf/2612.02085v1#page=26) fixes the mean-rank opening \((0,0,1,1,7,7)\), exactly two code-1 points, and global existence of code 2 or 3. The hypotheses for (21) additionally exclude both masks among the first nine labels, require \(2<j\) in the true partial order for \(5\le j\le9\), and require \(4\) below \(7\) or \(8\). Its event is \(E_9=\{\exists v>9:f(v)<f(2)\}\), measured before any conditioning on an exterior word, and \(e_9=\Pr(E_9)\). The [TeX primary source](https://hexagonmath.org/api/v1/works/2612.02085v1/source?path=balancev2.tex), lines 1964–1989 and 2085–2111, identifies Type 3 by these hypotheses and reports 22 actual length-nine Type-3 records in the ancillary `weights` file. The published source inventory seen here exposes the TeX file, not those individual rows; no unnamed row is claimed to have been identified.

**Midpoint estimate under the original law.** For a fixed label \(y\), condition on a complete realizable word obtained by erasing \(y\) from the original extension. The original conditional law is uniform over the consecutive legal insertions. The least possible rank is one plus the largest rank of a strict predecessor of \(y\), with empty maximum zero; the ranks of these predecessors do not change across its legal insertions. Every possible insertion ranks \(y\) at most \(1+|D(y)|+\iota(y)\), where \(\iota(y)\) is its full incomparability degree: any point ahead of \(y\) is a predecessor or incomparable to it. The conditional mean is the midpoint of these two endpoints (using the upper bound for the latter). Averaging over the word with its **original projection weights**, not uniformly over deleted words, yields
\[
 h_y\le \frac{M(D(y))+|D(y)|+\iota(y)+2}{2}.
\]

Under [§7's general two-child hypotheses](https://hexagonmath.org/pdf/2612.02085v1#page=21), \(h_2\le2.95\) and \(M(\{1,2\})\le3.36\), with no restriction on the fifth or sixth code. In D9, a label of code 2 has \(D(y)=\{2\}\), so \(h_y\le7.475\). A label of code 3 has \(D(y)=\{1,2\}\), so \(h_y\le8.18\). Already the displacement \(1.79301\) from [§1](https://hexagonmath.org/pdf/2612.02085v1#page=2) forces every label \(y\ge10\) to have \(h_y\ge8.20699\). Consequently **every** occurrence of code 2 or 3 is at label at most 9, wherever §7's general hypotheses, D9, and this displacement bound hold.

For §9.3 specifically the bounds \(h_2\le2.75\), \(M(\{1,2\})\le3.15\) and displacement at most \(1.694\) give \(h_y\le7.375\) or \(8.075\), against \(h_y\ge8.306\) if the first such label is late. No choice of a row or of its first exterior word is needed; even the restrictions on which labels have predecessor 2 and on the successor of 4 are unused in this D9 exclusion.

**Effect and limit.** In §9 the marked Type 1, Type 2 and Type 3 tests each require both global presence of a code 2/3 and its absence in a named prefix of at least nine labels. This physical branch is therefore empty in D9; the 17,892 comparisons for (21) are not needed for that restriction. This does not establish their width-free inequality by another argument, exclude the Type-0 branch in general, or match any item in the distinct native D9 catalog. The imported §1 and §7 inputs are retained. No verifier, path enumeration, or finite rank-comparison table was run.


## 6. Third child: D9 truncates §§4 and 10.1 differently

Let \(m\) be the first mean-rank label after 4 with \(D(m)=\{1\}\), if it exists. As in §5 above, work under the original strict-counterexample hypotheses, with only minima 1 and 2. The [§2.1 bound](https://hexagonmath.org/pdf/2612.02085v1#page=4) \(h_1\le1.5\) only needs those minima and \(q=\Pr(f(2)<f(1))\le1/3\): deletion monotonicity keeps the next-step probability for 1 at least \(1-q\) at each original prefix avoiding 1. Thus this bound applies before the third child is excluded; it does not borrow the later two-child hypothesis from §7. The rank midpoint estimate and [§1](https://hexagonmath.org/pdf/2612.02085v1#page=2) now give
\[
  m-1.79301\ \le\ h_m\ \le\ \tfrac12(h_1+\iota(m)+3)
  \ \le\ \tfrac12(h_1+12)\ \le\ 6.75 .
\]
In particular \(m\le8\); it is the mean-rank comparison, not the purely topological position bound of §4 above, that stops the true D9 entrance at 8.

- **[External §10.1–10.2, pp. 28–29](https://hexagonmath.org/pdf/2612.02085v1#page=28).** Before §10.1, the continuation of fifth codes 2, 3 and 5 has already reached the remaining eight-label words in the `live` files; each has exactly the code-1 labels 3 and 4 **among the first eight** (TeX lines 2112–2132). A third child, if any, has \(m\ge9\). Thus the true D9 domain of §10.1 is empty on those parents. No `late.py` bound or `third.txt` marked score of §10.2 is needed there to infer \(d=2\). The preceding ordinary frontier proof and the subsequent two-child continuation are unaffected; this does not retroactively rule out third children in shorter words by degree alone.
- **[External §4, pp. 12–14](https://hexagonmath.org/pdf/2612.02085v1#page=12).** The starting word is only \((0,0,1,1,7)\) (TeX lines 881–907). The absence of a third child through label 8 is not an initial assumption. The special caps, start-event score and the \(\eta=21\) rows require \(m\ge9\) and \(m>n\) (TeX lines 968–992). This marked domain is empty in D9. At \(n=7\) the traversal expressly sends \(d_8=1\) to a separate branch. A first third child at 6 or 7 is also allowed by the structural opening; neither can enter an \(\eta=21\) test. In the source these early cases are covered by the ordinary traversal, not by the late comparison. \(\eta=0\) means the **ordinary score**, not a predicate equivalent to \(m\le8\); only the marked late slice can be replaced wholesale. The published prose does not identify a specific ordinary row for either \(m=6\) or \(m=7\).

**Two early exclusions, not a full replacement.** The original displacement bound gives \(\iota(m)\ge 2m-8.08602\). To sharpen it, [§3's claim](https://hexagonmath.org/pdf/2612.02085v1#page=10) applies under \(\delta(P)\le1/3\) without any third-child or width restriction and gives displacement at most \(1.688\). Thus \(\iota(m)\ge2m-7.876\). A code-1 label \(m\) has exactly \(m-2\) earlier incomparable labels, which gives the following **necessary** budgets.

| \(m\) | Minimum total incomparable degree | Minimum number of later incomparable labels |
|---|---:|---:|
| 6 | 5 | 1 |
| 7 | 7 | 2 |
| 8 | 9 | 3 |

So an actual remaining \(m=8\) case would saturate the D9 budget. For example, \(m=8\) with at most two later labels incomparable to 8 is impossible under the stated original-law hypotheses.

A separate early subcase permits this degree to be nine. Suppose \(m=8\) and \(D(7)\) contains even one label strictly above 1 (for example label 3). Then \(7\parallel8\), \(D(8)=\{1\}\subseteq D(7)\), and the strict-counterexample comparison gives \(\Pr(f(8)<f(7))<1/3\). Apply [§8, Eq. (16), p. 22](https://hexagonmath.org/pdf/2612.02085v1#page=22) to \(x=7,y=8\). Its count \(\#\{v\in D(7):D(8)\subseteq D(v)\}\) is at least one. Therefore
\[
 h_8\ \ge\ h_7+\tfrac14(h_7-h_1)+\tfrac13+\tfrac{5}{24}
 \ \ge\ 1.25(5.312)-0.25(1.5)+\tfrac13+\tfrac{5}{24}
 \ =\ \tfrac{1021}{150}\ >\ 6.75 .
\]
This early condition is compatible with actual topological prefix data even when 8 has degree nine: take the complete masks \((0,0,1,1,7,15,31,1,127,383,895)\). The last three labels form a chain above the first seven and are incomparable with 8. This is a true D9 model with those structural relations, not a claim that the displayed order satisfies the counterexample's mean-rank conditions. In general \(m=6,7,8\) are not fully excluded by the present argument and still require the early proof or a further structural theorem. No external certificate was run and no native D9 entry was changed.


## 7. Two actual ideals and a one-sided D9 alternative

**Reading the two-ideal proof.** [Early prefixes §3, pp. 10–12](https://hexagonmath.org/pdf/2612.02085v1#page=10), [source lines 675–879](https://hexagonmath.org/api/v1/works/2612.02085v1/source?path=balancev2.tex). Assume \(\delta(P)\le1/3\). If necessary dualize so an index \(m\) realizes the largest absolute displacement as \(D_*=m-h_m\). Bottom ordinal padding preserves this and the original waiting times. The two cuts are the actual mean-rank ideals \(I_l=[m-l]\), for **both** \(l=0,4\) in this one poset. There is no choice of a favorable sampled prefix, and no assertion that their projected laws are independent. With \(t_j=h_m-h_{m-j}\), \(u_j=w_{m-j}\), the cut displacement is \(D_*-l+t_l\). Thus the companion rank note's weighted ideal bound, used once per cut, gives
\[
 D_*+1\le \tau+l-t_l+\sum_{j\ge l}F_{lj},\qquad
 F_{lj}=\Gamma_{lj}-\lambda_{lj}(t_j-t_l+\tau),\quad\tau=.65.
\]
Here the main text describes \(\lambda_{lj},\Gamma_{lj}\) as the last-place probability and truncated sum from Appendix C, zero when \(m-j\) is not maximal in the ideal. Algebraically weighting the **two upper bounds** by .9 and .1 proves
\[
 D_* \le -.35+.1(4-t_4)+.9\sum_{j\ge0}F_{0j}+.1\sum_{j\ge4}F_{4j}.
\]
The contribution of the second ideal is a charge at the same wait sequence but with a different, constrained span \(t_j-t_4\), not the same cut rescaled.

What is imported versus computed:

1. The ranks companion (Appendices A–C) supplies the input \(D_*\le1.79301\), pair spacing and insertion inequalities, and the ideal charges (including the nine offset lines in \(\lambda\)). The separate minima note supplies four-label spacing. Together with maximality these give \(\max(.7j-.072,j-3.587)\le t_j\le j\). In particular they are not consequences of an incomparability graph count.
2. The pair refinement \(g\) uses the checked parameter intervals in `gates.dat` and their rounded affine/constant envelopes in `check_g.py`. Both wait coordinates matter. For comparable \(i<j\), \(h_j-h_i\) is at least both waits: \(j\) is a successor of \(i\), and \(i\) is a predecessor of \(j\); the first-successor identity yields the bound for \(w_i\), and the predecessor maximum gives the bound for \(w_j\). This justifies the comparable-pair cap before adjoining the original \(g_0\).
3. In each cut only positive charges need be kept; at the boundary \(j=l\) the paper uses \(1-\tau/u_l\). Above the boundary it upper bounds the charge by lower spans, upper wait, and compatible affine constraints in the one parameter \(\lambda\). The positive part vanishes past \(j=44\) because the span grows faster than the maximum wait. A finite state calculation (`replay.cpp`) retains lower wait/span and an upper accumulated charge, using the same step at the two cuts. At the second cut it incorporates .1\((4-t_4)\) by summing .1 times each step loss \(1-(t_j-t_{j-1})\) through \(j=4\). Dominance pruning is valid because weakening lower coordinates only relaxes future transitions and retaining a higher accumulated bound never loses an upper bound. The reported final weighted charge with the correction is \(2.03775440\), giving \(D_*\le 1.68775440\). This note does not rerun either finite calculation. The public main text identifies the companion inputs but does not reproduce Appendix C's definition of the truncated sum or its offset table here.

**A directly checkable original-law cut moment.** For any true ideal \(I\) of size \(k\) and each maximal \(a\in I\), freeze a complete real extension \(\rho\) of \(P-a\). Let \(L\) be the last rank of \(I-a\) in \(\rho\) (zero when empty), \(S\) the first strict successor rank of \(a\) there (or \(|P|\)), and \(K=(S-L)_+\). The eligible slots making \(a\) last in \(I\) have \(L\) through \(S-1\) old labels before \(a\); all strict predecessors of \(a\) are already in \(I-a\). If \(\lambda^P_a\) is the probability under the **whole** poset law of this last-place event and \(Q_a\) its first rank moment, counting actual completions gives, with the expectation uniform on \(P-a\),
\[
 \lambda^P_a=\frac{e(P-a)}{e(P)}\,\mathbb E K,\qquad
 Q_a=\frac{e(P-a)}{e(P)}\,\mathbb E\!\left[K\frac{L+S+1}{2}\right].
\]
For \(I=[k]\), put \(C_a=Q_a-(h_a-1)\lambda^P_a\) and \(Y_I=\#\{v\notin I:f(v)<\max_{i\in I}f(i)\}\). Then
\[
 k-h_k+1=\sum_{a\in\max I}\big(C_a-\lambda^P_a(h_k-h_a)\big)-\mathbb E Y_I .
\]
Indeed the sum of the \(Q_a\) is \(k+\mathbb E Y_I\), and the last-place events partition the original extensions. This exact identity isolates an original cut mass, a rank moment, and a nonnegative crossing correction. It is an independently derived interface; in the absence of the companion definitions, \(C_a\) is **not** identified with the external \(\Gamma_{lj}\), and no companion charge bound is claimed for it.

**D9 trial: the directional cut at a small-support label.** Retain from §1 only that in the mean-rank order of a strict counterexample the reverse pair probabilities are below \(1/3\). Do not use the numerical displacement. For a label \(k\) with \(s=|D(k)|\), the exact signs are
\[
 k-h_k=\sum_{i<k,\,i\parallel k}\Pr(f(k)<f(i))-
             \sum_{i>k,\,i\parallel k}\Pr(f(i)<f(k)).
\]
The \(k-1-s\) earlier incomparable partners give \(h_k\ge(2k+1+s)/3\); the *later* incomparable count bounds the opposite displacement. Combining this lower bound with the midpoint upper bound of §5 gives in D9 \(k\le(3M(D(k))+s+31)/4\). With the same input caps as above this alone puts codes 1, 2, 3 by labels 9, 10, 10 respectively, not yet 8, 9, 9.

More precisely, let \(A_k\) be the sum of \(1/3-\Pr(f(k)<f(i))\) over the earlier incomparable \(i\); let \(B_k\) be the sum of \(\Pr(f(i)<f(k))\) over the later incomparable \(i\). Let \(J_k\) count the incomparable partners after the first true successor of \(k\) in the original extension (zero if none). In each erased word the latest possible rank is \(s+\iota(k)+1-J_k\), and \(J_k\) is unchanged by reinserting \(k\). Consequently
\[
 A_k+B_k+\tfrac12\mathbb E J_k
 =\tfrac12\big(M(D(k))+s+\iota(k)+2\big)-\tfrac{2k+1+s}{3}.
\]
The imposed D9 caps bound the right side by \(3/4\) for code 1 at 8, \(1/12\) for code 1 at 9, and \(17/120,\ 77/150\) for code 2, 3 at 10 respectively. These are the actual one-sided budget targets. By comparison, a uniform displacement would need to be \(<2.25\) to remove code 1 at 9, \(<1.82\) to remove both codes 2/3 at 10, and \(<1.25\) to remove code 1 at 8 by the midpoint alone. Different bounds are sufficient for the structural §8 subcase (see §6 above).

**A physical successor cutoff when the third child is label 8.** Return to the D9 branch of [§4](https://hexagonmath.org/pdf/2612.02085v1#page=12) with \(m=8\), and now retain the [§3](https://hexagonmath.org/pdf/2612.02085v1#page=10) displacement bound \(1.688\) as well as the [§1](https://hexagonmath.org/pdf/2612.02085v1#page=2) strict majority orientation in mean-rank order. As in §6 of this note, \(h_1\le1.5\), \(h_8\ge6.312\), \(D(8)=\{1\}\), and its full incomparable degree is nine: the six labels 2 through 7 and exactly three later labels. The exact midpoint formula gives
\[
 \mathbb E J_8=h_1+12-2h_8\le 0.876 .
\]
If the *smallest mean-rank label* that is a true successor of 8 were \(r=9\) or \(10\), at least two later incomparable partners \(s,t\) of 8 would have labels larger than \(r\). In the original law each event \(f(r)<f(s)\), \(f(r)<f(t)\) has probability \(>2/3\). Each implies its respective partner appears after the *first actually occurring true successor* of 8, so both individual indicators are counted in \(J_8\). Linearity gives \(\mathbb E J_8>4/3\), without needing the events to be disjoint or independent. Thus **labels 9 and 10 are both incomparable with 8**; they cannot be predecessors in mean-rank order. If there is any successor then its smallest label is at least 11. This is a deduction for the original D9 law, not a claim by the paper, and it does not close every early label-8 case. The separate \(D(7)\) exclusion in §6 of this note remains available.

A paper route **does** cover the actual §9.3 Type-3 trial without any numerical displacement: for \(k=10\) of code 2 or 3, assume \(D(k)\subseteq D(9)\). This holds in the (21) branch because \(2<9\) and the absence of an earlier code 2 forces \(1<9\). First assume code 2: \(h_9\ge20/3\), so [§8 (16)](https://hexagonmath.org/pdf/2612.02085v1#page=22), even dropping its nonnegative intervening-predecessor term, gives \(h_{10}\ge20/3+1/3+(20/3-2.95)/4>7.475\), contrary to the midpoint upper bound. For code 3 use \(h_9\ge7\) and \(M(D(10))\le3.36\), giving \(h_{10}\ge7+1/3+(7-3.36)/4>8.18\). Here \(9\parallel10\) by the small support, and the original reverse comparison is within the hypothesis of (16). For the third-child trial with \(k=8\) or 9, if one earlier label \(i\ge7\) lies above 1, it has at least two predecessors (otherwise it is an earlier third child). Then \(h_i\ge17/3\), and the same bound gives \(h_k\ge169/24>6.75\). For \(k=8\) this uses \(i=7\). These are conditional structural replacements, not a new unconditional displacement theorem.

**Missing data at the boundary.** Fixed crossing edges do not determine the defect \(J_k\) or even the signed pair mass. For a true cut \(I=\{a,b\}\) take \(a<b,\ a<c,\ b<d\), with \(b\parallel c\). If \(c<d\) there are two original words and \(\Pr(c\text{ before }b)=1/2\), \(\mathbb E J_b=0\). If instead \(c\parallel d\) there are three original words and the corresponding values are \(1/3\) and \(1/3\). In both models the *same* single pair crosses the cut as an incomparable pair; the position relative to the actual successor \(d\) changes. This is a countercontrol to reconstructing original weights from cross-edge counts, not to a proposed strict-counterexample theorem. For the branches not meeting the predecessor containment above, the missing step is an original-law lower bound on a fixed directional margin (e.g. \(\Pr(f(9)<f(i))\le1/4\) for an earlier incomparable \(i\) at a code-1 position 9, together with the other strict bounds), or on the corresponding successor-crossing term in the exact budget. No full replacement or catalog grade is asserted.


**Early label 8: the complete predecessor set of label 7 reduces to \(\{2\}\).** Keep the same [§4](https://hexagonmath.org/pdf/2612.02085v1#page=12) strict-counterexample opening \((0,0,1,1,7)\), D9, and first third child at 8. The independent §8(16) filter recorded in §6 excludes a true predecessor of 7 lying above 1. Thus 3, 4 and 5 are excluded from \(D(7)\), leaving only \(\{1,2,6\}\) as possible members. The empty support is impossible (only 1,2 are minimal) and \(\{1\}\) would make 7 the third child. If \(6\in D(7)\), then 6 cannot lie above 1. Among labels \(1,\dots,5\) its only possible predecessor is consequently 2, and \(D(6)=\{2\}\) because 6 is not minimal. The four candidate supports are exactly the remaining possibilities allowed by this test:
\[
 D(7)\in\big\{\{2\},\{1,2\},\{2,6\},\{1,2,6\}\big\}.
\]

For the two supports containing 6 there is a paper-and-pencil exclusion, uniform in *all* compatible later relations. Under the original law, \(2h_2\le h_6\) since 2 is minimal and \(2<6\). Likewise \(2h_6\le h_2+h_7\) by \(D(6)=\{2\}\) and \(6<7\). Both use the [§1 first-successor identity](https://hexagonmath.org/pdf/2612.02085v1#page=2) and the specified genuine successor as an upper bound for the first successor's rank. Among labels 1 through 5, four are incomparable to 6, so the original signed-rank identity and the strict majority bound give \(h_6>6-4/3=14/3\). It follows that
\[
 h_7\ge 2h_6-h_2\ge\tfrac32h_6>7.
\]
But \(h_8>h_7\) and the D9 midpoint bound is \(h_8\le6.75\). This argument depends on neither later-point placement nor the external two-child bounds in §7.

For \(D(7)=\{1,2\}\), the already noted containment case applies: \(7\parallel8\), \(D(8)=\{1\}\subseteq D(7)\). The two earlier predecessors give \(h_7>17/3\), and [§8(16)](https://hexagonmath.org/pdf/2612.02085v1#page=22) implies \(h_8>(5/4)(17/3)-1.5/4+1/3=169/24>6.75\), even discarding the intervening-predecessor term.

The **remaining** true shape is \(D(7)=\{2\}\), together with the previously proved \(8\parallel9,10\) and the ninth incomparable partner of 8 at a later label. In that shape there is no predecessor containment \(D(8)\subseteq D(7)\). Formula (18) has the original event \(B=\Pr(f(7)<f(1))\le\Pr(f(2)<f(1))<1/3\), but the coarse \(h_7>16/3\), \(h_1\le1.5\) and even the formal \(B=0\) endpoint give a lower bound starting at \(53/8<6.75\), not a contradiction. Closing this shape needs extra true-law information or a different comparison; no claim about its completion or the native catalog is made.


**One saturated private successor: a fixed pair in the residual support.** Use the same true early-8 shape of [§4](https://hexagonmath.org/pdf/2612.02085v1#page=12), with \(D(7)=\{2\}\), \(D(8)=\{1\}\), the nine incomparable partners of 8, and the original-law input \(h_1\le1.5,\ \Pr(f(2)<f(1)),\Pr(f(8)<f(2))<1/3\). Do not assume the sign or strength of the comparison of 7 and 8. A structural sufficient condition is
\[
 U(7)=U(8)\mathbin{\dot\cup}\{w\},\qquad
 s<w\quad\text{for every other point }s\parallel 8,\ s\ne w.
\]
Then \((7,8)\) is strictly balanced.

For the exact two-way exchange, set \(A=\{f(7)<f(1)\}\), \(B=\{f(8)<f(2)\}\), \(C=\{f(w)<f(8)\}\). The blocked forward words are \(A\cup C\), the blocked reverse words are \(B\), whence
\[
 2\Pr(f(7)<f(8))-1=\Pr(A\cup C)-\Pr(B).
\]
The relation \(U(7)\subseteq U(1)\) follows from \(1<8\) and \(1<3<w\). Thus in \(A\) one can swap 1 and 7: the swap crosses no successor of 7, and 2 stays before both swapped positions. Its injective image stays in \(\{f(2)<f(1)\}\) and is disjoint from \(A\), so \(\Pr(A)\le\Pr(f(2)<f(1))/2\).

Freeze a genuine word after deleting 8. To contribute to \(C\), \(w\) must occur before every successor of 8 in that word. On such a word \(w\) is exactly at **actual rank** 10: it follows the other eight incomparable partners and also 1, and all other labels are successors of 8. There are \(11-r\) true slots for 8, where \(r=f(1)\) is unchanged on reinsertion; precisely one puts it after \(w\). Since 3,4,5 and \(w\) follow 1 in that ten-letter initial segment, \(1\le r\le6\). The pointwise chord bound \(1/(11-r)\le 1/10+(r-1)/50\), with zero contribution on the ineligible words, gives \(\Pr(C)\le11/100\) after averaging with the original projection weights. Hence the signed comparison lies strictly between \(-1/3\) and \(1/6+11/100=83/300<1/3\).

For comparison, \(U(7)\subseteq U(8)\) supplies a different, one-sided exit under the strict counterexample assumptions. With all other order-polytope coordinates fixed, 7 and 8 are independently uniform on their respective true intervals. On \(f(1)<f(2)\) both ends of 8's interval are weakly to the left of the respective ends for 7. Thus the conditional \(7\)-before-\(8\) probability is at most \(1/2\). Averaging with the original fiber weights gives at most \((1+\Pr(f(2)<f(1)))/2<2/3\). This excludes the strict-majority branch, but alone does not assure both endpoints for a fixed comparison in a general poset.

**Physical calibration.** The complete masks \((0,0,1,1,7,15,2,1,63,319,895,2047)\) have degrees \((2,4,4,5,4,3,8,9,2,2,1,0)\). Prefix/suffix ideal recurrence and direct original-word recursion independently give \(1205\) extensions, rank sums \((1600,2910,4170,4744,7380,7888,8020,8030,10062,11596,13130,14460)\), and \(N(7\text{ before }8)=605\). The true mean ranks therefore respect the displayed labeling. Here \(w=11\), \(U(7)=\{11,12\}\), \(U(8)=\{12\}\), and the counts of \(A,B,C,A\cap C\) are \(40,155,125,5\), respectively. This model realizes the residual geometry, not strict imbalance; it is a calibration for the new sufficient condition. When \(w\) does not wait for all other incomparable points of 8, the one post-\(w\) slot may turn into several. One then needs the actual earliest-successor cutoff and the number of eligible slots after each missed label; the preceding bound does not claim to cover that case.


**One omitted predecessor still permits the same fixed comparison.** Keep the original-law hypotheses of the preceding fixed-pair result and \(U(7)=U(8)\mathbin{\dot\cup}\{w\}\). Allow \(D(w)\) to contain seven of the other eight points incomparable with 8, omitting just \(c\). The missing predecessor relation \(c\notin D(w)\) is not itself the event \(f(w)<f(c)\). If \(p_c=\Pr(f(w)<f(c))\le7/15\), the original \((7,8)\) is still strictly balanced.

In a real word after erasing 8, restrict to \(w\) before all strict successors of 8; other words contribute zero to \(C=\{f(w)<f(8)\}\). Write \(r=f(1)\), \(b=\mathbf 1_{\{f(w)<f(c)\}}\) and \(J=J_8\) for the number of incomparable points after the first true successor (zero with no successor). In this slice \(0\le J\le b\); \(w\) has actual erased rank \(10-b\), since all incomparable labels other than \(c,w\) are already below it and 1 is also below it. At least \(3-b\) of 3, 4, 5 are after 1 and before \(w\), so \(r\le6\). There are exactly \(11-r-J\) available holes and \(1+b-J\) after \(w\). Consequently
\[
 \frac{1+b-J}{11-r-J}\le\frac{1+b}{11-r}
 \le\frac1{10}+\frac b{10}+\frac{r-1}{25}.
\]
The last estimate uses the same chord on \(1\le r\le6\) and \(b\le1\). The events defining \(b\) and \(r\) are unchanged on reinserting 8. Averaging over the entire original projection law (including the zero contributions) gives \(\Pr(C)\le 3/25+p_c/10\le1/6\), with bound \(23/150\) when \(p_c\le1/3\). The exchange for \(A\) is still valid because \(w\) truly waits for at least two of 3, 4, 5, hence \(U(7)\subseteq U(1)\). So the signed comparison is at most \(\Pr(f(2)<f(1))/2+1/6<1/3\), and at least \(-\Pr(f(8)<f(2))>-1/3\).

If \(w\) is fixed to be the third incomparable partner later than 8, after 9 and 10, every possible \(c\) has earlier mean-rank label. The strict-counterexample directions then give \(p_c<1/3\) automatically. For a more general choice of \(w\), an omitted point with a later label does not imply this direction. The sufficient \(7/15\) bound is an original probability condition and is independent of how the labels were chosen.

A nonempty calibration for the wider bound has complete masks \((0,0,1,1,7,13,2,1,63,319,383,2047)\), with \(w=11,c=10\). Direct original-word counting and independent ideal recurrence give \(2365\) extensions and \(N(w\text{ before }c)=1080,\ N(7\text{ before }8)=1224,\ N(2\text{ before }1)=665,\ N(8\text{ before }2)=339\). The degree vector is \((2,5,4,5,4,4,8,9,2,3,2,0)\), and the rank sums \((3110,6094,8114,9187,14664,15264,15336,15745,19872,24126,24578,28380)\) strictly increase. Here \(p_c\) is above \(1/3\) despite the mean-rank order, but below \(7/15\). This is a true calibration of the fixed-pair sufficient condition, not a strict counterexample. No further omission is claimed.


## 8. Fixed-label gap lemma: bound the bad slots, reserve a real recipient

**Lemma (original uniform law).** Take a finite labeled poset \(P\), a fixed signed score \(G\) on its complete extensions, and a movable label \(q\). Erase a fixed set \(C\), which contains \(q\) and may also contain other labels to be restored, and fix one real projected word \(\beta\) on \(P\setminus C\). A \(q\)-slot \(g\) is a gap in \(\beta\) realized by at least one full restoration. Write
\[
 \Phi_\beta(g)=\sum_{\substack{\sigma:\ \sigma|_{P\setminus C}=\beta\\
                    q\text{ is in gap }g\text{ relative to }\beta}} G(\sigma).
\]
This is the aggregate score, not the conditional expectation. Let \(\mathcal B_\beta\) be any proposed set containing every negative slot of this carrier. Suppose:

1. Every designated bad slot is after the same set \(W\) of retained witnesses, and no member of \(W\) is a true predecessor of \(q\). Let \(B\subseteq C\setminus\{q\}\) consist of distinct erased names already known to be incomparable with \(q\); write \(\iota(q)\) for its full incomparable degree.
2. Each bad slot has aggregate score at least \(-D_\beta\). There is an identified earlier recipient \(g_*\notin\mathcal B_\beta\) of aggregate score at least \(S_\beta\). For a recipient obtained by moving \(q\) left, verify that all its retained true predecessors precede the new slot. This makes the shift valid in the induced word; it does **not** show that a desired restoration of the erased names is legal. Check those genuine release and cutoff requirements separately. If \(S_\beta\) is obtained from a selected collection of full restorations, the score of everything else in the recipient must be accounted for, for example by proving the rest has nonnegative aggregate score.

Then, whenever there is at least one designated bad slot,
\[
 |\mathcal B_\beta|\le K_\beta:=1+\iota(q)-|W|-|B|,\qquad
 \sum_g\Phi_\beta(g)\ge S_\beta-K_\beta D_\beta.
\]
In particular no bad slot exists if \(|W|+|B|>\iota(q)\). A nonempty bad carrier is paid if \(S_\beta\ge K_\beta D_\beta\). For strict positivity one needs a strict reserve in some carrier or separate unspent positive mass.

**Proof of the slot bound.** Each witness is ahead of \(q\) in an actual bad restoration, hence cannot be its successor, and has already been ruled out as a predecessor. Thus it is incomparable with \(q\) in the *full* poset. Between the earliest and latest actual bad gaps, each crossed retained letter is behind \(q\) in one real word and ahead in another, so it too is genuinely incomparable with \(q\). All these distinct crossed letters are to the right of all witnesses and none is erased. The number of designated gaps minus one is at most the number of crossed retained letters, giving the bound without assuming bad gaps contiguous. The score bound follows by summing each original extension once; in particular \(\sum_\beta\sum_g\Phi_\beta(g)=e(P)\mathbb E_P G\). One receiver per frozen \(\beta\) is used at most once. Different carriers remain disjoint even if differing \(q\)-moves have the same geometric appearance.

**How to check the two inputs in the shared-left-end setup.** Suppose the roots \(r,s\in C\) are incomparable, \(D(r)=D(s)\), and \(q\) is a fixed true successor of \(s\) but not of \(r\). A useful witness is the first \(k\) retained letters beginning at the first retained \(r\)-successor \(p\): if a bad gap forces all those letters before \(q\), and all retained predecessors of \(q\) are already **before** \(p\), the exclusion of \(D(q)\) is automatic. These letters must be fixed by the same deletion, not chosen separately from each extension. If describing badness by the gap between first true successors, check that other erased labels have not changed the identity or ordering of these cutoffs. Restoring \(q\) just after its retained prerequisites and before \(p\) can give a reserve by restoring \(s\) before \(q\) and honoring all remaining true deadlines. The filled \(q\)-slot need not retain the old first \(s\)-successor; its purpose may be precisely to give an earlier one.

For example, fix a held word with every other erased label already restored, including a marker \(c\). The genuine \(r,s\) slots now have a common left endpoint and lengths \(A,B\). There are \(AB+\min(A,B)\) restorations; ties give both real internal orders. For a fixed score \(G=\alpha+\gamma([s\prec c\prec r]-[r\prec c\prec s])\), \(\alpha,\gamma\ge0\), the entire held group has score at least \(\alpha(AB+\min(A,B))\) as soon as the \(s\) cutoff is weakly earlier (\(B\le A\)). Swapping the two roots within common holes cancels the two indicators. An extra \(r\)-only hole can contribute a signed difference only on the favorable side: if \(c\) comes before it, only \(s\prec c\prec r\) can occur; if \(c\) comes after it, both roots precede \(c\). Thus real selected held groups give lower bounds for a recipient, provided the remaining groups are separately nonnegative. For a more general fixed signed rank score this held-group inequality must be replaced by an actual reserve calculation. The accepted [cid291/r3 q79 proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/c055aaea9518a810749fac62699ff3571deda071/research/d9/D9_W5_CID291_R3_FULL_ORIGINAL_SCORE_Q79_DRAFT_2026-12-15.md) provides the calibration: a fixed initial interval gives six witnesses, two erased labels consume two more incomparable slots, and the recipient reverses the two true deadlines.

**Transfer boundary in Early prefixes.** [§6](https://hexagonmath.org/pdf/2612.02085v1#page=20) fixes the complete *exterior* word. A named point's first exterior successor is a true deadline: every earlier exterior label is incomparable to that named point, since there are no exterior predecessors of a named point in a lower ideal. Thus in D9, for named ideal \(I\), its exterior deadline is at most \(10-\iota_I(x)\), where \(\iota_I(x)\) is the number of incomparable partners of \(x\) inside \(I\); the same bound applies to the terminal-slot convention. The first tied-block gate alone does not supply a degree bound for the width-free calculation. Also, shifting an **exterior** \(q\) across a distinct exterior label changes the fixed exterior word. Such a move can be paid in the original total by coarsening the carriers, but not to claim positivity for each original §6 exterior word separately.

For a true structural control in [§13.4](https://hexagonmath.org/pdf/2612.02085v1#page=36), append masks \((31,895)\) to the paper's displayed ten-label lower ideal \((0,0,1,1,7,3,31,23,95,127)\). All masks are complete and one-based with lowest bit 1. Label 11 waits \([5]\); label 12 waits \([7]\cup\{9,10\}\), hence is a common successor of 9 and 10 and is incomparable with 11. The legal word
\[
 (1,2,3,4,5,7,9,6,10,8,11,12)
\]
admits the true single-label motion of 12 to immediately after 10. Yet the exterior word changes from \((11,12)\) to \((12,11)\), and the two roots have genuinely different left cutoffs: 6 lies between 9 and 10 and is a predecessor only of 10. The paper's \(1500F\) changes from \(-7685521\) to \(-7442521\), because this move increases only the named rank of 8 by one and changes no comparison indicator. Both individual scores are negative. This is a control to the *transfer assumptions*, not a negative full exterior sum or a strict-majority counterexample. It shows exactly why legality of a single move does not certify a nonnegative recipient. A transfer to this score must either hold the exterior projection fixed, or budget two exterior families jointly, and separately handle the left-cutoff split at 6 and the rank terms.


### First-exterior probability: the same-cutoff antichain is the lower benchmark

Fix a nonempty complete **real named exterior order** \(E=(x,e_2,\ldots,e_n)\) on the remaining points. The remaining head \(K\) is a true ideal in the retained poset: there are no constraints of the form exterior \(<\) head. All cross constraints are the real upper cutoffs \(d_i\), the number of exterior names before the first exterior successor of \(i\in K\), or \(n\) if there is no successor. Keep the **entire** \(d\)-vector fixed, and only compare with head orders compatible with it (\(i<j\) implies \(d_i\le d_j\)). The claim concerns the original conditional law on this exterior order. It does not say that successively adding edges to a head which already has comparisons always increases the probability.

For the antichain, order the head names by \(d_{(1)}\le\cdots\le d_{(m)}\) and insert in this order. At the \(i\)-th insertion there are \(d_{(i)}+i\) legal named positions; requiring \(x\) to remain first just removes the first position. Reverse deletion is unique, and distinct same-gap orders are counted separately. Thus the ratio for \(x\) to be first is
\[
p_{\mathrm{ac}}(d)=\frac{\prod_{i=1}^m(d_{(i)}+i-1)}{\prod_{i=1}^m(d_{(i)}+i)}.
\]
With three head names and \(p\le q\le r\) the sorted actual cutoffs, \(p_{\mathrm{ac}}=\frac{p}{p+1}\frac{q+1}{q+2}\frac{r+2}{r+3}\). It is at least \(1/3\) exactly when \(p\ge2\), or \(p=1\) and either \(q\ge3\) or \(q=2,\ r\ge6\). These follow by monotonicity in the three cutoffs and the two remaining \(p=1\) cases. This is a sharp condition for the antichain, only a sufficient condition for a general head with the same cutoffs.

**Comparison with any compatible head.** If some \(d_i=0\), the benchmark is zero and the inequality is immediate. Otherwise start in the real antichain fiber: each lawful named interleaving is one equal-volume simplex of coordinates, \(0<X_1<\cdots<X_n<X_{n+1}=1\) for the exterior order and \(0<T_i<u_i=X_{d_i+1}\) for head \(i\). Let \(A\) be \(x\) first and \(B\) the event that all specified head relations hold. The volume on the exterior coordinates after integrating the head is proportional to \(\prod_i u_i\). In the variables \(R_j=X_j/X_{j+1}\) the Jacobian is \(\prod_jR_j^{j-1}\); the rest of the density is also a product of powers of the \(R_j\)'s. Thus the ratios are independent in this conditional antichain law.

Given the ratios, write \(T_i=u_iV_i\) for independent uniform \(V_i\) on \([0,1]\). Every compatible relation \(i<j\) requires \((u_i/u_j)V_i<V_j\); \(u_i/u_j\) is a product of the corresponding consecutive ratios. Therefore \(f(R)=\Pr(B\mid R)\) is coordinatewise nonincreasing, as is \(g(R)=\Pr(A\mid R)=\prod_i(1-X_1/u_i)\). Conditioned also on \(A\), couple the same \(V_i\)'s by \(T'_i=X_1+(u_i-X_1)V_i\). For each compatible relation, \((u_i-X_1)/(u_j-X_1)\le u_i/u_j\), so this joint coupling preserves all relations that held before. Consequently \(\Pr(B\mid A,R)\ge f(R)\). The product-measure positive association of the two nonincreasing functions (the one-variable two-copy covariance identity, iterated over the coordinates) yields
\[
\Pr(A\cap B)\ge\mathbb E[g(R)f(R)]\ge\mathbb E[g(R)]\,\mathbb E[f(R)].
\]
Conditioning on \(B\) is exactly the uniform named restoration count for the prescribed head. It follows that \(\Pr(A\mid B)\ge p_{\mathrm{ac}}(d)\), for arbitrary head size and without width or degree restrictions.

**True calibrations and scope stops.** In one width-four D9 model with complete zero-based masks \((0,0,0,0,9,27,59,123,251,255)\), use \(K=\{0,1,2\}\). The fixed exterior word \((3,4,5,6,7,9,8)\) has \(d=(1,2,5)\) and \(21/64\); swapping its last two actual names gives \(d=(1,2,6)\) and \(24/72=1/3\). Only name 9 waits for the last head label 2; the first five exterior names and the original entire poset are unchanged. Conversely \(K=\{0,1,2\}\), \(E=(3,4)\), masks \((0,0,1,0,11)\to(0,1,1,0,11)\) adds only \(0<1\) in a head that already has \(0<2\). With the identical \(d=(1,1,2)\), the true first-exterior probability **falls** from \(5/18\) to \(3/11\), both above the \(8/30\) antichain value. Finally with \(K=\{1,2\}\) and the single exterior label 0, \((0,0,1)\to(0,0,3)\) changes just \(1<2\) and takes \(2/3\) to \(1/2\): the head is not an ideal, since 2 has a positive lower window from \(0<2\). The equal-cutoff comparison is not valid in that enlarged window model. This is a stopping mechanism, not a new native key or grade.

### The §8.1 union budget from actual common releases

**Original-law bridge, no certificate retirement.** For \(x\parallel_P y,\ D(y)\ne\varnothing\), let \(p=\Pr(y\prec x)\), \(T=\max_{d\in D(y)}f(d)\), \(M=\mathbb E T\), \(B=\Pr(f(x)<T)\), and \(h_i=\mathbb Ef(i)\). [Early Prefixes §8.1, equation (18)](https://hexagonmath.org/pdf/2612.02085v1#page=23) uses the full-law premises \(p,B\le1/3\) to give \(h_y-h_x\ge1/3+\frac{1-3B}{4-3B}(h_x-M+B)\). The last packing line of that proof also retains \(h_y-h_x\ge1/3+(1/9-B/3)/a\), with \(a=\Pr(f(y)=f(x)+1)\le p\) by the adjacent swap. Under the same premises this gives \(h_y-h_x\ge2/3-B\), strictly above \(1/3\) if \(B<1/3\). This is an input criterion for the original inequality, not a new verification of its downstream case tree.

**Retain the correct weights and the union.** Delete \(y\) and fix a true bottom word \(w\). If its last \(D(y)\) position is \(\ell\), last legal \(y\)-hole \(u\), and \(x\)'s position \(X\), then there are \(H_w=u-\ell+1\) restorations. The true counts for the two events are \((\min(u,X-1)-\ell+1)_+\) and \(H_w[X<\ell]\), respectively; sum these with denominator \(\sum_w H_w\). Let \(A=\max_P(D(y)\setminus D(x))\). The event defining \(B\) is exactly \(\bigcup_{d\in A}\{x\prec d\}\), since every common predecessor already precedes \(x\). For \(A=\varnothing\) this is empty. For \(A=\{d\}\), \(d\parallel x\), and a true earlier \(d\) in the source's strict counterexample mean-rank order gives \(B<1/3\) directly by A.6. More generally one specified common successor \(z\parallel x\) supplies \(\{f(x)<T\}\subseteq\{x\prec z\}\), so a single earlier label \(z\) can pay the union at once. The relative orders in these A.6 uses must be actual mean-rank labels, not marks of an arbitrary canonical head.

**A pure common-release bound, without D9.** For nonempty \(A\), suppose \(k\) distinct names are true successors of *every* \(d\in A\) and true predecessors of *every* element of \(U(x)\) (the latter is vacuous for \(U(x)=\varnothing\)). Write
\[
 R=\max_{d\in A}\big|\{v:v\parallel x,\ d\not<_P v\}\big|.
\]
Then \(B\le R/(R+k+1)\). Delete \(x\) now. In a fixed actual bottom word let \(q\) be the last \(D(y)\) position. If there is a legal \(x\)-hole before \(q\), \(q\) follows the last \(D(x)\) position, and the last predecessor \(d\) occupying \(q\) must be in \(A\). Map each early legal hole to its true right neighbour. This is an injection into identities incomparable with \(x\) and not true successors of \(d\), giving at most \(R\) early slots. Just after \(d\) and just after each of the \(k\) named witnesses are \(k+1\) different legal late holes: all lie after \(D(x)\) and before the first \(U(x)\). A word with no early hole contributes no \(B\) mass. Averaging the ratio with the real full restoration counts proves the bound. Thus \(k+1\ge2R\) supplies the needed \(B\) premise, strict when \(k+1>2R\); the separate \(p\) premise remains on the original law.

**Sharp threshold in a true family, and a failed marginal test.** With zero-based \((x,y)=(2,3)\), the complete masks \((0,0,0,3,3,19,55)\) and \((0,0,0,3,3,19,51,119)\) have \(R=2\) and \(k=2,3\), giving original \((Z,N(y\prec x),N(B))=(46,12,16),(68,20,20)\). These are two common blockers followed by an actual common-successor chain below the first successor of \(x\). Deleting \(x\) orders the two missing predecessors first, then inserts \(y\) into the \(k+2\) places among that chain and the first \(x\)-successor. Restoring \(x\) gives \(Z=2(k^2+6k+7)\), \(N(B)=4(k+2)\), \(N(y\prec x)=(k+1)(k+2)\); the budget switches at the third common release in this family. Conversely \((0,1,1,3,3,11,1,69)\), \((x,y)=(4,7)\), has missing maxima \(2,6\). Both marginal events have count 55 of 210, with intersection 30 and union 80, although \(N(y\prec x)=68\). Paying each marginal independently by a strict \(1/3\) test does not pay their union. None of these is a new native entry or a retirement of a known sign dependency.

### A cross-paper stop for the delayed code 5 in L7

**Exact entrance.** This is the delayed-code-5 side of [Early Prefixes §12, frozen line 7](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af/files/twelve/cert.txt#L7): the nine complete predecessor masks are \((0,0,1,1,3,7,15,31,39)\), and a true later point \(w\) has complete \(D(w)=\{1,3\}\). Assume D9 and the strict counterexample hypothesis \(\delta(P)<1/3\), with names in the **original mean-rank order**, not just any topological order. The [Early Prefixes rank input](https://hexagonmath.org/pdf/2612.02085v1#page=2) gives displacement at most \(1.79301\), distinct means, and \(\Pr(j\prec i)<1/3\) for \(i<j\).

**Find the pivot without §8(16).** Delete \(w\) and fix an actual bottom word. Its earliest restored rank is \(f(3)+1\), as \(1<3\); its last rank is at most \(2+9+1=12\) by its two predecessors and at most nine incomparables. Average the endpoints in each fibre with the number of true restorations; \(f(3)\) is unchanged because \(3<w\). Thus \(h_w\le(h_3+13)/2\le8.896505<9.20699\le h_{11}\), where the comparison to label 11 is only needed if the latter exists. Hence \(w\) is the actual mean-rank label 10. The first nine labels form a true ideal \(I\), and \(w\in\min(P\setminus I)\). The other true exterior minima are later in the strict majority order and incomparable to \(w\). The seven points of \(I\setminus\{1,3\}\) already consume seven incomparable slots of \(w\), so there are at most two rivals.

**One original event, two opposite bounds.** Let \(H\) be the event that \(w\) is first outside \(I\), which has positive probability. Apply Wu–Peng's [pivot lower bound](https://github.com/zxcipo753/poset-one-third-two-thirds-width-four-above-eleven-thirty-fifths/blob/c121876dd72707f0b44bc5d2649dfe0fd1a81f98/paper/main.tex#L225-L259) to \(g=9\) with \(a=1/3\). The theorem's \(\gamma_m\) for \(m=0,1,2\) are \(2/3,1/2,1/3\); hence \(\Pr(9\prec w\mid H)>1/3\). In the same original conditional law, \(Z=\{6,9\}\) is a true filter of \(I\setminus D(w)\): the only true successor of 6 in \(I\) is 9, and \(6<9\). Both of \(B=\{1,3\}\) lie below all of \(Z\), so \(d'=|D(w)\setminus B|=0\). The [common-predecessor filter bound](https://github.com/zxcipo753/poset-one-third-two-thirds-width-four-above-eleven-thirty-fifths/blob/c121876dd72707f0b44bc5d2649dfe0fd1a81f98/paper/main.tex#L286-L304) then gives \(\Pr(9\prec w\mid H)\le1/3\): in the comparison poset the separate singleton has three equally weighted holes on \(6<9\), and only the last hits. These cited pivot and filter statements have no width premise; the bound \(m\le2\) here comes from D9.

For a scope check, append just mask 5 to this nine-head in the displayed topological order. The true D9 model has width four, maximum incomparable degree 7 and \((e(P),N(9\prec10))=(3180,1005)\); \(H\) is certain, but the physical label 10 is not tenth in mean rank (\(h_{10}=22530/3180<h_9=27165/3180\)). Its existence does not contradict the strict-counterexample exclusion. This independently reviewed alternative does not invoke §8(16), alter the other delayed-code-5 addresses, or count as an additional native or §12 catalogue entry.

### NEON-D9-1218-U: the neighbouring head, with a degree bound only on the witness

The same paper exclusion holds for both the preceding \(H_{39}\) and \(H_{47}=(0,0,1,1,3,7,15,31,47)\), the latter from [frozen §12 line 9](https://github.com/sheilman77/one_third_two_thirds/blob/9ee56af758bdc2bdad18d5cf91be7c474fbde1c9/files/twelve/cert.txt#L9). Keep the strict failure hypothesis and actual original mean-rank numbering, but only require \(\nu(w)\le9\) for the specified exterior witness whose complete predecessors are \(\{1,3\}\). In each true word with \(w\) deleted, its final insertion rank is at most \(\nu(w)+3\) (only the two predecessors and incomparable names can precede it). Its first rank is \(f(3)+1\). Mixing with the original insertion weights gives \(h_w\le(h_3+\nu(w)+4)/2\le8.896505\), so the width-independent displacement still forces \(w=10\). Thus \(m\le\nu(w)-7\le2\). The only head change is the true edge \(4<9\), which neither adds a successor to the filter \(6<9\) nor changes its common predecessors \(\{1,3\}\). The original pivot lower and filter upper bounds therefore still contradict each other on the same event \(H\). No bound on the other degrees or the width was used.

**Boundary, not a degree-ten theorem.** The true \(H_{47}\) control with only tail \((5)\) gives \((Z,N(9\prec10))=(2958,866)\), with the physical label 10 not in its actual mean-rank position. At \(\nu(w)=10\), adding absolute tail \((5,511,511,511)\) to \(H_{47}\), or \((39,5,1023,1023)\) to \(H_{39}\), gives stopped-window counts \((Z,Z(H),N(9\prec w,\ H))=(25740,17748,5196)\) and \((39300,31260,11190)\), respectively. In the first \(w=10\) is a physical label with three true rivals at \([9]\); in the second \(w=11\) is the physical label with two rivals at \([10]\), and the extra head point is above 6, lengthening the true filter. Their conditional probabilities lie between the respective method bounds \(1/5,1/3\) and \(1/3,2/5\). These are structural controls for the stopped-event window, not actual mean-rank counterexamples. The broader degree-ten exclusion remains open on this route; no list of degree-ten possibilities is asserted complete. This reviewed extension is a method result, with no change to the existing §12 or native grades.

### A competing exterior minimum: exact denominator gain on adding a comparison

Use the same [Wu–Peng original event \(H=H_I\)](https://github.com/zxcipo753/poset-one-third-two-thirds-width-four-above-eleven-thirty-fifths/blob/c121876dd72707f0b44bc5d2649dfe0fd1a81f98/paper/main.tex#L223-L225), not a new normalized fibre. In \(P_-\), \(I\) is a true ideal, \(w,r\) are distinct real minimal names of \(P_-\setminus I\), and \(g\in I\) is incomparable with \(r\). Let \(P_+\) add the true comparison \(g<r\) and its consequences. Write \(q_\pm=\Pr_\pm(g\prec w\mid H)\); both \(H\)'s require the **same** first exterior name \(w\). The extensions of \(P_+\) are precisely those of \(P_-\) with \(g\prec r\). In \(H\) every \(g\prec w\) word already has \(g\prec w\prec r\), so the original numerator \(A=N(H,g\prec w)\) is unchanged. Write \(B=N_+(H,w\prec g)\) and \(C=N_-(H,w\prec r\prec g)\), the latter being exactly the additional \(H\)-mass in \(P_-\).

If \(D_-(r)\subseteq D_-(g)\) and \(U_-(g)\subseteq U_-(r)\), interchange the positions of the named \(g,r\) in each positive-model word \(w\prec g\prec r\). Every predecessor of \(r\) was before \(g\); every successor of \(g\) was after \(r\), so both moves preserve all true comparisons in \(P_-\). Both names remain after \(w\), keeping \(H\), and reversing the interchange is the unique inverse on the images. Consequently \(C\ge B\), and
\[
 q_-\le \frac{A}{A+2B}=\frac{q_+}{2-q_+}.
\]
No independence, equal conditional normalizers, strict pivot hypothesis or degree/width bound is used for this implication.

**Exact controls.** For physical order \((g,d,w,r)\), \(I=\{g,d\}\), the four-antichain \((0,0,0,0)\) becomes \((0,0,0,1)\) with \((N(H),A):(12,4)\to(8,4)\), giving equality. Removing just the predecessor-inclusion hypothesis allows \((0,0,0,2)\to(0,0,0,3)\) with \((8,3)\to(6,3)\), where \(3/8>1/3\). Removing just the successor inclusion allows \((0,1,0,0)\to(0,1,0,1)\) with \((6,3)\to(5,3)\), where \(1/2>3/7\).

For an original physical D9 contact, use physical order \((a,b,u,v,c,z_1,z_2,z_3,z_4,K,E_1,E_2)\) and \(P_+=(0,0,1,1,2,13,45,109,237,239,19,19)\), a true cid413/r1 model. Take \(I=\{a,b,u,v,c,z_1\},w=E_1,r=z_2,g=z_1\). The comparison alone is absent in \(P_-\) with mask 45 replaced by 13. Both models are width four, degree eight; the two old downsets both equal \(\{a,u,v\}\), and the upsets both equal \(\{z_3,z_4,K\}\). The original stop counts go \((1308,300)\to(804,300)\), so \(q_-=25/109=q_+/(2-q_+)\) with \(q_+=25/67\). This is local contact with a real source model, not the assertion that \(P_-\) has the same frozen key, any strict pivot premise, or any native ledger entry.

#### Stable sorting of two-sided obstructions in the same stopped event

Keep \(P_-,P_+,I,H,w,r,g\) from the preceding paragraph, but do **not** assume either of its inclusions. To discuss a reversal in the opposite direction, use \(L=N_-(H,g\prec w)\), \(G=N_-(H,r\prec g)\), \(C=N_-(H,w\prec g\prec r)\). Thus \(L=A\) above, while **this** \(C\) is the retained \(w\prec g\prec r\) mass and **this** \(G\) is the mass deleted on adding \(g<r\); \(q_+=L/(L+C)\). Set \(A_\ell=D_-(r)\setminus D_-(g)\), \(A_r=U_-(g)\setminus U_-(r)\), \(k=|A_\ell|,\ell=|A_r|\).

For every word of \(C\), let \(A_\ell',A_r'\) be the respective subsets in the real open interval \(g,r\). Keep all other named positions fixed. On the slots occupied by \(g,r,A_\ell',A_r'\), change their order to \(A_\ell',r,g,A_r'\), preserving each selected subsequence internally. Every predecessor of a selected left name outside \(A_\ell\) is in \(D_-(g)\) and already on the left; any unselected left predecessor lies before the original \(g\). Every successor of a selected right name outside \(A_r\) is in \(U_-(r)\), and unselected right successors are after the original \(r\). A right name cannot be truly below a left name, since this would give \(g<r\) in \(P_-\). Thus the moved names retain their true constraints, including all of \(D_-(r),U_-(g)\); all changed positions remain after \(w\) in the original law. For a fixed image and sizes \((i,j)=(|A_\ell'|,|A_r'|)\), the selected names must be the last \(i\) left names and the first \(j\) right names of the actual image. Specifying their original interleaving then recovers at most one preimage. Hence
\[
 C\le K G,\qquad K=\sum_{i=0}^{k}\sum_{j=0}^{\ell}\binom{i+j}{i}
   =\binom{k+\ell+2}{k+1}-1 .
\]
This is a bounded-multiplicity map, not a single injection.

**One left and one right.** For \(A_\ell=\{a\}, A_r=\{t\}\), the five types are empty interval, only \(a\), only \(t\), both \(a\prec t\), both \(t\prec a\). Each has an inverse in its own type. In the two types without \(a\) the receiving class is \(G\); in the three with \(a\) the image has \(w\prec a\). Thus with \(F=N_-(H,w\prec a,r\prec g)\) the improved estimate is \(C\le2G+3F\), or \(C\le2G+2F\) if \(a<t\) is true. There is no assumption that the five classes have disjoint images. On complete masks \((0,0,0,1,2,4,36),(0,0,0,1,2,4),(0,0,0,1,3,4,36)\), with initial physical names \((a,g,w,r,t)\), \(I=\{a,g\}\), the tuples \((N_-(H),L,G,F,C)\) are \((174,54,25,15,95),(66,24,9,5,33),(149,44,25,15,80)\); they realize these bounds.

If \(w,r,t\) are the only real exterior minima, the conditioned \(H,r\prec g\) words are exactly the extensions after imposing \(w<r<g\), since \(g<t\) is true. In this conditioned poset, delete \(a\). Suppose every remaining name other than \(w,r\) is truly before \(w\) or after \(r\), and a fixed \(b<w\) has \(D(a)\subseteq D(b)\) in the conditioned poset. On each actual reduced word the single possible late \(a\)-hole (since \(a<r\)) then has two distinct legal early alternatives, just before \(b\) and before \(w\). This yields \(F\le G/3\) with original reconstruction weights, hence \(C\le3G\). If \(a<t\), one early alternative instead suffices for this same conclusion. The true masks \((0,0,0,4,1,2)\), physical \((a,g,b,w,r,t)\) and \(I=\{a,g,b\}\), give \((N(H),G,F,C)=(30,3,1,9)\). Neither hypothesis can be replaced by an unproved conditional negative association: masks \((0,1,1,0,3,7)\), physical \((b,a,g,w,r,t)\) and \(I=\{b,a,g\}\), give \((Z,N(H),N(H,w\prec a),G,F,C)=(30,19,12,3,2,10)\) and hence \(F/G=2/3>12/19=\Pr_-(w\prec a\mid H)\) despite \(a<t\). Adding \(b<w\) in that example gives equality \(1/2\) on both sides, not a theorem for arbitrary common predecessors.

**Transfer only from an actual strict pivot.** If the original \(P_-\) satisfies the actual two-rival strict [pivot-lower hypotheses](https://github.com/zxcipo753/poset-one-third-two-thirds-width-four-above-eleven-thirty-fifths/blob/c121876dd72707f0b44bc5d2649dfe0fd1a81f98/paper/main.tex#L227-L242), then \(3L>L+C+G\). With \(C\le KG\) this gives \(q_+>(K+1)/(3K+1)\); for one per side with \(a<t\), \(K=4\) gives \(5/13\), and for two left, one right (the two left need not be a chain) \(K=9\) gives \(5/14\). The seven-point strict calibration \((0,0,0,4,1,2,12)\), physical \((a,g,b,w,r,t,c)\) and \(I=\{a,g,b\}\), has \(Z=210\), majority counts \(147,63,63\) for \(g\prec w,r\prec w,t\prec w\), and \((N(H),L,G,C)=(114,60,13,41)\). Right containment really matters for the \(K=4\) use: masks \((0,0,1,1,3,5,15,31)\), with \((a,g,w,r,t,z)\) at indices \(2,\ldots,7\) and \(I=[0,4)\), still give a strict pivot (full \(195;135,61,39\)) but the extra true \(g<z\), \(r\parallel z\) gives \(C=42>4G=40\). Changing only the last mask to 63 makes \((L,G,C)=(33,10,21)\); the original strict-pivot premise in the new law must be checked anew.

**The eleven-label true entrance and its continuation boundary.** In original physical masks \((0,1,3,7,15,15,0,64,47,63,303)\), take \((g,a,w,r,t)=(4,5,7,8,9)\) in zero-based labels and \(I=[0,7)\). Original \((Z,N(H),L,G,C)=(495,231,60,63,108)\); adding \(g<r\) gives \(N_+(H)=168\) with the same \(L=60\). In the latter law the true filter \(Z'=\{0,\ldots,5\}\) is a chain of four below its two incomparable maxima \(g,a\). With the one unremoved predecessor of \(w\), its exact [stopped filter](https://github.com/zxcipo753/poset-one-third-two-thirds-width-four-above-eleven-thirty-fifths/blob/c121876dd72707f0b44bc5d2649dfe0fd1a81f98/paper/main.tex#L286-L304) bound is \(1-(5\cdot6+6\cdot7)/(2\cdot7\cdot8)=5/14\); this bare model is not a strict-pivot example. In any continuation keeping these eleven labels a true ideal and D9, the nine original incomparable names of \(w\) force every new point above \(w\), fixing the three exterior minima. They do **not** freeze \(U_-(g)\setminus U_-(r)\). In particular an additional real mask 223 preserves D9 and those minima but waits for \(g,w\) and misses \(r\), becoming another right blocker. The extended original counts are \((Z,N(H),L,G,C)=(1419,903,258,168,477)\). The contradiction uses the actual strict pivot and preserved right-side hypotheses in the **complete** continuation, in addition to the physical ideal, not the header alone. These are source-independent mechanism transfers and conditional countercontrols, not new original-key receipts.

#### A private successor of the rival, and one new wait in a private block

**The non-crossing part and the crossing boundary.** Keep \(H\) as the first-real-exterior event, with exactly three exterior minima \(w,r,t\), the ideal point \(g\parallel r\), and use the actual differences \(D(r)\setminus D(g)=\{a\}\), \(U(g)\setminus U(r)=\{t,z\}\) with \(a<t\). Use \(C=N(H,w\prec g\prec r)\), \(G=N(H,r\prec g)\), and \(F=N(H,w\prec a,r\prec g)\). Let \(C_z\) additionally require \(g\prec z\prec r\), and attach a subscript \(tz\) to \(G,F\) to require \(t\prec z\). For \(C-C_z\), the true edge \(g<z\) forces \(r\prec z\). The only four true open-interval cases between \(g,r\) use the equal-position moves
\[
gr\to rg,\qquad gar\to arg,\qquad gtr\to rgt,\qquad gatr\to argt .
\]
Each row fixes all other actual labels and has a unique inverse within its row. In the two rows containing \(t\), its new position is the old \(r\)-position, still before \(z\); every other true successor of \(t\) is a successor of \(r\). The left move is valid since \(D(a)\subseteq D(g)\). The moved names are after \(w\), so \(C\le C_z+G+F+G_{tz}+F_{tz}\) in the unmodified stopped event.

For a maximal \(s\) with full \(D(s)=D(r)\cup\{r\}\), its deletion leaves exactly \(N-\operatorname{rank}(r)+1\) choices in each fixed true bottom word of length \(N\). If in the stopped poset (imposing \(w<r,t\)) the two names \(t,z\) are maximal and \(D_H(t)=D_H(z)\cup\{a\}\), then \(a\prec r\prec g\prec t,z\) in \(G\); swapping their actual places preserves \(r\)'s rank and \(F\). Thus \(G_{tz}=G/2,\ F_{tz}=F/2\), but the proposed crossing allowance \(C_z\le(5G-3F)/2\) does not follow. The genuine width-four D9 complete masks \((0,1,3,7,7,0,15,31,55,79,32)\) have \(I=\{0,\ldots,4\}\), and \((a,g,w,r,t,z,s,v)=(3,4,5,6,7,8,9,10)\). They give \((N(P),N(H),C,C_z,G,F,G_{tz},F_{tz})=(1736,1520,990,398,320,272,160,136)\). The allowance is 392, short by 6; the whole \(C\) still satisfies \(C<4G\). Deleting \(v\) gives \(C_z=48\) and allowance 52. This rejects the proposed crossing payment, not the four non-crossing moves or the whole-ratio claim.

**A whole-ratio theorem for the specified generating relations.** Take arbitrary genuine blocks \(A_0,V\), of sizes \(d,\ell\). Besides their respective internal relations, the **only** generators are all \(A_0<a,g\), the six edges
\[
a<r,\quad a<t,\quad g<t,\quad g<z,\quad w<z,\quad r<s
\]
and \(w<v'\) for every \(v'\in V\). The ideal is \(A_0\cup\{a,g\}\) and its true exterior minima are \(w,r,t\). In particular \(V\) is private to \(w\), and \(s\) a single maximal private successor of \(r\); extra arbitrary cross edges are not part of this theorem. Fix the real internal orders of \(A_0,V\). Remove \(V\), then \(s\). If \(w\) has one-based rank \(j\) in the resulting word, \(s\) always returns after \(r\) and therefore after \(w\). Every such return gives the same \(V\)-shuffle count \(B_j=\binom{d+7-j+\ell}{\ell}\). Put \(T_u=\sum_{j=1}^u B_j\). In \(G\), \(r\) is at \(d+3\), there are two orders of \(t,z\) and four return slots of \(s\), for each \(j\le d+2\). In \(C\), after also removing \(w\), the six tails starting \(ag\) have \(s\)-weights \(3,2,1\) twice, whereas the eight tails starting \(g\) have weights \(3,3,2,1,2,1,2,1\). They allow \(j\le d+2\) and \(j\le d+1\) respectively. Hence
\[
G=8T_{d+2},\qquad C=12T_{d+2}+15T_{d+1}<\frac{27}{8}G .
\]
Every valid pair of true internal orders gives the same formula; their actual completions are summed, not identified. No width or degree bound is needed. If the original poset separately passes the actual strict two-rival pivot (\(3L>L+C+G\) as above), the same ratio implies the stopped post-edge probability \(q_+>35/89\).

**One extra wait \(r<e\) preserves the ratio.** In the same genuine family let \(e\) be a real minimal element of the nonempty block \(V\) and add the one generator \(x<e\), for \(x=r\) or \(x=z\). The three true exterior minima do not change. Fix the head word including \(s\) and the actual \(V\)-order, with head length \(n=d+7\), head ranks \(W,X\) of \(w,x\), and \(V\)-rank \(h\) of \(e\). The genuine recovery count is
\[
K(W,X,h)=\sum_{j=0}^{h-1}\binom{X-W-1+j}{j}\binom{n-X+\ell-j}{\ell-j}.
\]
The summand fixes \(j\) real \(V\)-labels before \(x\), then freely interleaves both sides in the frozen orders; \(j<h\) is exactly \(x\prec e\). With \(W,h\) fixed, moving the \(x\)-cut right only removes shuffles where \(e\) already precedes the new cut, so \(K\) cannot increase. For \(x=r\) there are eight \(G\)-heads for each \(W\le d+2\), always with \(X=d+3\). The \(C\)-heads have \(X\ge d+4\), and their counts per \(W\) are 27 for \(W\le d+1\) and 12 for \(W=d+2\), by the same six/eight tail split after restoring \(s\). At each \(W\) compare using the monotone weight; the last \(G\) group has \(K>0\) because all of \(V\) can be after the head, and \(12/8<27/8\). Summing with the actual weights therefore still gives \(C_{r<e}/G_{r<e}<27/8\) for arbitrary allowed \(A_0,V\), including any internal order of \(e\) consistent with its true block.

**The different wait \(z<e\).** The exact same shuffle formula applies, but \(e\) and every true successor of \(e\) in \(V\) now belong to \(U(g)\setminus U(r)\). One may not transfer the old right-blocker or crossing-payment bounds. True masks \((0,1,3,3,0,7,15,27,39,155)\) in order \((A_{0,1},A_{0,2},a,g,w,r,t,z,s,e)\) give width three, degree at most seven, and \((N(P),N(H),C,G)=(522,420,255,60)\), so the ratio is \(17/4\). The three original pivot counts have numerators \(189,90,36\) out of 522 and do not meet the strict pivot requirements. For a shared calibration use \(A_0\) a three-chain and \(V\) a two-chain, with head masks \((0,1,3,7,7,0,15,31,55,79)\). The final two masks \((32,1056),(111,1135),(311,1335)\) give respectively no extra wait, \(r<e\), \(z<e\), and the actual \((N(P),N(H),C,G)\) are \((7350,6835,4680,1480),(2240,1755,870,600),(1218,1065,720,120)\).

One extremal fact for \(z<e\) holds without a degree cutoff: for fixed \(d,\ell\), the largest ratio is attained when \(e\) is first in every actual \(V\)-order. To see this, write \(C_j,G_j\) for the two exact shuffle counts using \(j\) block names before \(z\), with \(b=d+2-W,\ v=X-(d+3)\). For \(v=0,1,2,3,4\), the five head-multiplicity rows are the three columns \(C|_{b=0}=(0,3,3,3,3)\), \(C|_{b\ge1}=(3,6,6,6,6)=c\), \(G=(0,0,2,3,3)=g\). They come from splitting \(C\) into \(a\prec g\) (three orders for each of four \(z\) ranks), \(g\prec a\) (three for each of five ranks, except at the last \(w\) slot), and ordering \(g<t,z\) after \(r\) in \(G\). Lifting the \(C\)-column at \(b=0\) to \(c\) defines \(\widehat C_j\). Both lifted \(C\) and \(G\) are then sums on the five weights
\[
X_{v,j}=\binom{4-v+\ell-j}{4-v}\sum_{b=0}^{d+1}\binom{v+b+j}{j}.
\]
The ratio \(X_{v,j+1}/X_{v,j}\) is nondecreasing in \(v\): its first factor is \((\ell-j)/(\ell-j+4-v)\), and its second is a weighted mean of \((v+b+j+1)/(j+1)\) over an interval shifted right as \(v\) increases, with unchanged positive weights on the overlapping values. Since \(c_v/g_v\) is nonincreasing in \(v\) (the first two \(g_v\) are zero, and their \(c_v\) positive), pairwise cross multiplication gives \(\widehat C_{j+1}/G_{j+1}\le\widehat C_j/G_j\).

For the first transition put \(M=d+2,\ y=\ell-1,\ B_v(u)=\binom{4-v+u}{4-v}\). The exact \(C_0/G_0\) has numerator/denominator \(\sum_v(Mc_v-3)B_v(\ell)\), \(M\sum_v g_vB_v(\ell)\). The lifted \(\widehat C_1/G_1\) uses \(\sum_v c_v(M+2v+1)B_v(y)\), \(\sum_v g_v(M+2v+1)B_v(y)\). Eight times the cross-product difference, grouped by powers \(y^0,\ldots,y^6\), has coefficients in \(1,d,d^2\)
\[
(13920,20520,1560),\ (21944,31854,2242),\ (13232,19585,1231),\ (3910,6122,324),\
(591,1028,41),\ (42,88,2),\ (1,3,0).
\]
Thus \(C_j/G_j\le\widehat C_j/G_j<C_0/G_0\) for every \(j\ge1\) in range. The true recovery ratio at rank \(h\) is \(\sum_{j<h}C_j/\sum_{j<h}G_j\), so \(h=1\) is optimal, also after mixing with original \(G\)-weights over actual internal orders. This proof of the maximum does not assert that every pair of consecutive unlifted ratios is ordered without a cutoff; the D9 test of 50 adjacent-rank determinants is separately structured finite. None of these stopping mechanisms is a native key or grade receipt.

## 9. §5.5 in D9: two real common releases by the second side choice

**Scope.** Use the [Early prefixes §5.3–5.5 hypotheses](https://hexagonmath.org/pdf/2612.02085v1#page=17): the only minima are 1,2, the only complete predecessor sets \(\{1\}\) occur at 3,4, there are no complete codes 2 or 3, and the mean-rank prefix is \((0,0,1,1,7,7,23)\). Impose D9. Put \(S=P\setminus[4]\), and let \(A,B,C\) be its points above 3 only, above 4 only, or above both, respectively. Take \(C\cap\min S=\varnothing\). The new, deterministic condition is:

> For every legal two-letter prefix of \(S\) whose letters \(a,a'\) both belong to \(A\), there are at least two different \(c\in C\) with \(D_S(c)\subseteq\{a,a'\}\).

The two \(c\)'s can depend on this true prefix; no *comparison* depends on it. This condition does not require a unique minimum in either side and allows both common releases to wait for the second point. Under it the genuine strict-counterexample branch is empty.

**Keep the two probability laws separate.** On the uniformly sampled \(S\)-word write \(U,V,L\) for the initial lengths that avoid successors of 4,3,2, and \(u,v,l\) for their expectations. These auxiliary means are not means under the original projected law. In §5.3, for \(A_0=\min(U,L),B_0=\min(V,L)\), the original completion counts are
\[
\begin{aligned}
 F&=8+3(U+V)+2L+(U+V)L+A_0+B_0,\\
 G&=3+U+2L+UL+A_0+B_0L-\tbinom{B_0}{2},\\
 H'&=4+3V+L+VL+B_0.
\end{aligned}
\]
In particular \(\Pr_P(3\prec2)=\mathbb E_S G/\mathbb E_S F\) and \(\Pr_P(4\prec3)=\mathbb E_S H'/\mathbb E_S F\). The source deduction from \(3\mathbb E_S G<\mathbb E_S F\) and \(3\mathbb E_S H'<\mathbb E_S F\) gives \(u>2+3l\) and \(3v>1+4l\). We use the weaker \(u>2,v>1/3\), not a new deduction with \(L\) set to zero. This is the same original weighting as in the [frozen original-law addendum, §3](https://github.com/YinzhuCheng/one-third-two-thirds/blob/eef6b5a3c53a468f5913faf54eb00cd85b0b1b1d/research/d9/EARLY_PREFIXES_ORIGINAL_LAW_EQ16_ADDENDUM_2026-12-15.md#3-%C2%A75-%E7%9A%84-b0%E6%99%9A%E5%AD%90%E7%95%8C%E6%97%A9%E5%87%BA%E5%85%B1%E5%90%8C%E7%82%B9%E5%8F%8A%E4%B8%80%E4%B8%AA%E5%9B%BA%E5%AE%9A%E5%AF%B9%E8%AF%95%E7%82%BC).

**Proof.** Let \(\alpha,\beta\) be the probabilities in uniform \(S\) that the first point belongs to \(A,B\). They sum to one. The original first-probability monotonicity retains total hazard at least \(\beta\) for the initial \(B\) minima along every genuine pure \(A\) prefix; the dual statement for a pure \(B\) run gives \(v\le\beta/(1-\beta)\). Hence \(\beta>1/4,\ \alpha<3/4\). This uses the uniform conditional *tail* of a fixed legal prefix, not the uniform law on arbitrary erased words.

After two successive \(A\)'s, the two released common points remain available until the run stops. A currently available point in a D9 conditional tail has conditional first probability at least \(1/10\): erasing it gives at most ten legal holes per true word, and each erased word has exactly one restoration with it first. Thus the common releases and the retained \(B\) minima give a disjoint stopping probability at least \(\beta+1/5\) at every such prefix. Consequently
\[
 u\le\alpha+\frac{\Pr_S(U\ge2)}{\beta+1/5}
 \le\alpha+\frac{\alpha^2}{\beta+1/5}
 <\frac34+\frac{9/16}{9/20}=2.
\]
The middle bound uses the earlier one-step \(A\) continuation probability at most \(\alpha\), not independence. This contradicts the needed \(u>2\). Thus the two original fixed reverse-direction comparisons cannot both be \(<1/3\) in this true subdomain of the strict-counterexample setup; we need not claim that one specified pair is always balanced in arbitrary orders.

A more precise boundary datum is the genuine second-step event \(E_j\) that \(U\ge2\) and exactly \(j\) members of \(C\) are already available then. The same argument gives
\[
 u\le \alpha+\sum_{j\ge0}\frac{\Pr_S(E_j)}{\beta+j/10}.
\]
Indeed, the released labels in each such prefix persist on continuation so the geometric estimate is conditional on that very prefix. This identifies a second-step statistic one can retain for partial coverage; the proof does not control \(\Pr_S(E_0)+\Pr_S(E_1)\) in the general case.

**Physical calibration with \(L>0\).** Complete one-based masks are
\[
 (0,0,1,1,7,7,23,9,63,63,95,95).
\]
Here \(A=\{5,6,7\}\) with \(5<7\), \(B=\{8\}\), and \(C=\{9,10,11,12\}\). The pure \(A\) two-letter sets \(\{5,6\}\), \(\{5,7\}\) release respectively \(\{9,10\}\), \(\{11,12\}\), and no one-letter prefix can release a common point. The full degrees are \((1,4,3,5,3,6,5,9,5,5,5,5)\); the original first seven rank sums are strictly increasing, \((18240,33720,42840,59160,73480,88040,102600)\), all below the later sums. The genuine \(S\)-law has \(960\) words, \(u=2,\ v=l=1/8\), with \(L=1\) precisely when 8 is first. Summing the true completion formulas gives \((\sum F,\sum G,\sum H')=(14280,5160,4560)\), also recovered by original ideal recurrence; in particular \(\Pr_P(3\prec2)=43/119\). This calibration meets the structural assumptions, not strict majority imbalance. No \(\texttt{post.txt}\) replay, full §5 closure, catalog change, or independent proof grade is claimed.


### 9.1. Joint first/second release gate, including zero and one

Keep the same original \(F,G,H'\) and no-balance implications, and take \(C\cap\min S=\varnothing\). All first- and second-prefix probabilities below are taken in the auxiliary uniform \(S\)-law, not in the projection weighted by \(F\). Put \(a=|A|\le7\) because 4 is incomparable with every member of \(A\) and also with 2 and 3. Similarly \(|B|\le7\). On a pure \(A\) prefix of length \(m\), let \(\kappa_m\) be the number of available genuine \(C\) points, capped at 2. Define
\[
 f_i=\Pr_S(\kappa_1=i\mid U\ge1),\qquad
 \tau_{ij}=\Pr_S(U\ge2,\ \kappa_1=i,\ \kappa_2=j),\quad 0\le i\le j\le2 .
\]
These probabilities are not independent. Already released \(C\) labels remain available along the run.

**Two signed-off bounds.** Using only the persistent D9 hazard of each released point, the one-letter bound is
\[
 u\le \alpha\sum_i\frac{f_i}{\beta+i/10}
 < 3-\frac67 f_1-\frac43 f_2
 \qquad(\beta>1/4,\ \alpha=1-\beta).
\]
If \(q_j=\sum_i\tau_{ij}\), \(\mu=f_1+2f_2\), then
\[
 u\le \alpha+\sum_j\frac{q_j}{\beta+j/10}
 < 2-\frac{\mu}{6}+\frac{16}{9}q_0+\frac{40}{63}q_1 .
\]
Indeed, after a first letter with \(\kappa_1=i\), the conditional chance of a second \(A\) is at most \(\alpha-i/10\); hence \(\sum_j\tau_{ij}\le\alpha f_i(\alpha-i/10)\). Summing bounds the total second-prefix mass by \(\alpha(\alpha-\mu/10)\). Use \(\beta>1/4\) and \(\alpha<3/4\), and subtract the \(j=2\) baseline from the \(j=0,1\) terms. Thus \(32q_0/3+80q_1/21\le\mu\) suffices to exclude the strict counterexample, and neither \(q_0\) nor \(q_1\) is required to vanish. Positive \(l\) can be retained via \(\beta>(1+4l)/(4+4l)\) and the actual target \(u>2+3l\).

**Improved joint bound from actual incomparable losses.** Once a common point \(c\) is available after a pure \(A\) prefix, every additional \(A\) letter is truly incomparable with \(c\). It cannot be a predecessor of this already available \(c\), nor its successor, since a successor of \(c\) is also above 4. If there have been \(t\) subsequent \(A\) letters, the first probability of \(c\) in the conditional tail is at least \(1/(10-t)\), by its actual remaining hole count. For a true two-letter prefix with \((\kappa_1,\kappa_2)=(i,j)\), retain any \(i\) witnesses from the first release and any \(j-i\) new witnesses. On \(t\) additional \(A\) letters beyond the second, the first witnesses have each lost \(t+1\), the new ones each \(t\), genuine incomparable partners. The contributions are disjoint from those of initial \(B\) minima. Hence, for \(r\ge0\), define
\[
 \mathcal T_{ij}(r;\beta)=
 \sum_{d=0}^{r}\prod_{t=0}^{d-1}
 \left(1-\beta-\frac{i}{9-t}-\frac{j-i}{10-t}\right)_+ ,
\]
where the empty product is one. Summing the conditional survival bounds, with at most \(a\) pure \(A\) letters in any true word, gives
\[
 \boxed{u\le \alpha+\sum_{i\le j}\tau_{ij}\mathcal T_{ij}(a-2;\beta).}
\]
If \(a<2\), there is no second term. This retains the joint first/second probabilities even when the old \(j=2\) structural condition fails. The one-letter analogue uses products of \((1-\beta-i/(10-t))_+\) up to \(d=a-1\), against \(\alpha f_i\); a smaller known residual incomparable degree immediately after release may replace 9 in the corresponding denominators. In particular if every possible first \(A\) releases even one \(C\), then at the loose endpoint \(\beta=1/4,\ a=7\) the bound is
\[
 \frac34\sum_{d=0}^{6}\prod_{t=0}^{d-1}\left(\frac34-\frac1{10-t}\right)
 =\frac{4064087}{2064384}<2 .
\]
This does not require any release on the \(B\) side. The joint bound and its one-release corollary have separate internal proof checks; the short products are analytic bounds, not an exterior-rank table.

**A genuine mixed case.** Use complete masks \((0,0,1,1,7,7,23,87,215,39,11,11,3083,63)\); the first seven labels are the actual mean-rank first seven (later labels here just name the relations). The six \(A\) points are 5–10, the three \(B\) points are 11–13, and the one common point 14 has \(D_S(14)=\{5,6\}\). D9 holds. Among \(15360\) genuine \(S\)-words, \(\beta=3/10\), all first releases are zero, and \(\tau_{00}=7/40,\ \tau_{01}=7/24\) are both positive. The first-letter finite bound at the actual \(\beta\) is \(2058819/1000000>2\), but the joint bound is \(1477829/800000<2\). Holding the actual \(\alpha=7/10\) and using only the loose \(\beta\ge1/4\) in the joint products gives \(1082653/552960<2\); treating both \(\tau\) classes as if they released nothing would instead yield \(1631/768>2\). Direct tail completion and original ideal recurrence both give \((\sum F,\sum G,\sum H')=(213120,70400,78720)\). The model calibrates the gate, not strict imbalance. For the one-release corollary with \(L>0\), use \((0,0,1,1,7,7,23,9,87,31,47,351)\): all first \(A\) release one \(C\), whereas \(5,7\) still leaves only one. These are true mean-rank labels, with \(672\) \(S\)-words, \(l=1/8\), and \((\sum F,\sum G,\sum H')=(9996,3612,3192)\). That model does not satisfy the strict-counterexample requirements.

**Where the release-only estimate stops.** For a pure \(A\) prefix of length \(r\), any original \(B\)-minimum \(b\) has lost exactly those \(r\) incomparable \(A\) partners. If \(p_b\) is its initial \(S\)-first probability and \(\iota_S(b)\) its incomparable count in \(S\), one can replace the constant \(\beta\) in the continuation hazard by the true lower bound
\[
 \beta_r=\sum_{b\in\min B}\max\left(p_b,\frac1{1+\iota_S(b)-r}\right).
\]
This follows from the original first-probability monotonicity and the true remaining slot count separately for each \(b\); it does not require a common release. For illustration take complete masks \((0,0,1,1,7,7,23,87,215,39,39,11,11,6155,16383)\). They give the same physical initial seven, \(|A|=7\), \(B\) with two minima followed by its top, and \(C\) with one point above both whole blocks. The auxiliary law has \(\alpha=7/10,\ \beta=3/10,\ u=7/4,\ v=3/8,\ l=0,\ \tau_{00}=7/15\). Even with true \(\tau_{00}\) and the finite truncation the release-only test gives \(1036273/500000>2\), while using \(\beta_r\) for \(r=2,\dots,6\) gives \(434/225<2\). This failure is of the coarse bound, not of balance. In fact, whenever \(|A|=7\) and \(B\) has two minima, each such minimum exhausts D9 on \(A\), child 3 and the other \(B\) minimum. Hence both have true \(D=\{1,2,4\}\) and both must precede every point of \(C\) or of nonminimal \(B\) (the converse would contradict their minimality in \(S\)). Their complete \(U\)'s coincide, giving the fixed original comparison \(1/2\) by swapping them. The general remaining low-release branch, without either the improved hazard gate or a structural comparison, is not claimed closed.


### 9.2. A delayed-common-point bound from a true private-side prefix

Keep [§5.3–5.5](https://hexagonmath.org/pdf/2612.02085v1#page=17) and the notation of §9. In particular, strict imbalance requires \(u>2+3l\) by the original \(F,G,H'\) completion law. The following bound does not require any common point to be released during the first two \(A\) steps.

**Private-side prefix lemma (independently checked).** Let \(S\) be the disjoint union as a set of \(X,B,Y\). Assume \(X\parallel B\) pointwise, no \(Y\) point precedes any point of \(X\cup B\), and each point of \(Y\) has at least \(k\) strict predecessors in \(B\), with \(1\le k\le|B|\). Under the *uniform \(S\)-law*, the expected leading \(X\)-run is at most \(|X|/(k+1)\). In particular \(Y\) need not wait all of \(B\) or all of \(X\), and no common \(k\)-element predecessor set is assumed.

Fix actual words on \(X\) and \(B\), and fix the actual combined order of \(Y\) and the \(B\) labels after the \(k\)-th \(B\). No such outside label can occur before the \(k\)-th \(B\). If \(i\) labels of \(X\) do occur before it, there are
\(\binom{i+k-1}{k-1}\) equally completable prefixes up to that label. The initial \(X\)-run has conditional mean \(i/k\), by uniformly distributing the \(i\) labels among the \(k\) gaps ahead of the successive \(B\)'s. Write \(W_i\) for the remaining true interleavings at this cut. Then \(W_i\ge W_{i+1}\): from any completion for \(i+1\), move the next \(X\) point (the \((i+1)\)-st in its fixed word) to the very beginning of the suffix, leaving its remaining order intact. From the view of the completion for \(i\), this merely prepends the one missing label to that suffix. Its \(X\)-predecessors are already out and it has no predecessor in \(B\cup Y\). The map is injective and does not change any genuine outside order. Thus the prefix count is tilted by a decreasing \(W_i\); the expectation of \(i/k\) is at most that in the plain shuffle of the \(X\)-word and a \(k\)-letter word, namely \(|X|/(k+1)\). This uses the nonpositive covariance of an increasing and a decreasing function on the same finite line. Finally average with each fixed-word carrier's actual cardinality \(\sum_i\binom{i+k-1}{k-1}W_i\). Neither the carrier nor the original projection is treated as equally weighted.

**Saturated D9 application (independently checked).** Suppose \(|A|=7\), \(B\) has a unique minimum \(b\), and \(b\) does not wait for, or precede, a specified \(e\in C\), i.e. \(b\parallel e\). That is its only possible incomparable point in \(C\), because the seven \(A\) points and label 3 already exhaust eight slots. Every point of \(B\) lies weakly above \(b\), so it cannot precede \(e\), and it cannot follow \(e\) without also lying above 3. Hence every \(B\) point is incomparable with \(e\). Each \(B\) point has now exhausted all nine incomparable partners on \(A,\{3,e\}\); in particular \(B\) is a chain and every \(C\setminus\{e\}\) point waits every point of \(B\). No point of \(C\setminus\{e\}\) can precede \(e\), since that would imply \(b<e\). Apply the lemma with \(X=A\cup\{e\}\), \(Y=C\setminus\{e\}\) and \(k=|B|\), keeping \(u\) the original \(A\)-run mean. This gives
\[
 u\le \mathbb E_S[\text{leading }(A\cup\{e\})\text{ run}]\le \frac{8}{|B|+1}.
\]
For \(|B|\ge3\) this is at most 2, a contradiction. For \(|B|=1\), \(v=\beta>1/3\) and the first-probability bound already gives \(u\le\alpha/\beta<2\), whether or not there is an exceptional common point. Separately, whenever every \(C\) point waits at least three genuine \(B\) labels, the lemma with \(X=A,k=3\) gives \(u\le7/4\) even if these \(B\) prerequisites vary across \(C\). The remaining shapes without these prerequisite alternatives need an extra argument.

**The two-point \(B\) case with at most one remaining common point (independently checked).** In the same exceptional \(e\) geometry, now \(|B|=2\) and set \(Y=C\setminus\{e\}\). Keep the actual eight-point \(X=A\cup\{e\}\) word fixed. If \(Y\) is empty, the true shuffle gives \(v=2/9\). If \(Y=\{f\}\), let \(d\) be the index in the \(X\)-word of \(f\)'s last \(X\)-predecessor (zero if none). With \(i\) points of \(X\) before the second \(B\), the true suffix weight is \(W_d(i)=9-\max(i,d)\). The two \(B\)'s precede \(f\), so the conditional leading \(B\)-run mean is \(\varphi(i)=2\) for \(i=0\), and \(1/(i+1)\) otherwise. Relative to the weights \((i+1)W_0(i)\), the remaining tilt \(W_d(i)/W_0(i)\) is increasing and \(\varphi(i)\) decreasing. Thus in each fixed \(X\)-word, \(v\) is at most its \(d=0\) value, \((45+9)/165=18/55<1/3\); true cardinality-weighted mixing preserves the same bound. This contradicts the original \(v>1/3\), without changing \(F,G,H'\). In this exceptional \(|B|=2\) geometry the residual has \(|C\setminus\{e\}|\ge2\).

**True mean-rank calibration.** The complete sorted masks, with the same one-based convention as above, are
\[
 (0,0,1,1,7,7,23,11,119,139,375,1399,651,3447,11647,32767).
\]
All actual rank sums are strictly increasing:
\[
 (9558,16812,22845,32595,39572,46452,53332,55719,67092,76698,77412,87732,97677,98052,108372,118656).
\]
The three \(B\) labels are \(8<10<13\), each of degree nine, and they are incomparable with \(e=15\). All other degrees are at most nine, \(C=\{15,16\}\), and \(e\) waits all seven \(A\) labels. No common point can release during a pure \(A\) prefix of length at most two. There are \(495\) true \(S\)-words: before the final top, the actual \(X\)-word (three choices) and the three-point \(B\) chain are uniformly shuffled. Thus \(u=2-1/\binom{11}{3}=329/165,\ v=1/3,\ l=0\). The original completion sums are \((\sum F,\sum G,\sum H')=(7416,2472,2475)\), also checked by original ideal recurrence. The calibrated \(\Pr_P(3\prec2)=1/3\) is a true endpoint, not strict imbalance. No original certificate rows or catalog fractions are changed.


### 9.3. Fully delayed common points as a positive mixture of genuine cutoffs

This is a separately checked refinement of the \(|B|=2\), unique-minimum, exceptional-\(e\) geometry of §9.2. Keep \(X=A\cup\{e\}\), \(Y=C\setminus\{e\}\), and write \(K=X\cup B\) for the entire base. Split \(Y=F\sqcup Z\): every \(z\in Z\) waits all of \(K\), and \(F\) contains the remaining (partially waiting) labels. No \(F\)-point can precede \(K\): ancestry rules out predecessors in \(F\) for points of \(A\) or \(B\), and for \(e\) it would force \(b<f<e\), contrary to \(b\parallel e\). The original [§5.3–5.5](https://hexagonmath.org/pdf/2612.02085v1#page=17) completion counts \(F,G,H'\) are unchanged; the set \(F\) in this subsection denotes labels, not the count.

Fix actual \(F\)- and \(Z\)-words \(f_1,\dots,f_m\) and \(\zeta\), and delete \(Z\). In a reduced word with this \(F\)-order let \(j\) be the number of \(F\)-points before the last \(K\) point. Its number \(t_j\) of true \(Z\)-restorations is zero if any \(f_1,\dots,f_j\) has a \(Z\)-predecessor. Otherwise \(t_j\) is exactly the number of legal merges of \(f_{j+1},\dots,f_m\) with \(\zeta\) after the last \(K\) point. All \(K\)-prerequisites are then met, and the \(F\)-to-\(Z\) relationships are read in the actual fixed words; the rest of the reduced word is irrelevant to \(t_j\).

We have \(t_j\ge t_{j+1}\). If \(t_{j+1}>0\), \(f_{j+1}\) has no \(Z\)-predecessor and can be prepended to any merge counted by \(t_{j+1}\). This is an injection, and \(t_{j+1}=0\) needs no injection. Taking \(t_{m+1}=0\), for any statistic \(g\) unchanged on restoring \(Z\) (in particular either initial side-run length),
\[
 \sum_{\text{reduced words }\sigma} t_{j(\sigma)}g(\sigma)
 =\sum_{k=0}^{m}(t_k-t_{k+1})
       \sum_{\substack{\text{reduced words }\sigma\\ j(\sigma)\le k}}g(\sigma).
\]
The inner family requires \(f_{k+1},\dots,f_m\) after all of \(K\). With the fixed \(F\)-order they form a uniquely appended suffix after \(K\cup\{f_1,\dots,f_k\}\); this is a bijection, as no omitted point precedes \(K\) or an earlier \(F\) label. If \(N_k\) is the number of words in the inner family, its normalized mixing mass is exactly \((t_k-t_{k+1})N_k/\sum_s(t_s-t_{s+1})N_s\) within the carrier. Different fixed \(F\)-orders can have different coefficients; they must be recombined with their true total cardinalities. In particular it is a common linear inequality on every retained partial prefix, not a selection of a different favorable comparison in each prefix, that passes through this mixture.

**Arbitrarily many full labels with at most one partial label (independently checked).** For \(m\le1\) every nonempty tranche above is either a pure \(X\)–\(B\) shuffle, with \(v=2/9\), or a one-partial-label model of §9.2, with \(v\le18/55\). The true positive mixture gives \(v\le18/55<1/3\) for any number and any actual internal order of \(Z\), excluding strict imbalance in the original law. In particular two remaining common points do not create a new obstruction if one already waits all eight \(X\) labels (it already waits both of \(B\)). The residual not covered by this result has at least two genuinely partial labels; their initial release/last-required-\(X\) information and order-dependent restoration factors have not been discarded.


### 9.4. Two genuinely partial labels: a common linear bound under the cutoff mixture

Stay in the exceptional-\(e\), two-point \(B\) chain of §9.2. Keep \(X=A\cup\{e\}\) of size eight and \(K=X\cup B\). In \(C\setminus\{e\}\) there are two incomparable partial labels \(f,g\), and the other labels \(Z\) wait all of \(K\). Assume \(D(f)\cap X=\varnothing\), \(|D(g)\cap X|\ge2\), and that the complete successor sets of \(f,g\) restricted to \(Z\) coincide. Below, \(u'\) is the mean initial \(X\)-run in the uniform auxiliary \(S\)-word, **not** the mean initial \(A\)-run \(u\); pointwise the latter is at most the former. The common cutoff-certificate is
\[
 u'+6v\le4 .
\]
Consequently \(u>2+3l,\ 3v>1+4l\) from the unchanged original \(F,G,H'\) law cannot both hold.

**True two-slot count.** Fix a real \(X\)-word. Let \(i\) be the number of \(X\) points before the second \(B\). Before that \(B\) there are \(i+1\) true prefixes, equally completable for fixed \(i\), according to the gap occupied by the first \(B\). The conditional initial \(X\)-run mean is \(i/2\); the initial \(B\)-run mean is \(\varphi(0)=2\) and \(\varphi(i)=1/(i+1)\) for \(i>0\). In the two-partial tranche, let \(d\) be the index of the last required \(X\)-point for \(g\) in the fixed \(X\)-word, so \(d\ge2\). After the second \(B\), \(f\) has \(9-i\) slots and \(g\) has \(9-\max(i,d)\) slots. Since \(f\parallel g\), same-slot insertion has two orders, giving the exact combined suffix weight
\[
 W_d(i)=(10-i)(9-\max(i,d)).
\]
This is a sum over *both* partial-label orders, not a separate bound for each one. In a singleton tranche with last required \(X\) index \(d\) (zero if none) the suffix weight is \(9-\max(i,d)\); with no partial label it is one.

**One signed score, all three tranches.** For these true suffix weights \(W_i\), set
\[
 N=\sum_{i=0}^{8}(i+1)W_i,\quad
 U_2=\sum_{i=0}^{8}i(i+1)W_i,\quad
 V_1=\sum_{i=0}^{8}W_i+W_0.
\]
Thus \(u'=U_2/(2N)\), \(v=V_1/N\) in the fixed-word group. Let \(\Delta=24N-3U_2-36V_1=\sum_{i=0}^8 c_i W_i\), with \(c_0=-48\) and \(c_i=-3i^2+21i-12\) for \(i>0\). The empty case gives \((N,U_2,V_1)=(45,240,10)\), hence zero deficit. In the singleton case the first difference in \(d\) is \(-\sum_{i\le d}c_i\), and in the paired case it is \(-\sum_{i\le d}(10-i)c_i\). In each case the inner cumulative sum starts negative, rises through \(i=6\) (where the positive range of \(c_i\) ends), then is still positive at \(i=7\) (respectively \(36,108\)). Thus the first differences change sign at most once, from positive to negative, so the minimum is at an endpoint. For singleton \(d\in[0,8]\) the endpoints are \(36,0\): at \(d=0\), \((N,U_2,V_1)=(165,660,54)\), and \(d=8\) is the empty weight. For paired \(d\in[2,8]\) the endpoints are \(42,36\). At paired \(d=0\) the homogeneous shuffle of eight \(X\)'s and \(B_1,B_2,\{f,g\}\) gives \((N,U_2,V_1)=(990,3168,420)\), hence \(\Delta(0)=-864\). Two increments \(480,426\) give \(\Delta(2)=42\). At \(d=8\) the weight is \(10-i=(9-i)+1\), giving \((210,900,64)\). These are endpoint computations, not a deadline check.

**Exact recombination.** Fix each \(Z\)-word. In the cutoff mixture of §9.3 the coefficients \(t_k-t_{k+1}\) are the same for \(fg\) and \(gf\): both partial labels have no \(Z\)-predecessor (else they wait all \(K\)), and by hypothesis have the same \(Z\)-successors. Relabeling in a legal suffix gives an exact bijection for \(j=0,1\), while \(j=2\) is trivial. Thus in the \(k=2\) tranche the two orders may be summed with the same multiplier, and in singleton and empty tranches the very same linear inequality already holds. Recombine with the true extension weights, then average over the actual \(X\)- and \(Z\)-words. In this D9 subcase, equality of successors has a particularly concrete implication: \(f\) is incomparable with all eight \(X\)-points and with \(g\), exhausting its budget. Hence in fact \(f<Z\), and equality of successor patterns forces \(g<Z\) too. The shared-score check above also makes explicit what is needed if a cutoff mixture has multiple nonzero layers.

**Sharper boundary in the same two-partial shape (proof submitted for review).** The D9 observation \(f<Z\) actually avoids the equal-successor hypothesis. In an actual \(Z\)-word let \(r\ge1\) be the number of legal \(g\) gaps. The \(fg\) orientation has \((t_0,t_1,t_2)=(r,r,1)\) (the suffix \(f\) must be before every \(Z\)); the \(gf\) orientation has \((1,1,1)\). Thus the *combined* paired tranche still has multiplier one in both orientations; the only extra positive weight is \(r-1\) copies of the singleton \(f\) with \(d=0\). In the bare paired tranche one may even take \(d\ge1\) and \(u'+5v\le11/3\). For this score the coefficient is \(c_0=-38,\ c_i=-3i^2+19i-8\) for \(i\ge1\). It is positive for \(1\le i\le5\) and negative thereafter, with the weighted partial sum at \(i=7\) equal to \(96>0\), so the same endpoint argument applies. Here \(\Delta(0)=-324\), the first increment is \(380\), and \(\Delta(8)=0\); the minimum for \(d\ge1\) is nonnegative. The singleton \(f\) with \(d=0\) has deficit \(30>0\) for that same score. There is no claim that each orientation has its own valid paired bound, or that two partially waiting points of unrestricted structure can be removed.

A physical calibration for this optional unequal-successor refinement has complete mean-rank sorted masks \((0,0,1,1,7,7,23,11,119,375,139,887,2935,1167,7039,8191,32767)\). Here \(B=\{8,11\}\), \(e=15,\ f=14,\ g=16,\ Z=\{17\}\), with \(f<17\), \(g\parallel17\) and \(r=2\). D9 holds and all original rank sums strictly increase. The \(S\)-counts of the ordinary paired and extra singleton strata are \(1206,495\), respectively; the original \((\sum F,\sum G,\sum H')=(25623,8568,8424)\) by both ideal recurrence and real completion weighting. This calibrates the excess singleton tranche, not strict imbalance.


### 9.5. A zero-support delimiter and the first obstruction with a true partial successor

Use the exceptional-\(e\), two-point \(B\) geometry of §9.2, with \(X=A\cup\{e\}\) and \(C'=C\setminus\{e\}\). Suppose \(f\in C'\) waits for no \(X\) point and is chosen minimal among such zero-support points. Every \(C'\)-predecessor of \(f\) would also have zero \(X\) support, so none exists. Because no \(C'\)-point precedes an \(X\)-point, \(f\) has eight genuine incomparable partners in \(X\). It therefore strictly precedes every other \(C'\)-point except possibly one incomparable label \(g\).

**A genuine delimiter with an unbounded partial tail (independently checked).** If there is no such \(g\), put \(f\) at the end of the right arm \(B\cup\{f\}\). This entire three-point arm is incomparable with \(X\), and all remaining common points wait the entire arm, even if they do not wait \(X\). The signed private-side prefix lemma of §9.2 gives \(u'\le8/4=2\), contradicting the original requirement \(u>2+3l\), since \(u\le u'\). If exceptional \(g\) exists but also has zero \(X\) support, it too has spent all nine incomparable slots on \(X\cup\{f\}\). No other common label can be before \(g\): that label is above \(f\) and would force \(f<g\). Thus every remaining common point is above both \(f,g\). The same argument applies to the four-point right arm \(B\cup\{f,g\}\) and gives \(u'\le8/5\). The arm lemma fixes each genuine arm word; it does not require that this four-point arm be a chain.

**Exact remaining two-state interface (independently checked).** When \(g\) exists, put \(H=C'\setminus\{f,g\}\), fix the true \(X\)- and \(H\)-words, and cut just after \(f\). Both \(B\) labels precede \(f\), and no \(H\) label does. Let \(q\) be the number of \(X\) labels that precede \(f\), \(\sigma=[g\prec f]\), and \(d\) the last \(X\)-predecessor index of \(g\) in the fixed word. The true prefix multiplicities ending at \(f\) are
\[
 P_0(q)=\binom{q+2}{2},\qquad
 P_1(q)=\sum_{i=0}^{q}(i+1)(q+1-\max(i,d))_+ .
\]
For the second expression \(i\) is the number of \(X\) labels before the second \(B\); the \(i+1\) positions of the first \(B\) are independent of the legal \(g\)-slots before \(f\). Let \(T_\sigma(q)\) be the true suffix count on the remaining \(X\)-word, the fixed \(H\)-word, and \(g\) if still absent. It depends only on the displayed state and fixed words, not on how the true prefix was interleaved. Each \(T_\sigma\) is nonincreasing in \(q\) by prepending the next \(X\) label; when \(q\ge d\), prepending the now available \(g\) to a suffix gives \(T_0(q)\ge T_1(q)\). Consequently the exact masses are \(P_\sigma(q)T_\sigma(q)\). These are not interchangeably \(\sigma\)-free. For example, when \(\sigma=0\) the conditional means are \(u'=q/3,\ v=2/(q+1)\), so a pointwise score \(u'+6v\le4\) is already false at \(q=0,1,2\). This is a conditional obstruction only: the actual tail weights still have to be used to decide the combined bound.

**What cannot be erased when \(g\) has genuine support (independently checked).** The complete one-based masks
\[
 (0,0,1,1,7,7,23,119,247,503,1015,11,2059,2047,6159,7167,24575)
\]
use \(A=\{5,\dots,11\}\), \(B=\{12,13\}\), \(e=14,\ f=15,\ g=16,\ h=17\). Here \(f<h\), \(f\parallel g\), and \(g\parallel h\), and \(h\) waits every \(A\)-label and \(f\), but not \(e\). All three of \(f,g,h\) are partial relative to \(X\). This is D9, with degrees \((1,3,4,9,5,6,5,4,4,4,5,9,9,5,9,4,2)\). The actual first seven rank sums, in increasing order and below all later sums, are \((72114,127236,173001,241623,300480,352992,405504)\); the raw later names here just specify the relations.

After deleting \(h\), these two real \(S\)-words have identical order on the whole \(X\cup B\) base, the same \(fg\)-order, and in both of them two partial labels appear before the last base point:
\[
\begin{array}{l|l}
 5,6,7,8,9,10,12,13,f,g,11,e & h\text{ can follow }11\text{ or }e\\
 5,6,7,8,9,10,12,13,11,f,g,e & h\text{ can follow }f,g\text{ or }e .
\end{array}
\]
The corresponding actual weights are 2 and 3. The position of the last true predecessor among \(11,f\) changes, despite identical retained internal orders and cutoff statistic \(j=2\). Thus erasing an arbitrary partial successor of \(f\) and restoring it by a single weight depending only on \(j\), as if it waited the entire base in §9.3, is not an exact reduction. A further relative-release statistic is needed. This is visible already in the auxiliary endpoint: full enumeration of just this model gives \(1710\) deleted-\(h\) \(S\)-words with \(\sum V=555\), and \(3813\) restored \(S\)-words with \(\sum V=1293\). Thus \(v\) moves from \(37/114<1/3\) to \(431/1271>1/3\); the groupwise change is not merely an immaterial absolute normalization. The full original completion counts are \((\sum F,\sum G,\sum H')=(55992,18642,19131)\); this is not an imbalance counterexample, since in particular \(\Pr_P(4\prec3)=19131/55992\in[1/3,2/3]\). No result for the remaining genuine-support case is claimed here.


### 9.6. Moving the fully delayed cutoff from \(X\cup B\) to \(A\cup B\)

Stay in the exceptional-\(e\), two-point \(B\)-chain geometry of §9.2; \(X=A\cup\{e\}\) has eight labels. Let \(f\in C'=C\setminus\{e\}\) wait no \(X\) label and assume every label of \(C'\setminus\{f\}\) waits all **seven** actual \(A\) labels (as well as both \(B\) labels, as is forced by saturation). In particular one may have the incomparable \(g\), a true successor \(h>f\), and arbitrary originally full tail; \(g,h\) are allowed to miss \(e\). The independently checked bound, in the auxiliary uniform \(S\)-law, is
\[
 \boxed{u+6v\le\frac{179}{45}<4.}
\]
Here \(u\) counts leading \(A\), **not** leading \(X\). Since the unchanged [original \(F,G,H'\) law](https://hexagonmath.org/pdf/2612.02085v1#page=17) requires \(u>2+3l\) and \(3v>1+4l\) in a strict counterexample, the bound rules this out even when \(L\) is not identically zero.

**Change the fully delayed block.** Take the new base to be \(K_0=A\cup B\). The only two potentially early labels outside it are \(e,f\): \(e\) may require real \(A\)-predecessors but is incomparable with \(B\) and \(f\); \(f\) requires both \(B\) labels and is incomparable with \(A\) and \(e\). Every other common label waits all of \(K_0\). No such tail label can precede \(e\) (it would force \(b<e\)) or \(f\) (it would force \(f\) to wait all of \(A\)). Fix its genuine inner word and an order \(ef\) or \(fe\). The exact argument of §9.3 writes restoration as a nonnegative cutoff mixture allowing respectively neither, just the first, or both early labels to occur before the end of \(K_0\). The inactive labels append uniquely after \(K_0\) and all active labels in their prescribed inner order. Crucially the coefficient of the tranche allowing **both** is \(t_2=1\) for each of \(ef,fe\), since with both already before the base cutoff there is exactly one restoration of the fixed tail word. Thus the two true orders combine at equal coefficient in that tranche, even though the singleton and empty weights can depend on which order was fixed. No equality of successor sets for \(e,f\) is needed.

**One bound in each actual tranche.** After deleting the forced suffix, take actual internal arm words. The arms are pointwise incomparable and their shuffles are uniform. For a comparison with the initial \(B\)-run, the right arm is \(B\) if \(f\) is absent and the chain \(B_1<B_2<f\) otherwise; the initial \(B\)-run then counts at most its first two labels. The left arm is \(A\) if \(e\) is absent, and the true \(X\)-word if \(e\) is present. In the latter case an initial \(X\)-run is truncated just before \(e\), losing at least one on the genuine event that all eight \(X\) labels precede the right arm. The resulting bounds are:
\[
\begin{array}{c|c|c|c}
 \text{active labels}&u\text{ (upper bound)}&v&u+6v\text{ (upper bound)}\\\hline
 \varnothing&7/3&1/4&23/6\\
 f&7/4&3/10+(3/10)(2/9)=11/30&79/20\\
 e&8/3-1/\binom{10}{2}=119/45&2/9&179/45\\
 e,f&2-1/\binom{11}{3}=329/165&3/11+(3/11)(2/10)=18/55&653/165
\end{array}
\]
The leading-arm means before truncation are the expected first gaps of a uniform shuffle. The extra label \(e\), when active, can occur at any of its actual legal ranks in \(X\); each one satisfies the same bound. Since the original \(u,v\) are unchanged by restoring the fully delayed tail and the same linear inequality holds across every retained tranche, genuine cardinality-weighted averaging proves the assertion.

**Calibration.** The complete mean-rank sorted masks \((0,0,1,1,7,7,23,11,119,139,375,1399,3447,655,8191,7551,32767)\) give \(B=\{8,10\}\), \(f=14\), \(g=15\), \(e=16\), \(h=17\). Here \(g<h\), \(f<h\), and both \(g,h\) miss \(e\), while both wait all seven \(A\) labels. D9 holds and all mean-rank sums strictly increase. The true \(S\) counts \((N,\sum U,\sum V)=(1674,3360,537)\) give the original completion counts \((\sum F,\sum G,\sum H')=(25083,8382,8307)\), also obtained by ideal recurrence. This example even has \(u>2\), so the proof really uses the common linear statistic rather than an unconditional \(u\)-bound. This section does not control a common label that misses one of the seven actual \(A\) points beyond \(f\), or the general three-partial domain. In the §9.5 negative control, \(h\) does wait all seven \(A\) labels, but \(g\) omits raw label 11; that control is outside this common-score argument.


### 9.7. One genuinely omitted \(A\)-point: two true orders repay the hole

Keep the two-point \(B\) chain and exceptional-\(e\) geometry of §9.6. The point \(f\) waits none of \(X=A\cup\{e\}\) and is incomparable with the sole exceptional \(g\in C'\). Take \(g\) to wait both \(B\)'s and exactly six of the seven original \(A\)'s, missing \(a_0\). Every other \(C'\) point except \(f,g\) waits all seven \(A\)'s and both \(B\)'s; they may miss \(e\). No extra relation between \(e\) and \(a_0\) or \(g\) is assumed. The independently checked bound is
\[
 u+6v<4
\]
in the uniform \(S\)-law, for the original \(A\)-run \(u\), not the \(X\)-run \(u'\). As above this contradicts the strict-counterexample inequalities derived from the unchanged original [§5.3 completion counts](https://hexagonmath.org/pdf/2612.02085v1#page=17).

The missing point \(a_0\) must be maximal in \(A\): if \(a_0<a\) in \(A\), then \(a_0<a<g\). It is genuinely incomparable with \(g\), since a common point cannot precede an \(A\)-point. Also, \(A\setminus\{a_0\}\) and \(B\) are lower ideals of \(S\) (their strict predecessors in \(S\) remain on their respective sides), so their union is a true lower ideal. Partition the genuine \(S\)-words into two orders.

- **\(a_0\prec g\).** These are exactly the words of the true refinement adding \(a_0<g\). No other relationship required in §9.6 is lost, and now \(g\) also waits all \(A\) and \(B\). Hence \(u+6v\le179/45\) in this uniform conditional law. The class is nonempty because \(a_0\parallel g\).
- **\(g\prec a_0\).** Freeze the actual suffix after \(g\), fixing whether \(e\) and \(f\) have already appeared. Each other common point waits \(a_0\), so the remaining prefix before \(g\) consists exactly of the six \(A\setminus\{a_0\}\) labels and possibly \(e\), versus the two \(B\)'s and possibly \(f\). These two arms are genuinely incomparable; \(e\) has only \(A\)-predecessors in \(S\), and \(f\) waits only the two \(B\)'s in \(S\). A possible true edge \(e<g\) merely forces \(e\) to be in the prefix. For each actual inner arm word, the prefix shuffles are equally completable with the fixed \(g\) and suffix. The common point \(g\) stops both initial runs if neither has stopped yet. The true prefix computations are
\[
\begin{array}{c|c|c|c}
  (e,f)\text{ before }g &u\text{ (upper bound)} &v&u+6v\text{ (upper bound)}\\\hline
  (0,0)&2&2/7&26/7\\
  (0,1)&3/2&5/12&4\\
  (1,0)&7/3-1/36=83/36&1/4&137/36\\
  (1,1)&7/4-1/120=209/120&11/30&473/120
\end{array}
\]
When \(e\) is present, the \(A\)-run truncates the left arm at \(e\); at least one point is lost in the all-left-first shuffle, of probability \(1/\binom{9}{2}\) or \(1/\binom{10}{3}\). As in §9.6, when \(f\) is present only the first two right-arm points count toward \(v\).

Average using the actual cardinalities of suffix/arm groups and then of the two \(g,a_0\) classes. The first contributes a strict bound and has positive mass; no different comparison or auxiliary weighting is chosen on different groups.

**Physical checks.** The signed §9.5 mask example has raw \(a_0=11,\ g=16\). Its old class has \(2889\) uniform \(S\)-words; the two new classes with \(e\) absent have \(420\) and \(504\) words, respectively, and the \(504\)-word class really attains \(u+6v=4\) in its conditional mean. If one changes just the complete mask of \(e=14\) from \(2047\) to \(1023\) (removing \(11<e\)), the other true masks and degree bound are preserved. The first seven rank sums are strictly increasing, \((114252,201468,273672,383880,475044,557940,640836)\), below every later sum; the original \((\sum F,\sum G,\sum H')=(88698,29562,30102)\). All four new-arm classes occur, with respective \(S\)-counts \(672,756,216,360\) in the table's order. These are calibrations of the genuine partition, not hypothetical strict-imbalance models. The argument does not cover \(g\) missing two \(A\)'s, or altering \(f\parallel g\).


### 9.8. Two omitted \(A\)-points: keep the genuine \(e\)-position

Keep the saturated two-point \(B\)-chain of §9.7. The common point \(f\) waits no \(X=A\cup\{e\}\) point and is incomparable with \(g\). Now \(g\) waits both \(B\)'s and exactly five of the seven \(A\)'s, missing \(a,b\); every remaining common point (the set \(H\)) waits all of \(A\cup B\). No \(e\)-relation beyond the saturated geometry is assumed. In particular \(e\) is incomparable with \(B,f\) and has only \(A\)-predecessors in \(S\). The independently checked bound uses the original leading \(A\)-run \(u\), not \(u'\):
\[
 u+6v<4.
\]
The auxiliary \(S\)-law is uniform throughout; the input \(u>2+3l,\ 3v>1+4l\) under strict imbalance still comes from the unchanged [true \(F,G,H'\) counts](https://hexagonmath.org/pdf/2612.02085v1#page=17).

If both omitted points precede \(g\), the added true edges \(a,b<g\) put this class in §9.6. If exactly one is late, fix the real suffix after \(g\) and use the six-\(A\) arm groups of §9.7, which all have \(u+6v\le4\). The omitted pair is an upper set in \(A\), since older \(A\)-predecessors of any point waited for by \(g\) are also waited for.

If both \(a,b\) are late, all of \(H\) is late too. Fix the actual suffix after \(g\) and the left arm word; the prefix arms are five \(A\) points plus \(e\) if already present, and two \(B\) points plus \(f\) if already present. The four conditional upper bounds on \(u+6v\), for arrival flags \((e,f)=(0,0),(0,1),(1,0),(1,1)\), are
\[
 11/3,\qquad 29/7,\qquad 103/28,\qquad 335/84 .
\]
For the last two use the true truncation just before \(e\): an all-left-first word loses at least one unit of leading \(A\)-run. The only bad group is \(f\prec g\prec e\), with \(56=\binom83\) equally completable prefixes and excess \(56(29/7-4)=8\). A bad group implies \(g\parallel e\) (the actual order excludes \(e<g\); \(g<e\) would force \(B<e\)). From here all scores are unnormalized sums of \(4-U-6V\).

**Two ordinary recipients.** For each actual inner order \(\alpha\) of the other five \(A\)'s and actual ordered omitted pair \(a,b\) (renaming them in order of appearance), \(\alpha ab\) is a genuine \(A\)-word. For a specified suffix \(\tau\) containing \(e\) and \(H\), with \(a,b\) erased, take the two disjoint old groups
\[
 \mathrm{shuffle}(\alpha ab,B+f),\ g,\tau,
 \qquad
 \mathrm{shuffle}(\alpha ab,B),\ g,f,\tau .
\]
Every move honors \(g\parallel a,b,e,f\), \(f\parallel A,e\), and the fact that all of \(H\) still follows \(A,B,f\). These are full shuffle groups, not selected words within a group. Their counts are \(120\) and \(36\) and their credits are \(120(4-79/20)=6\) and \(36(4-23/6)=6\), respectively.

**Use these groups only once.** When \(e\) follows at least one \(H\) point in the bad word, the two missing \(A\)'s necessarily are the first two labels after \(g\). Keeping the actual \(e\)-position in \(\tau\) identifies one bad group, so the ordinary pair supplies credit 12 for debt 8. Otherwise \(e\) is before the first \(H\) (also when \(H\) is empty). Fix \(\alpha\), the order of \(a,b\) and the actual \(H\)-word \(\eta\). The distinct genuinely allowed positions of \(e\) among \(a,b\) give \(r\le3\) bad groups, with debt \(8r\). Use the ordinary pair **once**, with suffix \(e,\eta\). In addition, for each of the \(r\) actual \(a,b,e\) orders, put that whole order after \(\alpha\) in the fixed \(X\)-word, shuffle it with \(B+f\), then place \(g,\eta\). All \(A\)-requirements of \(e\) are honored because its order relative to the omitted pair is unchanged from its bad word. These extra recipient groups are disjoint by the complete \(X\)-word, and are distinct from both ordinary recipients because \(e\prec g\). Each is a full eight-point left-arm versus three-point right-arm group, so §9.6 gives credit at least \(165(4-653/165)=7\). Total credit \(12+7r\) exceeds \(8r\).

The inverse group identifiers are read from the actual \(A\)-word \(\alpha ab\), \(f\)'s position relative to \(g\), and the real tail; the extra groups also retain the true position of \(e\) in their \(X\)-word. For the ordinary groups, \(e\)'s position before or after the first \(H\) separates the two uses. Thus distinct packets do not reuse any old words. To account for the entire old complement, first separate old words by the actual reduced outer word on \(\{g\}\cup H\). If that word starts with \(H\), its whole true carrier is untouched and the §9.6 cutoff proof applies. If it starts with \(g\), use full true arm groups at the \(g\)-cut: fix the actual tail after \(g\) and the inner left-arm word, with the presence of \(e,f\) in the prefix determined. The ordinary and extra recipients above are precisely entire such groups. All other groups have their own nonnegative §9.6 arm score. If there is any bad group, its packet has strictly positive net credit; otherwise the whole old class is nonempty and has strictly positive credit by §9.6. This proves the bound without a separately reserved score being used twice.

**Physical collision and calibration.** The complete masks in raw labels are \((0,0,1,1,7,7,23,119,247,503,1015,11,2059,2047,6159,6655)\). The omitted pair is raw \(10<11\), \(B=\{12,13\}\), \(e=14,f=15,g=16\); \(e\) here waits both omitted points. The first seven original rank sums are strictly increasing \((40140,70860,96330,134106,167304,196536,225768)\), and the smallest later sum is \(228246\). This is D9 with original \((\sum F,\sum G,\sum H')=(31170,10380,10680)\); the bad group type actually occurs in 168 uniform \(S\)-words. Changing just the complete \(e\)-mask from \(2047\) to \(511\) still gives D9 and the same physical mean-rank first seven (their last rank sum is \(674754\), compared to later minimum \(679464\)). The actual three orders of \(e\) around the omitted chain all occur, each in 168 bad words; the original sums are \((93060,30990,32040)\). Thus the ordinary pair alone would really be reused; the extra old groups repair that collision. This calibrates the true grouping, not a counterexample to balance or a closure with more than two omitted \(A\)'s.


### 9.9. Three omitted \(A\)-points: delay \(f\) within the same true \(g\)-cut

Keep the saturated two-point \(B\) chain, the exceptional \(e\), and \(f\parallel g\) as in §9.8. The sole \(g\) now misses exactly three of the seven \(A\) labels; all other common labels \(H\) except \(f,g\) wait all of \(A\cup B\). There is no extra condition on \(e\). The independently checked conclusion is \(u+6v<4\), where \(u\) still counts only leading \(A\) in the auxiliary uniform \(S\)-words. This excludes the strict-counterexample inequalities from the unchanged [original \(F,G,H'\) law](https://hexagonmath.org/pdf/2612.02085v1#page=17).

Let \(k\) be the number of the three omitted labels actually **after** \(g\). The class \(k=0\) is exactly the refinement in which the three omitted \(A\)'s precede \(g\), and has the strict §9.6 bound. It is nonempty since \(g\) cannot precede any \(A\) label. When \(k>0\), all \(H\) are after \(g\). Freeze the true order of the left arm before \(g\) and the entire suffix after \(g\); the prefix is a true uniform shuffle of the \(7-k\) early \(A\) labels and \(e\) if present, with \(B\) and \(f\) if present. Any true \(e<g\) simply forces \(e\) to be present. This keeps the actual left prerequisites and all late constraints. The four group scores for \(k=1\) are bounded by the signed §9.7 table. For the other two values, the conditional upper bounds on \(u+6v\) are
\[
\begin{array}{c|rrrr}
 & (e,f)=(0,0)&(0,1)&(1,0)&(1,1)\\\hline
 k=2&11/3&29/7&103/28&335/84\\
 k=3&56/15&31/7&76/21&231/56
\end{array}
\]
Here a present \(e\) truncates the leading \(A\)-run before it; in the all-left-first shuffle alone at least one unit is lost from the leading left-arm length. When \(f\) is present the leading \(B\)-run counts only the first two right-arm points. All entries are thus ordinary true shuffle means, with the stated truncation bound when necessary.

**Disjoint local recipients.** A possibly bad source group has \(f\prec g\). Keep its actual left-arm word and suffix without \(f\), and put \(f\) in a selected true gap after \(g\) in that suffix. The new prefix is the full shuffle of the same left arm with the two \(B\)'s. This makes an entire bona fide \(f\)-late group, not a selection of its favorable words. The first \(H\) cannot come until all \(k\) late \(A\)'s have appeared. Hence \(f\) can occupy the gap immediately after \(g\) or immediately after any of those \(k\) \(A\)'s, before any \(H\). These \(k+1\) gaps are distinct; they satisfy all \(f\)-prerequisites because both \(B\)'s precede \(g\), and neither \(g,e\) nor an \(A\)-label is a true successor of \(f\). If there is no \(H\), there is no additional right cutoff. Each recipient identifies its source group by erasing \(f\) from the suffix and restoring the early right arm \(B+f\); distinct actual suffixes or left words cannot use the same receiver. In particular this never identifies different actual \(e\)-positions. The \(k=0\) class is untouched.

- If \(e\) is late and \(k=2\), the early-\(f\) group of size \(56\) has excess \(8\) above four times its count. Each of the three \(f\)-late groups has size \(21\) and credit \(21(4-11/3)=7\).
- If \(e\) is late and \(k=3\), the early-\(f\) group of size \(35\) has excess \(15\). Each of the four \(f\)-late groups has size \(15\) and credit \(15(4-56/15)=4\). The fourth actual gap matters: together the credits are \(16>15\).
- If \(e\) is early and \(k=3\), the early-\(f\) group of size \(56\) has excess at most \(56(231/56-4)=7\). Just the \(f\)-late group immediately after \(g\), of size \(21\), supplies credit at least \(21(4-76/21)=8\). This family is disjoint from the preceding ones by the actual \(e\prec g\) flag; it includes any type whose early score already happens to be nonpositive.

All other \(k>0\) groups have their own nonnegative credit. Summing these disjoint packets and the strict nonempty \(k=0\) class proves the claimed bound without transferring any \(k=0\) reserve or equating projected probabilities.

**Physical check and sharp method boundary.** Complete masks in raw labels are \((0,0,1,1,7,7,23,87,247,503,1015,11,2059,127,6159,6399,24575)\), with \(B=\{12,13\}\), \(e=14,f=15,g=16,H=\{17\}\). The omitted labels are \(9,10,11\), and all H assumptions hold. The first seven rank sums \((391386,694004,946248,1269009,1615866,2128854,2163082)\) strictly increase and are below the later minimum \(2181868\); maximum incomparable degree is nine. In \(21385\) genuine \(S\)-words there are \(700\) words with \(k=3,e\) late, \(f\) early, and \(392\) with \(k=3,e,f\) both early. The true original completion counts are \((\sum F,\sum G,\sum H')=(304232,101017,108106)\). For example the actual tail \(9,10,11,e,17\) after \(g\), with \(A\)-prefix word \(5,6,7,8\), gives exactly one late-\(e\) bad group and all four disjoint post-\(g\) \(f\)-gaps. This is a physical calibration, not a strict-imbalance example. For comparison, at \(k=4,e\) late the same packet arithmetic would have early-\(f\) excess \(19\) on \(20\) words, whereas each late-\(f\) receiver has conditional score \(u+6v=4\) and no credit at all. That is only a boundary of this payment, not a physical counterexample or a claim about four omissions.


### 9.10. Current common mechanism: cut at the first fully (or nearly fully) waiting point

**Independently checked.** This replaces the omission-by-omission proof *for the following geometry*; §§9.6–9.9 remain as historical proofs and calibrations, not inputs to this bound. Keep \(A\) of size seven, the two-point chain \(B\), and \(X=A\cup\{e\}\), pointwise incomparable with \(B\). In the auxiliary poset \(S\), \(e\) has only \(A\)-predecessors. The label \(f\) waits the two \(B\) points and no \(X\), and \(f\parallel g\); \(g\) waits both \(B\)'s and is the sole other potentially partial point at the cutoff. For a tier \(k\in\{0,1,2\}\), require each remaining common point in \(H\) to wait \(B,f\) and at least \(7-k\) actual \(A\) labels, and require \(g\) to wait at least \(k+1\) actual \(X\) labels. The omitted \(A\) sets of distinct \(H\) points may differ. In the saturated D9 setting, \(H\) follows \(f\) automatically: \(f\) spends its incomparable budget on the eight \(X\) labels and \(g\), and any \(H<f\) would imply that \(f\) waits a true \(A\)-point. No other restrictions on the \(e,g\) relations of \(H\) are needed.

Then the original leading \(A\)- and \(B\)-run expectations in uniform \(S\) satisfy
\[
 \boxed{u+\frac{24}{5}v<\frac{18}{5}.}
\]
The original comparison consequences [§5.3, from the unchanged \(F,G,H'\)](https://hexagonmath.org/pdf/2612.02085v1#page=17) require \(u>2+3l,\ 3v>1+4l\) in a strict counterexample and hence contradict this. No fixed comparison outside that argument is asserted. The \(k=0\) tier imposes no limit on the number of original \(A\)'s missed by \(g\); the zero-support case for \(g\) is the independent delimiter case of §9.5.

**The true cut.** Cut each \(S\)-word just before its first \(H\)-label, or at the end when \(H=\varnothing\). Freeze the *whole actual suffix* and the actual order of the left labels occurring before the cut; their set is determined by the suffix. The prefix contains \(B,f\) and at least \(7-k\) genuine \(A\)'s when \(H\ne\varnothing\), and may also contain \(e\). Thus the left word is made of actual \(A\) labels and possibly \(e\), with length \(n\in\{5,6,7,8\}\) and \(n\ge7-k\). There is no left-arm comparison with \(B,f\). In this geometry \(g\) cannot precede any left-arm point: an \(A\)-successor of \(g\) would be common, and \(g<e\) would force \(B<e\). Nor can a point of \(H\) precede \(g\), because it follows \(f\). If \(g\) is early, all its true \(X\)-predecessors are in the left word, so its last required left index \(d\) is at least \(k+1\). Thus when \(e<g\) and \(e\) is late this early carrier is empty. Genuine prerequisites of late \(A\) and \(e\), and the true late order of \(e,g,H\), are not erased or weakened. End-cut carriers have \(n=8\) and both \(f,g\) early, and use exactly the same formula.

If \(i\) left points precede the second \(B\), there are \(i+1\) true positions of the first \(B\). Their mean leading left run is \(i/2\); the mean leading \(B\)-run is \(2\) for \(i=0\), and \(1/(i+1)\) otherwise. The actual \(A\)-run is bounded above by the left run; late \(A\)'s cannot affect this initial run because \(B\) is already before the cut. The prefix completion weight for each of those \(i+1\) choices is
\[
 W(i)=
 \begin{cases}
 n+1-i,&g\text{ late},\\
 (n+2-i)(n+1-\max(i,d)),&g\text{ early}.
 \end{cases}
\]
Indeed only \(f\) needs inserting when \(g\) is late. When \(g\) is early, its legal slots form a subinterval of the slots for \(f\), and their common slots have two true orders. This is why the score combines both \(f,g\) orders, rather than trying to pay each order separately.

**A finite-length analytic sign.** Set \(N=\sum_i(i+1)W(i),\ U_2=\sum_i i(i+1)W(i),\ V=W(0)+\sum_i W(i)\), so the signed count initially using the whole left run is
\[
 Q=36N-5U_2-48V=\sum_i c_i W(i),\qquad
 c_0=-60,\quad c_i=-5i^2+31i-12\quad(i>0).
\]
For paired insertion, \(Q(d+1)-Q(d)=-\sum_{i\le d}(n+2-i)c_i\). The latter partial sum starts negative, increases through the positive range \(1\le i\le5\), and if it decreases afterwards it is still positive at \(i=n-1\). Thus the sign changes of the first differences allow no interior minimum. With \(d_{\min}=\max(1,8-n)\), the only arithmetic needed is
\[
\begin{array}{c|r|r|r|r|r}
 n&d_{\min}&Q\text{ (f only)}&Q(d_{\min})&Q(n)&\sum_{i\le n-1}(n+2-i)c_i\\\hline
5&3&20&102&90&54\\
6&2&84&190&148&160\\
7&1&108&84&132&212\\
8&1&48&240&-12&156
\end{array}
\]
These are the displayed finite sums, not a table of exterior supports. At \(n=8\), \(e\) occurs in the left word. In paired insertion there are exactly two words with all eight left labels before both \(B\)'s: take \(i=8\), put the first \(B\) after the last left label, and use the two same-hole \(f,g\) orders. Each loses at least one unit when changing the left run to the actual \(A\)-run, so the true scaled score gains at least \(20\). The last row is therefore positive as well. Averaging each genuinely positive carrier with its actual cardinality proves the assertion.

**Physical check and remaining limits.** The complete raw masks \((0,0,1,1,7,7,23,87,247,503,1015,11,2059,255,6159,6271,32767)\) give \(A=5,\ldots,11,\ B=\{12,13\}, e=14,f=15,g=16,H=\{17\}\). The model is D9, and the strictly increasing original rank sums on the first seven labels are \((306352,543128,741720,994508,1265544,1680668,1693732)\), below the next smallest \(1701784\). The point \(g\) waits just 5,6,7 on \(A\). There are 240 genuine \(S\)-words with all four omitted \(A\)'s late after \(g\) and \(f\prec g\prec e\). The actual \((N,\sum U,\sum V)=(16720,28756,6032)\) give the original completion counts \((238124,78916,84976)\). This calibrates genuine four-omission geometry, not strict imbalance. At \(n=6,d=1\) the uncorrected paired score is \(-192\), and at \(n=4\) the \(f\)-only score is \(-50\); these are boundaries of the paper score, not claims of physically failed balance. No \(H\) with fewer than five true \(A\)-predecessors, or below-tier \(g\) support, is covered by the stated tiers. No original catalog grade changes.


### 9.11. Four original \(A\)'s at the cut: one true \(H\), and a two-letter delay

**Independently checked extension of §9.10.** Keep its saturation geometry and use a singleton \(H=\{h\}\). Require \(h\) to wait both \(B\)'s, \(f\), and at least four genuine original \(A\) labels. Require \(g\) to wait at least four genuine \(X=A\cup\{e\}\) labels. No new \(e\)-comparison is assumed, and \(g\) may be early or late relative to \(h\). Then \(u+(24/5)v<18/5\) still holds in uniform \(S\), for the original leading \(A\)-run \(u\). The [original completion law](https://hexagonmath.org/pdf/2612.02085v1#page=17) and the use of its strict inequalities are unchanged.

Use the actual first-\(h\) cut of §9.10. For \(n\ge5\) its score \(Q\) is positive (if \(g\) is early its true \(d\) is at least four). For \(n=4\) the left word consists of the four required \(A\)'s, so \(e\) is late. If \(g\) is early, the required index is \(d=4\), with \(Q=2\). The only negative carrier is therefore \(n=4\) with \(g,e\) late. Its \(35\) prefixes have \((N,\sum U,\sum V)=(35,35,20)\) and \(Q=-50\). There is **no** claim that this carrier is nonnegative by itself.

**Move the cut by two true left labels.** Starting with a negative carrier, keep its actual left word and suffix. In that suffix slide \(h\) to immediately after the second remaining \(X\)-label, preserving the order of all other labels. The crossed labels are just those two \(X\)'s and possibly \(g\). Each crossed \(X\) is genuinely incomparable with \(h\): a private \(A\) cannot follow a common point in the true order, \(e\) has no \(h\)-predecessor, and their observed late positions rule out the reverse comparabilities. For a crossed \(g\), \(h<g\) would imply \(f<g\), while \(g<h\) is ruled out by its observed late position. Consequently this is a true extension move, into a nonempty \(n=6\) carrier. We count the entire receiver carrier and do not require pointwise-positive words in it.

- If \(g\) is **not crossed**, the receiver is \(f\)-only, adding score \(84\). It can have at most one source carrier: peel the final two \(X\)'s \(a,b\) from the new left word and place them immediately after \(h\), keeping the rest of the suffix fixed.
- If \(g\) **is crossed**, the receiver is paired with \(d\in\{4,5,6\}\), of score at least \(148\). There are at most two possible source carriers. Peel the same final two \(X\)'s; the original order immediately after \(h\) must have been \(g,a,b\) or \(a,g,b\), since \(g\) was crossed before completion of the second \(X\) step. The remaining suffix is fixed in either case. Candidates that fail any original true constraint simply have no source mass.

Hence debts are at most \(50\) and \(100\), respectively, against the indicated positive receiver groups. This is a bound on the number of whole source carriers, not a claim that their words or comparisons can be selected freely. The two receiver types are disjoint, their \(n=6\) groups are untouched by other charges, and every other carrier has positive signed score. This proves the strict bound with the genuine carrier cardinalities.

**Physical conditional failure and its paired rescue.** Use the complete raw masks
\[
 (0,0,1,1,7,7,23,119,87,503,1015,11,2059,1023,6159,15359,22783).
\]
Here \(B=\{12,13\}, e=14,f=15,g=16,h=17\). The label \(h\) waits exactly \(5,6,7,8\) on \(A\), plus \(B,f\); \(g\) waits \(5,\ldots,10\) on \(A\), plus \(e,B\), and really misses 11. All incomparable degrees are at most nine. The strictly increasing rank sums of the first seven labels are \((251250,444180,606501,830793,1043295,1319784,1401948)\), below the next smallest \(1414767\). With left word \((5,6,7,8)\) and actual suffix \((17,9,10,14,16,11)\), the negative carrier has \(Q=-50\). Delaying 17 past 9,10 yields the exact left word \((5,6,7,8,9,10)\) and suffix \((17,14,16,11)\), a positive \(Q=84\) carrier; delaying only past 9 would give merely \(Q=20\). Independent full counts give \(13461\) auxiliary \(S\)-words, \(\sum U=24297,\sum V=4863\), and original \((\sum F,\sum G,\sum H')=(195168,64680,68433)\). Thus the physical negative group is a boundary of the old single-cut sign, not a full-poset failure. Multiple \(H\)'s and cuts with \(n\le3\) are not covered by this delay.


### 9.12. Three \(A\)'s at the cut: one true \(H\), and a four-letter delay

**Independently checked.** In the single-\(H\) geometry of §9.11, assume \(h\) waits at least three true \(A\)'s in addition to \(B,f\), and that \(g\) truly waits at least five \(X\)'s. Then \(u+(24/5)v<18/5\), with \(u,v\) still the original leading \(A,B\) means under the auxiliary uniform \(S\)-law. The original \(F,G,H'\) use is unchanged.

At the true \(h\)-cut a prefix of left length \(n=3\) or \(4\) cannot contain \(g\). The \(n=4\) class thus has whole-left score \(-50\) and is paid by the \(n=6\) receiver groups of §9.11; truncation by \(e\), if present, only improves that source score. Every \(n\ge5\) class has positive signed score by §9.10, with \(d\ge5\) whenever \(g\) is early. The remaining \(n=3\) source is \(f\)-only and contains three actual \(A\)'s, not \(e\). Its \(20\) true shuffles have \((N,\sum U,\sum V)=(20,15,14)\), so \(Q=-102\).

Slide the single \(h\) past the **fourth** actual late \(X\), preserving the order of all other labels. As in §9.11 every crossed \(X\), and \(g\) if crossed, is genuinely incomparable with \(h\). There are five late \(X\)'s available and no other \(H\) to change which \(h\) is being cut. This gives a true \(n=7\) carrier, disjoint from every \(n=6\) receiver charged by an \(n=4\) source.

- If \(g\) stays late, the \(n=7\) \(f\)-only group has score at least \(108\). Its source carrier is unique if it exists: peel the last four \(X\)'s of the new left word and put them directly after \(h\), preserving their order and the rest of the actual suffix.
- If \(g\) crosses the cut, then in the old suffix it had to follow at least the second moved \(X\): its prefix before \(h\) had only three \(X\)'s and \(g\) truly requires at least five. It must precede the fourth moved \(X\) to cross. Thus the receiver has \(d=5\) or \(6\) (not \(7\)), giving paired scores \(574,344\), respectively. Peeling the same four \(X\)'s recovers at most two candidate sources, by placing \(g\) after the second or third of them. Their total genuine debt is at most \(204\), so the full receiver pays without selecting individual words.

Both types have a strict surplus. The genuine inverse multiplicities, rather than conditional selection of a different comparison, justify the aggregate sign. This does not handle multiple \(H\)'s or \(n=2\).

**Physical calibration.** The complete raw masks \((0,0,1,1,7,7,23,119,87,503,1015,11,2059,1023,6159,16383,22655)\) give \(B=\{12,13\}, e=14,f=15,g=16,h=17\), and \(h\) waits exactly \(5,6,7\) on \(A\). Here \(g\) waits all \(X\) but not \(f\), so the calibration exercises the late-\(g\) type only. D9 holds, with original first seven rank sums \((179128,316792,433478,590952,746588,944874,1004070)\) strictly increasing below the later minimum \(1006115\). The true left word \((5,6,7)\) and suffix \((17,8,9,10,11,14,16)\) give the negative carrier \(Q=-102\); moving 17 past 8–11 gives the positive \(Q=108\) carrier. Full original completion counts are \((139156,46008,49232)\), not a strict-counterexample model.


### 9.13. Current one-\(H\) mechanism: sum all cuts in one complete true \(X\)-order

**Independently checked.** Keep the saturated single-\(H\) geometry of §§9.11–9.12. The two-point chain \(B\) is incomparable with \(X=A\cup\{e\}\), of size eight. The point \(f\) waits both \(B\)'s and no \(X\); \(f\parallel g\); \(g\) waits \(B\). The sole other common point \(H\) waits \(B,f\). Assume that both \(H\) and \(g\) have at least **two genuine strict \(X\)-predecessors**. For \(H\), two \(A\)'s suffice but are not necessary: one \(A\) and \(e\) also work. In the D9 saturation geometry, \(f<H\) follows from the full incomparable budget of \(f\) and the nonempty true \(X\)-support of \(H\). Then, for the original \(A,B\) runs under uniform \(S\),
\[
 \boxed{u+\frac{14}{3}v\le\frac{32}{9}.}
\]
This is enough to contradict the strict \(u>2,\ v>1/3\) from the unchanged [original \(F,G,H'\) completion argument](https://hexagonmath.org/pdf/2612.02085v1#page=17). It is one proof for this single-\(H\) domain, not a further cutoff-by-cutoff repair. The earlier narrower proofs are retained as distinct historical mechanisms and calibrations.

**Freeze the complete left word.** Fix one genuine full \(X\)-word of length eight. Let \(r,d\) be the last strict \(X\)-predecessor indices of \(H,g\), respectively, so \(r,d\ge2\). A common label cannot precede a private \(A\), \(e\) has no predecessor outside \(A\) in \(S\), and \(H<g\) is impossible since \(f<H\) and \(f\parallel g\). These exclusions are why the suffix can now be described exactly using the fixed left word. If \(n\) left labels precede \(H\), the allowed \(n\) range from \(r\) to eight; \(B,f\) are already out. There is one paired-insertion carrier for \(g\) early if \(n\ge d\), with the remaining left suffix uniquely fixed. If \(g<H\) in the true poset these are the only carriers. If \(g\parallel H\), there are also \(9-\max(n,d)\) different actual late \(g\)-placements into the fixed remaining left word, giving that many \(f\)-only carriers. This is a count of real suffixes, not an assumption of equal \(g\)-placement regardless of predecessors.

Use the same internal slots and \(N,U_2,V\) as in §9.10. In particular \(U_2/(2N)\) is the mean of the leading **left** run, bounding the leading \(A\)-run from above. Here the scaled score is
\[
 Q'=64N-9U_2-84V=\sum_i c_i W(i),\qquad
 c_0=-104,\qquad c_i=-9i^2+55i-20 \quad(i>0).
\]
In an \(n=8\) carrier restore the guaranteed genuine \(A\)-run loss from the all-left-first words: \(+18\) for its unique \(f\)-only word or \(+36\) for the two paired words. Write \(Q_f(n),Q_p(n,d)\) for the resulting score lower bounds, including these corrections. For the fixed complete \(X\)-word the true score is bounded below by \(P_r(d)\) if \(g<H\) and by \(P_r(d)+J_r(d)\) if \(g\parallel H\), where
\[
 P_r(d)=\sum_{n=\max(r,d)}^8 Q_p(n,d),\qquad
 J_r(d)=\sum_{n=r}^8 \bigl(9-\max(n,d)\bigr) Q_f(n).
\]

**Endpoint proof of the summed signs.** In increasing \(n=2,\ldots,8\), the \(f\)-only scores are \((-206,-166,-70,56,168,204,102)\). For \(d=2\) the paired sequence is \((-230,-380,-338,-44,474,1064,1450)\). For \(d\ge3\), the only negative feasible paired entries with \(n\le4\) are \(Q_p(3,3)=-126\) and \(Q_p(4,3)=-60\); \(Q_p(4,4)=26\). The paired entries with \(n\ge5,\ d\ge3\) are nonnegative by the same endpoint argument in \(d\) as §9.10: for fixed \(n\), \(\sum_{i\le d}(n+2-i)c_i\) increases through its positive terms \(i=1,\ldots,5\) and then decreases while still positive at \(i=n-1\). Evaluation at \(d=3,n\) gives minima \(182,280,240,0\) for \(n=5,\ldots,8\). Thus \(P_r(d)\) has its minimum over \(r\) at \(2\) or \(8\). For the combined sum, the removed terms are negative through \(n=4\) (the paired \(26\) is dominated by the \(f\)-only contribution there), and positive for \(n\ge5\) (the paired \(-44\) at \(n=5,d=2\) is offset by \(4\cdot56\)). This also puts its minimum at \(r=2\) or \(8\).

At \(r=8\) the corrected endpoint score \(P_8(d)\) is nonnegative, with equality allowed at \(d=8\); \(J_8(d)=102\). At \(r=2\), put \(S_d=\sum_{i=0}^d c_i,\ T_d=\sum_{i=0}^d i c_i\). Then for \(2\le d<8\)
\[
 \begin{aligned}
 P_2(d+1)-P_2(d)&=-(9-d)\bigl((d+12)S_d/2-T_d\bigr),\\
 J_2(d+1)-J_2(d)&=-\sum_{n=2}^d Q_f(n).
 \end{aligned}
\]
The first identity is the nested partial sum from the lost \(g\)-slot per \(i\le d\), including the vanishing boundary carrier \(n=d\). These differences for \(P_2\) are \(2114,156,-1090,-1484,-1176,-516\); for the combined sum they are \(2320,528,-648,-1098,-958,-502\). Hence a minimum occurs at \(d=2\) or \(8\). The two endpoint values are \(1996,0\) for \(P_2\), and \(446,88\) for the combined sum. This uses only polynomial moment sums and the endpoint signs; no exterior shape or extension-word table is used. Recombine the complete \(X\)-words with their actual total extension counts.

**Physical calibration.** Complete one-based raw masks \((0,0,1,1,7,7,23,119,87,503,1015,11,2059,2047,6159,16383,22623)\) give \(B=\{12,13\},e=14,f=15,g=16,H=17\). Here \(H\) waits exactly the two \(A\)'s 5,7 (and \(B,f\)), while \(g\) waits every \(X\) and is incomparable with \(H,f\). D9 holds; the first seven actual rank sums \((90516,160074,219219,298917,377394,480215,507483)\) strictly increase and lie below the later minimum \(507927\). The true complete left word \((5,7,6,8,9,10,11,14)\) has \(r=2,d=8\), with \((N,\sum U,\sum V)=(700,1238,267)\) and \(Q'=88\). Full original completion counts \((70317,23226,24939)\) were also checked by ideal recurrence. This illustrates the endpoint of the genuine combined cutoff family, not a strict counterexample. Neither several \(H\)'s nor \(r=1\) or \(d=1\) are covered, and no catalog grade changes.


### 9.14. Two \(H\) labels with the same true \(X\)-support

**Independently checked extension of the complete-\(X\) mechanism.** Keep the geometry of §9.13 but take two common labels \(h_1,h_2\), each waiting \(B,f\) and having the same complete \(X\)-predecessor set. Both that set and \(D(g)\cap X\) have size at least three. The \(H\)-labels can be genuinely ordered or incomparable. Fix their actual order in the word, writing \(h_1\) for the earlier label; any relation to \(g\) is read in the true poset, not from this fixed order. Then under uniform \(S\) the original \(A,B\) run means satisfy \(u+(14/3)v\le32/9\), enough to exclude the strict imbalance inequalities from [the original \(F,G,H'\) law](https://hexagonmath.org/pdf/2612.02085v1#page=17). This is a two-label result with equal \(X\)-support, not an arbitrary multi-\(H\) transfer.

**True suffix multiplicities.** Fix the complete \(X\)-word. Let \(r\) be the common last required \(X\) index for \(h_1,h_2\), and \(d\) that for \(g\). Cut just before \(h_1\), with \(n\ge r\) left labels already present. Put \(m=9-n\), and \(\ell=9-\max(n,d)\). If \(g\) is early, it must have \(n\ge d\); the paired insertion prefix is exactly as in §9.13. All requirements of \(h_2\) in \(X\) are already met, so there are \(m\) true gaps for it in the fixed remaining left word. Denote the corrected §9.13 scores by \(Q_p(n,d)\) (zero when \(n<d\)) and \(Q_f(n)\). The early score is at least \(mQ_p(n,d)\).

If \(g\) is late, the prefix has score at least \(Q_f(n)\) and its exact multiplier is
\[
 T(n,d)=
 \begin{cases}
 0,& g<h_1,\\
 \ell(\ell+1)/2,& g\parallel h_1,\ g<h_2,\\
 (m+1)\ell,& g\parallel h_1,\ g\parallel h_2 .
 \end{cases}
\]
No \(h_j<g\) is possible because \(f<h_j\) and \(f\parallel g\). In the middle case the \(\ell\) allowed \(g\) holes are a terminal subinterval of the \(m\) holes for \(h_2\); they allow successively \(\ell,\ell-1,\ldots,1\) placements of \(h_2\), with only \(g\) first allowed in a common hole. In the last case both orders in a common hole are counted. These formulas preserve all actual edges, whether the fixed \(H\)-order was forced or one of two legal choices. No multiplication of independent after-cut probabilities is involved.

**Signed mixture.** Let \(P_r=\sum_{n=r}^8 mQ_p(n,d)\), and \(J_r\) be the appropriate late contribution \(\sum_{n=r}^8 T(n,d)Q_f(n)\). For each fixed \(d\ge3\), the relevant sums \(P_r+J_r\) have a minimum at \(r=3\) or \(8\): for the first case the paired terms have the same sign pattern as in §9.13; in the latter two cases the terms through \(n=4\) are nonpositive and those from \(n=5\) onward are nonnegative. For the only early small positive paired entry, \(n=d=4\), the contribution \(5\cdot26\) is smaller than the negative \(f\)-only contribution even with the smaller late multiplier \(\ell(\ell+1)/2\). At \(r=8\) every sum is nonnegative.

At \(r=3\), first check the no-late case and the last, fully incomparable case. With \(C_n(d)=\sum_{i\le d}(n+2-i)c_i\) and \(c_i\) as in §9.13, their differences in \(d\) are respectively
\[
 \Delta P_3=-\sum_{n=d}^8(9-n)C_n(d),\qquad
 \Delta(P_3+J_3)=\Delta P_3-\sum_{n=3}^d(10-n)Q_f(n).
\]
The five differences for \(d=3,\dots,7\) are \((1246,-2310,-3080,-2128,-756)\) and \((2408,-728,-1778,-1498,-738)\). Thus both minima are at a \(d\)-endpoint. The respective values at \(d=3,8\) are \((7028,0)\) and \((2520,186)\). These are moment differences of the exact shuffle weights, not counts of posets or an assumption of equally weighted carriers.

For the middle true-edge pattern at \(r=3\), write \(J_3^{\rm middle},J_3^{\rm free}\) for its late score and that of the last case. Direct subtraction gives
\[
 J_3^{\rm middle}-\tfrac12J_3^{\rm free}
 =-\frac{9-d}{2}\sum_{n=3}^{d-1}(d-n)Q_f(n)\ge0.
\]
The inner sum starts at zero at \(d=3\), has increments \((-166,-236,-180,-12,192)\), and ends at \(-402\) at \(d=8\); hence it is nonpositive throughout. Therefore the middle total is at least the average of the already nonnegative first and last totals. Recombining all fixed \(X\)-words and actual \(H\)-orders by their true extension cardinalities proves the claim.

**Physical calibration.** Complete raw masks \((0,0,1,1,7,7,23,87,247,503,1015,11,2059,255,6159,6271,24575,90111)\) give \(B=\{12,13\},e=14,f=15,g=16\), and \(17<18\) the two \(H\)'s. Both wait precisely \(A\) on \(X\), and \(g\) is incomparable with both. This is D9, with first-seven original rank sums \((489688,868232,1186580,1589496,2025106,2692050,2710854)\) below the next smallest \(2713240\). Fixing the actual \(X\)-word \((5,6,7,8,9,10,11,14)\) gives \(r=7,d=3\): the exact \((N,\sum U,\sum V,Q')=(3110,5232,1176,6080)\) includes genuine words with \(g\) before, between, and after the two \(H\)'s. Full original completion counts \((380636,126038,136222)\) agree with ideal recurrence. This calibration is not strict imbalance. The present bound does not cover \(r=2\), \(d=2\), unequal supports, or more than two \(H\)'s; no catalog grade changes.
