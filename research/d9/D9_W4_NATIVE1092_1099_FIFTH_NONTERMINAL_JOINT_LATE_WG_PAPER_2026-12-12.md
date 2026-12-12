# Native #1092/#1099: fifth X above D,F but incomparable with G, a genuine joint-late gate

Use the true native marked lower ideal on the four original roots and roof chains \(A=(r,6,8,10)\), \(B=(s,7,9)\), with cross relation \(A_c<B_3\), \(c=1,2\) for #1092/#1099. The retained original \(P\) has width four and D9. The actual roof-free exterior is \(K_1<K_2\), both incomparable to u. Exactly five other exterior names are \(W,D,F,G,X\), with \(W\parallel K_2\), all four other names truly succeeding \(K_2\), and
\[
X>D,F,\qquad X\parallel W,G.
\]
Use the original \(q=[u\prec b]\), \(v_0=[v\prec u]\), \(Q=3N_q-Z,V=3N_{v_0}-Z\). This note proves \(15Q+2V>0\) for the whole genuine gate in which \(W,G\) each truly succeeds the entire roof. Some other original-P diagrams have direct fixed pair exits. A nonnegative score alone precludes simultaneous strict \(2/3\) majorities in the two original directions; it gives a fixed balanced pair if those stated original directions are themselves both majorities.

## 1. Actual structure, omissions and nonempty samples

We must have \(W\parallel D,F\) (an upper comparison follows from \(X\parallel W\), a lower comparison from \(W\parallel K_2\)); \(W<G\) is the only possible W/G comparison. No G can truly precede D or F, as then \(G<X\). D,F may be genuinely related or not, and G can truly follow neither, one, or both of them.

The roof exterior budgets at \((r,s,6,7,8,9,10)\) are \((6,4,5,4,5,5,5)\) and \((6,4,6,4,5,6,5)\). If a roof point R is not a true predecessor of X, the two K, both D,F, and X are all incomparable with R, accounting for five real names. Thus literal s,7 necessarily precede X. Any missed roof point of budget 5 must truly precede both W and G; one of budget 6 must truly precede at least one. All omissions form the terminal part of the A-chain and possibly 9; the X ideal can be described by an A-prefix and a B-prefix, with B length at least two and \(A_c\) required if B3 is included. No stronger restriction on possible X roof ideals holds from width and degrees alone: for any compatible such ideal, take D and F with only genuine roof predecessor s, no D/F relation, and both with X as their only actual successor; take W,G above the full roof, independent of D,F,X and each other. Use \(K_1\parallel W\) or \(K_1<W\). All roof omissions with budget5 or6 are paid by W,G; s,7 both pass. Each of D,F has exactly eight comparable names (four roots, both K, s, X), so degree nine is permitted; remaining degrees are checked immediately by their stated relations. The four-antichain \(\{D,F,9,10\}\) and the four-chain cover
\[
(a,u,r,6,8,10,W),\quad(b,s,7,9,G),\quad(v,K_1,K_2,D,X),\quad(F)
\]
give exact width four. The same construction with \(W<G\) also retains width and D9.

Concrete #1092 full predecessor masks appended at indices 11 through 17, with order \(K_1,K_2,W,D,F,G,X\):
- \((11,2059,4095,6175,6191,8191,55487)\) is \(W\parallel G\), both above the full roof, and X misses both maxima 9,10. Degree vector \((1,3,4,9,6,8,9,9,9,9,9,8,9,5,9,9,4,6)\); \((Z,N_q,N_{v_0})=(3232684,1065152,1193438)\).
- \((11,2059,2047,6175,6191,16383,55487)\) has \(W<G\) genuinely and X again misses both maxima. Degree vector \((1,3,4,9,6,8,9,9,9,9,9,9,9,5,9,9,3,6)\); \((Z,N_q,N_{v_0})=(1644766,542368,602567)\).
- \((11,2059,1535,6175,6191,6911,57343)\) is outside the proved joint-late gate: X is above the whole roof, W misses 9, G misses 8 and 10, and \(W\parallel G\). Degree vector \((1,3,4,9,6,8,8,9,9,9,9,9,9,7,9,9,6,2)\); \((Z,N_q,N_{v_0})=(3927904,1299091,1420271)\), so the original fixed weighted score is still positive. This is not evidence of general positivity.
In each example \(\{6,7,D,F\}\) is a four-antichain, and the same four-chain cover works, except in the third example use \((a,u,r,6,8,10,W),(b,s,7,9,G),(v,K_1,K_2,D,X),(F)\), which still holds. Counts use the literal ideal recurrence (count marked inverse at the step adding b or u); they are fixtures only, not the proof.

