# D9宽4：A1/A2的真实首共同名前缀

这里只收原恰两根、较小真私侧为单名A1或两名A2的首共同名机制，不另立总账。所有支持、真实比较名、原窗与外词权都来自同一原偏序。有限核按结构化有限记；单个具体共同名守卫内全B内形，不等于整个尺寸。

<a id="a1-fixed-actual-prefix-ladder"></a>
## A1单名真实插位与固定连续先名阶梯（纸笔）

删单私名a，冻结完整真实 \(V=B\cup C\) 投影。令 \(R\) 为首个实际共名之前的B名数（不存在用真实末哨），\(T=R+1\)。因为所有C真等a，a的原合法恢复恰为真实前T个隙；b真首，故分母Z=T、\(N(a<b)=1\)。对原实名H，在V的真秩为r，则 \(N(a<H)=\min(T,r)\)。对此原投影集合求和不把恢复后各投影等权。若B的真前缀由逐次唯一极小得到固定原实名 \(b=c_1,\dots,c_m\)，则每词 \(N(a<c_j)=\min(T,j)\)：若首真C在第j个B名之前，所有合法a当然早于 \(c_j\)；否则 \(c_j\) 的真实V秩恰j。写 \(P_j=\mathbb E\min(T,j)/\mathbb ET\)，此处均值在删a后的等权真投影中。若 \(P_1\ge1/3\) 则原根对够（\(T\ge2\)）。否则全原多级相邻增量不超 \(P_1<1/3\)。只要末固定 \(P_m\ge1/3\)，取整原律首个达到1/3者就不超2/3。一个足够的真实长度守卫是 \(m\ge\lceil (|B|+1)/3\rceil\)，由 \(T\le |B|+1\) 得 \(\min(T,m)\ge mT/(|B|+1)\)。因此B3..5有固定原唯一第二者全，无需共同部守卫；B6..8要固定前三，B9要固定前四（或只核末票足够）。不是任意多头门。

<a id="a2-fixed-true-two-slot"></a>
## A2二链同原真实槽（原唯一B第二定理仍签）

