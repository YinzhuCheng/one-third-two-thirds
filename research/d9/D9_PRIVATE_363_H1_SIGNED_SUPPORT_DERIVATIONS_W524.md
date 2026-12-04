# First-hole derivations for the original #363 two-hit score

These are the signed calculations for the fixed, genuine first-hole support cases. All use the marked label order (a,b,u,v,c,x,p,q), original unit comparisons [u<b]+[c<x], and one actual exterior order E at a time. The general support classification is in the companion proof. A signed raw is 3(H_ub+H_cx)−2N. No other original record is replaced.

## W514: #363, one real first c-hole that waits exactly a,b in the marked ideal

### Remove and restore the same real first hole, not a resampling of E

Fix a complete true exterior order E with h_c=1 and e as specified. Its remaining E' either starts above c or is empty. Q+e is a true ideal since a hypothetical predecessor outside Q of e would have to precede e in actual E. No old marked point can require e because Q is an ideal. e is thus genuinely incomparable with u,v,x,p,q,c and its only actual predecessors are a,b. Its early placement is required by the original E chronology, not by an artificial comparison with E'.

Temporarily delete b,c,e from the real word. Fix the whole remaining word including every actual E' point and every actual marked point. In the first true gap before E' (or end), let k be the number of its retained marks, with a first. Place the real e after any i of these k marks for \(i=1,\ldots,k\): e must occur before E' first and needs a, and all its actual outside successors remain after it. Once e is inserted, b must use a slot at most i, and restores with c according to \(0≤i_b≤i_c≤k+1,\ i_b≤i\). These are exactly the original restorations including genuine b<e. No reduced word is reweighted equally: its restoration counts are the sums over these actual e-slots.

If x is late relative to first E', c<x is certain in all original restorations and the raw original bank is positive. Otherwise u is early too. Write r,s for their left-to-right ranks in the k-mark base gap, so \(2≤r<s≤k≤6\). Over all true restorations of this fixed base word:
\[
\begin{aligned}
 N(k)&=\sum_{i=1}^{k}\left[(i+1)(k+2)-\frac{i(i+1)}2\right]
      =\frac{k(k+2)(k+4)}3,\\
 U(k,r)&=N_{u<b}
       =\sum_{j=r}^{k}(k-j+1)(k+2-j)
       =\frac{L(L+1)(L+2)}3,\qquad L=k-r+1,\\
 X(k,s)&=N_{c<x}
       =\frac{(s-1)(s+1)(s+3)}3
        +(k-s+1)\frac{s(s+1)}2 .
\end{aligned}
\]
For U, b's slot j≥r can be used exactly when e's base slot i≥j, and then c has k+2−j positions. For X, if e slot i<s, then x shifts to rank s+1 and \(N_{c<x}=(i+1)(s+1)-i(i+1)/2\); if i≥s, x remains at rank s and \(N_{c<x}=s(s+1)/2\). This splits into the two exact terms for X. All counts include actual simultaneous slot order b,c; the two directional events may overlap and are counted with their original separate weights.

### Only one possible debt and its true same-E donor

The group raw is \(3(U+X)-2N\). At fixed k,r it is strictly increasing in s. This follows directly because for every e insertion the actual shifted x rank \(s+[s>i]\) is nondecreasing with s, and for i=k it strictly increases with a strictly positive b-slot weight. Thus it suffices to use s=r+1. The resulting exact short rank polynomial values (not a sweep over outside profiles) are:
 
| k | r increasing from 2 through k−1 |
|---:|---|
| 3 | 20 |
| 4 | 16, 31 |
| 5 | 12, 15, 51 |
| 6 | 10, **−5**, 22, 82 |

In the sole possible debt k=6,r=3,s=4, all original reduced marks are early. The only possible base word is \(a,v,u,x,p,q\): the second mark prior to u cannot be x,p,q, all of which truly need u, and the last two must be p,q in their true order. Move u to the true earlier slot by swapping it with the adjacent incomparable v. The donor base word \(a,u,v,x,p,q\) has the exact same real first-gap set and complete outside suffix. It is truly legal because the marked requirements of p,q and x still hold, and all these marked labels are still before E' first. Every original e,b,c restoration of this donor is counted by the same marks, but with (r,s)=(2,4). Its actual raw is +85. The debtor has N=160, hits (40,65), and the donor N=160, hits (70,65). They are disjoint named reduced-word classes, uniquely identified within the fixed exterior; no otherwise negative class uses this donor. Their combined raw is +80. The other classes retain their own original nonnegative score. Thus the actual bank signs every fixed E within this precisely scoped first-hole regime.

### Real controls and what the earlier −9 means

Use actual masks (0,0,1,1,2,5,13,77,3,511) on (a,b,u,v,c,x,p,q,e,U). e needs precisely a,b, truly misses c, and U follows all earlier actual labels. The only real original exterior order is e,U and h_c=1. The single reduced word \(a,e,u,x,v,p,q\), retaining e but not b,c, has N=15, original hits (0,7), raw −9. It belongs to the base word \(a,u,x,v,p,q\), and summing that base word's true e-slots already gives N=160, hits (70,40), raw +10. However another real base word \(a,v,u,x,p,q\) still has raw −5 across all e slots and genuinely needs the adjacent-u donor above. This demonstrates both levels of compensation without using a synthetic rank word. The entire parent has N=1120, hits (400,610), raw +790, and b starts in 336 words. Its actual width is 4 (antichain c,v,x,e and cover (a,u,x),(b,c,U),(v,p,q),(e)); maximum incomparable degree at most nine.

