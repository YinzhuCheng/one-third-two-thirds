# 一真00、三真混与分翼两纯：共同双端 Gamma 壳守卫

**原域与结论。** 宽 6，保持真路径和原权 (5,6,6,6,5)，六真窗为中央 C=00、左右两枚正深纯窗 X,R，及三枚实名双侧混窗 M_1,M_2,M_3。真实 00 迫完全分离；所有原 D9 允许窗深均可。证明在一个更大的连续壳比例域内成立，不读取具体三混类型，不用容量、匹配、全窗模型或切口表。统一
\[
H\le \frac{232}{25}Z=9.28 Z,\qquad 28Z-3H\ge \frac4{25}Z.
\]
以下整族可纸面复核；最后使用固定局部符号系数规则及其小表，不声称已将系数正性再压成一条无验号不等式。证据档次交独审。

## 1. 只保留真实近壳、整翼 Gamma 总长与同一六窗权

乘共同 14! 后，外隙是独立 \(\Gamma(1,1)\)。记 \(c=L_4U_1\) 为中心隙长，\(x_0=L_3L_4,\ r_0=U_1U_2\) 为两侧各一真实近壳，\(u,v\) 为各翼剩余三真实隙长之和。乘真实 00 因子 \(c\) 后，\((c,x_0,r_0,u,v)\) 的形状是 \((2,1,1,3,3)\)。给定每翼远三隙的归一化比例，其总长仍是独立 Gamma(3)；选用实际真比例即可重得每个真实窗。以下证明对所有固定比例成立，最后按原 Dirichlet 真权合账。

非 C 的左右壳长为 \(L_i,R_i\)，真窗长 \(\ell_i=c+L_i+R_i\)。左纯 X 的壳长为 \((x_0+\alpha_Xu,0)\)，右纯 R 为 \((0,r_0+\beta_Rv)\)；三枚 M 各为 \((x_0+\alpha_i u,r_0+\beta_i v)\)。**所有这些 \(\alpha,\beta\) 可独立在 [0,1]**；不需要某个真假 11，也不换窗重。真00已作为 \(\Gamma(2)\) 的唯一中央额外因子，不要重复乘 \(c\)。

