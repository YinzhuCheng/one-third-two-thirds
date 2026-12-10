# Width four #498 r1: all true short root cutoffs

The native score is \(3(3[21]+[43]+2[54]+3[65]+2[76]+2[87])-13\), original tape 012345678 and mode 0. Fix one actual exterior order. Take \(h_3=0,\ h_6,h_7,h_8>0\) and real root cutoffs \(h_4,h_5\le2\). The [root5-early](./D9_W4_NATIVE_498_R1_TRUE_ROOT5_EARLY_PAPER_2026-12-10.md), [root4-early](./D9_W4_NATIVE_498_R1_TRUE_ROOT4_EARLY_PAPER_2026-12-10.md), [two roots at cutoff one](./D9_W4_NATIVE_498_R1_BOTH_ROOT_CUTOFFS_ONE_PAPER_2026-12-10.md), and [two roots at cutoff two](./D9_W4_NATIVE_498_R1_BOTH_ROOT_CUTOFFS_TWO_COMMON_GUARD_2026-12-10.md) guards already cover the equal or zero cases (for two roots at cutoff two and \(h_6=1\), use the [paper room](./D9_W4_NATIVE_498_R1_BOTH_ROOT_CUTOFFS_TWO_H6_ONE_PAPER_2026-12-10.md)). The [unequal guard](./D9_W4_NATIVE_498_R1_H4_ONE_H5_TWO_HIGH_H6_COMMON_GUARD_2026-12-10.md) covers \((h_4,h_5)=(1,2),\ h_6=3,4\). The following common account completes the other six regimes, without relabeling any arrow or cutoff.

Write \(x=h_4,\ y=h_5,\ h=h_6,\ q=h_7,\ p=h_8\). The real relations \(4<7,\ 5<8\) imply \(q\ge x,\ p\ge y\). Here \(\min(x,y)=1\), so \(h_1,h_2\le1\) (both names precede both roots). In the literal both-late room use actual roof gaps \(a=g_4\le\min(x,k), b=g_5\le\min(y,l)\) where \(k=g_7,\ l=g_8\); \(a,b\ge1\). Keep the six ordered roof shuffles \(4758,4578,4587,5478,5487,5847\) only when their gaps are weakly ordered; this preserves both real orders in ties whenever both are allowed. For each such ordered scaffold put
\[
 N=1+h+\#\{t\text{ a roof}:g_t\le h\},\quad
 L_t=\min(N,1+g_t+\#\{\text{roofs preceding }t\}),\quad
 Q=6([5<4]+[8<7])-7,\quad P=Q+3,\quad K=QN+9L_5-6L_7.
\]
The same literal base-slot identity as in the existing unequal guard gives
\[
 8K+27N+3P+9+A(K-P)+9B(N-1),
\qquad (A,B)\in\{(0,0),(2,2),(3,0),(7,3)\}.
\]
The four pairs correspond respectively to actual \(h_1,h_2=(0,0),(1,0),(0,1),(1,1)\); the only possible late base gap is 1. In particular the use of common arithmetic does not mean the \((1,2)\) and \((2,1)\) rooms are symmetric.

At each \((k,l)\) sum the legal \(a,b\) and shuffles for each base pair, then take the minimum. For fixed actual \(q\) keep the full \(q\times p\) rectangle, minimizing over a single \(p\ge y\) rather than choosing a different \(p\) for each row. Denote this lower bound by \(B_h(q)\), with \(x,y\) understood. The six fixed 5-by-5 arithmetic matrices under this rule give the rectangle rows shown below; only actual \(q\ge x\) is listed.

\[
\begin{array}{c|r|l|l}
(x,y)&h&B_h(q)&\text{net lower bound}\\\hline
(1,2)&1&(-386,-163,933,2734,4631)&(984,2443,4959,8364,12049)\\
(1,2)&2&(-764,-2122,-2074,-1036,992)&(823,414,1779,4682,9123)\\
(2,1)&1&(980,2264,3147,4030)&(3854,6826,9581,12520)\\
(2,1)&2&(59,1439,3574,4489)&(2956,5983,10313,13971)\\
(2,1)&3&(127,1451,3331,5061)&(3320,5973,9903,14673)\\
(2,1)&4&(195,2073,4293,5858)&(3544,7009,11145,15774)
\end{array}
\]

## Actual reserves used in the last column

The last column is \(B_h(q)+78+T(h,q)-D(h,q)+U(h,q)\). The 78 is the [root5-early lower bound](./D9_W4_NATIVE_498_R1_TRUE_ROOT5_EARLY_PAPER_2026-12-10.md), read on the restriction that 5 is *physically early* in the real words. It discards the positive skeleton where actual 5 and 8 are early and 4 and 7 are late; it also discards the both-roots-early skeleton with only actual 7 late. Thus \(T\) and \(U\) are unused in this 78. The existing [alternate root4 account](./D9_W4_NATIVE_498_R1_TRUE_ROOT4_EARLY_PAPER_2026-12-10.md) gives for 4 physically early, 5 physically late the debit \(D(h,q)\), paid once with the discarded actual-only-7-late bank
\[
 T(h,q)=\sum_{k=1}^{q} \big(369N_0-306\min(N_0,4+k)+774\big),
 \qquad N_0=4+h+[k\le h].
\]
The remaining discarded early-5/8, late-4/7 bank is distinct from \(T\), from \(D\)'s source words and from the both-roots-late account. At each real \(k=1,\ldots,q\), \(a=1,\ldots,\min(x,k)\) it gives the same two-early-roof floor \(31N+144\) with \(N=3+h+[a\le h]+[k\le h]\), so
\[
 U(h,q)=\sum_{k=1}^q\sum_{a=1}^{\min(x,k)}
   \big(31(3+h+[a\le h]+[k\le h])+144\big).
\]
There are three real post-base holes for 3; each leaves \(N+1\) genuine 6 holes because \(h>0\). Their earlier identity gives the floor \(13N+45+3(6(N+1)+27)=31N+144\) on the whole actual block. At the bottleneck \((x,y,h,q)=(1,2,2,2)\) there are only two such \(a,k\) pairs, each with \(N=7\) and reserve 361; they cover the coarse deficit 308 with margin 414. Nothing is claimed from a slot hidden by the actual cap on 4.

This proves full closure of the stated **local** short-root room. The new unequal regimes are **structured finite**: the six common 25-entry matrices carry the sign and have been independently replayed. No native exterior-pattern or original-key scan is used. The remaining positive-root cutoff scope of this reference has \(\max(h_4,h_5)\ge3\); nothing here claims coverage of other #498 references or ambient width four.