The hypothesis e's marked predecessor set is **exactly** {a,b} is used to make every e insertion after a legitimate and to match the true original b cutoff. Additional true e dependencies or a first hole not requiring b are not graded here.

## W515: original #363, one true first c-hole with marked predecessors exactly {a,b,u}

### Actual first-gap restoration with the u-gated hole

Fix any actual complete exterior order E with h_c=1 and whose first actual c-incomparable e has true marked predecessors exactly {a,b,u}. Its remaining E' is either empty or begins with a true successor of c. Since e is the first exterior label, no exterior label can be its actual predecessor; Q+e is a genuine ideal. The condition that e precedes E' is part of the original fixed E, not an artificial comparability claim. e is incomparable with c,v,x,p,q, and no marked point waits for e because Q is an ideal.

Temporarily delete b,c,e, fixing the entire remaining word including the true E' and all retained marked labels. Let k≤6 be the number of retained marked points before first E' (or end), with a necessarily first. In this actual gap, b,c,e must be restored. If x is late then c<x is certain and the original raw is positive. Otherwise u is early and has true rank r, while x has rank s, with \(2≤r<s≤k\). The u requirement of e restricts e exactly to slots after i base marks with \(i=r,\ldots,k\). Once it is put there, legal restorations are \(0≤i_b≤i_c≤k+1,\ i_b≤i\), since b<e. Outside conditions are unchanged, and no other earlier marked point needs b. This counts original restored words (including coincident slots) without treating the e placements or reduced words as equally weighted.

At fixed i, let \(N_i\) be the number of restorations, \(U_i\) the actual u<b hits, and \(X_i\) the c<x hits. For the signed score in this source larger s can only help: u's rank is r since e follows u, while the shifted x rank \(s+[s>i]\) grows monotonically, and more slots preceding x only add c<x hits. Hence use s=r+1 for the lower bound. Put \(L=k-r+1\ge2\). The summed exact weighted quantities at s=r+1 are:
\[
\begin{aligned}
 U&=\sum_{i=r}^k\sum_{j=r}^i(k+2-j)=\frac{L(L+1)(L+2)}3,\\
 N&=U+L\left[r(k+2)-\frac{r(r-1)}2\right],\\
 X&= L\binom{r+2}{2}+(r+1).
\end{aligned}
\]
Indeed for each i, \(N_i=\sum_{j=0}^{i}(k+2-j)\) by choosing b's slot first. The u<b hits use exactly j≥r; the omitted j=0..r−1 contribution is independent of i. For c<x, when i≥r+1, x remains at rank r+1 and all its c-hit restoration counts sum to \(\binom{r+2}{2}\). When i=r, e is actually inserted between adjacent u,x and x moves one rank later. That extra real c slot permits exactly r+1 b slots, giving the extra term. In particular the e-after-u true positions are kept separate from the e-before-u positions that were legal in the different {a,b} gate.

### A single cubic rank bound, no cross-word donors

The original signed total \(3(U+X)-2N\) over the whole true e-position family is at least
\[
 \frac{L(L+1)(L+2)}3+\frac L2(r^2+3r+6-4rL)+3(r+1).
\]
Indeed substitute the three exact counts at s=r+1 and note k=r+L−1. Here r≥2, L≥2, and r+L≤7. For L=2 the expression is \((r-1)^2+16≥17\). For L=3 it is \(32+\tfrac32r(r-7)≥14\) on integer r. For L=4, r=2 or 3, and the expression \(55+2r^2-23r\) is 17 or **4**. For L=5, r=2 and it is 19. Thus **every** fixed true base word is positive after restoring all its genuine e positions; no exchange with a different base word or exterior tape is needed. This signs all actual original E in this chosen h1 gate, including the case E' empty. The other original h1 root gates are not inferred.

### Real attainability, including an individual negative e-position

Use true masks (0,0,1,1,2,5,13,77,7,511) on (a,b,u,v,c,x,p,q,e,U). The only original E order is e,U with h_c=1; e truly requires a,b,u, misses c and v, and U follows every original marked point and e. Width 4 (antichain v,c,x,e; four chains (a,u,x),(b,c,U),(v,p,q),(e)), maximum incomparable degree at most nine. The genuine reduced base word a,v,u,x,p,q has k=6,r=3,s=4. Its four true e positions yield respectively N=26,30,33,35, original direction counts (5,14),(9,10),(12,10),(14,10), and raw +5,−3,0,+2. Their total N=124, hits (40,44), raw **+4** attains the proved lower bound; retaining only one literal e position would wrongly demand positivity at −3. Direct labeled original full count is N=952, hits (400,492), raw +772, b first 256<N/3. The example is a real same-E check and not a replacement for the cubic proof.

## W516: #363, one real first c-hole with actual marked predecessors exactly {a,b,v}

### True first hole and exact rank counts

Fix complete original exterior order E with h_c=1 and first actual c-incomparable e having exactly {a,b,v} as its marked predecessor set. E' is empty or actually begins with a successor of c; later E' points need not all be comparable with c. Q+e is an actual ideal, since e is first in the original exterior order. e is genuinely incomparable with u,x,p,q,c. Its real position is before the remaining E' as already prescribed by the fixed E, not by artificially adding marked dependencies.

