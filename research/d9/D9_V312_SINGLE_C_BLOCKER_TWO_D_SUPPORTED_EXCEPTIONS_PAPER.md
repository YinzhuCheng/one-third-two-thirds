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


## Two exceptional points retaining one support each: reviewed source exclusions and one fixed score

The six-page submitted proof of the three questions at the genuine \((39,79)\) entrance was reviewed. It proves that \(d/d\), either chain or incomparable, is incompatible with strict \(b\)-minority; \(d/c\) and \(c/c\) instead admit \(F\ge36M\) under all their actual relations, regardless of whether the remaining all-\(r\)-supported cases are nonempty. Here \(F=\delta(vu)+4\delta(ba)\), and the comparison remains the original fixed reverse \(v\prec u\). The earlier canonical implication which excludes the \(v\)-only support was independent of signs.

**An exclusion more general than the two stated r-free cases.** In the original mother geometry (even without the canonical prefix), strict \(b\)-minority forces every actual exterior other than \(x\) to follow \(r\) or \(v\). To prove it, set \(T_0=P\setminus\{a,b,u,v,c\}\). Splitting the original expansions at the first times \(a,b\) have both appeared gives
\[
 \delta(ba)=3|\mathcal L(T_0\cup\{u,v\})|-2|\mathcal L(T_0\cup\{c\})|.
\]
All exterior points follow \(b\); the only point that can precede \(a\) after \(b\) is \(c\); the only points that can precede \(b\) after \(a\) are \(u,v\). On one held \(T_0\)-word the contribution is exactly \(3(UV+\min(U,V))-2H\), where \(U,V,H\) are the actual numbers of gaps for \(u,v,c\), including zero. In particular it is at least \(4+3j_0-2h_0\), \(j_0=V-1,h_0=H-1\).

If some actual \(z\ne x\) follows neither \(r\) nor \(v\), choose a minimal such exterior. It follows \(c\), since otherwise the required support by \(c,r,s\) fails. The unique-blocker premise forces \(u\nless_P z\), so \(x\) cannot precede it. No other exterior can precede it by minimality. Thus its exact strict predecessor set is \(\{a,b,c\}\), and it is incomparable with \(x\). Fix a true word after additionally deleting \(x,z\) from \(T_0\). Their true possible gaps are \(0\le p\le P_0\le7,\ 0\le q\le Q_0\le6\): the external counts use the actual incomparable points \(v,z\) for \(x\), and \(u,v,x\) for \(z\). The tie weight is \(1+[p=q]\). Each restored word has \(h_0\le\min(p,q)\) and \(j_0\ge[p=0]+[q=0]\). The true tail count of \(\min(p,q)\) is largest at ordered caps \(6,7\), since the normalized tail is the product of \((1-t/(m+1))_+\) and \((1-t/(n+2))_+\), where \(m,n\) are the ordered caps. Hence the expectation is at most \(19/9\). The two zero-gap probabilities are at least \(1/8,1/7\), so the true average contribution is at least \(4-38/9+3(1/8+1/7)=293/504>0\). Sum with the actual restored mass to contradict strict minority. No assumption on the number or supports of the other exceptions is needed.

**The \(d/d\) strict-minority gate.** In this case the canonical point 79, call it \(w\), consumes the final incomparable slot of \(c\). In \(T_0\), the complete collection not above \(c\) is the disjoint union of \(A_*=\{r,d,y,z\}\) (with the true \(y,z\) relation) and the chain \(B_*=\{s,w\}\). For a true word of \(T_0-x\), hold the two literal subwords before the first \(c\)-successor and hold the whole suffix. Every interleaving of the two subwords is genuine. If \(A,B\) are their lengths, \(L=A+B\), then for \(B>0\) the expected number before the first \(v\)-successor is \(A/(B+1)\) by the uniform weak compositions between the \(B\) names. The actual \(x\) can be restored in all \(L+1\) early slots; at most \(8-L\) late slots, in a subset independent of the particular interleaving. Using the same \(\delta(ba)\) bound, the early sum is \((L+1)(4+3j-L)+3(j+1)\), and each late slot has score \(4+3j-2L\) (the formula is exact here as \(U=1\)). For \(B=0\), \(j\ge A\) and the scores are positive. For \(B=1\), the average late contribution is \(2-A/2\ge0\) and the early average is strictly positive. For \(B=2\), the full conditional lower bound is \(3A+9-A(6-A)=A^2-3A+9>0\). This excludes both genuine \(d/d\) orders under strict minority, not under geometry alone. Independently checked chain and incomparable controls are \((0,0,1,1,2,7,15,39,23,79,167,1191)\) and the same sequence with final mask \(167\), exact \((Z,N(vu),N(ba))=(7350,2310,2555)\) and \((14700,4620,5110)\); both have \(\delta(ba)>0\).