There are direct fixed-pair subgates valid even if W or G can move in the roof. If D,F genuinely incomparable, set \(I_D,I_F\) to their actual roof predecessor ideals. Their other predecessors agree, and their successors differ only possibly in G, since X is a common actual successor. If the sum of the directional roof predecessor difference size and the opposite successor-difference indicator is at most one in **each** direction, the one-blocker comparison applies. In particular, equal actual roof ideals suffice. Another fixed pair is X,G when both truly succeed D,F and \(W\parallel G\) with \(|I_X\setminus I_G|,|I_G\setminus I_X|\le1\). If \(W<G\), the same conclusion holds when \(I_G\subseteq I_X\) and \(|I_X\setminus I_G|\le1\), as W is then the sole extra nonroof predecessor of G and their successor sets both are empty. In these X/G statements the direct single missing predecessor swap of the Lambda proof applies (the blocker whose own predecessor is not already common would create a second true difference, excluded).

## 2. W and G both genuinely above the whole roof: same final slot, real multiplicity

Fix the actual relative order of D,F, naming the first D within this counting class (this does not relabel the original scored comparisons). Regardless of any comparability of the pair, the actual order of these three names in this class is \(D,F,X\). Let \(m\in\{0,1,2\}\) be the deepest member of this actual two-name order that is a true predecessor of G, or zero if none. Neither X nor any other actual base name is an unrecorded predecessor of G. Write \(\eta=[W\parallel G]\), \(\epsilon=[W\parallel K_1]\). In every genuine roof word W and G are at gap 7. Their only extra restriction within that gap is G after actual base predecessor m when that predecessor also occupies the gap; and W precedes G if \(\eta=0\).

If q of D,F,X occupy gap7, write \(p=[m+q-3]_+\) for the number of terminal base positions that must precede G. With W before G, G can occur after \(\ell=p,\ldots,q\) such positions and W can use any of \(\ell+1\) true preceding slots, yielding
\[
T_<(q,m)=\binom{q+2}{2}-\binom{p+1}{2}.
\]
If \(G<W\) is also allowed, the extra count is
\[
T_>(q,m)=\sum_{\ell=p}^{q}(q-\ell+1)=\binom{q-p+2}{2}.
\]
Same-gap relative orders are named orders; neither coefficient replaces a factorial of distinct labeled words.

Use the established b-zero root reinsertion and exact K-chain signed sums from the previous proofs. True positive b slots add nonnegative Q,V. If actual first base gap \(d<7\), W cannot be first nonK and the signed contribution per W/G completion is \(S(d)\). If \(d=7\), all actual base labels and W,G share gap7. In W-before-G, W is literally first in exactly \(4-m\) completions. That part uses \(H(7,7)=10-19\epsilon\); all other completions use \(S(7)=27\). In G-before-W no W-first completion is possible. Consequently the grade at \(d=7\) is a single constant
\[
c_{m,\epsilon,\eta}=(4-m)(10-19\epsilon)
+\left(10-\frac{m(m+1)}2-(4-m)+\eta\frac{(4-m)(5-m)}2\right)27.
\tag{1}
\]
This formula also covers W having a real relation to K1; only \(\epsilon\) controls that part.

Let \(x\le y\le z\) be the effective true cutoffs of the three actual base labels D,F,X in this order, and \(B_x(k)=\sum_{i=x}^k S(i)\). In a roof word \(z\) is precisely the last rank of the genuine roof ideal \(I_X\), not a bound based on D or F separately. If F occurs at gap k≤6, put X at an allowed gap from \(\max(z,k)\) to 7: when X is earlier than 7, q=0, and when it is at 7, q=1. Their total weight is \((1+\eta)(10-\max(z,k))\). If F is at 7 but D earlier, then q=2; the actual W<G and G<W multiplicities are \(6-[m=2]\) and \(6-3[m=2]\), respectively. The exact full joint signed total over all W/G orders in the fixed D/F class, at that actual roof word, is therefore
\[
L(x,y,z)=(1+\eta)\sum_{k=y}^{6}(10-\max(z,k))B_x(k)
 +\bigl(6-[m=2]+\eta(6-3[m=2])\bigr) B_x(6)
 +c_{m,\epsilon,\eta}.
\tag{2}
\]
The full note uses this one integer joint readout, not two separate estimates for the two relative orders of W and G.

## 3. Scalar boundary and fixed true room for the sum