Remove b,c,e temporarily, retaining the entire actual E' and every original marked label. Let k≤6 be the number of retained marks in the true first gap, a first. If x is late then c<x holds in every original restoration. Otherwise u,x,v are all early (v is needed by the early e), with actual ranks r,s,t. e can go exactly after i of the k base marks, with i=t..k, followed by the true b,c restoration constraints \(0≤i_b≤i_c≤k+1,\ i_b≤i\). Let \(N_i\) be the genuine restorations and \(U_i,X_i\) the two original hits. Then
\[
N_i=\sum_{j=0}^{i}(k+2-j),\qquad
U_i=\sum_{j=r+[r>i]}^i(k+2-j),\qquad
X_i=G_i(s+[s>i]),
\]
where \(G_i(s')=\sum_{j<s'}(\min(i,j)+1)\). Empty sums are zero. The whole true base word has original score \(\sum_{i=t}^k(3(U_i+X_i)-2N_i)\), with no discard of either actual e placements or original b,c choices. At fixed k,r,t this score cannot decrease as s increases.

### Actual leaf order reduces to one small debt

If u precedes v then r=2: no original marked x,p,q can precede u. There are two possible rank shapes:

- If v precedes x, t=3 because both p,q need v too. Use s=4 as lower bound. At i=3, e shifts x to rank5; \(X_3=14\), \(U_3=N_3-(2k+3)\) and \(N_3=4k+2\), so the raw lower is \(35-2k≥23\). For i≥4, \(X_i≥10\), \(U_i=N_i-(2k+3)\), and \(N_i≥N_4=5k\), so raw ≥\(21-k≥15\).
- If x precedes v then exactly r=2,s=3,t=4 (p,q cannot occur before v). With i≥4, \(X_i=6\) and the same U,N bounds give raw ≥\(9-k≥3\).

If v precedes u, the original reduced prefix must be a,v,u, giving t=2,r=3 and s≥4. At s=4 the complete e-group counts exactly
\[
 N=\frac{k(k+2)(k+4)}3-(2k+3),\quad
 U=\frac{(k-2)(k-1)k}3,\quad X=10k-4 .
\]
Indeed k(k+2)(k+4)/3 is the sum of \(N_i\) over 1..k; the removed illegal i=1 term is \(2k+3\). The b slot in a u-hit starts at 3, giving U. The c-hit terms at i=2,3 are 12 and 14, and each remaining i≥4 contributes 10. Thus its signed raw is \((k^3-21k^2+92k-18)/3\), giving 26,14,−2 for k=4,5,6. If s>4, at least the true i=k slot strictly improves X by a positive integer, which more than covers −2.

The sole possible deficit is therefore k=6,r=3,s=4 with reduced word \(a,v,u,x,p,q\). The true donor swaps the adjacent incomparable leaves into \(a,u,v,x,p,q\), fixing all early labels and the full actual E' suffix; all p/q prerequisites still hold. Its actual e placements now start at i=3, **not** the old i=2: the donor must wait for the new actual v rank, and the proof counts exactly its own four available e positions. The original source totals N=145, hits (40,56), raw −2; the donor has N=124, hits (64,44), raw +76. They are distinct original base-word groups, uniquely paired in their original exterior, and no other negative group uses this donor. Their actual combined +74 signs the only debt. Hence all original h1 fibres with the exact {a,b,v} gate are signed. No e transfer that pretends e also needs u is used.

### Physical minimal debt and legal donor

Actual masks (0,0,1,1,2,5,13,77,11,511) on (a,b,u,v,c,x,p,q,e,U). e genuinely needs a,b,v but not u (for example actual order a,b,v,e,u,x,p,q,c,U is legal); U follows all original labels and e. Thus the real E is e,U, h_c=1, and the key x,roof constraints remain original. Width 4 (true antichain c,x,p,e; four chains (a,u,x),(b,c,U),(v,p,q),(e)), maximum degree ≤9. Direct original labeled count is N=905, hits (365,477), raw +716, b first 240<N/3. The two actual base-word groups have the stated distinct restoration counts 145 and 124, confirming that the donor is not an equal-weight swap. This is neither a general h1 argument nor a conjecture counterexample.

## W517: original #363 with one real first c-hole and no genuine b requirement

### Structural gate, all actual e dependencies retained

Fix a complete true exterior order E with h_c=1, first point e incomparable with c, and b not a predecessor of e. Thus e also misses b (b is minimal). E' is empty or starts with the actual first successor of c. Since e is the first point outside Q in E, Q+e is an actual ideal. e is retained in its actual relative position when fixing a reduced word. We merely use the original requirement that e precedes all of E'; we do not replace any of e's true marked gates by an assumed release after a alone.

Under the true source root entry, e must require a and at least one of u,v if not b. Its complete genuine marked predecessor options are exactly the downward-closed masks obtained as follows:
- If it needs u but not v: {a,u}, with x optionally present (masks 5 or 37).
- If it needs v but not u: {a,v} (mask 9).
- If it needs both: start with {a,u,v}, independently optionally include x, and optionally include the roof ideal ∅, {p}, or {p,q} (masks 13,45,77,109,205,237).
This is a structural partition of genuine support, not a count of proof cases. No outcome here assumes that e misses x or either roof. The argument in fact only needs it not to await b, while preserving all other relative order restrictions.

### True pointwise quadratic without a donor

