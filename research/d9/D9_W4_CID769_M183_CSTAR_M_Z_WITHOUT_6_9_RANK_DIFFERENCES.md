# M183: charging adjacent release ranks when C* waits for M and z

**Precisely scoped paper result.** In the exact-width-four D9 native 085 phase 0/mode 0 cid769/r1, with reference 0123456789 and canonical K_v as in the [shared double-B setup](D9_W4_CID769_M183_CSTAR_M_WITHOUT_Z.md), take the true ten-point ideal with masks (0,0,1,1,7,7,23,23,39,87), the actual v-incomparable roof M=183, and exactly two B points b<X1<X2. Let the unique special point C* be incomparable to X2, actually wait for M,z and be actually incomparable to 6,9, with arbitrary actual ordinary tail above X2. In both t0 and t1 the original extension law has
\[
8\delta(u\prec b)+\delta(v\prec u)+\delta(s\prec r)+\tfrac3{20}\delta(9\prec z)>0.
\]
Here \(\delta(A)=3N(A)-Z\). The proof below records the independent reconstruction of the head algebra and the structural replacement of the finite signed assignments in this subfamily. No whole-key promotion follows.

## Actual release and capacities

Write O_l for the fixed genuine ordinary word after removing C*, A_l for the union of the roof predecessors of its first l letters, and k for the number of ordinary points before the actual C*. The incomparability capacities imply A_2 contains r,s,6,z,9, A_3 additionally contains 7, and A_4 contains M, whenever the corresponding ordinary point exists. Indeed 9 and z have only one ordinary omission each, 7 has two and M three; predecessors of 9 and z follow by closure. In this subfamily the only actual missing roofs at C* are 6,9.

Delete s,z from the roof word. The six remaining words \(\tau\) have \((h,p)=(\operatorname{rank}M,\operatorname{rank}9)\) equal to (5,4) twice, (4,5) twice, (5,3) once and (3,5) once. Insert \(s,z\) after \(i,j\) letters, \(0\le i\le\min(j,h-1)\), \(0\le j\le5\); same-gap order is \(s,z\). The release of C* is \(2+\max(h,j)\).

## Special point first (k=0)

Fix gap \(n\) of C* and gap \(m\ge n\) of the first ordinary point (use 7 if none). Set \(A={m+3\choose2}\), \(B={m+3\choose3}-{m-n+3\choose3}\), \(R={m-n+2\choose2}\). The head count is \(W_t=8A+3B+3(m+3)-t(8+3n)R\); the first two weighted comparisons have signed sum \(G_t=12A-3B-18(m+3)-t(12-3n)R\). There are eight head orders of a,b,u,v with a before u,v (three hit U, four hit V); each allows A B-chain insertions after the head. The three v-last orders allow additional v placements in roof gaps 1 through n, giving B insertions each (one of the three hits U, none hits V). In the three u-last orders X1 or both B labels can already precede u, giving m+3 extra possibilities each (none hits U, all hit V). In t1 remove exactly the pairs both after C*, given by R per eligible head.

For \(n=5,6,7\), summing the true roof orders gives \((T,A_S,B_J)=(9,3,-9),(40,5,-40),(111,-3,24)\), with the last two entries centered counts \(3N-T\). At n5 there is only \(\tau=r7M69\) with \(j\le3\); at n6 use the three words ending in 9 with \(j\le4\); n7 uses all six. The head score is \(TG_t+(A_S+3B_J/20)W_t\). In gap order (5,5),(5,6),(5,7),(6,6),(6,7),(7,7), the scores times 20 are (18489,23715,29160,5520,-5160,15624) in t0 and (18270,23058,27846,10840,10800,35256) in t1. With \(m=7\), whenever \(n=6\) is legal, \(n=7\) is also legal within precisely the same actual ordinary word: all roofs are in before the ordinary tail, and C* remains before its actual successors. So the sole negative cell is paid in its own group.

## Ordinary point first: direct prefix sums, not assignments

