# Native #1092/#1099: the Lambda successor diagram and the exact four-exterior theorem

The true marked lower ideal has masks \((0,0,1,1,7,7,23,39,87,\omega,343)\), where \(\omega=183,247\). Its actual roof is the union of chains \((r,6,8,10)\) and \((s,7,9)\), with the cross relation \(r<9\) in #1092 and \(6<9\) in #1099. The retained \(P\) genuinely has width four and maximum incomparability degree at most nine. As in the companion proofs, the actual roof-free exterior is the chain \(K_1<K_2\), both incomparable to \(u\), and the four nonK names are \(W,D,F,G\). Assume \(W\parallel K_2,D,F,G\), and \(D,F,G>K_2\) in the actual poset. The new diagram is \(D<F,G\), \(F\parallel G\), with **both arrows actual**. The inverse comparisons throughout are the original fixed \(q=[u\prec b]\), \(v_0=[v\prec u]\), and their raw excesses are \(Q=3N_q-Z,V=3N_{v_0}-Z\). Either we exhibit a fixed balanced pair directly or prove \(15Q+2V\ge0\). No rate or whole-key credit follows without a separate exact source entrance audit.

## 1. Reduce by actual roof predecessor ideals, never by a sampled first roof point

Let \(I_F,I_G\) be the genuine roof predecessor ideals of F,G. Their nonroof predecessor sets coincide (the four roots, both K, D); both are maximal in the retained poset. If \(|I_F\setminus I_G|,|I_G\setminus I_F|\le1\), then F,G are a fixed balanced pair. To count the direction F before G, if the only possible additional predecessor \(e\) of G is absent or is before F, exchange F and G. If the genuine subword is \(F,e,G\), rotate these names in their actual three positions to \(e,G,F\). Every predecessor of \(e\) belongs to the common predecessor set of F and G (the only difference on the G side is \(e\) itself), so moving \(e\) earlier is legal. This moves G only as far back as its last possible missing predecessor and sends maximal F later. Both maps are injective within their domains, yielding the factor two bound; reverse the roles for the other factor. Equal ideals give actual twins and exact half.

In the remaining case, some directional ideal difference has size at least two. For a roof word, let \(h\) be the true first legal roof gap of D, and \(b\le c\) the sorted true first legal roof gaps of F,G; this sorting changes no fixed comparison. Thus the actual two successor order states have effective triples \((h,b,c),(h,c,c)\). Both obey \(h\le b\), and \(c\ge|I_F\cup I_G|\). If \(h\ge2\) the previously proved one-state scalar guard applies to each. If \(h=1,b\ge3\) likewise. We first cover all \(c\ge4\) without further hypotheses, using a shared carrier.

## 2. Fixed W-gap consolidation for c at least four

Use the same exact K and b-zero root reinstatement as the single-G companion. For reference, per retained word after both sets of roots are separated the b-zero signed score is \(23-6t-33U\), where t is actual initial roof length and U counts actual positive u slots. True positive b slots add nonnegative values to both Q and V. Put \(\epsilon=[W\parallel K_1]\) and write \(w\) for W's true first roof gap. D9 gives \(w\ge2+\epsilon\) since W already has 4+\(\epsilon\) actual incomparable exterior points. The actual K insertion sums are
\[
\begin{split}
S(n)&=(23-2n)(n+1)(n+2)/2-33(n+2),\quad
L(n)=(23-3n)(n+1)-33,\quad J(n)=23-6n,\\
H(j,d)&=S(j)+(d-j+1)L(j)+\epsilon\binom{d-j+2}{2}J(j),\\
B(k)&=\sum_{n=1}^k S(n),\quad M(k)=\sum_{n=1}^k B(n),\qquad M(0)=0.
\end{split}
\]
In particular \(B=(-36,-54,-49,-22,20,64,91)\) and \(M=(-36,-90,-139,-161,-141,-77,14)\). When W is first at actual gap \(j\) and D occurs at actual gap \(d\), H is the sum over all real K insertions. When D precedes W, the corresponding first gap contribution is S(d) instead.

In the only remaining c≥4 case \(h=1,\ b=1,2\), replacing \(b=2\) by 1 gives a *lower bound* for the signed score, not a claim about its mass: the additional words in the first order state have D and its second successor both at gap 1, hence W is later and their K contribution is \(S(1)=-36\). It is enough to bound the joint sum over triples \((1,1,c),(1,c,c)\).