Remove only b,c, retaining e and every other actual label in the reduced word, including the complete true E'. Let k≤7 be the number of retained labels in its first true gap (six old labels other than b,c, plus e). a is first because all remaining marked labels genuinely require a. Since c precedes first E' when it exists, both b,c must be restored before it. Neither any old retained marked point nor e actually needs b. Thus the genuine restoration pairs are precisely \(0≤i_b≤i_c≤k\) with b,c in that order if tied, and total \(N=\binom{k+2}{2}\). In particular it is allowed to restore b **after e**, in marked words that admit such a slot; imposing a fake cutoff at e would change the original mass.

If x is outside the initial real gap, c<x holds pointwise. Otherwise u must be early, and if their true ranks are r,s then \(2≤r<s≤k≤7\). The original directional counts on this exact reduced word are
\[
 U=\binom{k-r+2}{2},\qquad X=\binom{s+1}{2},
\]
by summing over the actual b slots at or after u and the c slots before x respectively. The two original terms need not be disjoint. Since s≥r+1,
\[
3(U+X)-2N\ \ge\ \frac{(k+2)(8-k)}4+3(r-k/2)^2 .
\]
This is just the sum of the two exact binomial lower counts after completing the square. For k≤6 the bound is ≥4; at k=7 the rank r is integer, so the first term 9/4 and the second at least 3/4 give **3**. Thus each actual reduced word is signed itself, without even pooling different e positions. Summing the literal restoration counts proves this whole b-free h1 gate family.

### Physical min +3 for an e that waits for v but not b or u

Consider actual masks (0,0,1,1,2,5,13,77,9,511) on (a,b,u,v,c,x,p,q,e,U). e truly needs a,v only; U follows all named earlier points. This is genuine h_c=1 with original exterior e,U. The reduced first-gap word a,v,u,x,p,q,e has k=7,r=3,s=4, N=36 and actual hits (15,10), giving raw +3 exactly. For contrast, a,v,e,b,u,x,p,q,c,U is a legal word, putting e before b and u even though it requires v. Thus e had no hidden b or u dependency. The original total is N=1080, hits (525,526), raw +993, b first 240<N/3. Width4 (antichain b,x,p,e and chain cover (a,u,x),(b,c,U),(v,p,q),(e)), maximum incomparable degree ≤9. The full parent and the thin +3 subgroup are controls, not substitutions for the uniform original rank argument above.

## W518: #363 original two-hit bank, first true c-hole needs exactly a,b,u,v



### Retain both real leaf gates through the first gap

Fix any complete actual exterior E with h_c=1 where the first actual c-incomparable e has marked strict predecessor set precisely {a,b,u,v}. After e, E' begins with a true c-successor or ends; later E' may contain additional c-incomparables. e has no possible exterior predecessor because it is first in E. Thus Q+e is a genuine ideal. e genuinely misses x,p,q,c. Its placement before E' first is actual conditioning, not an extra comparability in the ambient P.

Delete b,c,e temporarily, fixing the complete actual remaining word including E'. Let k≤6 be the count of original retained marks in the first actual gap. Both u,v must be early because e is, and a is first. If x is late then c<x holds in all true restorations. Otherwise write their original marked ranks as r=rank(u), t=rank(v), s=rank(x). e may go only after i base marks with i=max(r,t),...,k, since it actually requires both leaves. Restore b,c by their true positions \(0≤i_b≤i_c≤k+1,\ i_b≤i\). No other marked point in the gap awaits b. At each real i the original counts are
\[
 N_i=\sum_{j=0}^i(k+2-j),\qquad
 U_i=\sum_{j=r}^i(k+2-j),\qquad
 X_i=G_i(s+[s>i]),\quad G_i(d)=\sum_{j<d}(\min(i,j)+1).
\]
Here the u-hit starts at r because i≥r. All these are original labeled restoration multiplicities. Increasing s (with r,t,k fixed) never reduces X_i.

### A rank proof in each actual leaf order

**u before v.** Necessarily r=2. If v precedes x then t=3 and s≥4. At i=3 take the lower s=4, where \(X_i=14\), \(U_i=N_i-(2k+3)\) and \(N_3=4k+2\). Thus the original raw \(3(U_i+X_i)-2N_i\) is ≥35−2k≥23. For i≥4, \(X_i≥10\) and \(N_i≥N_4=5k\), giving raw at least \(21-k≥15\). If x precedes v then exactly r=2,s=3,t=4, since p,q both genuinely require v. The true e-positions now have i≥4, and \(X_i=6\), giving raw ≥\(9-k≥3\) in every such position. So both u-first rank shapes have positive complete original counts.

**v before u.** Since x and both roofs require u, the true base word begins a,v,u; thus t=2 and r=3. The initial legal e index is now i=3, not 2. Set s=4 for a lower bound. Put L=k−2 (the number of permitted e positions), with L=2,3,4 since x is early. Across the literal e-position family the two actual hit totals and denominator are
\[
 U=\frac{L(L+1)(L+2)}3,\quad
 N=U+L(3k+3),\quad
 X=10L+4 .
\]
Indeed the u-hit begins at b-slot 3; the omitted original b slots 0,1,2 contribute \((k+2)+(k+1)+k=3k+3\) each e-position. The actual e position directly after u shifts x by one rank and contributes 14 in X rather than 10. Consequently
\[
 3(U+X)-2N=\frac{L(L+1)(L+2)}3+12L-6L^2+12 ,
\]
which gives 20,14,4 for L=2,3,4. Any later x improves the true c-hit count. This signs every fixed base word in this actual leaf order without pooling across words.

