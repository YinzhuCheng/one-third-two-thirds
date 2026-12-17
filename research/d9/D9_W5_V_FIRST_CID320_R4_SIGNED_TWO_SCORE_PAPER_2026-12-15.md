# 宽五 v_first cid320/r4：两个真实私尾的原价纸笔证明

## 1. 原入口与精确四门

冻结 085 的原生 v_first、phase 0、mode 0，来源 \(\mathrm{records}[319][1][3]\)，唯一原参考 \(012354687\)，原 colex 为 \([[7,1],[16,1]]\)。真实九核按物理实名 \(Q=(a,b,u,v,W,r,s,f,t)\)，零基完整严格前驱掩码为
\[
(0,0,1,1,3,7,7,39,87).
\]
于是 \(D(W)=\{a,b\}\)、\(D(r)=D(s)=\{a,b,u\}\)、\(D(f)=\{a,b,u,r\}\)、\(D(t)=\{a,b,u,W,s\}\)。两条私尾 \(f,t\) 真不可比。记 \(\prec\) 为扩张先后，保持原评分
\[
 \mathcal S=3([W\prec r]+[f\prec t])-2.
 \tag{1}
\]

原生入口的 \(a,b\) 是两枚真极小点，\(P\setminus\uparrow a=\{b\}\)；令 \(A=P\setminus\uparrow b\)，则 \(u,v\) 是 \(A\setminus\{a\}\) 的两枚真极小点。活 pivot 是 \(v\)，完整实际 \(K_v=P\setminus U(v)\) 在固定 \(a,b,u,v\) 后取字典最小的完整掩码串，\(Q\) 为该实际前九；mode 0 不要求 \(K_v=Q\)。原 \(b\prec a\) 的严格少数条件属于反证入口，本稿的计数与正性不使用它。固定删 \(Q\) 后的一条完整真实外词 \(E\)，\(S(E)\) 表示其全部原扩张的原分之和。D9 即每点至多九枚真不可比点。本文证明
\[
 \boxed{S(E)\ge754}
\]
而且空外词取等。按各自完整原词数回加；决不把不同分组等权。一旦原参考的两个逆向都严格低于 \(1/3\)，式 (1) 的原期望严格负，即与本下界矛盾。旧 702 有限证据的 2,041,200 个外窗箱格（最小原分 754）只作原入口出处，不参加下文的证明。

