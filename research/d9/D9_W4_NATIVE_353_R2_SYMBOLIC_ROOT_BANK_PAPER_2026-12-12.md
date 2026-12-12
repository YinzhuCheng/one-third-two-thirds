# Literal #353 r2: analytical rank-bank replacement, independently audited

Independent review reproduced the named original score, true roof windows, and all analytic envelope inequalities. The grade is pure paper for this literal source reference only. This replaces both the coarse rectangular check and the five real rank rooms, not the named decomposition. No cutoff-profile or final-sign scan is used. Source: YinzhuCheng/one-third-two-thirds at 6e7ba6535ac30564bd57f2cae33297be2ceac011, research/d9/D9_W4_NATIVE_353_R2_FIVE_REAL_RANK_ROOMS_2026-12-12.md. For clarity the following named decomposition (including the initial cases) is reproduced from that audited note; then comes the new proof. As there, on a fixed actual exterior extension the near core is before the exterior, and a far point of cap h has true gaps 1 through h. Gap ties count all allowed named orders. The score is summed, not averaged over exterior extensions. This is a native reference claim only.

The pinned Fathi v22 singleton_two_leaf/independent/packet.json has SHA-256 31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1. Zero-based packet[0].records[353], masks (0,0,1,1,3,7,23,39,55), literal r2 012345687, mode 0, [[5,3],[14,2],[15,5]]. Native backward-pair interpretation and the verifier's total-weight normalization give
\[
 S=9[4<3]+6[8<6]+15[7<8]-10.
\]
The true additional \(4<8\) is mandatory. The only four-name antichain is \(\{3,6,7,8\}\), so \(\min(h_3,h_6,h_7,h_8)=0\). Genuine bounds include \(h_3\le2\), \(h_6,h_7\le5,h_8\le6\), \(h_4\le h_6,h_8\), \(h_5\le h_7,h_8\), \(h_1\le h_4,h_5\), \(h_2\le h_5,h_6\). All weights below refer to a fixed actual exterior word; both named ranks in the same gap are preserved.

## Initial cases and fixed6 donor banks

For actual 6 near, 4,1,2 are near. In the later passage with h3=0, mark 0 is near as well by 0<3. The only negative far-word aggregates, obtained by true minimal-point recursion in the restricted pinned core, are \(7:-316\), \(87:-370\), \(587:-122\), \(387,837,873:-13\), \(3587,5387,5837,5873:-5\). Empty is \(3115\), single far 8 is \(1605\). The shared roof positions may be exchanged after the real 4. When 3 is far the pair gains 13; with 3 near, shared 78/87 gains 355, and 578/587 gains 101. The only unpaid inverse is real longer 7. With \(a=h_7,b=h_8\), the actual private debt is bounded by \((a-b)_+(422b+147b(b+1)/2)\) (late 3 restores up to \(h_3+2\) or \(h_3+3\) true positions). The remaining net is at least 864: take worst \(a=5\); for \(1\le b\le4\) it is the polynomial \(864-396x+348.5x^2+73.5x^3,\ x=b-1\), and for actual integer \(x\ge1\) it is at least \(864+26x\). When \(b\ge5\) there is no private debt. If \(h_7=0\) the true remaining near coefficient aggregates are nonnegative; if \(h_8=0\) the single far 7 is the only negative and the empty bank covers it. With \(h_3>0\) and both roof caps positive, the width gate implies \(h_6=0\), which is covered. For the remaining \(h_3=0\) with both roof caps positive, take a sharper 6-near bottom bank
\[
 A_0=3115-316a+1605b-(a-b)_+\sum_{u=1}^{b}(370+122P_u)
   +\sum_{u=1}^m(m-u+1)(355+101P_u),
\]
where \(m=\min(a,b)\), \(p=h_5\), \(P_u=\min(p,u)\). Its actual words never pay a far-6 bank twice.