The two actual leaf orders exhaust the scoped source gate. The proof keeps the physical e/u and e/v boundaries simultaneously, and only averages over literal whole original extension counts.

### Sharp positive control and a necessary warning on stronger e requirements

Use actual masks (0,0,1,1,2,5,13,77,15,511) on (a,b,u,v,c,x,p,q,e,U). e truly requires exactly a,b,u,v but not x,p,q; U follows all prior named points. The true exterior is e,U with h_c=1. For example a,b,v,u,e,x,p,q,c,U is a legal word with e before the supposedly optional x. Width 4 (c,x,p,e incomparable; chains (a,u,x),(b,c,U),(v,p,q),(e)), Δ≤9. The real base word a,v,u,x,p,q has restoration count N=124 and original hits (40,44), raw **+4**. Complete original parent: N=842, hits (365,432), raw +707, b-first 216<N/3.

The proof does not monotonically extend to arbitrary extra actual e prerequisites. In the same physical shape, using e's marked mask 47 instead of 15 adds the true predecessor x and no roof. In the base word a,v,u,x,p,q the genuine e boundary advances from i≥3 to i≥4; the restored true position scores go from (+5,−3,0,+2) to (−3,0,+2). Thus its whole pointwise base-word subtotal becomes −1. This is a physical obstruction to blindly preserving the present pointwise claim under a stronger e gate, not a bank counterexample nor a grading of that neighboring h1 sector (the actual full parent still has N=500, hits (239,180), raw +257). The original source counts are unchanged.

## W519: #363 true h_c=1, first-hole support exactly {a,b,u,v,x}

### Preserve the actual x requirement

Fix a complete real exterior E with h_c=1, first actual c-incomparable e with marked predecessors exactly {a,b,u,v,x}. Its remaining E' is empty or starts with a true successor of c. Q+e is an ideal, since an exterior predecessor of e would have to precede it in E. e really needs both leaves and x, but misses both roofs and c. Its relation to E' is the original exterior chronology, not an added relation in the full poset.

Delete b,c,e temporarily, retaining all other original labels, the true E' and the entire suffix. Early in the first true gap there must be a,u,v,x, because e must come before first E'. Let k≤6 be that base-gap length, r,t,s the ranks of u,v,x. The true positions for e start exactly after base rank \(m=\max(t,s)\) through k, since x needs u and e needs v. In each actual e position i, the original b,c restoration measure is precisely \(0≤i_b≤i_c≤k+1,\ i_b≤i\), with \(N_i=\sum_{j=0}^{i}(k+2-j)\). In particular i≥s and i≥t, so neither u nor x changes rank. The exact original counts are
\[
 U_i=N_i-T_r,\quad T_r=r(k+2)-r(r-1)/2,\qquad X_i=\binom{s+1}{2}.
\]
The b-before-e restriction is counted at its actual position; no old e-position before x is retained. The raw original bank \(3(U_i+X_i)-2N_i\) is therefore \(N_i-3T_r+3X_i\).

### Actual order signs and unique donor

If u precedes v then r=2. When v precedes x, s≥4 and i≥4. Hence \(N_i≥5k,\ T_2=2k+3,\ X_i≥10\), giving raw ≥\(21-k\). When x precedes v then s=3,t=4 (p,q truly await v), again i≥4, and \(X_i=6\), giving raw ≥\(9-k\). Both positive.

If v precedes u, the true base prefix is a,v,u so r=3,t=2. For s≥5 we have \(N_i≥N_5=6k-3,\ T_3=3k+3,\ X_i≥15\), hence raw ≥\(33-3k>0\). For s=4 the allowed actual i start at 4. At i=4 the original raw is exactly \(21-4k\), positive if k≤5; later i only increases \(N_i\). At k=6 the only possible debt is the true reduced word \(a,v,u,x,p,q\), with actual e-position scores at i=4,5,6 of \((-3,0,2)\) and aggregate −1.

Pair it with the genuine adjacent swap \(a,u,v,x,p,q\), fixing the complete exterior E and all real suffix information. In both words all six original retained marks are genuinely early. Swapping the incomparable leaves keeps every requirement: x still needs u, p and q still need both, and the true prerequisite set of e is present before each permitted i=4,5,6. Here x's rank stays 4 and is the stopping rank m for the e release. Thus the two groups have exactly the same e positions and b,c restorations, not merely equal abstract counts. The unique inverse swaps the leaves back; no other deficit uses this donor. Moving u to rank2 changes \(T_3\) to \(T_2\), a decrease by \(k=6\), with N_i and X_i unchanged. So donor raw in each actual i is the source raw plus 18, namely (15,18,20), total +53. The disjoint groups thus contribute −1+53=+52 in the same true E. All other groups were already nonnegative. This proves the original two unit directions in this exact genuine h1 gate.

### Physical realization of the −1 group

Actual masks (0,0,1,1,2,5,13,77,47,511) on (a,b,u,v,c,x,p,q,e,U). Its real exterior is e,U, h_c=1, and e genuinely needs a,b,u,v,x but misses c,p,q. U follows all earlier labels. Width 3 (chain cover (a,u,x,e),(b,c,U),(v,p,q) and actual antichain b,u,v), maximum degree ≤9. The source base group has N=98, hits (35,30), raw −1; the donor has N=98, hits (53,30), raw +53, as predicted by fixed x rank and earlier u rank. The original full parent has N=500, hits (239,180), raw +257, b first 120<N/3. The counts validate the new actual x release, not a pointwise extension of the previous gate and not a new ledger case.