Put \(Z_m=(m+2)(m^2+9m+14)/2\), \(g(m)=-(m+2)(m-3)(m-8)/2\). In units \(20F\), a first-ordinary roof gap \(m\) has contribution \(a(m,i,j)=20g(m)+(-23+60[i=0]+9[j\ge p])Z_m\). Let \(d\) be the last rank of \(A_1\) inside \(\tau\) (0 if absent), and \(b=0,1,2\) according as \(A_1\) contains neither s,z, contains s alone, or contains z (thus s). The first ordinary point releases at
\[
\max\{q_d,\ell_b\},\quad q_0=0,\quad q_d=d+[i<d]+[j<d]\ (d>0),\quad (\ell_0,\ell_1,\ell_2)=(0,i+1,j+2).
\]
Write \(T(d,b)\) for the sum of \(a(m,i,j)\lambda(m,j)\) over the root domain, \(0\le j\le L-2\), and \(\max\{q_d,\ell_b\}\le m\le L\). Increasing d by one removes three disjoint bands: \(m=d,i\ge d\); \(m=d+1,i\le d\le j\); \(m=d+2,j\le d\). For \(b=1\) omit the first; for \(b=2\) omit the first two. With \(c_j=\min(j,h-1)\), the band intervals for i are \([d,c_j],[0,\min(d,c_j)],[0,c_j]\), respectively, restricting the first two to \(j\ge d\), the third to \(j\le d\). Intersect every interval with \([0,c_j]\), and discard \(m>L\). Over any nonempty interval \([l,u]\) the sum over i is
\[
(u-l+1)\{20g(m)+(-23+9[j\ge p])Z_m\}+60Z_m[l=0].
\]
If \(\Delta_e=T(e,b)-T(e+1,b)\) is this band sum, then on \([d_0,d_1]\) one common lower bound is \(T(d_0,b)-\sum_{e=d_0}^{d_1-1}(\Delta_e)_+\).

For \(k=1\) use \(L=7,\lambda=8-\max\{m,2+\max(h,j)\}\). For the seven-roof prefixes with \(k\ge2\) use \(L=7,\lambda=1\). When \(b=0\), \(A_1\) cannot contain M; the rank ranges are [0,1] for only roots, [2,4] for non-roots but no 9, and \(4,5,[3,4],5\) for the four word classes above if 9 is required. For \(b=1,2\) use [0,5]. Summing the stated lower bound with the true word multiplicities gives, respectively by these five rows,
\[
(52209,12378,73924,11708,37036),\qquad
(59016,43262,73924,39252,41900).
\]
For example, k=1, b=1, (h,p)=(4,5): \(T(0,1)=25936\), with differences \(15204,18798,15012,-5472,-17464\), giving \(-23078\) before adding the other word classes. These are short signed prefix sums, not a sign scan over actual continuations.

For k=2, \(A_2\) forces the first five names as a set, so at \(L=5\) only (5,3) is possible, and at \(L=6\) only (5,3),(5,4),(5,4) (the six-set misses M). C* then has to enter at gap seven. With \(\lambda=1\), \(d_0=0,d_1=L-2\), the same three-band bound gives \((17726,19476,17724)\) at \(L=5\); at \(L=6\) the per-word bounds are \((18804,21336,22176)\) for p=3 and \((-432,6360,7200)\) for p=4, in b order. Thus the six-roof common bound is at least 17940. Genuine A_2 tests are shared inside each five- or six-set, not just by gap number. For k>=3 O3 can go at gap six or seven (only seven if A_3 contains M); the choice is shared by compatible words in the five/six cases and yields factor 1 or 2. At seven already the factor is 1. No sign is borrowed across k or actual words. In t1, ordinary-first has X1<X2<O1<C* automatically.

**Audit boundary.** Independently signed for the exact t0/t1 subfamily above. There is a separately reproduced structured-finite covering of the ten \(C^*>z\) ideals (60 bounded head blocks); it is not converted wholesale to paper here, and it does not replace this paper subfamily result.
