# Native width-four #353 r3: true shared and private roofs with independent root cutoffs

**Scope and grade.** This is an independently checked **structured finite** proof of this exact literal reference, not a pure paper upgrade. Source: pinned Fathi v22 singleton_two_leaf/independent/packet.json, SHA-256 31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1. The zero-based record is packet[0].records[353], masks (0,0,1,1,3,7,23,39,55); r3 literal 012345867/mode 0/[[5,1],[12,2],[14,1]]. The source verifier subtracts the **total weight** 4:
\[
 S=3([4<3]+2[7<6]+[6<8])-4=3[4<3]-1+3(2[7<6]-[8<6]).
\]
The true unique width-four core antichain is \(\{3,6,7,8\}\), so \(\min(h_3,h_6,h_7,h_8)=0\). Here the real new relation \(4<8\) gives \(h_4\le h_6,h_8\); \(h_5\le h_7,h_8\), \(h_6,h_7\le5,h_8\le6\). Throughout, fix the actual exterior word. The near positions are gap 0; every far gap includes all the true named ranks.

## Exchange and its failure boundary

Two shared-cutoff roof positions can be exchanged only when both lie after actual 4. The two original directional terms sum to \(3([7<6]+[8<6])\); when the actual roofs straddle 6 the two scores sum to \(6[4<3]+1\). If 7 precedes 4 the swap is unnecessary: it has already paid the positive \(7<6\) reward. The true private negative orientation is \(8<6<7\) with 7 past the cutoff of 8. A second source of debt is both roofs after 6 when actual 4 is far.

Separate the root cutoffs: on a true exterior chain \(E_1<E_2<E_3\) with core \(i<E_t\) iff \(h_i<t\), the vector \((0,0,0,0,2,1,2,3,2)\) admits the true far word 54867 with 5 in gap 1, 4/8/6 in that order at gap 2, and 7 at gap 3. Eight named near completions have score \(-4\) each. Clipping 4 at \(h_5=1\) incorrectly loses this debt. The full count is 6097, score 7943; the private shell alone is 1003, score \(-1087\). Conversely \((0,0,0,0,1,2,2,3,2)\) admits 45867 with 5 beyond \(h_4\), again with the same \(-32\) numerator component. Its full count and score are 6274 and 7742, and its private shell 1092 and \(-1077\). These are genuine D9 width-four fixtures, not negative whole guards.

## Scope reduction and true positive supplies

For fixed far words, each near coefficient below is obtained from the restricted original masks by adding the next real minimal label and scoring the named comparisons. If \(h_3>0\) and both roof cutoffs are positive, the width gate forces \(h_6=h_4=0\); the only negative local far word 7 has score \(-46\) per rank, at most 230 against the empty word's 1186. If \(h_7=0\), all local coefficients are nonnegative. If \(h_8=0\), then \(h_4=h_5=0\); the additional negative 67 is covered by the 6/76 bank below, and the three late-3 variants 367/637/673 (each \(-8\)) can share restoration from the actual 36 or 63, giving 95 against a debt at most \(8(h_7+2)\le56\). These latter supporters are disjoint from the 6/76 bank. In the remaining case \(h_3=0\), the only negative word with 6 near is 7, accounted in the bottom bank; a single true far 8 with 6 near gives +549.

Fix one actual far 6 gap \(j\). Put \(a=h_7,b=h_8,m=\min(a,b),r=\min(h_4,j),p=h_5\), so \(r\le\min(j,b),p\le m\), and \(R_v=\min(r,v),P_v=\min(p,v)\). Two true roots with initial supports of lengths \(R,P\) have at least \(RP+\min(R,P)\) ordered insertions in the actual rank data, as the common position admits both named orders. The single/no-roof banks are
\[
\begin{aligned}
J_0&=456+159\min(a,j)-111(a-j+1)_+,\\
J_1&=388(b-j+1)_++202\min(b,j),\\
J_2&=70(b-j+1)_+\min(r,j)+28\sum_{u=1}^{\min(b,j)}R_u .
\end{aligned}
\]
\(J_0\) nets true 6 and 76 against 67, \(J_1\) takes 68/86, \(J_2\) takes 468/486 for actual far 4 in the legal order relative to actual 8. These never borrow 846, which would be illegal.

For two roofs before 6, with 7/8 gaps \(x,y\), take \(A=R_y,B=P_{\min(x,y)}\). The scores for both roots near, far 4 only, far 5 with 2 near, and both roots far with 1/2 near are respectively 119,22,57,16; hence preserve
\[
 J_{\rm before}=
 \sum_{x\le\min(a,j),\,y\le\min(b,j)}(1+[x=y])
 (119+22A+57B+16(AB+\min(A,B))).
\]
Both named roof orders remain when the roof gap is tied; the root restores at a true permitted rank before the required roof. In the shared straddle room take both restored roots before the early true roof. Pairing the two actual roof orders gives 127,11,60,8 for the same four local states, and
\[
 J_{\rm bridge}=(m-j+1)_+\sum_{u\le\min(m,j)}
 (127+11R_u+60P_u+8(R_uP_u+\min(R_u,P_u))).
\]
Other shared straddles are nonnegative after an actual legal exchange, or had 7 before 4 already. For two roofs after 6, retain only states with 4 near, and if 5 is far keep 2 near:
\[
 J_{\rm after}=\sum_{u=j}^{m}(a+b-2u+2)(8+3P_u).
\]
This bank is disjoint from the following debt with 4 far. All sums over far positions begin at 1 unless indicated.