**Common score with one missing-\(c\) exception.** The fixed \(F\) proof in fact needs only: at most one exceptional point \(y\) is not above \(c\); if present it is above \(d\); and no more than two exceptions are not above \(v\) (or directly \(C_v\le4\) on all actual outer words). Keep the original \(x,d\) model. Here is a verification for the slightly wider case where the unique missing-\(c\) point may follow \(v\).
* A true \(c\)-first word has nonnegative fixed \(F\) for each possible set of positive-gap core labels. For \(\varnothing,\{r\},\{s\},\{r,s\},\{v,s\},\{r,v,s\},\{u,r,s\},\{u,v,r,s\}\), direct summation in the remaining zero ideal gives \(33,22,22,26,3,6,24,9+9[v\prec u]\), respectively. Restricting an actual first point's ancestor ideal merely deletes impossible cases. In a deletion group starting with such a point, prefixed \(x\) alone contributes at least \(99\); all other available restorations are positive.
* If an actual \(s\)-successor starts the deletion word, prefixing \(x\) gives at least \(150\), and the at most six optional later restorations each score at least \(-11\), by \(33-11h+22k-4D(h,k)\), so the group is at least \(84\).
* If \(d\) comes first, let \(L\) be the actual number of letters before the first \(s\)-successor. The first two \(x\) restorations are always legal. At \(p=0\), \(F_x=87+54\ell+9T(j,\ell)\). At \(h=1\), \(F_d=12+12\ell\). If \(L=1\), the first two scores are \(222,36\); optional late scores \(45-21h\) yield at least \(123\) in all. If the second outer label is above \(c\), then every \(d\)-first restoration has \(h=1\) and the bound is immediate. Otherwise that second label is the sole missing-\(c\) point \(y\), and \(x\parallel_P y\). When \(L\ge3\), the third label gives \(h=2\) for all \(p\ge2\). For \(j\ge2\) the late or early \(d\)-first formula there is \(-9+2\ell-3T\ge-9-10\ell\); for \(j=1\) it is simply \(-9+2\ell\) (here \(\ell\ge2\)). The at most five optional penalties leave at least \(42+4(L+1)\). When \(L=2\) and \(y\) does not follow \(v\), the three guaranteed early scores \(303,48,-21\) and actual \(h\le\min(4,p)\) give the known reserve \(36\) after \(-48,-82,-82,-82\). If \(y\) does follow \(v\), the early scores are \(294,48,-18\), and the exact late score is \(57-31h\), giving \(294+48-18-36-3\cdot67=87\). No absent positive slot is used.

Thus \(F\ge36M\) in the enlarged stated domain, so strict \(b\)-minority gives \(\delta(vu)>G>36M\) in it. The \(d/c,c/c\) parts of the requested layer are included; the above minority exclusion separately shows both true \(c\)-type points must follow \(r\). The submitted proof did not establish strict-minority realizability of the remaining all-\(r\) support types, which this score theorem does not need. Wider actual continuation types with two missing-\(c\) exceptions not both of \(d\)-only type, or with enough missing-\(v\) points to violate the cutoff premise, have not been resolved here. No original key is credited merely from this layer.


## Native mother theorem with a true D23 anchor

Assume the entire original \((39,79)\) canonical prefix as above and that **all exterior points are above \(a\)**. Assume there exists a single named point \(x\) of exact complete mask 23, that is, \(D_P(x)=\{a,b,u,c\}\). There may be other \(c\)-side blockers; the theorem does not require \(x\) to be unique. Under strict \(b\)-minority, the fixed \(F\) satisfies \(F\ge36|\mathcal L(E\setminus\{x\})|\), hence \(\delta(vu)>0\) in every such continuation. There is no additional assumption on the number or support types of the remaining exceptional points.

**At most one exceptional point can lack c, even if it follows v.** Let "exceptional" mean outside \(Q\), distinct from \(x,d\), and not above \(s\). The actual mark \(w=D79\) is incomparable with \(c\). Along with \(a,u,v,r,s,d\), this uses seven of the nine incomparable slots of \(c\). Consequently there can be at most two exceptional points \(y,z\) not above \(c\). Suppose both exist. Then \(c\) is saturated and has no further exterior incomparables. Canonicality forces \(d<y,z\) as previously proved. After deleting \(a,b,u,v,c,x\), the complete collection not above \(c\) is again the disjoint union \(A_*=(r,d,y,z)\), respecting its true internal order, and the chain \(B_*=(s,w)\), with no cross-comparisons. Indeed a member of \(B_*\) cannot precede \(y,z\) since those names miss \(s\); its known full predecessor set excludes all of \(A_*\). Conversely neither \(r\) nor \(d\) can cross that chain by their full predecessor sets.