**真首门。** 非空 \(E\) 的第一枚实际外点 \(F\) 若真等 \(v\)，就是含支持 9 的门。否则 \(F\in K_v\)，其完整核心支持不可低于 87：若更小，保留原前八后便能以 \(F\) 合法抢在原第九枚 \(t\)，违背完整 \(K_v\) 的字典极小性；平手不被排除。第一外点不能等待更早的外点，所以这一步只用实际核心支持。若它真等 \(f\)，支持含 167；若真等 \(t\)，支持含 87；其余不含 \(v,f,t\) 的支持若不含 \(W,s\) 或 \(r,s\) 之一，则最大可能小于 87。于是剩下两门分别含 87（真等 \(W,s\)）或 103（真等 \(r,s\)）。87 含 \(W,s\) 时本身不必等待 \(t\)；第 4 节另处理实际 87 门中仍可晚出的 \(t\)。这些集合描述首实际支持的上闭条件，不把后来真支持改成首支持。项目入口：[GitHub](README.md) · [Notion](https://app.notion.com/43305a5b7caa8149abd1f0ff79a74cc6)。

## 2. 强 9：删去 W、f 的真实两窗条件原分

先记一条对所有首门都适用的事实：限制 \(t\) 真早，即在第一外点之前。若 \(r\) 晚，由 \(W<t\) 已有 \(W\prec r\)，逐词至少 1 分。若 \(r\) 早、\(f\) 晚，除 \(f,v\) 之外的核心都早。固定所有实际晚孔及晚序：\(v\) 早时裸早头的 \((N,N(W\prec r),N(f\prec t),S)=(199,139,0,19)\)；\(v\) 晚时两真晚序 \(vf,fv\) 各为 \((30,21,0,3)\)。若 \(r,t,f\) 早而 \(v\) 晚，裸早头是 \((72,39,42,99)\)。全核早的裸分为 \((550,297,321,754)\)。故整段 \(t\) 早的总分至少 754。裸矩复算只需沿固定裸理想加一枚真可用核心字；接入 \(r\) 时累加已出 \(W\) 指标，接入 \(t\) 时累加已出 \(f\) 指标，固定晚序另定跨界命中。晚部分按原真实位置数回加，不重复同孔不同次序。

现在 \(F\) 真等 \(v\)，且 \(t\) 晚；这已强制 \(v\prec F\)，**不要求以后每个外点都真等 \(v\)**。删去 \(W,f\) 并固定余下所有实名及整条 \(E\) 的实际相对次序，称为一个框。若 \(t\prec r\)，则 \(W\prec t\prec r\)，逐词至少 1 分。只看 \(r\prec t\)。\(W\) 的真实插窗在 \(a,b\) 到齐之后、\(t\) 之前并截止于首个真等 \(W\) 的外标；\(f\) 的真实插窗在 \(r\) 之后、首个真等 \(f\) 的外标之前。记
\[
 A,B = W\text{ 在 }r\text{ 前、后的真孔数},\qquad
 C,D = f\text{ 在 }t\text{ 前、后的真孔数}.
\]
空框不计。若 \(B=0\) 或 \(D=0\)，一个计分方向逐词成立。否则 \(A\ge1\)（\(r\) 真等 \(b\)），而 \(f\) 截止在 \(t\) 后，故 \(C\) 恰是 \(r,t\) 间的全部真实细孔，\(B\le C\)。两个真窗共同的孔恰是这 \(B\) 个 \(W\) 后窗孔；每个同孔有两次不同真实次序，两次都满足 \(f\prec t\) 而不满足 \(W\prec r\)。因此原框的分母、两项原命中数及分和为
\[
\begin{aligned}
 N&=(A+B)(C+D)+B,\\
 N(W\prec r)&=A(C+D),\qquad N(f\prec t)=(A+B)C+B,\\
 S_{\rm 框}&=A(4C+D)+B(C-2D+1).
\end{aligned}
\tag{2}
\]

当 \(t\) 晚时，框中 \(a,b,u,r,s\) 都在 \(t\) 前，而 \(v\) 又在 \(F\) 前；所以 \(t\) 后再无冻核能拆孔。\(f\) 在核心内已有四枚不可比点 \(v,W,s,t\)，D9 给 \(h_f\le5\)（首真等 \(f\) 的外标之前的外标数，无截止时取全长）。因此 \(D\le5\)。若 \(C-2D+1\ge0\)，式 (2) 正。否则用 \(B\le C\)。\(A\ge2\) 时下界至少 \(C^2-C+10\)；\(A=1,D\le4\) 时至少 \(C^2-3C+4>0\)；\(A=1,D=5\) 时至少 \(C^2-5C+5\)。故唯一负情形为 \(A=1,\ B=C,\ D=5,\ C=2\) 或 \(3\)，分恰 \(-1\)。

**在真实原框里偿付。** \(A=1\) 而仍有 \(W\) 后孔，强制 \(b,r\) 在冻词中紧邻（若间有一字，会有两个可用 \(W\) 前孔）。由于 \(s\) 真等 \(b\) 且 \(s<t\)，必有 \(r\prec s\prec t\)。把 \(s\) 提到 \(r\) 前紧邻。其全部前驱 \(a,b,u\) 已到齐，提早不会阻断任一真实 \(s\) 后继，且保持整个外词和其它冻字的次序。所得真实框有 \(A'=2,\ C'=C-1,\ D'=5,\ B'\le C'\)，故分至少 \(C'^2-C'+10\ge10\)（若 \(B'=0\)，直接也有此下界）。逆向只能把这个 \(s\) 从 \(r\) 前抽出，回插到冻词 \(r,t\) 之间的 \(C'\le2\) 个实际孔，故一个受体最多对应两个亏框。受体 \(A'=2\)，不会既是受体又是亏框；其分以实际原补全数支付，不为每个逆向重复全框盈余。这样所有 \(t\) 晚框净非负，配合 \(t\) 早的 754，完成整个真首 9 门。

## 3. 强 103：在同一个真实 t 孔内支付

\(F\) 真等 \(r,s\) 时，\(a,b,u,r,s\) 必早。\(t\) 早直接用 §2 开头的独立正性。考虑 \(t\) 晚；先分 \(v\) 早，或把晚 \(v\) 固定在其一个实际原孔（\(v\) 与 \(W,f,t\) 无真核关系，只把所在原孔拆开）。固定 \(v\) 后用实际晚细孔编号。\(f\) 晚窗长 \(M\le5\) 或 \(6\)，后一额外一格只来自 \(v\) 的真实拆孔；\(W\) 从首晚细孔即可放行。固定同一个真实 \(t\) 晚细孔 \(j\)，若该孔原本不允许 \(t\)，该组为空。对所有合法 \(W\) 恢复，\(W\) 必在 \(t\) 前。

\(W\) 早时，\(f\) 早裸分记 \(V\)；\(f\) 晚且 \(f\prec t\)、\(t\prec f\) 的裸分分别记 \(B,-C\)。\(W,f,t\) 都晚时，早头裸计数记 \(g\)，坏的 \(t\prec f\) 逐词只损 2。各矩与第 2 节同一递推，四数为
\[
(V,B,C,g)=(636,343,29,28)\quad(v\text{ 早}),\qquad
(96,61,5,6)\quad(v\text{ 晚孔固定}).
\]
若 \(j\le M\)，\(W\) 早档的真实原分为
\[
 V+(B+C)j-C(M+1).
\]
\(f\) 与 \(t\) 同一个真实细孔时，前后两个方向均可，故这里是 \(M+1\) 个恢复、前向计 \(j\)。若 \(W\) 晚，至多 \(j\) 个孔在 \(t\) 前（同孔只取真实 \(W\prec t\)）；而若要产生坏分，\(f\) 必在 \(t\) 后，最多 \(M-j+1\) 个真孔。\(W\) 在 \(t\) 前的拆孔不增加 \(t\) 后的位置。因此坏债至多 \(2g\,j(M-j+1)\)。用 \(M\le5,6\) 代入扣债，分别得到
\[
 462+36j+56j^2>0,\qquad 61-18j+12j^2>0 .
\]
若 \(j>M\)，坏词为空，早 \(W\) 档自身正。所有支付都在同一个外词、同一 \(v\) 状态及同一真实 \(t\) 孔完成，不挪用 \(t\) 早的裸 754。故整门满足下界。

## 4. 真 87 与 167 两门

- **支持含 87。** \(W,s,u,b,a\) 早。若 \(t\) 早，用 §2 开头的独立正性。若 \(t\) 晚，仍按 \(v\) 早或固定晚 \(v\) 实孔。\(r\) 晚时 \(W\prec r\) 已真成立在原序，逐词至少 1。\(r\) 早则 \(a,b,u,W,r,s\) 早：\(t\) 晚、\(f\) 早时逐词命中 \(f\prec t\)；\(f,t\) 都晚则 \(f,t\) 由共同首细孔放行。固定同一个 \(t\) 真孔，正负早头及 \(f\) 早供体正是 §3 的 \((V,B,C)\) 三数；该处没有晚 \(W\) 坏债，所以亦严格正。这里没有把“\(F\) 等 \(W,s\)”误读成“\(F\) 等 \(t\)”。
- **支持含 167。** \(f,r,u,b,a\) 早。若 \(t\) 晚，逐词命中 \(f\prec t\)，分至少 1；若 \(t\) 早直接用 §2 开头。

于是全部四个真首门均已闭合。每门的完整外词自带全核早的 754，所有额外原词都在其自己的真实分组中论证非负；没有重复使用这笔全早原分。

## 5. 原计数、真坏框及核外边界

**真实两私尾方向。** 在原九核后附绝对完整掩码 \((167,9,9)\) 或 \((343,9,9)\)（外点完整掩码中无另外关系）。两个真 D9 模型均宽五。完整偏序 \((N,N(b\prec a))\) 分别是 \((41700,12000)\)、\((32700,9600)\)。在各模型中固定同一外实名序，即其较强支持外点先出，计数为：

| 外完整掩码 | 原词数 | \(N(W\prec r)\) | \(N(f\prec t)\) | 原分 |
|:---|---:|---:|---:|---:|
| \(167,9,9\) | 2905 | 983 | 2646 | 5077 |
| \(343,9,9\) | 1689 | 1187 | 363 | 1272 |

两者 \(h_v=1\)。首 167 先约束 \(f\)，两项各中心原分为 44、5033；首 343 先约束 \(t\)，中心原分为 1872、\(-600\)。所以单独读取共同 \(v\) 的截止不能分辨私尾方向。

**真坏框和真受体。** 追加绝对掩码 \((9,539,1563,3611,7707)\) 是真外链（核心累计支持 \(9,27,27,27,27\)），宽四、度九。固定真实外词有 46014 词、\(N(b\prec a)=13490\)，两命中 \(34566,24108\)，原分 83994。删 \(W,f\) 后看框 \(a,u,v,F,b,r,s,t\) 接余下四外点：\((A,B,C,D)=(1,2,2,5)\)，23 个原补全、分 \(-1\)；把 \(s\) 移到 \(r\) 前的同一实际受体有 \((2,1,1,5)\)，19 个原补全、分 \(10\)。若需严格宽五，可加真序和末端的五点反链（每枚新点只有四个不可比，旧点度数不变）；固定其真实外尾序时上述原计数不动。

**完整核不能偷换。** 若改成 \(t<f\)，即把 \(f\) 的完整掩码由 39 改成 375（取闭包，其余旧核完整掩码不变），接同一枚外点完整核心支持 103，则得到 760 词、命中 \((474,0)\)，原分 \(-98\)。原九核在同一真实支持 103 下是 1858 词、原分 2266。这只说明增加该核内真实比较会改变原分结论；它不是此 native 原入口中的反例。

本原价及四门均已独立审查；只保留固定九核裸矩和可手算真孔式，不使用旧箱格判号。本文不报告正式目录等级或统计变更。

## 6. 同一原钥的宽四接线（独立核对现役来源）

[宽四 499 键冻结源审](https://github.com/YinzhuCheng/one-third-two-thirds/blob/472c46ce9cc5cfaaf583611b2242160daa1d46a6/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L1260-L1275)含这一个真实未接受键；与后续 cid770 及 two_chain 首167 接收均不相交。原 085 仍为 v_first phase0/mode0 cid320/r4，规范键掩码 `(0,0,1,1,7,3,7,103,23)`，同形唯一真别名 `012354687`，原 colex `[[7,1],[16,1]]`，tag `81c6858a457bc29fe3fb806900d8cfb2c4cf1422a4d9a0f33f7588a812db14a0`，数组格式 colex 全组 SHA-256 `e18101d97f0172c08f7d34a4baae5e3c898a12b6fbc5965b6472bd2b55a4be3d`。完整实际 \(K_v\) 的固定首九重放，真实物理头和原价均不变。

[冻结 §1–4](https://github.com/YinzhuCheng/one-third-two-thirds/blob/5282a7c52d18c98a1bdecb7ff4a99cd31877d0df/research/d9/D9_W5_V_FIRST_CID320_R4_SIGNED_TWO_SCORE_PAPER_2026-12-15.md#L3-L70)的 9/87/103/167 首门只借 D9 和真完整 \(K_v\) 的抢位，不借宽五。强9的同外词亏窗、103的断点同孔、87真允许晚 \(t\)、167真早 \(f\)，均保该原义务的真实外词；真早 \(t\) 的共同正额只支付一次。故原价仍逐真实 \(E\) 至少754，接的是原价而非替价。宽五先前已正式 P，其旧2,041,200外窗不是宽四本次退出的现役核。

## Neighboring v_first cid323–326/r2: four high supports, original three-price paper proof

This is a **separate** exact W4 source family, not the preceding cid320/r4 two-price receipt. The actual nine names are \((a,b,u,v,W,r,s,x,y)\) with strict masks \((0,0,1,1,3,7,7,39,\gamma)\); \(\gamma=167,183,231,247\) in cid323,324,325,326 respectively. In each phase-0/mode-0 r2 original alias the reference is 012354678. The physical incomparable-pair bank, counted by increasing larger physical index and then smaller physical index before orienting each pair opposite the reference, has 17,16,16,15 pairs, respectively. In each bank physical colex indices 7,9,13 (zero-based) are exactly the true inverse events \(W\prec r,\ s\prec W,\ x\prec s\). Thus the unchanged original price per legal word is
\[
 Q=3\big([W\prec r]+[s\prec W]+[x\prec s]-1\big).
\]
There is no use here of an alternate weighted score or lower support rows.

**Actual gate and actual \(y\) position.** In the complete native \(K_v\), any true exterior missing both \(v,x\) has a minimal such real point. It cannot wait for \(y\), because \(x<y\), nor for another exterior predecessor. Its actual predecessor mask therefore lies among the first seven names, omits \(v\), and is at most 119. It is available before the printed ninth name in \(K_v\), contradicting the actual high support. Thus all real exteriors wait for \(v\) or \(x\), without assuming \(K_v\) exhausted. Fix their complete actual word \(E\) and restore \(y\) into each of its true positions once to obtain \(E'\). At external hole \(j=0,\ldots,g=h_y\), the new cutoff of marked \(z\) is \(k_z=\min(h_z,j)\) if \(z<y\), and \(k_z=h_z+[j\le h_z]\) if \(z\parallel y\). The actual head misses give \(g\le8,\ w=k_W\le4,\ t=k_r\le f=k_x\le6,\ s_0=k_s\le5\). The relation \(x<y\) will keep the real \(x\)-cutoff at most \(j\).

**Four-point recovery.** Hold actual \(r\), and let \(L\) denote the latest of \(a,b,u\), all genuine predecessors of \(r,s\). Let \(n\) count available holes from common release before \(r\), and let \(a',b',d\) count the initial eligible hole runs after \(r\) for \(W,s,x\), respectively. In the formulas below write \(a,b\) locally for \(a',b'\). If \(W\) cannot be late or \(s\) cannot be late, the word already has \(W\prec r\) or \(s\prec W\), respectively (in the latter case restrict to \(W\) late), and contributes nonnegatively. The branch with a prescribed early \(W\) is counted separately. For the remaining actual four-point recovery,
\[
\begin{split}
 E_0&=\binom{n+1}{2}d,\qquad M=\sum_{i=1}^b\min(d,i),\\
 U_0&=\sum_{i=1}^b\{\min(a,i)(d+[i\le d])+\min(a,d,i)\},\\
 V_0&=\sum_{i=1}^b\{\min(d,i)(n+a+[i\le a])+\min(a,d,i)\},\\
 P_n&=3(E_0-U_0+V_0),\qquad M_n=3M .
\end{split}
\]
Here \(E_0=N(s\prec W\prec r)\), \(U_0=N(r\prec W\prec s)\), \(V_0=N(x\prec s)\) in the common-release group. In particular \([W\prec r]+[s\prec W]-1\) equals \(+1\) on the first pattern, \(-1\) on the second, and zero otherwise. For fixed late \(s\) in hole \(i\), inserting \(W,s\) can split the original holes for \(x\), including two splits when all marks occupy one actual hole in the allowed order; this yields the bracket terms and the common-minimum terms. With \(W\) already placed before \(L\), the only surviving component is \(3N(x\prec s)=M_n\).

**The late \(r\) rows pay within their own hole.** If \(v\) is before the first letter of \(E'\) and \(r\) is in exterior hole \(e\ge1\), take \(a=w-e+1,\ b=s_0-e+1,\ d=f-e+1\) whenever both marked latenesses are possible. With no exterior letter before \(L\), the five true late-\(W\) prefixes with \(v\prec L\) give \(P_{e+1}\), and the three with \(L\prec v\) give \(P_{e+2}\), the extra hole split by \(v\). The three counted in the second class have \(v\) last among the four, and the other five are the remaining orders with \(a<u,v\). Early-\(W\) groups are nonnegative independently. With \(\ell\ge1\) exterior letters before \(L\), only \(b\) or \(u\) can be \(L\); insert the other into \(a,v,E'_1,\ldots,E'_\ell\). The genuine number is at most \((\ell+2)+(\ell+3)=2\ell+5\), and the corresponding score uses \(P_{e-\ell+1}\).

Here \(P_n\) strictly increases and is discretely convex. We show \(4P_1+11P_2>0\) below, so only \(\ell=e\) can owe. If \(P_1<0\), setting \(\Delta=P_2-P_1\) gives a same-hole total at least
\[
 5P_{e+1}+3P_{e+2}+(2e+5)P_1
 \ge (13+2e)P_1+(8e+3)\Delta>0,
 \qquad (8e+3)/(13+2e)\ge11/15.
\]
When \(v\) is not before the first letter of \(E'\), the high gate forces \(x\) before that letter, hence \(r,L\) are there too. Fix the genuine late \(v\) position and use the true splits it induces in the remaining cutoffs. Then \(n=1,\ d=1\); after shortening only \(W\) as below, \(a=1\). The base \(a=b=d=1\) gives \(P_1=6>0\) and each extra actual \(s\) hole adds \(3\). Thus no late-\(v\) debt is carried to the zero hole.

**Zero \(r\) hole and paper bounds.** For early \(v\), put \(a=w+1,b=s_0+1,d=f+1\). The actual zero-hole sum is
\[
 B_Q=5(P_1+M_1)+3P_2+2M_2
           +3P_1(a+1,b+1,d+1)+2M_1(a+1,b+1,d+1).
\]
The respective disjoint prefix classes are \(v\prec L,\ L\prec v\prec r,\ L\prec r\prec v\), with late/early \(W\) multiplicities \(5/5,3/2,3/2\). In the last class the true late side of \(r\)'s first hole is split by \(v\), increasing all three cutoff parameters together.

If \(a>b\), extra \(W\) slots already hit \(s\prec W\), hence are nonnegative. For \(d<a\le b\), the extra slot contributes \(3d(a-(d-1)/2)>0\) to \(P_n\); \(M_n\) is independent of \(a\). Once \(a\le d<b\), each additional \(s\) slot contributes \(3nd\) to \(P_n\) and \(3d\) to \(M_n\). Thus exact identities and termwise truncation give lower bounds at \(1\le a\le b\le d\), including the jointly shifted triple. Put \(T=b(b+1)/2\), \(K=ab-a(a-1)/2\). There \(P_n/3=dT(n)-(d+2)K+(n+a)T+a(b+1)\), writing \(T(n)=n(n+1)/2\).

For the late-hole bound,
\[
 (4P_1+11P_2)/3=(37-15K)d+(26+15a)T-30K+15a(b+1).
\]
When \(K\le2\), \(a=1,b=1\) or \(2\), giving \(22d+41\) or \(7d+108\). Otherwise \(d\le6\) lets us reduce to \(d=6\). Completing the square in \(a\) gives the lower bound \(222+26T-15(7b+3-T)^2/16\). With \(u=b-4\in[-3,1]\), 64 times this bound is \(4388+1188u+1717u^2+150u^3-15u^4\ge4388+1188u+1132u^2>4000\).

For the zero hole write \(C_d=B_Q/3\). Substitution gives
\[
 C_d=(14-3b-11K)d+(26+11a)T-25K+(14a+2)b+17a+8 .
\]
The \(b=1\) value is 53. For \(b=2\) the rows are \(20+14(7-d),-4+25(7-d)\); for \(b=3\) they are \(24+28(7-d),-55+50(7-d),-32+61(7-d)\), in increasing \(a\). For \(4\le b\le6\), at \(d=7\) the difference from \(a=3\) is \(51(a-3)^2+(272+11T-88b)(a-3)\), positive for nonzero integral \(a-3\) because the linear coefficient has magnitude at most 30. At \(a=3\) the value is \(-79+12(b-4)+\tfrac{59}{2}(b-4)(b-5)\ge-79\). For \(a=1\) the \(d=7\) value is \(123-107b+37T\ge65\) and cannot decrease as \(d\) falls; for \(a\ge2\), \(K\ge7\) gives \(C_d\ge-79+75(7-d)\). Consequently \(B_Q\) is at least \(159,135,-15,-237\) under the respective caps \(d\le4,5,6,7\). This replaces the 34 endpoint signs of the new original-price candidate by inequalities; it is not a count of any old author code.

For the original exterior word \(E\), \(d\le\min(j+1,7)\) and \(0\le j\le g\le8\). The zero-hole lower bounds by actual \(y\)-hole form the initial segment of \(159,159,159,159,135,-15,-237,-237,-237\). Every nonempty initial segment is at least 45, including the longest. Adding the independently paid \(r\)-late and \(v\)-late parts proves **\(Q_E\ge45\)** on each complete actual nine-point exterior order. No strict minority or ambient width-four exclusion was used for this inequality.

For a diagnostic only, the complete true tail \((47,575,1663,3711,7807,15999)\) yields under the four physical supports \(N=10720,10244,9805,9561\) and \(Q=2571,2061,1476,1221\); the last support has \(N(s\prec W)=3438\). These models are not a cutoff grid. The theorem here does not credit or claim a grade for the alternative weighted price on the lower supports.

**Source check.** The preserved original 085 packet has SHA-256 31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1. The four normal tails are \(151,183,215,247\) after the preserved relative prefix \((0,0,1,1,7,3,7,23)\). Relative order of the distinguished first four physical labels is unchanged. The four grouped singleton source records have tagged/colex-explicit SHA-256 07b5e2928fcb48d38c58edf415930b4f31c93e5bb67429f9a6ec15d64e0e977e / 1caf7e25a06606799fd3d2eb7645d2ea834e6fe0c67385e8cba1f5a48a5f5b48; grouped W4 U-replay SHA-256 (without colex) 62b42b051495db4c8f2e45b6187416c6398b008326675d44ce4eeddebbb72598. Exactly four previously unclassified W4 aliases are involved. No W5 grade is inferred and no active finite bank is retired.

## Five low original gates: retain the two unit comparisons, without a cutoff table

This is a different W4 source cohort from the four original three-price high gates above. The physical nine-point ideal on \((a,b,u,v,W,r,s,f,t)\) has complete masks \((0,0,1,1,3,7,7,39,m)\), \(m=71,87,103\). The original unit score per word is \(Y=3([W\prec r]+[s\prec W])-2\). Both events are true inverse directions of every listed reference. We prove strict positivity on each complete actual exterior word of the nine marks. No third comparison, width-specific exclusion or strict minority is needed for this inequality.

### True gate, strengthening, and the original relative deadline

In complete original canonical \(K_v\), any minimal genuine exterior missing all \(v,r,s\) cannot wait for \(f\) (which waits for \(r\)) or \(t\) (which waits for \(s\)); its whole predecessor mask is at most 23, and it would preempt the printed 39. Thus every true exterior waits for at least one of \(v,r,s\). Add the legitimate relations \(W<t,r<t\) and take transitive closure. Every removed old word has \(t\prec W\) or \(t\prec r\). The first forces \(s\prec W\); in the second, either \(W\prec r\) or \(t\prec r\prec W\) so \(s\prec W\). All removed words score at least one. The strengthened true head is 119; we only carry the original gate into it, not a new canonical exhaustion or minimality claim.

Unmark \(f\) but keep it as an actual point in the complete bottom word \(E_0\), and write \(w,\sigma,V,g\) for the true exterior deadlines of \(W,s,v,t\) in this strengthened order. Actual D9 head misses give \(w\le5,\sigma\le6,V\le3\); the six misses of \(v\) are \(b,u,W,r,s,t\). **Before adding the edges**, \(t\parallel v\) and \(t\) misses at least one of \(W,r\). Those two misses are outside \(E_0\), so before strengthening it has at most seven incomparable points in \(E_0\). Strengthening cannot increase that number, hence \(g\le7\) in the actual strengthened word. No point of \(E_0\) is an ancestor of \(t\), so its genuine restorations form exactly the initial interval \(j=0,\ldots,g\). After restoring \(t\) at \(j\), the true cutoffs of \(W,r,s\) are clipped to \(j\); the \(v\)-deadline is \(\ell=V+[j\le V]\) since \(t\parallel v\). The resulting outer word \(E'\), including \(f,t\), still obeys the actual \(v,r,s\) first gate.

### Same-hole counts, and payment inside each late \(r\) hole

Let \(L\) be the last of \(a,b,u\). Hold an actual \(r\) position. In the common release group use \(n\) holes after \(L\) and before \(r\), and \(x,y\) actual initial hole lengths after \(r\) for \(W,s\). Set \(k=\min(x,y)\). Their total recoveries are \(n(n+1)+n(x+y)+xy+k\); \(k\) keeps the second actual order in a common late hole. The centered hit excess is \(\binom{n+1}2-ky+\binom{k}2\) from the two orders \(s\prec W\prec r\) and \(r\prec W\prec s\), respectively. Consequently their raw score is
\[
 P_n(x,y)=\tfrac52n(n+1)+n(x+y)+xy+k-3ky+3\binom{k}2 .
\]
If \(W\) was already before \(L\), the remaining score is \(M_n(y)=n+y\). If \(W\) cannot be after \(r\) the first event already hits; if \(s\) cannot be after \(r\), either \(W\) is early or \(s\prec W\).

Fix an actual late \(r\)-hole \(e\ge1\) with both \(W,s\) allowed late. The first exterior in \(E'\) then waits for \(v\), so \(v\) is early. When no exterior precedes \(L\) the true late-\(W\) prefix multiplicities give \(5P_{e+1}+3P_{e+2}\): of the eight orders of \(a,b,u,v\) with \(a<u,v\), three have \(v\) after \(L\), where it splits one extra hole. With \(i\ge1\) actual exterior labels before \(L\), that last name can only be \(b\) or \(u\). Their true release provides at most \((i+2)+(i+3)=2i+5\) prefixes after accounting for the other name in the fixed \(a,v\)-and-exterior skeleton. Use \(P_{e-i+1}\) there. Early-\(W\) terms are nonnegative independently.

For the lower bounds one may cut \(x>y\) to \(x=y\), deleting only positively scored later \(W\) holes. For \(x\le y\),
\[
 P_n=\tfrac52 n(n+1)+ny+(n-\tfrac12-2y)x+\tfrac32 x^2 .
\]
Minimize \(P_2\) and \(P_1\) using \(y\le6\), and complete the square at the neighboring integral \(x\): \(P_2\ge9,\ P_1\ge-11\). Only \(i=e\) can therefore owe. At \(e=1\), \(5P_2+3P_3+7P_1\ge70\): the affine coefficient in \(y\) is nonpositive for integral \(x\ge1\), and \(y=6\) gives \(356-\tfrac{323}2x+\tfrac{45}2x^2\), minimized on integers at \(x=4\). At each subsequent \(e\) the donors increase by at least \(8(P_3-P_2)\) and the added possible debt is at most 22, still within the same actual hole. There is no transfer of credit from the zero hole.

### Zero \(r\) hole: the actual initial segment stays positive

For a restored \(t\) in hole \(j\) let \(x=1+\min(w,j)\), \(y=1+\min(\sigma,j)\). The three disjoint zero-hole \(v\) branches \(v\prec L,\ L\prec v\prec r,\ L\prec r\prec v\) still in zero give late/early \(W\) multiplicities \(5/5,3/2,3/2\). The last simultaneously splits one true hole for each of \(W,s\). Put
\[
 E(x,y)=3P_1(x,y)+2M_1(y),\quad
 B(x,y)=5(P_1+M_1)+3P_2+2M_2+E(x+1,y+1)
\]
where the unshifted terms use \(x,y\). A true late \(v\) in hole \(h\) supplies exactly \(E(x+[h<x],y+[h<y])\), keeping the separate legal order on its own side of a split. Thus the complete zero-hole score for this \(j\) is \(B(x,y)+\sum_{h=1}^{\ell}E(x+[h<x],y+[h<y])\).

For fixed \(x\), the backward first difference of \(P_n(x,y)\) is \(n+x+1-3y\) up through \(y=x\), then \(n-2x\). Thus \(E,B\) are discretely concave below \(x\) and decrease above it. Also \(B(x,1)-B(x,x)=(x-1)(11x+10)/2\) and \(E(x,1)-E(x,x)=(x-1)(3x+2)/2\). Therefore, for a cap \(J\ge x,y\), replacing \(y\) by \(J\) is a lower bound: below \(x\) compare its endpoints, above \(x\) use decrease. Apply this separately after each genuine split; \(y+[h<y]\le J+[h<J]\) and \(x+[h<x]\le J+[h<J]\). In particular we may lower by using \(m_0=w+1,\ y_j=1+\min(6,j),\ x_j=\min(m_0,y_j)\). On \(x\le y\) there are the short closed forms
\[
 E=17+5y+(\tfrac32-6y)x+\tfrac92x^2,\qquad
 B=101+17y+(\tfrac{23}2-22y)x+\tfrac{33}2x^2 .
\]

For \(j\le3\) each lowered layer is positive: \(B>80\) for \(y\le4\) and \(E\ge-4\) for shifted \(y\le5\), by completing the square and checking the two ends of the resulting concave functions of \(y\); at most four \(E\)'s occur. For \(j\ge4\), \(\ell=V\) is fixed. Each term either has constant \(x\) and increasing \(y\) or moves along \(x=y\ge5\), with the corresponding shift if both coordinates are split. There its differences are \(23-11y\) for \(B\) and \(5-3y\) for \(E\). Thus these later layers are nonincreasing; cumulative positivity for the full eight positions implies positivity for every shorter actual prefix, by concavity of the cumulative tail.

For \(j=0,\ldots,7\), \(y_j=1,\ldots,7,7\). Let \(t_0=m_0-4\). Summing \(B(y,y)=101+(57y-11y^2)/2\) through \(m_0\), then the affine \(B(m_0,y)\) through 7 and counting \(B(m_0,7)\) again, gives
\[
 \sum B=393+(305t_0+279t_0^2-44t_0^3)/6\ \ge393 .
\]
For \(0\le t_0\le2\) the remainder is nonnegative; for negative \(t_0=-a\) use \(a(-305+279a+44a^2)\ge18a\). For any fixed \(1\le h\le V\le3\), let \(D_h=\sum_j E(x_j+[h<x_j],y_j+[h<y_j])\). If \(h\ge m_0\), put \(a=3-m_0\). The unshifted sum is \(2+48a+51\binom a2+12\binom a3\); the shift adds \((5-6m_0)(8-h)\ge-65\). If \(h<m_0\), relative to the sum \(D_0\) that shifts every \(x,y\), omit only the first \(h\) diagonal differences \(5-3y\), whose sum is at most 2. Putting \(u_0=m_0-3\), \(D_0+105=-2u_0(u_0^2-9u_0+5)\ge0\) for the integers \(-1,\ldots,3\). Thus each \(D_h\ge-107\). Finally the single extra \(h=V+1\) term for \(j\le V\) has no split, since \(x_j\le y_j\le j+1\), and \(E(x_j,y_j)>0\) for \(y_j\le4\); \(j=0\) gives 22. The full lowered sum is therefore at least \(393-3\cdot107+22=94\), without using the 24 endpoint scores of the initial proposal.

Combining independent late \(r\) payments and the true zero-hole prefix, then summing the actual positions of the unmarked \(f\) against a fixed original nine-point exterior word, proves the strict original two-price score. The original removed words in the strengthening step never lower the resulting score.

### Exact W4 source and boundaries

| Original ordinals | Exact singleton aliases | Physical \(m\) | Original references |
|---|---|---:|---|
| 1195,1196 | cid319/r3 and cid319/r4 | 71 | 012354678, 012354687 |
| 1199 | cid320/r3 | 87 | 012354678 |
| 1203,1204 | cid321/r3 and cid321/r4 | 103 | 012354678, 012354687 |

Each is phase 0/mode 0 and has exactly one alias. Physical unordered incomparable pairs are enumerated by increasing larger physical label then smaller label, only then oriented against the complete reference: the original colex \([[7,1],[9,1]]\) means \(W\prec r,s\prec W\) in all five. Frozen native phase source SHA-256 31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1. Sorted singleton tags / groups without colex / groups with actual colex SHA-256: 7e6c329cfdc1e5ce0f0f3167882fa0dc92639ff5e3a60c37c0eae6016460bca0 / a10630aea6257edb05af690208a7e015a45c3844fd550ee21dc9c2a5e696a1ba / ac1604303ee2ada66008a0e9b535ec887fefa7e0046b9574cc9253e057dc8a19.

The common actual tail \((167,703,1727,3775)\) gives original scores 1343,745,1014 for the three physical supports, with a genuinely negative last \(t\)-layer \(-86\) in each. Naked 119 does not imply \(g\le7\): the true tail \((167,679,1727,3775,7871,16127,32511)\) gives \(Z=8123\) and \(Y=-91\) when \(g=8\). A hidden witness with an additional physical 55 predecessor, full head through 39 followed by \((55,375,167,1199,3263,7359,15871)\), gives \(Z=20994\) and \(Y=-621\). These are failures of the proposed extension of the score, not new graded keys and not counterexamples to the full original conjecture. No 119, hidden witness, cid320/r4, or W5 item enters this receipt.

## Exact cid318/55: two original-price paper proofs and one finite alternate

All three bindings have true strict masks \((0,0,1,1,3,7,7,39,55)\) on \((a,b,u,v,W,r,s,f,t)\), native phase 0/mode 0. The original \(K_v\) conditions and true \(P\setminus\uparrow a=\{b\}\) are retained. Write \(\delta(xy)=3N(x\prec y)-Z\) in a fixed full original group. What follows is separate from both the low 71/87/103 and high 167/183/231/247 cohorts. No conditional minority is invoked.

### Two paper proofs of the unchanged original prices

**r5: \(J_5=\delta(Wr)+\delta(ft)\).** Fix the entire actual exterior order \(E\), then the true word with \(W,f\) removed. If one of \(W\prec r,f\prec t\) is forced, every restoration scores at least one. Otherwise let \(A,B\) be the true early/late \(W\)-holes separated by \(r\), and \(C,D\) the true \(f\)-holes before/after \(t\). Since \(W<t\), \(r<f\), and \(f\) really can follow \(t\), every \(W\)-hole after \(r\) lies in \(f\)'s before-\(t\) interval; hence \(C\ge B\ge1\). \(W,f\) are incomparable, so a shared late \(W\)-hole adds its second actual order, with \(f\prec t\) in either order. Exact calculation yields
\[
 J_5=(A-2B)(C+D)+3(A+B)C+B .
\]
Now erase the actual minimal \(b\), retaining all other positions. Its true restorations form an initial interval; \(B,C,D\) are unchanged because all count slots after \(r\), and every \(b\) precedes \(r\). There is at most one restoration with \(A=1\): \(b\) sits just before \(r\), since \(a<u<r\) rules out that reason for \(a\). Moving that \(b\) to just before or after \(a\) gives two disjoint actual positions with \(A\ge2\). Thus mean \(A\ge5/3\) on the fixed skeleton, using original number of appearances and the exact weighted formula above, which is affine and increasing in \(A\). The incomparability to the erased \(W\) leaves at most eight more incomparable names for \(f\), hence \(C+D\le9\). Substituting \(A=5/3\) first makes \(A-2B<0\); after applying \(C\ge B\) the mean score is at least \(9(5/3-2B)+3(5/3+B)B+B=3(B-2)^2+3\). True skeletons partition the original \(E\).

**r6: \(J_6=\delta(st)\).** When \(t\) is early, only \(v,s,f\) can be late. For each fixed late order/hole assignment the true bare prefix counts and scores, in the late sets \(\varnothing,s,f,sf,v,vs,vf,vsf\), are
\[
 (695,772),(126,-126),(199,239),(45,-45),
 (91,101),(19,-19),(30,36),(8,-8).
\]
Let \(x=h_v\le2,\ y=h_s\le4,\ z=h_f\le5\) be the actual cutoffs. With \(N_{ij}=h_i h_j+\min(h_i,h_j)\), the third late label adds at most \(y+2\le6\) real \(s\)-slots to any fixed \(v,f\) assignment. Hence \(N_{vsf}\le6N_{vf}\); likewise \(239z-45N_{sf}\ge14z\), \(101x-19N_{vs}\ge6x\), and \(N_{vf}\le6x\). The early contribution is at least \(268+6x-12\cdot6x\ge136\).

When \(t\) is late, fix the complete actual word with \(s\) erased. Let \(L\) be the latest of \(a,b,u\), and \(p,q\) the legal \(s\)-positions before/after \(t\). If \(s\) is forced early all words are positive. Otherwise \(r\) truly lies between \(L,t\), so \(p\ge2\); at least one exterior precedes \(t\), and \(s\) can miss only four exteriors, so \(q\le6\), including the possible \(f,v\) slots. For \(p=2\), \(L,r,t\) are consecutive and true \(W<t\) forces \(W\) earlier than \(L\), hence \(L=u\). The first actual exterior is before \(u\) and cannot wait for \(r,s,f,t\). If it did not wait for \(v\) either, its full support would be within \(\{a,b,W\}\), mask at most 19, and it would preempt the actual 39 in complete \(K_v\). Thus \(v\) is truly early and \(q\le5\); the only possible signed loss \(2p-q\) is \(-1\). Move that same \(u\) immediately before \(W\) (its full predecessor set is \(\{a\}\)). This retains the external order, increases \(p\) to at least three, and leaves \(q\) unchanged. The receiving score is at least one; its unique inverse restores \(u\) immediately before \(r\). Receivers with \(p'\ge3\) are not negative sources and are not reused. Together with the independently positive early \(t\) branch this proves every real \(E\) positive.

### r4: structured finite, for a fixed legal substitute rather than the old five-term price

For reference 012354678 use \(G=2\delta(Wr)+\delta(sW)+\delta(fs)\). In a fixed true \(r\)-hole and actual \(t,v\) placements, put \(A\ge B\) for the early \(W,s\) holes with common ending, and \(x,y,z\) for their \(W,s,f\) late lengths, with \(W\) genuinely cut off by \(t\). For \(x,y,z>0\) let \(N=\lambda_1(\lambda_2+1)(\lambda_3+2)\) with the lengths sorted into \(\lambda\); put \(n_{fs}=\sum_{i=1}^y\min(i,z)\) and
\[
 M_{fs}=\sum_{i=1}^y\sum_{j=1}^{\min(z,i)}(x+[i\le x]+[j\le x]),\qquad
 M_{sW}=\sum_{k=1}^x\sum_{i=1}^{\min(y,k)}(z+[i\le z]+[k\le z]).
\]
Both corrections are actual shared-hole splits; full ternary same-hole orders are retained. The four exact contributions, indexed by neither, only \(W\), only \(s\), or both early, are the components of
\[
 \Phi=(-4N+3(M_{fs}+M_{sW}),\quad
        2(yz+\min(y,z))+3n_{fs},\quad
        -xz-\min(x,z),\quad z).
\]
The early multiplicity/pricing vector is \((1,A,B,2(AB+B)+3\binom{B+1}{2})\). The fourth entry includes the real early \(s\prec W\) ordered pairs, not two independent choices in a tie.

For \(r\) late, forced early \(W\) scores positively per word. If \(s\) alone is forced early, actual \(W\)-restorations before \(r\) include two early positions, one hitting \(s\prec W\), paying at most six late losses. Otherwise \(v\) must be early: a first ordinary exterior lacking \(v,W,s,r\) has complete support too small to preempt 39, by the same full canonical argument. Delete \(b\) and fix the remaining real prefix. Its \(n\ge4\) names before \(r\) include \(a,u,v\) and an exterior, with \(a\) first because all remaining labels follow \(a\) in the original domain. All \(n+1\) placements of \(b\) before \(r\) have total \(A=2n+n(n-1)/2\); restriction to the true initial interval cannot reduce the average \(A\ge14/5\). Excess \(B>1\) terms are nonnegative: at \(B\ge1\) the increase in the last entry for a new \(B\) is \(2(A+1)+3(B+1)\), which pays \(xz+\min(x,z)\) since \(x\le4\). After taking \(B=1\), the fivefold lower price is \((5,14,5,53)\cdot\Phi\) on \(1\le x\le4,1\le y\le5,1\le z\le6\). All 120 actual local evaluations give lower bound 111, for each of the four \(x\) slices.

For \(r\) in the first hole the true prefix vectors for \(v\prec r\) and \(r\prec v\) are \(a_0=(8,18,11,116)\), \(b_0=(3,5,3,25)\), respectively. In particular the early two-mark comparisons are already counted in their fourth entries. For an actual \(t\)-position \(i\) define the lower function
\[
 D_b(i;W_0,S_0,F_0)
  =\min_{1\le x\le\min(W_0,i)}
       b\cdot\Phi(x,S_0+[i\le S_0],F_0+[i\le F_0]).
\]
Taking the indicated minimum only relaxes the true \(W\)-cutoff; it does not reweight an actual position or change the score. If \(s_0=h_s,\ f_0=h_f,\ T_0=h_t\) before this restore, the early-\(v\) cumulative lower bound is
\[
 D_{b_0}(1;6,s_0+2,f_0+2)
 +\sum_{i=1}^{T_0+1}\bigl(D_{a_0}(i;5,s_0+1,f_0+1)
                        +D_{b_0}(i+1;6,s_0+2,f_0+2)\bigr).
\]
The \(a_0\) positions reach 7, the genuinely split \(b_0\) positions reach 8; the extra initial \(b_0\) term must be retained. All prefixes for each of the 30 pairs \(s_0=0,\ldots,4,\ f_0=0,\ldots,5\) have lower bound at least 697.

For late \(v\) at least one of the original \(W,s,f\) deadlines is zero: the first real exterior point misses \(v\); if it missed \(W,s,f\) too, it would also miss \(t\), which waits for \(W\). Its complete predecessors would lie in \(\{a,b,u,r\}\), of mask at most 39. It could be placed after the displayed \(f\) and would preempt the true 55 in full \(K_v\), even if its mask ties \(f\). Retain the real split: one of the initial \(W_0,S_0,F_0\) is then 1 and the late \(v\) does not add a slot before that true cutoff. Use \(W_0\le6,S_0\le6,F_0\le7\) and the same \(D_{b_0}\) with real \(t\)-prefix through at most 8. For \(W_0=1\) the local lower bound is 36; for \(F_0=1\) the safe bound is 17 by \(z\le2\). For \(S_0=1\) the seven cumulative minimum bounds by \(F_0=1,\ldots,7\) are \(92,107,122,137,152,109,80\). The two fixed-vector case checks and the initial prefix connect exactly as above: among the three vectors there are **209 + 335 + 120 = 664** distinct function evaluations, plus **30 + 7 = 37** actual cumulative inequalities. They are shared within this one structured finite argument, not paper and not repeated for r5/r6. The true 63 extension with tail \((47,559,1583,3695,7807,16127,32511)\) gives \(G=-66\) on its complete law, so the proof is not a 63 transfer.

### Source and separate grades

| Original alias | Original reference | Original colex | W4 proof |
|---|---|---|---|
| ord1191, cid318/r5 | 012354687 | \([[7,1],[16,1]]\) | Original \(Wr+ft\), paper |
| ord1192, cid318/r6 | 012354867 | \([[15,1]]\) | Original \(st\), paper |
| ord1190, cid318/r4 | 012354678 | \([[6,1],[7,4],[9,5],[13,4],[16,3]]\) | Fixed alternate \(2Wr+sW+fs\), structured finite |

These are three distinct exact W4 singleton aliases, not W5 receipts. The r5/r6 subset tags / raw grouped / colex-explicit SHA-256 is d792c30a9c1b51353d1a0493402609474027a588877eb66191e0c8d18fee6590 / f4ccfd2ee5318ed794392bc0503172002eb33d153bf2ef8cf4f183e11d5f6f4e / 1f39cf246f39eda7634784413ee9030f7c3b873582a93d3e91e38e6a97a7afa7. The distinct r4 singleton digests are e25053b4e2544acc17349a42304835383549c382ae96c74c9d2054df3f72e606 / 79a79465ce7ecbcffeaab19533ef38a3b9e75ef4ac40eec38c7269dece1957ea / ecd04e4f0a4c911d7e81c4b9ab63442540b92dc29042c8a83b8dd419a4c3146f. No active old finite dependency is retired for these formerly unclassified keys.

## Actual 119: one sharp fixed substitute and a whole-poset selector

Use the same physical names \((a,b,u,v,W,r,s,f,t)\), with complete head \((0,0,1,1,3,7,7,39,119)\), rather than carrying over the low-head bound \(g\le7\). For the original uniform extension law write \(Y=\delta(Wr)+\delta(sW)\), \(D=\delta(rv)\), with centered score \(\delta(ij)=3[i\prec j]-1\) per extension and the corresponding sum for a complete group. Both originals place \(r\prec_T W\prec_T s\) and \(v\prec_T r\), with each reversed pair genuinely incomparable. We prove for every fixed complete actual nine-head exterior word \(E\) that
\[
 82Y_E+D_E\ \ge15 .
\]
This is a common **fixed replacement**, not either original score. No strict \(ba\)-minority is used for the score proof.

**True gate and tape.** Every genuine exterior point waits for \(v\), or \(f\), or all of \(W,r,s\). Otherwise take a minimal actual violation: it cannot wait for \(t\), and any external predecessor would still violate this same condition. Its full support is a proper submask of \(119\); it lies in the real \(K_v\) and would be available after the true first eight, preempting the printed 119. This uses actual canonical selection but not exhaustion of \(K_v\). Fix first the actual placement of \(f\) in \(E\) to obtain \(E_0\), then restore \(t\) in its real initial gap interval \(0\le j\le g\). On \(E_0\) write \(w=h_W,\ \sigma=h_s,\ V=h_v,\ g=h_t\). D9 gives \(w\le5,\sigma\le6,V\le3,\max(w,\sigma)\le g\le8\). In the resulting tape set \(x=1+\min(w,j),y=1+\min(\sigma,j),\ell=V+[j\le V]\); all are true holes, including the split for \(v\). Both same-hole orders of genuine incomparable restorations are retained.

**Late \(r\) stays in its own hole.** If either \(W\) or \(s\) must be before \(r\), every word already has \(Y\ge1\), so the combined score is at least 81 per word. Otherwise \(v\) is before the first exterior point by the true gate. Use the preceding \(Z_n=(n+x)(n+y)+n+\min(x,y)\) and \(P_n\) restoration with \(n\) common holes after the last \(L\) of \(a,b,u\) and before \(r\) (here \(x,y\) count the holes *after* \(r\)). At actual late \(r\)-hole \(e\ge1\), the \(L\)-early donors are \(5P_{e+1}+3P_{e+2}\); with \(i\) genuine exterior labels already before \(L\) there are at most \(2i+5\) prefixes with \(P_{e-i+1}\). For \(x>y\), \(Y\) can be bounded by removing the always positive extra \(W\) placements. Completing the square in the same \(P_n\) as above gives \(P_2\ge9,\ P_1\ge-11,\ 5P_2+3P_3+7P_1\ge70\) (last integer minimum at \(y=6,x=4\)). Increasing \(e\) only improves the combined lower bound, since each increase of \(n\) gains \(5(n+1)+x+y\) at fixed \(x,y\), whereas two extra possible debtor prefixes cost at most 22. Only \(i=e\) can owe. For \(D\), apply the actual bounds \(x\le6-e,\ y\le7-e,\ n\le e+2\) to the **uncut** restoration: \(Z_n\le8\cdot9+8=80\). With \(e\le5\), the donor/debtor bundle thus remains positive by \(82\cdot70-(8+15)\cdot80>0\). Every other \(n\ge2\) contributes at least \(82\cdot9-80>0\); early \(W\) is positive word by word. No zero-hole reserve is used here.

**Zero \(r\) hole.** Use the preceding \(E(x,y),B(x,y)\) and
\[
 K_\ell(x,y)=B(x,y)+\sum_{h=1}^{\ell} E(x+[h<x],y+[h<y])
\]
for the true \(Y\) sum. For the identical words the \(D\) sum is
\[
 A(x,y)+\sum_{h=1}^{\ell}J(x+[h<x],y+[h<y]),\quad
 A=-2xy+x-2y+7-2\min(x,y),\quad J=6Z_1(x,y)+4(1+y).
\]
Indeed \(r\) precedes \(v\) in the zero-hole third \(v\)-branch and in every late \(v\)-hole, giving \(+2\) per word; before that its centered score is \(-1\). Thus \(D\) has the same actual multiplicities as \(Y\). The cap \(y_j=\min(7,j+1)\), \(x_j=\min(w+1,j+1)\) lowers the \(Y\) sum by the preceding discrete concavity (also after each actual split). The full nine-hole lower sum is
\[
 S_8(w,V)= A_*(w)+\min(V,w)T_*(w+1)+(V-w)_+T_*(w)
\]
where
\[
 A_*(w)=973-414w+214\tbinom w2-44\tbinom w3,\qquad
 T_*(z)=178-171z+69\tbinom z2-12\tbinom z3 .
\]
To obtain it, first sum \(B(x_j,y_j)\) and the single \(v\)-bonus of the \(j=0,V=0\) slot. Each subsequent \(V\) increase, including its replacement of the bonus at the old split, arranges the new \(v\) position with each of the nine \(t\) positions in the two genuine relative orders at equality, giving ten positions. If it lies inside the \(W\) cutoff they contribute \(\sum_{i=1}^{10}E(\min(w+2,i),\min(8,i))=T_*(w+1)\); otherwise they give \(T_*(w)\). These cubic sums arise from the quadratic \(B,E\) on the initial diagonal and the affine-in-\(y\) remainder; they do not scan cutoff cases.

The first four column sums are positive (\(\ge70\) in each), with \(j=0\) equal to \(146+22V\). Indeed \(B\ge81\) for integral \(x\le y\le4\), using \(B(x,4)=169-\tfrac{153}{2}x+\tfrac{33}{2}x^2>80\). Similarly the quadratic \(E(x,5)=42-\tfrac{57}{2}x+\tfrac92 x^2>-4\) gives the integral bound \(-3\) in shifted columns. At most three shifted terms can occur, and the possible fourth is unshifted and positive by \(E(x,4)>8\). From \(j=4\) on, \(\ell=V\) and the column values are nonincreasing by the same diagonal and fixed-\(x\) differences as before. Hence the cumulative minimum on the late segment is at an end. The cubics yield \(S_8\ge329,189,49\) for \(V=0,1,2\), respectively; for \(V=3\) the two possible nonpositive ends are \(w=2,3\), with totals \(-16,-91\). Their \(j=7\) cumulatives are still \(199,184\), and \(\sigma\le5\) returns at least \(100\) per final column \(j=6,7,8\) in these cases. Thus a possible nonpositive shape needs \(V=3,\sigma=6,g=8,w\in\{2,3\}\). The first retained name then misses \(v,s\); in the true gate an exterior with those omissions must await \(f\) and hence \(r\) (or must await \(r\) directly in the third gate). If the retained name is \(f\), it already awaits \(r\). Consequently \(r\) is genuinely forced into its zero hole. The exact \((Y,D)\) pairs in the two shapes are \((-16,6223),(-91,7477)\), yielding \(4911,15\). In every other shape the true \(Y\) zero-hole sum is at least 49, while \(A(x,y)\ge A(6,7)=-97\) and the \(J\) terms are nonnegative, so \(82Y+D\ge82\cdot49-9\cdot97=3145\). Combining the real positions of \(f\) proves the uniform bound.

The complete tail \((167,679,1727,3775,7871,16127,32511)\) on this head has true width four, degree nine, and \((Z,N(ba),N(Wr),N(sW),N(rv))=(8123,2642,2449,2936,5200)\). It exactly attains \(82(-91)+7477=15\) and gives \(83(-91)+7477=-76\). Thus 82 is the largest integer coefficient with \(D\) normalized to weight one. This is a true failure of the stronger fixed price, not a conjecture counterexample.

**Optional original-law selector.** One can instead read the whole actual exterior set \(O\) once. If every exterior waits for \(r\), fix one \(E\), restore \(f\) in its true initial interval, and use its first position to pay at most five later \(f\) positions (four head misses of \(f\)). The first \(f\) position has weakly greater \(x,y,g\) and \(V\ge1\), so its extra \(J\) restores pay other positions bounded below by the decreasing \(A\). At \(j=0,1\) the resulting lower benefits are \(90,178\). At \(j\ge2\) the same-hole \(v\) term yields \(D_1+5A=-6xy+18x+4y+86-6\min(x,y)\) at \(2\le x\le\min(6,j+1),2\le y\le\min(7,j+1)\); its corner bounds are \(80,54,16,-34,-66,-66,-66\). Every true initial prefix is positive, with the complete conservative sum 186. The zero-hole calculation thus yields \(D(P)>0\).

If \(O\not\subseteq U(r)\), fix one real exterior-minimal \(X\) not awaiting \(r\) for all words. It awaits \(v\) and is incomparable to \(r,f,t\). With the full \(X\)-deleted exterior word fixed, there are at most seven true insertions. In a negative shape \(V=3\) forces \(X\) at least third, and \(f\) must be first on \(E_0\): an earlier actual exterior misses \(v,s\) and so would have to wait for \(f\). Thus only one bad \(f\) recovery per \(E\), at worst \(-91\). The first \(X\) insertion is legal and gives \(h_v=0,\ h_r,h_f\ge1\); \(f\) can be on either side of \(X\). If \(h_t=0\) their two contributions are at least \(168+183\) and \(146\); if \(h_t\ge1\) they give at least \(189+329\). All remaining \(f\) restorations have \(V=0\) and are nonnegative. Hence the same physical \(X\)-deleted group is paid by \(497-5\cdot91>0\). This proves the alternative \(Y(P)>0\). The selector never chooses a price separately by a conditional word, and is not needed for the two-source acceptance below.

**Exact W4 source.** Phase 0/mode 0, single alias each: ord1207/cid322/r3, reference \(012354678\), original colex \([[6,1],[7,2],[9,2]]\), old \(D+2Y\); ord1208/cid322/r4, reference \(012354687\), original colex \([[7,3],[15,1]]\), old \(3\delta(Wr)+\delta(ft)\). Their normalized tails on \((0,0,1,1,7,3,7)\) are \((23,119)\) and \((119,23)\). The frozen native 085 packet is SHA-256 `31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1`. Exact numeric tag / grouped raw U / original colex-explicit SHA-256: `0a34c86b798cf2914128ac33430c601db8c6744fe16f98e5e2a1b721345d8de9` / `79cfe92168a8b04acf0a694b8bcc6f2678cdbb0d4e41412c549ceaa8dc54d253` / `56632c2f2b7c51785e89dbe4ea5f53e21f7cbe2d25edaaa7fe4fe3dd96f0e72e`. Only these two W4 obligations use the new paper price; neither former literal score is claimed positive. The old low-head 24 substitutions and historical V311/V312 are not proof inputs here, so there is no live finite obligation to retire for these unclassified sources.

## Actual 55 ord1190: the same legal alternate price is now paper

Fix only W4 phase-0/mode-0 cid318/r4, ord1190, physical head \((0,0,1,1,3,7,7,39,55)\) on \((a,b,u,v,W,r,s,f,t)\), literal `012354678`. Use the **same** legal alternate \(G=2\delta(Wr)+\delta(sW)+\delta(fs)\) as in the previous exact W4 receipt, not the original five-term colex price. The original complete ideal, true first-exterior restriction, and real bounds from the previous 55 proof remain. The following strictly positive score on every complete genuine exterior word replaces the previous 209+335+120 local evaluations and 30+7 cumulative signs. It uses no \(b\)-minority assumption in its sign argument.

### Normalize the three late insertions, preserving the true shared cutoff

Write \(T(j)=j(j+1)/2,\ H(x,y)=\sum_{i=1}^y\min(x,i)\), and \(l=\min(x,y)\). For legal late \(W,s,f\) lengths \(x,y,z>0\) after \(r\), with the \(W\) window truly cut by \(t\), let \(V_e(x,y,z)=e\cdot\Phi(x,y,z)\) from the previous proof. Equivalently its first term for \(e=(n,p,q,d)\) is \(n(-N-3M_{Ws}+3M_{fs})\), since \(M_{Ws}+M_{sW}=N\), and the last three are \(p(2(yz+\min(y,z))+3H(z,y))-q(xz+\min(x,z))+dz\). All include the real tied orders. The same physical-prefix vectors are
\[
  a_0=(8,18,11,116),\quad b_0=(3,5,3,25),\quad c_0=(5,14,5,53).
\]
For these let \(Z_e=7,8,6\) respectively, and \(D_e(x,y)=V_e(x,y,Z_e)/Z_e\). On \(x\le Z_e-2,\ y\le Z_e-1,\ z\le Z_e\), all positive integers, the claimed reduction is \(V_e(x,y,z)\ge zD_e(x,y)\), with \(D_e\) decreasing in \(x\).

Indeed with the fixed actual \(f\)-gap \(j\), let \(X=x+[j\le x],Y=y+[j\le y]\). Its true increment is
\[
 \Delta_j=-n(XY+\min(X,Y))-3nH(X,Y)
 +3n\{X(Y-j)_++(\min(X,Y)-j)_+\}
 +p(2Y+3(Y-j)_+)-qX+d .
\]
In each of the three blocks cut at \(\min(x,y),\max(x,y)\) it is nonincreasing. For \(z\ge M=\max(x,y)\) the sum is \(Az+C\), where
\[
\begin{aligned}
 A&=-n(xy+l+3H(x,y))+2py-qx+d,\\
 C&=n[-2(xy+l)-6H(x,y)+3xT(y)+3l(y+1)]+p(2y+3T(y))-qx .
\end{aligned}
\]
Here \(C>0\): if \(x\ge y\) the first bracket is \(x(3T(y)-2y)-2y\); if \(x\le y\) it contributes \(nx(3T(y)-5y+3x-2)\). In the first case \(y\ge2\) makes the coefficient of \(x\), after the \(-qx\), positive; at \(y=1\) the only negative slope is \(-3x\) for \(a_0\), and \(x\le5\) gives \(C\ge59\). In the second case the bracket is nonnegative except at \(x=y=1\), where \(5p-n-q>0\). Thus the tail norm \(V_e/z=A+C/z\) decreases. If \(x\ge y\), each middle increment is \(A-ny-q<A\), so its left endpoint normalized value is no smaller than the one at \(M\). If \(x<y\), the middle block's mean extra over \(A\) is \(K=-4nx+2p+\tfrac32(nx+p)(y-x+1)\); the normalized endpoint inequality follows from
\[
 C-yK=nx(-y+3x-2+\tfrac32xy)+\tfrac32pxy-qx>0.
\]
The first block starts at zero; concavity within each block and the two endpoint inequalities give the normalized lower bound on every real \(z\). Finally the \(x\)-difference at \(Z_e\), for \(x\ge y\), is \(ny(\tfrac32y-\tfrac12-Z_e)-q(Z_e+1)\); for \(x<y\) add \(n[-Z_e(1+3(y-x))-3y+1+6x]\). The first expression is negative on the applicable \(x\ge y\) range. In the other range the added factor is at most \(-4Z_e+3y-5\), which also absorbs the possible positive upper value 15 of the first expression at \(b_0,y=7\). Hence the relaxed common \(W\) cutoff is monotone in the required direction.

### Separate true branches

**Late \(r\).** If \(W\) is forced early the score is positive wordwise; if \(s\) alone is forced early, the same actual \(W\)-deleted word has at least two early slots, one giving the \(sW\) inverse, paying at most six losses (early contributions at least 2 and 5). Otherwise the real first exterior waits for \(v\) by the four-antichain \(\{v,W,s,f\}\); it cannot wait for late \(r\) or its true successor \(f\). Use the preceding \(b\)-deleted early mean \(A\ge14/5\) and the nonnegative excess over the first early \(s\)-position. The fivefold lower vector is \(c_0\). By the normalized and \(x\)-monotonic bounds, its positivity reduces to \(V_{c_0}(4,y,6)=186+20(y-1)+12\binom{y-1}{2}\) on \(1\le y\le4\), and 408 at \(y=5\).

**Early \(r\), truly late \(v\).** With the actual \(v\) position fixed, one of the initial remaining lengths \(W_0,S_0,F_0\) is 1, from the real first-exterior four-antichain, and late \(v\) does not insert a split before that genuine cutoff. The true \(t\)-window can reach eight after the \(v\) split. If \(W_0=1\), use \(V_{b_0}(1,y,8)=155+27(y-1)+24\binom{y-1}{2}>0\). If \(F_0=1\), \(z\le2\); for \(x\ge2,z\le y\le x\) the two lower polynomials at \(z=1,2\) are \(36+(6x+10)(y-1)-9\binom{y-1}{2}\) and \(59+3x+(12x+2)(y-2)-18\binom{y-2}{2}\). Their concavity reduces to \(y=z,x\); both endpoints are positive, and beyond \(y=x\) the slope is \(z(22-3x)>0\). The remaining \(y=1,z=2\) has lower bound \(53-6x\ge17\). If \(S_0=1\), the first actual \(t\)-position has \(y=2\), later ones \(y=1\). The rescaled normalized lower sequence is \(182\) followed by \(203-48\min(i,6)\) for \(2\le i\le8\). Every nonempty initial sum is positive: it switches sign once and the full eighth sum is 67. The actual \(f\)-length multipliers \(F_0+[i\le F_0]\) are positive and nonincreasing, so Abel summation preserves strict positivity for each genuine initial segment.

**Early \(r,v\).** Let \(s=h_s+1\le5,\ f=h_f+1\le6,\ n=h_t+1\le7\). Use \(x_i=\min(i,5),y_i=s+[i\le s]\) simultaneously across both physical restoration types, preserving the common \(W\)-cutoff. Set
\[
 A_i=8V_{a_0}(x_i,y_i,7),\quad B_i=7V_{b_0}(x_i+1,y_i+1,8),\quad
 C_i=A_i+B_i,\quad B_*=7V_{b_0}(1,s+2,8).
\]
The same actual position \(i\) has genuine \(i+1\) after \(v\) in the second restore, up to eight without an eighth unsplit outer position. One extra first position \(t\prec v\) gives \(B_*\). Thus the rescaled complete signed sum has lower bound
\[
 (f+2)B_*+fS_n+J_n+S_{\min(f,n)},\qquad S_n=\sum_{i\le n}C_i,\ J_n=\sum_{i\le n}B_i .
\]
Inside the two blocks \(i\le s\), \(i>s\), the columns \(C_i,C_i+B_i,3C_i+B_i\) are decreasing by \(x\)-monotonicity. Across the switch they can pass positive to negative only: at \(s=1,2\) their last pre-switch values are positive (\(A_s>0,\ A_s+2B_s\ge2020\)); at \(s=3,4,5\), both \(C_{s+1}\) and \(B_{s+1}\) are negative, namely \((-1817,-2905),(-5401,-4249),(-7279,-5215)\). Thus the initial sums are bounded by their two edges, zero and the full seven positions.

For explicit coefficient verification, sum (not interpolate) the piecewise affine/quadratic gap expressions using \(\sum_{i\le s}i=T(s)\), \(\sum_{i\le s}i^2=s(s+1)(2s+1)/6\), and \(\sum_{i>s}x_i=25-T(s)\). This gives \(\sum_{i\le7}A_i=27872-1800s-936s^2+288s^3\), \(J_7=-805-5229s-441s^2+105s^3\), \(C_1=6427+\tfrac{1563}{2}s+\tfrac{855}{2}s^2\), \(B_*=1274+273s+84s^2\). With \(d=s-1\) the three bearing endpoints are
\[
\begin{aligned}
 S_7 &=19054-8409d+1962\binom d2+2358\binom d3,\\
 3B_*+C_1+S_7+J_7 &=25213-10587d+3699\binom d2+2988\binom d3,\\
 5B_*+3S_7+J_7 &=58947-28419d+7104\binom d2+7704\binom d3 .
\end{aligned}
\]
Each has increasing first integer differences on \(0\le d\le4\) and its minimum at \(d=3\), respectively \(2071,7537,2706>0\). Each nonempty \(S_n\) is positive since its first term and its full endpoint are. At \(n=0\) the offsets of the last two expressions give positive values, so the corresponding cumulative inequalities hold for every real \(n\). When \(f=1,2\), \(S_{\min(f,n)}\ge C_1\) because \(n\ge1\) and \(C_2>0\) (\(4919\) at \(s=1\) and \(4706-1662s+555s^2>0\) at \(s\ge2\)), and the proof uses the second endpoint. When \(f\ge3\) drop that positive last sum and use the third. This completes the actual early carrier, not an extrapolation beyond it.

Thus \(G_E>0\) on the entire true 55 source domain: no prior 664 local-value or 37 cumulative check is load-bearing. For a boundary only, a **different** 119 head with complete exterior masks \((47,559,1583,3631,7743,16127)\) gives true width four, incomparability degrees \((1,3,3,7,9,3,9,9,8,4,4,4,4,3,1)\), \(Z=26514,\ N(ba)=7999,\ (Y,G)=(3720,-1620)\), where \(Y=\delta(Wr)+\delta(sW)\). Hence \(4G+Y=-2760\) on that whole law; this does not enter the 55 proof or approve an alternative cross-head finite price.

**Exact W4 receipt.** The single source and its prior **F** are unchanged from the [formal original 55 intake](https://github.com/YinzhuCheng/one-third-two-thirds/blob/1932deb6a20a8f303a4286ea24bfbd304a1dd832/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L1405-L1414) and the old proof above: original colex `[[6,1],[7,4],[9,5],[13,4],[16,3]]`, tagged/raw/colex digests `e25053b4e2544acc17349a42304835383549c382ae96c74c9d2054df3f72e606` / `79a79465ce7ecbcffeaab19533ef38a3b9e75ef4ac40eec38c7269dece1957ea` / `ecd04e4f0a4c911d7e81c4b9ab63442540b92dc29042c8a83b8dd419a4c3146f`. One F→P on a fixed legal alternate, with no change to either neighboring 55 alias, another head's proof, W5, or the original five-term price status.

## A sharp common price on four heads, and a separate ten-point selector

This is a **structured finite mathematical extension**, not a new native intake and not the paper proof of the single 55 alias above. Write \(a,b,u,v,W,r,s,f,t\) for the physical labels, and take a true nine-point ideal with complete masks \((0,0,1,1,3,7,7,39,m)\), \(m=55,63,119,127\). The width is at most four and each label has at most nine incomparable points (D9). The true antichain \(\{v,W,s,f\}\) forces every exterior point to wait for at least one of these four. No stronger list of supports, strict minority or canonical exhaustion is needed. Use the fixed comparisons \(Wr,sW,fs\), reverse to the displayed reference \(\mathtt{012354678}\); \(\delta(xy)=3N(x\prec y)-Z\) on the specified set of actual extensions. Write \(Y=\delta(Wr)+\delta(sW)\), \(G=2\delta(Wr)+\delta(sW)+\delta(fs)\). For every fixed complete true exterior word,
\[
  G+\lambda Y\ge0
  \quad\text{for }\frac{2357}{2876}\le\lambda\le\frac{1759}{1009},
\]
and it is strictly positive at every interior price. Both ends are sharp already for the full original law.

### One explicit restoration function for the two endpoints

In a complete exterior word hold actual \(r,v,t\) and the order of the other retained marks, then restore \(W,s,f\). With both \(W,s\) allowed after \(r\), their available lengths before \(r\) are \(A\ge B\ge1\), and the three after-\(r\) windows start at a common point and have lengths \(x,y,z\). Put \(T(k)=k(k+1)/2\), \(L(l,m)=T(m)-T((m-l)_+)\). If \(l\le m'\le n'\) is the sorted triple \(x,y,z\), put \(N=l(m'+1)(n'+2)\). In the all-late piece the counts of \(fs,sW\) are
\[
\begin{aligned}
 M_f&=xL(z,y)+L(z,\min(x,y))+L(\min(x,z),y),\\
 M_s&=zL(y,x)+L(y,\min(x,z))+L(\min(y,z),x).
\end{aligned}
\]
For instance, planting \(f,s\) in their actual ordered holes adds a potential \(W\) slot at each splitter; two coincident cuts may add two separate labelled positions. For each pooled early-prefix class put
\[
 (k,p,q,d,d_Y)=\sum_{\rm prefixes}
 (1,A,B,\ 2(AB+B)+3T(B),\ AB+B+3T(B)).
\]
The exact \(G,Y\) contributions \((g,\ell)\) in four mutually exclusive early/late patterns of \(W,s\) are
\[
\begin{aligned}
g={}&k(3M_f+3M_s-4N)+p\{2(yz+\min(y,z))+3L(z,y)\}
       -q(xz+\min(x,z))+dz,\\
\ell={}&k(3M_s-2N)+p(yz+\min(y,z))+q(xz+\min(x,z))+d_Yz .
\end{aligned}
\]
The two-early contribution uses \(AB+B\) actual orders, of which \(T(B)\) put \(s\) before \(W\). Denote the endpoint function by \(V_\alpha(x,y,z;D,J)=Dg+J\ell\) for a specified moment vector \(\alpha\). Use \(E_-=(2876,2357)\), \(E_+=(1009,1759)\), and
\[
 a_0=(8,18,11,116,79),\quad b_0=(3,5,3,25,17),\quad
 c_0=(5,14,5,53,34),\quad
 p_0(x,y,z;E)=V_{a_0}(x,y,z;E)+V_{b_0}(x+1,y+1,z+1;E).
\]
The first two moments come from the eight and three initial label orders with \(v\prec r\) and \(r\prec v\), respectively. In \(p_0\), put \(v\) just after \(r\), before the other retained early marks; this order genuinely splits one more slot in all three windows.

The other true groups are handled separately. If \(W\) is forced early its word scores are positive. If just \(s\) is forced early, its first successor before \(r\) must be exterior: its only possible head successor \(t\) waits for \(r\). Thus \(r\) has crossed an exterior mark. There are at most \((h_W+1-1)+[v\text{ late}]+[f\text{ splits}]\le6\) late \(W\) positions, where \(h_W\) is the true number of exterior points before its first exterior successor. The genuine early slots before and after \(s\) give \(G\ge2,5\) and \(Y\ge1,4\), against at worst \((-1,1)\) per late slot. If \(r\) is late and both \(W,s\) can still be late, the first exterior point must wait for \(v\). On the **same deleted-\(b\) backbone**, the legal \(b\) restores form an initial segment. When the backbone has \(n\ge4\) points before \(r\), the averaged \(A\) is at least \((n+T(n))/(n+1)\ge14/5\) (the expression uses the entire initial range for the lower bound). Decreasing \(B\) to 1 decreases the bound: its \(G\) increment at \(B\mapsto B+1\) is at least \((2(A+1)+3(B+1))z-xz-\min(x,z)>0\) since \(x\le4\); its \(Y\) increment is positive. The five-times normalized late-\(r\) lower moment is \(c_0\), **not** a bound on each \(b\) placement. With \(r\) early and \(v\) late use \(b_0\); if legal, the distinct early order \(r\prec t\prec v\) is an additional \(b_0\) group with \(x=1\), not a forbidden placement.

For fixed \(x,y\), it is enough to substitute \(z\) in the distinct set \(\{1,\min(x,Z_*),\min(y,Z_*),Z_*\}\). On the intervals separated by \(x,y\), \(N\) is affine and \(M_f\) is concave. In \(M_s\), it is the **combined** \(L(y,\min(x,z))+L(\min(y,z),x)\) that has the needed curvature: up to \(\min(x,y)\) it is \(z(x+1)\), in the middle its slope is \(y\) if \(y\le x\) and \(0\) otherwise, and later constant. The remaining terms are affine on these intervals or add a positive multiple of the concave \(L(z,y)\). Thus the two scaled prices are bounded below by their endpoint substitutions:

| Labelled function | Ranges (\(x,y\ge1\)) | Inputs | \(E_-\) minimum | \(E_+\) minimum |
|---|---|---:|---:|---:|
| \(V_{c_0}\) | \(x\le4,y\le6,Z_*=6\) | 79 | 453585 | 212262 |
| \(V_{b_0}\) | \(x\le6,y\le7\); \(Z_*=8\) if \(x=1\) or \(y\le2\), else 1 | 79 | 160104 | 31452 |
| \(p_0\) | \(x\le5,y\le6\); \(Z_*=4\) if \(x\ge3,y\ge5\), else 7 | 96 | 254151 | 284076 |

The antichain gives the second line's cap: a first exterior point waiting for \(W,s,f\) forces \(x=1,y\le2,z=1\), respectively (in the extra \(r<t<v\) group use \(x=1\)). For the third line the remaining dangerous region is \(x\ge3,y\ge5,z\ge5\).

### A single genuine \(W\) cutoff across the two critical slots

For the common \(r,v\)-early group use one-based lengths \(w,s_0,f_0,n_t\) read from the actual exterior word, and \(d=[s<_P t]\), \(e_0=[v<_P t]\). D9 gives \(w\le5,s_0\le5+d,f_0\le6,n_t\le7+d+e_0\). For the \(i\)-th actual \(t\)-position the arguments of \(p_0\) are
\[
 x_i=\min(i,w),\qquad
 y_i=\begin{cases}\min(i,s_0)&d=1,\\s_0+[i\le s_0]&d=0,\end{cases}
 \qquad z_i=f_0+[i\le f_0].
\]
Only \(w=3,4,5\), \(s_0=4+d,5+d\), \(f_0=4,5,6\) can enter the dangerous region. Substituting these and \(1\le i\le8+d\) adds just 33 distinct \(p_0\) inputs to the 254 above: **287 distinct function-tagged triples**, tested at both prices. For \(f_0=4\) the lower endpoint is positive, and at the upper endpoint the first term \(\ge1774698\) covers up to three other losses of \(225393\). For \(f_0=5\), the lower endpoint's first two terms total \(\ge6939228\) against at most three losses of \(1621797\); the upper endpoint's first two terms total \(\ge3993813\) against \(3(946752)+4(225393)\). If the real prefix has one or two terms, its terms already have positive sums.

For \(f_0=6\) take the lower envelope over the three \(w\)'s, but **jointly** for slots 5 and 6 whenever both are present. If the prefix stops exactly at 5, take the one-slot minimum at 5. Compute all shorter prefixes and the longest allowed \(8+d\) from the same four \((d,s_0)\) cumulative shapes:

| \((d,s_0)\) | \(E_-\) shorter minimum | \(E_-\) longest | \(E_+\) shorter minimum | \(E_+\) longest |
|---|---:|---:|---:|---:|
| \((0,4)\) | 7348707 | 10482480 | 3140226 | 6359568 |
| \((0,5)\) | 2515557 | 2076825 | 94269 | 0 |
| \((1,5)\) | 4449303 | 5522088 | 2402640 | 5519685 |
| \((1,6)\) | 1621797 | 0 | 2402640 | 1841586 |

Using two unrelated \(w\)'s in the joint cells would overstate the lower- and upper-endpoint debts by 180075 and 44802. The equality possibilities of the two endpoints are disjoint, so linear interpolation is strictly positive in the interior. For sharpness use the following two true exterior chains with absolute predecessor masks; both heads have true width four and D9, and obey strict \(b\)-minority, which the proof does not use.

| \(m\) | Absolute exterior masks | \(Z,N(ba)\) | \((G,Y)\) | Actual \((h_W,h_s,h_f,h_t)\) |
|---:|---|---|---|---|
| 127 | \(47,559,1583,3631,7743,16127,32511,65279\) | \(37076,11132\) | \((-2357,2876)\) | \((4,5,5,8)\) |
| 63 | \(47,559,1583,3647,7807,16127,32511\) | \(33563,10224\) | \((1759,-1009)\) | \((3,4,5,7)\) |

Here \(h_j\) counts the actual exterior points preceding the first true \(j\)-successor (the full length if absent). At 127 all four exterior capacities are used; at 63 only \(W\) has one spare. In the first chain \(t\) delays both \(W,s\), so the positive \(fs\) term cannot pay \(G\)'s \(Wr\) debt; in the second \(t\) leaves \(s\) independently movable and both \(Wr,sW\) are negative. Each final ratio is attained only after summing the real \(t\)-slots in that complete exterior word, with their true counts.

### Ten-point head: a fixed comparison or a same-poset repayment

Use physical \(a,b,u,v,W,r,s,f,e,t\), masks \((0,0,1,1,3,7,7,39,47,319)\), and the same D9/width bounds. Here \(e<_P t\), and \(e\) differs from \(f\) by waiting for \(v\). The fixed reference is \(\mathtt{0123546789}\), so \(ef\) is also a legal inverse. Write \(H=G+Y\).

* If \(U(f)\subseteq U(e)\), compare actual extensions with \(f\prec e\) to those with \(e\prec f\). If \(v\prec f\prec e\), swap \(f,e\). If \(f\prec v\prec e\), rotate the three actual positions to \(v,e,f\). The complete predecessor sets make the early moves legal; the full successor containment permits delaying \(f\). Each map separately has unique inverse. The real extension starting \(a,b,u,v,W,r,s,e,t,f\) cannot be hit by the swap (it would violate \(e<_P t\)), so \(N(fe)<2N(ef)\) and \(\delta(ef)>0\), by paper alone.
* More generally for the other branch, **any** exterior point not waiting for \(e\) suffices to give \(H>0\), in the full original law. Choose a single such **actual exterior-minimal** \(X\) once for the whole poset; the set not waiting for \(e\) is an exterior downset. It is not required to be a particular \(f\)-successor. The antichain \(\{W,s,f,e\}\) ensures \(X\) waits for at least one of \(W,s,f\).

For the second branch the late-\(r\) and late-\(v\) groups reuse the positive functions above. In the common-early group take zero-based \(w,s_0,f_0,e_1,t_1=h_W,h_s,h_f,h_e,h_t\) with caps \(3,3,4,6,7\), \(\max(w,e_1)\le t_1\), \(\min(w,s_0,f_0,e_1)=0\). Restore the actual \(e,t\) slots \(0\le i\le e_1,\ i\le j\le t_1\); at a common slot only \(e\prec t\) is legal, but they induce two different marks. Put \(L_i^j(d)=1+d+[i\le d]+[j\le d]\). The common-early contribution is
\[
 K(w,s_0,f_0,e_1,t_1)=
 \sum_{i=0}^{e_1}\sum_{j=i}^{t_1}
 p_0(\min(j+2,L_i^j(w)),L_i^j(s_0),L_i^j(f_0);(1,1)).
\]
The term \(\min(j+2,L_i^j(w))\) is the real \(W<_P t\) cap. A local value is \(\ge396\) if \(x\le2\), \(y\le3\), or \(z\le4\). When \(e_1\ge1\) this holds throughout by the last zero-cutoff condition. For \(e_1=0\) the only twelve short prefixes to test have \(w=1,2,3,\ (s_0,f_0)=(2,3),(2,4),(3,3),(3,4)\): their minima over \(w\le t_1\le7\) are respectively \((1272,1131,1962),(756,288,897),(1416,360,264),(0,-2571,-2232)\). Thus any nonpositive group has \((e_1,s_0,f_0)=(0,3,4)\), \(t_1\ge2\), and the debt is at most 2571.

Fix the exterior word with the selected \(X\) removed. Its legal insertion positions form an actual initial interval. If \(X\) does not wait for both \(s,f\), at most one strictly negative insertion is possible: not waiting \(s\) forces \(j_X\le2\) by its exhausted budget at \(h_s=3\); waiting \(s\) but not \(f\) fixes \(j_X=3\); waiting \(f\) but not \(s\) is impossible for a debt; waiting neither forces waiting \(W\), hence \(j_X\ge2\) at any strict debt. Then the true slot \(j_X=0\) has \(h_e=1,h_t\ge3\), and pays at least \(7(396)-2571=201\) net. If \(X\) waits for both \(s,f\), negative positions start at 4; \(X\parallel e,t\) gives \(j_X\le7\). Restore it at the genuine positions \(0,1,2\) for the three lower bounds \(4218,3639,2874\), using \(\min_{0\le w\le3}K(w,0,0,1,3),\min_{0\le w\le3}K(w,1,1,0,3),\min_{0\le w\le3}K(w,2,2,0,3)\). They pay the at most four debts with remainder **447**. A deleted word with no strict debt has a positive first insertion (it has \(h_e\ge1\)); all groups retain their actual counts. The twelve short and three first-position checks use only the same 129 \(p_0\) inputs; no second local kernel or donor reuse. The whole-poset test \(U(f)\subseteq U(e)\) selects the first comparison once; its failure implies the hypothesis of the second route.

As boundary controls, on this complete ten-head, append \((303,1327,3391,7551,15871,32255)\): the true full scores \((Z,N(ba),G,Y,H,\delta(ef))=(30935,9374,-893,-1537,-2430,43147)\) disallow every fixed \(\lambda\ge0\). The exterior \((167,1191)\) gives \((7825,2445,5684,-311,5373,-1297)\), so an unconditional switch to \(ef\) would fail. Append one more mask \(255\) to the first control and obtain \((178246,54129,14210,2044,16254,221687)\), with three negative exterior orders paid within their real deleted-word groups. These controls have true width four, D9 and strict \(b\)-minority. The two branches and the four-head interval remain **zero catalogue/grade changes**; no intermediate \(\lambda=1\) checker is adopted here, and the separate original 55 paper obligation above is unchanged.

## W4 cid126/r3: a paper alternate on the true eight-point head

Take the real ideal \((a,b,u,v,W,r,s,f)\) with strict predecessor masks \((0,0,1,1,3,7,7,39)\). For the literal \(\mathtt{01235476}\), the complete true inverse directions \(Wr,fW,sf\) give the fixed price
\[
 J=\delta(Wr)+\delta(fW)+\delta(sf),\qquad\delta(xy)=3N(x\prec y)-Z.
\]
We prove \(J_{\mathcal E}>0\) for **every complete true exterior order** in D9, without a width, strict minority, or canonical exhaustion assumption in the sign proof. Thus the valid original strict-majority reference is excluded using the same three comparisons in every case. The original 085 bank is \(\delta(rv)+\delta(fW)+4\delta(sf)\), not this alternative.

### Three insertions, and averaging counts at the right level

Fix the actual word after deleting \(W,s,f\), keeping \(r\) and the whole ordinary exterior order. If either \(W\) or \(s\) is forced before \(r\), one of \(Wr,sf\) hits on every restoration, so there is no debt. Otherwise the true \(r\)-early hole counts of \(W,s\) are \(A\ge n\ge1\); their and \(f\)'s late windows share a starting position, with lengths \(x,y,z\). Fix \(f\) at its actual \(k\)-th late hole and write \(X_k=\min(x,k),Y_k=\min(y,k),p_k=(x-k+1)_+,q_k=(y-k+1)_+\). The signed total is exactly
\[
 \frac{J_k}{3}=n(A+1)+AY_k+(n+Y_k)p_k-X_kq_k.
\]
Both early give \(n(A+1)\), with an extra true order in each coincident hole. Only \(W\) early contributes \(AY_k\), only \(s\) early contributes \(np_k\), and both late give the difference between actual \(s<f<W\) and \(W<f<s\), including the splits at \(f\). Lower **each raw prefix's sum** by setting \(n=1\) before taking any average; the remaining expression is affine increasing in \(A\).

To bound this average take a real lower ideal \(I\) containing \(D(W)=J_0\subsetneq I\), and let \(I'\) be \(I\) plus the true retained points before \(r\), with their exterior relative order held. Set \(\rho=e(I\cup\{W\})/e(I)-1\). On the order polytope of \(I\), the volume \(w(t)\) of the allowable extra times in \(I'\) is coordinatewise decreasing because \(I\) is an ideal. The function \(g(t)=1-\max_{j\in J_0}t_j\) (1 if \(J_0\) is empty) is also decreasing. The order polytope is closed under coordinatewise max/min, so FKG for the uniform ordered grid, then its continuous limit, gives \(\mathbb E(gw)/\mathbb E w\ge\mathbb E g\). In the true uniform prefix orders, \(\mathbb E_I g=(1+\rho)/(|I|+1)\) and \(\mathbb E_{I'}g=\mathbb E A/(|I'|+1)\), by the genuine hole count after the last predecessor of \(W\). Thus \(\mathbb E A\ge1+\rho\). After fixing the exterior set/order before \(r\) and the actual suffix, \(x,y,z\) are common to those true bare prefixes: allowable lateness rules out a late mark's successor in that prefix. Sum their already lowered affine totals by **equal bare-prefix weights**, not by equal weights on different completed fibres.

For \(k>y\) the \(q_k\) term is zero and the score is positive. For \(k\le y\), set \(A=\alpha,n=1\) and bound \(y\le h\). The two pieces of the lower score \(J_k/3\) are
\[
 \alpha+2+x+(\alpha+x-h-1)k\quad(k\le x),\qquad
 \alpha+1-(h+1)x+(\alpha+x)k\quad(k>x).
\]
The second increases and starts \(\alpha-1\) above the first segment's last value. For \((h,\alpha)=(6,5/3),(7,5/3),(7,19/9)\), the first segment's last values, multiplied respectively by \(3,3,9\), are \(3x^2-13x+11,\ 3x^2-16x+11,\ 9x^2-44x+37\). Only the integer negative intervals require short cumulative sums: in the first case \(x=2,3\) give \((7,-3,-1),(13,6,-1,1)\); in the second \(x=1,2,3,4\) give \((-2,0),(4,-9,-7),(10,0,-10,-8),(16,9,2,-5,-3)\); in the third \(x=2,3\) give \((20,-15,-5),(38,12,-14,-4)\). These give, respectively, strict positivity, a lower bound \(-4\) (or \(-5/3\) for \(z\le2\)), and nonnegativity for every nonempty actual initial segment. No cutoff table is required.

### The unique early-\(v\) reserve for the seven-hole exception

For the eight-head proof \(I=\{a,b,u\}\), \(J_0=\{a,b\}\); the three bare prefixes have \(A=2,1,2\), hence \(\rho=2/3\). This proves strict positivity when \(y\le6\). A true seven-hole \(s\) late window uses all nine misses: \(W,r,f\) are its internal incomparable marks, and all six further incomparable names after \(r\) must be \(v\) and five first ordinary exterior points. In particular \(r\) is before \(v\) and before any ordinary exterior label. In this same complete \(\mathcal E\), \(v\) already has six internal misses \(b,u,W,r,s,f\); after \(r\) it has at most four actual positions in the ordinary exterior word. Each seven-hole group has three true bare prefixes \(a,b,u\) and at worst \(-12\) in \(J/3\).

With the same exterior word restore \(v\) before \(r\) with no ordinary exterior labels before \(r\). The eight true \(a,b,u,v\) prefix orders have moments \((\sum1,\sum A,\sum n,\sum n(A+1))=(8,18,11,37)\). Write the resulting true late lengths as \(x_0,6,z_0\). For \(k\le6\), their summed signed expression in \(J/3\) is \(48+11x_0+(8x_0-41)k\) for \(k\le x_0\), or \(37+18k-8x_0(7-k)\) for \(k>x_0\); beyond 6 all terms are positive. The first segment ends at \(8x_0^2-30x_0+48\ge20\), the second begins seven later and increases. If \(z_0\ge2\), its first two terms give at least 59, paying at most \(4\cdot12=48\). If \(z_0=1\), a late \(v\) can split at most one \(f\) slot, so the \(z\le2\) residual applies; the first donor term is at least 26 against at most \(4\cdot5=20\). This is **one** true eight-prefix donor, never paid twice, with positive residual. If there is no seven-hole exception it is itself a strictly positive group, with all other unpaid groups nonnegative. On the real exterior chain \((63,447,959,1983,4031)\), the actual three groups \(v<L,\ L<v<r,\ r<v\), with \(L\) the last of \(a,b,u\), give \(45,132,-36\) (full \(Z=935\)); the signed total \(141\) need not be pointwise positive on each of the three subgroups.

### Separate sharp early-release mechanism

For an arbitrary real ideal \(I\) and true ideal \(J_0\subsetneq I\), retain \(1\le |I\setminus J_0|\le5\) and \(D(W)=J_0,\ D(r)=D(s)=I,\ D(f)=I\cup\{r\}\), with no specified \(v\). The same FKG bound and the \((7,19/9)\) calculation show strict \(J\) for **every** compatible D9 continuation if \(\rho>10/9\), and weak nonnegativity at equality. For necessity append six chained exterior points genuinely waiting for \(I\) with real cutoffs \((h_W,h_r,h_s,h_f)=(1,0,6,2)\). All preceding \(I\)-orders stay in the real sum; then \(n=1,(x,y,z)=(2,7,3)\), giving exactly \(J=3e(I)(-10+9\rho)\). This extension is genuinely D9: the degrees of \(W,s,r,f\) are \(|I\setminus J_0|+4,9,2,4\); exterior points miss at most four head marks and none are missed by \(I\). Thus \(\rho>10/9\) is also necessary for strict positivity for all such continuations.

For the five-name \(I\) with masks \((0,0,0,1,7)\), \(J_0=\{0,3\}\) in zero-based physical order, \(e(I)=18,e(I\cup\{W\})=38\). The complete masks \((0,0,0,1,7,9,31,31,95,95,639,1919,3967,8063,16255)\) give \(\rho=10/9\), \(Z=2520\) and hits \((1080,540,900)\), hence \(J=0\) at the exact endpoint. The analogous complete \((0,0,1,3,7,7,23,23,159,479,991,2015,4063)\) has \(Z=384,J=-36\) and \(\rho=2/3\). Both are true width four, D9; these are expanded-ideal controls, not sharp claims or counterexamples in the strict two-minimum original entrance. The \(\rho\) theorem adds no source keys.

### Exact singleton source receipt (not the opposite reference)

The complete frozen 085 original matches phase 0, mode 0 \(\mathtt{v\_first}\), cid126/r3, zero-based flat 593, literal \(\mathtt{01235476}\); original sparse colex `[[6,1],[12,1],[13,4]]`. Normalize the physical head using positions \((0,1,2,3)\) of the fixed first four names and the reference-renumbered masks \((0,0,1,1,7,3,23,7)\). Tagged key, grouped raw and grouped colex SHA-256 (compact JSON and LF) respectively are `5f10f54bacae48369dc9efafa44b48702468e3082759fcf877365cfc7c1e8ff3` / `bcff41fa22bc7102e6bcf67e30f571d0134a57e379e846bac7759e257b71a4d6` / `55ea28130995779aa86e87f4748e9adbc81078c1975edfaa4af0d4d86f9346dc`. Only this exact reference is used; the opposite last-two order does not have these same legal reversals. The actual W4 historical positive v_first \(384/506\) unclassified roster contains the complete singleton, and the later exact 19-key/19-alias exits leave \(365/487\), still containing it. This is not a W4 finite binding inferred from public W5 gross 702. Acceptance is one exact **W4 U→P**; no W5 grade or retired old finite count is asserted.
