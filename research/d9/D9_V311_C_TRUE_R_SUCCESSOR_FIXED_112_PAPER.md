# A common first-successor proof for the 1:1:2 C bank

## Statement and true hypotheses

Let (P) have maximum incomparability degree at most nine. The true marked ideal ((a,b,u,v,c,r)) has strict predecessor masks ((0,0,1,1,2,3)): (a,b) are the two minima, (D(u)=D(v)={a}), (D(c)={b}), (D(r)={a,b}), with complete strict predecessor sets understood. Consider the fixed score
$$
s=3([v<u]+[c<v]+2[r<c])-4
$$
on original linear extensions. Every actual exterior label is above a, and also either above (c), above (r), or above (v) and at least one of (b,u). There is one fixed real exterior label (E) whose complete predecessor set consists of (a,b,r) and an arbitrary subset of (u,v), and no other predecessor. Then the total signed count over all original extensions is strictly positive. There is no ambient width hypothesis in the signed-count proof once these true conditions hold.

This describes the seven frozen C references in the source note; the original score and the original comparison directions are unchanged.

## True early anchors and exact slot coefficients

Fix a genuine total order of all exterior labels, and retain the genuine positions 0 (before the first exterior) and 1,2,... (after successive exterior labels). For each retained marked label (i), its latest legal late slot is the number of exterior labels before its actual first exterior successor, or the total exterior size if none. There are no exterior predecessors of a marked label, because the six form a true ideal. Thus no other lower cutoff than 0 is added. A weakly increasing tuple of slots for a fixed ordered suffix of distinct labels gives exactly one extension; actual ties keep the specified labelled order. Integers (u,v,c,r,b) used as slot quantities below denote these late caps, not replacements for actual labels. Core incomparable counts give (u,v,c≤5, r≤6). Indeed (u,v) each miss four marked labels, (c) misses (a,u,v,r), and (r) misses (u,v,c).

Whenever (s<0), one has (c<r), since the single hit (r<c) would already contribute 6 before the threshold 4. So we can restrict to all completions in which one of the following genuine sets (K) is initial (all its marks in slot 0). Any omitted completion is nonnegative. Give priority to the first applicable condition in the following order:
- If the first exterior is above (r), take (K=51={a,b,c,r}). Only (c) is a potentially added requirement, justified for every negative word by (c<r).
- Else if it is above (c), take (K=19={a,b,c}). The source support ensures it also succeeds (a), and it succeeds (b) because (b<c).
- Else if it is above (v,b), take (K=11={a,b,v}).
- Else it is above (v,u), and take (K=13={a,u,v}).
In the three latter gates the corresponding mask is itself required before the actual first exterior. If that exterior has further actual ancestors, those caps are zero too; nothing forces an illegal slot assignment.

For a late suffix (J) in its true labelled order, sum (s) over all possible early labelled orders. The following are the fixed coefficients by suffix (unlisted late orders are illegal). Write (W(ij)) for the true count of weak **positive** slots for ordered suffix (ij), and likewise for triples. Each displayed coefficient multiplies this true count, without independently taking signs.

| K | Empty | Single marks | Two late marks | Three late marks |
|---|---:|---|---|---|
|11|116|u:50, c:63, r:−23|uc:25, cu:25, ur:3, ru:3, cr:−20, rc:28|ucr,cur,cru:−3 each; urc,ruc,rcu:15 each|
|13|116|c:63, r:−23|cr:−20, rc:28|bcr:−5, brc:7|
|19|116|u:50, v:26, r:−23|uv:7, vu:22, ur:3, ru:3, vr:−6, rv:−6|uvr,urv,ruv:−3 each; vur,vru,rvu:6 each|
|51|116|u:50, v:26|uv:7, vu:22|none|