Group each retained word by the literal two prefix subwords and the whole fixed suffix starting at the first \(c\)-successor, as in the earlier \(d/d\) argument. Keep \(A,B,L\) for the two subword lengths and their total. If \(B>0\), let \(J\) count initial \(A\)-names before the first \(B\)-name. The true cutoff \(j\) for \(v\) is at least \(\min(2,J)\): the first two \(A\)-names, when present, are \(r,d\) and neither follows \(v\); the first \(B\)-name \(s\) is a \(v\)-successor. Thus the true mean \(e\) of \(j\) is at least
\[
 e_0=\frac{A}{A+B}+\frac{A(A-1)}{(A+B)(A+B-1)},
\]
with the second term zero if fewer than two \(A\)-names are present. This is simply the probability that the first prefix letter is \(A\), plus the probability that the first two are both \(A\). The estimate applies even when both \(y,z\) genuinely follow \(v\). For \(B=0\) one has directly \(j\ge\min(2,A)\) and \(h_0\le A\) in every restored word, so the previous lower bound is at least \(4+3\min(2,A)-2A>0\), since \(A\le4\).

Use the same true early restoration scores and the same bound of \(8-L\) optional late positions, with \(4+3j_0-2h_0\) a lower bound even if \(U>1\). The number of permissible late positions is constant within this actual group: every \(x\)-successor is above \(c\) and is therefore in the fixed suffix. The group average lower bound is
\[
 (L+1)(4+3e-L)+3(e+1)+(8-L)\min(0,4+3e-2L).
\]
This expression is increasing in \(e\). For \(B=2\), \(e_0=2A^2/((A+1)(A+2))\) and \(4+3e_0-2L\le0\); the displayed lower bound is at least \(A^2-13A+9+30e_0\ge5\). For the last inequality, multiply the excess over 5 by the positive \((A+1)(A+2)\): it equals \((A-4)(A^3-6A^2+3A-2)\ge0\) on \(0\le A\le4\), since the second factor is at most \(-2A^2+3A-2<0\). For \(B=1\) the case \(A=0\) is immediately positive. For \(A=1,2\) use \(e_0=(2A-1)/(A+1)\) and the late term is nonnegative. For \(A=3,4\) the lower bound is \(A^2-15A+23+30e_0\ge -21+30(5/4)>0\). Hence every actual group contributes strictly positively to \(\delta(ba)\), a contradiction.

**The actual fifth v-incomparable does not introduce a new score case.** Within \(Q\), the genuine incomparables of \(v\) are \(b,u,c,r\). The actual \(x,d\) add two more, so D9 allows at most three further exterior points not above \(v\). Thus every true cutoff has \(j=C_v\le5\), not necessarily 4. The genuine incomparables \(c,r,x,d\) of \(s\) similarly give \(\ell=C_s\le7\) (among external names the possible non-successors are \(x,d\) and at most five exceptional points). If \(j\le4\), the elementary bound \(T(j,\ell)\le4\ell\) is immediate; if \(j=5\), it is still valid because \(T(5,\ell)=5\ell-10\) and \(\ell\le7\). The preceding common-\(F\) calculation, which required only \(T\le4\ell\) in the potentially owing \(h=2\) case, therefore applies without any additional cutoff hypothesis.

The combination proves this native mother theorem. It uses one real \(x\) solely in the deletion groups; other actual blockers do not affect the proof. What remains for a complete original-entry claim is to discharge or remove the two genuine hypotheses—existence of an actual complete D23 and the true lower support \(a\) for all exterior points—and to check the exact original alias and source routing. There is no proof-grade increment from this theorem alone.


## Paper closure of the stipulated true (39,79) entrance

The submitted five-page proof of the two remaining anchor conditions was independently checked. Assume the true complete canonical \(K_c\) prefix \((0,0,1,1,2,7,15,39,79)\), exactly two minimal points \(a,b\), the genuine nine-point ideal, D9, and \(\delta(ba)<0\). Then this entire stated continuation class rules out a reference with \(u\prec v\prec r\) whose two consecutive comparisons are both strictly above \(2/3\). A single universally successful reverse \(v\prec u\) is not asserted. This mathematical closure does not itself assign an active original catalog key.

