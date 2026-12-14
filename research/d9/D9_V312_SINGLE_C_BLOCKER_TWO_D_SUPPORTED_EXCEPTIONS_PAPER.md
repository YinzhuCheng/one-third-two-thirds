# A single c-side blocker with up to two named-support exceptions

Let \(P\) have maximum incomparability degree at most nine, with the actual seven-point lower ideal \((a,b,u,v,c,r,s)\) of complete strict masks \((0,0,1,1,2,7,15)\). Outside the ideal suppose there are \(x,d\) with complete strict predecessor sets
\[
D(x)=\{a,b,u,c\},\qquad D(d)=\{a,b,u,r\}.
\]
Apart from \(x,d\), every exterior point follows \(s\), except for at most two genuine points, each of which follows \(c,v,d\) but does not follow \(s\). Keep all other actual relations. The points \(x,d\) have no outer predecessors. Write \(\delta(A)=3N(A)-Z\). Then
\[
\delta(v<u)+\delta(b<a)\ \ge\ 24|\mathcal L(E\setminus\{x\})|>0,
\]
where \(E\) is the induced exterior poset. If at most one exceptional point exists, the same proof gives 45 in place of 24. In particular strict b-minority implies \(\delta(v<u)>0\). The comparison \(v<u\) is fixed and reverses the marked reference \(u<v\); the b-minority condition is used only at the last step.

## Exact counts for a true outer order

Fix a literal linear extension of \(E\). Use cutoffs \(j=C_v,\ell=C_s\), the numbers of leading exterior letters before the respective first genuine successor (or the length of the whole word if absent). Thus \(1\le j\le \ell\) in the \(x\)-first or \(d\)-first cases. Write \(k=C_r\) and \(h=C_c\) analogously when needed. Positive slots are numbered from 1. The actual counts for two unrelated marks and a chain \(v<s\) are
\[
D(q,\ell)=q\ell+\min(q,\ell),\qquad
T(j,\ell)=\sum_{i=1}^j(\ell-i+1).
\]
If a further free mark has \(q\) positive slots, the three-label count is
\[
J(q,j,\ell)=\sum_{i=1}^{j}\sum_{t=i}^{\ell}
 \bigl(q+[i\le q]+[t\le q]\bigr).
\]
For given slots of the chain \(v,s\), its internal order is fixed even in a tie; the other mark has one additional insertion position for each chain member already placed in its permitted slots. Thus these counts retain all multiplicities.

For an \(x\)-first word, the four \(a,b,u,c\) are in the initial slot. The positive-slot sets among \(r,v,s\) are precisely empty, \(r\), \(s\), \(r,s\), \(v,s\), \(r,v,s\), when their cutoffs allow. Their initial-slot totals of the fixed readout \(3[v<u]+3[b<a]-2\) are \(24,16,7,14,-6,-3\). For a \(d\)-first word, replace the free \(r\) by the free \(c\); the corresponding totals are \(24,1,7,-1,-6,-3\). For a first exterior above \(s\), only \(c,r\) can use positive slots, with initial totals \(24,1,16,2\). For clarity the initial counts \((Z,N(v<u),N(b<a))\), by the marks removed to the positive slots, are:
\[
\begin{array}{c|rrrrrrrrrr}
\text{removed}&\varnothing&r&s&c&rs&cs&vs&rvs&cvs&cr\\
Z&87&28&40&19&20&11&9&6&3&8\\
N(v<u)&36&14&14&8&10&4&0&0&0&4\\
N(b<a)&30&10&15&5&8&3&4&3&1&2
\end{array}
\]
These fixed initial counts follow by inserting \(b,c\) at their actual positions once the order on the remaining points is chosen; they do not represent a check over variable cutoffs. For example the full core has \(36,36,15\) orders according to \(v<u\), \(u<v<r\), \(u<r<v\), respectively: in either of the first two types the \(r,s\) order has two choices and the four placements of \(b\) leave \(6,5,4,3\) positions for \(c\); the third gives \(6+5+4\). The same insertion, first requiring \(b\) initial, gives \(30\) hits of \(b<a\).

The three true outer score formulas are consequently
\[
\begin{aligned}
H_x&=24+16k+7\ell+14D(k,\ell)-6T(j,\ell)-3J(k,j,\ell),\\
H_d&=24+h+7\ell-D(h,\ell)-6T(j,\ell)-3J(h,j,\ell),\\
H_S&=24+h+16k+2D(h,k).
\end{aligned}
\]

## Pay each actual negative word at most once

