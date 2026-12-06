# Native 7d0c8b F second, exact G11: late 2 and an actual 9-column signed envelope

**Theorem.** For the original independent native 7d0c8b ideal \(Q=(0,0,1,1,7,7,23,23,39,119)\), keep its exact score
\[
R=-10+12[2<1]+3[4<3]+3[7<5]+6[6<7]+6[8<6].
\]
Fix any genuine full exterior order E in a degree-at-most-nine parent. Let the first actual tester of 3 be the second exterior \(F\), and the actual cumulative support through \(F\) be 11. For each of the four possible pairs of literal supports \((A,F)=(1,11),(2,11),(3,9),(3,11)\), the original raw sum is strictly positive. The explicit common comparison bound is \(3824\lambda\), where \(\lambda=4/3,1,365/402\) when the first literal support \(A\) is \(1,2,3\), respectively. No width or later genuine support restrictions. This is not author282, G15, or the F-first branch. The proof uses fixed marked moments, an exact small rank kernel for a held original exterior order, and a four-band lower envelope; its only finite arithmetic tests are local ranks inside those bands, not whole cumulative-cutoff profile signs.

## 1. Exact first two named gates and cut moments

Since the first exterior \(e\) truly misses 3, its support is a nonempty ideal inside \(\{0,1\}\), hence \(A=1,2,3\). An empty exterior support would be incomparable with all ten marks. A first literal \(A=2\) makes \(e\) incomparable with nine marks already, so \(e<F\) as a true edge, forcing the 1-bit in F. The \(A=1\) row needs F to carry that bit to get G11. This yields exactly the four stated literal pairs. For \(A=3\), the selected E need not imply true comparability \(e<F\).

Cut just before the real \(F\). The eligible marked ideals \(I\) are
\[
11,\ 15,\ 31,\ 47,\ 63,\ 95,\ 127,\ 159,\ 191,\ 223,\ 255,\ 303,\ 319,\ 383,\ 447,\ 511,\ 639,\ 767,\ 895,\ 1023.
\]
This list follows from transitive prerequisites in Q; 11 is the only permitted \(I\) omitting 2, since actual marked \(4,\ldots,9\) all require 2. Count each genuine marked word of I with multiplicity \(|I|-\max\operatorname{rank}(A)+1\), the genuine slots of the real first exterior e. Then \(N_I\) is the count and \(B_I\) the original signed prefix moment, including genuinely forced crossing hits. Pending comparisons contribute their original multiplier times \(N_I\). For A2 the fixed moments used below are:
|I|11|15|31|47|63|95|127|159|191|223|255|303|319|383|447|511|639|767|895|1023|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|\(N_I\)|6|20|40|40|132|66|294|66|294|196|1088|66|294|816|816|3600|408|1980|1620|9200|
|\(B_I\)|−60|−152|−244|−280|−753|42|264|−156|−1206|212|−662|−48|156|3324|1284|6120|501|252|5472|16852|

For I11 specifically, both [2<1] and [4<3] are already false. The suffix has genuine \(2<4,5\). The cost of omitting I11 cannot be borrowed from the old G15 result: its aspect with only one high weight-six hit can be negative both before and after the actual [7<5] hit.

## 2. Exact placement, then charge only allowed signed intervals

Let \(a,b,d,c\) be the last actual exterior gaps after F for \(6,7,8,9\), respectively. Internal degrees \(4,5,5,3\) and the two missed exterior testers give \(a\le3,b,d\le2,c\le4\). Also \(a\le c\) because \(6<9\). Let \(p\) be the actual final gap of 5, so \(p\le d\) and \(p\le c\). Keeping the larger relaxed range \(0\le p\le d\), including when \(p>c\), is harmless: all occurrences of 5 in the construction must be before 9, so each column \(j\) sees only \(\min(p,j)\). True 4 cap is at most \(b\) and true 2 cap is no greater than either the 4 or5 cap. These are consequences of actual precedence, not replacements by a separate random law.

Define \(\operatorname{ins}(w,x,h;X)\) to be the words formed by inserting the named mark \(x\) into each distinct positional slot of held word \(w\) with exterior gap at most \(h\) and before every label of \(X\) in \(w\). Multiple positions in one exterior gap remain distinct. A lower endpoint after F means exterior gap zero. For 6 and9 in one exterior gap keep the ordered old tape \(6<9\). On any held 6/7/8/9 tape, restoring 4 with its actual upper cutoff must also be before 6,7,9, and restoring 5 must also be before 8,9. Their slot sets on the old tape are initial intervals of lengths \(r,s\), with \(s_+\) 5 slots after actual 7. Both orders of 4/5 are possible in a common position, hence exact count \(rs+\min(r,s)\) and exact [7<5] count \(rs_+\). On each resulting real 4/5 word, restore 2 before the earlier of 4 and5 and its true cutoff. This is the literal inverse of deleting 2, not an independent slot product. In old 4/5 positions numbered from 1 its unrestricted number for positions \(x,y\) is \(\min(x,y)\), including the common position case for each actual 4/5 order. Finite upper clipping can only reduce this count.

