# B: 真00、真右01、唯一真混窗的共同 Gamma 壳矩守卫（不按纯窗三元组取最小）

**范围。** 真分离外序，实名 R=01、C=00、左纯窗 X=x0、L=l0、B=f0，实际 1≤x≤l≤3≤f≤4。唯一混窗 A=ab，1≤a,b≤3。这个放宽域甚至不需要 x≤2、高窗个数、a+b≤4 或相邻容量；通过这些真门落入的 B 档都包含。窗口仍按真实端点，各实名窗因子保留。固定路径原权 (5,6,6,6,5)。

**共同门槛。** 令 D_i=M_{iC}，E_ij=M_ij−D_i+D_j。对整个上述形状域，
\[
D_B-D_R\le5Z/6,\quad D_B-D_A\le5Z/6,\quad E_{ij}\le7Z/40.
\]
每一外点层纯左壳留率随左壳长度增加，A 的左壳不超过 B 的左壳，且 A 的分母另含右壳，所以 D_i≤D_B。D_X,D_L,D_B,D_C≥0，D_R<0；向下只需 R 或 A。这立刻给势跨度 ≤5Z/6。中心 C 的两向 E 恒为零；路径经过 C，至少有一条权≥5 的边不付余项。势的沿路和系数为 (5,1,0,0,−1,−5)，故
\[
H/Z\le 6(5/6)+23(7/40)=361/40,\qquad 28Z-3H\ge (37/40)Z>0 .
\]
这里无需对真实首尾分别最优化。

**精确核。** 将外点阶乘积分变成独立 Γ 支段积分（同乘 14!）。令 c 为真实共同中心；C=00 的实际因子 c 吸收到 Gamma(2) 中，余下仍用其余五个真实窗长。给定外点，令 L_i,R_i 为 i 的左右真实壳长，\ell_i=c+L_i+R_i。D_i 的积分核是 (L_i−R_i) 乘其余四个真实非 C 窗长；E_{ij} 的核是下式乘其余三个真实非 C 窗长：
\[
\min(L_i,L_j)(L_i-L_j)+\min(R_i,R_j)(R_j-R_i)+R_iL_j-L_iR_j.
\]
原因：同一壳的壳窗共用中央端，签名面积为重叠壳长乘长度差；异翼双壳的残差是相应的反向壳面积。中心至少一人时势完全消去该比较。E 的公式只对 i,j 非 C，遇 C 恒零。所有符号在同一 Gamma 密度积分后再比较。

**同一符号域和可手核算的系数界。** 只按 A 左边界在 X,L 两个真实左边界的相对位置排成 AXL/XAL/XLA，不按真 (x,l,f) 列举。将三个已排序的内左深度写成 1+2u,1+2(u+v),1+2(u+v+w)，其中 u,v,w,r≥0、u+v+w+r=1。f=3+t，b=1+2z，t,z∈[0,1]。四个连续左壳段的 Gamma 形状恰为 1+2u,2v,2w,2r+t；右短壳和右增壳形状为 1,2z，中心形状 2。形状 0 取退化点质量。各比较完全是同一个连续域的壳多项式。该扩展包括真窗，且把右边和最外左的一阶系数统一覆盖，不把它们当成可独立选择的两次路径费用。

令 U=u+v+w+r，T=t_0+t_1，V=z_0+z_1，t=t_1/T，z=z_1/V；取 U=T=V=1。每个形状及其 Gamma 整阶上升乘子按三块各一次齐次化。例如第四个左段的第 k 因子为 2rTV+Ut_1V+kUTV，中央第 k 因子为 (2+k)UTV；其他五个相同。一个 Gamma 期望项 \prod\text{(five lengths)} 的系数用下列**统一卷积**得到：