Choose a genuine roof root \(\tau\in I_D\) of the first of D,F, fixed before choosing the roof word; necessarily \(\tau\in I_X\). Let \(h=1\) when the true first roof letter is \(\tau\), \(h=2\) otherwise, so \(x\ge h\). The same three-endpoint argument as the previous fifth-terminal proof gives
\[
L(x,y,z)\ge\min\{L(h,h,z),\,L(h,z,z),\,L(z,z,z)\}.
\tag{3}
\]
For \(x\ge3\) raising both earlier cutoffs to z only removes positive-\(S\) states with D before gap7. Lowering actual x=2 to1 only adds \(S(1)<0\) if h=1. For fixed x=1,2 the exact signed layer dropped by raising y from k to k+1, for \(k<z\), is \((1+\eta)(10-z)B_x(k)\), from (2); this changes from negative to positive at most once. Thus the minimum in y is at one endpoint. All counts in (2) remain genuine and nonnegative beforehand.

Substituting (1) into (2) at these three boundaries gives a lower sequence independent of \(m,\epsilon,\eta\), hence valid even when the two D/F order classes have different m. To reproduce it use \(S=(-36,-18,5,27,42,44,27)\) and \(B_1=(-36,-54,-49,-22,20,64,91)\); at \(x=z\), \(B_z(k)=B_1(k)-B_1(z-1)\) for \(k\ge z\). The sequences for actual \(z=2,\ldots,7\) are
\[
 h=1:\ (-968,-788,-510,-188,94,117),\qquad
 h=2:\ (1146,1164,1195,1101,513,117).
\tag{4}
\]
For instance the first coefficient is attained at \(x=y=1,z=2,m=2,\epsilon=1,\eta=1\), whereas \(z=7\) has floor 117 from \(x=y=z=7,m=2,\epsilon=1,\eta=0\). This is checking only fixed local scalar boundaries; no original P or exterior order cases are scanned.

The true roof ideal \(I_X\) is \(A_{1..a}\cup B_{1..b}\) with \(b\ge2\) as proved in Section 1. Aggregate the exact rank z of this one actual ideal by the binomial prefix-count formula of the previous above-10 terminal note, with no before-9 marker needed. Explicitly, fix first roof letter \(\xi=A\) or B. From its coordinates \((i_0,j_0)\) count true prefixes to \((i,j)\) by \(F(i,j)=\binom{i+j-1}{i-i_0}\) if \(j\le2\), or \(F(i,3)=\sum_{t=c}^iF(t,2)\) if \(j=3\), with zero outside the first-letter support. The exact true continuation count is \(G(i,3)=1\), and \(G(i,j)=\sum_{t=\max(c,i)}^4\binom{t-i+2-j}{t-i}\) if \(j\le2\). The z≤k count is \(\sum_{i+j=k,\ i\ge a,\ j\ge b}F(i,j)G(i,j)\); successive differences give the actual per-z counts. Apply the first row of (4) for \(\xi=\tau\) and the second otherwise. Collecting these two-prefix binomial products gives:
\[
\begin{array}{c|rr|rr}
&\multicolumn{2}{c|}{\#1092}&\multicolumn{2}{c}{\#1099}\\
(a,b)&\tau=r&\tau=s&\tau=r&\tau=s\\\hline
(0,2)&-&11648&-&12240\\
(1,2)&8648&12368&7108&12780\\
(1,3)&8990&8123&-&-\\
(2,2)&10142&15266&8128&14541\\
(2,3)&9124&8673&7110&7948\\
(3,2)&10382&16376&9262&15675\\
(3,3)&7312&7731&6192&7030\\
(4,2)&5728&7823&5377&7472\\
(4,3)&3978&3978&3627&3627
\end{array}
\]
Every primitive is positive. It holds for each actual D/F relative order with the same original named \(q,v_0\) and original whole count. Thus \(15Q+2V>0\) on this entire joint-late gate. For #1092, X missing both roof maxima 9 and 10 forces this gate directly by the two budget-5 arguments and exhausts that omission pattern. If W and/or G lacks a true roof predecessor, interleaving them at actual earlier roof gaps can change the first nonK identity and the past-predecessor boundary m is no longer a final-gap statistic. This gate does not establish those moving cases, nor exhaust the native keys. No full-P negative example for the same score is asserted.
## Independent review

The true roof capacity, exact two-name insertion factors, all tied slot counts, fixed-I_X stop rank envelopes and actual fixture counts were independently reproduced. The smallest reserve is 3627. This is a paper proof for the stated true joint-late condition only, and changes no entire original key grade.
