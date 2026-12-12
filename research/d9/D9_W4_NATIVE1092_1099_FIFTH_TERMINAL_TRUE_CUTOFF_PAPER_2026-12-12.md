# Native #1092/#1099: terminal fifth nonK, genuine deletion and common marked insertion

Work in the genuine marked ideal with masks \((0,0,1,1,7,7,23,39,87,\omega,343)\), \(\omega=183,247\), same roots, roof chains \((r,6,8,10),(s,7,9)\), and native cross relation \(r<9\) or \(6<9\). The original \(P\) has width four and D9. The true roof-free group is \(K_1<K_2\), both incomparable to \(u\), and the true nonK group consists of \(W,D,F,G,X\). Assume \(W\parallel K_2\), all of D,F,G,X truly succeed \(K_2\), and \(X>D,F,G\) in P; no hypothetical upper cutoff is substituted. The original fixed reversals are \(q=[u\prec b]\), \(v_0=[v\prec u]\), raw \(Q=3N_q-Z,V=3N_{v_0}-Z\). A nonnegative positive combination precludes simultaneous original strict \(2/3\) majorities; a fixed balance conclusion from it uses both stated original orientations as majorities.

## 1. Genuine fifth-name capacity and exact extension multiplicity

Let \(r,s,6,7,8,9,10\) index the roof. Its exterior incomparability allowances are \((6,4,5,4,5,5,5)\) and \((6,4,6,4,5,6,5)\), respectively, obtained by subtracting the actual internal incomparability degrees from 9. Every roof name is incomparable to both K, and no exterior is below a roof name (the marked prefix is a true ideal).

If \(W<X\), an X-missed roof point would be incomparable to \(K_1,K_2,W,D,F,G,X\), seven points, over native allowance. Therefore X lies above the entire roof, as well as both K, all roots and all other nonK. Conversely a true X above the whole roof and W under the stated D/F/G premises is precisely an ordinal-sum terminal singleton, so deleting it preserves width, all counts, and the hypotheses of the exact-four theorem. The proposed gate \(W<X\) but X misses some roof never occurs. Also \(X<W\) is impossible since \(K_2<X\). For the moving case assume \(W\parallel X\). Then \(W\parallel D,F,G\): no D/F/G can precede W by \(K_2\), and no D/F/G follows W without forcing \(W<X\).

If \(W\parallel X\) and X misses a roof point, that point is incomparable to at least \(K_1,K_2,D,F,G,X\), six names. Every roof name with budget at most 5 must thus precede X. For #1092 the only candidate is r, which cannot be missed since \(r<10<X\). For #1099 the candidates r and 6 likewise precede 10; the sole possibility is \(9\parallel X\), and then \(W>9\) by the budget at 9. The fifth name is incomparable only with W and, possibly, 9, which in that event satisfies \(9<W\). Any antichain containing X has size at most two, so deleting X preserves genuine width four. This deletion is not generally an ordinal sum.

For each fixed actual complete shortened word, a terminal X (after the entire roof and D/F/G) has exactly one legal gap, plus a second if W is literally after the whole roof and D/F/G. Thus the exact multiplicity is \(1+\mathbf1_{\{W\text{ after all roof and D,F,G}\}}\) when X is above all roof. If \(9\parallel X\), its only extra allowed option is immediately before 9, possible exactly when 9 is the final roof name and all D,F,G already precede it. Indeed otherwise some actual later roof label is a predecessor of X; in this exceptional roof order W must follow 9. The before-9 insertion is one genuine slot, distinct from either gap-7 placement. Hence the multiplicity for any fixed shortened extension in the moving case is
\[
1+\mathbf1_{\{W\text{ after all roof and D,F,G}\}}
+\mathbf1_{\{9\parallel X,\ \text{actual final roof is }9,\ D,F,G\text{ before }9\}}.
\tag{1}
\]
There is no condition based on choosing a new X or W in a word. These extra placements do not modify either marked inverse event. Formula (1) also preserves the nonnegative contributions from the actual extra b slots: it is a true positive multiplier for every fixed complete later arrangement, independent of those b slots.