定义 \(D_i=M_{iC}\), \(E_{ij}=M_{ij}-D_i+D_j\), \(F_{ij}=5M_{ij}+6D_j\), \(G_{ij}=5M_{ij}-6D_i\)。固定两个非 C 实名，取其余三个非 C 真长度为公共余子式。积分前一对的 \(E,D_i,D_j,Z\) 核分别为
\[
\begin{aligned}
e&=\min(L_i,L_j)(L_i-L_j)+\min(R_i,R_j)(R_j-R_i)+R_iL_j-L_iR_j,\\
d&=(L_i-R_i)\ell_j,\quad d'=(L_j-R_j)\ell_i,\quad z=\ell_i\ell_j .
\end{aligned}
\]
\(F\) 核为 \(5e+5d+d'\)。锚相邻时 \(E=0\)，若还写作该式便将公共 \(c\) 除一次，余子式含实际其余四枚非 C。左右纯的反向弦 \(R\to X\) 恰付 \(R_RL_X\)，正向抵消，不按双正向支取。左纯到混窗的最紧首价有一个显式抵消：令真实左壳 \(x,m\)，混窗右壳 \(b\)，则
\[
(5e+5d+d')_{X,M}
=5\min(x,m)(x-m)+5x(c+m)+(m-b)(c+x).
\]
原 \(5xb\) 的两笔恰消；不必把真实重叠与右壳竞争拆开估。

## 2. 一套角色价覆盖全部固定路径

表中量单位 \(Z/100\)。三枚真混各自保有单独行列配额；相同**价格**不等于合成一个标记。

| 角色 | 行 \(a_i\) | 列 \(b_i\) | 首帽 \(P_i\) | 尾帽 \(Q_i\) |
|---|---:|---:|---:|---:|
| R | 26 | 0 | −235 | 164 |
| X | 0 | 26 | 164 | −235 |
| 任一 M | 8 | 8 | 140 | 140 |
| C | 0 | 0 | 0 | 0 |

局部符号守卫：
\[
100 E_{ij}\le (a_i+b_j)Z,\qquad
100 F_{ij}\le\bigl(P_i+6(a_i+b_i+b_j)\bigr)Z.
\]
尾帽由物理反射加交换边的方向得到：\(100G_{ij}\le(Q_j+6(a_j+b_j+a_i))Z\)。反射只用于证明局部代数式，**结算的仍是原路径**。在固定 \(s\to v\to\cdots\to u\to t\) 上，势差消为 \(F_{sv}+G_{ut}\) 加内三边的 \(6E\)。四个内点各一行、一列，缺少的 \(a_u,b_v\) 由真实末边、首边各恢复恰一次。故
\[
100H/Z\le 6\sum(a_i+b_i)+P_s+Q_t\le600+328=928.
\]
尤其纯对共同的高反向价不会在两条不同假边上兑现。

## 3. 同一局部系数的纸面复核

这是**只含两枚被比较点**的二次壳核。每个余窗真长度按自己的壳比例精确分解成非负凸组合：
- 纯余窗：固定近壳基长与“基长+整翼远壳”；
- 混余窗：基长 \(c+x_0+r_0\) ，及独立添加 \(u,v\) 的四个仿射生成元。
每个生成元始终含真实窗口类型的共同基长。不可把基长独立拿掉，只保留外壳裸单项式；那样第一、第二处角点不再代表同一带中央质量。匿名余因子可按相同生成元的使用次数合并，不保留窗型或原标签顺序；这和把真实路径变量逐角点验号不同。

对被比两枚标签，左、右比例各自分开：两数自由且需控制 min 时，用有序单纯形的三顶点 \(00,01,11\) 或 \(00,10,11\)；只有一数自由就用一维段。真实短壳在线性域内由一个线性式给出。对一对仿射长度 \(A,B\)，左索引 \(l,l'\) 与右索引 \(r,r'\) 的二次张量系数，取下列**四倍**系数，不需除法：
\[
\sum_{\sigma,\tau\in S_2} A(l_{\sigma(1)},r_{\tau(1)}) B(l_{\sigma(2)},r_{\tau(2)}).
\]
用该式分别把斜线四种真实壳面积、两份真势及真总长合成**同一个**带符号系数；任何实际比例的权为非负张量重数。写 \(g=(c,x_0,r_0,u,v)\)，顺次按 \(s=(2,1,1,3,3)\)，余因子 \(\prod L\) 只需代入 \(\mathbb E g^{\mathbf k}=\prod_j (s_j)_{k_j}\)。若需要去真实 C 的 \(c\)，先去后积分（C 场合所有实际积分单项都含这个 \(c\)）。

下表是这一个卷积式的整数下界（已乘4的张量系数，两个余量均在单位 \(1/100\) 内）；只列角色对，同型 M→M 保持两个不同实名。零只在真 C 边 E 出现。

| 有向角色 | \((a_i+b_j)Z-100E_{ij}\) | \((P_i+6(a_i+b_i+b_j))Z-100F_{ij}\) |
|---|---:|---:|
| R→X | 634368 | 1905288 |
| R→M | 241696 | 277640 |
| R→C | 384384 | 848064 |
| X→R | 134400 | 3790080 |
| X→M | 172160 | 250432 |
| X→C | 0 | 892800 |
| M→R | 172160 | 3783808 |
| M→X | 241696 | 2091920 |
| M→C | 118272 | 2025408 |
| M→M | 31584 | 628320 |
| C→R | 0 | 403200 |
| C→X | 384384 | 1903104 |
| C→M | 118272 | 421344 |

表的复算仅使用归一化后真近壳形状、匿名余因子和两枚被比标签的二次系数；既不需要 480 个真实窗型，也不需要先知道哪些历史原键有纸笔。任何依赖真实原型的验号均不在证明之中。以下是核验公式的精确整数直译（程序中所有实际被用的数均在精确整数范围）：

```js

const ids=[0,1,2,3,4,5], sq=[1,8,64,512,4096],sizes=[2,1,1,3,2];
function mul(p,q){let r=new Map;for(let [a,u]of p)if(u)for(let [b,v]of q)if(v)r.set(a+b,(r.get(a+b)||0)+u*v);return r;}
function cv(p){let s=0;for(let [k,v]of p){let z=v;if(k<0)return NaN;for(let j=0;j<5;j++){let e=Math.floor(k/sq[j])%8;for(let n=0;n<e;n++)z*=sizes[j]+n;}s+=z;}return s;}
function base(i,aa,bb){return i==0?[0,0,1,bb]:i==1?[1,aa,0,0]:i==3?[0,0,0,0]:[1,aa,1,bb];}
function win(l){return new Map([[1,1],[8,l[0]],[64,l[2]],[512,l[1]],[4096,l[3]]]);}
function get(i,j,bc){let r=new Map,other=ids.filter(k=>k!=3&&i!=k&&j!=k);
 function build(k,P){if(k==other.length){let sig=JSON.stringify([...P].sort((a,b)=>a[0]-b[0]));r.set(sig,P);return;}
 let x=other[k];for(let a of x==0?[0]:[0,1])for(let b of x==1||bc&&x==0?[0]:[0,1])build(k+1,mul(P,win(base(x,a,b))));}
 build(0,new Map([[0,1]]));return [...r.values()];}
const bco=(A,B)=>[[1,A[0],A[2],A[1],A[3]],[0,A[0],0,A[1],0],[0,0,A[2],0,A[3]],[1,B[0],B[2],B[1],B[3]],[0,B[0],0,B[1],0],[0,0,B[2],0,B[3]]];
const rg=n=>Array.from({length:n},(_,i)=>i);
function engine(bc) {
 sizes[4]=bc?2:3;let U=[];
 for(let i of ids) for(let j of ids) if(i!==j){
 const K=get(i,j,bc).map(F=>rg(5).map(a=>rg(5).map(b=>cv(mul(F,new Map([[sq[a]+sq[b]-(i==3||j==3?1:0),1]]))))));
 let best=[Infinity,Infinity]; const a=[26,0,8,0,8,8],c=[0,26,8,0,8,8],P=[-235,164,140,0,140,140];
 const typ=(i,s)=>s==0?(i!=0&&i!=3):(i!=1&&i!=3&&!(bc&&i==0));
 function series(s){
   const p=typ(i,s),q=typ(j,s);return p&&q?[[[0,0],[0,1],[1,1]],[[0,0],[1,0],[1,1]]]:p?[[[0,0],[1,0]]]:q?[[[0,0],[0,1]]]:[[[0,0]]];
 }
 for(const ls of series(0))for(const rs of series(1)){
 const grid=ls.map(l=>rs.map(r=>bco(base(i,l[0],r[0]),base(j,l[1],r[1])))); const rt=(s,t)=>grid[s][t];
 const kL=(i==0||j==0||i==3||j==3)?0:ls.some(([a,b])=>a>b)?4:1;
 const kR=(i==1||j==1||i==3||j==3)?0:rs.some(([a,b])=>a>b)?5:2;
 for(let l=0;l<ls.length;l++)for(let ll=l;ll<ls.length;ll++)for(let r=0;r<rs.length;r++)for(let rr=r;rr<rs.length;rr++){
 const pair=(q,v)=>[[rt(l,r)[q],rt(ll,rr)[v]],[rt(l,rr)[q],rt(ll,r)[v]],[rt(ll,r)[q],rt(l,rr)[v]],[rt(ll,rr)[q],rt(l,r)[v]]];
 let forms=[[0,3,1]],e=[],d=[[1,3,1],[2,3,-1]],f=[[0,4,1],[0,5,-1]];
 if(kL)e.push([kL,1,1],[kL,4,-1]);if(kR)e.push([kR,5,1],[kR,2,-1]);e.push([2,4,1],[1,5,-1]);
 let ff=[forms,e,d,f].map(row=>{let P=rg(5).map(i=>rg(5).map(j=>0));for(let [q,v,d]of row)for(let [a,b]of pair(q,v))for(let k=0;k<5;k++)if(a[k])for(let l=0;l<5;l++)if(b[l])P[k][l]+=d*a[k]*b[l];return P});
 for(let B of K){let [z,h,d,f]=ff.map(P=>P.reduce((s,u,i)=>s+u.reduce((t,a,j)=>a?t+a*B[i][j]:t,0),0));let values=[(a[i]+c[j])*z-100*h,(P[i]+6*(a[i]+c[i]+c[j]))*z-100*(5*h+5*d+f)];values.map((x,k)=>best[k]=Math.min(x,best[k]));}
 }
 }
 U.push([i,j,best]);
 }
 return U;
}
console.log(engine(false).filter(([i,j])=>i<4&&j<4||i==2&&j==4));

```

## Independent review and source alignment

Independent review reconstructed all thirteen directed role-pair coefficient bounds, including the actual opposite pure inverse chord and the true first-edge cancellation against its own right-shell term. The proof uses a continuous ratio domain and fixed low-degree symbolic arithmetic, not a minimum over complete original window types. All genuine windows retain their own true mass and source seats.

The exact original scope of the pinned `models_w6.tsv` is the 480 keys with one actual 00, three actually mixed labels, and two actual pure labels on opposite wings. Its 145 originals outside the preceding explicit paper basis were documented in the old crosswalk but did not have a readily locatable proof body; this theorem provides an independently reviewable complete replacement. No additional old chronological increase is claimed. The 145 sorted original IDs have LF digest `72c77ef6a3c6f8fe87530bb8ef4dee4e05b01c16af6985f7253abd88f87317d0`.

```text
4832
4836
4839
4850
4854
4875
4876
4878
4882
4960
4962
4967
4969
4978
4980
4982
4984
4986
4989
4996
4998
5003
5005
5014
5016
5018
5020
5022
5025
5038
5042
5044
5046
5048
5050
5053
5078
5080
5082
5084
5086
5089
5096
5099
5130
5134
5136
5142
5145
5155
5158
5162
5164
5170
5173
5184
5188
5198
5200
5202
5204
5206
5209
5216
5219
5265
5266
5268
5272
5282
5284
5286
5288
5290
5293
5300
5303
6623
6652
6656
6659
6670
6674
6695
6696
6698
6702
7967
7968
7970
7971
7973
7975
7976
7978
7979
7981
7985
7986
7988
7996
7997
7999
8003
8014
8017
8021
8024
8032
8033
8035
8039
8060
8061
8063
8067
8968
8969
8971
8972
8974
8976
8977
8979
8980
8982
8986
8987
8989
8997
8998
9000
9004
9015
9018
9022
9025
9033
9034
9036
9040
9061
9062
9064
9068
```