**One deleted point gives both anchor conditions.** Let \(T=P\setminus\{a,b,u,v,c\}\) and put \(W=3e(T\cup\{u,v\})-2e(T\cup\{c\})\) with \(e\) the number of linear extensions. The canonical support implication above ensures every outside point follows \(b\). Splitting at the time both minima have appeared gives \(\delta(ba)\ge W\): the prefixes \(ba,bca\) are counted, and if there are more \(b\)-first prefixes their contributions are nonnegative; the \(a\)-first prefixes before \(b\) are exactly \(a,au,av,auv,avu\). In \(P-\{a,b\}\) its possible first points are \(u,v,c\). If all outside points follow \(a\), the comparison is equality. On each held \(T\)-word the exact contribution to \(W\) is \(3(UV+\min(U,V))-2H\) with true gap counts \(U,V,H\) for \(u,v,c\).

Suppose there is an actual \(g>c\) incomparable with \(u,v\), with no predecessors in \(T\), as happens for actual D18 or D19. Hold a \(T-g\) word. Let \(L\) be the number of letters before its first \(c\)-successor and \(i,j\) the analogous cutoffs for \(u,v\). The actual \(g\) can go in the gaps \(p=0,\dots,q\), where \(q\) is its true first-successor cutoff, \(L\le q\le7\); \(g\) spends its two other incomparable slots on \(u,v\). The genuine incomparable capacity of \(c\) gives \(L\le6\), and the potential letters are \(r,d,s,w\) and at most two others. Under restoration \(H=1+\min(L,p)\), \(U=1+i+[p\le i]\), \(V=1+j+[p\le j]\). The \(p=0\) score is at least \(16+6j\); for \(p\ge1\) it is at least \(4+3j+3[p\le j]-2\min(L,p)\). Consequently the group lower bound is
\[
 16+(4-2L)q+L(L-1)+(6+3q)j+3\min(j,q).
\]
For \(L\le4\) the first part is nonnegative: use \(\min(L,p)\le\min(4,p)\) in the original sum, and its conservative concave bound has endpoints \(16,0\) at \(q=0,7\).

For \(L=5,6\), fix the initial named set, the full suffix and the true order of the initial letters other than \(r,d\). The portion of \(r<d\) in the initial ideal is an actual chain prefix with \(m\ge1\) for \(L=5\), \(m=2\) for \(L=6\). Neither has any other predecessor in the held problem. Place this chain among the fixed other letters; its gaps have only actual upper bounds. If \(m=1\), at least a \(1/L\) fraction start with \(r\). If \(m=2\), the gaps satisfy \(0\le p_1\le p_2\le C_2,\ p_1\le C_1\), so \(C_2+1\) choices start with \(r\) out of at most \((C_2+1)(C_2+2)/2\), a fraction at least \(2/L\). These fractions are for true equal-weight interleavings; the cutoff \(q\) is constant because any successor of \(g\) is in the held suffix. The condition “starts with \(r\)” implies \(j\ge1\). Thus the averaged lower bounds in the two long cases are respectively \(27(7-q)/5\) and \(7(7-q)\), both nonnegative. At least one group is strictly positive: put all actual non-successors of \(c\) first, starting with \(r,d\), which form an ideal in the held poset. This yields \(j\ge2\); the lower bound strictly improves over the \(j\ge1\) estimate (or, for \(L=4\), over the \(j=0\) bound). Hence \(W>0\). These arguments count each retained order and each restored slot exactly with its original number of completions.

If any exterior misses \(a\), a minimal such point has exact D18: canonicality forces it above \(c\), all possible exterior predecessors would also miss \(a\), and the only available core predecessors are \(b,c\). The lemma contradicts strict minority. Thus all exterior points follow \(a\). For any genuine blocker \(z\), meaning \(u<z\) but \(v,r\nless z\), choose an actual minimal exterior point in its downset. That point belongs above \(c\) and has exact D19 or D23, by the same canonicality and true masks. D19 is excluded by the lemma; hence actual D23 exists. The anchored native mother theorem applies, with no uniqueness requirement.

**If no genuine blocker exists**, the real predecessor sets of \(u,v\) coincide and \(U_P(u)\setminus U_P(v)\subseteq\{r\}\cup U_P(r)\), using the true core masks and the definition of a blocker. Exchange \(u,v\) in each actual word \(u\prec v\prec r\): the later \(u\) still precedes all of its private successors, and the earlier \(v\) retains its predecessor. The map is injective into actual \(v\prec u\) words. Since \(u<_P r\), the partition into \(u\prec v\prec r,\ r\prec v,\ v\prec u\) gives \(2\delta(vu)+\delta(rv)\ge0\). In the designated reference \(u\prec v\prec r\), these are both fixed reverse directions. They cannot both have probability strictly below \(1/3\), even if the signed sum is zero.