## 2. Entire moving gate when the three true cutoffs jointly reach six

Use the original fixed \(15Q+2V\) score, with the exact b-zero reinsertion and signed K sums \(S,L,J,H\) of the dependent-W companion. In particular,
\[
S=(-36,-18,5,27,42,44,27),\quad L=(7,18,23,22,15,2,-17),\quad J=(17,11,5,-1,-7,-13,-19),
\]
and \(H(j,d)=S(j)+(d-j+1)L(j)+\epsilon\binom{d-j+2}{2}J(j)\), \(\epsilon=[W\parallel K_1]\). Set \(B_x(k)=\sum_{d=x}^k S(d)\), \(M_{x,y}(l)=\sum_{k=y}^l B_x(k)\). For a genuine roof word, fix any true D/F/G relative order and denote its effective earliest gaps by \(x\le y\le z\). In particular z is independent of that order: it is the largest rank of the union of their three genuine roof predecessor ideals. Denote W's earliest gap by \(w\). The original four-W-position score \(C(x,y,z;w,\epsilon)\) is the previous exact-four contraction, always with the same \(15Q+2V\). The augmented correct score by (1) is
\[
 C_X=C(x,y,z;w,\epsilon)+\sum_{l=z}^7M_{x,y}(l)
   +\mathbf1_{\{9\parallel X,\ \text{actual final roof is }9\}}\sum_{l=z}^6M_{x,y}(l).
\tag{2}
\]
The additional W-after term comes from each actual third successor gap l when W is at gap7, after D/F/G. The second added term is at the very same W-last state (with W after 9) and counts the actual before-9 X slot once.

If \(z\ge6\) and either \(x\ge2\) or \(y\ge3\), both augmentation terms are nonnegative. For \(x\ge3\) this is termwise. For \(x=2\), the actual \(B_2(2..7)=(-18,-13,14,56,100,127)\), so every suffix ending at 6 or 7 is nonnegative. For \(x=1,y\ge3\), every suffix at 6 and 7 of the eligible \(B_1=(-36,-54,-49,-22,20,64,91)\) beginning at cutoff at least 3 is nonnegative (minimum at 6 is 13 among \(3\le y\le6\), or zero if unavailable). The prior scalar companion gives \(C\ge0\) for each such relative order, without solving a graph matching.

It suffices to treat \(x=1\) and \(y=1,2\). Lowering y from 2 to 1 only adds the actual state with the first two D/F/G labels both at gap 1 (not meaning this state belongs to the actual original P). Its contribution is always a negative multiple of \(S(1)=-36\), since \(w\ge2\). Thus the exact score at cutoff 2 can be bounded from below by using 1. For \(w\le6\), the anomalous before-9 slot in (2) is unavailable, since in that situation W truly follows the last 9 and w=7. Still fixing the same actual roof word, split the full augmented signed sum for \((x,y)=(1,1)\) according to the actual W gap \(j=w,\dots,7\). The following one-variable identity explicitly gives the needed small scalar boundary sequence. Put \(B=B_1\), \(M=M_{1,1}\), \(N_z(k)=8-\max(z,k)\), and \(P_z(d)=\sum_{k=d}^7 N_z(k)\). The first three W places and its last place respectively yield
\[
\begin{split}
U_z(j)={}&\sum_{d=j}^7P_z(d)H(j,d)+P_z(j)B(j)
       +N_z(j)M(j)+\sum_{l=z}^j M(l)
       +[j=7]\sum_{l=z}^7M(l).
\end{split}
\tag{3}
\]
Here first W has true first successor gap d and true second gap \(k\), counted by \(P_z(d)\); second W allows earlier first successor gaps at most j, counted by \(B(j)\); third W allows the first two earlier, counted by \(M(j)\). Fourth W follows actual l. Its extra placement comes only at j7 by (1). Formula (3) uses actual orders when gaps coincide. Substituting \(S,L,J\) gives
\[
\begin{array}{c|c|r}
z&\epsilon& U_z(j)\text{ for }j=2+\epsilon,\dots,7\\\hline
6&0&(216,671,616,406,147,-11)\\
6&1&(1196,566,266,69,-30)\\
7&0&(216,496,461,321,191,143)\\
7&1&(846,426,216,126,124).
\end{array}
\]
This is evaluation at a single shared rank boundary for each \(j\), not a sweep of actual roofs, feasible masks, or paths. In z6 the only small debt is j7, paid by the same roof word's actual j6, available as \(w\le6\). The z7 row pays directly.

