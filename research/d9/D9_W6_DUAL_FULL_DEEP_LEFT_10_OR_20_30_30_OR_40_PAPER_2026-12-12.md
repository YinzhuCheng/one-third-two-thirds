# Width 6, one actual short left pure 10 or 20, real 30 and 30 or 40, one real right pure, two full mixed windows

Author proof note. This proves on one actual cut and one original fixed path
\[
H/Z\le8.72\quad\text{if short left }10,\qquad H/Z\le9.19\quad\text{if short left }20.
\]
The respective net reserves are \(1.84Z\) and \(.43Z\). Mathematics and origin-key credit are separate.

## Real geometry and complete capacity

Order the roles as \(R,X,L,Y,A,B\). Here \(R=0b\), \(1\le b\le4\); \(X=x_00\) where \(x_0=1,2\) (i.e. 10 or 20); \(L=k0\), \(k=3,4\); \(Y=30\); and the two real distinct full mixed windows are \(A=22,\ B=13\). For \(k=3\), \(n_3=2\); for \(k=4\), \(n_3=f_4=1\). Thus \(n_3+f_3+f_4\le2\) forces \(f_3=0\) in both, excluding 31. Distinctness of the full mixed types forces 22/13. The opposite near-full inequality is \(n_0+f_0+f_1\le2\); \(f_1=1\) and at most one of \(n_0,f_0\) is supplied by R, so every indicated b is permitted. The other capacities follow immediately, with no other near-full windows.

Both short types force \(L_2<U_1\). Write the actual exterior chart as \(LLU^iLU^{j-i}LU^{4-j}\), so \(i,j\) are the number of upper points before \(L_3,L_4\) respectively. Real \(X=10\) forces \(i=0\), but \(X=20\) does not. Real \(B=13=[L_3,U_4]\) forces \(i\le3\). Real R gives \(j\le b\), with 04 retaining its genuine last chart. Full feasibility of the windows thus gives \(0\le i\le\min(3,j)\), \(0\le j\le b\), and the extra \(i=0\) trigger only for 10.

A nondecreasing lower cut \(L_{q_\ell}<U_\ell\) tests \(q_\ell\le2+[i<\ell]+[j<\ell]\). Consequently the cut adds upper bounds \(i\le I,\ j\le J\): \(I\) is one less than the first \(\ell\) with \(q_\ell\ge3\) (4 if absent), \(J\) one less than the first with \(q_\ell=4\) (4 if absent); conditions \(q_\ell\le2\) add nothing. There is always the mandatory \(i=j=0\) chart. In particular, for each fixed present i, its j-charts are exactly a **prefix** of \(j=i,\ldots,b\). No separate lower cut or impossible state is invented.

For a genuine check, \(X=20,R=04,i=3,j=4\) is real. At \(L=30\) the scaled moments \((Z,M_{BR},M_{AB},M_{LX},M_{YX})=(64,64,64,18,18)\), and \(M_{LY}=0\) because names L and Y are truly identical windows. At \(L=40\) they are \((78,78,78,32,22)\) with \(M_{LY}=14\). The real left extra interval \([0,L_1]\) appears in L only, but it then changes several comparisons and the common weight together. Real \(R=03\) uses \(U_4\) and cannot use \(j=4\); B always ends at \(U_4\) even when R is a shorter right window. For \(R=02,L=30,X=20,i=j=2\), real \((Z,M_{BR},M_{AB})=(436,12,292)\); this is not obtained with the old \(i=0\) support.

## The same global price theorem for both true X

Use genuine signed moments under the full common weight, including both truly repeated names even when \(L=Y=30\). Let \(C=M_{XR}\), \(W=(M_{AR}+M_{AX}+M_{BR}+M_{BX})/4\), \(K=M_{AB}\). In role order put
\[
D=((Z-C)/2,\ (Z+C)/2,\ (Z+C)/2+M_{LX},\ (Z+C)/2+M_{YX},\ Z/2+W+K/2,\ Z/2+W-K/2).
\]
Thus \(M_{LX}\) and \(M_{YX}\) are carried separately; true repetition makes their values equal, not their labels or path charges. In the distinct \(L=40\) case, the additional left pure curl \(M_{LY}-M_{LX}+M_{YX}\) is the integral of \(|X|(|Y|-|X|)(|L|-|Y|)|R||A||B|\), and is positive. This one formula covers genuine repeated and distinct cases. With \(E_{ij}=M_{ij}-D_i+D_j,\ F_{ij}=5M_{ij}+6D_j,\ G_{ij}=5M_{ij}-6D_i\), choose:
\[
\begin{array}{c|rrrrrr}
& R&X&L&Y&A&B\\ \hline
a\ (10)&19&2&0&0&0&10\\
c\ (10)&0&10&20&18&0&3\\
P\ (10)&135&470&605&565&450&275\\
Q\ (10)&-225&-465&-630&-620&-360&-285\\ \hline
a\ (20)&20&8&0&0&7&19\\
c\ (20)&0&0&8&5&6&1\\
P\ (20)&120&535&675&635&355&200\\
Q\ (20)&-200&-520&-570&-550&-430&-315
\end{array}
\]
The three proved inequalities for distinct real names in the same genuine cut are
\[
100E_{ij}\le(a_i+c_j)Z,\quad
100F_{ij}\le[P_i+6(a_i+c_i+c_j)]Z,\quad
100G_{ij}\le[Q_j+6(a_j+c_j+a_i)]Z.
\]
For any actual path \(s,v,\ldots,u,t\), the three weighted interior edges use each actual interior outgoing row except u and incoming column except v once. The interior potentials leave \(6(D_v-D_u)\), making the actual end contribution \(F_{sv}+G_{ut}\). The two missing prices \(a_u,c_v\) are restored exactly once. This yields \(100H\le[6\sum(a+c)+P_s+Q_t]Z\); the maximum is no larger than \(492+605-225=872\) or \(444+675-200=919\), respectively. No original end pair or inner ordering needs separate treatment.