If no exceptional point precedes the first \(s\)-successor, \(j=\ell\) and at most \(x,d\) precede that successor. At \(j=\ell=1\) the \(x\)-first score is \(33+27k\ge60\), and the \(d\)-first score is \(18-3h\ge6\); \(h\le4\) because \(c\) already has five incomparable core labels. At \(j=\ell=2\) the two prefixes \(x,d\) and \(d,x\) give \(60\) and \(0\), respectively. A first exterior above \(s\) gives \(H_S\ge24\). All statements include the case of a terminal cutoff.

Now an exceptional point precedes the first \(s\)-successor. It must follow \(d\) in the exterior order.
- An \(x\)-first prefix must begin \(x,d\), followed by an exceptional point. Hence \(j=2,k=1\), and the exact score is \(60\) regardless of \(\ell\).
- If the prefix begins \(d,x\), then \(h=1,j=2\); the score is \(30-15\ell\).
- If it starts with \(d\) and then an exceptional point, \(h=j=1\); the score is \(21-6\ell\).

If \(x\) comes after the first \(s\)-successor, then \(\ell\le3\), so the last score is positive. Otherwise \(\ell\le4\). Every negative word must be \(d\)-first with \(x\) somewhere before the first \(s\)-successor. Move \(x\) to the first position, leaving all other exterior labels in order; this is legal since \(x\) has no exterior predecessor. The target is \(x\)-first with score 60 in the preceding calculation. At most one inverse puts \(x\) second, owing at most 30. At most two other inverses put \(x\) later in that prefix, owing at most 3 each. Thus a target retains at least 24 and is charged only within its own inverse group. With at most one exceptional point, the only negative case is \(d,x,y\) before the first \(s\)-successor, of score \(-15\); its target \(x,d,y\) leaves 45. All the uncharged \(x\)-first words already had score at least 60.

The number of \(x\)-first exterior words is exactly \(|\mathcal L(E\setminus\{x\})|\). Summing the matched groups and the remaining nonnegative words proves the theorem. This covers, for example, a single extra exterior with actual predecessor mask 191 when \(d\) is raw7, but not arbitrary \(s\)-missing points: the true comparisons \(c,v,d<y\) and the upper bound of two such points are proof assumptions. An original source key is not promoted unless all its continuations satisfy a proved branch.


## All d-supported exceptions: a different fixed auxiliary price

In the same actual lower-ideal geometry, drop the assumption of at most two exceptional points. Keep their actual incidence hypothesis: every exterior point other than \(x,d\) either is truly above \(s\), or is truly above all of \(c,v,d\) and misses \(s\). Then D9 alone suffices:
\[
\delta(v<u)+\frac{13}{10}\delta(b<a)\ge
\frac{39}{5}|\mathcal L(E\setminus\{x\})|>0.
\]
This price is fixed, not selected by a word or by the number of exceptions. Since \(s\) already misses the four distinct points \(c,r,x,d\), it allows at most five such exceptional points. The limiting issue in the previous proof was therefore the fixed price, not necessarily the number two.

Use exactly the same slot formulas with a fixed readout \(\delta(v<u)+\lambda\delta(b<a)\), \(\lambda=13/10\). From the displayed initial counts the six coefficients in the \(x\)-first case are
\[
(21+3\lambda,\;14+2\lambda,\;2+5\lambda,\;10+4\lambda,\;-9+3\lambda,\;-6+3\lambda).
\]
In the \(d\)-first case the second, fourth and sixth entries become \(5-4\lambda,\;1-2\lambda,\;-3\), respectively. In the \(s\)-supported-first case the four coefficients are \(21+3\lambda,\;5-4\lambda,\;14+2\lambda,\;4-2\lambda\). The only negative coefficient there is \(-1/5\) on \(h\), with \(h\le4\) as before, so that entire case is strictly positive.

Now fix one actual exterior word after deleting \(x\), allowing all actual ways to restore this same \(x\). If the word starts with an \(s\)-supported label, restoring \(x\) first gives \(j=\ell=1\) and a score at least 69; every other restoration stays \(s\)-supported first and has positive score. Otherwise the reduced word starts with \(d\). Let \(m\) be the number of exceptional letters after \(d\) but before its first \(s\)-supported letter (or before the end). Thus \(0\le m\le5\). If \(m=0\), all \(d\)-first restorations with \(j=\ell=1\) have \(H_d=9+9\lambda+(3-6\lambda)h\ge3/2>0\), and restoring \(x\) second has nonnegative score; the \(x\)-first score is \(762/10\).