1. 每个长度只在它自己的壳支段支持上挑一段；设七段出现重数为 n_j。同一重数的选择数为 \prod_{i=1}^5(\sum_{j\in S_i}q_j) 中该单项式的系数，其中 q_j 只是形式变量。
2. 以 C_j 为第 j 个形状的齐次线性式，替换每个 \prod q_j^{n_j} 为 \prod_j\prod_{k<n_j}(C_j+kUTV)。D、E 按上述**带符号**式先合，再从 5Z−6(D_B−D_R)、5Z−6(D_B−D_A)、7Z−40E_{ij} 中取系数。
3. 在除去公共 T^4V^4 后的齐次系数中，三个多项式的分块最小整数是
\[
\begin{array}{c|rrr}
 &5Z-6(D_B-D_R)&5Z-6(D_B-D_A)&\min_{i\ne j,\ i,j\ne C}(7Z-40 E_{ij})\\
AXL&1134&4490&7722\\
XAL&1134&4692&7722\\
XLA&1134&4692&7722
\end{array}
\]
有 T^4V^4 可除，是因为最外左增段只可能出现在 B 的一个因子，右增段只在 A 的一个因子。即使 E 里有二次壳积，两个出现源于两个不同窗，因而这一点仍成立。等价地复核 4 个 t_0/t_1、z_0/z_1 系数乘以同一个 56 项五次左块；不做原始窗型、路径或切口取最小。第一列及第三列各最紧系数都是 u^5 t_1z_0；这个单项例是宽连续壳域端面，不须满足原 D9。下附对卷积复算的直译。**证据性质**：证明最后是一条连续域的齐次多项式正性，仍有固定系数算术；与旧稿逐六/十个真纯形逐一要价不同。更高要求若是不保留任何抽象多项式验号，下面的同权两式是精确待简化环节，不应说已获无系数推导。

可复核代码（JS，全部整数运算且远低于 2^53；第二个物理右顺序和原路径不扫）：

```javascript

const rg=n=>Array.from({length:n},(_,i)=>i);
const es=rg(8).map(i=>8**i),grp=[es.slice(0,4),es.slice(4,6),es.slice(6,8)];
const C=(a)=>new Map([[0,a]]);
function add(...xs){let r=new Map;for(let x of xs)for(let [k,v] of x)r.set(k,(r.get(k)||0)+v);return r}
function sc(a,x){return new Map([...x].map(([k,v])=>[k,a*v]));}
function mul(a,b){let r=new Map;for(let [i,u] of a)if(u)for(let [j,v] of b)if(v)r.set(i+j,(r.get(i+j)||0)+u*v);return r;}
const sums=grp.map(g=>new Map(g.map(k=>[k,1]))),S=sums.reduce(mul);
const atom=(i)=>new Map([[es[i],1]]);
const h=(a,g)=>sums.reduce((x,s,i)=>i==g?x:mul(x,s),a);
const kappa=[h(add(sums[0],sc(2,atom(0))),0),h(sc(2,atom(1)),0),h(sc(2,atom(2)),0),add(h(sc(2,atom(3)),0),h(atom(5),1)),S,h(sc(2,atom(7)),2),S];
function calc(ord){
 const pp=rg(6),id='RXLCAB';const P=[0,1,2,3,4].map(n=>2**n-1),A=P[ord.indexOf('A')+1],X=P[ord.indexOf('X')+1],L=P[ord.indexOf('L')+1],B=P[4],right=16,QR=48,c=64;
 const left=[0,X,L,0,A,B],rs=[right,0,0,0,QR,0],ell=pp.map(i=>left[i]|rs[i]|c);
 const mcache=new Map(),pcache=new Map();
 function expect(v){
   const key=v.slice().sort((a,b)=>a-b).join();if(mcache.has(key))return mcache.get(key);
   let st=Array(7).fill(0),Coeff=new Map;
   function vis(h){if(h==v.length){let code=st.join('');Coeff.set(code,1+(Coeff.get(code)||0));return;}
    for(let k=0;k<7;k++)if(v[h]&(1<<k)){st[k]++;vis(h+1);st[k]--;}}
   vis(0);let result=new Map;
   for(let [key,count] of Coeff){let p=pcache.get(key);if(!p){p=C(1);for(let j=0;j<7;j++)for(let k=0;k<+key[j];k++)p=mul(p,add(kappa[j],sc(k+(j==6?1:0),S)));pcache.set(key,p);}
     for(let [kk,vv] of p)result.set(kk,(result.get(kk)||0)+count*vv);}
   mcache.set(key,result);return result;
 }
 const ev=(i,j,k,l)=>expect([k,l,...ell.filter((_,s)=>s!=i&&s!=j&&s!=3)]);
 const E=(i,j)=>{
 if(i==j||i==3||j==3)return new Map;
 const L0=left[i],L1=left[j],R0=rs[i],R1=rs[j];
 return add(sc(Math.sign(L0-L1),ev(i,j,L0&L1,L0^L1)),sc(Math.sign(R1-R0),ev(i,j,R0&R1,R0^R1)),ev(i,j,R0,L1),sc(-1,ev(i,j,L0,R1)));
 };
 const D=(i)=>{if(i==3)return new Map;let others=ell.filter((_,s)=>s!==i&&s!==3);return add(expect([left[i],...others]),sc(-1,expect([rs[i],...others])));};
 const Z=expect(ell.filter((_,s)=>s!=3));
 return {D,E,Z};
}
for (const ord of ['AXL','XAL','XLA']) {
 const {D,E,Z}=calc(ord);
 function smallest(P) {
   let m=Infinity;
   for (const k of Z.keys()) {
     const e=Math.floor(k/8**4)%8, f=Math.floor(k/8**6)%8;
     if ((e===0||e===5)&&(f===0||f===5)) m=Math.min(m,P.get(k)||0);
   }
   return m;
 }
 const u=[0,4].map(j=>smallest(add(sc(5,Z),sc(-6,D(5)),sc(6,D(j)))));
 for(const i of [0,1,2,4,5]) for(const j of [0,1,2,4,5]) if(i!==j)
   u[2]=Math.min(u[2]??Infinity,smallest(add(sc(7,Z),sc(-40,E(i,j)))));
 console.log(ord,u);
}

```


