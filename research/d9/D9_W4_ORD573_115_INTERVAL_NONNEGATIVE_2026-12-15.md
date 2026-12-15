# 宽四 ord573 的115区间结构化有限非负证

## 1. 原项及证明范围

宽四 D9 的原项：ord573 / cid154 r8，`two_chain`，phase 0、mode 0；冻结 085 的零基 `records[153].rows[7]`，原别名仅 `01234567`，colex `[[3,1],[8,1],[12,1],[16,3]]`。旧 V315 BIND127 的 `q8_weak`（L2）四支共用 1147 个截止组。宽四现役等级的核对以[原来源对账入口](https://github.com/YinzhuCheng/one-third-two-thirds/blob/a4e411b33a4bea63a47db3993c9f9a42c0739398/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L758-L778)及该冻结记录为准；不由邻项或另一宽度的等级推出。

设 `D9` 表示每点至多九枚不可比点，`<` 表示真偏序，`≺` 表示扩张先后。保持原两链入口 \(P\setminus\uparrow a=\{b,c\}\)（\(\uparrow a\) 含 \(a\)），以及 \(K_c=P\setminus U(c)\) 的规范首八点 \(Q=(a,b,u,v,c,R,W,T)\)。\(Q\) 是原偏序的下理想；不要求 \(K_c=Q\)。以这八个实名依次为零基位，完整严格前驱掩码为 \((0,0,1,1,2,7,9,11)\)。固定原评分

\[
Q_3=3\bigl([v\prec u]+[R\prec c]+[W\prec R]+3[T\prec W]\bigr)-6.
\]

**结论。** 对每条完整实际外词 \(E\)（即 \(P\setminus Q\) 的一条线性扩张），全部合法补全的 \(\sum Q_3\ge0\)。本证只需要 \(Q\) 是上述真下理想、两链入口、宽至多四及八个实名的 D9 预算，不额外利用规范字典序。按原词重数回加，四个反向比较若全小于 \(1/3\)，原评分期望必严格为负，矛盾。因此弱非负足以排除本原参考的严格少数条件。「宽四 D9」的标记不是对删点均匀律的假设。

本证明独立于旧 1147 组判号，但 **115 个新边界区间的整数核验仍承重**。它是结构化有限替换，不是纸笔去核；该原项仍列 F，D9 解析率及其他原项不动。

## 2. 真外词、首门及逐词收紧

将 \(E=(e_1,\dots,e_s)\) 固定。令 \(C_i=\bigcup_{j\le i}(D(e_j)\cap Q)\)，按上述实名编码；它是嵌套的真下理想掩码。取一条裸核词，外字 \(e_i\) 可插在第 \(k\) 个核字之后，恰当且仅当该核前缀含 \(C_i\)，另要求各外字保持固定顺序。这一累计支持只编码已有放行限制：每条补全中每个较早外字已出，故不会额外排除合法原词。

真反链 \(\{c,R,W,T\},\{u,c,W,T\}\) 分别编码为 240、212。因 \(Q\) 是下理想，外点若与一枚核反链标签真可比，只可能是该标签的真后继；若与整条四点反链均不可比，就会得到五点反链。因此每个 \(C_i\) 与 240、212 均相交。又每个外点都等 \(a\)。按包含最小的实际支持为 \(19,39,73,139\)：若等 \(c,W,T\) 中某枚则相应含 19、73 或 139；若全不等，则为保证第二个反链 240 的条件必须等 \(R\)，含 39。仅固定七个核字、把真 \(T\) 当作外字时，它以裸 11 放行；这不是此处 \(Q\) 完备的首门。

对所有 \(C_i\) 同时加下列要求：含 \(T\) 则再含 \(W\)；含 \(W\) 或 \(T\) 则再含 \(u\)。结果 \(C_i'\) 仍嵌套，且是下理想，因为 \(W\) 的严格前驱已在 \(T\) 的前驱中，而 \(u\) 只等 \(a\)。补全集收紧只删词，不移动任何保留词。对一个被删的原词，任选一个不满足新要求的实际外字切口：

* 若 \(T\) 已出而 \(W\) 未出，\(3[T\prec W]=3\)，故 \(Q_3\ge0\)。
* 否则 \(W\) 已出而 \(u\) 未出。由于 \(v<W,\ u<R\)，原词同时满足 \(v\prec u\) 及 \(W\prec R\)，也有 \(Q_3\ge0\)。

这是**每条被删原词**的下界，词有多个违规切口也只删一次。比较的是非归一化原评分和。证明原期望时用原偏序线性扩张数作分母，不能改成收紧偏序的扩张数。

收紧后非满支持恰落在这 16 个掩码中（先取真下理想、正中两反链并含 \(a\)，再作上述闭包）：
\[
19,23,27,31,39,47,55,63,77,79,95,111,127,207,223,239.
\]
首枚满支持 255 与所有后续外字只能依固定实际外序接在核全出之后；删去这段与恢复它一一对应，且评分不变。余下 \(m\) 个真非满支持的外字，由八个核点的全偏序 D9 预算控制。实名 \(a,b,u,v,c,R,W,T\) 的块外预算分别为 \((7,5,4,5,3,5,4,5)\)。若在第 \(i\) 个累计支持中漏掉一点，则前 \(i\) 枚原外点都确实不等它（因 \(Q\) 是下理想，因而真不可比），故该点预算至少 \(i\)。收紧只会减少此类遗漏，所以这个约束仍必要。特别地，最后一个非满支持漏掉的一点不可能是 \(a\)，其预算最多 5，故 \(0\le m\le5\)。以下证书对满足这些必要条件的**所有**嵌套链成立，不需要断言它们全部能实现成真宽四外词。

## 3. 从精确补全到区间下界

枚举八点下理想的合法逐字增长，得到 438 条裸核词。令孔号 \(k=0,\ldots,8\) 表示第 \(k\) 个核字之后的真孔（0 为首字前、8 为末孔）。对裸核词 \(\pi\) 和支持 \(A\)，记 \(h_\pi(A)\) 为第一道包含 \(A\) 的真孔。按在上述 16 个支持上的完整函数 \(h_\pi\) 分组，记 \(s_h=\sum_{\pi:h_\pi=h}Q_3(\pi)/3\)。共有 82 个签名，其中 46 个正、26 个负、10 个零；\(\sum_h s_h=409\)。

给定嵌套支持 \(A_1,\dots,A_m\)，该签名的完全补全数为
\[
C(h(A_1),\ldots,h(A_m))
=\#\{0\le g_1\le\cdots\le g_m\le8:\ g_i\ge h(A_i)\}.
\]
一个弱递增孔序列对应且仅对应一条实际固定外词的补全。多个外字可在同孔，次序为原外词顺序，**不乘阶乘**。空孔 \(0\) 尚未等齐 \(a\)，仍计入递推但不能容纳非空支持；孔 \(8\) 能容纳任意剩余外字，不可省略。\(C\) 关于每个参数单调不增。

一个区间节点以各位置的允许支持集表示，实际域再交嵌套约束。对 16 态包含图前向和后向求路径数，记 \(U_i\) 为第 \(i\) 个位置真正落在某一完整路径上的支持集。对 \(s_h>0\) 取 \(r_i=\max_{A\in U_i}h(A)\)（最晚放行给较少补全）；对 \(s_h<0\) 取 \(r_i=\min_{A\in U_i}h(A)\)（最早放行给较多补全，乘负数方向反转）。于是每个节点对其中**任一完整链**皆有统一下界
\[
\sum_{\rm completions}Q_3/3\ \ge\ B(U):=\sum_{h:s_h\ne0}s_h C(r_1,\ldots,r_m).
\]
这些逐坐标极端不必能彼此拼成一条实际链；它们只分别用于单调下界，绝不把虚构拼接当原词计数。\(m=0\) 的精确和为 \(409\)（按 \(Q_3/3\) 计）。

## 4. 可复算的115个边界区间

初始第 \(i\) 位允许所有含预算 \(<i\) 的实名的支持。只有 \(B(U)<0\) 才切分；测试某位置含或不含某实名，用同一 16 态包含图求两支可行链数及下界。依位置升序、再依实名位 \(1,\ldots,7\) 升序遍历，忽略空支，选择第一个最大化下述和的切分：每支若下界非负计 \(10^7\) 乘真实链数，否则计该支下界本身。这个整数优先级只选择切分，不参与证明下界。两子节点都是相反的真支持谓词，互斥且穷尽父节点的链。递归到已证非负的节点；所有真实链由叶覆盖，无须逐条链求原分。

| 真非满支持段长度 \(m\) | 可行掩码链数 | 证毕叶数 | 单链叶 | 最小叶下界（\(Q_3/3\)） | 叶下界之和（校验） |
|---:|---:|---:|---:|---:|---:|
| 1 | 16 | 1 | 0 | 28 | 28 |
| 2 | 71 | 5 | 0 | 0 | 1148 |
| 3 | 196 | 13 | 0 | 12 | 2678 |
| 4 | 343 | 28 | 0 | 13 | 9156 |
| 5 | 471 | 68 | 4 | 0 | 23929 |

四条单链叶用收紧后的支持写为 \((23,127,127,127,127)\mapsto39\)，\((19,127,127,127,127)\mapsto174\)，\((23,63,127,127,127)\mapsto90\)，\((23,55,127,127,127)\mapsto0\)。其它叶即使下界为零也不意味着其中每个实际评分为零。上述固定核的 82 签名、115 叶及表中各列已独立复算。

可执行伪码（ES2020，仅整数域内的精确加、乘、比较；包含运算为位运算）：

```javascript
const D = [0,0,1,1,2,7,9,11];
const subset = (a,b) => (a & b) === a;
const need = (M) => (M & 128 ? M | 64 : M) | (M & 192 ? 4 : 0);
const ideals = Array.from({length:256}, (_,I) => I).filter(I =>
  (I&1) && (I&212) && (I&240) &&
  D.every((d,j) => !(I & (1<<j)) || subset(d,I)));
const support = [...new Set(ideals.map(need))].filter(I=>I!==255).sort((a,b)=>a-b);
const beta = [7,5,4,5,3,5,4,5], signed = new Map();
const order = [];
function prefix(I, p, ideals) {
  if (I===255) {
    const r = Array(8);
    p.forEach((x,i)=>r[x]=i);
    const score = +(r[3]<r[2]) + +(r[5]<r[4]) + +(r[6]<r[5]) + 3*+(r[7]<r[6])-2;
    const h = support.map(M=>ideals.findIndex(I=>subset(M,I)));
    const key = h.join(",");
    signed.set(key,[h,(signed.get(key)?.[1] ?? 0)+score]);
    order.push([p,score]);
    return;
  }
  for(let j=0;j<8;j++) if (!(I & (1<<j)) && subset(D[j],I)) {
    const J=I | (1<<j);
    prefix(J,[...p,j],[...ideals,J]);
  }
}
prefix(0,[],[0]);
const prof = [...signed.values()];
function holes(h) {
  const cnt=Array(h.length+1).fill(0);
  cnt[0]=1;
  for(let g=0;g<=8;g++)
    for(let j=0;j<h.length;j++) if (h[j]<=g) cnt[j+1]+=cnt[j];
  return cnt[h.length];
}
const before=support.map(M=>support.map((N,i)=>subset(N,M)?i:-1).filter(i=>i>=0));
const after=support.map(M=>support.map((N,i)=>subset(M,N)?i:-1).filter(i=>i>=0));
const memoReach=new Map(), memoBound=new Map();
function reach(box) {
  const key=box.map(X=>X.join(".")).join("|");
  if(memoReach.has(key)) return memoReach.get(key);
  const m=box.length;
  const F=Array.from({length:m},()=>Array(16).fill(0));
  const B=Array.from({length:m},()=>Array(16).fill(0));
  for (let i=0;i<m;i++) for(const x of box[i])
    F[i][x]=i===0?1:before[x].reduce((s,y)=>s+F[i-1][y],0);
  for (let i=m-1;i>=0;i--) for(const x of box[i])
    B[i][x]=i===m-1?1:after[x].reduce((s,y)=>s+B[i+1][y],0);
  const N=F[m-1].reduce((s,v)=>s+v,0);
  const U=box.map((X,i)=>X.filter(x=>F[i][x] && B[i][x]));
  const result=[N,U];
  memoReach.set(key,result); return result;
}
function lower(U) {
  const key=U.map(X=>X.join(".")).join("|");
  if(memoBound.has(key)) return memoBound.get(key);
  const b=prof.reduce((s,[h,λ])=>{
    if (λ===0) return s;
    const v=U.map(X=>(λ>0?Math.max:Math.min)(...X.map(x=>h[x])));
    return s+λ*holes(v);
  },0);
  memoBound.set(key,b); return b;
}
function leaves(box) {
  const [N,U]=reach(box), b=lower(U);
  if(b>=0) return [[N,b,U]];
  const m=U.length;
  let best=-Infinity,pair=null;
  for(let i=0;i<m;i++) for(let t=1;t<8;t++) {
    const [Y,Z]=[0,1].map(v=>U.map((X,j)=>
      i!==j?X:X.filter(x=> ((support[x]>>t)&1)===v)));
    const [P,Y0]=reach(Y), [Q,Z0]=reach(Z);
    if(!P || !Q) continue;
    const p=lower(Y0), q=lower(Z0);
    const val=(p>=0?1e7*P:p)+(q>=0?1e7*Q:q);
    if(val>best) {best=val;pair=[Z0,Y0];}
  }
  if(pair===null) throw Error("negative singleton");
  return [...leaves(pair[0]),...leaves(pair[1])];
}
const stats = Array.from({length:5},(_,m) => {
  const box=Array.from({length:m+1},(_,i)=>support.map((M,j)=>
     beta.every((b,x)=>b>=i+1 || (M&(1<<x)))?j:-1).filter(j=>j>=0));
  const out=leaves(box);
  const N=out.reduce((s,[n])=>s+n,0);
  if(reach(box)[0]!==N) throw Error("not a partition");
  return [m+1,N,out.length,out.filter(([n])=>n===1).length,
    Math.min(...out.map(([,b])=>b)),out.reduce((s,[,b])=>s+b,0)];
});
const grade=[...[-1,0,1].map(s=>prof.filter(([,c])=>Math.sign(c)===s).length)];
console.log(JSON.stringify({support,bare:order.length,grade,bareSum:prof.reduce((s,[,c])=>s+c,0),stats}));
```

## 5. 真校准与变价边界

下面外字的掩码为相对完整实名编号的完整严格前驱掩码，不是收紧后的累计掩码。

* 单外字 73：1,233 条原词，四事件计数依次为 828、447、941、355，原分 2,445；\(b,u\) 同在该外字之后的 18 条合计 21。
* 真外链 \((23,311,895,1919,3967)\)：3,012 条原词，原分恰为 0。按 \(T\) 之前外字数 \(0,\ldots,5\) 分层，\((N,\sum Q_3)\) 依次是 \((906,3555),(574,393),(455,-672),(359,-1092),(359,-1092),(359,-1092)\)。不能逐 \(T\) 层判非负。
* 非链外部 \((23,311,895,895,895)\) 也是真宽四 D9 的零例：后三枚外字两两不可比，六条固定外词各有 3,012 条补全、总分均为零。没有证明零支持向量唯一。
* 在真外链零例上继续附加 8063，原分变成 \(-1092\)。唯一超预算点是 \(T\)，不可比度从 9 增至 10；这不是 D9 内反例。

若保持其它三项权为 1 并改用居中评分 \(Q_\lambda=3([v\prec u]+[R\prec c]+[W\prec R]+\lambda[T\prec W])-(3+\lambda)\)，真外链零例给出总分 \(666-222\lambda\)；真外链 \((23,311,823,1919,3967)\) 的 3,801 条原词给出 \(-513+357\lambda\)。所以在**不附加** \(b\prec a\) 为少数的全真模型上，若要求统一非负，则必有 \(171/119\le\lambda\le3\)；两例中 \(b\prec a\) 的计数分别为 \(1105/3012\) 和 \(1428/3801\)，均不满足该少数前提，不能迁移为带少数假设时的必要性。本证仅在 \(\lambda=3\) 证明充分；区间内一般正性未证。单外字 23 的居中总分为 \(1137+524\lambda\)，不构成下端反例。