Fix the same actual W gap \(j\ge w\) in both state classes, and denote the sum by \(E_c(j)\). Set \(N=8-c\), and put
\[
T_c(d)=
\begin{cases}
(9-d)(8-c),&d<c,\\
(9-d)(8-d),&d\ge c.
\end{cases}
\]
For W first at j and D at d, the two actual F/G states have respectively \(\sum_{a=d}^7(8-\max(c,a))\) and \(\binom{9-\max(c,d)}2\) completions. Their sum is \(T_c(d)\), even when d equals c. W second after D at j uses \(T_c(j)B(j)\); gap ties preserve the specified order. W third and W last respectively use
\[
E_c(j)=\sum_{d=j}^{7}T_c(d)H(j,d)+T_c(j)B(j)
 +(8-\max(c,j))\bigl(M(j)+[j\ge c](M(j)-M(c-1))\bigr)
 +\sum_{z=c}^{j}(2M(z)-M(c-1)).
\tag{1}
\]
The final sum is empty if \(j<c\). These are all four W positions exactly once. Nothing is normalized by the mass of an order state.

If \(j<c\), divide (1) by the positive \(N\). Its non-H terms are \((9-j)B(j)+M(j)\), independent of c, and \(T_c(d)/N\) is nondecreasing in c for each d: it is \((9-d)(8-d)/(8-c)\) until \(c=d\) and then is \(9-d\). Here \(j\le6\) and the scalar \(H(j,d)\) is nonnegative for every actual allowed \(j,d,\epsilon\); this follows directly from the displayed formula (quadratic concave when \(J(j)<0\), hence check endpoints, and otherwise increasing for these \(L(j)\)). It suffices to substitute the single boundary \(c_0=\max(4,j+1)\) for each j. For \(j=2,3,4,5,6\) the resulting lower bounds on \(E_c(j)/N\), obtained by using the formula above and taking the smaller allowed \(\epsilon\), are \(135,835/2,485,337,232\). At \(j=2\) only \(\epsilon=0\) is admissible. This is substitution in one scalar formula after the monotone carrier comparison, not a check of configurations.

If \(j\ge c\), the first two terms of (1) do not depend on c. For \(c=5,6\) the two last terms are at least their \(c=4\) values: \(-M(c-1)\) increases relative to \(-M(3)=139\), and the removed z4/z5 contributions for \(c=4\), as relevant, are \(-183,-143\). Hence use \(c=4\). At \(j=4,5,6,7\) its lower bounds over the two \(\epsilon\) are \(1153,481,229,157\) directly in (1). Finally, for \(c=j=7\) direct substitution gives \(E_7(7)\ge374\). Thus the entire generic rank region is positive in the same fixed score. The few values above refer only to common boundary primitives, not separately priced roof words or order states.

## 3. Exceptional three-name predecessor union: actual roof-prefix compensation

If \(c\le3\) can arise here, the true union \(I_F\cup I_G\) has exactly three names, since it contains the nonempty common ideal of D and at least two points of a directional difference. Up to exchanging F,G throughout this fixed description, D,F have the same singleton true ideal \(\{\tau\}\), where \(\tau\in\{r,s\}\), and G has the full three-name ideal. The genuine roof point 7 has exterior incomparability allowance four in both native ideals. The two K already use two; D,F cannot succeed 7. Therefore both \(W,G\) genuinely succeed 7. Since \(s<7\) and a three-element genuine roof ideal containing both 7 and \(\tau\) can only extend \(\{s,7\}\) by r (the alternatives 6 and 9 have additional required roof predecessors), \(I_G=\{r,s,7\}\).

The roof maximum 10 has exterior incomparability allowance five, and is incomparable to both K and to D,F,G, so \(W>10\). In #1092 the same argument at 9 forces \(W>9\). In #1099 the exterior allowance at 9 is six rather than five, and we do not infer \(W>9\); we already know \(W>7,10\), so its real lower gap is 6 or 7 (all roof names except possible 9 are genuine predecessors). In particular, both c and w are unchanged under permutations of the genuine three-name prefix \(\{r,s,7\}\) if that prefix occurs and the suffix roof word is held literally fixed.

