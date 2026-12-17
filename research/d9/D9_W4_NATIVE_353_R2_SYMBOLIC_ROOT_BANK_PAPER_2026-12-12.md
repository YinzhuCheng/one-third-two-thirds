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

## Joint r2/r3 original prices: first bare 9, then first true wait for 6 in position two or three

**Separate structural-finite mechanism.** The literal r2 paper proof above retains its scope and grade. This result gives the two original prices together on a true exterior subdomain of one common head. It adds no native key; both zero-based `#353` (one-based cid354) references r2 and r3 were already paper within the accepted common-\(b\)-predecessor double-root family in [width four](https://github.com/YinzhuCheng/one-third-two-thirds/blob/9e7a665e4239b3e2280194778d312a82f55e341bf/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L259-L265) and [width five](https://github.com/YinzhuCheng/one-third-two-thirds/blob/703768ee494c4e0ce8ed11801bd35504e72c77fa/research/d9/D9_W5_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L282-L286). This is not the one-based/zero-based neighbouring head #354.

Use the literal physical true ideal \((0,0,1,1,3,7,23,39,55)\) in a D9 poset and fix an entire real exterior word. Its first label has complete support **exactly 9**. The actual \((k+1)\)-st exterior label, \(k=1\) or \(2\), is the first truly waiting for real 6 and itself still omits 7 and 8. It can come after an independent label that waited for 7 or 8: the restriction is on that actual label, not the cumulative first \((k+1)\) supports. In this setting the genuine scores on the full set of restorations are
\[
 Q_2=9N(43)+6N(86)+15N(78)-10N,\qquad
 Q_3=3N(43)+6N(76)+3N(68)-4N .
\]
Here \(N(ij)\) counts \(i\) before \(j\) in this **same** complete exterior word's real restorations, and \(N\) is their total. No global strict-minority condition is needed.

### Exact joint recovery at the true 6 cutoff

Let \(h_i\) denote the actual last legal exterior hole of core name \(i\), hole 0 being before the first exterior point. Then \(h_6=k\), \(h_0=h_3=0\), and the other cutoffs are positive. True ancestors give \(h_1\le\min(h_4,h_5)\), \(h_2\le\min(k,h_5)\), \(h_4\le\min(k,h_8)\), \(h_5\le\min(h_7,h_8)\); the actual D9 budgets give \(h_7\le5,h_8\le6\). When \(k=1\), both \(h_7,h_8\ge2\). When \(k=2\), either may be 1 or at least 3, but not 2.

Just before the real \((k+1)\)-st exterior point the core already includes \(B=\{0,1,2,3,4,6\}\). The additional earlier set \(J\) is precisely one of \(\varnothing,\{5\},\{5,7\},\{5,8\},\{5,7,8\}\). Write \(Z_J\) for its true prefix count and \(P_J\) for its two signed original subtotals, reserving only the \(15[7\prec8]\) term when both roofs are late. Put \(\alpha=(h_5-k)_+,\ \beta=(h_7-k)_+,\ \gamma=(h_8-k)_+\). With \(M(b,c)=bc+\min(b,c)\), \(C(b,c)=\sum_{j=1}^c\min(j,b)\), the full exact reinstatement is
\[
\begin{aligned}
 (Q_2,Q_3)={}&P_{578}+\beta P_{58}+\gamma P_{57}+M(\beta,\gamma)P_5+
 (15Z_5 C(\beta,\gamma),0)\\
 &+\sum_{i=0}^{\alpha-1}\bigl(M(\beta-i,\gamma-i)P_\varnothing
 +(15Z_\varnothing C(\beta-i,\gamma-i),0)\bigr).
\end{aligned}\tag{1}
\]
The last line specifies the actual hole of late 5: start at \(i=0\) because an actual order with the roofs after 5 in its same hole is legal. The two allowed same-hole orders of 7 and 8 enter \(M\); only the one hitting \(7\prec8\) enters \(C\). The prefix classes and 5 holes are mutually disjoint.

### Fixed finite arithmetic and attained minima

To reconstruct the prefix values read only \((h_1,h_2,h_4,\min(h_5,k+1),\min(h_7,k+1),\min(h_8,k+1))\). There are 2 applicable truncated inputs at \(k=1\) and 18 at \(k=2\). For a fixed \(J\), start with the empty true core ideal and no exterior label emitted. At state \((I,j)\), append a real \(i\in(B\cup J)\setminus I\) only if its true ancestors are all in \(I\) and \(j\le h_i\); append the next true exterior label only if \(j<k\) and the current ideal contains all labels whose actual cutoff is at most \(j\). Reject \(J\) if it omits any actual label whose cutoff is at most \(k\). At \((B\cup J,k)\) count the two original inverse-score contributions, adding the determined early/late hits \(6\prec8\) when 8 is late and \(7\prec8\) when 7 alone is early. Use each of the constant terms \(-10,-4\) exactly once per prefix.

For \(Q_2\), the prefix arithmetic for each potentially late doubly restored pair gives \(D\le0\) and \(D+15Z\ge0\), where \(D\) is its first signed component and \(Z\) its count. This makes \(D M(b,c)+15Z C(b,c)\) discretely concave in \(b\): away from the tie use the definition of \(C\), and at the tie control the lost extra same-hole coefficient by \(D+15Z\ge0\). The increment in \(c\) is \(b(D+15Z)\) for \(c\ge b\), and at least \((6-k)D+30Z\) for \(1\le c<b\). Deducting the possible negative increments from the early-7 coefficient gives a net \(c\)-direction margin at least 2,615 or 6,555 for \(k=1,2\). For \(Q_3\) the \(b\)-increment is nonpositive, and \(\Delta_c M\le b+1\) gives net \(c\)-direction margins at least 1,718 or 2,931. A roof forced early has corresponding late-hole number 0, not a direction to vary. Otherwise its late-hole minimum is \(\max(1,\alpha)\), and 7,8 have maxima \(5-k,6-k\), respectively. Thus test \(\beta\) at its two ends and \(\gamma\) only at its true minimum, for the allowed \(\alpha\)'s. These are **9 plus 51 joint endpoints**, not 60 new keys.

| True wait position | Group | Joint endpoints | Minimum \(Q_2\) | Minimum \(Q_3\) |
|---|---|---:|---|---|
| second | \(\alpha=0,1,2,3,4\) respectively | \(2,2,2,2,1\) | \(1538,208,3019,11017,25638\) | \(3734,3724,5512,7294,9072\) |
| third | \((h_1,h_2,h_4)=111\) | 13 | 4016 | 1994 |
| third | \(112\) | 10 | 4243 | 8410 |
| third | \(121\) | 7 | 6136 | 8278 |
| third | \(122\) | 7 | 2409 | 8160 |
| third | \(212\) | 7 | 3742 | 8332 |
| third | \(222\) | 7 | 1440 | 8004 |

These minima show **\((Q_2,Q_3)\ge(208,3724)\)** at second-position first wait and **\((1440,1994)\)** at third-position first wait, componentwise. The signs of the fixed prefix/endpoint kernel and the true calibrations were independently reconstructed. Calibration table (absolute full exterior masks, fixed exterior word \(9,10,\ldots\)):

| Exterior masks | True degree | \(N\) | \(N(43),N(86),N(78),N(76),N(68)\) | \((Q_2,Q_3)\) |
|---|---:|---:|---|---|
| \((9,607,1919,3967,8063)\) | 9 | 6389 | \(2531,1704,2073,1272,4685\) | \((208,3724)\) |
| \((9,521,1631)\) | **7** | 11656 | \(3436,3468,6264,4016,8188\) | \((29132,12344)\) |
| \((9,521,1631,3967,8063)\) | 9 | 16272 | \(4704,4644,6264,4016,11628\) | \((1440,8004)\) |
| \((9,831,607,3967,8063)\) | 9 | 5473 | \(2176,2937,1436,1625,2536\) | \((4016,1994)\) |

All four models are true width four. The short second row has \(N(ba)=3398\) and actual degree seven, not nine. In the last row exterior labels 10 and 11 are genuinely incomparable; the stated exterior word is legal and taking the other order is not part of that calibration score. In this row an actual second exterior point waits for 8, although the third (the first one to wait for 6) still omits 8. This explains why the scope cannot be described by a cumulative omission at the third point. The finite kernel remains load-bearing for this mechanism result; no directory percentage or grade is changed.