## W520: #363 h_c=1 exact first-hole support crosswalk and the {a,b,u,x} gate

### New exact mask39: x truly gates e, v does not

Fix each original full exterior order E whose first real e is c-incomparable, h_c=1, and has actual marked predecessor set exactly {a,b,u,x}. E' is empty or starts with the actual first c-successor; thus e,b,c must occur before first E' (or end). The b<c relation is true and e genuinely requires b. e misses v and both roofs, and no old marked point waits for e by the ideal property. In particular v is **not** required to be in the first marked gap.

Delete b,c,e temporarily, fixing all other original labels and the entire genuine E' suffix. Let k≤6 be the true first reduced-gap length, a first, and r,s the actual marked ranks of u,x. They are early since e genuinely follows x. The exact actual e positions are i=s..k, irrespective of v's position. Then true restoration slots satisfy \(0≤i_b≤i_c≤k+1,\ i_b≤i\). For actual position i the original counts are
\[
 N_i=\sum_{j=0}^{i}(k+2-j),\quad
 U_i=N_i-\big[r(k+2)-r(r-1)/2\big],\quad
 X_i=\binom{s+1}{2}.
\]
No rank shift in u or x occurs because i≥s. These are literal [u<b] and [c<x] original hits, not conditional direction frequencies.

If u is before v, or v is outside this actual gap, r=2, since every one of x,p,q genuinely needs u. If s≥4 then \(N_i≥5k,\ X_i≥10\), and original raw \(3(U_i+X_i)-2N_i≥21-k>0\). At s=3 the actual i start at 3 (which may be **before v**). The complete score is \(\sum_{i=3}^k(N_i-6k+9)\), respectively 5,8,11,16 for k=3,4,5,6. At k=6 the individual i=3 score is actually −1, so do not claim positivity per e position.

If v is early and before u, then the genuine prefix is a,v,u and r=3. At s≥5 use \(N_i≥6k-3,\ X_i≥15\) to get raw ≥\(33-3k>0\). At s=4 the actual i start at 4, so raw at each i is \(N_i-9k+21\). The total is 5,4,−1 at k=4,5,6. The only debt is the actual reduced word \(a,v,u,x,p,q\). Swap the two adjacent incomparable leaves to \(a,u,v,x,p,q\) while keeping the same full true E' suffix, and the genuine x rank s=4 is unchanged. Hence both same-E base groups have exactly the same true e positions 4,5,6 and the same actual b,c restorations. Moving u to rank2 increases original [u<b] hits by 6 at every e position without changing original [c<x] hits, so the source raw −1 has its unique donor with +53. This is a literal injective same-E exchange with actual combined +52. No other original reduced word is indebted. Thus mask39 is signed with v allowed late or before/after e as physically permitted.

### True control: v can follow e

Actual masks (0,0,1,1,2,5,13,77,39,511) on (a,b,u,v,c,x,p,q,e,U). e truly needs a,b,u,x but not v; U follows all marked labels and e. The valid actual order \(a,b,u,x,e,v,p,q,c,U\) witnesses e before v. True E is e,U and h_c=1. Width3 via chains (a,u,x,e),(b,c,U),(v,p,q) and antichain {b,u,v}; Δ≤9. Direct original labeled count N=526, hits (250,186), raw +256, b first128<N/3. The thin genuine same-E source/donor have N=98 each with hits (35,30) versus (53,30), raw −1 versus +53. The v-later base word a,u,x,v,p,q has N=124, hits (64,24), raw +16. These are controls, not additional archival proof units.

## W521: #363 h_c=1 mask79, e waits for the real first roof p



### Exact same-E first window

Fix a true exterior order E with h_c=1 and first actual c-incomparable e having exactly mask79. E' is empty or actually starts with a c-successor. Q+e is an ideal because any predecessor of this first exterior e must lie in Q. In this fixed original E, e precedes the remainder; this does not impose a comparability outside the counted words. Both b,c also precede first E' (or end).

Temporarily remove b,c,e, keeping all other actual labels and the entire original E'. Let k≤6 be the first-gap count of those marked labels. The points a,u,v,p must be early since e depends on all four. If x is outside the gap, c<x holds for every restoration and the signed bank is positive. Otherwise k=5 or 6. Let r,s,l be the actual marked ranks of u,x,p. The exact e insertion positions are after i=l..k retained marks. In particular i≥l≥4, and u always precedes e. The original b,c restorations are precisely \(0≤i_b≤i_c≤k+1,\ i_b≤i\), using b before c if tied. The original counts are
\[
 N_i=\sum_{j=0}^{i}(k+2-j),\quad
 U_i=N_i-T_r,\quad T_r=r(k+2)-r(r-1)/2,\quad
 X_i=G_i(s+[s>i]),
 \qquad G_i(d)=\sum_{j<d}(\min(i,j)+1).
\]
The raw score of each actual e-position is \(N_i-3T_r+3X_i\). This preserves the original first window, including e positions genuinely before x if the actual p position permits them.

### Roof-rank guard and original sign

If s≥5, the true e location may be before or after x. In either case \(X_i≥G_4(5)=15\), because i≥4 and its actual shifted x rank is at least five. Also r≤3 (after a only v may precede u) and \(N_i≥N_4=5k\). Hence raw is at least \(36-4k≥12\), even without any assertion e requires x.