真A固定 \(a<\alpha\)。仍冻真实 \(V=B\cup C\)；令R为首真共名之前的真实V名数，S为首真等α的共名之前的真实V名数，两者缺即分别用真末哨。真实两隙 \(0\le i\le R,\ i\le j\le S\)，同隙只有 \(a<\alpha\) 次序。不把首真任意共同名误作首α后继。原 \(Z=(R+1)(S+1)-R(R+1)/2,\ N(a<b)=S+1\)。对H的真实V秩r，\(N(a<H)\) 把第一帽R换为 \(\min(R,r-1)\)；\(N(\alpha<H)\) 则把第二帽S换为 \(\min(S,r-1)\) 并对真合法第一帽求同一式。[既有真唯一B次极小原定理](https://github.com/YinzhuCheng/one-third-two-thirds/blob/01cdf38477b4c74000526eefdac579d39a5dd68b/research/d9/D9_LOCAL_WINDOW_NOTES_04_06_2026-12-16.md#L12891-L12913)对任真实 \(|B|\ge2\) 给固定双根或a/真第二至少10/29，不额外限制B内部。相反，[两真第二反控](https://github.com/YinzhuCheng/one-third-two-thirds/blob/01cdf38477b4c74000526eefdac579d39a5dd68b/research/d9/D9_LOCAL_WINDOW_NOTES_04_06_2026-12-16.md#L13025-L13035)显示甚至根、a/两真头、两头四个固定候选可以一起失。此处只记原槽，不把唯一第二结论偷迁到多头。

<a id="a1-b4-unique-common-minimum"></a>
## A1/B4且C有唯一实际极小w：全五裸三点形（结构化有限）

C唯一真极小w时，w在每个原真实C内词均为同一名且首发。固定整个真实C词，对每真B私名 \(v\) 令 \(d_v\) 为首个实际等v的共名之前的真实C个数（无后继用真实末哨）。这些截帽沿真实B祖边不减，\(d_b=0\)，且 \(d_v\le8-\#\{u\in B:u\parallel v\}\)（每个合法最早C前名及a都真漏v）。固定B的任一真实内词，每一B私名落在一个实际C隙，弱增且各受真实 \(d_v\) 约束。根b隙0；a只插第一隙，合法孔为该隙的B私名数+1。恢复出的原前后关系按同一真实完整词计数。w的真实祖集在六名核恰a、b和所有实际\(d_v=0\)者。遍历合法非降截帽可含范围外假想多余组合，但不删真截帽；不同真实C词按其原合法恢复重数合账。

若无平衡对，原强关系在六固定真实名上给一条严格全序（假定三环则三概率和大于2，违反逐词上界），延伸原比较且 \(b<a\)（原根反方向最多1/2）。按这一固定全局候选序定各原强向，在每个同真实w祖集的截帽纤维取一组**同样**非负整数价格。下面先生成原字数、仅在候选强序生成时添加 \(b<a\)，不向原计数加这条假设关系；浮点迭代仅提出整数成本，每个价的原 \(3N-2Z\) 严格用BigInt回验。五个裸B三点形分别有343/252/268/204/165行真实截帽控、294/120/74/68/30个候选强序控，均全通过。未使用额外的宽筛，故真W4窗口全被保留。任意C真尾内形保留，非唯一共极小w没有被此证明覆盖。

```js
function validate(){
 const shapes=[[0,0,0],[0,0,1],[0,0,3],[0,1,1],[0,1,3]];
 const shapesOut=[];
 function extensions(D){
  const n=D.length, words=[];
  const gen=(mask,w)=>{if(w.length===n){words.push(w);return;}
   for(let i=0;i<n;i++)if(!(mask>>i&1)&&(D[i]&mask)===D[i])gen(mask|(1<<i),[...w,i]);};
  gen(0,[]);return words;
 }
 function certify(S,norm){
  const m=S[0].length, v=Array(m).fill(1/m);
  const tryCoefficients=vec=>vec.some(Boolean)&&S.every(r=>r.reduce((s,z,j)=>s+z*vec[j],0)<=0);
  const scores=S.map((x,i)=>x.map(z=>z/norm[i]));
  for(let k=0;k<2500;k++){
   let arg=0, hi=-Infinity;
   for(let i=0;i<S.length;i++){let q=0;for(let j=0;j<m;j++)q+=scores[i][j]*v[j];if(q>hi){hi=q;arg=i;}}
   if(hi < -0.00001)for(const den of [1e4,1e5,1e6]){
    const vec=v.map(z=>Math.round(den*z));if(tryCoefficients(vec))return vec;
   }
   for(let j=0;j<m;j++)v[j]*=Math.exp(-0.3*scores[arg][j]/Math.sqrt(k+5));
   const s=v.reduce((a,b)=>a+b,0);for(let j=0;j<m;j++)v[j]/=s;
  }
  for(let i=0;i<m;i++)for(let j=i;j<m;j++)for(let u=1;u<=8;u++)for(let v=0;v<=8;v++){
   const c=Array(m).fill(0);c[i]+=u;c[j]+=v;if(tryCoefficients(c))return c;
  }
  throw Error("unverified exact chamber");
 }
 for(const native of shapes){
  const B=[0,...native.map(x=>1|(x<<1))];
  const nativeWords=extensions(B), limit=B.map((x,i)=>8-B.filter((y,j)=>j!==i&&!(x>>j&1)&&!(y>>i&1)).length);
  const pools=new Map();
  function fillDeadline(d){
   if(d.length!==B.length){
    const i=d.length;let lo=0;for(let j=0;j<i;j++)if(B[i]>>j&1)lo=Math.max(lo,d[j]);
    for(let k=lo;k<=limit[i];k++)fillDeadline([...d,k]); return;
   }
   const W=1+d.reduce((s,v,i)=>s+(v===0?2<<i:0),0);
   if(!pools.has(W))pools.set(W,[]);
   const row={Z:0,N:Array(36).fill(0)};
   for(const b of nativeWords){
    function gaps(idx,g,j){
     if(idx===4){
      for(let i=0;i<=j;i++){
       const w=b.map(v=>v+1);w.splice(i,0,0);w.splice(j+1,0,5);row.Z++;
       for(let p=0;p<w.length;p++)for(let q=p+1;q<w.length;q++)row.N[6*w[p]+w[q]]++;
      }return;
     }
     for(let v=g;v<=d[b[idx]];v++)gaps(idx+1,v,j+(v===0));
    }
    gaps(1,0,1);
   }
   pools.get(W).push(row);
  }
  fillDeadline([0]);
  const out=[];
  for(const [W,raw] of [...pools].sort((a,b)=>a[0]-b[0])){
   const D=[0,...B.map(z=>z<<1),W], Dstrong=[...D];Dstrong[0]|=2;
   const orders=extensions(Dstrong);let checked=0;
   for(const w of orders){
    const pairs=[];for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++){
     const a=w[i],b=w[j];if(!(D[b]>>a&1)&&!(D[a]>>b&1))pairs.push(6*a+b);
    }
    const S=raw.map(x=>pairs.map(p=>3*x.N[p]-2*x.Z));const v=certify(S,raw.map(x=>x.Z));
    if(S.some(x=>x.reduce((sum,z,j)=>sum+BigInt(z)*BigInt(v[j]),0n)>0n))throw Error("unsigned integer");
    checked++;
   }
   out.push({id:String(W),rows:raw.length,orders:checked,fail:0});
  }
  shapesOut.push({d0:native,out});
 }
 return shapesOut;
}

console.log(JSON.stringify(validate()));
```


<a id="a1-common-ancestor-ideal-transfer"></a>
## A1真公共前驱理想的原秩转移（纸笔，任意宽和度）

设A只有真实私名a，B有m个实际私名。取含b的真实B下理想D，\(r=|D|\)，假定**每一枚实际共同名都真等D全体**（共同部空时自动）。对固定实际实名 \(u\in D\)，令 \(K_D\) 是原均匀线扩张D投影中u的真实秩。则
\[
\frac{\mathbb E K_D}{m+1}\ \le\ \Pr(a<u)\ \le\frac{\mathbb E K_D}{r+1}.
\]
固定真实首共名及其之后的完全实名后缀（无共空哨），固定真实D内词与仍在首共前的其余B私名I的内词。D下理想排除I到D的祖边，所有真实D→I要求恰为I的弱增D隙坐标下限。每个合法D/I内词同有 \(r+|I|+1\) 个a合法孔。在自由弱隙的均匀有限分布格上，保真坐标下限是递增事件，先于D第k实名的I个数是递减统计，故FKG后其期望至多自由的 \(|I|k/(r+1)\)（自由 \(r+1\) 隙的均匀组成可交换）。以同一实际权比较，原 \(a<u\) 至多 \((k+|I|k/(r+1))/(r+|I|+1)=k/(r+1)\)。另一方面逐原合并实际B前缀秩≥k且可用a孔不超过m+1。按真实恢复数合回原律，不对不同D词强行等权。

若D已有原平衡对即止；否则其全原真实强向因三环不可能而给D的一个严格强序。令固定u的强序秩为i，并分别记它在D的真实严格祖与后继数 \(A_D,S_D\)。真实比较取1/0，其它强向按2/3界逐项相加，
\[
(2i+1+A_D)/3\le\mathbb E K_D\le(r+2i-S_D)/3.
\]
若 \(2i+A_D\ge m,\ 2i-S_D\le r+2\)，同一个原实名u即与a平衡；不依冻词择名。特别是偶数 \(m\ge4,r\ge m-2\)，或奇数 \(m\ge5,r\ge m-3\)，取 \(i=\lceil(m-1)/2\rceil\)；\(i\ge2\) 保真实b祖、该i在D中存在，两个条件随即成立。这是真每共名守卫，不从「对每个C分别有同数目的祖」偷换共同的D，不增加原尺寸整桶。
