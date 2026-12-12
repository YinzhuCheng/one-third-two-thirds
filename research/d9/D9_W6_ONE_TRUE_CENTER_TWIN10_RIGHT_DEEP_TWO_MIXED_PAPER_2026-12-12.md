# 宽六：真 00、左双 10、右纯深 2–4、两枚真混窗

**范围和结论。** 真实名窗为 \(C=00\)、两枚不同标签但同为 \(X=10\) 的左纯窗、真 \(R\in\{02,03,04\}\)，和两枚任意真实混窗 \(M,N\)（各自有正左右端深、总深度至多 4）。保留真实同隙阶乘、所有六个窗长和任意一个事先固定的原实名路径，按原权 \((5,6,6,6,5)\) 评分。物理镜像时反转同一原路径。统一有
\[
H\le\frac{653}{100}Z,\qquad 28Z-3H\ge\frac{841}{100}Z.
\]
不使用 D9 重数以外的筛选，事实上下列积分不等式也容许重数放宽。真 \(00\) 迫外序分离，所以覆盖全部真实非空切口。这里不记任何来源数。

## 1. 同一真 Gamma 权和两种右端几何

分离道按隙取独立指数长度，单项式的 Gamma 积分恰恢复实际阶乘，\(14!\) 是共同尺度。记 \(c\) 为中央，\(x,y\) 为最近的左、右隙，\(u\) 为左第二、三隙总长，\(v\) 为右第二、三隙总长，\(w\) 为右第四隙。所有实际窗的左深至多三（纯左明确为 10），故左第四隙无人使用，积分为一。真 C 的因子 \(c\) 吸收后，\((c,x,y,u,v,w)\) 的 Gamma 形状为 \((2,1,1,2,2,1)\)。

给定组成 \(u,v\) 的内部比例，它们的总长律不变。两个 X 仍各自贡献 \(\ell_X=c+x\)；每个混窗取实际左右壳
\[
L_i=x+\alpha_i u,\qquad R_i=y+\beta_i v,\qquad 0\le\alpha_i,\beta_i\le1.
\]
这里不假定满深与浅深有相同实际端点。对真右纯窗只有两种域：
\[
\begin{array}{ll}
\text{短域 }(02,03): & L_R=0,\ R_R=y+\beta_Rv,\quad 0\le\beta_R\le1;\\
\text{长域 }(04): & L_R=0,\ R_R=y+v+w.
\end{array}
\]
实际 \(02\) 仅取右第二隙，实际 \(03\) 取两隙全长，\(04\) 另有真实独占右第四隙；任何混窗都不占该独占隙。允许短域的比例连续放宽，证明按固定比例成立再依原 Dirichlet 比例加权。长域内比较 \(R\) 与真混时，右共壳取混窗壳长而不是裁改 \(R\)。

## 2. 一张真端价表