If s≤4, p necessarily follows x: p has rank at least four, and if x has rank4 it cannot share p's position. Moreover p has rank≥5. For s=3 the genuine prefix is a,u,x, so v must occur before p as well; for s=4 the earlier three marks are a,u,v in one of their two orders. Thus \(i≥5,\ N_i≥N_5=6k-3\), x's rank does not change, and \(X_i=\binom{s+1}{2}\).
- If s=3 then r=2 and raw is at least \(6k-3-3(2k+3)+18=6\).
- If s=4 and r=2 the corresponding lower bound is 18.
- If s=4 and r=3 it is \(18-3k\ge0\). At k=5 this is at least 3. At k=6 the only zero candidate has i=5. The other genuine e location i=6 is legal, raises \(N_i\) by exactly 2 and changes neither T nor X, so the whole fixed base word still contributes at least **2**.

This is a pointwise e-position sign followed only by keeping one genuine companion position in the lone zero case. No exchange across base words or exterior orders, no cutoff-profile sweep, and no claim for the other roof masks. In particular all actual E with the exact mask79 gate retain the original unit bank.

### Physical minimum +2, with e genuinely allowed before x,q

Actual masks \((0,0,1,1,2,5,13,77,79,511)\) on (a,b,u,v,c,x,p,q,e,U). Here e genuinely waits for p but not x or q, and U follows all old marked points and e, so the true E is e,U with h_c=1. The actual original word \(a,b,u,v,p,e,x,q,c,U\) is legal, witnessing that neither x nor q is a hidden predecessor. Width 4 (antichain c,x,q,e and chains (a,u,x),(b,c,U),(v,p,q),(e)), Δ≤9.

On the thin reduced base word a,v,u,x,p,q, actual e positions 5 and 6 give N=33 and 35, hits (12,10) and (14,10), raw 0 and +2. Thus the pooled +2 is attained physically with exactly this gate. Total parent direct labeled count: N=596, hits (278,298), original raw +536, b first144<N/3. This is a boundary control of the original true window, not an additional native case count.

## W522: #363 h_c=1 mask111, e genuinely waits for both p and x



### Fixed physical exterior and narrowed e window

Fix a true full exterior order E with h_c=1 and first actual c-incomparable e with that exact predecessor mask. Q+e is an ideal, since e has no outside predecessor that can precede it in E. E' is empty or begins with a true successor of c. e,b,c occur before first E' by the original chosen chronology, not an added comparability in P.

Temporarily remove b,c,e and fix the original remaining word and the whole true E' suffix. All of a,u,v,x,p are early. Put k=5 or 6 for the actual first reduced-gap length, r=rank(u), s=rank(x), l=rank(p). The real e slots are after i= max(s,l),...,k retained marks. This is the true mask111 constraint; e-before-x slots of mask79 are now forbidden. Restorations follow \(0≤i_b≤i_c≤k+1,\ i_b≤i\), with actual counts
\[
N_i=\sum_{j=0}^{i}(k+2-j),\quad
U_i=N_i-T_r,\quad T_r=r(k+2)-r(r-1)/2,\quad X_i=\binom{s+1}2.
\]
Both u and x have unshifted ranks because \(i≥s>r\). These are original [u<b] and [c<x] hits; raw score is \(N_i-3T_r+3X_i\).

If s≥5, then i≥5, \(N_i≥6k-3\), \(r≤3\), and \(X_i≥15\). So the **surviving** original raw is at least \(33-3k≥15\) in each placement. If s≤4, one must have l≥5: at s=3 true v occurs before p, and at s=4 both leaves already occupy the two marks after a. Hence i≥5 again, with \(N_i≥6k-3\). For s=3 the true r=2 gives raw ≥6. For s=4,r=2 it gives ≥18; for s=4,r=3 it gives \(18-3k≥0\). The only zero possibility is k=6,i=5,s=4,r=3, whose companion actual i=6 raises \(N_i\) exactly two and leaves both ranks unchanged. Thus the complete actual base-word sum is at least **2**. It never calls on an e-before-x word. No borrowing across E or different base words is needed.

### What genuinely disappears, and why it is not needed

Compare two actual parents with Q as above, e having mask79 or mask111, and U mask511 (above all marked labels and e), so each true exterior is the specific order e,U. On the same reduced early word \(a,u,v,p,q,x\), p has rank4 and x rank6. In the mask79 parent, the two real placements i=4 and i=5 (e after p before q, or after q before x) have original counts respectively N=30, hits (15,25), raw +60; and N=33, hits (18,27), raw +69. Both genuine positive pieces are **deleted** by the x predecessor in the mask111 parent. The latter retains only i=6 on this word, at N=35, hits (20,21), raw +53. This is not a general monotonicity claim about adding a predecessor or a comparison based on ignoring the lost original mass.

For the physical thin word \(a,v,u,x,p,q\), e's x predecessor is already satisfied before p and removes nothing: actual i=5,6 give N=33,35, hits (12,10),(14,10), raw 0,+2. The complete mask111 parent has N=410, hits (200,154), original raw +242, b first 96<N/3, and degree ≤9. Thus the nonzero true aggregate remains valid on the reduced real window despite explicit loss of positive pieces elsewhere. The two physical parents are controls, not claims of identical word sets or equal denominators.

## W523: #363 h1 mask207, second-roof gate without any x requirement

### Real gap count and pointwise sign