Suppose \(m\ge1\) and work in units of ten times the actual score. Inserting \(x\) first forces \(j=2,\ell=m+2,k=1\), giving \(762+72m\). Inserting \(x\) second gives \(36-123m\). For a later position before the first \(s\)-supported letter, the value is \(117-42m\), with at most \(m\) such positions. For a position after the first \(s\)-supported letter the value is \(159-42m\), with at most \(5-m\) such positions: if such an insertion is legal then the real \(x\) already misses \(v,r,s,d\) and the \(m\) preceding exceptions, and every additional exterior letter preceding \(x\) is also incomparable with it by its complete predecessor set. Different late positions require different numbers of these additional letters. All the displayed scores are obtained by substituting into \(D,T,J\) above with \(h=1\) for \(d\)-first cases with \(j=1\) or \(x\) second. They count true ties. Any unavailable position merely removes a possible charge. The always-legal first \(x\) position is used only in its own group, recovered by deleting \(x\).

Thus the scaled complete score in the group is at least
\[
798-51m-m(42m-117)_+-(5-m)(42m-159)_+
 \ \ge\ 798-51m-93m-51(5-m)
 \ =\ 543-93m\ \ge\ 78.
\]
This is one uniform inequality over the real budget \(m\le5\), not sign validation over a table of extensions or profiles. Restoring the original uniform law and using \(39/5=78/10\) gives the stated bound. Strict b-minority again concludes \(\delta(v<u)>0\). Points missing \(s\) that do not follow all of \(c,v,d\), other blocker types, and all-source coverage are outside this lemma.


### Sharp bound and the role of b-minority

For the order of labels \((a,b,u,v,c,r,s,d,x,y_1,\ldots,y_5)\), use complete masks
\[
(0,0,1,1,2,7,15,39,23,191,703,1727,3775,7871).
\]
The five exceptions form a chain above \(c,v,d\) and incomparable to \(x,s\). The degree bound is nine; the three chains starting at \(a,b,v\) can be chosen as \(a,u,r,d,y_1,\ldots,y_5\), \(b,c,x\), and \(v,s\), and \(b,u,v\) are an antichain. A common top antichain of size four or five gives exact width four or five without changing any probability or the stated gate.

Deleting \(x\) leaves one exterior order. This group has \(m=5\), and the first-position, second-position and five later-position restorations give centered score \(-546+426\lambda\) in total. Thus the scaled bound 78 at \(\lambda=13/10\) is attained. In particular \(\delta(v<u)=-546\) before padding, so the strict \(b\)-minority hypothesis cannot simply be dispensed with in the fixed \(v<u\) conclusion. This is not a counterexample to the theorem: its true \(\delta(b<a)=426>0\).


## One genuine exception missing d: the auxiliary coefficient can be 2

Use actual \(x,d\) and the seven-mark lower ideal as above. In addition to the ordinary exceptions supported by all \(c,v,d\), allow one genuine \(y\) above \(c,v\), but not above \(d\) or \(s\). Its relations to \(u,r,x\) are unrestricted. With the original fixed auxiliary readout
\[
G=\delta(v<u)+2\delta(b<a)
\]
the score is at least \(81|\mathcal L(E\setminus\{x\})|\), before any b-minority premise. In particular this uses the same auxiliary coefficient as the genuine single missing-c and single missing-v cases, rather than a different price for the missing-d case.

From the already displayed initial counts, the true \(x\)-first, \(d\)-first and first \(s\)-supported score formulas are respectively
\[
27+18k+12\ell+18D(k,\ell)-3T(j,\ell),\quad
27-3h+12\ell-3D(h,\ell)-3T(j,\ell)-3J(h,j,\ell),\quad
27-3h+18k .
\]
Group all actual positions of \(x\) by its deletion as before. Every exterior in a leading exception block after a first \(d\) is genuinely above \(c,v\), whether or not actually above \(d\); these physical cutoff counts therefore use just its literal placement after \(d\), not an extra poset assumption. If the retained word begins with \(d\) and \(m\) exceptions precede the first \(s\)-successor, use \(m\le5\). At \(m=0\), the first two restorations of \(x\) give \(114\) and \(12\) and are legal; any other restoration gives \(27-9h\ge-9\), at most five times, hence at least \(81\). For \(m\ge1\) the first two give \(114+24m\) and \(12-6m\); all other allowed positions give \(18\). This gives at least \(126+18m\). If the retained word starts with an \(s\)-successor, restoring \(x\) first gives at least \(90\); all remaining restorations are \(s\)-supported first and give at least \(15\).