## A：同一个真实锚预算也覆盖两混（连续形状的更宽放松）

两纯左窗 X=x0、L=l0 按真实 x≤l 命名，真 l≥3，真 x≤3（若 x=4 则两枚40，与满深唯一性冲突）。两个真混 A,B 仅按**左壳的嵌套**命名为 a_A≤a_B；原路径依旧固定，不交换其位置。甚至允许两混的左右深分别独立取 [1,3]，不必把「两窗不同时满」作正性条件。最长左纯 L 含任一左混壳。仍用完全相同的 C=00 真实势：
\[
\max D = D_L,\quad \min D = \min(D_R,D_A,D_B),\quad
D_L-D_{R,A,B}\le17Z/20,\quad E_{ij}\le9Z/50 .
\]
因此
\[
H/Z\le 6(17/20)+23(9/50)=231/25,\quad
28Z-3H\ge (7/25)Z>0.
\]
这是 A/B 的一条共同预算（B 可保留更强 361/40）。

系数式和 B **同一个真实壳核与卷积**，只把 B 分支里的深纯窗换为混窗，故右壳再分一次。左边三个内端 x,a_A,a_B 按 ABX、AXB、XAB 三个**序关系**用前面同一左单纯形；l=3+t。右边真实深度之较短、较长写成 1+2p,1+2(p+q)，p+q+r'=1；右 Gamma 段的形状 1,2p,2q。按较短属于 A 或 B 保留实际两种几何。连续 t 的所有 slack 仿射，只需其两个系数 t=0/1；右块的公因子 V^3 可除（右变长只有 A、B 两个实名窗）。下面列出三个势差余量的**共同最小系数**，再列出所有非 C 有向余项余量 9Z−50E 的共同最小系数；每格同时合并两种真实右深度顺序，从不取原七窗或六窗模型最小：

| 左深度序 | 17Z−20(D_L−D_min) 系数下界 t=0 / t=1 | 9Z−50E 系数下界 t=0 / t=1 |
|---|---:|---:|
| ABX | 12420 / 1548 | 10700 / 4038 |
| AXB | 12420 / 1548 | 10724 / 4038 |
| XAB | 12420 / 1548 | 10724 / 4356 |