Fix real original exterior order E with h_c=1 and first actual c-incomparable e with this exact marked support. Q+e is an ideal, as no earlier exterior label can be its predecessor. E' is empty or its actual first member succeeds c; thus b,c precede first E' (or end), and e precedes it by the original chosen exterior chronology, not an imputed comparison of the ambient poset.

Delete b,c,e only and retain every other real label and actual E'. Let k be the number of retained labels in the first true gap. The marked labels a,u,v,p,q are all early because e truly requires them. If x is late, c<x is certain in every original restoration and the bank is positive there. Otherwise all six original retained marks are early, k=6. Write r,s,l for the ranks of u,x,q. Actual e can go exactly after i=l,...,6 retained marks, with b<c restored by \(0≤i_b≤i_c≤7,\ i_b≤i\). This keeps e-before-x positions whenever actually allowed.

For each such i the original count is \(N_i=\sum_{j=0}^i(8-j)\); [u<b] has \(U_i=N_i-T_r\) with \(T_r=8r-r(r-1)/2\), since q, hence e, follows u. The original [c<x] hit count is \(X_i=G_i(s+[s>i])\), where \(G_i(d)=\sum_{j<d}(\min(i,j)+1)\). The true raw is \(N_i-3T_r+3X_i\). As only v can intervene before u after a, r=2 or 3.

- If x precedes q, then q has exact rank6 and i=6 is the only true e slot. N=35. If r=2, then s≥3 and \(X_i\ge6\), so the raw is at least \(35-45+18=8\). If r=3, then s≥4 and \(X_i\ge10\), so the raw is at least \(35-63+30=2\).
- If q precedes x, then q has rank5 and x rank6. The actual e positions are i=5,6, respectively before and after x. For i=5, \(N_i=33,\ X_i=G_5(7)=27\), giving raw at least \(33-63+81=51\). For i=6, \(N_i=35,\ X_i=G_6(6)=21\), giving raw at least \(35-63+63=35\). The lower calculation uses the larger genuine \(T_3=21\) for both possibilities.

Every actual e-position is thus independently positive once x is early. The roof requirement removes early e placements but leaves the original c<x restoration benefit for a possible e-before-x position. No donor, imagined x dependency, or averaging over abstract rank profiles is needed. Taking literal original weights in each fixed E proves this exact h1 gate.

### Real e-before-x position and attained +2

Actual masks (0,0,1,1,2,5,13,77,207,511) on (a,b,u,v,c,x,p,q,e,U). e actually waits q but not x; U follows all earlier labels. Original E=e,U, h_c=1. In the legal word a,b,u,v,p,q,e,x,c,U, e truly occurs before x. Width3 via chains (a,u,x),(b,c,U),(v,p,q,e) and antichain b,u,v; maximum degree ≤9.

The genuine reduced base word a,v,u,x,p,q,e has \(N=35\), hits (14,10), raw +2 exactly. For the real a,v,u,p,q,x base, e-before-x gives N=33/hits (12,27)/raw +51, and e-after-x gives N=35/hits (14,21)/raw +35. Direct original labeled whole count N=311, hits (152,152), raw +290, b first72<N/3. These are genuine physical controls, not synthetic upper caps or additional archived cases.

## W524: exact #363 h1 mask239, both roofs and x are true gates of e



### Exact real fixed order, unique first window release

Fix an actual complete exterior order E with h_c=1 and first genuine c-incomparable e of precisely the marked support above. e has no earlier exterior predecessor because it is first in E; Q+e is a true ideal. The remaining E' is empty or actually begins with a true successor of c. Thus b,c must precede first E' (or end) and e precedes it by the existing true exterior chronology. The proof does not add an e relation to any actual outside point.

Delete b,c,e temporarily but retain all six other original labels and every actual exterior point. Since e genuinely waits for all six retained marked labels, all six are forced in the first true gap, with a first. e must be restored at the one actual slot after all six original retained marks and before first E'. Restore b,c with \(0≤i_b≤i_c≤7,\ i_b≤6\). In particular c is allowed in the final slot after e; the proof does not falsely force c before e. This describes **all** actual restorations with their original multiplicity, and gives \(N=\sum_{j=0}^6(8-j)=35\) on each genuine reduced word.

Let r and s be the actual ranks of u and x among those six retained marks. Since x truly waits for u, s≥r+1. Also r=2 or3, because other than a, only v can precede u. The two original directional counts are exactly
\[
 U=\sum_{j=r}^{6}(8-j)=35-8r+r(r-1)/2,\qquad
 X=\sum_{j<s}(j+1)=\binom{s+1}{2}.
\]
Thus if r=2 then \(U=20,X≥6\), and \(3(U+X)-2N≥8\); if r=3 then \(U=14,X≥10\), and the raw is ≥2. Every actual reduced word and its complete restoration set is independently positive. In particular no lost slot from mask111 or mask207 is claimed as a donor. Score and exterior multiplicity are both the original ones.

### Thin actual control

Actual masks (0,0,1,1,2,5,13,77,239,511) on (a,b,u,v,c,x,p,q,e,U). e truly requires the entire retained marked gap and b, but misses c, while U follows all earlier points. The actual exterior is e,U and h_c=1. Width 3 via chains (a,u,x),(b,c,U),(v,p,q,e) and genuine antichain {b,u,v}; Δ≤9. The real base word a,v,u,x,p,q has N=35, original hits (14,10), raw +2. The full labeled count is N=245, hits (122,98), raw +170, b first 56<N/3. This is a physical check of the original gate and does not add another source case.