The caution about the fixed reverse is sharp. Append masks \((167,167)\) to the real canonical nine-mark core (unlike the earlier tests, no D23 is appended). This actual width-four D9 example has \((Z,N(vu),N(ba),N(rv))=(3120,1020,1000,1080)\) by independent exact count. Therefore \(\delta(ba)=-120,\delta(vu)=-60,\delta(rv)=120\) and the fixed score is zero. This excludes the literal but disproves universal positivity of \(\delta(vu)\) by itself. Separate D19 and D18 geometric controls from the audit give \((4350,1650,1730)\) on appending \((19,535)\), and \((8340,3060,3280)\) on appending \((23,18)\), in the order \(Z,N(vu),N(ba)\). They have positive \(\delta(ba)\), as required. No finite sign scan is used in the proof.


## Adjacent native model: the \((39,167)\) prefix has no blocker under strict minority

Let \((a,b,u,v,c,r,s,d,e)\) be a genuine lower ideal with complete strict predecessor masks \((0,0,1,1,2,7,15,39,167)\) in a poset of maximum incomparability degree at most nine, with just two minima \(a,b\). Use the full lexicographically minimum topological naming of \(K_c=P\setminus U_P(c)\), where \(U_P(c)\) is the **strict** upper set; the named points retained in \(K_c\) are its prescribed initial prefix. The claim uses the original law and assumes \(3N(b\prec a)<Z\). In either fixed reference \(\texttt{012354786}\) or \(\texttt{012354678}\) the two inverse comparisons \(v\prec u\) and \(r\prec v\) cannot both have probability below \(1/3\).

First, every genuine point outside the seven-point core, other than \(d\), is above \(c\) or \(d\). Otherwise choose a minimal counterexample. Its complete predecessors are in the seven-point core and omit \(c\), since a genuine exterior predecessor would itself be a smaller counterexample. Its mask is at most \(127-16=111\); it is available at the ninth position after the true first eight and would precede 167 in the complete canonical naming. In particular every exterior of the seven-point core follows \(b\).

We show that no actual point of mask 18, 19 or 23 (read on the seven core labels with all other predecessor bits zero) exists under the strict minority. Each of these points \(x\) is truly above \(c\) and incomparable with \(v\), is minimal in \(T=P\setminus\{a,b,u,v,c\}\), and lies outside \(K_c\), so it does not itself compete for the first nine labels of \(K_c\). The head count gives the same lower bound as earlier:
\[
 \delta(ba)\ge 3e(T+\{u,v\})-2e(T+\{c\}),
\]
where \(e\) counts linear extensions of the actual induced set. To see the inequality even when not all exterior points follow \(a\), use that all exterior points follow \(b\). A word with \(a\prec b\) may insert only \(u,v\) in between; summing the two one-point and the two two-point possibilities gives the exact \(a\)-first count used in the previous section. For \(b\prec a\), count only the genuine prefixes \(b,a\) and \(b,c,a\). All other \(b\)-first words only increase \(\delta(ba)\). Partition the common three-label remainder by its first point to cancel its count.

Fix a true word of \(T-x\). Let \(L\) be the number of letters before the first \(c\)-successor, and \(j\) the corresponding count for \(v\), truncated to \(L\). The true restoration gaps for \(x\) are \(p=0,\ldots,q\), with \(q\ge L\) because all its successors follow \(c\). Also \(q\le8\) because \(x\) is incomparable with the omitted \(v\) and with every true letter preceding its first successor in \(T-x\). The core already uses seven of \(c\)'s incomparable places (\(a,u,v,r,s,d,e\)), so \(L\le6\). After restoration let \(U,V,H\) be the numbers of legal gaps for \(u,v,c\) respectively, including zero. The true conditional count is \(3(UV+\min(U,V))-2H\). It is at least \(4+3(V-1)-2(H-1)\), using \(U\ge1\). This is the key reason no \(u<x\) premise is needed. Here \(H-1=\min(L,p)\), and \(V-1\ge j+[p\le j]\) for \(p\le L\), otherwise \(V-1\ge j\), since \(x\parallel v\). Summing the first \(L+1\) slots yields
\[
 A_L(j)=(L+1)(4+3j-L)+3(j+1),
\]
while each of the remaining \(q-L\) slots contributes at least \(B_L(j)=4+3j-2L\).

