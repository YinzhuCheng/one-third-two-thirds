# Native #1087: first external waits for u,v,c but misses x

**Theorem.** Keep exact #1087 flag0 marked ideal \(Q=(0,0,1,1,2,7,11,47,175)\) labeled \((a,b,u,v,c,x,y,z,t)\), with original hit-unit score \(C=[v<u]+[c<v]+[x<c]-1\) (native raw \(3C\)). Fix any genuine full exterior order \(E\) in the original \(\Delta\le9\) domain whose first literal outsider genuinely waits for \(u,v,c\) but is incomparable with \(x\). Its original signed total is strictly positive, for either true first mask 31 or 95 and arbitrary later actual exterior supports/precedences. The first requires \(a,b,u,v,c\) (possibly \(y\)); it cannot require \(z\) or \(t\) while missing actual \(x\). Distinct from the all-anchor and c-only-missing results. Original identity reference, native entries [[3,1],[6,1],[8,1]], original v22 length_two_certificates.json SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83. Independently reviewed within the exact original scope; no ledger change.

## 1. True stop at the last of u,v,c

Every original conditioned word meets this stop before its first exterior. The completed backbone is \(\{a,b,u,v,c\}\), with actual flags for \(x,y\), and a genuine initial segment of \(z<t\) of size \(s=0,1,2\); \(s>0\) requires \(x\) already present. These are word-dependent stops; any two stopped prefixes with the same completed set have exactly the same possible suffix words in their fixed E and can be summed with their original prefix moments. If \(x\) is still out, its future placement necessarily gives \([x<c]=0\), so every original hit is already determined in either case.

The exact fixed prefix coefficients are as follows:
| x seen | y seen | \(s\) | \(N,H_{vu},H_{cv},H_{xc}\) | signed excess |
|---|---|---:|---|---:|
|no|no|0|\(20,10,9,0\)|\(-1\)|
|no|yes|0|\(20,16,3,0\)|\(-1\)|
|yes|no|0|\(20,4,9,14\)|\(7\)|
|yes|no|1 or 2|\(11,4,0,11\)|\(4\)|
|yes|yes|\(s=0,1,2\)|\(22+11s,11+4s,0,22+11s\)|\(11+4s\)|

Verification without exterior data:
- If neither \(x\) nor \(y\) has appeared, all 20 orders of \(a<u,v\) and \(b<c\) qualify, so \(H_{vu}=10\); the two \(a,u,v\) orders give \(6+3=9\) placements of \(b<c<v\). With \(y\) present but \(x\) not, the last anchor is \(u\) or \(c\). Use \(abvy,avby,bavy\) as the three \(u,c\)-deleted backbones. Ending \(u\) restores \(c\) after \(b\) in \(3+2+4=9\) ways, of which \(1+0+2=3\) hit \(c<v\); every word hits \(v<u\). Ending \(c\) restores \(u\) after \(a\) in \(4+4+3=11\) ways, with \(2+3+2=7\) hits of \(v<u\).
- With \(x\) present, \(y,z,t\) absent, the last anchor is \(v\) or \(c\). In the former case, use the three orders of \(a,b,u\) followed by \(x\), insert \(c\) after \(b\), then append \(v\): \(N=9,H_{cv}=9,H_{xc}=3,H_{vu}=0\). In the latter, use \(abux,aubx,baux\), inserting \(v\) after \(a\) and before final \(c\): \(N=4+4+3=11,H_{vu}=2+1+1=4\), every word hits \(x<c\). If \(s>0\), \(c\) must be last and the \(z<t\) segment is appended in its genuine order after both \(x,v\); this gives the same 11 original coefficients.
- If \(x,y\) are present, \(c\) must be last. In the same three \(abux,aubx,baux\) backbones insert \(v\) after \(a\), then \(y\) after \(b,v\) (and before final \(c\)): the original \((N,H_{vu})\) contributions are \((9,6),(7,2),(6,3)\). Each additional \(z\) or \(t\) after \(x,v\) adds one true possible \(y\) position for each base core word; their labeled order is fixed and \(y\) is genuinely incomparable. Hence the increment \((11,4)\) per additional \(s\).

Only the two \(x\)-out states have negative prefix coefficients. We use their paired \(x\)-seen states with \(s=0\), leaving the other genuine positive states unused by this payment.

## 2. Real x-before-z restores and fixed z/t gap payment

Write \(h_w\) for the number of original exterior labels before the first genuine tester of mark \(w\), or \(k=|E|\) if absent. These are actual exterior clocks, not independent parameters. In the relevant original #1087, internal incomparable degrees of \(x,y,z,t\) are \(3,5,2,2\); the marked ideal excludes any outside predecessor to them. Thus \(h_x\le6,\ h_y\le4,\ h_z\le h_t\le7\) (the middle inequality is the true \(z<t\) edge). Let
\[
0\le i\le h_z,\quad i\le j\le h_t
\]
be the actual exterior gaps of still-absent \(z,t\), with one true ordering if tied. This pair law is the same for the two compared \(x\) statuses after deleting \(x\). In the literal reduced \(E,z,t\) tape, \(x\) must be restored both before its first genuine tester and **before actual \(z\)**, even if it shares the same exterior gap. Its exact old positional cutoff is therefore
\[
A(i)=1+\min(h_x,i).
\]
There is no extra old slot from \(z\) or \(t\) beyond this cutoff. If \(y\) also has to be restored, its count is \(L(i,j)=h_y+1+[i\le h_y]+[j\le h_y]\): both tie slots on the \(z<t\) pair are genuine. The two individual true position sets are prefixes of the same old positional gap list; \(x\parallel y\), so their joint count is
\[
A(i)L(i,j)+\min(A(i),L(i,j)).
\]
An eligible shared **positional** gap has two actual labeled orders; no other equalization or independence assumption is made.

