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