Now let real 6 be far in gap \(j\), \(r=\min(h_4,j)\), \(R_u=\min(r,u)\), \(n=\min(j,m)\), \(q=(m-j+1)_+\). Use true single-roof and no-roof terms
\[
 U_j=1203+27(a+[j\le a])+544(b-j+1)_++916\min(b,j)
     +70r(b-j+1)_++154\sum_{u=1}^{\min(b,j)}R_u .
\]
They are respectively 6; 67/76; 68/86; actual 468/486. There is no 846 after adding true \(4<8\).

Swapping true shared roofs after actual 4 gives pair score \(18[4<3]+6([8<6]+[7<6])-5\). For both roofs before 6 and for a true shared straddle, reserve respectively
\[
\begin{aligned}
U_{\rm before}&=\sum_{u=1}^{n}(n-u+1)
 (529+77R_u+252P_u+56(R_uP_u+\min(R_u,P_u))),\\
U_{\rm bridge}&=q\sum_{u=1}^{n}
 (307+11R_u+144P_u+8(R_uP_u+\min(R_u,P_u))).
\end{aligned}
\]
These sums hold 1 and 2 near. Each equal-gap pair retains its two named orders in **one** exchange pair. The root restore factors \(R_uP_u+\min(R_u,P_u)\) include the extra order at an occupied shared gap. The actual unexchangeable \(7<4<8\) supplies are excluded here and left for the five rooms below.

## Named debt with both late roofs and true private 7

Write \(H_1=h_1,H_2=h_2\) and \(M(x,y,z)=8+2x+3y+xy+z\), where \(z\) accounts for same-gap named orders in the joint far-\(1,2\) state. With earliest roof gap \(u\ge j\), actual far 4 gap \(i\le r\), \(v=\min(p,u),x_i=\min(H_1,i),z_i=\min(x_i,H_2)\), put
\[
\begin{aligned}
 B_i={}&11+\sum_{k=1}^{\min(i,v)}M(\min(H_1,k),\min(H_2,k),\min(H_1,H_2,k))\\
 &+[v\ge i]\sum_{k=i}^{\min(j,v)}M(x_i,\min(H_2,k)+[H_2\ge i],z_i)\\
 &+[v\ge i]\sum_{k=j}^{v}M(x_i,\min(H_2,j)+[H_2\ge i],z_i),\qquad X(j,u)=\sum_{i=1}^r B_i .
\end{aligned}
\]
The three terms use actual 5 before 4, between 4 and 6, or after 6. The added 1 is the true split by 4 in the 2 rank; boundary overcounts can only increase debt. True common late pairs cost \(-5N\) when 4 is far. With the distinct near-4 positive terms the lower net is
\[
 U_{\rm after}=\sum_{u=j}^m(m-u+1)[85+36P_u-5X(j,u)] .
\]

If \(a>b\), private 7 follows 8 and the comparison \(7<8\) is lost. When real 8 precedes 6, all far roots precede real 8 due to \(4,5<8\). With root prefix \(w\), true negative magnitudes are \(13\) for empty, \(44\) for 4, \(9\) for 5, \(2\) for 25, \(32\) for 45/54, \(8\) for 145/154, \(12\) for 245/254/425, and \(4\) for 1245/1254/1425/2145/2154. Denote by \(W(w,u)\) the weakly increasing gap count in 1 through \(u\) for this exact named prefix, with independent true caps \(H_1,H_2,r,p\). It is computed by accumulating over the previous actual last gap and then truncating at the next named cap, starting at weight 1 and retaining the fixed named order at ties. The debt is
\[
 D_<=(a-b+[b<j\le a])\sum_{u=1}^{\min(b,j)}\sum_w c_w W(w,u).
\]
The extra private true rank at the gap of 6 occurs exactly once. When real 6 is instead before 8, the debt is
\[
 D_>=(a-b)\sum_{u=j}^b\left(235+10X(j,u)+
 \sum_{k=1}^{\min(j,\min(p,u))}(117+32\min(H_2,k))+
 \sum_{k=j}^{\min(p,u)}(117+32\min(H_2,j))\right).
\]
These two debts are disjoint in the true same-gap 6/8 order. If \(a\le b\) take them zero; the private 8 direction is beneficial but not needed. The single-rank lower net is \(F_j=U_j+U_{\rm before}+U_{\rm bridge}+U_{\rm after}-D_<-D_>\).