The new case is a retained word starting with \(y\). If \(x\) is restored first, the word starts \(x,y\), so \(C_v=1\), \(C_r\ge1\), \(C_s\ge2\). Its score is
\[
27+18k+9\ell+18 D(k,\ell)\ge117.
\]
For all other restorations \(y\) stays first and \(a,b,v,c\) are in the initial slot. If \(u\) is initial as well, only \(r,s\) can be delayed and the score is \(27+18k+12\ell+18D(k,\ell)>0\). If \(u\) is delayed, then \(r,s\) are also delayed and each true position pattern for the three gives exactly six orders of the initial two chains \(a<v,b<c\). All six hit \(v<u\) and three hit \(b<a\), hence score \(3\cdot6+6\cdot3-3\cdot6=18>0\). This treats all real \(u,r\) incidences, including those making some of these classes empty. The prefixed restoration is always legal and each restoration is in one unique deletion group, proving the bound. Under the strict b-minority premise, \(G>0\) yields \(\delta(v<u)>0\).


## Two exceptional points: reviewed extension and the three-point boundary

Keep the same seven-point ideal, the actual points \(x=D23,d=D39\), and the original extension measure. Every other point outside the core that misses \(s\) is either supported by all of \(c,v,d\) or one of the two stated exceptions. Let \(M=|\mathcal L(E\setminus\{x\})|\), \(G=\delta(vu)+2\delta(ba)\), \(H=4\delta(vu)+9\delta(ba)\). The six-page submitted proof *V312_two_exceptions* uses the same exact core insertion counts. With both exceptions missing only \(v\), it gives \(H\ge84M\); if the missing supports are \(c,v\) on separate points, it gives \(G\ge3M\); for \(d,v\) on separate points, \(G\ge51M\). The strict \(b\)-minority assumption is applied only after summing the true counts, using \(4G=H-\delta(ba)\) in the first type. Thus \(G\ge3M>0\) is a single conclusion across the three types. The type \(d,v\) covers the stipulated continuations of the \((39,79)\) prefix, not the entire original entrance. No source key is promoted here.

The hardest two-\(v\) insertion group has \(m\) exceptions before the first \(s\)-successor and two consecutive \(v\)-missing exceptions immediately after \(d\). Substitution of the actual chain moment \(T(j,\ell)=j\ell-j(j-1)/2\) in the fixed \(H\) price gives the prefixed reserve \(516+108m\), at most three charges of \(81-57m\), at most \(m-2\) charges of \(60-36m\), and at most \(5-m\) late charges of \(96-36m\). Taking negative parts only gives \(84+(5-m)[207-(96-36m)_+]\ge84\). Each restoration belongs to one group under deletion of the same label \(x\). Thus the leading reserve is not used twice. In the mixed \(c,v\) type the first exceptional point fixes one actual cutoff and the next supported point fixes the other; no swap of the two exceptional labels is needed. In the mixed \(d,v\) type, the extra first-point option \(y_d\) allows the first-slot insertion of \(x\), while if \(u\) is delayed, the six orders of the two initial chains \(a<v,b<c\) contribute \(18\) in the same score.

The same fixed auxiliary price does **not** have an unconditional nonnegative group sum for three \(v\)-missing exceptions. Under the label order \((a,b,u,v,c,r,s,d,x,y_1,y_2,y_3,z_1,z_2)\), use the complete masks \((0,0,1,1,2,7,15,39,23,183,695,1719,3775,7871)\). The five ordinary/exceptional points after \(d\) form a chain, all above \(c,d\) and incomparable with \(s\); precisely the first three are incomparable with \(v\). The poset has maximum incomparability degree 9, and width three by the chains \(a,u,r,d,y_1,y_2,y_3,z_1,z_2;\ b,c,x;\ v,s\) and the antichain \(b,u,v\). Append an ordinal-sum four- or five-point antichain for exact width four or five. The exact unpadded tuple \((Z,N(vu),N(ba))=(5694,1272,2160)\) gives \(G=-306\), \(H=-438\), and \(\delta(ba)=786>0\). This excludes reuse of the unconditional \(H\) bound, not the strict-minority statement with three exceptions.


## One exceptional point retaining just one of the three incidences

Keep the original model and all prior definitions. There is exactly one exceptional \(y\) allowed to lack two of \(c,v,d\) as strict predecessors; all other exceptions are above all three. The seven-page submitted proof *V312_single_support* has been reviewed. With \(F=\delta(vu)+4\delta(ba)\), the three true cases give respectively: only \(d\), \(F\ge36M\); only \(v\), \(G\ge18M\); only \(c\), \(G\ge51M\). Under actual \(\delta(ba)<0\) they all imply \(G\ge18M>0\); for the first case use \(G=F-2\delta(ba)\) only after summing all groups. No new finite sign verification is needed.