表中 D_min 只是“取 D_R,D_A,D_B 中任意一个分别列式”的缩写，并不是把一个非线性极值带进积分。复核的右块除法可直接按有序 (i,j) 从 Q(i,j)₍五次₎ 三角求 P(i,j)₍二次₎：减去所有 i'≤i,j'≤j 且 i'+j'<i+j 的旧 P 乘右三次多项式展开系数，首项系数为1。每左单项式至多只需六次递推。以下自含算式与 B 的唯一区别是支段数与右块除法。仍是齐次多项式的固定系数算术，不是原配置签号或匹配。进度表证明等级交独审裁定。

```js

const rg=n=>Array.from({length:n},(_,i)=>i);
const es=rg(7).map(i=>8**i),grp=[es.slice(0,4),es.slice(4,7)];
const C=(a)=>new Map([[0,a]]);
function add(...xs){let r=new Map;for(let x of xs)for(let [k,v] of x)r.set(k,(r.get(k)||0)+v);return r}
function sc(a,x){return new Map([...x].map(([k,v])=>[k,a*v]));}
function mul(a,b){let r=new Map;for(let [i,u] of a)if(u)for(let [j,v] of b)if(v)r.set(i+j,(r.get(i+j)||0)+u*v);return r;}
const sums=grp.map(g=>new Map(g.map(k=>[k,1]))),S=sums.reduce(mul);
const atom=(i)=>new Map([[es[i],1]]);
const h=(a,g)=>sums.reduce((x,s,i)=>i==g?x:mul(x,s),a);
const mk=t=>[h(add(sums[0],sc(2,atom(0))),0),h(sc(2,atom(1)),0),h(sc(2,atom(2)),0),add(h(sc(2,atom(3)),0),sc(t,S)),S,h(sc(2,atom(4)),1),h(sc(2,atom(5)),1),S];
function calc(ord,rr,t){const kappa=mk(t);
 const pp=rg(6),id='RXLCAB';const P=[0,1,2,3,4].map(n=>2**n-1),A=P[ord.indexOf('A')+1],X=P[ord.indexOf('X')+1],B=P[ord.indexOf('B')+1],L=P[4],right=16,QR=rr?112:48,QS=rr?48:112,c=128;
 const left=[0,X,L,0,A,B],rs=[right,0,0,0,QR,QS],ell=pp.map(i=>left[i]|rs[i]|c);
 const mcache=new Map(),pcache=new Map();
 function expect(v){
   const key=v.slice().sort((a,b)=>a-b).join();if(mcache.has(key))return mcache.get(key);
   let st=Array(8).fill(0),Coeff=new Map;
   function vis(h){if(h==v.length){let code=st.join('');Coeff.set(code,1+(Coeff.get(code)||0));return;}
    for(let k=0;k<8;k++)if(v[h]&(1<<k)){st[k]++;vis(h+1);st[k]--;}}
   vis(0);let result=new Map;
   for(let [key,count] of Coeff){let p=pcache.get(key);if(!p){p=C(1);for(let j=0;j<8;j++)for(let k=0;k<+key[j];k++)p=mul(p,add(kappa[j],sc(k+(j==7?1:0),S)));pcache.set(key,p);}
     for(let [kk,vv] of p)result.set(kk,(result.get(kk)||0)+count*vv);}
   mcache.set(key,result);return result;
 }
 const ev=(i,j,k,l)=>expect([k,l,...ell.filter((_,s)=>s!=i&&s!=j&&s!=3)]);
 const E=(i,j)=>{
 if(i==j||i==3||j==3)return new Map;
 const L0=left[i],L1=left[j],R0=rs[i],R1=rs[j];
 return add(sc(Math.sign(L0-L1),ev(i,j,L0&L1,L0^L1)),sc(Math.sign(R1-R0),ev(i,j,R0&R1,R0^R1)),ev(i,j,R0,L1),sc(-1,ev(i,j,L0,R1)));
 };
 const D=(i)=>{if(i==3)return new Map;let others=ell.filter((_,s)=>s!==i&&s!==3);return add(expect([left[i],...others]),sc(-1,expect([rs[i],...others])));};
 const Z=expect(ell.filter((_,s)=>s!=3));
 return {D,E,Z};
}
function report(){

function minimize(P,Z) {
 const dsc=[];for(let i=0;i<=2;i++)for(let j=0;j<=2-i;j++)dsc.push([i,j]);
 dsc.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);
 function multi(i,j){if(i<0||j<0||i+j>3)return 0;const f=[1,1,2,6];return 6/(f[i]*f[j]*f[3-i-j]);}
 let res=Infinity;
 for(const a of Z.keys()) if(a<8**4+5*8**6&&Math.floor(a/8**4)%8==0&&Math.floor(a/8**5)%8==0){
  const l=a%8**4,Q=[];
  for(const [i,j]of dsc){
    const k=l+i*8**4+j*8**5+(5-i-j)*8**6;
    let v=P.get(k)||0;for(let [p,q,w]of Q)v-=w*multi(i-p,j-q);
    Q.push([i,j,v]);res=Math.min(res,v);
  }
 }
 return res;
}
return ['ABX','AXB','XAB'].flatMap(ord=>[0,1].map(rr=>{let o=[];for(let t of [0,1]){let {D,E,Z}=calc(ord,rr,t);
 let R=[0,4,5].map(j=>minimize(add(sc(17,Z),sc(-20,D(2)),sc(20,D(j))),Z));
 let V=rg(6).flatMap(i=>rg(6).filter(j=>i!=j&&i!=3&&j!=3).map(j=>[minimize(add(sc(9,Z),sc(-50,E(i,j))),Z),i,j])).sort((a,b)=>a[0]-b[0]);o.push({t,R,min:V[0]});}return {ord,rr,o};}));
}
console.log(JSON.stringify(report()));
```