Set \(u=[6<7]+[8<6]\) and \(v=[7<5]\) where pending. On A2 real held words:
- **Both high false:** I63,47,31,15,11 signed rates are all negative even if \(v=1\).
- **One high true:** I63 rate \(+39\), I47 \(-40\), I31 \(-4+120v\), I15 \(-32+60v\), I11 \(-24+18v\). For \(v=1\), the combined I15/I11 is nonnegative: 2 can restore in at most three actual slots. Indeed 4 is before the earlier of 6,7, and \(7<5<8\) excludes 8 as a split before 4 if 7 precedes 6; when 6 precedes both, 4 is before 6 and 8. Then 4 occurs by gap \(b\le2\) (also when it is earlier than 6), with no extra old split. Thus \(28-6\cdot3>0\). The I31 one-high \(v=1\) rate is separately positive. Omit these nonnegative packets, not just their I15 positives.
- **Both high true:** all four old rates and the I11 rate are positive, and \(v=0\) whenever 5 is restored, since \(5<8<6<7\).

For the two adverse cases, enlarge 4's cutoff to \(b\) and 2's to \(\min(b,p)\), keeping the same real \(p\) for 5. This only adds charged negative words. For double high keep only 4 and2 in gap zero, still both truly admissible in the selected slots, retaining actual \(p\). Cases where a marked slot has already been used do not create a new e or F position. This is a genuine held-E lower.
 
I159/191 use exact true 5 slots before 8,9 with the same \(p\): their coefficients with \([8<6]=g\) are respectively \(-156+396g,\ -1206+1764g\). Likewise I303/319 governed by \([6<7]\): before 6 keep \(156-48r\) using 4-slot upper \(r\) for cut \(b\), after 6 keep \(2268=(156+1764)+(-48+396)\), using one true 4 slot directly after F. I447 supplies 1284 per genuine held 6/9 tape.

## 3. Independent real 9 columns; fixed rank floor and reproducible kernels

Fix the actual 9 gap \(j\). For terminal subsets where 6 is already early, the independent 7/8/9 words retain the *same* 5 clock \(p\). No caps are varied within a column. Concretely the A2 stock \(S_j\) is:
- \(6120\) from I511;
- for each actual old 8 position in an otherwise fixed 9 tape, \(-662+212s\) from I255/I223, with \(s\) the actual 5 slots before 8,9;
- for each actual old 7 position on the 9 tape, \(3324\) from I383;
- for each actual old 8 placement with that 7 and9, \(264+42s+198s_+\) from I127/I95, using the exact 5 slot counts \(s,s_+\).

The outer terminal stock, not using any actual 9 column, is
\[
T=501\big((b+1)(d+1)+\min(b,d)+1\big)+252(d+1)+5472(b+1)+16852.
\]
It uses only I639/767/895/1023. For each actual \(i\le\min(3,j)\) let \(V_{ij}\) be §2's common 6/9 tape lower with all its true 7/8 placements. With actual \(i\le a\) the original bound is \(T+\sum_{j=0}^c(S_j+\sum_{i=0}^{\min(a,j)}V_{ij})\). Bound a column below by
\[
C_j=S_j+V_{0j}+\sum_{i=1}^{\min(3,j)}\min(0,V_{ij}).
\]
This adds debts from optional i only on the lower side and never debits or receives a fictitious donor upward. The universal numbers below use the slightly smaller \(S_j+\sum_{i=0}^{\min(3,j)}\min(0,V_{ij})\), which harmlessly drops positive i=0 stock as well.

There are only three exceptional initial 9-gap columns. For \(j\ge3\) the lower coefficient is independent of \(j\): no surviving 7,8,4,5,2 clock can reach that gap, so 9 has no tied insertion with any such mark. The only remaining relation is real \(6<9\); the range \(0\le i\le3\) is identical for all these columns, including \(i=j=3\) with 6 ordered first. Thus the following are fixed **single-column** coefficients before any sum over the actual c:
|real rank category| \(T\) floor | \(C_0\) floor | \(C_1\) floor | \(C_2\) floor | common \(C_{j\ge3}\) floor |
|---|---:|---:|---:|---:|---:|
|\(d\le1\)|23578|11895|−1421|6506|6506|
|\(b=2,d=2\)|40036|24216|12332|−13104|436|
|\(b=0,d=2\)|25084|8208|−9348|−15284|−2418|
|\(b=1,d=2\)|32560|16212|854|−27662|−5824|