Whenever needed use true \(H_1=h_1,H_2=h_2\) and the following unused real donors. Let \(E_2(B)=\sum_{k\le B}\min(H_2,k)\), and for \(i,k\) the actual two root gaps let
\[
 L_<(i,k)=M(\min(H_1,k),\min(H_2,k),\min(H_1,H_2,k))-8,\quad
 L_>(i,k)=M(\min(H_1,i),\min(H_2,k)+[H_2\ge i],\min(H_1,H_2,i))-8 .
\]
Use \(E_{12}(A,B)=\sum_{i\le A,k\le B}([k\le i]L_<+[i\le k]L_>)\) and \(E_{\to}(u,A,B)=\sum_{i=u}^A\sum_{k\le B}L_<\). In the latter, actual \(5<7<4\) is retained even within the same physical gap, so the second-2 extra rank is not used twice. The additional supplier for true \(u\le n\), \(A=R_u,B=P_u\), is
\[
\begin{aligned}
 Z_{j,u}={}&(n-u+1)(71E_2(B)+7E_{12}(A,B))+q(41E_2(B)+E_{12}(A,B))\\
 &+\sum_{v=u}^n[(R_v-u+1)_+(121+88B)+11E_\to(u,R_v,B)]\\
 &+q[(r-u+1)_+(55+40B)+5E_\to(u,r,B)] .
\end{aligned}
\]
The first line is exclusively actual common exchanged configurations, adding only a far 1/2 not in the 1/2-near cofactor. The last two lines have actual \(7<4<8\), no longer exchangeable after adding the real 4-to-8 relation, and were left unused above. Their 121/55 weights are 11 near completions times the two true directional rewards, and 88/40 similarly use the 8 near completions when 5 is far but 1/2 remain near. The incremental \(E_\to\) takes only other actual completions.


## New proof: root-polynomial envelopes

Write \(V_j=U_j+U_{\rm before}+U_{\rm bridge}\), \(\widetilde F_j=F_j+\sum_u Z_{j,u}\). All added suppliers are nonnegative. The actual total is bounded below by \(A_0+\sum_{j=1}^{h_6}\widetilde F_j\), so any rank which is not present need not be paid. In fact our proof will subtract the negative allowances even when optional, and uses no artificial positive supply in that case.

Set \(T_k=k(k+1)/2\), \(e=(a-b)_+\). For \(i,k\ge1\) define the full-cap polynomials
\[
 l(k)=8+6k+k^2,\qquad g(i,k)=11+4i+(3+i)k,\qquad
 C(R,P)=\sum_{i=1}^R\sum_{k=1}^P\big([k\le i]l(k)+[i\le k]g(i,k)\big).
\]
Here \([k=i]\) contributes both terms, for the two orders. Define
\[
 D(R,P)=13+44R+9P+2T_P+4C(R,P).
\]
For private 7 the early debt at each \(u\) before multiplication is at most \(D(R_u,P_u)\). This follows by summing the root prefixes with both 4 and 5 far: in order 54, gaps \(k\le i\), their coefficient is \(32+8k+12k+4(k^2+k)=4l(k)\); in order 45, \(i\le k\), it is \(32+8i+12(k+1)+4(i(k+1)+i)=4g(i,k)\). The extra unit in \(k+1\) is the real split by 4. Other terms are the empty, 4, 5 and 25 prefixes. Thus
\[
 D(u,u)=13+53u+66T_u+52\binom{u+2}{3}+20\binom{u+3}{4}
\]
gives \(204,625,1388,2625\) at \(u=1,2,3,4\).