## Independent review and exact source alignment

Independent verification reproduced the continuous Gamma-shape coefficient bounds in the full widened geometric domains. These are not signed values over the complete original discrete window profiles. Named labels and all true factors are retained. The two actual source scopes are disjoint: 160 keys with one true 00, real opposite 01, real pure split 2+1 and two mixed windows not both full, highest left pure depth at least three and at least two high noncentral windows; 100 keys with true 00 and opposite 01, three left pure, one mixed, and at least two high noncentral windows. Include physical reflection with actual path reversal. No original pure-floor overlap, and no intersection with the already certified disjoint paper basis. Sorted decimal LF digest for the 260-key union: `8ae05ffa3ba796235d31f5aead059c8edd592bf9c3bb644a7b512327ac49a292`.

```text
3282
3283
3285
3286
3288
3348
3349
3351
3352
3354
3737
3738
3740
3741
3743
3803
3804
3806
3807
3809
4100
4101
4104
4105
4107
4166
4167
4170
4171
4173
4231
4232
4234
4235
4237
4239
4240
4242
4243
4245
4249
4260
4261
4263
4517
4518
4520
4521
4523
4525
4526
4528
4529
4531
4535
4546
4547
4549
4750
4752
4757
4759
4768
4770
4772
4774
4776
4779
4795
4797
4802
4804
4813
4815
4817
4819
4820
4821
4822
4824
4831
4833
4838
4840
4844
4846
4849
4851
4853
4855
4856
4857
4858
4860
4872
4874
4877
4879
4884
4886
4898
4900
4902
4904
4906
4909
4913
4915
4917
4919
4920
4921
4922
4924
4930
4932
4985
4987
5009
5011
5021
5023
5037
5039
5049
5051
5063
5065
5067
5069
5070
5071
5072
5074
5085
5087
5095
5097
5129
5131
5141
5143
5157
5159
5169
5171
5178
5180
5183
5185
5187
5189
5190
5191
5192
5194
5205
5207
5215
5217
5262
5264
5267
5269
5274
5276
5289
5291
5323
5325
5327
5329
5331
5334
5338
5340
5342
5344
5345
5346
5347
5349
5355
5357
5380
5382
5390
5392
5557
5558
5560
5561
5563
5623
5624
5626
5627
5629
5920
5921
5924
5925
5927
5986
5987
5990
5991
5993
6051
6052
6054
6055
6057
6059
6060
6062
6063
6065
6069
6080
6081
6083
6337
6338
6340
6341
6343
6345
6346
6348
6349
6351
6355
6366
6367
6369
7415
7416
7419
7420
7422
7424
7427
7428
7430
7445
7446
7448
7701
7702
7705
7706
7708
7710
7713
7714
7716
7731
7732
7734
```