For direct paper reproduction of these small fixed core coefficients, let (Z(I)) count true orders of the ideal (I), and (H(I)) be their total weighted hits on the three original arcs. Start at ((Z,H)(∅)=(1,0)). If (j) is a maximal element of (I), add
\[
\bigl(Z(I\setminus\{j\}),\, H(I\setminus\{j\})+
Z(I\setminus\{j\})\sum_{i\in I\setminus\{j\}}w_{ij}\bigr).
\]
where the only nonzero directed (w_{ij}) are (w_{vu}=w_{cv}=1, w_{rc}=2). For a fixed late suffix (J) of complement of an ideal (I), let (w_*) be the weighted hits within (J) and from (I) to (J). Its coefficient is (3H(I)+(3w_*-4)Z(I)). For the empty suffix (Z=70,H=132), giving 116. This is arithmetic on one fixed six-label core, not a sign scan over true exterior cutoffs. The sign proof below uses common slot inequalities for every actual vector.

## Uniform bounds on each real slot pool

For two caps (i,j), (W(ij)+W(ji)=ij+min(i,j)); if (i≤ j), (W(ji)=\binom{i+1}{2}) and (W(ij)=\binom{i+1}{2}+i(j-i)). This includes both labelled orders at an equal slot.

### Anchor 11

First drop the terms involving (u) as a group, not one by one. If the order of (c,r) is (c<r), with (u) placed anywhere in the true late word, each pair of slots for (c,r) has (u) base choices and up to one extra choice for each tie with (c) or (r). Thus all negatively priced triples number at most (uW(cr)+u(c+r)). The at-least (50u+25uc+3ur) from the single and pair terms pays that debit: the difference is at least
(u[50+(25-3r-3)c]≥0)
using (W(cr)≤ cr) and (r≤6). The remaining positive triples are not used. Consequently the anchor-11 score is at least
$$
B(c,r)=116+63c-23r-20W(cr)+28W(rc).
$$
If (c≥ r) this is at least (116-23r). If (c≤ r) it equals (116-23r+24c^2+(67-20r)c). For integer (c≥1) its part beyond (116-23r) is at least its value at (c=1): subtract that value to obtain ((c-1)[24(c+1)+67-20r]≥0). Include (c=0) separately. Only the fixed scalar function (116-23r+min(0,91-20r)) is needed.

### Anchor 13

The common two-child part is again (B(c,r)). If (c≥ r), the b-triple term is nonnegative because every bcr placement can swap c,r slots into a brc placement and b remains first; the latter has coefficient +7 rather than −5. If (c≤ r), its exact sum for the **actual** b cap is
$$
T_b=\sum_{i=1}^c min(i,b)\,[2(c-i+1)-5(r-c)].
$$
Indeed when c is before r its cap truncates the c slot at (i≤ c) and permits (r-i+1) r slots, while the symmetric common part gives (c-i+1) choices in the reverse order. The increments (T_{b+1}-T_b=(c-b)(c-b+1-5(r-c))) for (b<c) change sign from positive to negative at most once; above c the value is unchanged. Thus (T_b≥min(0,T_c)), regardless of its actual value. In the (T_c) branch, (B(c,r)+T_c-(116-23r)) is (c) times
$$
F(c,r)=63+4(c+1)+(c+1)(c+2)/3-(r-c)(20+\tfrac52(c+1)).
$$
For (r≤6) this bracket increases in (c≥1): its derivative is (4+(2c+3)/3+20+(5/2)(c+1)-(5/2)(r-c)>0). For (r≤3) it is positive at (c=1). For (r=4) only (c=1) can contribute negatively ((-2)); for (r=5) only (c=1,2) can ((-27,-7)); for (r=6) only (c=1,2,3) can ((-52,-62,-13)). These are evaluations of one monotone scalar formula everywhere after bounding the true b dependence. Combining with the (T_b≥0) branch gives the listed bound below; no actual b cap is replaced by an independent weight.

### Anchor 19