For w7 and z7 the same last values pay. For w7,z6, evaluate (2) at j7 only. At \(x=1,y=2\) its minimum is \(150-41=109\), including the possible extra before-9 slot; at \(x=y=1\) it is at least \(-30-77=-107\). If the two real first names of this potentially owing order are incomparable, their roof ideals are equal (since both contain exactly the genuine first roof name), their nonroof predecessor sets coincide, their only possible successor difference is the third nonK, and X is a genuine common successor. Thus the fixed two-domain swap/one-successor rotation from the single-G theorem gives a fixed balanced pair in original P, independently of any roof order. If instead \(D<F\) truly for the two first names (in their real order), the third name G cannot truly follow F: that would make D/F/G a true chain. Indeed for a true chain D/F/G, removing W leaves a genuine three-chain cover \((a,u,r,6,8,10),(b,s,7,9),(v,K_1,K_2,D,F,G)\) of the shortened width-four poset. Every four-antichain must then contain W and another label from each chain; W is above all roots and cannot be above a roof maximum, as it would then see none of one chain's labels. But w7 says W is truly above the actual last roof label, a maximum. Thus \(G\parallel F\) (G before F contradicts the eligible order \(D,F,G\)), and \(D,G,F\) is an actual legal order in the same roof word. It has \((x,y,z)=(1,6,6)\) and score at least \(675\) in (2). The debt order is unique: the third gap 6 arises only from G because D,F have cutoff 1, and D/F's relative order is genuinely forced. This one donor strictly pays the sole debt, without per-order renormalization. If a fixed pair was available in any roof word, its proof used actual P's relations, so it applies globally. Otherwise the signed score is nonnegative at every roof word having z≥6. In a family where all roof words have z≥6 it proves the whole original-P threshold.

## 3. A genuine whole-family criterion and the remaining exposed gates

When \(W\parallel 10\), all actual roof words have \(z\ge6\): roof 10 already has incomparable \(K_1,K_2,W\); since its allowance is five and X succeeds it, at least one D/F/G truly succeeds 10. Likewise roof 7 can have at most four exterior incomparable points, of which two are K and X is a successor; at least two of W/D/F/G must truly succeed 7, including at least one D/F/G. Thus the union of genuine roof predecessor ideals of D/F/G contains both actual 10 and 7, hence the four points on the first roof chain and the first two on the other. This supplies the six-cutoff gate uniformly. The argument allows both genuine possibilities for X (full roof, or in #1099 missing only 9).

The remaining exact-one-fifth gate \(W\parallel X,\ W>10\) has no such automatic six-cutoff bound; in particular (3) for z≤5 should not be used as if each W-gap or each D/F/G order paid. This manuscript does not claim to settle that gate, the case \(X\) not above all three named K2 successors, more moving exterior names, or exhaustion of all four source-key entrances. Nothing here changes formal coverage without source audit.

## Independent review

The complete roof comparabilities forced by the true degree budget, retained width, insertion multiplier (including the exceptional true before-9 slot), and attended order donor were independently checked. The actual full poset has the same fixed comparisons throughout. Remaining cases and the formal proof-grade ledger are unchanged.