取 \(D_i=M_{iC}\)，\(E_{ij}=M_{ij}-D_i+D_j,\ F_{ij}=5M_{ij}+6D_j,\ G_{ij}=5M_{ij}-6D_i\)。对实际的两个非 C 比较标签，用同一份剩余三窗长积作乘子，令 \(z=\ell_i\ell_j,\ d=(L_i-R_i)\ell_j,\ d'=(L_j-R_j)\ell_i\)，则归属于 \(E\) 的核为
\[
 e=\min(L_i,L_j)(L_i-L_j)+\min(R_i,R_j)(R_j-R_i)+R_iL_j-L_iR_j.
\]
这来自真共壳实名换位与两翼有向面积。首尾核分别是 \(5e+5d+d'\) 及 \(5e-d-5d'\)；跨翼与两个势的符号都不单独估计。比较真 C 时 \(E=0\)，相同公式中的额外 \(c\) 除掉一次，因为实际 C 已在形状 2 中，余因子是另四个非 C 实名窗长。两个 X 比较为零，但两枚 X 从未在余因子或路径配额中合名。

下列价格单位为 \(Z/100\)：
\[
\begin{array}{c|rrrr}
\text{角色} & a_i & b_i & P_i & Q_i\\\hline
X \text{（每枚）}&0&8&105&-120\\
R&12&0&-160&200\\
M,N\text{（每枚）}&7&8&95&55\\
C&0&0&0&0
\end{array}
\]
在同一真权下逐实际有向边有
\[
100E_{ij}\le(a_i+b_j)Z,\quad
100F_{ij}\le[P_i+6(a_i+b_i+b_j)]Z,\quad
100G_{ij}\le[Q_j+6(a_j+b_j+a_i)]Z.
\]
具体局部系数见下节。令任意原路径为 \(s\to v\to\dots\to u\to t\)。三内边各使用一个真实行、一个真实列，少用真实 \(a_u,b_v\)；真实末边和首边分别恢复这两个价格恰一次。势差望远镜变成 \(F_{sv}+6\sum_{\rm 内边}E+G_{ut}\)，故
\[
100H/Z\le6(2\cdot8+12+2\cdot15)+P_s+Q_t\le348+105+200=653.
\]

## 3. 连续域局部二次系数

将不参加比较的每一实名余窗长，写成它的两／四个仿射角长的凸组合；真实基长 \(c+x\)、\(c+y\) 或 \(c+x+y\) 始终保留。两个比较标签的左右比例按真实共壳所需的大小关系分有序三角，只有一个自由比例时用一维段，没有自由比例时取点。长右域的 \(R\) 右壳本来就支配两枚真混，无需额外可调参数。在这些域，比较核是每翼各二次的多项式；余因子仅按其角长选择次数合并，所有凸重均非负。

以下给可直接用纸笔复核的系数公式。设 \(f(l,r)\) 是一个已合并的真边松弛函数，左（右）顶点选择为 \(l,l'\)（\(r,r'\)），中点记 \(\bar l,\bar r\)。对应四倍 Bernstein 张量系数为
\[
16f(\bar l,\bar r)
-4\!\sum_{v\in(l,l')}f(v,\bar r)
-4\!\sum_{w\in(r,r')}f(\bar l,w)
+\sum_{v\in(l,l'),\,w\in(r,r')} f(v,w),
\]
重复顶点按次计。此式即对每一翼用 \(2f(\mathrm{中点})-(f(\mathrm{第一端})+f(\mathrm{第二端}))/2\) 反解二次交项。用场中 \(\Gamma\) 形状的升阶乘积分每个长积；比较真 C 时先去一次对应的 \(c\)。下表是两个右真几何域统一的四倍系数下界，保持 \(E,F,G\) 各自的整笔余量：

| 实名方向 | 内价 | 首价 | 尾价 |
|---|---:|---:|---:|
| X→X | 93184 | 459648 | 1042944 |
| X→R | 89600 | 930944 | 2416512 |
| X→M | 150784 | 1010048 | 1983200 |
| X→C | 0 | 131488 | 313600 |
| R→X | 62720 | 116480 | 158400 |
| R→M | 23040 | 51200 | 55680 |
| R→C | 139776 | 318976 | 400512 |
| M→X | 7520 | 231904 | 603200 |
| M→R | 145536 | 1973600 | 1332896 |
| M→M | 174720 | 1205120 | 1207680 |
| M→C | 81536 | 981600 | 371520 |
| C→X | 93184 | 245504 | 729344 |
| C→R | 0 | 268800 | 173952 |
| C→M | 93184 | 356480 | 911200 |

X→X 和 M→M 分别指确实不同的实名。零恰是其定价为零的真中央边。这里只在一个连续域对两标签的局部二次多项式取其固定张量系数，未对原窗型、切口或路径签名取最小值。数据可按上式复算；下面是整数直译，仅中点系数的末项除以 4，四个角值都预乘 4，因此始终为整数。

```js
const audit=(() => {
const role=[0,0,1,2,2,3],cases=[[0,1],[0,2],[0,3],[0,5],[2,0],[2,3],[2,5],[3,0],[3,2],[3,4],[3,5],[5,0],[5,2],[5,3]],sh=[1,8,64,512,4096,32768],shape=[2,1,1,2,2,1];
const ex=k=>{let out=1;for(let d=0;d<6;d++)for(let j=0;j<Math.floor(k/sh[d])%8;j++)out*=shape[d]+j;return out};
const mul=(A,B)=>{let r=new Map;for(let [a,v]of A)for(let[b,w]of B)r.set(a+b,(r.get(a+b)??0)+v*w);return r};
const gen=(p,l,r,k=1,far=0)=>{let L=p===0?[[8,k]]:p===2?[[8,k],[512,l]]:[],R=p===1?[[64,k],[4096,far?k:r],[32768,far?k:0]]:p===2?[[64,k],[4096,r]]:[];return {L,R,W:[[1,k],...L,...R]}};
const series=(i,j,h,far)=>{let has=p=>h===0?p===2:p===2||p===1&&!far;
let p=has(i),q=has(j);return p&&q?[[[0,0],[0,1],[1,1]],[[0,0],[1,0],[1,1]]]:p?[[[0,0],[1,0]]]:q?[[[0,0],[0,1]]]:[[[0,0]]];};
function calc(far){
let mats=Array.from({length:3},()=>Array.from({length:4},()=>Array(4).fill(-100000))), witnesses=[];
for(let[ii,jj]of cases){
let i=role[ii],j=role[jj],C=i===3||j===3,best=[Infinity,Infinity,Infinity], ww=[null,null,null];
let specs=[new Map([[0,1]])];
for(let p of role.filter((p,k)=>p!==3&&k!==ii&&k!==jj)){
let opts=(p===2?[0,1]:[0]).flatMap(l=>(p===2||p===1&&!far?[0,1]:[0]).map(r=>gen(p,l,r,1,far).W));
specs=specs.flatMap(f=>opts.map(g=>mul(f,g)));
}
for(let LL of series(i,j,0,far))for(let RR of series(i,j,1,far))for(let g of specs){
const memo=new Map;
function ev(a,b,c,d){
let l=LL[a].map((v,k)=>v+LL[b][k]),r=RR[c].map((v,k)=>v+RR[d][k]),key=[...l,...r].join();if(memo.has(key))return memo.get(key);
let A=gen(i,l[0],r[0],2,far),B=gen(j,l[1],r[1],2,far);
const I=(X,Y)=>{let z=0;for(let[k,v]of X)if(v)for(let[l,w]of Y)if(w)for(let[e,n]of g)if(n)z+=n*v*w*ex(k+l+e-Number(C));return z};
let L=!(A.L.length&&B.L.length)?[]:l[0]<=l[1]?A.L:B.L;
let R=!(A.R.length&&B.R.length)?[]:far&&i===1?B.R:far&&j===1?A.R:r[0]<=r[1]?A.R:B.R;
let z=I(A.W,B.W),h=I(L,A.L)-I(L,B.L)+I(R,B.R)-I(R,A.R)+I(A.R,B.L)-I(A.L,B.R),u=I(A.L,B.W)-I(A.R,B.W),v=I(A.W,B.L)-I(A.W,B.R);
let val=[z,100*h,100*(5*h+5*u+v),100*(5*h-u-5*v)];memo.set(key,val);return val;}
for(let a=0;a<LL.length;a++)for(let b=a;b<LL.length;b++)for(let c=0;c<RR.length;c++)for(let d=c;d<RR.length;d++){
let X=ev(a,b,c,d),Y=[ev(a,a,c,d),ev(b,b,c,d),ev(a,b,c,c),ev(a,b,d,d)],V=[ev(a,a,c,c),ev(b,b,c,c),ev(a,a,d,d),ev(b,b,d,d)];
let rs=[0,1,2,3].map(k=>4*X[k]-Y.reduce((s,x)=>s+x[k],0)+V.reduce((s,x)=>s+x[k],0)/4);
for(let k=0;k<3;k++){let a=[0,12,7,0],b=[8,0,8,0],P=[105,-160,95,0],Q=[-120,200,55,0],cap=[a[i]+b[j],P[i]+6*(a[i]+b[i]+b[j]),Q[j]+6*(a[j]+b[j]+a[i])][k];let r=cap*rs[0]-rs[k+1];if(r<best[k]){best[k]=r;ww[k]=rs}}
}}
for(let k=0;k<3;k++)mats[k][i][j]=Math.ceil(best[k]); witnesses.push([i,j,ww]);}
return {mats,witnesses};}
return {calc};
})();
console.log([audit.calc(0).mats,audit.calc(1).mats]);
```

## Independent review and source alignment

Independent review reproduced the two right-window regimes and the directed quadratic Bernstein coefficient bounds for all fourteen local relation types over the named continuous domains. These are symbolic moment checks, not signs over complete original window profiles. The exclusive right 04 gap and the source labels of both actual 10s are preserved; the fixed actual endpoint budget gives at least (8.41Z) reserve.

After subtracting the previous explicitly certified paper basis, the pinned original source contains exactly 70 cases with two mixed labels. They all have one true 00, two actual 10 labels, and the opposite real pure depth in 2,3,4. The source split is 2/34/34 by the opposite depth. These new-to-basis keys have sorted decimal LF digest `fb8efae8d051f2c47949a5f0435fdf00900ca77885ea0dea7d456aba2d5f6291`.

```text
3470
3472
3477
3479
3488
3490
3492
3494
3496
3499
3506
3508
3513
3515
3524
3526
3528
3530
3532
3535
3548
3552
3554
3556
3558
3560
3563
3588
3590
3592
3594
3596
3599
3606
3609
6578
7922
7923
7925
7926
7928
7930
7931
7933
7934
7936
7940
7941
7943
7951
7952
7954
7958
8923
8924
8926
8927
8929
8931
8932
8934
8935
8937
8941
8942
8944
8952
8953
8955
8959
```