**One cutoff estimate serves both tight cases.** After deleting \(x\), each actual restoration of it is indexed by the number \(p\) of true exterior letters before it. Since \(c<x\), the \(c\) cutoff \(h\) is at most \(p\); the genuine incomparable degree gives \(h\le4\), \(p\le6\). In particular four potential late positions \(p=3,4,5,6\) cannot all charge the penalty for \(h=4\). In the tight \(d\)-only group the three guaranteed early restorations score \(303,48,-21\). The late formula \(54-34h\) has total lower bound \(-48-3\cdot82\), leaving \(36\). In the tight \(v\)-only group the guaranteed early scores are \(138,6,-9\), and the true late formula \(27-15h\) gives lower bound \(-18-3\cdot33\), leaving \(18\). Optional late positions are charged only by their nonpositive lower bound. This also sharpens the earlier common \(27-15h\) estimate when exactly the same late range occurs. When \(y\) only needs \(c\) and actually comes first, the completion type with both \(u,v\) positive has three initial orders of \(a,b,c\) (with \(b<c\)); two hit \(b<a\), so for each actual fixed positive-slot order the original \(G\) score is \(3+9[v\prec u]\). There is no switch of event or of reference.

**Exact native-shaped calibration and a source exclusion.** In the given \(d\)-only strict-minority control with full masks \((0,0,1,1,2,7,15,39,23,167,79,79,767,3167)\), an independent exact count gives totals \((Z,N(vu),N(ba))=(78832,29612,26246)\), and after constraining the retained exterior to \(d,y,z_1,z_2,z_3,z_4\), the true group counts \((2916,888,996)\). Its \(G=-108\), \(H=-360\), \(F=36\); on the original poset \(G=9816>0\). In this same fixture the minimum full strict mask tuple of \(K_c=P\setminus U(c)\) is exactly \((0,0,1,1,2,7,15,39,79,79,167)\), witnessed by physical old labels \((0,1,2,3,4,5,6,7,10,11,9)\). To see minimality, the first two masks are zero; choosing \(a\) first allows two consecutive masks 1, whereas choosing \(b\) first does not. Of the two \(a\)-children, naming \(u\) first gives the earlier first roof mask 7. The remaining distinct eligible masks then occur in increasing forced order, except the interchangeable pair of 79 labels. The first nine marks form a true ideal and admit literal \(012354687\) in the prescribed numbering. Thus the tight case is genuinely compatible with this specified prefix and reference, not merely with the abstract support model.

For \(v\)-only, \(y\) has exact complete predecessors \(\{a,b,u,v,r\}\): \(r\) is forced by the original support condition, and neither an ordinary exception nor an \(s\)-successor can precede \(y\). Thus \(y\in K_c\) has physical mask 47. In a purported globally minimum complete naming of \(K_c\) starting with the stated nine-mark prefix, keep the first eight marks and move \(y\) to position nine; all its predecessors already appear, and 47 is smaller than 79. This excludes the whole \(v\)-only type from that precise native prefix. The \(c\)-only proof remains applicable to every actual continuation of its type there, without altering the reference or the full \(K_c\) naming. These are scope results, not evidence that all legal continuations of the original key are covered.


## Native (39,79) forces every exception that misses c to follow d

This observation needs no bound on the number of exceptions and no fixed auxiliary score. Assume the true original nine-point ideal has complete canonical prefix \((0,0,1,1,2,7,15,39,79)\) in the full \(K_c=P\setminus U(c)\); use physical first eight names \(Q,d\) as above. Then for any actual exterior \(w\) with \(c\nless_P w\) and \(s\nless_P w\), one has \(d\le_P w\).

Otherwise choose a minimal counterexample among such exterior points. Any exterior strict predecessor also misses all of \(c,s,d\), by transitivity, and is not \(d\). This contradicts minimality, so all strict predecessors of this counterexample are in \(Q\). They avoid physical \(c\) and \(s\), hence are contained in \(\{a,b,u,v,r\}\) and have mask at most \(47\). The chosen point belongs to \(K_c\), is not among the first eight names, and is available immediately after them. Move it to the ninth position, keeping all remaining labels in their former relative order; every strict predecessor is already in \(Q\), so this is a legal complete naming. The ninth mask decreases from \(79\) to at most \(47\), contradicting canonicality.

In particular the entire missing-\(c\), missing-\(d\) combination is empty in this original prefix at any exception count, not only the single point of exact mask 47. The remaining genuine two-exception questions must either retain \(d\) whenever \(c\) is absent, or involve a point above \(c\). The strict \(b\)-minority inequality was not used. This does not exclude the previously verified \(d\)-only native fixture (its mask has the actual \(d\) bit), and does not sign the remaining legal combinations.