Drop the (u)-involving terms as a group. The three negatively priced triples have (u<v). At most (r+2) ordered r insertions, counting both possible ties, extend a true (uv) pair. Its negative cost is therefore at most (3(r+2)W(uv)). For (v,r≥1), the surplus of the single and pair terms is at least
(50u+22W(vu)+3ur+(1-3r)W(uv) ≥ u(77-12r) ≥ 0),
using (W(vu)≥ u, W(uv)≤ uv≤5u). If (v=0) or (r=0), there is no such triple and the claim holds directly. Hence the anchor-19 score is at least
$$
116-23r+26v-6(vr+min(v,r)).
$$
The last correction is at least ((20-6r)v) when (r≤3); for (r=4) it is at least (-16), and for (r=5,6) it is respectively at least (-50,-80) using (v≤5). For anchor 51 every displayed coefficient is nonnegative and the constant is 116.

For reference these analytic bounds, evaluated only as functions of the single true (r)-cap, are:

| r | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|---:|
| K11 |116|93|70|47|24|−8|−51|
| K13 |116|93|70|47|22|−26|−84|
| K19 |116|93|70|47|8|−49|−102|

## A single real restoration family pays all remaining debt

Delete the one fixed actual (E) from the exterior word and hold the remaining actual exterior order. (E) has no exterior strict predecessors, so its true reinsertions are exactly (t=0,1,…,T), where (t) is the number of exterior labels before (E). The cap follows its first exterior successor or terminal condition; no later slot is presumed real. For every true retained word, all labels before (E) are incomparable to it, so (T≤8) because (E) also misses the marked (c). If (T=8) then (E) sees both (u,v) (and hence its strict predecessor mask is 47); otherwise an additional marked miss would contradict degree nine. Different retained words give disjoint restoration families.

At (t=0), use (K=51) with score at least 116. If (t≥1), the first retained exterior has one fixed support type, so the anchor is unchanged thereafter. Let (r_0) be the number of retained exterior labels before the first true (r) successor, or the retained size if none. Since (E) is a true (r) successor, the actual restored late r-cap is exactly (min(t,r_0)), at most six by the original true degree cap. The same rule holds for (v) whenever (E) sees (v). Thus apply one row of the table to the initial prefix, not each later word in isolation.

For K11 and K13, the worst possible full prefixes through (t=8) have balance at least 189 and 70 respectively, using the entries at (min(t,6)); every shorter prefix is positive since the entries first are positive then negative. K51 requires no repayment. For K19 every prefix through 7 has balance at least 81 once negatives begin, with earlier prefixes directly positive. Through 8, the rough full lower bound is (-21), but only (r₀≥6) can need this repair: for (r₀≤5) the lower bound is at least 138. In the only remaining case (T=8), (E) sees (v) as just proved, so the actual v-cap is (min(t,v_0)) for the fixed true (v_0) of the retained order. If (v_0=0), the v correction vanishes and the balance is positive. If (v_0≥1), at (t=1,2,3) the correction to the rough table is at least (14,8,2), since (r=t, v≥1) and the previously discarded correction is at least ((20-6r)v). Their sum 24 pays (-21) and leaves at least (3). This spends only the actual t-bundle for the same retained exterior order, with every eligible exact anchored marked completion counted only once.

Every restoration family therefore contributes strictly positively, after omitting only original nonnegative completions. This proves the fixed full-law comparison and replaces the old tensor Bernstein sign guard on this entire native gate. No cutoff-profile sign check was used.

## Source scope (separate from the mathematical proof)

The true initial core and exact external label are precisely those independently recovered for V311 (C): phase/mode (0/0), cid61,62,69,71,72,78,80, all r2 and literal 01234567, native ordinals 228,230,244,248,250,261,265. Raw seventh/eighth mask pairs: (11,43),(11,47),(13,35),(13,43),(13,47),(15,39),(15,47). Use physical raw eighth label as (E), not a successor chosen from each extension. The independent source receipt gives the whole outside support condition by original lexicographic preemption and the exact all-alias joins. Independent mathematical review verified the genuine (E)-restoration families, the (K=51) anchor, the nested true upper caps and the strict worst-case margin (3). Exact native joins were independently checked in both widths.