With \(y\) already seen, the \(+11\) versus \(-1\) pair at fixed \(i,j\) contributes \(11-A(i)\ge4\), since \(A(i)\le7\). With \(y\) not yet seen the exact joint contribution of the \(+7\) and \(-1\) rows is
\[
M(i,j)=7L(i,j)-A(i)L(i,j)-\min(A(i),L(i,j)).
\]
If \(A(i)\le6\), this is nonnegative; if \(i=0\), it is \(6L(0,j)-1\ge5L(0,j)>0\). The only potentially negative cases require \(h_x=6\) and \(i\ge6\). Then \(i\in\{6,7\}\), and \(j\ge i>h_y\), so \(A=7,\ L=h_y+1\le5\) and \(M(i,j)=-(h_y+1)\) exactly. For each fixed actual \(t\) gap \(j\), at most two such \(i\) are possible. In **that same exterior order and the same actual \(j\) gap**, the true \(i=0\) packet has \(L(0,j)\ge h_y+1\) and contributes at least \(5(h_y+1)\). It is legal because \(z\) can already be inserted at gap 0 when \(x\) has been seen, and when it is not yet seen the unique old \(x\) slot is before that \(z\); the genuine required anchor set is preserved. This one original reserve pays all the genuine late \(i\) cases once, for each disjoint \(j\), without moving a \(t\) or changing a true exterior cap. Every remaining actual fixed pair is nonnegative. The paid sums and the unused genuine \(s>0\) positive cohorts prove strictness.

Thus the \(x\)-before-\(z\) cutoff first changes the original insertion count, and at most two real gap groups at the degree boundary require pooling. Neither a fixed-rank exterior-profile sign sweep nor any negative relaxed cut law enters the argument.

## 3. Genuine original controls

1. **Saturated degree-nine real negative pairs.** Chain exterior literal \((31,31,31,31,95,95,127)\), actual absolute appended masks \((31,543,1567,3615,7775,15967,32383)\). The true width is 3 (antichain \(\{b,u,v\}\) and chains \(a<u<x<z<t,\ b<c<e_0<\cdots<e_6,\ v<y\)); degrees \((2,3,4,4,7,9,9,9,9,4,4,4,4,3,3,2)\). Here \((h_x,h_y,h_z,h_t)=(6,4,7,7)\). In the two paid \(y\)-out stop cohorts with \(s=0\), each real pair \((6,6),(6,7),(7,7)\) has exact original \((N,H_{vu},H_{cv},H_{xc};C)=(900,420,405,70;-5)\). The genuine fixed-\(j\) early packets \((0,6),(0,7)\) each give \((260,94,117,84;+35)\). Full selected/ambient E, unique because exterior is a real chain: \(N=24930\), hits \((11739,9762,4800)\), \(C=1371\) (native raw 4113).
2. **First true \(y\)-tester variant:** chain literal \((95,127,255,511)\), appended absolute masks \((95,639,1791,4095)\), true width 3 and \(\Delta=7\le9\), actual caps \((1,0,2,3)\). Whole \(N=1560\), hits \((762,420,636)\), \(C=258\). Giving the first true gate \(y\) does not mean \(y\) must precede the adaptive stop; this control includes both possibilities.
3. **Later mark without c and a genuinely incomparable pair of exterior labels:** absolute masks \((31,47,1663)\), chosen literal exterior \((31,47,127)\), true width 4 and \(\Delta=8\le9\). The first two outside are genuinely incomparable; second really tests \(x\) and misses \(c\), so uniform ambient support assumptions are false. Selected original \(N=3554\), hits \((1567,1236,1224)\), \(C=473\); ambient \(N=7437,C=1425\), not artificially assigned to the single E.

Physical data are independently computed by direct complete labeled traversal and original hit counters given the actual closed masks. Local \(-5\) bands are genuinely realized debt packets inside a positive fixed E, not counterexamples to the original bank or conjecture.
## From the two first supports to all no-hole exterior orders

Let the first true exterior e genuinely require c, with any other first marked requirements permitted by the native guard. The empty exterior was already counted exactly in the [all-anchor proof](D9_NATIVE_1087_ANCHOR_CUT_REAL_TERMINAL_KERNEL.md). In a nonempty E, add u<e and v<e only for the purpose of counting the part of the original E in which both u,v precede e. These added relations are consistent because e is outside the old ideal; they do not change the marked ideal or increase degree. The fixed E remains compatible (putting all old marks first is possible), and its words in the augmented poset are exactly the intended subset of the original words. The first support now genuinely tests c,u,v, so the preceding two-mask proof applies if x is not tested, and the already reviewed all-anchor proof applies otherwise.

Every word in the complementary original set is nonnegative by a genuine comparison. If e<v then c<e<v, giving [c<v]=1. Otherwise, in the complement we have v<e<u, giving [v<u]=1. In each case C is at least zero with its original score. Thus every native no-hole E is strictly positive without further variable cutoff sign checks, in addition to the fixed-moment and genuine gap formulas above.