To average on the actual word law, fix its first \(L\) labels as a set, the real order after deleting \(s\) from that prefix, and the entire suffix. The cutoff \(q\) does not vary within such a group: all \(x\)-successors are in the common suffix. If \(L\ge3\), the prefix with \(s\) removed starts with the actual \(r,d\): the only other possible labels are \(e\) or exterior non-\(c\)-successors, and all of them follow \(d\). Both \(r,d\) are incomparable with \(v\) and neither needs \(s\). If \(s\) is present, its available slots therefore form an initial segment \(0,\ldots,k\) with \(k\ge2\); in slot \(i\) we have \(j\ge\min(2,i)\). If \(s\) is absent, \(j\ge2\) immediately. Thus the group's mean \(\mu\) of \(j\) satisfies \(\mu\ge1\) for \(L\ge3\); for smaller \(L\), use \(\mu\ge0\). Since both expressions are affine and \(q\) is fixed, the actual mean contribution is bounded below by
\[
 A_L(\mu)+(8-L)\min\{0,B_L(\mu)\}.
\]
This is increasing in \(\mu\); for \(L\le2\) it is positive at zero, for \(L=3\) it is at least 22, and for \(4\le L\le6\) it is at least \(L^2-17L+69\ge3\). This contradicts strict minority. As exact controls, appending just 18, 19 or 23 to the nine-point model gives respectively \((Z,N(ba))=(1310,504),(1296,490),(1230,450)\); the canonical \(K_c\) prefix is unchanged, as all three appended points lie strictly above \(c\).

If an exterior point misses \(a\), a minimal such point is above \(c\) by the proved actual \(c/d\) gate and has mask 18, already ruled out. If there is a genuine blocker \(z\) with \(u<z\) and \(v,r\nless z\), choose a minimal exterior point \(x\) below or equal to \(z\). It also misses \(v,r\), hence misses \(d\), and so follows \(c\) and \(b\). It has no exterior predecessor; its true mask must be 19 or 23, both ruled out. Accordingly the actual whole-poset successor condition for the no-blocker exchange in the preceding section holds. Its fixed inequality \(2\delta(vu)+\delta(rv)\ge0\) is sufficient even at equality, since the prescribed majority directions are both strict. This argument addresses the full indicated mathematical continuation gate; the mapping and grading of original obligations are separate.


### The structural hypothesis only needs the eight-mark ideal

The proof for the \((39,167)\) continuation factors through a weaker structural theorem. Let the real eight-point ideal \((a,b,u,v,c,r,s,d)\) have masks \((0,0,1,1,2,7,15,39)\), with only two minima \(a,b\), and **assume every actual exterior lies above \(c\) or above \(d\)**. If the maximum incomparability degree is at most nine and \(3N(b\prec a)<Z\), there is no actual blocker above \(u\) but above neither \(v\) nor \(r\). Consequently the same fixed \(2\delta(vu)+\delta(rv)\ge0\) excludes every original reference ranking \(u\prec v\prec r\) with both comparisons strict majorities. No ambient-width hypothesis is needed.

Indeed, in the restoration proof all \(L\) retained letters before the first true \(c\)-successor are incomparable to \(c\). They are counted in addition to the three removed incomparables \(a,u,v\), so \(L\le6\) without any presumption about a ninth mark. For \(L\ge3\), the prefix after deleting \(s\) still starts with the actual chain \(r,d\), because every other possible retained non-successor of \(c\) needs \(d\). Thus the same within-group averaging, true common suffix and strictly positive minority contradiction hold verbatim. This proves the structural theorem, including exclusion of a minimal mask-18 exterior and a minimal mask-19 or mask-23 obstruction, before any canonical naming assumption is imposed.

In the intended canonical setting, the true first eight labels of \(K_c=P\setminus U_P(c)\) force the exterior hypothesis either if \(K_c\) is genuinely exhausted there, or if its ninth full mask is strictly greater than 111. In the latter case a minimal missed exterior would be available after the eight labels with mask at most 111, by the same argument above. A ninth mask greater than 111 in this ideal is one of \(167,175,239\): it contains the full \(d\)-ancestry and may additionally require \(v\), or \(v,s\). The strict threshold is essential to this particular argument. It supplies a source search gate, not a claim that every such word occurs in the frozen catalogue.

As nonempty checks for the extra values, append just 175 or 239 to the true eight-point pattern. Exact original \((Z,N(ba),N(vu),N(rv))\) are respectively \((313,104,104,105)\) and \((219,72,78,63)\). Both have strict minority, maximum incomparability degree seven, and fixed score zero. A genuine top antichain of size four or five attains the corresponding exact ambient width without changing these normalized probabilities or \(K_c\). No original source credit is claimed for these examples.

## Adjacent native model: the equality (39,111) gate

Let \((a,b,u,v,c,r,s,d,w)\) be a genuine lower ideal in a degree-nine poset \(P\), with complete strict masks \((0,0,1,1,2,7,15,39,111)\) in the displayed order. Assume exactly two true minima \(a,b\), strict true \(b\)-minority \(3N(b\prec a)<Z\), and that these nine labels are the prescribed initial segment of a genuine complete lexicographically least topological naming of \(K_c=P\setminus U_P(c)\), where \(U_P(c)\) denotes the strict upper set. The prescribed first five physical labels are retained. The conclusion applies to any original fixed reference **with the physical projection \(u\prec_T v\prec_T r\)**: the two corresponding consecutive forward comparisons cannot both have probability \(>2/3\). We do not assert that the reverse \(v\prec u\) wins throughout this gate.