At late gap \(u\ge j\) write \(v=P_u\), \(w=\min(j,v)\); use
\[
 X^*(r,v)=11r+C(r,w)+(v-j+1)_+\sum_{i=1}^r g(i,j),
 \quad Y(v)=235+117w+32T_w+(v-j+1)_+(117+32j).
\]
Then \(X\le X^*\) and the unmultiplied private late debt is at most \(10X^*+Y\). These are immediate from the three ordinal sections of \(B_i\), including 5 after 6 within gap \(j\). All full-cap bounds here equal the original guard terms when \(H_1=\min(r,p), H_2=p\). For \(r\ge1\) the common debt \(5X^*-85-36v\) grows with \(v\) since \(X^*\) gains at least 8 per increment. It also grows with \(r\); where \(r=0\) the common debt is negative and can be dropped.

### No private 7: \(a\le b\)

Ranks \(j>m=a\) have no debt. For \(j\le m\le4\), bound the common debt by setting \(r=j,v=u,m=4\). The summands are then positive. In detail the bound for maximum roof \(M\) is
\[
 L_j(M)=\sum_{u=j}^M(M-u+1)(5X^*(j,u)-85-36u).
\]
For \(M=4\) the four bounds are \(2580,5924,6435,3826\). Compare \(V_j\ge1203+544+916j+529T_j+307j\); only rank 2 can cost anything, at most \(5924-5780=144\). For \(m=5\), take \(M=5\) giving \(4165,10620,13818,12302,6560\); compare \(V_j\ge1365+544q+916j+529T_j+307jq\) for \(q=6-j\). Only ranks 2 and 3 can cost \(1204+2136\). Both cases have \(A_0\ge3115+1289m\), sufficient.

### Private 7: \(a>b\)

Now \(1\le b\le4\). For \(j>b\) there is no late debt. Early private debt is at most \((6-b)\sum_{u=1}^bD(u,u)\), i.e. \(1020,3316,6651,9684\), less than \(1203+916b+529T_b\) in \(V_j\).

For \(j\le b\), replace \(a\) by 5 in the lower bound, since each unit gains only 27 in \(V_j\) and costs at least 235 in late private debt alone. Suppliers \(Z\) are unchanged; \(A_0\) decreases. For \(b=1,2,3\) every coefficient \(101(b-u+1)-122(5-b)\) of \(P_u\) in \(A_0\) is negative, so \(A_0\ge1628,2896,5806\) respectively by \(p=b\). For \(b=4\) only the last coefficient \(-21\) can cost anything, hence \(A_0\ge10025-84=9941\).

For use in the rank comparisons, define the debt envelope for caps \(R,P\):
\[
 \mathcal L(R,P)=e\sum_{u=1}^jD(\min(R,u),\min(P,u))
 +\sum_{u=j}^b\left[(b-u+1)(5X^*(R,v)-85-36v)+e(10X^*(R,v)+Y(v))\right],\quad v=\min(P,u).
\]
Use \(e=5-b\). Evaluating \(V_j\) at \(r=R,p=P\) is denoted by \(V(R,P)\), and \(q=b-j+1\). The elementary lower envelope is:
* If \(p<j\), use \(V(0,0)-\mathcal L(j,j-1)\).
* If \(p\ge j,r<j\), use \(V(0,j)-\mathcal L(j-1,b)\); **for \(j=1\)** delete the negative common debt from \(\mathcal L(0,b)\) because \(r=0\).
* If \(p\ge j,r=j\), use \(V(j,j)-\mathcal L(j,b)\), adding genuine suppliers if needed.

The first two rules use monotonicity of \(V\) and of the debt envelopes after raising \(r\) first (thus avoiding any implication that \(5X^*(0,v)-85-36v\) increases). This split is based solely on whether both real roots reach the rank of 6.

### Paying the short-root regimes and the long high ranks