In the three \(d=2\) categories, the local column lower is nonincreasing when the genuine 5 rank \(p\) moves from 0 to 1 to 2, with \(p\) clipped at \(j\). Its respective differences \(0\to1,\ 1\to2\) in columns \(j=0,1,2,\ge3\) are:
\[
\begin{array}{c|rrrr}
b=0 &(0,0)&(-2130,0)&(-2478,-2168)&(-1274,-964)\\
b=1 &(0,0)&(-9886,0)&(-12666,-4292)&(-8022,-2026)\\
b=2 &(0,0)&(-11062,0)&(-19078,-13832)&(-10570,-7006).
\end{array}
\]
The \(d\le1\) floor uses only the three local physical states \((d,p)=(0,0),(1,0),(1,1)\) and actual \(b=0,1,2\). To reproduce all finite rank arithmetic without a source scan or a cap-profile sign filter, the following short pseudocode computes exactly the local bound. Append exterior labels as named separators in their true order; below, one need only use enough such separators to represent gaps 0 through \(\max(3,j)\). \(\#_X\) counts the indicated finite genuine insertions, not a weight.

    terminal = 501*((b+1)*(d+1)+min(b,d)+1) + 252*(d+1)+5472*(b+1)+16852
    J = tape_with_9_at_gap(j)
    S = 6120
    for w in ins(J,8,d;[]): S += -662 + 212*#ins(w,5,p;[8,9])
    for w in ins(J,7,b;[]):
        S += 3324
        for t in ins(w,8,d;[]):
            S += 264
            for s in ins(t,5,p;[8,9]): S += 42 + 198*[7<5 in s]
    C = S
    for i in 0..min(3,j):
        Q = tape_with_6_9_at_gaps(i,j)  # 6 first on a tie
        B = 1284
        for t in ins(Q,8,d;[]):
            g = [8<6 in t]
            B += -1206+1764*g + (-156+396*g)*#ins(t,5,p;[8,9])
        for w in ins(Q,7,b;[]):
            f = [6<7 in w]
            B += 2268 if f else 156-48*#ins(w,4,b;[6,7,9])
            for t in ins(w,8,d;[]):
                u = f+[8<6 in t]
                H = 0 if u=2 else b
                Z = 0 if u=2 else min(b,p)
                B += -753+792*u
                for s in ins(t,5,p;[8,9]):
                    v = [7<5 in s]
                    if u!=1 or v=0: B += -244+240*u+120*v
                for r in ins(t,4,H;[6,7,9]):
                    B += -280+240*u
                    for s in ins(r,5,p;[8,9]):
                        v = [7<5 in s]
                        if u!=1 or v=0:
                            B += -152+120*u+60*v
                            B += (-60+36*u+18*v)*#ins(s,2,Z;[4,5])
        C += min(0,B)

Three foundational points prevent a fictitious sign arithmetic: (i) 5's cap \(p\) is common to all the debit and terminal terms; (ii) restoring 2 uses the actual gathered positions of both 4 and5 and preserves the two tied orders, never separate rank averages; (iii) tail 9 columns are added with *their actual multiplicity*, at most two after \(j=2\). Consequently, even charging every negative optional \(j\)-band and dropping positive optional bands, the four respective universal bounds are 34052, 51148, **3824**, 9462. The floor proof has no dependence on a cutoff-profile census or the source ledger. Its fixed finite local rank table should still be described as such, not as a wholly table-free formula.

## 4. Transfer to A1 and A3 with coherent original coefficients

Use the same prefix-moment definition from §1 for the other rows. The actual I11 populations for \(A=1,2,3\) are \(8,6,5\); its signed rate is population times \(-10+6u+3v\). Every adverse coefficient retained in §§2–3 is at most \(\lambda=(4/3,1,365/402)\) times the A2 adverse coefficient. For the old G15 pieces this follows by cross multiplication of the fixed moments (with A1's older maximum \(39/38\)); I11's ratios \(8/6,1,5/6\) are covered, and I255's negative-only ratios are covered (\(0,1,470/662\)). Compare positive coefficients separately for each true rank atom, specifically:
- 95 gets its total \(B_{95}+3vN_{95}\), not an independently scaled hit without baseline. A1 coefficients are \(142,382\), A2 \(42,240\), A3 \(52,238\), respectively for \(v=0,1\).
- I159 with high compares \(382,240,238\); I191 with high compares \(966,558,579\). I303/319's combined positive minimum compares \(3076,2268,2212\), retaining exactly one legal 4 restore for this comparison.
- I47,31,63 positive rates scale; A3's separately smaller I11 double-high coefficient is reconciled **together** with each actual I15 restore and \(m\) of its retained gap-zero 2 restores. In that high case, 4 in real gap zero precedes 6 and7, and only 8 can split before it, so \(m\le2\). Hence \(84+10m\ge(365/402)(88+12m)\). All other double-high rates transfer individually; A1's I11 high coefficient is exactly \(4/3\) of A2.
- The genuine terminal fixed positive \(B_I\) for \(I=127,223,383,447,511,639,767,895,1023\) scales individually. In particular the A1 I895 ratio is exactly \(4/3\).
Also the omitted actual one-high \(v=1\) groups remain positive for each A: I15/11 rates are at least \(114-8\cdot3,28-6\cdot3,30-5\cdot3\), respectively. All these comparisons scale the resulting bound, never substitute an equal conditional exterior or early-prefix distribution.

## 5. Closed physical replay

1. True exterior chain with absolute closed masks \((2,1035,3231,7327,15871,32255)\), literal list \((2,11,159,159,511,511)\). Width5 and degree vector \((2,3,4,9,5,8,8,7,9,9,9,7,4,4,1,1)\). The real \(a,b,d,c,p=(2,0,2,4,2)\). Original \(N=160852\), hits \((44436,72420,49414,67520,52956)\), raw **13070**. I11's original \(N=2478,R=-12162\). Its two genuine zero-high bands with \(5<7\) and \(7<5\) give respectively \((384,-3840),(600,-4200)\), and four genuine one-high bands give negative rates even with \(7<5\). I15's separate raw is \(-20716\).
2. True first exterior labels incomparable: absolute closed masks \((3,9,3083,7327,15871,32255)\), selected E literals \((3,9,11,159,511,511)\), so actual cumulative support 11 at \(F\) though F's literal mask 9 misses 1. True width5 and degree vector \((1,4,5,9,6,8,8,8,9,9,9,9,7,4,1,1)\). Selected original \(N=225703\), hits \((63604,87636,53751,114404,77427)\), raw **81365**; ambient \(N=371904,R=187956\), not pooled in the proof. I11 separately raw \(-28760\).
Both controls have antichain \(\{3,5,6,7,e\}\) and chain cover \((0,2,4,6,9),(1,5,8,e_4,e_5),(3,F,e_2,e_3),\{7\},\{e\}\). All fixtures were replayed with true closed masks and original labeled comparisons. This proof gives a fixed local finite-rank envelope, not a fully table-free proof. It adds no original source-ledger credit and makes no claim on the other genuine cumulative masks.
## Independent audit
Exact four first pairs (1,11),(2,11),(3,9),(3,11); first literal2 saturates its nine marked incomparables and therefore physically excludes F literal9. No broader cumulative mask or F-first claim. Independently enumerated each eligible old ideal using old predecessor bits, weighted each old word by n−max rank of true A+1, and independently evaluated each resolved old hit. All 20 published A2 tuples and claimed A1/A3 scaling inputs reproduced.

For the local rank arithmetic, I independently enumerated the true marked suffix words of each prefix ideal and nondecreasing actual gap vectors, fixing gap(9)=j and grouping by live gap(6) when 6 remains. Added only comparisons with both ends pending to the original fixed moment. Clipped 4 and 2 to real gap zero in double-high, and selected first slot for the one positive I303 restore; imposed wider adverse caps consistently. All four rows of per-column minima and all twelve pairs of 5-cap step differences reproduced. The net floors are 34052,51148,3824,9462. Column j>=3 is stationary because all split-capable pending marks except actual 6 have cap <=2; actual 6<9 is kept on the j=3 tie. At most two such columns, not three, since 9 cap <=4.

One-high with actual 7<5 uses combined I15/I11: 4 lies before 6 or 7, and 8 necessarily cannot split its gap before 4 (if 6<7 is the hit then 6<8; otherwise 4<7<5<8). Genuine 2 restores before both 4 and 5 with upper bound three, allowing all three A rays to discard the combined positive group. Double-high has 5<8<6<7, so v=0; genuine gap-zero 4 cannot have 6,7,9 before it, hence at most 8 splits the gap before 4, making at most two retained 2 slots. The A3 combined 84+10m versus (365/402)(88+12m) is valid there. Favorable restoring 4 at the first true slot respects real cap and all applicable prerequisites. The 5 clock is held common on both signs, and no rank-9 column assigns a separate 5 cap.

Original DFS reproduces (N,raw)=(160852,13070) and selected (225703,81365), second ambient (371904,187956), I11=(2478,−12162),(6530,−28760); independent degree replay confirms both Δ9. Minor erratum in the original second fixture: from the stated absolute masks the exact degree sequence is (1,4,5,9,6,8,8,8,9,9,9,9,7,4,1,1), not the sequence with F degree 7. Width5 and all raw counts unaffected (the stated chain cover and width-five witness both check). Fixed local rank arithmetic remains sign-bearing; not a wholly table-free proof, no whole-profile sign scan or grade expansion.