## Symbolic row-prefix certificate

Let \(g_{ij}\) be the scaled slack of one of the preceding three local inequalities on the genuine chart \((i,j)\), with endpoint roles fixed before any bounds. The slack bound for fixed genuine \(k,b\) is
\[
\mathcal L=\min_{0\le q\le b}\sum_{j=0}^{q}g_{0j}
 +\sum_{i=1}^{\min(3,b)}\min\left(0,\min_{i\le q\le b}\sum_{j=i}^{q}g_{ij}\right),
\]
dropping the sum over positive i in the 10 case. This holds because each exact row is present in one prefix or absent, and row 0 is mandatory. It relaxes shared J across the rows, so it avoids signing complete cut pairs \((I,J)\). It does not separate the score difference from the true mass. A prefix sum is formed before taking negative part, and no chart is charged more than once.

For self-contained coefficient reconstruction, use the true chronological gap list on \(LLU^{i}LU^{j-i}LU^{4-j}\). For a span \(w(l,r)\) sum chronological gaps from l to r, with zero if reversed. Using endpoints \([l_i,r_i]\), the exact raw signed earlier-positive area is
\[
w(l_i,r_j)^2-w(l_i,l_j)^2-w(r_i,r_j)^2+w(r_i,l_j)^2-|I_i||I_j|.
\]
Multiply it by the four other named lengths (two names of type 30 still supply two factors), or take all six lengths for Z. Each homogeneous degree-six moment at \(14!\) scale is evaluated by the exact Gamma recurrence \(B(\varnothing;e)=1,\ B(S_1,\ldots; e)=\sum_{g\in S_1}(e_g+1)B(S_2,\ldots;e+\mathbf 1_g)\), with \(e=0\) initially and sets \(S_m\) the chronological gaps of the corresponding span. The \(R,X,L,Y,A,B\) intervals are \((L_4,U_{b+1}),(L_{4-x_0},U_1),(L_{4-k},U_1),(L_1,U_1),(L_2,U_3),(L_3,U_4)\). Compute \(10^4(\mathrm{cap}\,Z-E)\) (or F,G) as \(g_{ij}\), cap being the coefficient on the previous display divided by 100. The minima below are over labelled local comparisons and the permissible real endpoint depths; no complete path/cut is signed.

Strict positive slack minima at scale \(10^4\cdot14!\):
\[
\begin{array}{c|r|r|r}
 & E&F&G\\\hline
10&215200\ (A\to Y)&142800\ (Y\to X)&651200\ (A\to Y)\\
20&151500\ (X\to B)&2752000\ (Y\to X)&951000\ (A\to B)
\end{array}
\]
In the \(20\) row for E, the two exact zeros \(L\to X,Y\to X\) follow from the true nesting potential and have cap zero. Other roles strictly clear. The minimum for \(10/E\) uses \(b=1,k=4\), with row values \(2103200,-1888000\); for \(10/F\) use \(b=4,k=4\), with row \((129722700,-57698500,-41723000,-21720700,-8437700)\); for \(10/G\) use \(b=1,k=4\), with row \((651200,22232000)\). In the X20 tight three roles E,F,G, the true (b,k) are respectively (4,4),(4,4),(1,4); the minima of the row prefixes, listed by increasing \(i\), are respectively
\[
(2232000,-2080500,46500,91200),\quad
(70475000,-45442500,-18722500,-3558000),\quad
(12298500,-11347500).
\]
This also identifies the exact value of respecting prefix geometry: in the \(20/E_{XB}\) local inequality the chart-by-chart optional negative sum fails at \(-450300\), while genuine row prefixes recover \(151500>0\). In the tight true \((b,k)=(4,4)\), the \(i=1\) row consists of \((280800,-1121700,-707700,-531900)\); its true initial positive chamber cannot be deleted if any later deficit is retained. The \(i=2,3\) rows likewise cannot contribute negative amounts on any actual prefix. This failure is an auxiliary bound failure, not a failed original H.

No source keys claimed.

## Independent review and frozen source join

This reviewed version has bounds 8.72 (left 10) and 9.19 (left 20). The genuine two-index gate and the necessity of paying the signed chart row as a prefix, including the real (i=1) positive leading cell, were independently reproduced. Exact source selection: 188 new keys (56/132), ranges 21610–21611, 21911–21913, 21988–21991, 21996–22000, 22267–22268, 22568–22570, 22645–22648, 22653–22657, 28175–28176, 28179–28180, 31193–31195, 31199–31201, 41942–41944, 42583–42588, 42759–42768, 42779–42792, 43340–43342, 43981–43986, 44157–44166, 44177–44190, 54792–54794, 54798–54800, 60751–60756, 60763–60768, 85346–85349, 85354–85357, 94470–94479, 94490–94499, 114173–114177, 114183–114187, 126462–126475, 126490–126503. Sorted decimal ID LF digest `804388733d131b71d35d8558ca9e567a7e9bb87cd484ef25d921faac03bbed6c`; frozen TSV hash `f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae`. No overlap with initial overlay or accepted 3+1 scopes (true left double 10/20 or left 10,20 and one deeper pure window), nor earlier varied 2+2 branches. Source selection does not test positivity.