For \(j=1,p=0\) use early debt \(\le228\), late private \(\le345eb\le2070\), and nonpositive common debt at \(r\le1\); \(V(0,0)\ge3661\). For \(j=1,r=0,p\ge1\) early debt is at most \(24e\), private late at most \(e(384b+149T_b)\) using \(Y(v)\) above. At \(b=1\) the sum is \(2228\), for \(b=2,3,4\) it is at most \(4140\); \(V(0,1)\) is at least \(4057\) or \(5052\) respectively.

For \(j=2\), the \(p<j\) debt is at most 6102 by substitution (at \(b=2\) it is 5052), while \(V(0,0)=5942+1158(b-2)\). For \(p\ge j,r<j\), \(V(0,j)=7382+1590(b-2)\) against \(\mathcal L(1,b)=6805,9445,8818\) at \(b=2,3,4\): reserve at most 473 when \(b=3\), nothing otherwise.

For \(j=3\), \(p<j\) costs at most \(9206\) at \(b=3\), \(9208\) at \(b=4\), versus \(V(0,0)=8752,10217\) respectively; reserve at most 454 when \(b=3\). If \(r<j,p\ge j\), the banks \(12136,14465\) exceed the debts \(11940,13623\). For \(j=4,b=4\), \(p<j\) gives \(12091-10815>0\), and \(p\ge j,r<j\) gives \(18571-13649>0\).

For \(r=j,p\ge j,b=4\), the four \(V(j,j)\) are \(7773,12603,18711,26281\) and the full debts \(\mathcal L(j,4)\) are \(9510,17064,20587,18046\), respectively. Thus \(1737+4461+1876=8074<9941\) suffices even if all ranks occur. For \(b=1\) the only long rank gives \(4497-5707=-1210>-1628\). For \(b=j=3\) the bank \(15946\) trails \(\mathcal L(3,3)=17123\), but the literal \(7<4<8\) suppliers without any far 1/2 already give
\[
 6\cdot209+3\cdot297+385+3\cdot95+2\cdot135+175=3260>1177 .
\]
These scalar comparisons involve only the accumulated rank lengths (at most four) of the envelopes, not an exhaustive sign table over actual cutoffs.

### Last long ranks: \(b=2,3\), \(j=1,2\), \(r=j,p\ge j\)