The only possible negative words have \(h=1,c=3\). For this one prefix ideal, write the two state sum using the formula in Section 2 with \(B_h(k)=\sum_{n=h}^kS(n)\) and \(M_h(k)=\sum_{d=h}^k B_h(d)\): the W-second factor is \(T_3(j)B_h(j)\), W-third/last read \(M_h\) for second cutoff h and \(M_h-M_h(2)\) for second cutoff 3. W is at \(j\ge6\), so only the \(j\ge c\) formula enters. At \(h=1\) the minima over \(\epsilon\) are \(-480\) for \(w=6\), and \(-276\) for \(w=7\). At the actual donor with \(h=2\) the corresponding minima are \(3408\) and \(1668\) (substitute \(j=6,7\) or \(j=7\), respectively). This uses the same genuine score, never a rescaled roof-conditional fraction.

If \(\tau=r\), the only negative first-three order is \(r,s,7\); charge it to \(s,r,7\) with the same actual suffix. If \(\tau=s\), the two possible negative orders \(s,r,7\) and \(s,7,r\) charge the unique \(r,s,7\) donor with that exact same suffix. All permutations named obey the native cross relation, since both 9 and 6 lie outside the shared prefix and the literal suffix is unchanged. Thus each donor in the same original P receives at most two debts, at worst \(960<1668\), and is not shared across distinct literal suffix words. This is a true cross-roof compensation at one fixed score. It proves the Lambda case.

## 4. Exact-four theorem: all three-successor inducing diagrams

Within the stated marked domain, exact K chain and exact four nonK, independent W and all three other names genuinely above K2, the five possibilities for the true three-name diagram now have paper routes:
1. True chain: existing chain successor theorem, \(8Q+V\ge0\) on retained width four.
2. Two true lower incomparable names with one common true upper name: twins directly, or existing nested/non-nested unequal-ideal companion, \(15Q+2V\ge0\).
3. Single true edge and a genuinely independent third name: single-G companion, fixed pair at equal ideals or fixed \(15Q+2V\ge0\).
4. One true lower name below both incomparable maxima: present proof.
5. Genuine antichain of the three: equal true roof predecessor ideals give actual twins. Otherwise, for each roof word sort the actual first legal gaps \(a\le b\le c\); \(b\ge2\) since nonempty distinct ideals cannot both have actual gap 1. The six genuine orders yield effective triples \((a,b,c),(b,b,c),(a,c,c),(c,c,c),(b,c,c),(c,c,c)\). Pair the first two and next two using the fixed-companion scalar guard for \((1,2,z)+(2,2,z)\), or their individual guard if the first cutoff is at least two or the second at least three. Last two are individually nonnegative. Arbitrary ties are harmless: the six orders are disjoint named states even when their effective cutoffs agree. One holdout roof word may sort these names differently, but no scored pair depends on that sorting.

These are **true induced diagrams decided once in P**, not relative orders in conditioning; the direct exchange branches give a fixed balanced pair in the original \(P\). In a scoring branch, \(8Q+V\ge0\) or \(15Q+2V\ge0\) implies only that the two fixed original directions \(b\prec u\) and \(u\prec v\) cannot both have probability strictly greater than \(2/3\): at least one fixed inverse \(q,v_0\) has probability at least \(1/3\). If the original directions are both assumed to be majorities, their inverses also have probability at most \(1/2\), so the indicated fixed pair is balanced. Without the majority premise, the scoring conclusion by itself is not a claim of a balanced pair. It does not assert one universal coefficient for the chain and non-chain types, nor does it allow switching the score between roof words/fibers of one P. A common true ordinal-sum terminal tail may be restored by its identical extension multiplicity provided the retained premise width four continues to hold. An arbitrary variable suffix, added nonK, more K, \(W\) legally comparable to a marked second-successor name, or an exterior below a roof label is not part of this theorem. In particular, the theorem has not yet proved that all entrances of all four native keys enforce these outer hypotheses.

## Independent review

The exact shared-gap formula including ties, true outside-degree budgets, donor charges, and five-shape exhaustion were independently reproduced. The score result retains its original comparison directions and is not itself an unconditional fixed-pair certificate without the stated majority premise. No whole native key is credited.