The supporting exact insertion identities are pinned in [the signed (39,79) paper](https://github.com/YinzhuCheng/one-third-two-thirds/blob/816d457976d9bcff89690ce94aecd9ede99f69db/research/d9/D9_V312_SINGLE_C_BLOCKER_TWO_D_SUPPORTED_EXCEPTIONS_PAPER.md), particularly “Paper closure of the stipulated true (39,79) entrance” and “Native mother theorem with a true D23 anchor.” This is the equality case, not an assumption of a ninth mask \(>111\).

### Two true canonical gates

Every genuine exterior of the seven-point core follows c or r. Otherwise choose a minimal exterior missing both. Every exterior predecessor would be a smaller counterexample, so its full predecessor mask is in the first seven and omits c,r, hence is at most 79. It belongs to \(K_c\), is not d (which follows r), and is already available after the actual first eight labels. Keeping those eight fixed, place it ninth and complete the lawful topological naming of \(K_c\); this strictly preempts 111. In particular all exterior points in this usage follow b.

Every exterior of the first eight marks missing both c and s follows d. Otherwise choose a minimal exterior missing c,s,d. It is not w, which follows s; every outside predecessor would be a smaller such counterexample. Its full predecessor mask lies within the first eight and omits c,s,d, hence is at most 47. This equally preempts ninth mask 111 in \(K_c\). A genuine D18, D19, or D23 point follows c and is not in \(K_c\), so none of these masks themselves preempts any raw position there.

### D18/D19 minority exclusion, with literal adjacent swap

Suppose an actual \(g\) has complete mask 18 or 19. It is above c, incomparable with u,v, and minimal in \(B=P\setminus\{a,b,u,v,c\}\). The original head count gives
\[
\delta(ba)\ \ge\ 3e(B+\{u,v\})-2e(B+\{c\}),
\]
where \(e\) counts extensions of the indicated actual induced set. For b first, the true prefixes ba,bca give the lower count; any other b-first prefixes help the inequality. For a first, before b only u,v can be inserted since all exterior points follow b and the other marked successors require b. Thus equality here is not required before true a-support is proved. The true contribution on one held \(B\)-word is \(3(UV+\min(U,V))-2H\), with real gap counts U,V,H for u,v,c including zero and both legitimate labeled orders for a tie of u,v.

Hold a true \(B-g\) word. Let L count the labels preceding the first actual c-successor (terminal if none), j be the true v-cutoff, and q be the last g-restoration gap. The fixed c-incomparables \(a,u,v,r,s,d,w\) give \(L\le6\); \(g\parallel u,v\) gives \(q\le7\). Every actual successor of g follows c, so \(q\ge L\) and all gaps \(0,\dots,q\) are legal. The same genuine slot count as the linked D18/D19 argument gives the lower bound
\[
16+(4-2L)q+L(L-1)+(6+3q)j+3\min(j,q). \tag{1}
\]
In detail, gap zero supplies at least \(16+6j\) because both true head cutoffs increase there; each positive gap p contributes at least \(4+3j+3[p\le j]-2\min(L,p)\). Their exact sum is (1). For \(L=0,1,2,3\) its adverse bound at \(j=0\) is already positive (respectively at least 16,16,18,8).

For \(4\le L\le6\), group the true retained words by the **actual first L labels as a set** and the entire identical suffix. All possible prefix names other than r,s follow r by the first canonical gate. Thus any s-first prefix has r immediately second. Swap the two adjacent truly incomparable labels to inject into r-first words of the same group, without changing the genuine prefix set or suffix. A r-first word has \(j\ge1\) because \(r\parallel v\). The true mean of j in this group is therefore at least \(1/2\). The first g-successor, if one exists, is in the identical c-successor suffix; the true q (including terminal sentinel) is consequently constant, so every member has the same true number of g restorations. Average (1), drop its nonnegative last term, lower the mean to \(1/2\), then use adverse \(q=7\). The strict lower bounds for \(L=4,5,6\) are \(27/2,15/2,7/2\). The actual groups are disjoint. Summing contradicts strict b-minority.

Now if some exterior misses a, choose a minimal such exterior. It must be above c (it cannot be above r) and no exterior predecessor can precede it while missing a by minimality. Its only complete predecessors are b,c, so it is exact D18, impossible. Thus all exterior points follow a. If a real blocker \(u<z\) misses both v,r, choose an actual minimal exterior at or below it. The first support gate forces it above c, and its true full downset is contained in \(\{a,b,u,c\}\). It has mask 19 or 23. D19 is excluded; hence there is an actual D23 anchor \(x\), chosen once from P. No uniqueness of x is assumed.

### The D23 anchor and the only removed shuffles

Keep the fixed bank \(F=\delta(v\prec u)+4\delta(b\prec a)\) of the linked native mother theorem. Its critical condition is at most one exterior point other than x,d that misses **both** s,c, and that point if present follows d. Suppose two such points y,z exist. The seven already named c-incomparables use all other places, so after deleting \(a,b,u,v,c,x\), the complete set not above c is the actual A-group \(\{r,d,y,z\}\) with \(r<d<y,z\), and the B-chain \(s<w\). Here \(d<y,z\) follows from the second canonical gate. The only cross edge at equality 111 is \(r<w\). Indeed, w's complete mask places neither d nor y,z below it; the true nine-point ideal prevents an exterior predecessor entering w or s; and neither y nor z follows s. No other A/B incidences are changed from the linked argument.

Fix the two literal prefix subwords and **the whole actual suffix** starting at the first c-successor. Legal interleavings of the prefix subwords all have this suffix. If w is not in the prefix no shuffle is removed. If it is, r is also present; the extra edge excludes exactly the shuffles with \(w\prec r\). Such a shuffle necessarily starts with s,w before its first A-name r, so every removed shuffle has actual v-cutoff \(j=0\). Consequently the mean of j cannot decrease under the removal. Grouping counts literal retained words once; every x successor lies in the fixed c-suffix, so x's last true restoration slot q (including sentinel) and all earlier restoration availability are common within the group. No weight from an unrelated suffix is used.

Write A,B for the actual two prefix lengths, \(L=A+B\). For \(B>0\) the old unrestricted shuffle lower mean is
\[
e_0=\frac{A}{A+B}+\frac{A(A-1)}{(A+B)(A+B-1)}
\]
with the second term zero when appropriate, because the first two A-names r,d miss v. The same lower mean holds after the true cross-edge deletion by the preceding zero-cutoff observation. The linked argument gives the true group bound
\[
(L+1)(4+3e-L)+3(e+1)+(8-L)\min(0,4+3e-2L).
\]
Indeed early x-restorations take all L+1 initial slots; the number of later slots is fixed within this actual group and at most \(8-L\), so the negative part is applied **after** the literal average. The expression is increasing in e. For \(B=2\), the inherited bound is \(A^2-13A+9+30e_0\ge5\) on \(0\le A\le4\). For \(B=1\), the \(A=0,1,2\) cases have strictly positive early supply and nonnegative late term; the \(A=3,4\) bound \(A^2-15A+23+30e_0>0\) gives strictness. For \(B=0\), the literal v cutoff obeys \(j\ge\min(2,A)\), and \(4+3\min(2,A)-2A>0\). These are the same signed native mother theorem estimates, now within the actual restricted shuffle domain. Thus two such y,z contradict strict b-minority.

The final common F calculation from the linked paper requires only this at-most-one missing-c exception above d and the true chain-count bound \(T(j,\ell)\le4\ell\) for \(j=C_v,\ell=C_s\). That bound is unchanged: v's real incomparables \(b,u,c,r,x,d\) give \(j\le5\), and s's real \(c,r,x,d\) give \(\ell\le7\). If \(j\le4\) it is immediate; if \(j=5\), \(T(j,\ell)=5\ell-10\le4\ell\). The genuine w still follows both v and s. All hypotheses of the F restoration now hold, so
\[
F\ge36\,|\mathcal L(E\setminus\{x\})|>0,
\]
where E is the actual exterior of the seven-point core. Strict b-minority implies \(\delta(v\prec u)>0\), which rules out the designated original strict \(u\prec v\). This is a conclusion on the original law, not a majority assumption inside any held class.

### No-blocker branch and source boundary

Without a true blocker, \(D(u)=D(v)=\{a\}\) and \(U(u)\setminus U(v)\subseteq \{r\}\cup U(r)\). For each true word \(u\prec v\prec r\), exchange those same physical u,v positions. Any u-successor that is not a v-successor follows r or is r, so the later u crosses no true private successor. The exchange is legal and injective. Since \(u<_P r\), the partition into \(u\prec v\prec r,\ r\prec v,\ v\prec u\) yields \(2\delta(v\prec u)+\delta(r\prec v)\ge0\) for the fixed reversals of precisely the stipulated \(u\prec_T v\prec_T r\). This closes the original mathematical scope without claiming a single fixed inverse necessarily wins across both structural branches.

This statement specifies the complete mathematical continuation class; exact original-reference and prior-grade reconciliation is separate.