We prove a stronger cap monotonicity with all suppliers included. Fix a positive change of either or both of the independent root caps \(H_1,H_2\). Write \(\Delta\) for new minus old, \(D'=\Delta E_2(j)\), \(E=\Delta E_{12}(r,j)\), and write \(L(k),G(i,k)\) for the actual \(L_<,L_>\), **not** full-cap \(l,g\). Every increment is nonnegative.
For each \(i\le r=j\), \(\Delta G(i,j)\) dominates \(\Delta G(i,k)\) for \(i\le k\le j\) and \(\Delta L(k)\) for \(k\le i\): the clipped arguments and their increments both dominate, including the rank split at 4. There are \(j+1\) terms per \(i\), so
\[
 E\ge3rD',\qquad \Delta X(j,u)\ge E+\sum_{i=1}^r\Delta G(i,j)\ge(1+1/(j+1))E\quad(u\ge j).
\]
The first inequality follows by counting the \(3\min(H_2,k)\) term at least once per \(i,k\). The early debt increment is exactly
\(e\sum_{u=1}^j(4\Delta E_{12}(R_u,u)+2\Delta E_2(u))\)
by the same 45/54 and 25 prefix argument as in \(D(R,P)\). In particular it is not permissible to increase private debt caps while leaving the newly available common donors uncounted when assessing monotonicity.

At \(j=1\), supplier increments are bounded by \((18+6b)E+(71+41b)D'\). The common and private \(X\) coefficient is \(5T_b+10eb\ge75\), and the remaining private late increment is at least \(64ebD'\). This dominates both positive terms.

At \(j=2\), \(q=b-1\), write \(d_i=\Delta\min(H_2,i)\); \(d_1\le D'/2\le d_2\). After early debt and non-\(X\) late debt, the \(E_2\)-part of the supplier increment is at most
\[
 (142+41q-2e)d_1+(71+41q-2e)D'-32eq(D'+d_2)
 \le \begin{cases}101D'/2&b=2,\\67D'&b=3.\end{cases}
\]
Put \(F=\Delta E_{12}(1,1)\); then \(\Delta L(1)\le F/2\) and \(F\le2E/3\) because the extra \(G(1,2)\) increment is at least half of \(F\). The \(u=1\) terms in \(E_\to\) need special care: when \(i=2\) occurs, it contributes another \(\Delta L(1)\), and must not be lost. The sharp bound for the remaining \(E_{12},E_\to\) part is therefore
\[
 (14+q-4e)F+(7+q-4e)E+
 (33+10q)\Delta L(1)+(11+5q)(\Delta L(1)+\Delta L(2)).
\]
Here the first arrow sum has multiplicities \(1+2\) for the two ranks and 2 in the bridge. The last parenthesis is at most \(E\). The bound is at most \((3+43/2)(2E/3)+12E\le29E\) for \(b=2\), and \((8+53/2)(2E/3)+22E=45E\) for \(b=3\). Thus the total positive increase is at most \((29+101/12)E\) or \((45+67/6)E\), dominated respectively by \(35(4/3)E\) and \(55(4/3)E\) from \(X\), whose coefficient is \(5T_q+10eq\). This proves the desired nonincrease of the combined guard, including when \(E=0\).

At the two full caps \(H_1=j,H_2=p\), raising \(p\) from \(j\) to \(b\) does not change any donor or early term, and only increases the late debt (use the positive \(X^*\) slope just proved). It is enough to pay the case \(p=b\). The resulting closed expressions are especially short. Put \(\delta=b-2\), so \(\delta^2=\delta\). For \(j=1\),
\[
 V=5589+1092\delta,\quad
 -U_{\rm after}=656+774\delta,\quad D_<=612-204\delta,\quad
 D_>=8055+1017\delta,\quad\sum Z=861+189\delta .
\]
For \(j=2\),
\[
 V=8949+1827\delta,\quad
 -U_{\rm after}=838+1900\delta,\quad D_<=2487-829\delta,\quad
 D_>=8208+4138\delta,\quad\sum Z=3323+769\delta .
\]
These follow by summing \(C\) and the actual \(Z_{j,u}\) at full cap: for example \(E_2(u)=T_u,\ E_{12}(u,u)=C(u,u)-8(u^2+u),\ E_\to(u,R,u)=(R-u+1)\sum_{k\le u}(6k+k^2)\) for \(R\ge u\). Hence the two long ranks give lower bounds \(-2873-306\delta\) and \(739-2613\delta\). The same first-rank allowance or better holds when short by the earlier short-root comparison; for rank 2 the allowance is zero when \(b=2\) and \(-1874\) when \(b=3\).

Combining negative allowances only over every possible actual rank gives
\[
 b=2:\quad2896-2873=23>0,\qquad
 b=3:\quad5806-3179-1874-454=299>0.
\]
This counts each bank once. In the five retained rooms the bound for \(b=3\) improves to 753 when \(p=3\), but the common margin already suffices. The tight witness of the original note still gives the lower guard 23 rather than the exact true score 208. No unrealized positive 6 rank or second usage of a same-gap order is required.

### Independent audit

Independent audit passed the inherited genuine named decomposition and the full symbolic bounds without replaying the old cutoff table. In particular the \(u=1\) arrow sum for \(j=2,r=2\) must count the \(i=2\) order: use \(33+10q\), **not** \(22+5q\), as in the corrected display above. The polynomial sign argument has room for this larger value. Only this native r2 is targeted; this provides no ambient width denominator by itself.