## Two true signed debt cores

1. **6 before both roofs, far 4.** Let \(u\) be the earliest actual roof gap, \(i\le r\) the actual 4 gap before 6, \(v=\min(p,u)\), \(x_i=\min(r,p,i)\), and \(M(x,y,z)=8+2x+3y+xy+z\). The near-5 debt is 11. For far 5, divide its true position into before 4, between 4 and 6, after 6. An upper bound with same-slot ranks retained is
\[
\begin{aligned}
 B_i=11&+\sum_{k=1}^{\min(i,v)}M(\min(r,p,k),\min(p,k),\min(r,p,k))\\
 &+[v\ge i]\sum_{k=i}^{\min(j,v)}M(x_i,\min(p,k)+[p\ge i],x_i)\\
 &+[v\ge i]\sum_{k=j}^{v}M(x_i,\min(p,j)+[p\ge i],x_i).
\end{aligned}
\]
These are upper counts for the 1/2 near/far states. Boundary gap repetitions represent distinct adjacent ordinal positions when both are available, and otherwise overcount only the debt. The additional \([p\ge i]\) is the possible split by actual 4. Thus \(X_j=\sum_{u=j}^{m}(a+b-2u+2)\sum_{i=1}^r B_i\) is an upper debt.

2. **True private inverse \(8<6<7\).** All far roots \(1,2,4,5\) precede 8, a consequence of the genuine new \(4<8\) as well as the real 5 predecessor relation. Index the local debt by total root count \(k\) and actual order indices \(i,\ell\) of roots 4,5 (0 if absent). The near-word coefficient bank is
\[
\begin{array}{c|rrrrrrrrrrrr}
(k,i,\ell)&000&110&101&202&212&221&323&332&313&434&443&424\\
c&103&44&51&14&32&32&20&20&12&8&8&4
\end{array}
\]
Fix real 8 gap \(u\le\min(b,j)\). Define \(W_{k,i,\ell}\) as the count of weakly increasing \(k\)-tuples between 1 and \(u\), with the indexed 4 gap at most \(r\) and the indexed 5 gap at most \(p\), omitting a missing constraint. For the two truncations clipped in increasing order \(s,t\) and corresponding rank thresholds \(v,w\), its stars-and-bars expression is
\[
 \sum_{\alpha+\beta+\gamma=k,\ \alpha\ge v,\ \alpha+\beta\ge w}
 {s+\alpha-1\choose\alpha}{t-s+\beta-1\choose\beta}{u-t+\gamma-1\choose\gamma}.
\]
An absent gate has zero threshold and truncation \(u\). An empty interval accepts only zero names. Roots 1 and 2 can be relaxed only with their true subsequent 4/5 or 5 rank restrictions preserved. The private bound is
\[
 Y_j=\sum_{u=1}^{\min(b,j)}
 (a-\max(j,b+1)+1)_+\sum_{k,i,\ell}c_{k,i,\ell}W_{k,i,\ell}.
\]
This uses only the actual private extension of 7, disjoint from the shared straddle exchange.

## Compressed finite coefficient guard

For fixed \(j,a,b\), define the lower envelope \(F=J_0+J_1+J_2+J_{\rm before}+J_{\rm bridge}+J_{\rm after}-X_j-Y_j\). Apply the exact rectangular identity
\[
 F(r,p)=F(0,0)+\sum_{x\le r}\Delta_rF(x,0)+\sum_{y\le p}\Delta_pF(0,y)+
 \sum_{x\le r,y\le p}\Delta_r\Delta_pF(x,y).
\]
Take only the negative parts of the three sets of increments and extend the bounds to \(\min(j,b),m\), respectively. Call the resulting common lower bound \(H_j(a,b)\). This is an algebraic difference of the **relaxed envelope**: differences of \(X_j\) can also change the relaxed legal counts of roots 1 and 2; they need not correspond only to actual 4/5 entering a new rank. In contrast, the retained donor collisions in the min terms have genuine same-slot named multiplicity. No original signature is re-scored.

Independent arithmetic reproduction of this smaller guard gives, for \(a\le4\), lower bounds \(224,241,847,1055,1055\) in actual 6 rank order. For \(a=5\), the only negative terms \((b,H_j)\) are:
- \(j=1:\ (1,-288)\);
- \(j=2:\ (1,-142),(2,-980),(3,-386),(4,-47),(6,-412)\);
- \(j=3:\ (2,-220),(3,-1275),(4,-83),(6,-216)\);
- \(j=4,5:\) none.

After paying \(\sum_{j=1}^5(-H_j)_+\) once with the actual bottom reserve \(1186-46a+549b\), the six minima for \(a=5\) by increasing \(b\) are \(1075,854,942,3022,3701,3622\). Thus all source rooms are covered with reserve at least **854**. The sign check depends on the explicit small \(j,a,b\) guard (5 ordinals and at most 5-by-6 cutoffs), irrespective of whether any original signature attains the envelope. It is substantially smaller and structurally independent of the original guard, but it remains proof-bearing finite arithmetic. No claim is made here that r3 is pure paper.
