# D9宽4｜A3真链/B6原强序整数证据附录

本附录只向下展开[同一真实(3,6)入口](../README.md#w4-a3-b6-shapes)的技术数据，不设独立覆盖总账。先前三批及另外几批的冻结正文原锚均保留；从B6第六批开始，完整原向量录在本附录。所有数是实际祖/帽结构的有限价，不是历史P证书或全宽解析率。

<a id="a3-b6-duals-06-07"></a>
## 第六与第七批：六个真实双头形

严格祖掩码按实际角色p,q,t,u,v。每矩阵条目 `[B真序零基字符串,c孔,x孔,26个空格分隔的精确36进制整数,该行真实最大原有号值]`。原真B序（真的P内形）与真c<x弱孔决定哪个固定全原强序。26列依次为b<a、按该行**实际B序**的十真实B对、a/c/x分别按同一实际B序的五对，各为原(3N-2Z)，c/x的方向按此行物理真强序。写下的全是非负非零向量，且所有新的真帽对每行原点积严格负；原强序全部列严格正的反设即矛盾。如何生成真祖理想、真K（≤3）、反链筛、实际早截与原A孔，均以主目录同一数学入口为准；下面给独立可跑的复演。

|批|严格祖掩码|真非空帽|去重含空帽原矩|候选|精确最大|
|---|---|---:|---:|---:|---:|
|6|`0,0,1,1,2`|7038|1097|420|-998|
|6|`0,0,1,1,3`|5422|924|378|-998|
|6|`0,0,1,1,5`|6739|1121|315|-998|
|7|`0,0,1,5,15`|5673|1621|84|-1000|
|7|`0,0,1,7,7`|3354|1829|126|-998|
|7|`0,0,1,7,15`|4537|1321|63|-998|

真正B头数恰二的允许形共26类；这两批补完最后六形，早先各批不得重新入账。真实a,b根比较的原全域逆根界、a/真B头的原先向下界是在主目录的数学前件，不是附录以有限样本猜出。

<details>
<summary>独立精确复演（展开）</summary>

以下JavaScript只读实际偏序祖关系与真实帽。将本Markdown的原文本传给 `verify(note)`，返回[非空真帽数,含零截压缩量数,真候选数,最大点积]；任何真候选缺失、系数格式错、原最大不符均报错。位算用于有限真实名，原计数很小，所有乘向量与点积在BigInt内。

```js
const generate=(D,guard=(a)=>true)=>{let n=5,sub=(s,t)=>(s&t)===s, ideals=Array.from({length:32},(_,i)=>i).filter(I=>D.every((d,i)=>!(I>>i&1)||sub(d,I))),bud=D.map((d,i)=>6-D.reduce((a,e,j)=>a+(i!==j&&!(d>>j&1)&&!(e>>i&1)),0)),rows=new Set(),raw=0;
let empty=[1,0,...Array(25).fill(1),...Array(15).fill(1)];rows.add(empty.join());
const ant=ideals.slice(0,0);for(let b=0;b<32;b++){if(D.every((d,i)=>!(b>>i&1)||!(d&b)))ant.push(b);}for(let k=0;k<=3;k++){let word=[];function gen(){if(word.length<k){for(let a of ideals){if(!guard(a)||bud.some((b,i)=>!(a>>i&1)&&word.filter(x=>!(x>>i&1)).length>=b))continue;word.push(a);gen();word.pop();}return;}
for(let w=0;w<(1<<k);w++){let U=0,t=0,ok=true;for(let j=0;j<k;j++)if(w>>j&1){U|=word[j];t++;for(let i=0;i<j;i++)if((w>>i&1)&&sub(word[i],word[j]))ok=false;}if(ok&&ant.some(a=>!(a&U)&&t+a.toString(2).replace(/0/g,"").length>=4))return;}for(let F of ideals){if(word.some(w=>!sub(w,F)))continue;for(let H=0;H<=k;H++){let Z=0,R=0,Y=Array(40).fill(0),V=[0],x=1+k+D.reduce((a,b,j)=>a+(F>>j&1),0);
function tapes(I,g){if(I===F&&g===k){let h0=k?V.indexOf(6):x,h1=H<k?V.indexOf(6+H):x,at=Array.from({length:5},(_,j)=>V.indexOf(j+1));let z=0;for(let i=0;i<=h0;i++)for(let j=i;j<=h1;j++)for(let l=j;l<=x;l++){Z++;z++;R+=i===0;for(let p=0;p<5;p++){let v=at[p];Y[25+p]+=(v<0||i<=v);Y[30+p]+=(v<0||j<=v);Y[35+p]+=(v<0||l<=v);}}for(let p=0;p<5;p++)for(let q=0;q<5;q++){if(at[p]<0?(at[q]<0):(at[q]<0||at[p]<at[q]))Y[p*5+q]+=z;}return;}for(let j=0;j<n;j++)if(F>>j&1&&!(I>>j&1)&&sub(D[j],I)){V.push(j+1);tapes(I|1<<j,g);V.pop();}if(g<k&&sub(word[g],I)){V.push(6+g);tapes(I,g+1);V.pop();}}
tapes(0,0);if(Z){rows.add([Z,Z-R,...Y].join());raw++;}}}}
gen();}
return [raw,[...rows].map(y=>y.split(',').map(Number))];};
function verify(note) {
const cases=JSON.parse(note.split('\n```json\n').at(-1).split('\n```')[0]), maxima=[];
const dec=v=>[...v].reduce((a,b)=>36n*a+BigInt(parseInt(b,36)),0n);
for (const {p,n,chambers} of cases) {
 const [owners,rows]=generate(p); if(owners!==n)throw Error('owner count');
 let Bwords=0; function rec(I){if(I===31){Bwords++;return;}for(let j=0;j<5;j++)if(!(I>>j&1)&&!(p[j]&~I))rec(I|1<<j);}rec(0);
 if(chambers.length!==Bwords*21)throw Error('chamber completeness');
 const seen=new Set();let top=null;
 for(const [pword,i,j,encoded,expect] of chambers){
  const key=pword+':'+i+':'+j,B=[...pword].map(Number),w=encoded.split(' ').map(dec);
  if(seen.has(key)||i<0||j<i||j>5||B.length!==5||new Set(B).size!==5||B.some((b,k)=>b<0||b>4||B.slice(k+1).some(z=>p[b]>>z&1))||w.length!==26||!w.some(x=>x>0n)||w.some(x=>x<0n))throw Error(key);seen.add(key);
  const cols=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)cols.push([5*B[a]+B[b],1]);for(let a=0;a<3;a++)for(let b=0;b<5;b++)cols.push([25+5*a+B[b],a===0||b>=(a===1?i:j)?1:-1]);
  let max=null;for(const [Z,N,...m] of rows){let sum=w[0]*BigInt(3*N-2*Z);for(let q=0;q<25;q++){let [r,sign]=cols[q],N=sign===1?m[r]:Z-m[r];sum+=w[q+1]*BigInt(3*N-2*Z);}if(max===null||sum>max)max=sum;}
  if(max!==BigInt(expect)||max>0n)throw Error(key+' clearance');if(top===null||top<max)top=max;
 }
 maxima.push([owners,rows.length,chambers.length,String(top)]);
}
return maxima;
}
```

</details>

<details>
<summary>精确原向量数据（1386行，展开可复演）</summary>

```json
[
  {"p":[0,0,1,1,2],"n":7038,"chambers":[
    ["01234",0,0,"3b34f psod b18g 9b0d 0 61vh 0 0 0 0 3omi 734t 0 0 0 0 wade 0 0 0 0 0 0 0 0 0",-73983],
    ["01234",0,1,"3t3na f1bs 0 0 0 ie1g 0 0 8v1l 0 2obz cydz 0 0 0 0 dsqt 5iiy 0 0 0 0 0 0 0 0",-9189794],
    ["01234",0,2,"2uhno k0dv iov 0 kob1 eud 1u3r 0 0 0 1z 0 0 0 c14q 0 143f0 4pni wal 0 0 5utg 21z 4qn2 0 0",-5173037],
    ["01234",0,3,"2midl iey7 0 0 0 0 0 0 3tfo 0 izc 0 0 0 0 0 lwef uxcy 0 0 0 0 173bh 0 0 1586",-9259970],
    ["01234",0,4,"2qwlp c352 0 0 0 7f1n 0 0 0 0 0 0 0 0 9w26 0 14bum 6e9u 0 0 rmvh 8fgl 38qr 0 0 0",-5477374],
    ["01234",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["01234",1,1,"413z4 0 146e 0 25hb 2q76 40x9 0 2e7c 1hza 8pj sg5d 0 0 0 0 1w44 evrg 55g2 0 0 iwb 9yc 11sm 0 2ua6",-73923],
    ["01234",1,2,"3etda ql0 0 17bz 3h3p yr0 2cyw 0 hpw it2 6yl tu9y 0 5odc 8s5 0 0 rtuj 6ew 751 0 0 f24r 1mua wnh 0",-330114],
    ["01234",1,3,"4lali 3av6 0 0 12rz 21l9 dc0 0 nmc 18y4 3pld 2j7g 0 0 0 i1k 0 dhj4 bzhs 0 0 0 0 0 84g7 0",-74020],
    ["01234",1,4,"37ux8 0 0 0 7tb1 4x4v 4cvq 0 0 8ci mqb zlqb 0 0 0 0 vqm qf3q 107i 3mdl tr 0 bw5x 8t 12c0 0",-448323],
    ["01234",1,5,"30rbb 13g3 0 5jnc ouy c0w9 c4jf 0 1sak 6l9 ff3 ne7w 0 apf 0 0 0 vhp3 qhc 0 52qw 0 7x6e 3yl 1rxm w4e",-240051],
    ["01234",2,2,"v6oo 17f28 0 0 1vup 0 0 0 trm 120r 0 1scgu 0 0 0 0 0 1ugcq 0 0 28x1 0 0 2wx8 0 0",-3666471],
    ["01234",2,3,"2408q 16tow 0 0 0 1k1p 7nd 0 13dn 0 1tj 1vubh 2g81 0 0 0 0 hlb8 2wa0 0 c3s 0 0 1gzg 0 0",-9995],
    ["01234",2,4,"1b14h 14dov 0 0 0 1teh 0 0 aitn 0 0 y7d3 0 0 0 0 0 je0c y3f0 0 0 0 0 imxo 89a9 0",-3061166],
    ["01234",2,5,"1tobf o8a3 0 0 0 0 0 0 4ebg 0 a5p6 1jj1p 0 0 3pq 0 0 nq2w a177 4xbw 0 0 0 6fv9 40rl 53fg",-4690655],
    ["01234",3,3,"1y6yi pfu5 0 0 0 e2tr 0 0 q9c 0 9sp 1xfvf 0 0 0 0 a21v 98a9 aydh 0 4a3 0 1xuh 0 18kj n3a",-4329284],
    ["01234",3,4,"1usqi u1b6 1vd0 0 0 e5aj 0 0 iwj z0b 0 1v67g 0 0 0 0 27n9 hiup a2ol 0 0 0 0 0 1k92 1fss",-3740847],
    ["01234",3,5,"1qhe8 mdq3 ld0 0 0 alk3 0 0 841 0 32es 1ghhp 0 0 0 0 0 9eh5 cvny sjcz 0 0 0 0 a2dt 1m41",-329625],
    ["01234",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-2281591],
    ["01234",4,5,"39ez3 492b 0 0 0 0 0 0 0 0 0 15s73 0 0 0 0 0 0 12nkb 1g1y 7tva 0 0 0 0 2ux0",-12451824],
    ["01234",5,5,"2c6e0 b0po 4vwi 0 0 7yft 0 0 6spi aj4b 0 1d3q6 hii6 0 0 0 0 0 0 82a0 8ql1 0 1xva 3ltd 0 0",-4910228],
    ["01243",0,0,"3b34f psod b18g 9b0d 0 61vh 0 0 0 0 3omi 734t 0 0 0 0 wade 0 0 0 0 0 0 0 0 0",-6668334],
    ["01243",0,1,"2q6gz f05x 0 j05n 0 2lem 0 2r4k 0 2iks 23w 6sf1 2f0r 0 9vq7 0 yrkj 0 3kpp 188n 0 d1c7 16pp 131b 3k7 5p6",-73728],
    ["01243",0,2,"34p7d c8c pmfz in2d 0 2ihu 0 2n88 0 106k q9b 0 0 0 0 0 wv97 bn2c 3g9q 26ck 0 0 0 0 0 0",-10008],
    ["01243",0,3,"2midl iey7 0 0 0 0 0 0 3tfo 0 izc 0 0 0 0 0 lwef uxcy 0 0 0 0 173bh 0 0 1586",-9259970],
    ["01243",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["01243",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["01243",1,1,"3wbei ctuk 0 ub0 0 1z2a 0 21m2 dr9 18x9 xkp 13k86 1p6o 0 0 17ix 0 0 0 1424 0 0 3k0l 3hp4 2fo0 p6o",-74012],
    ["01243",1,2,"3corb 0 5hf 0 0 0 0 1eki 91g ax1 0 p34z 0 0 0 0 0 udop 4yca 2xmf 21nr 2urf mg5o 0 0 tww",-522167],
    ["01243",1,3,"3jjzd 5ta 0 715s 0 513g 0 2ban m2n 19vr apl 12gkr 0 0 0 0 0 jxb6 22n3 33fk 0 0 4u4v 1jkw 4d1 0",-629691],
    ["01243",1,4,"3hbtg e67 579 1izb 0 6vaa 0 2rp1 5mnp 39qt 7h3 lic6 2q90 0 24tz 0 0 k0iw b6jf 0 0 0 2sii 7u0r 0 0",-74140],
    ["01243",1,5,"2wo7g 4d7r 0 4tig 0 6anx 0 aij 10xs 0 ycc 19cxc 0 0 0 0 0 orow 0 0 2ru4 0 fgyp 2n50 3rx sbo",-1777407],
    ["01243",2,2,"v6oo 17f28 0 0 1vup 0 0 0 trm 120r 0 1scgu 0 0 0 0 0 1ugcq 0 0 28x1 0 0 2wx8 0 0",-629736],
    ["01243",2,3,"2plbs wcwq 1w4e 0 0 15qy 0 0 44z 510z 0 1cypa 0 0 0 0 0 d5tl bivj 0 0 0 0 1zzv jdq 0",-330060],
    ["01243",2,4,"2gx4n uki4 0 0 0 1cmo 0 0 0 0 0 1y0e7 0 0 0 0 0 85q8 4jlj 3vly 0 0 1n13 2u1z 1pqp pmp",-530403],
    ["01243",2,5,"1tobf o8a3 0 0 0 0 0 0 4ebg 0 a5p6 1jj1p 0 0 3pq 0 0 nq2w a177 4xbw 0 0 0 6fv9 40rl 53fg",-4690655],
    ["01243",3,3,"1hg1i yhn8 2in9 0 4t4 0 0 0 0 phj 12um 1zcdj 0 0 0 0 0 17fr7 3nyn 0 0 0 0 0 3ih7 0",-4073624],
    ["01243",3,4,"21sok n92s 3rd 0 0 bvbi 0 0 0 0 dfc 1gjir ai0w 0 0 0 0 0 fnrq dybb 0 0 0 0 c4kt 5ks",-4218533],
    ["01243",3,5,"2ja2r irk9 2qv1 0 0 3t7d 0 0 0 1bmf 6vf3 1q2bz 0 0 0 0 0 4uz8 4abm 9u6r 0 0 0 0 kl5 7ww6",-5244297],
    ["01243",4,4,"1hlw4 64ny 0 0 0 1ec2 0 kp1 1u3we 0 0 yg4d acl3 0 0 0 14d2 201x 0 113ek 0 0 0 5ez 0 1cm7",-3153606],
    ["01243",4,5,"0 27wbu 9ojq 0 0 0 0 0 0 1hawe 0 0 0 0 0 0 0 0 0 1nvi3 0 0 cy0 0 0 b7tr",-998],
    ["01243",5,5,"0 0 0 0 0 0 0 0 0 3me4u chn3 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0",-1001],
    ["01324",0,0,"3b34f psod b18g 9b0d 0 61vh 0 0 0 0 3omi 734t 0 0 0 0 wade 0 0 0 0 0 0 0 0 0",-73983],
    ["01324",0,1,"3t3na f1bs 0 0 0 ie1g 0 0 8v1l 0 2obz cydz 0 0 0 0 dsqt 5iiy 0 0 0 0 0 0 0 0",-9189794],
    ["01324",0,2,"2uhno k0dv iov 0 kob1 eud 1u3r 0 0 0 1z 0 0 0 c14q 0 143f0 4pni wal 0 0 5utg 21z 4qn2 0 0",-5173037],
    ["01324",0,3,"2midl iey7 0 0 0 0 0 0 3tfo 0 izc 0 0 0 0 0 lwef uxcy 0 0 0 0 173bh 0 0 1586",-9259970],
    ["01324",0,4,"2qwlp c352 0 0 0 7f1n 0 0 0 0 0 0 0 0 9w26 0 14bum 6e9u 0 0 rmvh 8fgl 38qr 0 0 0",-5477374],
    ["01324",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["01324",1,1,"413z4 0 146e 0 25hb 2q76 40x9 0 2e7c 1hza 8pj sg5d 0 0 0 0 1w44 evrg 55g2 0 0 iwb 9yc 11sm 0 2ua6",-73923],
    ["01324",1,2,"3etda ql0 0 17bz 3h3p yr0 2cyw 0 hpw it2 6yl tu9y 0 5odc 8s5 0 0 rtuj 6ew 751 0 0 f24r 1mua wnh 0",-330114],
    ["01324",1,3,"4lali 3av6 0 0 12rz 21l9 dc0 0 nmc 18y4 3pld 2j7g 0 0 0 i1k 0 dhj4 bzhs 0 0 0 0 0 84g7 0",-74020],
    ["01324",1,4,"37ux8 0 0 0 7tb1 4x4v 4cvq 0 0 8ci mqb zlqb 0 0 0 0 vqm qf3q 107i 3mdl tr 0 bw5x 8t 12c0 0",-448323],
    ["01324",1,5,"30rbb 13g3 0 5jnc ouy c0w9 c4jf 0 1sak 6l9 ff3 ne7w 0 apf 0 0 0 vhp3 qhc 0 52qw 0 7x6e 3yl 1rxm w4e",-240051],
    ["01324",2,2,"2cm43 wyfg 0 0 1lw6 0 0 0 0 kd6 61m 1z2qh 0 0 0 0 0 kolt 0 0 0 0 0 1j4i 14qi 0",-4738317],
    ["01324",2,3,"2408q 16tow 0 0 0 1k1p 7nd 0 13dn 0 1tj 1vubh 2g81 0 0 0 0 hlb8 2wa0 0 c3s 0 0 1gzg 0 0",-9995],
    ["01324",2,4,"1b14h 14dov 0 0 0 1teh 0 0 aitn 0 0 y7d3 0 0 0 0 0 je0c y3f0 0 0 0 0 imxo 89a9 0",-3061166],
    ["01324",2,5,"1tobf o8a3 0 0 0 0 0 0 4ebg 0 a5p6 1jj1p 0 0 3pq 0 0 nq2w a177 4xbw 0 0 0 6fv9 40rl 53fg",-4690655],
    ["01324",3,3,"1hg1i yhn8 2in9 0 4t4 0 0 0 0 phj 12um 1zcdj 0 0 0 0 0 17fr7 3nyn 0 0 0 0 0 3ih7 0",-73987],
    ["01324",3,4,"1usqi u1b6 1vd0 0 0 e5aj 0 0 iwj z0b 0 1v67g 0 0 0 0 27n9 hiup a2ol 0 0 0 0 0 1k92 1fss",-3740847],
    ["01324",3,5,"1qhe8 mdq3 ld0 0 0 alk3 0 0 841 0 32es 1ghhp 0 0 0 0 0 9eh5 cvny sjcz 0 0 0 0 a2dt 1m41",-329625],
    ["01324",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-2281591],
    ["01324",4,5,"1uoz7 hhpg 8l37 0 0 0 3t13 0 6vsu 0 0 1k6co 0 0 0 0 0 5p8i 0 kj22 lk6a 0 0 0 0 6wmh",-3973066],
    ["01324",5,5,"2c6e0 b0po 4vwi 0 0 7yft 0 0 6spi aj4b 0 1d3q6 hii6 0 0 0 0 0 0 82a0 8ql1 0 1xva 3ltd 0 0",-4910228],
    ["01342",0,0,"3b34f psod b18g 9b0d 0 61vh 0 0 0 0 3omi 734t 0 0 0 0 wade 0 0 0 0 0 0 0 0 0",-6668334],
    ["01342",0,1,"2q6gz f05x 0 j05n 0 2lem 0 2r4k 0 2iks 23w 6sf1 2f0r 0 9vq7 0 yrkj 0 3kpp 188n 0 d1c7 16pp 131b 3k7 5p6",-73728],
    ["01342",0,2,"34p7d c8c pmfz in2d 0 2ihu 0 2n88 0 106k q9b 0 0 0 0 0 wv97 bn2c 3g9q 26ck 0 0 0 0 0 0",-10008],
    ["01342",0,3,"2midl iey7 0 0 0 0 0 0 3tfo 0 izc 0 0 0 0 0 lwef uxcy 0 0 0 0 173bh 0 0 1586",-9259970],
    ["01342",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["01342",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["01342",1,1,"3wbei ctuk 0 ub0 0 1z2a 0 21m2 dr9 18x9 xkp 13k86 1p6o 0 0 17ix 0 0 0 1424 0 0 3k0l 3hp4 2fo0 p6o",-74012],
    ["01342",1,2,"3corb 0 5hf 0 0 0 0 1eki 91g ax1 0 p34z 0 0 0 0 0 udop 4yca 2xmf 21nr 2urf mg5o 0 0 tww",-522167],
    ["01342",1,3,"3jjzd 5ta 0 715s 0 513g 0 2ban m2n 19vr apl 12gkr 0 0 0 0 0 jxb6 22n3 33fk 0 0 4u4v 1jkw 4d1 0",-629691],
    ["01342",1,4,"3hbtg e67 579 1izb 0 6vaa 0 2rp1 5mnp 39qt 7h3 lic6 2q90 0 24tz 0 0 k0iw b6jf 0 0 0 2sii 7u0r 0 0",-74140],
    ["01342",1,5,"2wo7g 4d7r 0 4tig 0 6anx 0 aij 10xs 0 ycc 19cxc 0 0 0 0 0 orow 0 0 2ru4 0 fgyp 2n50 3rx sbo",-1777407],
    ["01342",2,2,"v6oo 17f28 0 0 1vup 0 0 0 trm 120r 0 1scgu 0 0 0 0 0 1ugcq 0 0 28x1 0 0 2wx8 0 0",-629736],
    ["01342",2,3,"2wqpm rqpk 0 0 0 1xvn 0 dkg k85 0 4quy lgq1 0 0 0 0 0 9rkd s4qc 0 0 0 0 ac3f 2cdt 26lj",-329571],
    ["01342",2,4,"zcqq x10l 39i 0 0 30l 0 0 atrf 0 0 1e6a5 0 0 0 0 74oy jyvt x878 0 0 0 0 bcqk crsc bnz",-2118287],
    ["01342",2,5,"1tobf o8a3 0 0 0 0 0 0 4ebg 0 a5p6 1jj1p 0 0 3pq 0 0 nq2w a177 4xbw 0 0 0 6fv9 40rl 53fg",-4690655],
    ["01342",3,3,"1hg1i yhn8 2in9 0 4t4 0 0 0 0 phj 12um 1zcdj 0 0 0 0 0 17fr7 3nyn 0 0 0 0 0 3ih7 0",-4073624],
    ["01342",3,4,"1uueo pbp0 0 0 0 5tqk 0 0 zm1 0 0 26xu4 0 0 0 0 3lxw gjqm a4mo 3m7z 0 0 0 124b 0 1g40",-3743446],
    ["01342",3,5,"2ja2r irk9 2qv1 0 0 3t7d 0 0 0 1bmf 6vf3 1q2bz 0 0 0 0 0 4uz8 4abm 9u6r 0 0 0 0 kl5 7ww6",-5244297],
    ["01342",4,4,"1hlw4 64ny 0 0 0 1ec2 0 kp1 1u3we 0 0 yg4d acl3 0 0 0 14d2 201x 0 113ek 0 0 0 5ez 0 1cm7",-3153606],
    ["01342",4,5,"0 27wbu 9ojq 0 0 0 0 0 0 1hawe 0 0 0 0 0 0 0 0 0 1nvi3 0 0 cy0 0 0 b7tr",-998],
    ["01342",5,5,"2c6e0 b0po 4vwi 0 0 7yft 0 0 6spi aj4b 0 1d3q6 hii6 0 0 0 0 0 0 82a0 8ql1 0 1xva 3ltd 0 0",-3048034],
    ["01423",0,0,"2n9p5 19ovu ryji 0 0 0 0 0 39ez 0 0 0 0 0 0 0 m1xk 0 0 0 0 k3ks 0 0 0 0",-4001],
    ["01423",0,1,"2n9p5 eagd 1ifcy 0 0 0 0 0 1rm6 0 byx 0 0 0 0 0 1bmuk 0 0 0 0 0 0 0 0 m3o",-4005],
    ["01423",0,2,"2zzq1 lve jeds l370 0 0 10zx 11ao 13kw 13x8 7xp 0 0 0 4z0k 483j 10cwn 9fcj iv5 13j8 ue9 37yp 0 30n 0 0",-10007],
    ["01423",0,3,"2n9p5 eagd 1ifcy 0 0 0 0 0 1rm6 0 byx 0 0 0 0 0 1bmuk 0 0 0 0 0 0 0 0 m3o",-4005],
    ["01423",0,4,"2l7h0 7rni kvij tkbi 0 0 q8m x3c 2pg8 2gzg 0 23vr 0 0 0 2uj8 znlf 98ln 0 10hx 0 0 0 4zk2 0 8nl",-10015],
    ["01423",0,5,"2tibm 96e3 qc9a 0 0 ufq 0 0 2lud x76 wu2 0 0 gm73 gv3 a426 16452 0 4x3 11in 0 0 0 9u5 5pc x67",-69946],
    ["01423",1,1,"3x8ci 2ezw 2oj9 0 0 0 1kco 1ey7 2vak 0 4wly wiiw 0 0 0 0 0 amyl 0 4sqp 1b3m 0 d7u 7mf6 0 0",-73936],
    ["01423",1,2,"348ds 1dk7 2jo9 0 0 0 1nb5 1nb5 74k 74k 0 qq84 0 0 0 0 0 upi7 c6c 0 0 0 ve6d 1wjr 1pgp 1pgp",-329592],
    ["01423",1,3,"2940w bgar 0 0 0 0 h2bz 8s3s 3jbo 2ydq 0 0 0 0 0 0 0 1blei 0 0 cq5 0 11jf0 0 0 3y1e",-448595],
    ["01423",1,4,"2oa8j v4r 0 a2a5 0 0 0 473t 6ndv zk0 1n0n ltjv bfac 0 0 0 0 10wtb 0 0 0 0 kf2g 1iqc 1jvs 0",-74005],
    ["01423",1,5,"173q1 14299 hn7 0 0 0 0 17hm fcd2 6wmc 0 1epwj 0 0 0 6jbu 0 0 885s 9g4 0 1lfu 92a3 0 k63c anau",-9991],
    ["01423",2,2,"v6oo 17f28 0 0 1vup 0 0 0 trm 120r 0 1scgu 0 0 0 0 0 1ugcq 0 0 28x1 0 0 2wx8 0 0",-3666471],
    ["01423",2,3,"26rpa wq0s 0 10x5 0 0 2klw 0 25tw 0 0 1jx9s 3gi 0 0 0 0 dc6r bgms 4o75 0 0 0 59c6 0 6bvq",-10000],
    ["01423",2,4,"zcqq x10l 39i 0 0 30l 0 0 atrf 0 0 1e6a5 0 0 0 0 74oy jyvt x878 0 0 0 0 bcqk crsc bnz",-2118287],
    ["01423",2,5,"20xyq mkye 0 0 0 0 2hg4 16p9 1dc5 48qt 8x4 1x1qx 7kqr 0 0 0 3mj8 7esb 5is7 1mhd 8dq 2c21 a5a a2q 4t5j 6j39",-50015],
    ["01423",3,3,"7wi7 2ex9u oqc6 0 0 0 0 0 7ttr 0 3s0v 4lym 0 0 5ia0 0 0 uu5u q448 0 0 0 0 9w17 67j3 0",-461901],
    ["01423",3,4,"0 2reht fle3 0 0 0 0 0 gs28 0 2r2c 0 0 0 0 8cri 0 j6rw yt54 0 0 0 hgcv 0 0 0",-1000],
    ["01423",3,5,"0 2pwdr gssc 0 0 0 a9cd 0 bbbt 0 2o4g 0 0 0 0 0 0 0 188db 1oae 29iv 0 r7wk 0 0 0",-1000],
    ["01423",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-2281591],
    ["01423",4,5,"0 gx8m 0 18m9 0 0 5m0n 0 h5gm 0 cn9 0 1bqqc 0 0 0 0 iyy ffeo t4l1 1hv28 0 cf93 m5 0 dxg1",-1003],
    ["01423",5,5,"1orav arel qp4c 0 0 0 0 0 0 42xz 4496 247md 0 0 4bve 0 0 3ggr 4d6o 5qfo caec 0 0 arq 189z 0",-10013],
    ["01432",0,0,"2n9p5 19ovu ryji 0 0 0 0 0 39ez 0 0 0 0 0 0 0 m1xk 0 0 0 0 k3ks 0 0 0 0",-4001],
    ["01432",0,1,"2n9p5 eagd 1ifcy 0 0 0 0 0 1rm6 0 byx 0 0 0 0 0 1bmuk 0 0 0 0 0 0 0 0 m3o",-4005],
    ["01432",0,2,"2zzq1 lve jeds l370 0 0 10zx 11ao 13kw 13x8 7xp 0 0 0 4z0k 483j 10cwn 9fcj iv5 13j8 ue9 37yp 0 30n 0 0",-10007],
    ["01432",0,3,"2n9p5 eagd 1ifcy 0 0 0 0 0 1rm6 0 byx 0 0 0 0 0 1bmuk 0 0 0 0 0 0 0 0 m3o",-4005],
    ["01432",0,4,"2l7h0 7rni kvij tkbi 0 0 q8m x3c 2pg8 2gzg 0 23vr 0 0 0 2uj8 znlf 98ln 0 10hx 0 0 0 4zk2 0 8nl",-10015],
    ["01432",0,5,"2tibm 96e3 qc9a 0 0 ufq 0 0 2lud x76 wu2 0 0 gm73 gv3 a426 16452 0 4x3 11in 0 0 0 9u5 5pc x67",-69946],
    ["01432",1,1,"3x8ci 2ezw 2oj9 0 0 0 1kco 1ey7 2vak 0 4wly wiiw 0 0 0 0 0 amyl 0 4sqp 1b3m 0 d7u 7mf6 0 0",-73936],
    ["01432",1,2,"348ds 1dk7 2jo9 0 0 0 1nb5 1nb5 74k 74k 0 qq84 0 0 0 0 0 upi7 c6c 0 0 0 ve6d 1wjr 1pgp 1pgp",-329592],
    ["01432",1,3,"2940w bgar 0 0 0 0 h2bz 8s3s 3jbo 2ydq 0 0 0 0 0 0 0 1blei 0 0 cq5 0 11jf0 0 0 3y1e",-448595],
    ["01432",1,4,"2oa8j v4r 0 a2a5 0 0 0 473t 6ndv zk0 1n0n ltjv bfac 0 0 0 0 10wtb 0 0 0 0 kf2g 1iqc 1jvs 0",-74005],
    ["01432",1,5,"173q1 14299 hn7 0 0 0 0 17hm fcd2 6wmc 0 1epwj 0 0 0 6jbu 0 0 885s 9g4 0 1lfu 92a3 0 k63c anau",-9991],
    ["01432",2,2,"v6oo 17f28 0 0 1vup 0 0 0 trm 120r 0 1scgu 0 0 0 0 0 1ugcq 0 0 28x1 0 0 2wx8 0 0",-3666471],
    ["01432",2,3,"26rpa wq0s 0 10x5 0 0 2klw 0 25tw 0 0 1jx9s 3gi 0 0 0 0 dc6r bgms 4o75 0 0 0 59c6 0 6bvq",-10000],
    ["01432",2,4,"zcqq x10l 39i 0 0 30l 0 0 atrf 0 0 1e6a5 0 0 0 0 74oy jyvt x878 0 0 0 0 bcqk crsc bnz",-2118287],
    ["01432",2,5,"20xyq mkye 0 0 0 0 2hg4 16p9 1dc5 48qt 8x4 1x1qx 7kqr 0 0 0 3mj8 7esb 5is7 1mhd 8dq 2c21 a5a a2q 4t5j 6j39",-50015],
    ["01432",3,3,"7wi7 2ex9u oqc6 0 0 0 0 0 7ttr 0 3s0v 4lym 0 0 5ia0 0 0 uu5u q448 0 0 0 0 9w17 67j3 0",-461901],
    ["01432",3,4,"0 2qnrr gp97 0 0 0 0 9ztr 0 0 0 0 0 0 982a 0 0 0 1clph 0 7560 0 mukd 0 0 15ox",-1000],
    ["01432",3,5,"0 2pwdr gssc 0 0 0 a9cd 0 bbbt 0 2o4g 0 0 0 0 0 0 0 188db 1oae 29iv 0 r7wk 0 0 0",-1000],
    ["01432",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-2281591],
    ["01432",4,5,"0 gx8m 0 18m9 0 0 5m0n 0 h5gm 0 cn9 0 1bqqc 0 0 0 0 iyy ffeo t4l1 1hv28 0 cf93 m5 0 dxg1",-1003],
    ["01432",5,5,"0 0 0 0 0 0 0 0 0 3me4u chn3 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0",-1001],
    ["02134",0,0,"3q6uu 0 a3cf 0 4ips 1gf3 g3c 1bof 7i6 0 nqo pq73 c7te 0 1iua 0 802n 106j 0 5jkv 0 2cru 27uc 213r 0 taf",-74162],
    ["02134",0,1,"2sm30 6mpy 11y5b 0 0 0 4s6k 0 0 0 0 8xxm 0 4j62 2gsj 4j62 xyrm 0 18yi 0 18yi 0 7f66 0 0 0",-9972],
    ["02134",0,2,"2nfkg w394 0 0 j8yd 2b4k 3p0 8k y4u 0 fsp 0 0 0 0 0 19wyd 3u8v 2bmx 0 0 abci 4rr 18bv 0 0",-10003],
    ["02134",0,3,"2ovnz t098 0 0 koy4 1ol5 8en 0 kpv 0 rzt 0 0 0 0 0 1das3 38wn 0 0 0 bn34 0 0 ap6 0",-9990],
    ["02134",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["02134",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["02134",1,1,"3zxio 0 a79i 0 27rm 1qc7 no 141n 0 0 1erx 13vl8 0 0 0 0 0 30b7 0 0 21mz 0 2x8t 1t5r 41qm 0",-73926],
    ["02134",1,2,"3izok ad3 0 0 3j69 95d0 40mo 0 3i5k 0 0 s2vv 0 0 0 0 0 oz83 0 0 0 0 6e5d 0 0 7efd",-74023],
    ["02134",1,3,"38s8u xa4 0 0 11b1 3nlb 1bsx ke6 1ukt 0 3q8u 1396l 0 0 0 0 7p2n bbxo dan5 1ar5 e8p 14qr 22n6 7wv3 0 2iy",-430579],
    ["02134",1,4,"38efe ytz c6lk 0 2i1 78e2 wwr 25ld 2pvp 0 3nv v0gf 0 0 0 0 2izc hhw6 34sn 4viq 0 0 376w 76ux 209u 5a6",-929487],
    ["02134",1,5,"3nh2l 9l4 hzu 0 0 239p 42b4 1ika 1pnh 0 0 hpoc 0 0 0 0 0 dncd f8hp 1vlf fb1m 0 0 4qhz 0 46ya",-73854],
    ["02134",2,2,"41bz1 0 0 0 0 2nc4 0 5kkr 1mi0 0 fnb 1akvs 0 0 0 0 0 1ksj 5yle 0 0 0 0 1wgl 2pab 0",-74014],
    ["02134",2,3,"1wp0r 0 0 0 4eqt 0 6ut 0 0 0 0 24ik4 0 0 0 0 0 vfnt nahi l6t 0 1heg 0 533p 1nmq zeb",-73998],
    ["02134",2,4,"2by6x 1xin 0 0 m63 7z6l 0 0 dxyz 0 57y 1lg6o 0 0 0 0 78wl 11jx khuf 0 0 1grc 0 cswq 59mz 0",-73779],
    ["02134",2,5,"2i32w 0 3iuz 0 0 kkc 0 hat2 45hz 0 4dae 1l6cw 0 9qb 0 0 3tec v3z fcuh 0 0 0 0 5vsa 1jib 9f7l",-1888236],
    ["02134",3,3,"2ivsa liz 50fu 0 404 e5sr 0 0 1dff 0 2n93 1pd0j drcz 0 0 0 8yux 36m2 bm1h 0 0 0 0 0 nxe 0",-73807],
    ["02134",3,4,"17w5i ed7t 0 0 0 w0tp 0 0 5xk1 0 129t 19g6q 1bgr 0 0 0 0 0 ma1y p10q 0 uvw 17yy jbh k7yc 568",-2458455],
    ["02134",3,5,"9sgj 1h1s lpd1 2835 0 7gr9 ps5 0 0 0 dqfe 1ryiv 0 0 0 0 0 634v zxwh nov8 25zl 0 0 0 k7gc 56sq",-806956],
    ["02134",4,4,"0 0 0 0 0 0 3i7te 0 0 0 0 0 0 0 b2mj 0 0 0 0 1zg9v 5lc0 0 0 0 0 0",-1001],
    ["02134",4,5,"0 9tba 0 0 0 0 3p2go 0 0 0 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0 0",-1000],
    ["02134",5,5,"0 v0d9 0 0 0 0 0 2vo1w 0 0 87cs 0 0 0 0 0 0 0 0 0 1wzgx 0 0 0 0 2gsx",-999],
    ["02143",0,0,"3b34f psod b18g 9b0d 0 61vh 0 0 0 0 3omi 734t 0 0 0 0 wade 0 0 0 0 0 0 0 0 0",-73983],
    ["02143",0,1,"2q7f2 hgct apjh lnyo 0 1nax 0 0 0 ucj 3k 0 a379 0 0 99j8 17bf5 0 0 0 0 0 ukh aaq 0 0",-9994],
    ["02143",0,2,"2ylo2 rx3n 0 lrye 0 40yv ak8 18o0 0 2bt1 94r 0 0 0 0 0 ypy9 9hh2 0 0 fbg 9yl 18qq 38o3 i2o 0",-10008],
    ["02143",0,3,"30hlz canm 0 mnnt 0 5np9 5fh 0 0 2pf0 2d2 de3f buda 1dzb k84 0 v36n 25zz 1vcy 0 0 0 0 0 0 0",-9975],
    ["02143",0,4,"2wc6o budj 0 dl5f 0 6gcr 4z cln 0 2ogy 3tl fnhb 0 0 87sl 9o8 u1cs 5cam 23um 0 0 bxxl 0 15x2 8a6 dc",-507774],
    ["02143",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["02143",1,1,"40ius 1ls 9vo9 0 0 u4r 3227 1kbc 0 2sba 2fi xjwu 0 0 0 0 0 72zu 7ak3 0 1nes 0 1uqa 0 0 524",-74002],
    ["02143",1,2,"3n8rj 0 1t71 0 0 8i38 5z72 bbtu 0 0 0 0 0 lsi 0 0 0 12on1 0 5c7 0 0 e70h 0 1u6w 0",-300630],
    ["02143",1,3,"3jh3r 34b1 2dkd 0 0 6kfz 2l32 0 0 3hfl 37e5 7mlz 0 0 0 0 0 uxbk 7kj0 49ny 0 0 94ou 3itd z18 1i20",-73903],
    ["02143",1,4,"2vojz 0 0 4na8 541w 0 1uf3 0 0 6vsu 0 0 2lu6 0 0 0 0 c2yz 1au8f 0 0 5ln0 0 gamm 8qml 0",-73980],
    ["02143",1,5,"2bo4a cd 0 0 0 1pn1 8gkg i27 0 l1q zc5 27hx9 0 1xgg 0 0 lk5o vj1 6n5r 2ks 0 0 cyq 380w 1fx8 2t7v",-519890],
    ["02143",2,2,"3ory3 1vd9 0 0 0 57p2 4pfs 0 0 yp6 215l 1ha1r 0 2fog 0 0 0 6zpz 0 0 0 0 0 2eaq 1ec5 9nu",-73942],
    ["02143",2,3,"1wp0r 0 0 0 4eqt 0 6ut 0 0 0 0 24ik4 0 0 0 0 0 vfnt nahi l6t 0 1heg 0 533p 1nmq zeb",-73998],
    ["02143",2,4,"0 1rc8 0 0 0 3m8k8 0 0 0 6ssv 432m 0 0 0 0 0 0 0 0 0 0 0 0 1tpsd 5qhh 0",-999],
    ["02143",2,5,"0 blp1 0 0 0 0 0 0 0 vm65 3bhy sr0x 0 0 0 0 0 xs6s 1h3y2 0 0 0 0 12mi8 0 dj0o",-2028357],
    ["02143",3,3,"3ni1i 1h1j 4n07 0 0 902u 2rea 0 0 0 2n9v 1l0oe 0 0 0 0 0 5aj8 0 0 0 0 0 0 0 0",-73928],
    ["02143",3,4,"1tmvs oj7 0 0 0 kz8x 0 0 0 2hr7 fi5 1gtws 0 0 0 0 0 0 el8w zvo8 0 2n98 0 5w48 c9x8 0",-529528],
    ["02143",3,5,"9sgj 1h1s lpd1 2835 0 7gr9 ps5 0 0 0 dqfe 1ryiv 0 0 0 0 0 634v zxwh nov8 25zl 0 0 0 k7gc 56sq",-806956],
    ["02143",4,4,"0 0 0 0 0 0 3i7te 0 0 0 0 0 0 0 b2mj 0 0 0 0 1zg9v 5lc0 0 0 0 0 0",-1001],
    ["02143",4,5,"0 9tba 0 0 0 0 3p2go 0 0 0 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0 0",-1000],
    ["02143",5,5,"0 v0d9 0 0 0 0 0 2vo1w 0 0 87cs 0 0 0 0 0 0 0 0 0 1wzgx 0 0 0 0 2gsx",-999],
    ["02314",0,0,"3oqwd 0 0 8dph 6s9j 4ob 1d42 xss qxq v25 0 vv3b 0 7hv5 4gpi 0 5ao9 4su2 10iu urn 0 39s4 1b3a 209b 0 0",-74011],
    ["02314",0,1,"2wefy ob71 0 2kzq myad 4xyj tyh 0 3jid 0 0 0 0 35ma 0 0 10aff 88np gsi 0 0 1j6t jr6 0 j9j 0",-9982],
    ["02314",0,2,"314jb 3min 0 0 mfri sb6 e6d 0 1enl 0 0 10d9b 0 8pqr 30x 0 l9ee 3mt6 0 1rrg 0 2037 0 0 2q01 0",-10023],
    ["02314",0,3,"31a07 8c2d 0 awsn aybh 3c18 0 9ss 8k8 b0k 0 4ww8 gxs2 3bd1 0 0 uzhn 4qtb 1wqi 1s6q 0 4p7b lt5 j4e 8nm 1eg",-73964],
    ["02314",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["02314",0,5,"0 0 n3ov 0 0 gebk 0 0 wvjt 5n9n 0 0 0 0 0 0 0 0 tpdj z5kk 0 0 0 0 0 1zg9v",-1000],
    ["02314",1,1,"406fd 0 0 csg1 0 33k uke 1bs4 115f 5aa 0 11bw0 0 0 0 0 0 2iw1 4tuw 0 mc0 0 3dm8 1y6f 148r 26ac",-74044],
    ["02314",1,2,"46jav 0 0 2h2y 0 2c72 39r1 1esx 33i7 54cy 0 nugh 0 0 0 0 0 cfvq 6v05 0 yqo 0 0 m13 1cxr 0",-330081],
    ["02314",1,3,"36hnd qwu 0 0 0 6716 5zcq 3ccs 0 1tnb 0 qjy4 0 0 0 0 cnr9 mfpb 6ulq 0 0 0 77fs 4tjl 183u 0",-420132],
    ["02314",1,4,"2yqbb 0 0 0 0 0 25qm 3lml 58dz 4d7i 0 1m3ph 0 0 0 0 c2fo 5w2j 93n9 ffo 0 0 1qb3 2jfy 2dq7 0",-74023],
    ["02314",1,5,"0 0 0 0 0 0 19z9i 0 13lpz 0 0 0 0 0 2zwa 0 0 0 0 1iaw7 0 0 0 0 0 1zg9v",-1000],
    ["02314",2,2,"28iuw 15m 0 0 gke 0 31ie 0 0 1x4j 0 2id9m 0 0 0 0 jzmt egy6 0 143g 0 0 0 24i5 ads 0",-73890],
    ["02314",2,3,"1wp0r 0 0 0 4eqt 0 6ut 0 0 0 0 24ik4 0 0 0 0 0 vfnt nahi l6t 0 1heg 0 533p 1nmq zeb",-73998],
    ["02314",2,4,"2kx8i 38ok 0 1zxd 6h45 0 3l0d 0 o97 2rt 0 241hh 0 0 0 0 0 mrgj 5l88 0 0 0 0 0 56a tpd",-73996],
    ["02314",2,5,"0 0 49r 0 0 0 0 0 1ydva 0 0 0 0 0 l874 0 0 0 0 1f5ft 0 0 0 0 0 1zg9v",-1000],
    ["02314",3,3,"1ey26 88j 8kte 0 aus 4rjg 0 0 0 2x4v cc0 2n3s0 0 0 0 0 a5yg 0 11ssi 0 0 0 0 0 2p7g hc8",-3844424],
    ["02314",3,4,"1tmvs oj7 0 0 0 kz8x 0 0 0 2hr7 fi5 1gtws 0 0 0 0 0 0 el8w zvo8 0 2n98 0 5w48 c9x8 0",-4142312],
    ["02314",3,5,"0 0 0 0 0 0 1xqc5 0 215ft 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1zg9v 0",-1000],
    ["02314",4,4,"0 0 0 0 0 0 3i7te 0 0 0 0 0 0 0 b2mj 0 0 0 0 1zg9v 5lc0 0 0 0 0 0",-1001],
    ["02314",4,5,"0 pv6b 0 0 0 0 390lm 0 0 0 0 0 0 0 0 0 0 0 0 1srz4 0 0 0 0 0 6oar",-1001],
    ["02314",5,5,"0 1bfat 0 0 0 0 2ngh4 0 0 0 0 0 0 0 0 0 0 0 0 1guc2 ilxt 0 0 0 0 0",-1001],
    ["03124",0,0,"3q6uu 0 a3cf 0 4ips 1gf3 g3c 1bof 7i6 0 nqo pq73 c7te 0 1iua 0 802n 106j 0 5jkv 0 2cru 27uc 213r 0 taf",-74162],
    ["03124",0,1,"2sm30 6mpy 11y5b 0 0 0 4s6k 0 0 0 0 8xxm 0 4j62 2gsj 4j62 xyrm 0 18yi 0 18yi 0 7f66 0 0 0",-9972],
    ["03124",0,2,"2nfkg w394 0 0 j8yd 2b4k 3p0 8k y4u 0 fsp 0 0 0 0 0 19wyd 3u8v 2bmx 0 0 abci 4rr 18bv 0 0",-10003],
    ["03124",0,3,"2ovnz t098 0 0 koy4 1ol5 8en 0 kpv 0 rzt 0 0 0 0 0 1das3 38wn 0 0 0 bn34 0 0 ap6 0",-9990],
    ["03124",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["03124",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["03124",1,1,"3zxio 0 a79i 0 27rm 1qc7 no 141n 0 0 1erx 13vl8 0 0 0 0 0 30b7 0 0 21mz 0 2x8t 1t5r 41qm 0",-73926],
    ["03124",1,2,"3izok ad3 0 0 3j69 95d0 40mo 0 3i5k 0 0 s2vv 0 0 0 0 0 oz83 0 0 0 0 6e5d 0 0 7efd",-74023],
    ["03124",1,3,"38s8u xa4 0 0 11b1 3nlb 1bsx ke6 1ukt 0 3q8u 1396l 0 0 0 0 7p2n bbxo dan5 1ar5 e8p 14qr 22n6 7wv3 0 2iy",-430579],
    ["03124",1,4,"38efe ytz c6lk 0 2i1 78e2 wwr 25ld 2pvp 0 3nv v0gf 0 0 0 0 2izc hhw6 34sn 4viq 0 0 376w 76ux 209u 5a6",-929487],
    ["03124",1,5,"3nh2l 9l4 hzu 0 0 239p 42b4 1ika 1pnh 0 0 hpoc 0 0 0 0 0 dncd f8hp 1vlf fb1m 0 0 4qhz 0 46ya",-73854],
    ["03124",2,2,"41bz1 0 0 0 0 2nc4 0 5kkr 1mi0 0 fnb 1akvs 0 0 0 0 0 1ksj 5yle 0 0 0 0 1wgl 2pab 0",-74014],
    ["03124",2,3,"425vw 0 0 0 0 6kp5 0 3etg 1v5k 0 0 19zza 0 0 0 0 0 1bj0 6ifu 0 0 0 0 0 2hjm 0",-74052],
    ["03124",2,4,"2by6x 1xin 0 0 m63 7z6l 0 0 dxyz 0 57y 1lg6o 0 0 0 0 78wl 11jx khuf 0 0 1grc 0 cswq 59mz 0",-73779],
    ["03124",2,5,"2i32w 0 3iuz 0 0 kkc 0 hat2 45hz 0 4dae 1l6cw 0 9qb 0 0 3tec v3z fcuh 0 0 0 0 5vsa 1jib 9f7l",-1888236],
    ["03124",3,3,"2ivsa liz 50fu 0 404 e5sr 0 0 1dff 0 2n93 1pd0j drcz 0 0 0 8yux 36m2 bm1h 0 0 0 0 0 nxe 0",-73807],
    ["03124",3,4,"3bzpg 3g1c 0 0 0 jid8 0 0 0 0 fo3 1h2f3 0 0 0 2h1f 0 0 8vyu 319y 0 3hkf 0 0 0 0",-73876],
    ["03124",3,5,"bny9 c32g 6tx2 0 0 f6qa 0 0 0 0 bcq6 1j5lw 0 0 0 0 2jaj 9xzv 6x4m i6re jezf 39n0 0 0 0 15s8x",-50036],
    ["03124",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-2281591],
    ["03124",4,5,"0 9tba 0 0 0 0 3p2go 0 0 0 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0 0",-1000],
    ["03124",5,5,"z50v 4gt6 21d7 0 0 6ogy 0 0 mvco 0 bo3m khxi 9b0s 1epmq 0 0 0 1e62 dtda inrw eecv 0 0 0 2oo9 0",-2050337],
    ["03142",0,0,"3b34f psod b18g 9b0d 0 61vh 0 0 0 0 3omi 734t 0 0 0 0 wade 0 0 0 0 0 0 0 0 0",-73983],
    ["03142",0,1,"2q7f2 hgct apjh lnyo 0 1nax 0 0 0 ucj 3k 0 a379 0 0 99j8 17bf5 0 0 0 0 0 ukh aaq 0 0",-9994],
    ["03142",0,2,"2ylo2 rx3n 0 lrye 0 40yv ak8 18o0 0 2bt1 94r 0 0 0 0 0 ypy9 9hh2 0 0 fbg 9yl 18qq 38o3 i2o 0",-10008],
    ["03142",0,3,"30hlz canm 0 mnnt 0 5np9 5fh 0 0 2pf0 2d2 de3f buda 1dzb k84 0 v36n 25zz 1vcy 0 0 0 0 0 0 0",-9975],
    ["03142",0,4,"2wc6o budj 0 dl5f 0 6gcr 4z cln 0 2ogy 3tl fnhb 0 0 87sl 9o8 u1cs 5cam 23um 0 0 bxxl 0 15x2 8a6 dc",-507774],
    ["03142",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["03142",1,1,"40ius 1ls 9vo9 0 0 u4r 3227 1kbc 0 2sba 2fi xjwu 0 0 0 0 0 72zu 7ak3 0 1nes 0 1uqa 0 0 524",-74002],
    ["03142",1,2,"3n8rj 0 1t71 0 0 8i38 5z72 bbtu 0 0 0 0 0 lsi 0 0 0 12on1 0 5c7 0 0 e70h 0 1u6w 0",-300630],
    ["03142",1,3,"3jh3r 34b1 2dkd 0 0 6kfz 2l32 0 0 3hfl 37e5 7mlz 0 0 0 0 0 uxbk 7kj0 49ny 0 0 94ou 3itd z18 1i20",-73903],
    ["03142",1,4,"2vojz 0 0 4na8 541w 0 1uf3 0 0 6vsu 0 0 2lu6 0 0 0 0 c2yz 1au8f 0 0 5ln0 0 gamm 8qml 0",-73980],
    ["03142",1,5,"2bo4a cd 0 0 0 1pn1 8gkg i27 0 l1q zc5 27hx9 0 1xgg 0 0 lk5o vj1 6n5r 2ks 0 0 cyq 380w 1fx8 2t7v",-519890],
    ["03142",2,2,"3ory3 1vd9 0 0 0 57p2 4pfs 0 0 yp6 215l 1ha1r 0 2fog 0 0 0 6zpz 0 0 0 0 0 2eaq 1ec5 9nu",-73942],
    ["03142",2,3,"3o6a6 0 0 0 0 4d85 46vf 0 0 0 2n3x 1j9ss 0 37so 0 0 9q 993h vaq f5c 0 0 0 0 1x5h 0",-74042],
    ["03142",2,4,"3kts2 1rh0 2cs1 0 0 4myi 2o29 0 0 0 0 1mdio 0 0 0 0 0 d1n0 0 0 0 0 0 0 0 2nua",-74008],
    ["03142",2,5,"151u6 0 8azo 0 0 vxt 2bqp 0 0 bxk2 7s4y 164p0 0 4ius 0 0 0 6vl5 vyjw c0e8 3rw1 xgb 0 j90h 0 klem",-2415539],
    ["03142",3,3,"3ni1i 1h1j 4n07 0 0 902u 2rea 0 0 0 2n9v 1l0oe 0 0 0 0 0 5aj8 0 0 0 0 0 0 0 0",-73928],
    ["03142",3,4,"1tmvs oj7 0 0 0 kz8x 0 0 0 2hr7 fi5 1gtws 0 0 0 0 0 0 el8w zvo8 0 2n98 0 5w48 c9x8 0",-529528],
    ["03142",3,5,"9sgj 1h1s lpd1 2835 0 7gr9 ps5 0 0 0 dqfe 1ryiv 0 0 0 0 0 634v zxwh nov8 25zl 0 0 0 k7gc 56sq",-806956],
    ["03142",4,4,"0 0 0 0 0 0 3i7te 0 0 0 0 0 0 0 b2mj 0 0 0 0 1zg9v 5lc0 0 0 0 0 0",-1001],
    ["03142",4,5,"0 9tba 0 0 0 0 3p2go 0 0 0 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0 0",-1000],
    ["03142",5,5,"g7ui 0 7802 0 0 0 88gd 0 ohtl 1zwu 0 m3qm dmfj 1mpvk 0 0 0 0 0 1iiwv 6cis uj4 0 0 0 0",-908999],
    ["03214",0,0,"3oqwd 0 0 8dph 6s9j 4ob 1d42 xss qxq v25 0 vv3b 0 7hv5 4gpi 0 5ao9 4su2 10iu urn 0 39s4 1b3a 209b 0 0",-74011],
    ["03214",0,1,"2wefy ob71 0 2kzq myad 4xyj tyh 0 3jid 0 0 0 0 35ma 0 0 10aff 88np gsi 0 0 1j6t jr6 0 j9j 0",-9982],
    ["03214",0,2,"314jb 3min 0 0 mfri sb6 e6d 0 1enl 0 0 10d9b 0 8pqr 30x 0 l9ee 3mt6 0 1rrg 0 2037 0 0 2q01 0",-10023],
    ["03214",0,3,"31a07 8c2d 0 awsn aybh 3c18 0 9ss 8k8 b0k 0 4ww8 gxs2 3bd1 0 0 uzhn 4qtb 1wqi 1s6q 0 4p7b lt5 j4e 8nm 1eg",-73964],
    ["03214",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["03214",0,5,"0 0 n3ov 0 0 gebk 0 0 wvjt 5n9n 0 0 0 0 0 0 0 0 tpdj z5kk 0 0 0 0 0 1zg9v",-1000],
    ["03214",1,1,"406fd 0 0 csg1 0 33k uke 1bs4 115f 5aa 0 11bw0 0 0 0 0 0 2iw1 4tuw 0 mc0 0 3dm8 1y6f 148r 26ac",-74044],
    ["03214",1,2,"46jav 0 0 2h2y 0 2c72 39r1 1esx 33i7 54cy 0 nugh 0 0 0 0 0 cfvq 6v05 0 yqo 0 0 m13 1cxr 0",-330081],
    ["03214",1,3,"36hnd qwu 0 0 0 6716 5zcq 3ccs 0 1tnb 0 qjy4 0 0 0 0 cnr9 mfpb 6ulq 0 0 0 77fs 4tjl 183u 0",-420132],
    ["03214",1,4,"2yqbb 0 0 0 0 0 25qm 3lml 58dz 4d7i 0 1m3ph 0 0 0 0 c2fo 5w2j 93n9 ffo 0 0 1qb3 2jfy 2dq7 0",-74023],
    ["03214",1,5,"0 0 0 0 0 0 19z9i 0 13lpz 0 0 0 0 0 2zwa 0 0 0 0 1iaw7 0 0 0 0 0 1zg9v",-1000],
    ["03214",2,2,"28iuw 15m 0 0 gke 0 31ie 0 0 1x4j 0 2id9m 0 0 0 0 jzmt egy6 0 143g 0 0 0 24i5 ads 0",-73890],
    ["03214",2,3,"1wp0r 0 0 0 4eqt 0 6ut 0 0 0 0 24ik4 0 0 0 0 0 vfnt nahi l6t 0 1heg 0 533p 1nmq zeb",-73998],
    ["03214",2,4,"2kx8i 38ok 0 1zxd 6h45 0 3l0d 0 o97 2rt 0 241hh 0 0 0 0 0 mrgj 5l88 0 0 0 0 0 56a tpd",-73996],
    ["03214",2,5,"0 0 49r 0 0 0 0 0 1ydva 0 0 0 0 0 l874 0 0 0 0 1f5ft 0 0 0 0 0 1zg9v",-1000],
    ["03214",3,3,"1ey26 88j 8kte 0 aus 4rjg 0 0 0 2x4v cc0 2n3s0 0 0 0 0 a5yg 0 11ssi 0 0 0 0 0 2p7g hc8",-3844424],
    ["03214",3,4,"1tmvs oj7 0 0 0 kz8x 0 0 0 2hr7 fi5 1gtws 0 0 0 0 0 0 el8w zvo8 0 2n98 0 5w48 c9x8 0",-4142312],
    ["03214",3,5,"0 0 0 0 0 0 1xqc5 0 215ft 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1zg9v 0",-1000],
    ["03214",4,4,"0 0 0 0 0 0 3i7te 0 0 0 0 0 0 0 b2mj 0 0 0 0 1zg9v 5lc0 0 0 0 0 0",-1001],
    ["03214",4,5,"0 pv6b 0 0 0 0 390lm 0 0 0 0 0 0 0 0 0 0 0 0 1srz4 0 0 0 0 0 6oar",-1001],
    ["03214",5,5,"0 1bfat 0 0 0 0 2ngh4 0 0 0 0 0 0 0 0 0 0 0 0 1guc2 ilxt 0 0 0 0 0",-1001],
    ["10234",0,0,"2swn8 5zjc nw37 f3c6 0 0 0 aguv 0 hpd a2j 0 0 b6ah 0 0 hvwb gei0 2ilb 0 0 98j1 0 0 0 0",-9989],
    ["10234",0,1,"2d9wo te7l 9apn 0 0 0 0 9j5c 50h fh8 0 rofl 0 0 55 14h8 ovb8 0 7y4 0 0 p58b 1op l86 bua 9a5",-9995],
    ["10234",0,2,"2gk9x v7yh 9vwe 0 0 0 0 cm8p kjo e0m 25u mr02 0 5doo zu3 9s9 gry0 8acg 3jz 0 t6y 76vw 84o5 c1t 0 0",-9978],
    ["10234",0,3,"4cii5 19l8v 0 0 0 0 0 0 0 92aq 3602 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74044],
    ["10234",0,4,"2fzaw lw6a udc2 1o9n 0 0 0 7rla 8ro hd1 gt0 0 14ou 0 0 0 yxeh 59nv 44hr 6n5 zec dpdy 2dnk 7oe 3zh fg7",-10019],
    ["10234",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["10234",1,1,"3b34f ry6p 0 0 0 0 0 nzp6 1s4e s8g gtx 0 0 0 0 67u6 0 k8wu 8wjp 48gl 0 0 0 0 b96 cub",-9998],
    ["10234",1,2,"3b34f 1ufsr 2f0c 0 0 0 0 h7oe 0 96fw 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-9998],
    ["10234",1,3,"30g99 ekaf 7dry 0 0 0 0 o7vu 2mc3 cgt 4ht 0 cmxw 0 0 0 0 s33q 97kd 0 0 0 55ng 182g b7r 0",-9996],
    ["10234",1,4,"2yn53 gsr5 7r8w 0 0 0 0 l2oi 2oze 0 4mp dvnt 7t8h 0 0 glo 0 p99l 5r0y 0 0 0 5ore e28 0 0",-9989],
    ["10234",1,5,"2kmnj oeay 2y40 0 0 0 0 i24e 0 mlq mlq g7fk kufh 0 0 0 0 ksrg 0 0 2xw2 0 cun2 0 0 1ehy",-10002],
    ["10234",2,2,"35elm 16r5b 0 0 0 0 0 fafl 161 tct qkx y34u 0 0 hk avg 0 0 0 0 1fv9 0 0 2flt 2cqq o1y",-9988],
    ["10234",2,3,"3587b z3a5 3dkt 19nc 1fnr 0 0 d452 s1o 4525 33y7 u919 3r3d 1qr8 0 0 0 hnc 1gy1 0 0 0 0 0 1307 0",-9989],
    ["10234",2,4,"1b14h 14dov 0 0 0 1teh 0 0 aitn 0 0 y7d3 0 0 0 0 0 je0c y3f0 0 0 0 0 imxo 89a9 0",-3061166],
    ["10234",2,5,"1wdub resx 4ib5 3ngc pag 0 0 0 190r yoh 1fqs 1if7r d6el 0 21x3 0 0 h4iy 36p1 376l 508o 0 1z3 23by 4gsh 18mg",-10015],
    ["10234",3,3,"7wi7 2ex9u oqc6 0 0 0 0 0 7ttr 0 3s0v 4lym 0 0 5ia0 0 0 uu5u q448 0 0 0 0 9w17 67j3 0",-461901],
    ["10234",3,4,"10dlo oh2i 18i6 0 0 0 0 0 g94e 0 0 122w9 m9w0 0 0 0 5y7z 0 cu1h oexa 0 0 6oml 6xz2 it6f 0",-2261367],
    ["10234",3,5,"0 2pwdr gssc 0 0 0 a9cd 0 bbbt 0 2o4g 0 0 0 0 0 0 0 188db 1oae 29iv 0 r7wk 0 0 0",-1000],
    ["10234",4,4,"0 0 29icn 0 0 0 0 0 13x06 0 c0zg 0 0 0 0 0 0 0 0 1zg9v 9ffp 0 0 0 0 0",-1000],
    ["10234",4,5,"0 gx8m 0 18m9 0 0 5m0n 0 h5gm 0 cn9 0 1bqqc 0 0 0 0 iyy ffeo t4l1 1hv28 0 cf93 m5 0 dxg1",-1003],
    ["10234",5,5,"0 0 0 0 0 0 0 0 0 3me4u chn3 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0",-1001],
    ["10243",0,0,"3b34f psod b18g 9b0d 0 61vh 0 0 0 0 3omi 734t 0 0 0 0 wade 0 0 0 0 0 0 0 0 0",-73983],
    ["10243",0,1,"3ecjz cd8m bj9n 0 0 0 ao64 0 o81 9h0 9oz fk82 fxgs 0 0 0 a87w 8e1t 3gd4 qxb tfw 0 0 5cz p4s 88t",-74063],
    ["10243",0,2,"2mzar ieyr fgoq 0 0 0 alda 0 26tr in 0 0 0 h4ql 9o0 2iud nf79 g6gm 0 0 0 4dk6 82j1 kdz 0 4zy",-594310],
    ["10243",0,3,"2pmd3 mdiu hxcg 0 ogh 0 99a2 0 6vm 656 4uu 9t9y gp9 rw0 b36r pww njbd 82v3 3r8k 0 0 4fbj 2qv1 bjl 93b 0",-10025],
    ["10243",0,4,"2lyuq ln3s k8rb 0 0 0 94nl 0 4wl 17y 2ji 0 1p8t 5w6o aga2 0 ugk0 7zzm 1cjo 0 0 73eu 3sac 1j6 0 bza",-74229],
    ["10243",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["10243",1,1,"3423j yo1t 42fr 0 0 0 dgbd 0 4tt 5iv 67w 1665a 0 0 0 0 0 2c3w 0 1de 0 0 19r6 1e6l 1dtf 1170",-10012],
    ["10243",1,2,"2quzk p92a 73wk 0 0 0 gc2k 0 gcw 95e ijb tr4t 0 428l 0 1kw 0 lhhh 0 ajj 0 0 95rn nl8 0 3n4",-10001],
    ["10243",1,3,"2kz7f n839 71mv 0 0 0 p14h 0 bqa 179b gp1 0 348o 54lz 0 0 0 z94l 3qtc 0 p7j 0 fjzf 3yt fp3 nt",-10012],
    ["10243",1,4,"2n8ws uwgc 0 0 0 0 nl23 0 kfc ehd 7c2 6jk8 0 0 0 81jz 0 q6qt 6mzg 1eo9 eg2 0 cid7 10ga 4jx k1q",-10018],
    ["10243",1,5,"2o7ec rfyx 0 0 0 0 ne8l 0 m0r il1 awn duao dz8h 0 0 0 0 k8qv 3vbg 0 1kxi 0 bvr5 0 fyc p4",-9998],
    ["10243",2,2,"340fy 14mrk aa3 0 0 0 e6aj 0 14iq mgu 77l 14ats 0 0 0 0 0 7q4 zdn 0 0 0 0 1tto 18ip psn",-10004],
    ["10243",2,3,"0 3c69l 1980 0 0 0 0 0 22u5 4iri 0 0 0 0 0 0 0 1bi6t 0 bl94 0 0 0 ny31 39fm 0",-998],
    ["10243",2,4,"1b14h 14dov 0 0 0 1teh 0 0 aitn 0 0 y7d3 0 0 0 0 0 je0c y3f0 0 0 0 0 imxo 89a9 0",-3061166],
    ["10243",2,5,"3d279 vxcz 0 0 0 0 9dif 0 3cy4 0 0 14m55 0 0 0 0 0 lvv 522h 0 0 0 0 26wk 0 512",-4198506],
    ["10243",3,3,"7wi7 2ex9u oqc6 0 0 0 0 0 7ttr 0 3s0v 4lym 0 0 5ia0 0 0 uu5u q448 0 0 0 0 9w17 67j3 0",-461901],
    ["10243",3,4,"0 2reht fle3 0 0 0 0 0 gs28 0 2r2c 0 0 0 0 8cri 0 j6rw yt54 0 0 0 hgcv 0 0 0",-1000],
    ["10243",3,5,"0 2pwdr gssc 0 0 0 a9cd 0 bbbt 0 2o4g 0 0 0 0 0 0 0 188db 1oae 29iv 0 r7wk 0 0 0",-1000],
    ["10243",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-2281591],
    ["10243",4,5,"0 gx8m 0 18m9 0 0 5m0n 0 h5gm 0 cn9 0 1bqqc 0 0 0 0 iyy ffeo t4l1 1hv28 0 cf93 m5 0 dxg1",-1003],
    ["10243",5,5,"0 1bfat 0 0 0 0 2ngh4 0 0 0 0 0 0 0 0 0 0 0 0 1guc2 ilxt 0 0 0 0 0",-1001],
    ["10324",0,0,"2swn8 5zjc nw37 f3c6 0 0 0 aguv 0 hpd a2j 0 0 b6ah 0 0 hvwb gei0 2ilb 0 0 98j1 0 0 0 0",-9989],
    ["10324",0,1,"2d9wo te7l 9apn 0 0 0 0 9j5c 50h fh8 0 rofl 0 0 55 14h8 ovb8 0 7y4 0 0 p58b 1op l86 bua 9a5",-9995],
    ["10324",0,2,"2gk9x v7yh 9vwe 0 0 0 0 cm8p kjo e0m 25u mr02 0 5doo zu3 9s9 gry0 8acg 3jz 0 t6y 76vw 84o5 c1t 0 0",-9978],
    ["10324",0,3,"4cii5 19l8v 0 0 0 0 0 0 0 92aq 3602 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74044],
    ["10324",0,4,"2fzaw lw6a udc2 1o9n 0 0 0 7rla 8ro hd1 gt0 0 14ou 0 0 0 yxeh 59nv 44hr 6n5 zec dpdy 2dnk 7oe 3zh fg7",-10019],
    ["10324",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["10324",1,1,"3b34f ry6p 0 0 0 0 0 nzp6 1s4e s8g gtx 0 0 0 0 67u6 0 k8wu 8wjp 48gl 0 0 0 0 b96 cub",-9998],
    ["10324",1,2,"3b34f 1ufsr 2f0c 0 0 0 0 h7oe 0 96fw 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-9998],
    ["10324",1,3,"30g99 ekaf 7dry 0 0 0 0 o7vu 2mc3 cgt 4ht 0 cmxw 0 0 0 0 s33q 97kd 0 0 0 55ng 182g b7r 0",-9996],
    ["10324",1,4,"2yn53 gsr5 7r8w 0 0 0 0 l2oi 2oze 0 4mp dvnt 7t8h 0 0 glo 0 p99l 5r0y 0 0 0 5ore e28 0 0",-9989],
    ["10324",1,5,"2kmnj oeay 2y40 0 0 0 0 i24e 0 mlq mlq g7fk kufh 0 0 0 0 ksrg 0 0 2xw2 0 cun2 0 0 1ehy",-10002],
    ["10324",2,2,"35elm 16r5b 0 0 0 0 0 fafl 161 tct qkx y34u 0 0 hk avg 0 0 0 0 1fv9 0 0 2flt 2cqq o1y",-9988],
    ["10324",2,3,"3587b z3a5 3dkt 19nc 1fnr 0 0 d452 s1o 4525 33y7 u919 3r3d 1qr8 0 0 0 hnc 1gy1 0 0 0 0 0 1307 0",-9989],
    ["10324",2,4,"1b14h 14dov 0 0 0 1teh 0 0 aitn 0 0 y7d3 0 0 0 0 0 je0c y3f0 0 0 0 0 imxo 89a9 0",-3061166],
    ["10324",2,5,"1wdub resx 4ib5 3ngc pag 0 0 0 190r yoh 1fqs 1if7r d6el 0 21x3 0 0 h4iy 36p1 376l 508o 0 1z3 23by 4gsh 18mg",-10015],
    ["10324",3,3,"7wi7 2ex9u oqc6 0 0 0 0 0 7ttr 0 3s0v 4lym 0 0 5ia0 0 0 uu5u q448 0 0 0 0 9w17 67j3 0",-461901],
    ["10324",3,4,"0 2reht fle3 0 0 0 0 0 gs28 0 2r2c 0 0 0 0 8cri 0 j6rw yt54 0 0 0 hgcv 0 0 0",-1000],
    ["10324",3,5,"0 2pwdr gssc 0 0 0 a9cd 0 bbbt 0 2o4g 0 0 0 0 0 0 0 188db 1oae 29iv 0 r7wk 0 0 0",-1000],
    ["10324",4,4,"1omyd 73k4 6lv3 fd17 0 0 0 0 b88u 14et 0 1exoj a2yy f0d6 0 0 0 0 0 yf7u 0 0 na8 0 0 16gq",-3395932],
    ["10324",4,5,"0 0 0 2c79i 0 0 0 0 1moig 0 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0 0",-1000],
    ["10324",5,5,"0 2gvce rudn 0 0 q61x 0 0 0 0 0 0 0 0 0 0 0 0 1cesq n1h4 0 0 0 0 0 0",-998],
    ["10342",0,0,"3b34f psod b18g 9b0d 0 61vh 0 0 0 0 3omi 734t 0 0 0 0 wade 0 0 0 0 0 0 0 0 0",-73983],
    ["10342",0,1,"3ecjz cd8m bj9n 0 0 0 ao64 0 o81 9h0 9oz fk82 fxgs 0 0 0 a87w 8e1t 3gd4 qxb tfw 0 0 5cz p4s 88t",-74063],
    ["10342",0,2,"2mzar ieyr fgoq 0 0 0 alda 0 26tr in 0 0 0 h4ql 9o0 2iud nf79 g6gm 0 0 0 4dk6 82j1 kdz 0 4zy",-594310],
    ["10342",0,3,"2pmd3 mdiu hxcg 0 ogh 0 99a2 0 6vm 656 4uu 9t9y gp9 rw0 b36r pww njbd 82v3 3r8k 0 0 4fbj 2qv1 bjl 93b 0",-10025],
    ["10342",0,4,"2lyuq ln3s k8rb 0 0 0 94nl 0 4wl 17y 2ji 0 1p8t 5w6o aga2 0 ugk0 7zzm 1cjo 0 0 73eu 3sac 1j6 0 bza",-74229],
    ["10342",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["10342",1,1,"3423j yo1t 42fr 0 0 0 dgbd 0 4tt 5iv 67w 1665a 0 0 0 0 0 2c3w 0 1de 0 0 19r6 1e6l 1dtf 1170",-10012],
    ["10342",1,2,"2quzk p92a 73wk 0 0 0 gc2k 0 gcw 95e ijb tr4t 0 428l 0 1kw 0 lhhh 0 ajj 0 0 95rn nl8 0 3n4",-10001],
    ["10342",1,3,"2kz7f n839 71mv 0 0 0 p14h 0 bqa 179b gp1 0 348o 54lz 0 0 0 z94l 3qtc 0 p7j 0 fjzf 3yt fp3 nt",-10012],
    ["10342",1,4,"2n8ws uwgc 0 0 0 0 nl23 0 kfc ehd 7c2 6jk8 0 0 0 81jz 0 q6qt 6mzg 1eo9 eg2 0 cid7 10ga 4jx k1q",-10018],
    ["10342",1,5,"2o7ec rfyx 0 0 0 0 ne8l 0 m0r il1 awn duao dz8h 0 0 0 0 k8qv 3vbg 0 1kxi 0 bvr5 0 fyc p4",-9998],
    ["10342",2,2,"340fy 14mrk aa3 0 0 0 e6aj 0 14iq mgu 77l 14ats 0 0 0 0 0 7q4 zdn 0 0 0 0 1tto 18ip psn",-10004],
    ["10342",2,3,"0 3c69l 1980 0 0 0 0 0 22u5 4iri 0 0 0 0 0 0 0 1bi6t 0 bl94 0 0 0 ny31 39fm 0",-998],
    ["10342",2,4,"1b14h 14dov 0 0 0 1teh 0 0 aitn 0 0 y7d3 0 0 0 0 0 je0c y3f0 0 0 0 0 imxo 89a9 0",-3061166],
    ["10342",2,5,"3d279 vxcz 0 0 0 0 9dif 0 3cy4 0 0 14m55 0 0 0 0 0 lvv 522h 0 0 0 0 26wk 0 512",-4198506],
    ["10342",3,3,"7wi7 2ex9u oqc6 0 0 0 0 0 7ttr 0 3s0v 4lym 0 0 5ia0 0 0 uu5u q448 0 0 0 0 9w17 67j3 0",-461901],
    ["10342",3,4,"0 2reht fle3 0 0 0 0 0 gs28 0 2r2c 0 0 0 0 8cri 0 j6rw yt54 0 0 0 hgcv 0 0 0",-1000],
    ["10342",3,5,"0 2pwdr gssc 0 0 0 a9cd 0 bbbt 0 2o4g 0 0 0 0 0 0 0 188db 1oae 29iv 0 r7wk 0 0 0",-1000],
    ["10342",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-2281591],
    ["10342",4,5,"0 gx8m 0 18m9 0 0 5m0n 0 h5gm 0 cn9 0 1bqqc 0 0 0 0 iyy ffeo t4l1 1hv28 0 cf93 m5 0 dxg1",-1003],
    ["10342",5,5,"0 1bfat 0 0 0 0 2ngh4 0 0 0 0 0 0 0 0 0 0 0 0 1guc2 ilxt 0 0 0 0 0",-1001],
    ["10423",0,0,"41z98 slf9 0 0 0 hxw9 0 0 0 0 0 0 0 0 0 0 lth3 0 0 0 0 0 0 0 0 0",-10432435],
    ["10423",0,1,"2roh1 ecov 0 bzwd 7a05 2ehb 0 0 0 9o4 4om 4t1w 2j40 8ns dw04 2t7 10m70 0 3u93 5l8 0 eo88 0 zsc egj 0",-372566],
    ["10423",0,2,"2rktb 17hix a6xs 0 0 xbx tb 0 0 0 akx c1su 0 0 5fc9 0 12g3z 2325 1p2y 0 0 0 0 4nj 0 0",-1457413],
    ["10423",0,3,"2rwh6 17cv8 a2fd 0 0 sty tp 0 0 0 aq2 bqhj 0 0 5hz6 0 12fez 22x6 253h 0 0 0 0 0 0 0",-1677414],
    ["10423",0,4,"2y9qe v5vm 0 duo4 0 4vbs 25yl 0 0 1zo7 0 0 0 0 0 0 w8cy cnhb 27us 0 0 612g w1l 0 0 0",-74084],
    ["10423",0,5,"2r3ok 145vo atp7 0 0 r4r 0 0 0 0 0 9ot7 6wfl 44bi 1dls 1dls 140vs 0 0 0 0 0 0 0 0 0",-1389521],
    ["10423",1,1,"3b34f ihuw ib 0 0 pigw 0 0 0 8c0 3csw 0 0 0 c6q6 0 0 qvzo 4pw 66nr 107a 0 0 xn8 0 b0f",-9998],
    ["10423",1,2,"2ywpu miyw 0 0 0 iub3 0 0 odl e6w bxo edht 0 0 9ycc 5jby 0 pwmr 1ovx 0 njm 0 5val lkq 0 2g7",-10003],
    ["10423",1,3,"2nutd ab8w 46dp 0 0 70a7 0 0 0 0 mzi 0 0 0 0 0 0 19qz1 5jij 1j8o 0 0 169oa 0 18xl 0",-9333043],
    ["10423",1,4,"2xk7w gp3n ihz 0 0 i6f9 0 0 0 0 0 mxrt d79v 0 5i0i 3syr 0 lzkg 0 0 4nb 0 57un 9yj br6 0",-10005],
    ["10423",1,5,"2wvf9 e1xa 1irz 0 0 hb4d 0 0 30s 125w 4lc o1o2 jpqu 51mj 0 0 0 j2g9 dbn xrc 0 0 4n5x rso 0 phq",-10000],
    ["10423",2,2,"32k92 zksj 17bt 0 0 btk6 0 0 2lc ce3 mn8 1f584 0 0 0 0 0 0 0 0 0 0 0 1kn9 1em7 0",-10002],
    ["10423",2,3,"2ulyu 1s1zk 66h 0 0 0 0 0 56p 0 0 0 0 0 0 0 0 mgwh k7oe 0 0 0 0 24zu 2j5k 0",-4014048],
    ["10423",2,4,"zcqq x10l 39i 0 0 30l 0 0 atrf 0 0 1e6a5 0 0 0 0 74oy jyvt x878 0 0 0 0 bcqk crsc bnz",-2118287],
    ["10423",2,5,"21iwv fizg 0 0 2wk7 0 0 0 5jhp 5aew 9lbd waqi cs3n 0 0 2v85 0 81nv km37 9ad7 0 0 0 0 4jmi bikc",-10000],
    ["10423",3,3,"1y6yi pfu5 0 0 0 e2tr 0 0 q9c 0 9sp 1xfvf 0 0 0 0 a21v 98a9 aydh 0 4a3 0 1xuh 0 18kj n3a",-4329284],
    ["10423",3,4,"tcd9 1qohk 0 0 0 sun6 0 0 0 0 0 180jw 0 0 0 0 0 0 uo0t 0 0 0 0 irz4 0 0",-4001],
    ["10423",3,5,"1qhe8 mdq3 ld0 0 0 alk3 0 0 841 0 32es 1ghhp 0 0 0 0 0 9eh5 cvny sjcz 0 0 0 0 a2dt 1m41",-329625],
    ["10423",4,4,"2sxcx 1499b 0 0 0 c5bg 0 0 0 0 18g4 1iawb 0 0 0 0 0 4s1i 0 oq6 0 0 0 0 0 0",-10005],
    ["10423",4,5,"0 27wbu 9ojq 0 0 0 0 0 0 1hawe 0 0 0 0 0 0 0 0 0 1nvi3 0 0 cy0 0 0 b7tr",-998],
    ["10423",5,5,"2c6e0 b0po 4vwi 0 0 7yft 0 0 6spi aj4b 0 1d3q6 hii6 0 0 0 0 0 0 82a0 8ql1 0 1xva 3ltd 0 0",-3048034],
    ["10432",0,0,"41z98 slf9 0 0 0 hxw9 0 0 0 0 0 0 0 0 0 0 lth3 0 0 0 0 0 0 0 0 0",-10432435],
    ["10432",0,1,"2roh1 ecov 0 bzwd 7a05 2ehb 0 0 0 9o4 4om 4t1w 2j40 8ns dw04 2t7 10m70 0 3u93 5l8 0 eo88 0 zsc egj 0",-372566],
    ["10432",0,2,"2rktb 17hix a6xs 0 0 xbx tb 0 0 0 akx c1su 0 0 5fc9 0 12g3z 2325 1p2y 0 0 0 0 4nj 0 0",-1457413],
    ["10432",0,3,"2rwh6 17cv8 a2fd 0 0 sty tp 0 0 0 aq2 bqhj 0 0 5hz6 0 12fez 22x6 253h 0 0 0 0 0 0 0",-1677414],
    ["10432",0,4,"2y9qe v5vm 0 duo4 0 4vbs 25yl 0 0 1zo7 0 0 0 0 0 0 w8cy cnhb 27us 0 0 612g w1l 0 0 0",-74084],
    ["10432",0,5,"2r3ok 145vo atp7 0 0 r4r 0 0 0 0 0 9ot7 6wfl 44bi 1dls 1dls 140vs 0 0 0 0 0 0 0 0 0",-1389521],
    ["10432",1,1,"3b34f ihuw ib 0 0 pigw 0 0 0 8c0 3csw 0 0 0 c6q6 0 0 qvzo 4pw 66nr 107a 0 0 xn8 0 b0f",-9998],
    ["10432",1,2,"2ywpu miyw 0 0 0 iub3 0 0 odl e6w bxo edht 0 0 9ycc 5jby 0 pwmr 1ovx 0 njm 0 5val lkq 0 2g7",-10003],
    ["10432",1,3,"2nutd ab8w 46dp 0 0 70a7 0 0 0 0 mzi 0 0 0 0 0 0 19qz1 5jij 1j8o 0 0 169oa 0 18xl 0",-9333043],
    ["10432",1,4,"2xk7w gp3n ihz 0 0 i6f9 0 0 0 0 0 mxrt d79v 0 5i0i 3syr 0 lzkg 0 0 4nb 0 57un 9yj br6 0",-10005],
    ["10432",1,5,"2wvf9 e1xa 1irz 0 0 hb4d 0 0 30s 125w 4lc o1o2 jpqu 51mj 0 0 0 j2g9 dbn xrc 0 0 4n5x rso 0 phq",-10000],
    ["10432",2,2,"32k92 zksj 17bt 0 0 btk6 0 0 2lc ce3 mn8 1f584 0 0 0 0 0 0 0 0 0 0 0 1kn9 1em7 0",-10002],
    ["10432",2,3,"2ulyu 1s1zk 66h 0 0 0 0 0 56p 0 0 0 0 0 0 0 0 mgwh k7oe 0 0 0 0 24zu 2j5k 0",-4014048],
    ["10432",2,4,"1b14h 14dov 0 0 0 1teh 0 0 aitn 0 0 y7d3 0 0 0 0 0 je0c y3f0 0 0 0 0 imxo 89a9 0",-3061166],
    ["10432",2,5,"21iwv fizg 0 0 2wk7 0 0 0 5jhp 5aew 9lbd waqi cs3n 0 0 2v85 0 81nv km37 9ad7 0 0 0 0 4jmi bikc",-10000],
    ["10432",3,3,"1y6yi pfu5 0 0 0 e2tr 0 0 q9c 0 9sp 1xfvf 0 0 0 0 a21v 98a9 aydh 0 4a3 0 1xuh 0 18kj n3a",-4329284],
    ["10432",3,4,"tcd9 1qohk 0 0 0 sun6 0 0 0 0 0 180jw 0 0 0 0 0 0 uo0t 0 0 0 0 irz4 0 0",-4001],
    ["10432",3,5,"1qhe8 mdq3 ld0 0 0 alk3 0 0 841 0 32es 1ghhp 0 0 0 0 0 9eh5 cvny sjcz 0 0 0 0 a2dt 1m41",-329625],
    ["10432",4,4,"2sxcx 1499b 0 0 0 c5bg 0 0 0 0 18g4 1iawb 0 0 0 0 0 4s1i 0 oq6 0 0 0 0 0 0",-10005],
    ["10432",4,5,"0 27wbu 9ojq 0 0 0 0 0 0 1hawe 0 0 0 0 0 0 0 0 0 1nvi3 0 0 cy0 0 0 b7tr",-998],
    ["10432",5,5,"2c6e0 b0po 4vwi 0 0 7yft 0 0 6spi aj4b 0 1d3q6 hii6 0 0 0 0 0 0 82a0 8ql1 0 1xva 3ltd 0 0",-3048034],
    ["14023",0,0,"2n9p5 hm80 1hta3 0 0 0 0 0 0 0 0 0 0 0 0 0 1bmuk 0 0 0 0 0 0 0 0 0",-4001],
    ["14023",0,1,"2n9p5 eagd 1ifcy 0 0 0 0 0 1rm6 0 byx 0 0 0 0 0 1bmuk 0 0 0 0 0 0 0 0 m3o",-4005],
    ["14023",0,2,"4nddj 258h 0 0 0 krxg 0 0 0 0 0 o1ic 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74008],
    ["14023",0,3,"2n9p5 eagd 1ifcy 0 0 0 0 0 1rm6 0 byx 0 0 0 0 0 1bmuk 0 0 0 0 0 0 0 0 m3o",-4005],
    ["14023",0,4,"4wu4y o8q 0 0 0 l5e6 0 0 0 0 28f4 dfuu 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74026],
    ["14023",0,5,"4wu4y o8q 0 0 0 l5e6 0 0 0 0 28f4 dfuu 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74026],
    ["14023",1,1,"55ykt 0 0 0 0 nxlo 0 0 0 0 2b8w azn 0 0 0 0 0 1tms 0 0 0 0 0 0 0 0",-73957],
    ["14023",1,2,"4nddj 258h 0 0 0 krxg 0 0 0 0 0 o1ic 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74008],
    ["14023",1,3,"4nddj 258h 0 0 0 krxg 0 0 0 0 0 o1ic 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74008],
    ["14023",1,4,"4nddj 258h 0 0 0 krxg 0 0 0 0 0 o1ic 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74008],
    ["14023",1,5,"0 0 qbd 0 0 1frdf 0 0 0 gywx kp19 0 0 0 0 8vhc 0 0 17uno 0 0 0 0 0 ofi7 1b0ro",-1000],
    ["14023",2,2,"559sx 0 0 0 0 kabi 0 0 0 0 0 3zr1 0 0 0 0 0 0 4s6d 0 0 0 0 0 0 0",-73961],
    ["14023",2,3,"559sx 0 0 0 0 kabi 0 0 0 0 0 3zr1 0 0 0 0 0 0 4s6d 0 0 0 0 0 0 0",-73961],
    ["14023",2,4,"559sx 0 0 0 0 kabi 0 0 0 0 0 3zr1 0 0 0 0 0 0 4s6d 0 0 0 0 0 0 0",-73961],
    ["14023",2,5,"559sx 0 0 0 0 kabi 0 0 0 0 0 3zr1 0 0 0 0 0 0 4s6d 0 0 0 0 0 0 0",-73961],
    ["14023",3,3,"1lyyv gisq 0 27ag 2x36 2xy4 sxm 0 0 0 34w 2fbg6 0 0 0 0 0 17kft 0 0 0 0 0 0 0 0",-74068],
    ["14023",3,4,"531sh 0 0 0 0 osw7 0 0 0 0 0 6hd4 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-73996],
    ["14023",3,5,"39jgw 0 0 0 2n8q 8pjs 1itt n2x 0 0 0 1nskn 0 0 0 0 67y1 c30t 50q1 0 0 0 5m7 0 0 0",-219868],
    ["14023",4,4,"0 0 0 0 0 0 3i7te 0 0 0 0 0 0 0 b2mj 0 0 0 0 1zg9v 5lc0 0 0 0 0 0",-1001],
    ["14023",4,5,"0 9tba 0 0 0 0 3p2go 0 0 0 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0 0",-1000],
    ["14023",5,5,"g7ui 0 7802 0 0 0 88gd 0 ohtl 1zwu 0 m3qm dmfj 1mpvk 0 0 0 0 0 1iiwv 6cis uj4 0 0 0 0",-908999],
    ["14032",0,0,"2n9p5 hm80 1hta3 0 0 0 0 0 0 0 0 0 0 0 0 0 1bmuk 0 0 0 0 0 0 0 0 0",-4001],
    ["14032",0,1,"2n9p5 eagd 1ifcy 0 0 0 0 0 1rm6 0 byx 0 0 0 0 0 1bmuk 0 0 0 0 0 0 0 0 m3o",-4005],
    ["14032",0,2,"4nddj 258h 0 0 0 krxg 0 0 0 0 0 o1ic 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74008],
    ["14032",0,3,"2n9p5 eagd 1ifcy 0 0 0 0 0 1rm6 0 byx 0 0 0 0 0 1bmuk 0 0 0 0 0 0 0 0 m3o",-4005],
    ["14032",0,4,"4wu4y o8q 0 0 0 l5e6 0 0 0 0 28f4 dfuu 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74026],
    ["14032",0,5,"4wu4y o8q 0 0 0 l5e6 0 0 0 0 28f4 dfuu 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74026],
    ["14032",1,1,"55ykt 0 0 0 0 nxlo 0 0 0 0 2b8w azn 0 0 0 0 0 1tms 0 0 0 0 0 0 0 0",-73957],
    ["14032",1,2,"4nddj 258h 0 0 0 krxg 0 0 0 0 0 o1ic 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74008],
    ["14032",1,3,"4nddj 258h 0 0 0 krxg 0 0 0 0 0 o1ic 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74008],
    ["14032",1,4,"4nddj 258h 0 0 0 krxg 0 0 0 0 0 o1ic 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74008],
    ["14032",1,5,"0 0 qbd 0 0 1frdf 0 0 0 gywx kp19 0 0 0 0 8vhc 0 0 17uno 0 0 0 0 0 ofi7 1b0ro",-1000],
    ["14032",2,2,"559sx 0 0 0 0 kabi 0 0 0 0 0 3zr1 0 0 0 0 0 0 4s6d 0 0 0 0 0 0 0",-73961],
    ["14032",2,3,"559sx 0 0 0 0 kabi 0 0 0 0 0 3zr1 0 0 0 0 0 0 4s6d 0 0 0 0 0 0 0",-73961],
    ["14032",2,4,"559sx 0 0 0 0 kabi 0 0 0 0 0 3zr1 0 0 0 0 0 0 4s6d 0 0 0 0 0 0 0",-73961],
    ["14032",2,5,"559sx 0 0 0 0 kabi 0 0 0 0 0 3zr1 0 0 0 0 0 0 4s6d 0 0 0 0 0 0 0",-73961],
    ["14032",3,3,"1lyyv gisq 0 27ag 2x36 2xy4 sxm 0 0 0 34w 2fbg6 0 0 0 0 0 17kft 0 0 0 0 0 0 0 0",-74068],
    ["14032",3,4,"531sh 0 0 0 0 osw7 0 0 0 0 0 6hd4 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-73996],
    ["14032",3,5,"39jgw 0 0 0 2n8q 8pjs 1itt n2x 0 0 0 1nskn 0 0 0 0 67y1 c30t 50q1 0 0 0 5m7 0 0 0",-219868],
    ["14032",4,4,"0 0 0 0 0 0 3i7te 0 0 0 0 0 0 0 b2mj 0 0 0 0 1zg9v 5lc0 0 0 0 0 0",-1001],
    ["14032",4,5,"0 9tba 0 0 0 0 3p2go 0 0 0 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0 0",-1000],
    ["14032",5,5,"g7ui 0 7802 0 0 0 88gd 0 ohtl 1zwu 0 m3qm dmfj 1mpvk 0 0 0 0 0 1iiwv 6cis uj4 0 0 0 0",-908999]
  ]},
  {"p":[0,0,1,1,3],"n":5422,"chambers":[
    ["01234",0,0,"3b34f nfan dmm5 0 0 3ghs 0 0 0 0 0 z8zw 0 0 0 0 jhix 0 0 0 0 0 0 0 0 0",-74029],
    ["01234",0,1,"3t3na f1bs 0 0 0 ie1g 0 0 8v1l 0 2obz cydz 0 0 0 0 dsqt 5iiy 0 0 0 0 0 0 0 0",-9189794],
    ["01234",0,2,"2uhno k0dv iov 0 kob1 eud 1u3r 0 0 0 1z 0 0 0 c14q 0 143f0 4pni wal 0 0 5utg 21z 4qn2 0 0",-5173037],
    ["01234",0,3,"2osuv d1v0 dhda 0 0 107v mmk 0 0 0 0 okcp 1tm2 4mai 11lr 9uj ulzj uri 1j8h 0 17rr jtzh 0 1skl s05 f38",-74052],
    ["01234",0,4,"2qwlp c352 0 0 0 7f1n 0 0 0 0 0 0 0 0 9w26 0 14bum 6e9u 0 0 rmvh 8fgl 38qr 0 0 0",-5477374],
    ["01234",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["01234",1,1,"4ekja 0 7g4 0 0 1sm5 21kz 0 3g72 303g 3n7w 6opb 0 0 0 0 0 dcoq d6io 6ueh 0 0 18ne bea 0 0",-73943],
    ["01234",1,2,"3aho0 7inl 0 0 0 iln3 iln3 0 0 1jdn 1jdn 94go 0 0 0 0 0 w32t 0 0 1wim 0 4xmo 0 0 0",-74122],
    ["01234",1,3,"2y4kk r4o 1azb 0 0 0 1tne 9hg 7vd c5q 0 1dy67 35mk 1fxu 0 0 5nq0 mikw 75d3 0 0 0 bvgc 1k6o 75r 0",-7526841],
    ["01234",1,4,"2l52f 2f0k 0 0 0 0 0 0 3qc6 0 0 1jkgy 0 0 0 0 9de2 g9fz 6v2a 7trb 0 10nw 9vn2 0 7opw kh7",-6949663],
    ["01234",1,5,"32nrv 43xk 0 0 0 1o70 3hmv 0 0 26k3 0 1i6bj 5lub 3d13 356p 0 1om gqv9 0 0 0 0 4xjg 0 i8q 3p8s",-74173],
    ["01234",2,2,"13j4s 141ex 0 0 0 vvl 0 0 0 i3n 0 297oo 0 0 0 0 0 1cirm 0 0 0 0 0 25m8 0 1hgd",-2324570],
    ["01234",2,3,"2m66u vmdv 0 0 0 3nri 0 0 0 0 1adm 1meig 0 0 0 0 0 m31j 0 0 0 0 4k 0 33ng 0",-329988],
    ["01234",2,4,"1b14h 14dov 0 0 0 1teh 0 0 aitn 0 0 y7d3 0 0 0 0 0 je0c y3f0 0 0 0 0 imxo 89a9 0",-3061166],
    ["01234",2,5,"1qgx2 m694 0 0 0 1x8x 0 0 9q7m 0 3q9k 1nijh 0 0 0 0 0 2qb8 k96g 0 0 0 0 elsg 41nx d5o0",-3578262],
    ["01234",3,3,"1nxvi zyq 0 0 0 9p71 0 0 0 0 0 218pe yyrd 0 0 0 1xmu 0 xjwx 0 0 0 0 0 0 0",-3356928],
    ["01234",3,4,"1usqi u1b6 1vd0 0 0 e5aj 0 0 iwj z0b 0 1v67g 0 0 0 0 27n9 hiup a2ol 0 0 0 0 0 1k92 1fss",-3740847],
    ["01234",3,5,"2x3xm gnq6 0 0 0 1beg 0 0 1ro0 0 1u5v 21ork 0 0 0 9aw 0 12zb 5ek3 4d1e 0 0 0 0 0 2uii",-6018505],
    ["01234",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-2281591],
    ["01234",4,5,"39ez3 492b 0 0 0 0 0 0 0 0 0 15s73 0 0 0 0 0 0 12nkb 1g1y 7tva 0 0 0 0 2ux0",-12451824],
    ["01234",5,5,"z50v 4gt6 21d7 0 0 6ogy 0 0 mvco 0 bo3m khxi 9b0s 1epmq 0 0 0 1e62 dtda inrw eecv 0 0 0 2oo9 0",-2050337],
    ["01243",0,0,"3b34f nfan dmm5 0 0 3ghs 0 0 0 0 0 z8zw 0 0 0 0 jhix 0 0 0 0 0 0 0 0 0",-74029],
    ["01243",0,1,"2sf9q beg6 spkz 0 0 515e 0 515e 0 0 0 6x5i d4gc f2s 60jv f2s z0nl 1clh 0 0 0 0 gvv 0 0 0",-9997],
    ["01243",0,2,"2r78j cfqs uyqr 0 0 3mll 0 3m6e wz p 3iu 0 7a6s 3p3w 7ygz 2gj1 13mzd 2dw8 0 0 dki 0 1fq bzx 0 6wx",-9975],
    ["01243",0,3,"2midl iey7 0 0 0 0 0 0 3tfo 0 izc 0 0 0 0 0 lwef uxcy 0 0 0 0 173bh 0 0 1586",-9259970],
    ["01243",0,4,"2qwlp c352 0 0 0 7f1n 0 0 0 0 0 0 0 0 9w26 0 14bum 6e9u 0 0 rmvh 8fgl 38qr 0 0 0",-5477374],
    ["01243",0,5,"2tibm 96e3 qc9a 0 0 ufq 0 0 2lud x76 wu2 0 0 gm73 gv3 a426 16452 0 4x3 11in 0 0 0 9u5 5pc x67",-69946],
    ["01243",1,1,"3o5l8 5kxp 23rp 0 0 1bcb 0 14nh cv5 0 2u6 1nqxr 4eqc 0 0 0 0 5ey6 0 k0v khd 0 0 fxf h05 0",-219346],
    ["01243",1,2,"3dnwt 4h8 970 0 0 2mlr 0 1u8h f01 9kb 0 1buls 0 0 67r3 1sai 0 jndh 0 0 0 0 avqb bqp flv 0",-332940],
    ["01243",1,3,"3eoi7 vmd 0 0 0 154r 0 a0w 12xw 0 1p7 1v9bh 5097 6a42 0 0 0 6pjb sdx 0 0 0 enj 1kru 738 0",-74153],
    ["01243",1,4,"2fxfo bh7u 67wh 0 0 8zdp 0 2xij 0 0 0 1xlyx 0 0 0 0 0 fg7p 0 0 0 0 0 6fgh 5ayi 0",-10013],
    ["01243",1,5,"2zqm9 796q 0 0 0 13nn 0 0 n2d 0 0 1qb9d 0 2kp 0 15to 262e ewpp 0 1ctf 7nhg 0 4sh5 0 1sut 1dg7",-73987],
    ["01243",2,2,"13j4s 141ex 0 0 0 vvl 0 0 0 i3n 0 297oo 0 0 0 0 0 1cirm 0 0 0 0 0 25m8 0 1hgd",-2324570],
    ["01243",2,3,"361ug fp7u 2bh 0 0 1g72 0 12fd an 0 0 22obc 0 29ed 0 0 0 0 2htq 0 0 0 0 28qu bgo 0",-240231],
    ["01243",2,4,"2gx4n uki4 0 0 0 1cmo 0 0 0 0 0 1y0e7 0 0 0 0 0 85q8 4jlj 3vly 0 0 1n13 2u1z 1pqp pmp",-530403],
    ["01243",2,5,"1tobf o8a3 0 0 0 0 0 0 4ebg 0 a5p6 1jj1p 0 0 3pq 0 0 nq2w a177 4xbw 0 0 0 6fv9 40rl 53fg",-4690655],
    ["01243",3,3,"2rf1u f2t8 1er1 0 0 1dy5 0 0 0 34i 0 2biei 0 0 0 0 0 18x4 ajx8 0 0 0 0 0 1n48 0",-5567138],
    ["01243",3,4,"23okx tb32 0 0 0 b54w 0 0 0 0 mfr 1ugxq 4fir 0 0 0 kuw ir4y 57vf 0 0 0 0 0 1hno mts",-4238270],
    ["01243",3,5,"2ja2r irk9 2qv1 0 0 3t7d 0 0 0 1bmf 6vf3 1q2bz 0 0 0 0 0 4uz8 4abm 9u6r 0 0 0 0 kl5 7ww6",-5244297],
    ["01243",4,4,"1gy9a vrr d93v 0 0 7by 0 0 0 0 0 24h2v uvzf 0 0 0 0 0 mwtp grp0 0 0 0 0 0 0",-2965612],
    ["01243",4,5,"2zaq0 j6ke 6mkr 0 0 1dor 0 0 0 0 8iy 1xv4g 1891 0 0 0 0 0 48ma 40n8 0 0 0 0 0 9by",-3753132],
    ["01243",5,5,"0 0 0 0 0 0 0 0 0 3me4u chn3 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0",-1001],
    ["01324",0,0,"3b34f nfan dmm5 0 0 3ghs 0 0 0 0 0 z8zw 0 0 0 0 jhix 0 0 0 0 0 0 0 0 0",-74029],
    ["01324",0,1,"3t3na f1bs 0 0 0 ie1g 0 0 8v1l 0 2obz cydz 0 0 0 0 dsqt 5iiy 0 0 0 0 0 0 0 0",-9189794],
    ["01324",0,2,"2uhno k0dv iov 0 kob1 eud 1u3r 0 0 0 1z 0 0 0 c14q 0 143f0 4pni wal 0 0 5utg 21z 4qn2 0 0",-5173037],
    ["01324",0,3,"2osuv d1v0 dhda 0 0 107v mmk 0 0 0 0 okcp 1tm2 4mai 11lr 9uj ulzj uri 1j8h 0 17rr jtzh 0 1skl s05 f38",-74052],
    ["01324",0,4,"2qwlp c352 0 0 0 7f1n 0 0 0 0 0 0 0 0 9w26 0 14bum 6e9u 0 0 rmvh 8fgl 38qr 0 0 0",-5477374],
    ["01324",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["01324",1,1,"4ekja 0 7g4 0 0 1sm5 21kz 0 3g72 303g 3n7w 6opb 0 0 0 0 0 dcoq d6io 6ueh 0 0 18ne bea 0 0",-73943],
    ["01324",1,2,"3aho0 7inl 0 0 0 iln3 iln3 0 0 1jdn 1jdn 94go 0 0 0 0 0 w32t 0 0 1wim 0 4xmo 0 0 0",-74122],
    ["01324",1,3,"2y4kk r4o 1azb 0 0 0 1tne 9hg 7vd c5q 0 1dy67 35mk 1fxu 0 0 5nq0 mikw 75d3 0 0 0 bvgc 1k6o 75r 0",-7526841],
    ["01324",1,4,"33sr6 ysq 45o8 0 0 0 4qym 0 2r2x 18m5 0 11819 1bin 0 0 0 0 lnu0 c0sq 0 0 t4r av1h 1f4s 3cod 0",-506892],
    ["01324",1,5,"32nrv 43xk 0 0 0 1o70 3hmv 0 0 26k3 0 1i6bj 5lub 3d13 356p 0 1om gqv9 0 0 0 0 4xjg 0 i8q 3p8s",-74173],
    ["01324",2,2,"2cm43 wyfg 0 0 1lw6 0 0 0 0 kd6 61m 1z2qh 0 0 0 0 0 kolt 0 0 0 0 0 1j4i 14qi 0",-4738317],
    ["01324",2,3,"2m66u vmdv 0 0 0 3nri 0 0 0 0 1adm 1meig 0 0 0 0 0 m31j 0 0 0 0 4k 0 33ng 0",-329988],
    ["01324",2,4,"1b14h 14dov 0 0 0 1teh 0 0 aitn 0 0 y7d3 0 0 0 0 0 je0c y3f0 0 0 0 0 imxo 89a9 0",-3061166],
    ["01324",2,5,"1tobf o8a3 0 0 0 0 0 0 4ebg 0 a5p6 1jj1p 0 0 3pq 0 0 nq2w a177 4xbw 0 0 0 6fv9 40rl 53fg",-4690655],
    ["01324",3,3,"1nxvi zyq 0 0 0 9p71 0 0 0 0 0 218pe yyrd 0 0 0 1xmu 0 xjwx 0 0 0 0 0 0 0",-3356928],
    ["01324",3,4,"1usqi u1b6 1vd0 0 0 e5aj 0 0 iwj z0b 0 1v67g 0 0 0 0 27n9 hiup a2ol 0 0 0 0 0 1k92 1fss",-3740847],
    ["01324",3,5,"2x3xm gnq6 0 0 0 1beg 0 0 1ro0 0 1u5v 21ork 0 0 0 9aw 0 12zb 5ek3 4d1e 0 0 0 0 0 2uii",-6018505],
    ["01324",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-2281591],
    ["01324",4,5,"1uoz7 hhpg 8l37 0 0 0 3t13 0 6vsu 0 0 1k6co 0 0 0 0 0 5p8i 0 kj22 lk6a 0 0 0 0 6wmh",-3973066],
    ["01324",5,5,"g7ui 0 7802 0 0 0 88gd 0 ohtl 1zwu 0 m3qm dmfj 1mpvk 0 0 0 0 0 1iiwv 6cis uj4 0 0 0 0",-908999],
    ["01342",0,0,"3b34f nfan dmm5 0 0 3ghs 0 0 0 0 0 z8zw 0 0 0 0 jhix 0 0 0 0 0 0 0 0 0",-74029],
    ["01342",0,1,"2sf9q beg6 spkz 0 0 515e 0 515e 0 0 0 6x5i d4gc f2s 60jv f2s z0nl 1clh 0 0 0 0 gvv 0 0 0",-9997],
    ["01342",0,2,"2qvhs c85i uku7 0 0 4gi1 0 4fe8 1bi 14q 77b 0 810c 1x6k 895v 2655 12ers 3ju6 0 0 0 0 lqv fhu 0 4o1",-10000],
    ["01342",0,3,"2midl iey7 0 0 0 0 0 0 3tfo 0 izc 0 0 0 0 0 lwef uxcy 0 0 0 0 173bh 0 0 1586",-9259970],
    ["01342",0,4,"2qwlp c352 0 0 0 7f1n 0 0 0 0 0 0 0 0 9w26 0 14bum 6e9u 0 0 rmvh 8fgl 38qr 0 0 0",-5477374],
    ["01342",0,5,"2tibm 96e3 qc9a 0 0 ufq 0 0 2lud x76 wu2 0 0 gm73 gv3 a426 16452 0 4x3 11in 0 0 0 9u5 5pc x67",-69946],
    ["01342",1,1,"3o5l8 5kxp 23rp 0 0 1bcb 0 14nh cv5 0 2u6 1nqxr 4eqc 0 0 0 0 5ey6 0 k0v khd 0 0 fxf h05 0",-219346],
    ["01342",1,2,"3dnwt 4h8 970 0 0 2mlr 0 1u8h f01 9kb 0 1buls 0 0 67r3 1sai 0 jndh 0 0 0 0 avqb bqp flv 0",-332940],
    ["01342",1,3,"3eoi7 vmd 0 0 0 154r 0 a0w 12xw 0 1p7 1v9bh 5097 6a42 0 0 0 6pjb sdx 0 0 0 enj 1kru 738 0",-74153],
    ["01342",1,4,"2l52f 2f0k 0 0 0 0 0 0 3qc6 0 0 1jkgy 0 0 0 0 9de2 g9fz 6v2a 7trb 0 10nw 9vn2 0 7opw kh7",-6949663],
    ["01342",1,5,"2zqm9 796q 0 0 0 13nn 0 0 n2d 0 0 1qb9d 0 2kp 0 15to 262e ewpp 0 1ctf 7nhg 0 4sh5 0 1sut 1dg7",-73987],
    ["01342",2,2,"13j4s 141ex 0 0 0 vvl 0 0 0 i3n 0 297oo 0 0 0 0 0 1cirm 0 0 0 0 0 25m8 0 1hgd",-2324570],
    ["01342",2,3,"3brz6 cnqi 0 1m1w 0 86y 0 0 5cp 0 0 20txw 0 0 0 0 0 0 4mr1 0 0 0 0 26uy 53d 0",-1166814],
    ["01342",2,4,"zcqq x10l 39i 0 0 30l 0 0 atrf 0 0 1e6a5 0 0 0 0 74oy jyvt x878 0 0 0 0 bcqk crsc bnz",-2118287],
    ["01342",2,5,"1tobf o8a3 0 0 0 0 0 0 4ebg 0 a5p6 1jj1p 0 0 3pq 0 0 nq2w a177 4xbw 0 0 0 6fv9 40rl 53fg",-4690655],
    ["01342",3,3,"1nxvi zyq 0 0 0 9p71 0 0 0 0 0 218pe yyrd 0 0 0 1xmu 0 xjwx 0 0 0 0 0 0 0",-3356928],
    ["01342",3,4,"1usqi u1b6 1vd0 0 0 e5aj 0 0 iwj z0b 0 1v67g 0 0 0 0 27n9 hiup a2ol 0 0 0 0 0 1k92 1fss",-3740847],
    ["01342",3,5,"2x3xm gnq6 0 0 0 1beg 0 0 1ro0 0 1u5v 21ork 0 0 0 9aw 0 12zb 5ek3 4d1e 0 0 0 0 0 2uii",-6018505],
    ["01342",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-2281591],
    ["01342",4,5,"0 27wbu 9ojq 0 0 0 0 0 0 1hawe 0 0 0 0 0 0 0 0 0 1nvi3 0 0 cy0 0 0 b7tr",-998],
    ["01342",5,5,"16t2x 8jtm ek3e 0 0 0 0 0 waw 5u8 1an4 2chnn 39ye 0 1847 hq2q 4xpj 66o7 1z0p 5o7b csim 0 103a 3bna lzn 2um4",-3997],
    ["01423",0,0,"2n9p5 19ovu ryji 0 0 0 0 0 39ez 0 0 0 0 0 0 0 m1xk 0 0 0 0 k3ks 0 0 0 0",-4001],
    ["01423",0,1,"32e1u 8d6z mhyc 0 0 0 1fu1 pb6 53n 5x7 0 yf3h 7xbn 0 0 1m9t n3xk n4k 21x 0 0 2hfk 0 dg4 0 0",-330087],
    ["01423",0,2,"2o2nw embt r733 0 0 0 69q 69p 0 1 0 0 0 8eah 0 0 16pp9 0 0 45of 45oa fs19 0 c5t 9y1 9y1",-329472],
    ["01423",0,3,"2qaxm fqr9 8tmg 0 0 0 0 0 0 0 g3 y3rl 3d2m 7tx exk2 0 pktn 0 0 0 sbo 7xx2 9xv 491z 0 0",-773871],
    ["01423",0,4,"2qwlp c352 0 0 0 7f1n 0 0 0 0 0 0 0 0 9w26 0 14bum 6e9u 0 0 rmvh 8fgl 38qr 0 0 0",-5477374],
    ["01423",0,5,"3am92 0 iwe5 0 0 0 1tq2 2vdo 1vn2 nvj 11fp 6gpm eyd4 606h 0 365q p6eb 65bc 3fsi 18vq eve 0 5cw bq5 9ct s8j",-73919],
    ["01423",1,1,"3u0sx cwcg 1jl9 0 0 0 13ki 14om iar laj gt2 1alay 0 0 0 2jhv 0 0 cf 0 0 0 324x 2le1 268e 13r6",-73960],
    ["01423",1,2,"3mram 7lcd 2l0v 0 0 0 ptu r40 9ts emy 7if 1q99y 1gys 0 f3k 0 0 4hgl 1hfv 0 0 0 0 kmp cll 0",-219868],
    ["01423",1,3,"2zw65 gmy 19pa 0 0 0 0 l29 g50 ouf 0 1ayqr 0 0 4tem 0 0 t1pn 0 0 0 53ry h1uu 0 0 0",-299619],
    ["01423",1,4,"2l52f 2f0k 0 0 0 0 0 0 3qc6 0 0 1jkgy 0 0 0 0 9de2 g9fz 6v2a 7trb 0 10nw 9vn2 0 7opw kh7",-6949663],
    ["01423",1,5,"2gd59 jax6 7g2n 0 0 0 7y63 0 9b6 50i6 abdf 1bv68 0 0 0 0 0 b9yd 0 8j7 2nmf 0 3qxi zan 5oo 8rcw",-10016],
    ["01423",2,2,"13j4s 141ex 0 0 0 vvl 0 0 0 i3n 0 297oo 0 0 0 0 0 1cirm 0 0 0 0 0 25m8 0 1hgd",-2324570],
    ["01423",2,3,"3f3q3 gvzc 0 0 0 0 l6k 1vn 0 n7g ird 1thlq 0 0 0 th9 0 2hwb 1hsg 0 0 0 0 13w1 14nn 0",-219784],
    ["01423",2,4,"1vayr wgae 0 0 0 0 1lhj 0 4gwx 0 26cm 13z36 bjxe 0 0 0 0 ft1l sul h549 0 0 0 0 kfez mlm",-50070],
    ["01423",2,5,"1tobf o8a3 0 0 0 0 0 0 4ebg 0 a5p6 1jj1p 0 0 3pq 0 0 nq2w a177 4xbw 0 0 0 6fv9 40rl 53fg",-4690655],
    ["01423",3,3,"1nxvi zyq 0 0 0 9p71 0 0 0 0 0 218pe yyrd 0 0 0 1xmu 0 xjwx 0 0 0 0 0 0 0",-3356928],
    ["01423",3,4,"slh6 8mpt 0 0 0 0 0 0 2ewn 0 0 1mspa 1tw2x 0 0 0 0 10fod 63n9 0 0 0 0 0 7gud 0",-3998],
    ["01423",3,5,"1e8du l638 0 0 0 0 0 11ow 0 2t3 bed0 1671k a02u 0 0 7o02 0 0 fm37 t8ck 0 0 2kdj 310v 367b gxju",-775785],
    ["01423",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-2281591],
    ["01423",4,5,"0 gx8m 0 18m9 0 0 5m0n 0 h5gm 0 cn9 0 1bqqc 0 0 0 0 iyy ffeo t4l1 1hv28 0 cf93 m5 0 dxg1",-1003],
    ["01423",5,5,"1orav arel qp4c 0 0 0 0 0 0 42xz 4496 247md 0 0 4bve 0 0 3ggr 4d6o 5qfo caec 0 0 arq 189z 0",-10013],
    ["01432",0,0,"2n9p5 19ovu ryji 0 0 0 0 0 39ez 0 0 0 0 0 0 0 m1xk 0 0 0 0 k3ks 0 0 0 0",-4001],
    ["01432",0,1,"32e1u 8d6z mhyc 0 0 0 1fu1 pb6 53n 5x7 0 yf3h 7xbn 0 0 1m9t n3xk n4k 21x 0 0 2hfk 0 dg4 0 0",-330087],
    ["01432",0,2,"2o2nw embt r733 0 0 0 69q 69p 0 1 0 0 0 8eah 0 0 16pp9 0 0 45of 45oa fs19 0 c5t 9y1 9y1",-329472],
    ["01432",0,3,"2qaxm fqr9 8tmg 0 0 0 0 0 0 0 g3 y3rl 3d2m 7tx exk2 0 pktn 0 0 0 sbo 7xx2 9xv 491z 0 0",-773871],
    ["01432",0,4,"2qwlp c352 0 0 0 7f1n 0 0 0 0 0 0 0 0 9w26 0 14bum 6e9u 0 0 rmvh 8fgl 38qr 0 0 0",-5477374],
    ["01432",0,5,"3am92 0 iwe5 0 0 0 1tq2 2vdo 1vn2 nvj 11fp 6gpm eyd4 606h 0 365q p6eb 65bc 3fsi 18vq eve 0 5cw bq5 9ct s8j",-73919],
    ["01432",1,1,"3u0sx cwcg 1jl9 0 0 0 13ki 14om iar laj gt2 1alay 0 0 0 2jhv 0 0 cf 0 0 0 324x 2le1 268e 13r6",-73960],
    ["01432",1,2,"3mram 7lcd 2l0v 0 0 0 ptu r40 9ts emy 7if 1q99y 1gys 0 f3k 0 0 4hgl 1hfv 0 0 0 0 kmp cll 0",-219868],
    ["01432",1,3,"2zw65 gmy 19pa 0 0 0 0 l29 g50 ouf 0 1ayqr 0 0 4tem 0 0 t1pn 0 0 0 53ry h1uu 0 0 0",-299619],
    ["01432",1,4,"2l52f 2f0k 0 0 0 0 0 0 3qc6 0 0 1jkgy 0 0 0 0 9de2 g9fz 6v2a 7trb 0 10nw 9vn2 0 7opw kh7",-6949663],
    ["01432",1,5,"2gd59 jax6 7g2n 0 0 0 7y63 0 9b6 50i6 abdf 1bv68 0 0 0 0 0 b9yd 0 8j7 2nmf 0 3qxi zan 5oo 8rcw",-10016],
    ["01432",2,2,"13j4s 141ex 0 0 0 vvl 0 0 0 i3n 0 297oo 0 0 0 0 0 1cirm 0 0 0 0 0 25m8 0 1hgd",-2324570],
    ["01432",2,3,"3fyo4 das1 0 0 0 0 7k9 dz2 jbh 8ae 0 1vg4r 0 0 0 0 0 0 4kz5 0 3dp 0 0 3fa2 0 5ou",-1643603],
    ["01432",2,4,"34jvr id03 0 jav 0 0 zf1 3m 2hvj 1yc0 0 1jvi9 0 0 0 0 0 33oc 6lt9 5ymw 0 0 0 xpd 4o0f ase",-330471],
    ["01432",2,5,"1tobf o8a3 0 0 0 0 0 0 4ebg 0 a5p6 1jj1p 0 0 3pq 0 0 nq2w a177 4xbw 0 0 0 6fv9 40rl 53fg",-4690655],
    ["01432",3,3,"1nxvi zyq 0 0 0 9p71 0 0 0 0 0 218pe yyrd 0 0 0 1xmu 0 xjwx 0 0 0 0 0 0 0",-3356928],
    ["01432",3,4,"0 1mulh 5csl 0 0 0 0 0 0 0 0 0 bhla 1gupp 0 0 0 0 1zg9v 0 ec2x 0 0 0 0 0",-1000],
    ["01432",3,5,"1e8du l638 0 0 0 0 0 11ow 0 2t3 bed0 1671k a02u 0 0 7o02 0 0 fm37 t8ck 0 0 2kdj 310v 367b gxju",-775785],
    ["01432",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-2281591],
    ["01432",4,5,"0 gx8m 0 18m9 0 0 5m0n 0 h5gm 0 cn9 0 1bqqc 0 0 0 0 iyy ffeo t4l1 1hv28 0 cf93 m5 0 dxg1",-1003],
    ["01432",5,5,"16t2x 8jtm ek3e 0 0 0 0 0 waw 5u8 1an4 2chnn 39ye 0 1847 hq2q 4xpj 66o7 1z0p 5o7b csim 0 103a 3bna lzn 2um4",-3997],
    ["02134",0,0,"2n9p5 19ovu ryji 0 0 0 0 0 39ez 0 0 0 0 0 0 0 m1xk 0 0 0 0 k3ks 0 0 0 0",-4001],
    ["02134",0,1,"2sm30 6mpy 11y5b 0 0 0 4s6k 0 0 0 0 8xxm 0 4j62 2gsj 4j62 xyrm 0 18yi 0 18yi 0 7f66 0 0 0",-9972],
    ["02134",0,2,"2qesm 1ao27 11x6 0 0 ul9 0 fmi 1ic9 0 0 0 0 0 4070 j97 17zdn 2s00 0 6vi 0 81pc 0 43aw 0 1s08",-10008],
    ["02134",0,3,"2rrrq uw0q 9hg4 0 0 1p03 yx cg2 js2 0 6j9 0 cmse 42ao bfe4 0 16hmg rjc fw 0 0 0 0 0 0 0",-10020],
    ["02134",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["02134",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["02134",1,1,"3oxj9 0 au3k 1ar9 0 jet 8ak u2j 6dt 0 v4f 1llk0 2nkv gc2 qz0 0 0 0 0 0 0 0 1vil 1ns9 1mmu 0",-219921],
    ["02134",1,2,"3hd70 0 47yg 0 0 276y kgg slj 1zjf 0 1zn8 1f53e 5xi2 0 0 0 0 a3fg 4jwo 1twt 0 0 3jxe 0 3p1 0",-73990],
    ["02134",1,3,"3a6gw 0 5446 0 0 2rz0 d3i rh6 106w 0 2xbz zhn6 0 0 0 0 75zq km95 50vv 64ap d2h 0 6b2f 1haf icp 4jn",-73970],
    ["02134",1,4,"3fzlw 3rlx 6cnf 0 0 0 1g9g 1gdb 10ej 0 1oz 1pzcs uzf 0 0 0 0 4h3e 5n0r ai1 txg 0 15il g1v l01 0",-219810],
    ["02134",1,5,"2b8an 2rkx 124h 158x 0 0 5xl4 0 2my3 0 0 1khy2 45eh 0 0 0 1v5a ed5c jj5k 0 0 1h6 2ugg 0 9z02 8aj8",-4871257],
    ["02134",2,2,"3okdg 0 7uzq 0 0 2iea 27oa 0 0 6bh 14gf 1rh30 0 0 0 0 0 351q 0 0 0 0 0 0 19pg 0",-8994518],
    ["02134",2,3,"3o6a6 0 0 0 0 4d85 46vf 0 0 0 2n3x 1j9ss 0 37so 0 0 9q 993h vaq f5c 0 0 0 0 1x5h 0",-629646],
    ["02134",2,4,"3kxtw 74d 0 0 0 byq jf9 0 0 0 ptc 1e8ow 2on 0 0 0 0 6hs4 8abd axrr zgj 0 0 3eu3 2hhn ov7",-330015],
    ["02134",2,5,"151u6 0 8azo 0 0 vxt 2bqp 0 0 bxk2 7s4y 164p0 0 4ius 0 0 0 6vl5 vyjw c0e8 3rw1 xgb 0 j90h 0 klem",-2415539],
    ["02134",3,3,"3p6b9 0 0 0 0 72sg 0 0 0 0 31i2 1iz6x 72z5 0 0 0 0 4hpq 1i3b 0 0 0 vbm 0 1vm5 8j9",-8370972],
    ["02134",3,4,"1tmvs oj7 0 0 0 kz8x 0 0 0 2hr7 fi5 1gtws 0 0 0 0 0 0 el8w zvo8 0 2n98 0 5w48 c9x8 0",-529528],
    ["02134",3,5,"2fujw 2zku 0 0 0 0 0 0 0 0 71fy 22pyv d4bh a7ev arq e07 0 b9sy 0 0 0 0 0 0 0 6g73",-9985],
    ["02134",4,4,"1dc77 2uvq boxl 0 0 8q9z 4xxf 0 0 0 0 1idvp scph 9kzk 0 0 17ay 0 nnjy gzp2 0 0 0 0 0 2lp6",-2763349],
    ["02134",4,5,"0 9tba 0 0 0 0 3p2go 0 0 0 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0 0",-1000],
    ["02134",5,5,"z50v 4gt6 21d7 0 0 6ogy 0 0 mvco 0 bo3m khxi 9b0s 1epmq 0 0 0 1e62 dtda inrw eecv 0 0 0 2oo9 0",-2050337],
    ["02143",0,0,"2n9p5 19ovu ryji 0 0 0 0 0 0 39ez 0 0 0 0 0 0 m1xk 0 0 0 0 k3ks 0 0 0 0",-4001],
    ["02143",0,1,"2rmhg 14g22 dzwf 0 0 367 tj9 0 0 4pu 133p i900 v7l 0 o4n xc6 yz71 ij7 31l 0 gqv 0 1dvs 0 0 0",-40024],
    ["02143",0,2,"2tel0 5vgb 9az7 0 0 2oah qm0 12jy 0 15kf 1hzk 5bbz 0 0 hth1 0 yjlq 8gt5 0 0 0 nuyv jad 0 0 2jt",-74059],
    ["02143",0,3,"2n9p5 0 eagd 1fg1c 0 0 1rm6 3iw7 0 483 a9y 0 0 0 0 0 1bmuk 0 0 0 0 0 0 0 0 0",-4001],
    ["02143",0,4,"2qwlp c352 0 0 0 7f1n 0 0 0 0 0 0 0 0 9w26 0 14bum 6e9u 0 0 rmvh 8fgl 38qr 0 0 0",-595564],
    ["02143",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["02143",1,1,"3nnsb 0 bfk1 0 0 sn4 hfy sx1 0 1d51 cta 1kke9 2oq7 1d9j sxm 0 0 0 2s0y 0 0 0 2hyd 0 qg9 0",-73867],
    ["02143",1,2,"3cze7 0 aisb 0 0 0 0 1m7 0 nf9 ar5 1sjzm 1wps 0 ond 0 0 7myf 1p8r 19gs 0 0 3i7p jdo 1gn 0",-520760],
    ["02143",1,3,"36nk8 1r4s bbiv 0 0 7c6x wws wm6 0 2t77 13w 1b7lb 2sxh 0 0 0 0 fb1i 0 wuy 0 0 43bs 4a21 0 0",-73845],
    ["02143",1,4,"2g90a 0 3mt0 0 0 c81t nda 0 0 0 0 1c3cb b9h1 0 0 9zt1 36bq 4x86 aiww 0 0 0 1jys 5mhk crmt 1nn4",-949500],
    ["02143",1,5,"0 0 0 0 0 0 0 0 0 0 30yi3 0 0 0 0 0 0 0 xzk9 0 0 0 0 9pl8 70 1ps9d",-2622],
    ["02143",2,2,"41lji 0 40xx 0 0 36lz 0 0 0 158b 99q 1jg3m 0 0 0 0 0 c8y 27m2 0 0 0 0 0 24hr 0",-1240064],
    ["02143",2,3,"1wp0r 0 0 0 4eqt 0 6ut 0 0 0 0 24ik4 0 0 0 0 0 vfnt nahi l6t 0 1heg 0 533p 1nmq zeb",-73998],
    ["02143",2,4,"2eir7 31tx 0 0 0 0 0 6bf 28zl 0 0 1rk7z 0 0 0 0 0 9hch o6kh 0 0 497x 0 k5xm ov8 0",-6952157],
    ["02143",2,5,"2wen0 0 5tq5 13d 0 3i5c 0 3cuh 0 0 fc9 1m32s vrp pro 0 fvs 0 0 fg3n 0 1u3a 0 t57 gl62 0 1z95",-7325726],
    ["02143",3,3,"2ivsa liz 50fu 0 404 e5sr 0 0 1dff 0 2n93 1pd0j drcz 0 0 0 8yux 36m2 bm1h 0 0 0 0 0 nxe 0",-630183],
    ["02143",3,4,"3dcbg 0 d1ll 0 0 3rm1 0 zns 0 0 0 1rlu9 0 0 0 0 0 0 8jk6 0 0 0 278c 0 0 u85",-8487868],
    ["02143",3,5,"2fujw 2zku 0 0 0 0 0 0 0 0 71fy 22pyv d4bh a7ev arq e07 0 b9sy 0 0 0 0 0 0 0 6g73",-9985],
    ["02143",4,4,"1dc77 2uvq boxl 0 0 8q9z 4xxf 0 0 0 0 1idvp scph 9kzk 0 0 17ay 0 nnjy gzp2 0 0 0 0 0 2lp6",-2763349],
    ["02143",4,5,"2nrfy 0 0 0 0 b0k6 0 4stk 4r6l 0 1zfi 22hfr 3akq 0 0 0 0 0 2bwe 0 0 4wxu 0 0 581k 5rpr",-5956512],
    ["02143",5,5,"0 v0d9 0 0 0 0 0 2vo1w 0 0 87cs 0 0 0 0 0 0 0 0 0 1wzgx 0 0 0 0 2gsx",-999],
    ["02314",0,0,"3ck2k 15jri 0 736j 0 4kqg 4h7c 0 4ujv 0 0 0 0 0 0 0 0 0 0 0 0 rb8d 0 3xb7 0 0",-73978],
    ["02314",0,1,"2qhj5 10c5 0 88cv 0 7nzf 0 0 0 0 0 ysjf dhh5 0 0 0 jb02 0 0 gvkk 0 7q01 6r91 0 0 0",-10001],
    ["02314",0,2,"2wjen xmhn 0 7hte 0 1d3 1n ify 3m6 l3c 0 ntwz 3hxk 5t25 0 0 vslx mc9 0 0 0 0 0 0 1vx6 0",-10008],
    ["02314",0,3,"2t81y 1ckbw 0 8hh8 0 0 o1j 13ll o1j x8s 0 0 0 0 0 0 14tvc 56so 56so 0 0 0 0 0 1hso 0",-9982],
    ["02314",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["02314",0,5,"0 0 n3ov 0 0 gebk 0 0 wvjt 5n9n 0 0 0 0 0 0 0 0 tpdj z5kk 0 0 0 0 0 1zg9v",-1000],
    ["02314",1,1,"38yqo 0 0 0 0 36cp 0 3out 2p94 0 0 21mou 0 0 8iie 2z2u 0 0 0 0 0 0 2oke 0 0 0",-40060],
    ["02314",1,2,"3c8vv 0 0 0 0 0 w7l 0 478p 1hrg 0 1vucn zff 0 0 0 0 3yi5 2c0t 15px a87 8ugb 238r 0 0 0",-74019],
    ["02314",1,3,"3ene3 ja3 0 0 0 7u ygt 1059 vms 0 0 1zbd4 0 2lph 9xye ciz 0 1ez2 fty 0 0 0 10ki vnw cbn 0",-219892],
    ["02314",1,4,"394hv 59eg 0 273 0 0 3meh mbc 3ijm 11hv 0 1vnf9 0 6ltt 0 0 0 3zlw 15n6 0 0 0 1khv t0j 1b8v 0",-220673],
    ["02314",1,5,"0 0 0 0 0 0 19z9i 0 13lpz 0 0 0 0 0 2zwa 0 0 0 0 1iaw7 0 0 0 0 0 1zg9v",-1000],
    ["02314",2,2,"3j0xj 257x 0 7ohj 0 0 3bag 3zv 2g6y 2m4 0 1zg9v 0 0 31m 0 0 0 0 0 0 0 0 0 0 0",-219976],
    ["02314",2,3,"23o1k 0 0 0 0 ijsx 0 0 0 0 0 1kao1 0 96r 0 0 0 8ip1 nldp 0 0 1a80 0 qmfi izq 30mm",-2420413],
    ["02314",2,4,"3kxtw 74d 0 0 0 byq jf9 0 0 0 ptc 1e8ow 2on 0 0 0 0 6hs4 8abd axrr zgj 0 0 3eu3 2hhn ov7",-9781899],
    ["02314",2,5,"0 0 49r 0 0 0 0 0 1ydva 0 0 0 0 0 l874 0 0 0 0 1f5ft 0 0 0 0 0 1zg9v",-1000],
    ["02314",3,3,"1ey26 88j 8kte 0 aus 4rjg 0 0 0 2x4v cc0 2n3s0 0 0 0 0 a5yg 0 11ssi 0 0 0 0 0 2p7g hc8",-3844424],
    ["02314",3,4,"1tmvs oj7 0 0 0 kz8x 0 0 0 2hr7 fi5 1gtws 0 0 0 0 0 0 el8w zvo8 0 2n98 0 5w48 c9x8 0",-4142312],
    ["02314",3,5,"xhku 8p8h 1f9e 0 0 15g7b 0 0 1lat 0 0 z4c3 ac1q 0 0 0 3rdq 5gar lb2l s8wa 1unf 0 yr5 0 0 kn19",-379809],
    ["02314",4,4,"0 0 0 0 0 0 3i7te 0 0 0 0 0 0 0 b2mj 0 0 0 0 1zg9v 5lc0 0 0 0 0 0",-1001],
    ["02314",4,5,"0 pv6b 0 0 0 0 390lm 0 0 0 0 0 0 0 0 0 0 0 0 1srz4 0 0 0 0 0 6oar",-1001],
    ["02314",5,5,"0 1bfat 0 0 0 0 2ngh4 0 0 0 0 0 0 0 0 0 0 0 0 1guc2 ilxt 0 0 0 0 0",-1001],
    ["03124",0,0,"3k7sj oqpc 0 0 0 cx2b 95c 0 39l6 0 0 pt0f 0 0 0 0 j4qp 0 0 0 0 0 0 0 0 0",-74038],
    ["03124",0,1,"2sm30 6mpy 11y5b 0 0 0 4s6k 0 0 0 0 8xxm 0 4j62 2gsj 4j62 xyrm 0 18yi 0 18yi 0 7f66 0 0 0",-9972],
    ["03124",0,2,"2qesm 1ao27 11x6 0 0 ul9 0 fmi 1ic9 0 0 0 0 0 4070 j97 17zdn 2s00 0 6vi 0 81pc 0 43aw 0 1s08",-10008],
    ["03124",0,3,"2rrrq uw0q 9hg4 0 0 1p03 yx cg2 js2 0 6j9 0 cmse 42ao bfe4 0 16hmg rjc fw 0 0 0 0 0 0 0",-10020],
    ["03124",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["03124",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["03124",1,1,"3oxj9 0 au3k 1ar9 0 jet 8ak u2j 6dt 0 v4f 1llk0 2nkv gc2 qz0 0 0 0 0 0 0 0 1vil 1ns9 1mmu 0",-219921],
    ["03124",1,2,"3hd70 0 47yg 0 0 276y kgg slj 1zjf 0 1zn8 1f53e 5xi2 0 0 0 0 a3fg 4jwo 1twt 0 0 3jxe 0 3p1 0",-73990],
    ["03124",1,3,"3a6gw 0 5446 0 0 2rz0 d3i rh6 106w 0 2xbz zhn6 0 0 0 0 75zq km95 50vv 64ap d2h 0 6b2f 1haf icp 4jn",-73970],
    ["03124",1,4,"3fzlw 3rlx 6cnf 0 0 0 1g9g 1gdb 10ej 0 1oz 1pzcs uzf 0 0 0 0 4h3e 5n0r ai1 txg 0 15il g1v l01 0",-219810],
    ["03124",1,5,"2b8an 2rkx 124h 158x 0 0 5xl4 0 2my3 0 0 1khy2 45eh 0 0 0 1v5a ed5c jj5k 0 0 1h6 2ugg 0 9z02 8aj8",-4871257],
    ["03124",2,2,"3okdg 0 7uzq 0 0 2iea 27oa 0 0 6bh 14gf 1rh30 0 0 0 0 0 351q 0 0 0 0 0 0 19pg 0",-8994518],
    ["03124",2,3,"3ftot 45m1 5xq1 0 0 8m36 0 0 0 0 0 1xmac 0 0 0 0 0 8tp 5o 0 0 0 0 1fs8 hvu 0",-3747260],
    ["03124",2,4,"3kxtw 74d 0 0 0 byq jf9 0 0 0 ptc 1e8ow 2on 0 0 0 0 6hs4 8abd axrr zgj 0 0 3eu3 2hhn ov7",-330015],
    ["03124",2,5,"2wen0 0 5tq5 13d 0 3i5c 0 3cuh 0 0 fc9 1m32s vrp pro 0 fvs 0 0 fg3n 0 1u3a 0 t57 gl62 0 1z95",-7325726],
    ["03124",3,3,"3z1hy ms3 1f4f 0 0 7ogc 0 2br 0 0 wbm 1fcpa 32xx 0 0 0 0 0 m6u 0 0 0 0 1ukj 2sgc wor",-329721],
    ["03124",3,4,"3dcbg 0 d1ll 0 0 3rm1 0 zns 0 0 0 1rlu9 0 0 0 0 0 0 8jk6 0 0 0 278c 0 0 u85",-8487868],
    ["03124",3,5,"2fujw 2zku 0 0 0 0 0 0 0 0 71fy 22pyv d4bh a7ev arq e07 0 b9sy 0 0 0 0 0 0 0 6g73",-9985],
    ["03124",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-2281591],
    ["03124",4,5,"0 9tba 0 0 0 0 3p2go 0 0 0 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0 0",-1000],
    ["03124",5,5,"z50v 4gt6 21d7 0 0 6ogy 0 0 mvco 0 bo3m khxi 9b0s 1epmq 0 0 0 1e62 dtda inrw eecv 0 0 0 2oo9 0",-2050337],
    ["03142",0,0,"3b34f psod b18g 9b0d 0 61vh 0 0 0 0 3omi 734t 0 0 0 0 wade 0 0 0 0 0 0 0 0 0",-73983],
    ["03142",0,1,"2rmhg 14g22 dzwf 0 0 367 tj9 0 0 4pu 133p i900 v7l 0 o4n xc6 yz71 ij7 31l 0 gqv 0 1dvs 0 0 0",-40024],
    ["03142",0,2,"2tel0 5vgb 9az7 0 0 2oah qm0 12jy 0 15kf 1hzk 5bbz 0 0 hth1 0 yjlq 8gt5 0 0 0 nuyv jad 0 0 2jt",-74059],
    ["03142",0,3,"2n9p5 0 eagd 1fg1c 0 0 1rm6 3iw7 0 483 a9y 0 0 0 0 0 1bmuk 0 0 0 0 0 0 0 0 0",-4001],
    ["03142",0,4,"2qwlp c352 0 0 0 7f1n 0 0 0 0 0 0 0 0 9w26 0 14bum 6e9u 0 0 rmvh 8fgl 38qr 0 0 0",-595564],
    ["03142",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["03142",1,1,"3nnsb 0 bfk1 0 0 sn4 hfy sx1 0 1d51 cta 1kke9 2oq7 1d9j sxm 0 0 0 2s0y 0 0 0 2hyd 0 qg9 0",-73867],
    ["03142",1,2,"3cze7 0 aisb 0 0 0 0 1m7 0 nf9 ar5 1sjzm 1wps 0 ond 0 0 7myf 1p8r 19gs 0 0 3i7p jdo 1gn 0",-520760],
    ["03142",1,3,"36nk8 1r4s bbiv 0 0 7c6x wws wm6 0 2t77 13w 1b7lb 2sxh 0 0 0 0 fb1i 0 wuy 0 0 43bs 4a21 0 0",-73845],
    ["03142",1,4,"2g90a 0 3mt0 0 0 c81t nda 0 0 0 0 1c3cb b9h1 0 0 9zt1 36bq 4x86 aiww 0 0 0 1jys 5mhk crmt 1nn4",-949500],
    ["03142",1,5,"0 0 0 0 0 0 0 0 0 0 30yi3 0 0 0 0 0 0 0 xzk9 0 0 0 0 9pl8 70 1ps9d",-2622],
    ["03142",2,2,"3okdg 0 7uzq 0 0 2iea 27oa 0 0 6bh 14gf 1rh30 0 0 0 0 0 351q 0 0 0 0 0 0 19pg 0",-8994518],
    ["03142",2,3,"3orgn 3ivu 140m 0 0 9qbu 1zdx 0 0 sq6 ig9 1rttm 0 0 0 0 0 0 0 0 0 0 0 0 2yx 0",-219836],
    ["03142",2,4,"3kxtw 74d 0 0 0 byq jf9 0 0 0 ptc 1e8ow 2on 0 0 0 0 6hs4 8abd axrr zgj 0 0 3eu3 2hhn ov7",-330015],
    ["03142",2,5,"3paj2 yrq 0 0 0 0 0 0 0 3wps 28ad 135sm 0 54s 0 0 0 0 hary 73bx 2ad 0 0 7kmj 1233 1jpn",-630156],
    ["03142",3,3,"3p6b9 0 0 0 0 72sg 0 0 0 0 31i2 1iz6x 72z5 0 0 0 0 4hpq 1i3b 0 0 0 vbm 0 1vm5 8j9",-2079681],
    ["03142",3,4,"3dcbg 0 d1ll 0 0 3rm1 0 zns 0 0 0 1rlu9 0 0 0 0 0 0 8jk6 0 0 0 278c 0 0 u85",-8487868],
    ["03142",3,5,"2fujw 2zku 0 0 0 0 0 0 0 0 71fy 22pyv d4bh a7ev arq e07 0 b9sy 0 0 0 0 0 0 0 6g73",-9985],
    ["03142",4,4,"1dc77 2uvq boxl 0 0 8q9z 4xxf 0 0 0 0 1idvp scph 9kzk 0 0 17ay 0 nnjy gzp2 0 0 0 0 0 2lp6",-2763349],
    ["03142",4,5,"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 320v5 0 0 2ofx2 0 0 0",-19265774],
    ["03142",5,5,"g7ui 0 7802 0 0 0 88gd 0 ohtl 1zwu 0 m3qm dmfj 1mpvk 0 0 0 0 0 1iiwv 6cis uj4 0 0 0 0",-908999],
    ["03214",0,0,"3ck2k 15jri 0 736j 0 4kqg 4h7c 0 4ujv 0 0 0 0 0 0 0 0 0 0 0 0 rb8d 0 3xb7 0 0",-73978],
    ["03214",0,1,"2qhj5 10c5 0 88cv 0 7nzf 0 0 0 0 0 ysjf dhh5 0 0 0 jb02 0 0 gvkk 0 7q01 6r91 0 0 0",-10001],
    ["03214",0,2,"2wjen xmhn 0 7hte 0 1d3 1n ify 3m6 l3c 0 ntwz 3hxk 5t25 0 0 vslx mc9 0 0 0 0 0 0 1vx6 0",-10008],
    ["03214",0,3,"2t81y 1ckbw 0 8hh8 0 0 o1j 13ll o1j x8s 0 0 0 0 0 0 14tvc 56so 56so 0 0 0 0 0 1hso 0",-9982],
    ["03214",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["03214",0,5,"0 0 n3ov 0 0 gebk 0 0 wvjt 5n9n 0 0 0 0 0 0 0 0 tpdj z5kk 0 0 0 0 0 1zg9v",-1000],
    ["03214",1,1,"38yqo 0 0 0 0 36cp 0 3out 2p94 0 0 21mou 0 0 8iie 2z2u 0 0 0 0 0 0 2oke 0 0 0",-40060],
    ["03214",1,2,"3c8vv 0 0 0 0 0 w7l 0 478p 1hrg 0 1vucn zff 0 0 0 0 3yi5 2c0t 15px a87 8ugb 238r 0 0 0",-74019],
    ["03214",1,3,"3ene3 ja3 0 0 0 7u ygt 1059 vms 0 0 1zbd4 0 2lph 9xye ciz 0 1ez2 fty 0 0 0 10ki vnw cbn 0",-219892],
    ["03214",1,4,"394hv 59eg 0 273 0 0 3meh mbc 3ijm 11hv 0 1vnf9 0 6ltt 0 0 0 3zlw 15n6 0 0 0 1khv t0j 1b8v 0",-220673],
    ["03214",1,5,"0 0 0 0 0 0 19z9i 0 13lpz 0 0 0 0 0 2zwa 0 0 0 0 1iaw7 0 0 0 0 0 1zg9v",-1000],
    ["03214",2,2,"3j0xj 257x 0 7ohj 0 0 3bag 3zv 2g6y 2m4 0 1zg9v 0 0 31m 0 0 0 0 0 0 0 0 0 0 0",-219976],
    ["03214",2,3,"2rsfg dbe 0 a0wz 0 0 0 1o60 irq 0 0 2688i 0 0 0 0 0 ft8u 7wyx 0 0 0 0 0 0 0",-74026],
    ["03214",2,4,"3kxtw 74d 0 0 0 byq jf9 0 0 0 ptc 1e8ow 2on 0 0 0 0 6hs4 8abd axrr zgj 0 0 3eu3 2hhn ov7",-9781899],
    ["03214",2,5,"0 0 49r 0 0 0 0 0 1ydva 0 0 0 0 0 l874 0 0 0 0 1f5ft 0 0 0 0 0 1zg9v",-1000],
    ["03214",3,3,"1ey26 88j 8kte 0 aus 4rjg 0 0 0 2x4v cc0 2n3s0 0 0 0 0 a5yg 0 11ssi 0 0 0 0 0 2p7g hc8",-3844424],
    ["03214",3,4,"1tmvs oj7 0 0 0 kz8x 0 0 0 2hr7 fi5 1gtws 0 0 0 0 0 0 el8w zvo8 0 2n98 0 5w48 c9x8 0",-4142312],
    ["03214",3,5,"xhku 8p8h 1f9e 0 0 15g7b 0 0 1lat 0 0 z4c3 ac1q 0 0 0 3rdq 5gar lb2l s8wa 1unf 0 yr5 0 0 kn19",-379809],
    ["03214",4,4,"0 0 0 0 0 0 3i7te 0 0 0 0 0 0 0 b2mj 0 0 0 0 1zg9v 5lc0 0 0 0 0 0",-1001],
    ["03214",4,5,"0 pv6b 0 0 0 0 390lm 0 0 0 0 0 0 0 0 0 0 0 0 1srz4 0 0 0 0 0 6oar",-1001],
    ["03214",5,5,"0 1bfat 0 0 0 0 2ngh4 0 0 0 0 0 0 0 0 0 0 0 0 1guc2 ilxt 0 0 0 0 0",-1001],
    ["10234",0,0,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,1,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,5,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,1,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,5,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,5,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014],
    ["10234",3,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",3,4,"10dlo oh2i 18i6 0 0 0 0 0 g94e 0 0 122w9 m9w0 0 0 0 5y7z 0 cu1h oexa 0 0 6oml 6xz2 it6f 0",-2261367],
    ["10234",3,5,"0 25gj2 9kz8 0 0 0 0 0 aq4e 349w 7ib9 0 0 0 m9fx 0 0 rabr 0 c847 0 0 tggo 0 c1oj 2nsx",-1001],
    ["10234",4,4,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014],
    ["10234",4,5,"4cii5 1a3t8 0 6phg 0 0 0 0 1v8t 0 3506 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-11906951],
    ["10234",5,5,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014],
    ["10243",0,0,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,1,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,2,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,3,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,4,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,5,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,1,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,2,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,3,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,4,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,5,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",2,2,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",2,3,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",2,4,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",2,5,"3tl8f vpvd 0 18tb 3qua 0 0 0 0 amd 0 13qo2 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-9258173],
    ["10243",3,3,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",3,4,"0 1lt0w 10a3t 16z20 0 0 0 0 0 2kth 38rs 0 0 0 0 0 0 gr8g 1ip1e 0 0 0 0 0 0 0",-998],
    ["10243",3,5,"0 25gj2 9kz8 0 0 0 0 0 aq4e 349w 7ib9 0 0 0 m9fx 0 0 rabr 0 c847 0 0 tggo 0 c1oj 2nsx",-1001],
    ["10243",4,4,"2xllz 1022n 0 0 0 0 0 2so8 0 0 7h4 1c8aq 0 0 0 0 0 idfq 0 gqa 197m 0 0 0 0 1cjj",-7417372],
    ["10243",4,5,"2x36h 10g6n 0 0 0 0 0 0 anr6 0 1qxu n7va 0 rkrp 0 0 0 0 0 5skb 0 0 0 0 3ssd 0",-4931166],
    ["10243",5,5,"25760 xefi 0 0 0 0 0 0 hiyk 0 0 g4v1 0 19sks 0 0 0 0 0 hwf6 0 0 0 0 6dmr 0",-1073981],
    ["10324",0,0,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",0,1,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",0,2,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",0,3,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",0,4,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",0,5,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",1,1,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",1,2,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",1,3,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",1,4,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",1,5,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",2,2,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",2,3,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",2,4,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",2,5,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014],
    ["10324",3,3,"3af9g 1lmk7 0 0 0 0 0 0 0 26ir 2ef6 3z5u 0 skyd 0 0 0 0 0 0 0 0 0 0 1561 0",-9998],
    ["10324",3,4,"3r8k8 rhdi 31gi 0 0 0 0 0 1o8k 0 0 18kd4 0 0 0 0 0 0 0 0 0 0 w7 0 0 2b5p",-8932445],
    ["10324",3,5,"4cii5 1bu66 7qir 28up 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-11906952],
    ["10324",4,4,"1omyd 73k4 6lv3 fd17 0 0 0 0 b88u 14et 0 1exoj a2yy f0d6 0 0 0 0 0 yf7u 0 0 na8 0 0 16gq",-3395932],
    ["10324",4,5,"2ogao 18nub ekhd 0 0 0 0 0 7thx 0 vpw ftha 0 0 0 0 0 0 0 bpsh a5fr 0 8en3 0 0 3uv3",-6856780],
    ["10324",5,5,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10342",0,0,"31jpw 9sj6 zut0 0 4t9m 0 0 0 1wrb b10 a 0 0 kvu 3kp5 1ude j2t3 jyt8 64i8 xuo 0 0 0 0 0 0",-9997],
    ["10342",0,1,"31jpw 9sj6 zut0 0 4t9m 0 0 0 1wrb b10 a 0 0 kvu 3kp5 1ude j2t3 jyt8 64i8 xuo 0 0 0 0 0 0",-9997],
    ["10342",0,2,"31jpw 9sj6 zut0 0 4t9m 0 0 0 1wrb b10 a 0 0 kvu 3kp5 1ude j2t3 jyt8 64i8 xuo 0 0 0 0 0 0",-9997],
    ["10342",0,3,"31jpw 9sj6 zut0 0 4t9m 0 0 0 1wrb b10 a 0 0 kvu 3kp5 1ude j2t3 jyt8 64i8 xuo 0 0 0 0 0 0",-9997],
    ["10342",0,4,"31jpw 9sj6 zut0 0 4t9m 0 0 0 1wrb b10 a 0 0 kvu 3kp5 1ude j2t3 jyt8 64i8 xuo 0 0 0 0 0 0",-9997],
    ["10342",0,5,"31jpw 9sj6 zut0 0 4t9m 0 0 0 1wrb b10 a 0 0 kvu 3kp5 1ude j2t3 jyt8 64i8 xuo 0 0 0 0 0 0",-9997],
    ["10342",1,1,"36ohz 2xjq rynz 0 10sa 0 0 0 bos 2kx hgo qfqo 75dz 0 8w3 2b3b 0 t5di 0 qe7 0 0 0 txq 0 0",-10008],
    ["10342",1,2,"358wy 31h9 rehw 0 4avk 0 0 0 npe 21o jbj z18w 0 0 0 0 0 t3tm 0 0 2eg 0 0 vlu 0 4r",-10014],
    ["10342",1,3,"35ptd 0 r44s 0 0 0 0 0 3gm i7i 1il4 ozh5 0 80u6 0 0 0 zlay 0 0 0 0 2c4o 0 g3h 0",-220377],
    ["10342",1,4,"36bp6 2b5d onoe 0 zjn 0 0 0 hjw 3hq dgh pxyj 0 0 4lgf 5043 0 wpkf 2fud 52u 0 0 0 0 9gi 0",-10001],
    ["10342",1,5,"2x8f9 0 tya8 0 1i6j 0 0 0 qfh 4n6 b3o n9hz v17 5ssq ulv 0 0 13921 gis 0 0 0 52g4 0 g6b guh",-9993],
    ["10342",2,2,"32k92 zksj 17bt 0 0 btk6 0 0 2lc ce3 mn8 1f584 0 0 0 0 0 0 0 0 0 0 0 1kn9 1em7 0",-10002],
    ["10342",2,3,"32sfn lnfk 4e6k 0 1vqr 0 0 0 13ki 0 0 1ds4n mbi7 0 0 0 0 0 2f1x 0 0 0 0 0 0 0",-10005],
    ["10342",2,4,"1b14h 14dov 0 0 0 1teh 0 0 aitn 0 0 y7d3 0 0 0 0 0 je0c y3f0 0 0 0 0 imxo 89a9 0",-3061166],
    ["10342",2,5,"27qfz fwrb 0 0 0 0 0 0 2alv 1yy 6h1p 1uem 1wb93 dfyx 0 0 0 0 0 2u87 0 0 0 0 0 nfd8",-10006],
    ["10342",3,3,"34wfz x246 1zq9 0 0 0 0 0 723 py 6ml 1gj0z 0 b88a 0 0 0 0 0 283j 0 0 0 0 0 0",-1643750],
    ["10342",3,4,"4cii5 1g0we 0 0 0 0 0 0 0 52qu pwe 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-11906952],
    ["10342",3,5,"4cii5 1g0we 0 0 0 0 0 0 0 52qu pwe 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-11906952],
    ["10342",4,4,"4cii5 1g0we 0 0 0 0 0 0 0 52qu pwe 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-11906952],
    ["10342",4,5,"4cii5 1g0we 0 0 0 0 0 0 0 52qu pwe 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-11906952],
    ["10342",5,5,"27wm3 14zyl 4grt 0 0 0 0 1dhd 0 2u98 0 1am0w 0 0 0 daov 0 6rsr i2g8 0 0 0 0 0 0 0",-4661114],
    ["10423",0,0,"41z98 slf9 0 0 0 hxw9 0 0 0 0 0 0 0 0 0 0 lth3 0 0 0 0 0 0 0 0 0",-10432435],
    ["10423",0,1,"2d9wo te7l 9apn 0 0 0 0 9j5c 50h fh8 0 rofl 0 0 55 14h8 ovb8 0 7y4 0 0 p58b 1op l86 bua 9a5",-9995],
    ["10423",0,2,"2gk9x v7yh 9vwe 0 0 0 0 cm8p kjo e0m 25u mr02 0 5doo zu3 9s9 gry0 8acg 3jz 0 t6y 76vw 84o5 c1t 0 0",-9978],
    ["10423",0,3,"33sdd i5vf f0u5 0 0 z7c 3675 1zt6 0 0 0 2obe 9573 3fzd 0 4t77 qfr0 c1n5 2a6 0 0 1kr6 1z2w vjn 605 0",-6095737],
    ["10423",0,4,"33ah4 jcsr fgyg 0 0 m2e 31nz 2ahn 0 0 0 did brt1 24i5 3oeu 0 smrc b07s 0 0 0 2xj1 1quz 0 0 0",-6231872],
    ["10423",0,5,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10423",1,1,"3b34f ry6p 0 0 0 0 0 nzp6 1s4e s8g gtx 0 0 0 0 67u6 0 k8wu 8wjp 48gl 0 0 0 0 b96 cub",-9998],
    ["10423",1,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10423",1,3,"30g99 ekaf 7dry 0 0 0 0 o7vu 2mc3 cgt 4ht 0 cmxw 0 0 0 0 s33q 97kd 0 0 0 55ng 182g b7r 0",-9996],
    ["10423",1,4,"2yn53 gsr5 7r8w 0 0 0 0 l2oi 2oze 0 4mp dvnt 7t8h 0 0 glo 0 p99l 5r0y 0 0 0 5ore e28 0 0",-9989],
    ["10423",1,5,"2kmnj oeay 2y40 0 0 0 0 i24e 0 mlq mlq g7fk kufh 0 0 0 0 ksrg 0 0 2xw2 0 cun2 0 0 1ehy",-10002],
    ["10423",2,2,"35elm 16r5b 0 0 0 0 0 fafl 161 tct qkx y34u 0 0 hk avg 0 0 0 0 1fv9 0 0 2flt 2cqq o1y",-9988],
    ["10423",2,3,"2ulyu 1s1zk 66h 0 0 0 0 0 56p 0 0 0 0 0 0 0 0 mgwh k7oe 0 0 0 0 24zu 2j5k 0",-7806514],
    ["10423",2,4,"zcqq x10l 39i 0 0 30l 0 0 atrf 0 0 1e6a5 0 0 0 0 74oy jyvt x878 0 0 0 0 bcqk crsc bnz",-2118287],
    ["10423",2,5,"3iy7e sz5u 0 0 0 0 0 0 0 3iah 1pg 1gud8 0 0 0 0 0 1eeo 0 0 0 0 0 0 lws 0",-8050129],
    ["10423",3,3,"3af9g 1lmk7 0 0 0 0 0 0 0 26ir 2ef6 3z5u 0 skyd 0 0 0 0 0 0 0 0 0 0 1561 0",-9998],
    ["10423",3,4,"333uh 14b0h dai2 0 0 0 0 0 0 0 clu 1bvnm 0 1efb 0 0 0 0 0 0 0 0 0 0 0 0",-10002],
    ["10423",3,5,"0 2vcgw 10l1r 0 0 0 0 0 0 0 2y9b 0 0 0 0 0 0 1yuoi 0 0 0 0 0 0 llc 0",-998],
    ["10423",4,4,"31z41 12y9i e8cf 0 0 0 0 0 0 0 0 1escv 0 0 0 0 0 0 0 dyy 0 0 0 0 0 0",-10005],
    ["10423",4,5,"0 0 0 2c79i 0 0 0 0 1moig 0 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0 0",-1000],
    ["10423",5,5,"2c6e0 b0po 4vwi 0 0 7yft 0 0 6spi aj4b 0 1d3q6 hii6 0 0 0 0 0 0 82a0 8ql1 0 1xva 3ltd 0 0",-3048034],
    ["10432",0,0,"41z98 slf9 0 0 0 hxw9 0 0 0 0 0 0 0 0 0 0 lth3 0 0 0 0 0 0 0 0 0",-10432435],
    ["10432",0,1,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10432",0,2,"351vk kd67 f1ei 0 0 ni5 3129 296q 0 0 0 1oli 8cwu 35iz 3wdi 0 qow8 cj6u 0 0 0 1jg2 22wh 0 0 0",-6330474],
    ["10432",0,3,"33sdd i5vf f0u5 0 0 z7c 3675 1zt6 0 0 0 2obe 9573 3fzd 0 4t77 qfr0 c1n5 2a6 0 0 1kr6 1z2w vjn 605 0",-6095737],
    ["10432",0,4,"33ah4 jcsr fgyg 0 0 m2e 31nz 2ahn 0 0 0 did brt1 24i5 3oeu 0 smrc b07s 0 0 0 2xj1 1quz 0 0 0",-6231872],
    ["10432",0,5,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10432",1,1,"3423j yo1t 42fr 0 0 0 dgbd 0 4tt 5iv 67w 1665a 0 0 0 0 0 2c3w 0 1de 0 0 19r6 1e6l 1dtf 1170",-10012],
    ["10432",1,2,"2quzk p92a 73wk 0 0 0 gc2k 0 gcw 95e ijb tr4t 0 428l 0 1kw 0 lhhh 0 ajj 0 0 95rn nl8 0 3n4",-10001],
    ["10432",1,3,"2kz7f n839 71mv 0 0 0 p14h 0 bqa 179b gp1 0 348o 54lz 0 0 0 z94l 3qtc 0 p7j 0 fjzf 3yt fp3 nt",-10012],
    ["10432",1,4,"2n8ws uwgc 0 0 0 0 nl23 0 kfc ehd 7c2 6jk8 0 0 0 81jz 0 q6qt 6mzg 1eo9 eg2 0 cid7 10ga 4jx k1q",-10018],
    ["10432",1,5,"2o7ec rfyx 0 0 0 0 ne8l 0 m0r il1 awn duao dz8h 0 0 0 0 k8qv 3vbg 0 1kxi 0 bvr5 0 fyc p4",-9998],
    ["10432",2,2,"340fy 14mrk aa3 0 0 0 e6aj 0 14iq mgu 77l 14ats 0 0 0 0 0 7q4 zdn 0 0 0 0 1tto 18ip psn",-10004],
    ["10432",2,3,"0 3c69l 1980 0 0 0 0 0 22u5 4iri 0 0 0 0 0 0 0 1bi6t 0 bl94 0 0 0 ny31 39fm 0",-998],
    ["10432",2,4,"1b14h 14dov 0 0 0 1teh 0 0 aitn 0 0 y7d3 0 0 0 0 0 je0c y3f0 0 0 0 0 imxo 89a9 0",-3061166],
    ["10432",2,5,"27qfz fwrb 0 0 0 0 0 0 2alv 1yy 6h1p 1uem 1wb93 dfyx 0 0 0 0 0 2u87 0 0 0 0 0 nfd8",-10006],
    ["10432",3,3,"7wi7 2ex9u oqc6 0 0 0 0 0 7ttr 0 3s0v 4lym 0 0 5ia0 0 0 uu5u q448 0 0 0 0 9w17 67j3 0",-461901],
    ["10432",3,4,"3b34f 1wzkp lhod 0 0 0 0 0 4roc 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-9988],
    ["10432",3,5,"3b0df 1wxzc lkha 0 0 0 0 0 4rkd 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1nf",-10006],
    ["10432",4,4,"35j0j 1v5by o1c7 0 0 0 0 0 6aas 0 0 0 0 0 0 0 0 0 0 3c2c 0 0 0 0 0 0",-9998],
    ["10432",4,5,"35j0j 1v5by o1c7 0 0 0 0 0 6aas 0 0 0 0 0 0 0 0 0 0 3c2c 0 0 0 0 0 0",-9998],
    ["10432",5,5,"2c6e0 b0po 4vwi 0 0 7yft 0 0 6spi aj4b 0 1d3q6 hii6 0 0 0 0 0 0 82a0 8ql1 0 1xva 3ltd 0 0",-3048034]
  ]},
  {"p":[0,0,1,1,5],"n":6739,"chambers":[
    ["01234",0,0,"41z98 slf9 0 0 0 hxw9 0 0 0 0 0 0 0 0 0 0 lth3 0 0 0 0 0 0 0 0 0",-10432435],
    ["01234",0,1,"3t3na f1bs 0 0 0 ie1g 0 0 8v1l 0 2obz cydz 0 0 0 0 dsqt 5iiy 0 0 0 0 0 0 0 0",-9189794],
    ["01234",0,2,"2uhno k0dv iov 0 kob1 eud 1u3r 0 0 0 1z 0 0 0 c14q 0 143f0 4pni wal 0 0 5utg 21z 4qn2 0 0",-4772002],
    ["01234",0,3,"2midl iey7 0 0 0 0 0 0 3tfo 0 izc 0 0 0 0 0 lwef uxcy 0 0 0 0 173bh 0 0 1586",-9259970],
    ["01234",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["01234",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["01234",1,1,"3u0ti 55w 2ywb 3a31 0 43i7 0 2m7n 51pf 0 34p 12txs 0 0 0 0 0 fjai 0 0 0 0 0 2bpk 0 1dl9",-148302],
    ["01234",1,2,"3obn7 8oid cj0 0 0 0 1owl 0 150s rh0 0 1h8c5 0 0 0 0 0 6xu9 85wr 11vp 0 0 0 0 0 0",-147948],
    ["01234",1,3,"2y4kk r4o 1azb 0 0 0 1tne 9hg 7vd c5q 0 1dy67 35mk 1fxu 0 0 5nq0 mikw 75d3 0 0 0 bvgc 1k6o 75r 0",-276327],
    ["01234",1,4,"2l52f 2f0k 0 0 0 0 0 0 3qc6 0 0 1jkgy 0 0 0 0 9de2 g9fz 6v2a 7trb 0 10nw 9vn2 0 7opw kh7",-211940],
    ["01234",1,5,"34v0t 3a2x 0 0 0 wob 0 2wkp hm 0 2hkx 14vce 0 0 265j 0 3zlm dfec 8pa0 8p3u pk6 0 4l10 4rc4 0 3ytj",-792774],
    ["01234",2,2,"37ztk oaq1 0 0 0 0 0 0 f4v 0 0 1tqgv 0 0 0 0 0 5ubt 0 0 0 0 0 21kp 0 0",-530021],
    ["01234",2,3,"2m66u vmdv 0 0 0 3nri 0 0 0 0 1adm 1meig 0 0 0 0 0 m31j 0 0 0 0 4k 0 33ng 0",-329988],
    ["01234",2,4,"1b14h 14dov 0 0 0 1teh 0 0 aitn 0 0 y7d3 0 0 0 0 0 je0c y3f0 0 0 0 0 imxo 89a9 0",-3061166],
    ["01234",2,5,"1qgx2 m694 0 0 0 1x8x 0 0 9q7m 0 3q9k 1nijh 0 0 0 0 0 2qb8 k96g 0 0 0 0 elsg 41nx d5o0",-3578262],
    ["01234",3,3,"1nxvi zyq 0 0 0 9p71 0 0 0 0 0 218pe yyrd 0 0 0 1xmu 0 xjwx 0 0 0 0 0 0 0",-46008],
    ["01234",3,4,"1usqi u1b6 1vd0 0 0 e5aj 0 0 iwj z0b 0 1v67g 0 0 0 0 27n9 hiup a2ol 0 0 0 0 0 1k92 1fss",-3740847],
    ["01234",3,5,"2x3xm gnq6 0 0 0 1beg 0 0 1ro0 0 1u5v 21ork 0 0 0 9aw 0 12zb 5ek3 4d1e 0 0 0 0 0 2uii",-1438065],
    ["01234",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-339313],
    ["01234",4,5,"15k21 7pd5 29l2 0 0 argg 0 0 yii3 0 0 o8p7 jr7f fomt 0 0 0 67pf b356 tjsq amyz 0 0 cxd 0 0",-614235],
    ["01234",5,5,"z50v 4gt6 21d7 0 0 6ogy 0 0 mvco 0 bo3m khxi 9b0s 1epmq 0 0 0 1e62 dtda inrw eecv 0 0 0 2oo9 0",-984248],
    ["01243",0,0,"41z98 slf9 0 0 0 hxw9 0 0 0 0 0 0 0 0 0 0 lth3 0 0 0 0 0 0 0 0 0",-10432435],
    ["01243",0,1,"2xg8u g7q7 essy 0 0 o84 27a3 x3p 0 36ks 13z3 bkfr j2l janu 0 0 sgea 1veb 1y6x 0 0 54g2 p45 ae6 0 0",-46116],
    ["01243",0,2,"384jd 3ais 43sr 0 0 3rx2 4qkd 5a7p 0 1sh8 0 3tr2 agvk 945x 1zk8 6shk lsv8 cevd 2zvw 0 0 5j6s 0 0 acv 0",-52183],
    ["01243",0,3,"2xjxm ejw h4kh 0 0 au51 0 f6p 0 0 ni3 0 0 0 0 0 j0ks qn2r 1ngp 0 72un 3yze jxsr 0 11f0 0",-99989],
    ["01243",0,4,"2he85 iz33 phv0 0 0 0 26vt 2y0m 0 dud 5eb 0 0 aulg 0 id0 17yxa mba 1vmm ghk 0 fk89 ntf 5uw iw 5ay",-38482],
    ["01243",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["01243",1,1,"3t02s 33e1 1hfo 0 1gqj 3rhv 2jpq 0 0 5it4 0 14z3i 28kz 0 0 0 0 c839 13zf 0 0 0 0 1mjg 179x 2tm",-147940],
    ["01243",1,2,"3pv71 0 0 0 60b 3dmq 23gf 0 0 6brl 0 zj4i 0 0 4r7h 0 7pl iqcr 2ru0 2g89 0 0 34uj uc1 2cm 0",-147950],
    ["01243",1,3,"3s31g 220j xaa 0 0 1dq0 a842 90fj 0 4wph 0 r6o 0 1hka 0 0 0 pwz6 gdgk 0 0 0 2cek 1wai yuo 0",-148208],
    ["01243",1,4,"3neci 57y8 0 0 0 0 85gg 5y6c 0 0 0 q3sg 0 0 0 0 0 ihhi b476 0 4ogq 0 1mfl xhq 0 o96",-148012],
    ["01243",1,5,"0 0 0 0 0 0 0 hoyj 0 0 1svtf 0 0 0 0 0 0 0 0 0 1oazz 0 0 0 0 1zg9v",-1001],
    ["01243",2,2,"13j4s 141ex 0 0 0 vvl 0 0 0 i3n 0 297oo 0 0 0 0 0 1cirm 0 0 0 0 0 25m8 0 1hgd",-2324570],
    ["01243",2,3,"2lhsz zspz 4w3 0 0 0 0 0 0 1212 jia 1nruu 0 0 0 0 0 hmom 5wjy 0 0 0 0 0 0 0",-430050],
    ["01243",2,4,"2gx4n uki4 0 0 0 1cmo 0 0 0 0 0 1y0e7 0 0 0 0 0 85q8 4jlj 3vly 0 0 1n13 2u1z 1pqp pmp",-530403],
    ["01243",2,5,"qa1b jluk 0 0 0 0 0 0 0 jgoq 43bv 138n6 0 0 0 0 0 xxb7 q7mm 11t3 e6st 0 0 876p 401i i2q9",-147939],
    ["01243",3,3,"2rf1u f2t8 1er1 0 0 1dy5 0 0 0 34i 0 2biei 0 0 0 0 0 18x4 ajx8 0 0 0 0 0 1n48 0",-45950],
    ["01243",3,4,"23okx tb32 0 0 0 b54w 0 0 0 0 mfr 1ugxq 4fir 0 0 0 kuw ir4y 57vf 0 0 0 0 0 1hno mts",-4238270],
    ["01243",3,5,"2ja2r irk9 2qv1 0 0 3t7d 0 0 0 1bmf 6vf3 1q2bz 0 0 0 0 0 4uz8 4abm 9u6r 0 0 0 0 kl5 7ww6",-615315],
    ["01243",4,4,"2eehu 671s 4z5h 0 0 7ie6 1kca 0 0 0 0 1g922 m9dv 76wq 0 0 0 0 0 jh7r 0 4bw7 skg 0 0 1dl9",-1422932],
    ["01243",4,5,"xho 0 0 0 0 cd7c 1l2e 0 0 14ko 6etj 1326m 1u06 hgjk 0 0 0 0 djnb nfi3 1pcrb 4jal 1pwl 1nft 0 rbdp",-61970],
    ["01243",5,5,"0 0 0 0 0 0 0 0 0 3me4u chn3 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0",-1001],
    ["01324",0,0,"3ck2k 15jri 0 736j 0 4kqg 4h7c 0 4ujv 0 0 0 0 0 0 0 0 0 0 0 0 rb8d 0 3xb7 0 0",-6874196],
    ["01324",0,1,"3t3na f1bs 0 0 0 ie1g 0 0 8v1l 0 2obz cydz 0 0 0 0 dsqt 5iiy 0 0 0 0 0 0 0 0",-9189794],
    ["01324",0,2,"2j262 if9g 0 yett 0 1zmj q9a 1d12 d1c 3cy 0 0 xr4 0 0 0 17nc0 0 2jod 2l85 3rn9 bjz3 0 i3g crz 0",-20018],
    ["01324",0,3,"2osuv d1v0 dhda 0 0 107v mmk 0 0 0 0 okcp 1tm2 4mai 11lr 9uj ulzj uri 1j8h 0 17rr jtzh 0 1skl s05 f38",-725745],
    ["01324",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["01324",0,5,"0 0 n3ov 0 0 gebk 0 0 wvjt 5n9n 0 0 0 0 0 0 0 0 tpdj z5kk 0 0 0 0 0 1zg9v",-1000],
    ["01324",1,1,"3u0ti 55w 2ywb 3a31 0 43i7 0 2m7n 51pf 0 34p 12txs 0 0 0 0 0 fjai 0 0 0 0 0 2bpk 0 1dl9",-148302],
    ["01324",1,2,"3rxx7 52bs 0 0 0 0 3lc0 2jy0 s0w ndd 0 17x6m rib 3pcz 0 0 0 arsl 4py0 hvg 0 0 0 kyb mc1 66b",-147986],
    ["01324",1,3,"2y4kk r4o 1azb 0 0 0 1tne 9hg 7vd c5q 0 1dy67 35mk 1fxu 0 0 5nq0 mikw 75d3 0 0 0 bvgc 1k6o 75r 0",-276327],
    ["01324",1,4,"2l52f 2f0k 0 0 0 0 0 0 3qc6 0 0 1jkgy 0 0 0 0 9de2 g9fz 6v2a 7trb 0 10nw 9vn2 0 7opw kh7",-211940],
    ["01324",1,5,"32nrv 43xk 0 0 0 1o70 3hmv 0 0 26k3 0 1i6bj 5lub 3d13 356p 0 1om gqv9 0 0 0 0 4xjg 0 i8q 3p8s",-45881],
    ["01324",2,2,"2cm43 wyfg 0 0 1lw6 0 0 0 0 kd6 61m 1z2qh 0 0 0 0 0 kolt 0 0 0 0 0 1j4i 14qi 0",-4738317],
    ["01324",2,3,"321i6 pjq1 eyx 0 0 0 0 0 0 0 0 1udrp 0 0 0 0 0 9r06 5og 0 0 0 0 0 21ed 0",-6767036],
    ["01324",2,4,"1b14h 14dov 0 0 0 1teh 0 0 aitn 0 0 y7d3 0 0 0 0 0 je0c y3f0 0 0 0 0 imxo 89a9 0",-3061166],
    ["01324",2,5,"1p3kp jhmu 0 0 0 0 0 0 69pk bdwq 0 1fbn5 0 0 0 0 0 bdnu cfv9 hj6k 0 0 gp9 3e77 c52x 7evu",-3421778],
    ["01324",3,3,"1nxvi zyq 0 0 0 9p71 0 0 0 0 0 218pe yyrd 0 0 0 1xmu 0 xjwx 0 0 0 0 0 0 0",-46008],
    ["01324",3,4,"1usqi u1b6 1vd0 0 0 e5aj 0 0 iwj z0b 0 1v67g 0 0 0 0 27n9 hiup a2ol 0 0 0 0 0 1k92 1fss",-3740847],
    ["01324",3,5,"xhku 8p8h 1f9e 0 0 15g7b 0 0 1lat 0 0 z4c3 ac1q 0 0 0 3rdq 5gar lb2l s8wa 1unf 0 yr5 0 0 kn19",-985905],
    ["01324",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-339313],
    ["01324",4,5,"1uoz7 hhpg 8l37 0 0 0 3t13 0 6vsu 0 0 1k6co 0 0 0 0 0 5p8i 0 kj22 lk6a 0 0 0 0 6wmh",-3973066],
    ["01324",5,5,"0 1bfat 0 0 0 0 2ngh4 0 0 0 0 0 0 0 0 0 0 0 0 1guc2 ilxt 0 0 0 0 0",-1001],
    ["02134",0,0,"2ylr4 907n laai 0 0 0 9qei 0 11mc 1inv 2rrb 0 0 6w8h a8q ijnx tcpz 0 0 cet 0 0 6y2n 0 0 0",-20020],
    ["02134",0,1,"2sm30 6mpy 11y5b 0 0 0 4s6k 0 0 0 0 8xxm 0 4j62 2gsj 4j62 xyrm 0 18yi 0 18yi 0 7f66 0 0 0",-9972],
    ["02134",0,2,"2zn82 f6ad e7io 0 0 kt5 2sj5 0 4e7 g3q m86 8qm2 4t9h 0 1xbm 80ei tt1v 8o1p 0 1vdm 0 7knc 112y 3p2 0 7g8",-147805],
    ["02134",0,3,"2mnv3 0 9xiy 869b 0 2lzv r17 0 1i5l 0 8y 18m2 acvf 9q14 0 61kq 12zjk 4u2e ol5 11p3 0 ksds 0 240y 3iu s1s",-4988461],
    ["02134",0,4,"2g8et 71g8 d19g 0 0 0 morb 0 0 0 7jy 45h6 ffqb p2r 0 0 wa06 58a7 ip2 2gm5 0 cib0 0 fi2 84kg 1abg",-175373],
    ["02134",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["02134",1,1,"3gd8w 1keh 98dg 0 0 4cpf 139v 0 4aeo ey6 5lho 1fi1f 0 412e 0 0 0 0 3kkf 0 gr7 0 3uru 0 0 0",-51948],
    ["02134",1,2,"3v789 wrf 0 0 0 68lc 7vv5 0 0 2vb2 5cf 11gvf 0 4ybq 0 0 0 bbst ts4 0 0 0 0 2i64 0 0",-340055],
    ["02134",1,3,"3ssu5 1i7i 32s9 0 0 0 6qmc 0 0 315h oi9 14721 0 0 0 0 0 6q25 d3pt 0 0 0 0 2h3w 0 0",-147976],
    ["02134",1,4,"33sr6 ysq 45o8 0 0 0 4qym 0 2r2x 18m5 0 11819 1bin 0 0 0 0 lnu0 c0sq 0 0 t4r av1h 1f4s 3cod 0",-7949874],
    ["02134",1,5,"29sip 0 19l3 0 0 h2ej 70fg 0 3x96 gmr 0 18e3v 0 0 9qd 0 h00q dqm5 28xq 80o e7kk 0 lj4 6kqj 2t2e qw2",-19966],
    ["02134",2,2,"3okdg 0 7uzq 0 0 2iea 27oa 0 0 6bh 14gf 1rh30 0 0 0 0 0 351q 0 0 0 0 0 0 19pg 0",-1440990],
    ["02134",2,3,"3o6a6 0 0 0 0 4d85 46vf 0 0 0 2n3x 1j9ss 0 37so 0 0 9q 993h vaq f5c 0 0 0 0 1x5h 0",-6737190],
    ["02134",2,4,"3kxtw 74d 0 0 0 byq jf9 0 0 0 ptc 1e8ow 2on 0 0 0 0 6hs4 8abd axrr zgj 0 0 3eu3 2hhn ov7",-330015],
    ["02134",2,5,"151u6 0 8azo 0 0 vxt 2bqp 0 0 bxk2 7s4y 164p0 0 4ius 0 0 0 6vl5 vyjw c0e8 3rw1 xgb 0 j90h 0 klem",-2415539],
    ["02134",3,3,"3p6b9 0 0 0 0 72sg 0 0 0 0 31i2 1iz6x 72z5 0 0 0 0 4hpq 1i3b 0 0 0 vbm 0 1vm5 8j9",-1440165],
    ["02134",3,4,"1tmvs oj7 0 0 0 kz8x 0 0 0 2hr7 fi5 1gtws 0 0 0 0 0 0 el8w zvo8 0 2n98 0 5w48 c9x8 0",-45986],
    ["02134",3,5,"9sgj 1h1s lpd1 2835 0 7gr9 ps5 0 0 0 dqfe 1ryiv 0 0 0 0 0 634v zxwh nov8 25zl 0 0 0 k7gc 56sq",-806956],
    ["02134",4,4,"0 0 0 0 0 0 3i7te 0 0 0 0 0 0 0 b2mj 0 0 0 0 1zg9v 5lc0 0 0 0 0 0",-1001],
    ["02134",4,5,"2g3m8 2s88 0 0 0 kasa 0 0 1n86 0 0 2205p 0 0 0 0 0 0 0 0 8wqa 0 0 80n1 6o9j 3wee",-2225668],
    ["02134",5,5,"z50v 4gt6 21d7 0 0 6ogy 0 0 mvco 0 bo3m khxi 9b0s 1epmq 0 0 0 1e62 dtda inrw eecv 0 0 0 2oo9 0",-2050337],
    ["02143",0,0,"2u0m9 19xs1 j7x3 0 0 0 0 0 3ios 3ios 0 0 0 0 0 0 0 0 0 0 0 xx8b 0 674k 0 0",-45917],
    ["02143",0,1,"2fpv1 yozu gwn1 0 0 199 0 0 1t7j 1p4e ivg 0 0 0 0 19a6 1a5ng 12d9 0 2eou tua h70i 1q2y b5v 0 0",-20014],
    ["02143",0,2,"2c6o6 0 g80c fmx4 0 0 0 5ea w1k 12lt idx 0 axlk 0 39hx 0 1c6qk hkj 0 0 0 whq0 0 0 uk a1i",-64906],
    ["02143",0,3,"2odgn 0 4d2p f6l3 0 6bff 0 1iud 2ov tz 141b 18pw 0 3jtd 9e8z 0 tvgd cctq 5vsv 0 0 igmu 0 6xcf 13mn kmf",-51955],
    ["02143",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-967464],
    ["02143",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["02143",1,1,"3uzaf 1pdd 33fh 0 145k 0 0 6o4u 3cwo 0 0 182jo 0 0 0 0 0 0 aqpj 0 0 0 4lia 0 0 0",-147965],
    ["02143",1,2,"3tauh qr0 6meb 0 0 3kwb 0 709u 15a5 0 0 1asz9 0 0 0 0 0 6tlo 0 8ko 0 0 0 2f5e 1nap 0",-1441380],
    ["02143",1,3,"3ysh2 12ne 0 0 fn0 0 0 6yy1 2vit 0 0 12qfd 0 0 0 0 0 661y delt 0 0 0 0 103z vmf 0",-1438620],
    ["02143",1,4,"2pyrc 0 ivaz 0 0 7jfi 0 0 0 1lzr 0 1nve3 0 0 0 0 0 7udk 6i62 0 0 0 135t crvf 9lc 0",-5689579],
    ["02143",1,5,"0 0 0 0 0 0 0 0 0 0 30yi3 0 0 0 0 0 0 0 xzk9 0 0 0 0 9pl8 70 1ps9d",-2622],
    ["02143",2,2,"41bz1 0 0 0 0 2nc4 0 5kkr 1mi0 0 fnb 1akvs 0 0 0 0 0 1ksj 5yle 0 0 0 0 1wgl 2pab 0",-10562720],
    ["02143",2,3,"3ftot 45m1 5xq1 0 0 8m36 0 0 0 0 0 1xmac 0 0 0 0 0 8tp 5o 0 0 0 0 1fs8 hvu 0",-45947],
    ["02143",2,4,"2eir7 31tx 0 0 0 0 0 6bf 28zl 0 0 1rk7z 0 0 0 0 0 9hch o6kh 0 0 497x 0 k5xm ov8 0",-46067],
    ["02143",2,5,"2i32w 0 3iuz 0 0 kkc 0 hat2 45hz 0 4dae 1l6cw 0 9qb 0 0 3tec v3z fcuh 0 0 0 0 5vsa 1jib 9f7l",-45918],
    ["02143",3,3,"2ivsa liz 50fu 0 404 e5sr 0 0 1dff 0 2n93 1pd0j drcz 0 0 0 8yux 36m2 bm1h 0 0 0 0 0 nxe 0",-4573569],
    ["02143",3,4,"2yxkg 0 0 0 3j8l 6uyj 0 qhz 0 0 15ow 1oy08 0 0 0 0 0 fvek 6z63 9ebq 1x6r 0 0 0 0 0",-330552],
    ["02143",3,5,"jr0l 212s 7m4y 0 0 0 0 0 f4s jze 3vvd 1rjak 0 1jiyq 0 0 1ihs unmo laph 4dk9 0 0 0 0 0 366h",-3993],
    ["02143",4,4,"3h1h9 0 7iuk 0 0 6knu 0 0 vo4 0 0 1z6jz 1w14 18sz 0 0 0 0 0 0 0 0 0 0 0 0",-46027],
    ["02143",4,5,"2nrfy 0 0 0 0 b0k6 0 4stk 4r6l 0 1zfi 22hfr 3akq 0 0 0 0 0 2bwe 0 0 4wxu 0 0 581k 5rpr",-46038],
    ["02143",5,5,"g7ui 0 7802 0 0 0 88gd 0 ohtl 1zwu 0 m3qm dmfj 1mpvk 0 0 0 0 0 1iiwv 6cis uj4 0 0 0 0",-908999],
    ["02314",0,0,"33ow2 i9om 0 izvq 0 3ugb h1v 0 zpu 2m9x 1ahi 0 0 ehjr 0 0 se7g bton 0 0 0 0 0 1g67 0 0",-46032],
    ["02314",0,1,"2qhj5 10c5 0 88cv 0 7nzf 0 0 0 0 0 ysjf dhh5 0 0 0 jb02 0 0 gvkk 0 7q01 6r91 0 0 0",-10001],
    ["02314",0,2,"2xy3y 0 0 cbau 0 1fan 0 0 9xb 0 drp1 0 ph0e 0 0 0 xo5m 3gb2 5w1r 0 0 9hc5 hcs 0 25ib 0",-52082],
    ["02314",0,3,"2mnv3 0 9xiy 869b 0 2lzv r17 0 1i5l 0 8y 18m2 acvf 9q14 0 61kq 12zjk 4u2e ol5 11p3 0 ksds 0 240y 3iu s1s",-130006],
    ["02314",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["02314",0,5,"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 3yvrx 0 0 0 0 0 0 0 1zg9v",-1001],
    ["02314",1,1,"3rq0m 38sp 0 5ecd 0 156h 2x9n 0 21f6 683 1ig1 19lbk 6l1 68ir 0 5tg 0 2u05 0 0 0 0 2xae 1cz0 1tps 124n",-148082],
    ["02314",1,2,"3luub 32y7 0 7fko 0 9i3 12qm 0 3th5 9wz 0 15wbs 0 0 0 0 0 fs4w 6f8l 0 0 0 4fck 0 0 0",-330372],
    ["02314",1,3,"30yuh 0 271d 2xol 0 5j80 1ik4 0 tia 0 9zb y013 3de4 0 0 0 4cq1 rsg7 11im 4nby 0 0 d5xl 26bf x75 mbj",-220311],
    ["02314",1,4,"216dh 8b2l 0 0 0 2khc adtz 0 8886 0 0 l9o7 0 0 0 0 0 ptbt cxu6 omp6 0 0 1xsl 0 p2qb 0",-99909],
    ["02314",1,5,"39aip 0 0 44e0 0 3k48 8nbw 0 0 gd0 6sjj 12lms 0 0 0 0 0 fsrc brf 3dcy js2 6rhk 1qf0 3ij 4065 27wo",-52017],
    ["02314",2,2,"3j0xj 257x 0 7ohj 0 0 3bag 3zv 2g6y 2m4 0 1zg9v 0 0 31m 0 0 0 0 0 0 0 0 0 0 0",-46081],
    ["02314",2,3,"23o1k 0 0 0 0 ijsx 0 0 0 0 0 1kao1 0 96r 0 0 0 8ip1 nldp 0 0 1a80 0 qmfi izq 30mm",-45964],
    ["02314",2,4,"3kxtw 74d 0 0 0 byq jf9 0 0 0 ptc 1e8ow 2on 0 0 0 0 6hs4 8abd axrr zgj 0 0 3eu3 2hhn ov7",-9781899],
    ["02314",2,5,"2lymr 1qay 0 0 0 0 5eyj 0 38ws 0 6ors 1m5ca 0 0 0 0 95jb 25yf bduq 2rl7 5giy 0 0 6pku 0 7i3c",-6725380],
    ["02314",3,3,"1ey26 88j 8kte 0 aus 4rjg 0 0 0 2x4v cc0 2n3s0 0 0 0 0 a5yg 0 11ssi 0 0 0 0 0 2p7g hc8",-3844424],
    ["02314",3,4,"1tmvs oj7 0 0 0 kz8x 0 0 0 2hr7 fi5 1gtws 0 0 0 0 0 0 el8w zvo8 0 2n98 0 5w48 c9x8 0",-4142312],
    ["02314",3,5,"23wz2 0 0 ajdt 0 6im1 0 0 0 9oy 2lql 1naha 0 d3ch 4v1q 2drn 0 99j1 7m96 abmu 1dlc 0 0 v2u 8w84 iov",-239628],
    ["02314",4,4,"0 0 0 0 0 0 3i7te 0 0 0 0 0 0 0 b2mj 0 0 0 0 1zg9v 5lc0 0 0 0 0 0",-1001],
    ["02314",4,5,"0 9tba 0 0 0 0 3p2go 0 0 0 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0 0",-1000],
    ["02314",5,5,"z50v 4gt6 21d7 0 0 6ogy 0 0 mvco 0 bo3m khxi 9b0s 1epmq 0 0 0 1e62 dtda inrw eecv 0 0 0 2oo9 0",-2050337],
    ["02341",0,0,"2zqgh 9na8 0 0 m9o9 7jsv 0 0 2a08 0 0 0 0 0 jmz3 0 ugmd bro4 2zk6 0 0 0 0 0 0 0",-19992],
    ["02341",0,1,"2m5nw 0 0 0 acer 0 0 0 jt 0 0 0 hhce eii0 0 0 14mfj 0 lft 3icx 0 rzkp 1h9h 1hit 0 24zq",-52034],
    ["02341",0,2,"2xy3y 0 0 cbau 0 1fan 0 0 9xb 0 drp1 0 ph0e 0 0 0 xo5m 3gb2 5w1r 0 0 9hc5 hcs 0 25ib 0",-52082],
    ["02341",0,3,"2mvyu ap7k 0 0 9jj0 0 0 d8h 0 4eo 0 uto9 0 0 0 0 sxmi 3t7l 2v6l a15l 3d80 eh3m 3l5r tde 0 0",-1141236],
    ["02341",0,4,"2xook 3fw1 0 0 86xq 0 0 0 1mqt 0 f1k 0 5ost pzbj 0 0 waxm 61p8 29vm 5fem 1gai azql i40 9wj 2n4v 1dja",-79850],
    ["02341",0,5,"2lzfj l12s 0 0 emzi 94s3 0 23kh 20im v1g an3 dwdy 0 0 7kn 0 szxk 7xyy 0 40hg 0 b87l 0 26i9 0 1sxv",-147814],
    ["02341",1,1,"3zaw3 4p02 0 0 9lif 26fx 0 2vqe 1oke 24u1 1n00 mdxi 0 3jxx 0 21ck 0 0 0 0 0 0 8ifp 52uu 4njz 0",-52011],
    ["02341",1,2,"9o1s1b 2y298 0 0 11zf5t 1cvxh 0 4mniz g4pb 0 0 4k22gp 0 0 0 0 5ttxh hhhsr 55gyj 0 3imzb 4 0 2cavc 1kqbj 0",-52033],
    ["02341",1,3,"32hn7 0 11o6 0 21ok 7ieu 0 1bzx 5ixe 2tk7 8uy xhbl 2lvv 0 0 0 3xjk jiqt 7jcx 0 3qmh 0 3afa 97e4 0 0",-129893],
    ["02341",1,4,"3l7eg y4l 0 0 5qfh 2y1w 0 2cls 0 1hhx c2k 144ta 0 0 0 0 0 aptv 6hpm 5nyu 1x8h 0 1196 5d1w 0 0",-329778],
    ["02341",1,5,"0 0 0 0 0 0 0 hoyj 0 0 1svtf 0 0 0 0 0 0 0 0 0 1oazz 0 0 0 0 1zg9v",-1001],
    ["02341",2,2,"3ljm6 19jq 0 0 3vhj arv 0 2o1y haz 1ony 16lh 1lstc 0 0 0 1upk 8irx 0 1ez4 0 0 0 0 1ixt 27sh 0",-329370],
    ["02341",2,3,"1wp0r 0 0 0 4eqt 0 6ut 0 0 0 0 24ik4 0 0 0 0 0 vfnt nahi l6t 0 1heg 0 533p 1nmq zeb",-4934532],
    ["02341",2,4,"30fq1 11b 0 0 0 2fo7 0 4v5m 5h1g 1u7m 3fo 1bnmw 0 0 1w5m 0 73xk 0 lt0k 0 yxx 0 awz 9jqi 1vfy 0",-329520],
    ["02341",2,5,"2i32w 0 3iuz 0 0 kkc 0 hat2 45hz 0 4dae 1l6cw 0 9qb 0 0 3tec v3z fcuh 0 0 0 0 5vsa 1jib 9f7l",-5622348],
    ["02341",3,3,"1ey26 88j 8kte 0 aus 4rjg 0 0 0 2x4v cc0 2n3s0 0 0 0 0 a5yg 0 11ssi 0 0 0 0 0 2p7g hc8",-3844424],
    ["02341",3,4,"2zww2 1yaq 0 0 0 0 50rl 1mvy 0 a7u 0 1zdah 0 0 0 0 0 hsk8 0 0 3i6q 3par 0 8l5 x2b 0",-8275164],
    ["02341",3,5,"1bly 0 3a4 0 0 9op 0 0 0 0 3wvru 13zp 0 0 0 0 0 1c0 97u 0 0 0 0 0 2hs 1yanw",-75044],
    ["02341",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-1666954],
    ["02341",4,5,"39ez3 492b 0 0 0 0 0 0 0 0 0 15s73 0 0 0 0 0 0 12nkb 1g1y 7tva 0 0 0 0 2ux0",-12451824],
    ["02341",5,5,"0 0 0 0 0 0 0 0 0 3me4u chn3 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0",-1001],
    ["02413",0,0,"38edp i9n6 0 fsfw 0 0 2iu0 4mjc 0 233 kjv 0 0 aq5y 0 0 qgx3 ajmo 40xx 0 1vf8 0 2ghz 0 0 0",-46047],
    ["02413",0,1,"2f1xd s70l 0 fdlb 0 0 1ixm 0 0 jb 24sj 0 4fdb 93oe 0 0 1bjgo 0 0 0 0 g201 1g0q 1gpz 0 0",-19987],
    ["02413",0,2,"2x49s pba 0 ci9b 0 0 2koc 3ylw 4d6 0 18em 2aou prv3 daoo 56o 0 x0ju 3baa 0 0 0 a4uu 0 517 0 0",-64986],
    ["02413",0,3,"34lfr 72sn 0 6yqs 0 0 553z 9p0 1ep 0 y17 0 rzw5 0 0 6261 suo1 3oz1 4yi2 0 0 5l1s pq3 1lr6 0 1u3e",-46015],
    ["02413",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["02413",0,5,"318mw 0 bds5 9t7k 0 0 4tsm qcq 0 1nc4 2yi kfo7 7sp8 r05 0 0 li46 7cp1 3q71 0 15x7 b8ql g0f 14p 1zpw 62p",-329847],
    ["02413",1,1,"3r5mv glm 0 0 4bz9 0 6c0x 3ysn fnj pmd 0 16na2 0 0 0 0 5o1k 31fd 4o27 0 3pc 0 3k23 16ap 1krs i3l",-147910],
    ["02413",1,2,"3396x 0 1tv5 5gn8 0 0 2xic 1oot 2jyq bem 1x7q 11ftb 1mbg 0 25oz 0 4h47 nxgq 0 0 0 0 fj4x 180r 0 0",-80020],
    ["02413",1,3,"3dc7d 9p2 0 cm2t 0 0 57tm 4dhp 0 0 0 1l03n 0 0 0 0 0 9gmx 3iqh 0 0 0 0 ja8 0 0",-52019],
    ["02413",1,4,"2aodr 0 0 2ntj 0 0 0 1anl igx2 0 0 12924 go0m 0 1nj1 0 3eo9 9b5c dbei 1o1o 0 ti3 2p4h 510s ger0 0",-276135],
    ["02413",1,5,"3hpe7 5h7f 0 141z 0 0 8qei 2jlr 3bv8 753 1qym s352 0 3b4b 0 0 0 k35c 5wvt 0 0 apt 3awf wi9 3ivp 24c",-148104],
    ["02413",2,2,"3j0xj 257x 0 7ohj 0 0 3bag 3zv 2g6y 2m4 0 1zg9v 0 0 31m 0 0 0 0 0 0 0 0 0 0 0",-46081],
    ["02413",2,3,"2rsfg dbe 0 a0wz 0 0 0 1o60 irq 0 0 2688i 0 0 0 0 0 ft8u 7wyx 0 0 0 0 0 0 0",-3029114],
    ["02413",2,4,"1ppqx 1x7z 0 rsq 0 0 0 0 2aco 0 0 1qhbz 0 0 0 0 0 g70f hdiq vcpj 0 0 0 39yi gyec 0",-28041],
    ["02413",2,5,"276p6 0 0 3agk 0 0 3ncu w0r b8k3 0 0 1ml0k 0 0 0 0 gwa3 20kg bx4c 0 1y6i 0 0 65iu i5sm eh2",-678717],
    ["02413",3,3,"3ms8d 99j4 0 0 0 0 0 1k8o 0 0 0 1necm 0 0 0 0 0 0 6zhs 3xsd 0 0 0 0 2eew 0",-46037],
    ["02413",3,4,"3p7g8 6q0u 0 0 0 0 0 1ita 0 0 0 1oa2z 0 0 0 0 0 0 6ylx 5n2k 0 0 0 0 0 0",-46034],
    ["02413",3,5,"0 0 0 0 0 0 1xqc5 0 215ft 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1zg9v 0",-1000],
    ["02413",4,4,"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 454pw 0 0 1tkjg 0 0 0 0",-20034240],
    ["02413",4,5,"y5ot 0 0 9iev 0 0 0 0 7jjg 0 0 104g7 87uz 0 c9g4 0 0 0 bheq kdzk 1jk6u 0 0 0 0 j32b",-764802],
    ["02413",5,5,"0 0 0 0 0 0 0 0 0 3me4u chn3 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0",-1001],
    ["02431",0,0,"3lqwt 4q4f 0 0 89ac 0 333y 26qd 6i 0 2l9 ibla f0ag 5g6g 2rr7 0 fi0y 3tpb 0 0 0 0 1d5o 16z1 yb7 1v4n",-46047],
    ["02431",0,1,"8f4pj8 0 0 0 nh85v 0 1k8uy 0 0 3oktm 7ax1u yzd2l mb3rl 0 17xt42 2vffm 23kjqf 5wggj lnjay 7ep0k 0 11s9v8 3skr1 0 0 0",-51660],
    ["02431",0,2,"2uhno k0dv iov 0 kob1 eud 1u3r 0 0 0 1z 0 0 0 c14q 0 143f0 4pni wal 0 0 5utg 21z 4qn2 0 0",-2542874],
    ["02431",0,3,"2ppqp sdtz 0 0 0 0 0 4s7e ir3 3w6 nrg c5gj 0 0 0 0 14w9x 2fv 0 0 0 qepd 0 0 1qgf wiz",-79880],
    ["02431",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["02431",0,5,"3776j c8c1 0 0 buue 0 1cie crw m0 2nx e8k pa27 0 0 5nnr 1e3o jjip 7w0q 3foe 1tw6 e1w 56zs 1dt1 9hs d6o 8fj",-633745],
    ["02431",1,1,"3s32w 5z6n 0 0 0 0 0 7tor 0 0 fnn 1ms52 0 0 0 0 0 0 0 0 1mva 0 1s3h 0 1tc1 0",-46014],
    ["02431",1,2,"3uamd 50dv 0 0 krc 0 0 9lj 0 7h2g 0 1pcib 0 0 0 0 0 0 0 0 0 0 0 m7d qwl 0",-46049],
    ["02431",1,3,"2x11i 9a1e 0 0 225n 0 1q98 32s2 p3s 0 16s9 ujcu 0 0 0 8dh0 0 z5da 0 0 0 0 5rok bg0a 0 0",-51986],
    ["02431",1,4,"3g1zx 0 0 0 0 0 0 b5vd d20v 0 329 sdey 0 a3o 50fj 0 0 cydt c3bd o5e 0 0 0 22so 4iii 0",-66006],
    ["02431",1,5,"0 0 0 0 0 0 0 hoyj 0 0 1svtf 0 0 0 0 0 0 0 0 0 1oazz 0 0 0 0 1zg9v",-1001],
    ["02431",2,2,"3guxq 0 0 0 9rg5 0 0 7pj 177p 1d3j 1u4e 1rl03 1m4m 0 m14 0 6ubk 0 0 0 0 0 0 2g1f 0 0",-567638],
    ["02431",2,3,"1wp0r 0 0 0 4eqt 0 6ut 0 0 0 0 24ik4 0 0 0 0 0 vfnt nahi l6t 0 1heg 0 533p 1nmq zeb",-4934532],
    ["02431",2,4,"dfse 1b13 0 0 95p 0 hf6s 0 3iz1 0 0 2aa50 0 0 0 0 5s5k jwnh k4wn 990h 4rcb 0 c9kd 0 o051 0",-28054],
    ["02431",2,5,"2l6bn 0 0 0 7lcm 0 0 2rje 0 105q 292e 1si6r 0 0 0 bzvl 0 7nv8 yjg 34xn 50sp 0 0 0 kam dp44",-46147],
    ["02431",3,3,"1ey26 88j 8kte 0 aus 4rjg 0 0 0 2x4v cc0 2n3s0 0 0 0 0 a5yg 0 11ssi 0 0 0 0 0 2p7g hc8",-3844424],
    ["02431",3,4,"44j7q 2by4 0 0 rwf 0 0 0 16ao 1w5g q5u 1iewi 0 0 0 0 0 0 0 y31 0 0 0 0 0 3je2",-4583100],
    ["02431",3,5,"q34p 6ev7 4pto 0 0 0 0 0 5z15 0 1440q 1nchq 3ago 0 0 0 0 9fh5 760h 1dxi f4d6 0 0 0 8pvx qkjt",-3997],
    ["02431",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-1666954],
    ["02431",4,5,"39ez3 492b 0 0 0 0 0 0 0 0 0 15s73 0 0 0 0 0 0 12nkb 1g1y 7tva 0 0 0 0 2ux0",-12451824],
    ["02431",5,5,"0 0 0 0 0 0 0 0 0 3me4u chn3 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0",-1001],
    ["03124",0,0,"2rth3 yvpw pvrw 0 0 0 0 3ncg 1s5t u7r 0 0 0 0 0 0 12jao 5opy 0 0 0 0 29vz 0 zgd 0",-9988],
    ["03124",0,1,"2lzth tq4c eixe 0 0 0 0 5bx 14yu e5a 0 6oas 4mdi 0 w7o 0 15z7q 1hd0 0 z1j 1h7m f2ni 0 ov2 6az d77",-40044],
    ["03124",0,2,"2shu0 7vm0 61tf 0 0 6gx 0 0 4zba vm7 0 0 supn 0 0 0 zi6c 3lym 9p6g 0 29be c1qc 1wb9 0 0 0",-39961],
    ["03124",0,3,"2uu24 e311 eagl 0 0 1gz8 oq4 p3b hor 5tl 0 ioc5 3oxt 0 0 91ie s2he 6cvz e0w 1o2n 0 8rwh 10ul 15j5 in1 90p",-330039],
    ["03124",0,4,"2g8et 71g8 d19g 0 0 0 morb 0 0 0 7jy 45h6 ffqb p2r 0 0 wa06 58a7 ip2 2gm5 0 cib0 0 fi2 84kg 1abg",-175373],
    ["03124",0,5,"0 0 n3ov 0 0 gebk 0 0 wvjt 5n9n 0 0 0 0 0 0 0 0 tpdj z5kk 0 0 0 0 0 1zg9v",-1000],
    ["03124",1,1,"3s60f jv7 0 5ftl 0 788w 4f0p 0 0 1m15 116o 1g8r7 0 0 0 0 0 0 0 0 0 0 2mw3 307x 0 0",-340061],
    ["03124",1,2,"3v789 wrf 0 0 0 68lc 7vv5 0 0 2vb2 5cf 11gvf 0 4ybq 0 0 0 bbst ts4 0 0 0 0 2i64 0 0",-340055],
    ["03124",1,3,"3ssu5 1i7i 32s9 0 0 0 6qmc 0 0 315h oi9 14721 0 0 0 0 0 6q25 d3pt 0 0 0 0 2h3w 0 0",-147976],
    ["03124",1,4,"33sr6 ysq 45o8 0 0 0 4qym 0 2r2x 18m5 0 11819 1bin 0 0 0 0 lnu0 c0sq 0 0 t4r av1h 1f4s 3cod 0",-7949874],
    ["03124",1,5,"0 0 0 0 0 0 19z9i 0 13lpz 0 0 0 0 0 2zwa 0 0 0 0 1iaw7 0 0 0 0 0 1zg9v",-1000],
    ["03124",2,2,"3okdg 0 7uzq 0 0 2iea 27oa 0 0 6bh 14gf 1rh30 0 0 0 0 0 351q 0 0 0 0 0 0 19pg 0",-1440990],
    ["03124",2,3,"3ftot 45m1 5xq1 0 0 8m36 0 0 0 0 0 1xmac 0 0 0 0 0 8tp 5o 0 0 0 0 1fs8 hvu 0",-45947],
    ["03124",2,4,"3kxtw 74d 0 0 0 byq jf9 0 0 0 ptc 1e8ow 2on 0 0 0 0 6hs4 8abd axrr zgj 0 0 3eu3 2hhn ov7",-330015],
    ["03124",2,5,"151u6 0 8azo 0 0 vxt 2bqp 0 0 bxk2 7s4y 164p0 0 4ius 0 0 0 6vl5 vyjw c0e8 3rw1 xgb 0 j90h 0 klem",-2415539],
    ["03124",3,3,"2ivsa liz 50fu 0 404 e5sr 0 0 1dff 0 2n93 1pd0j drcz 0 0 0 8yux 36m2 bm1h 0 0 0 0 0 nxe 0",-3130594],
    ["03124",3,4,"3dcbg 0 d1ll 0 0 3rm1 0 zns 0 0 0 1rlu9 0 0 0 0 0 0 8jk6 0 0 0 278c 0 0 u85",-8487868],
    ["03124",3,5,"xhku 8p8h 1f9e 0 0 15g7b 0 0 1lat 0 0 z4c3 ac1q 0 0 0 3rdq 5gar lb2l s8wa 1unf 0 yr5 0 0 kn19",-1983279],
    ["03124",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-2281591],
    ["03124",4,5,"0 pv6b 0 0 0 0 390lm 0 0 0 0 0 0 0 0 0 0 0 0 1srz4 0 0 0 0 0 6oar",-1001],
    ["03124",5,5,"0 1bfat 0 0 0 0 2ngh4 0 0 0 0 0 0 0 0 0 0 0 0 1guc2 ilxt 0 0 0 0 0",-1001],
    ["03214",0,0,"3t3na f1bs 0 0 0 ie1g 0 0 8v1l 0 2obz cydz 0 0 0 0 dsqt 5iiy 0 0 0 0 0 0 0 0",-46052],
    ["03214",0,1,"3t3na f1bs 0 0 0 ie1g 0 0 8v1l 0 2obz cydz 0 0 0 0 dsqt 5iiy 0 0 0 0 0 0 0 0",-46052],
    ["03214",0,2,"30kf2 0 0 diu0 0 2s93 74c 0 0 0 0 0 8ca2 0 1zz9 p3j6 w7f3 8xh4 40tc 0 0 614x 15ey 0 lqf vn2",-46162],
    ["03214",0,3,"30iur 0 0 apy3 0 1o8 6en 0 3jm 0 54d 2lvr oeky 1cpb 5m5b 4y7s udd6 39hg 6spa 0 4isx 6j2v 2je3 tja um1 0",-130057],
    ["03214",0,4,"36kqy 0 0 0 0 0 0 0 fdh6 0 0 0 0 0 0 0 qzhq 0 0 lijj cy3m 0 0 0 muzv 0",-9240321],
    ["03214",0,5,"3490h 0 0 55et 0 1znf uh9 0 n9q 0 220h ct3r ckou 6azm 1dp2 5hih iac5 8779 9i3p 5pf5 ltm 4ike xv2 4pt9 0 d3d",-79812],
    ["03214",1,1,"3rjpz 2g00 0 6k0n 0 zxu 19qg luf 1p0w 0 tuv 1bzvm 0 4l41 330f 0 0 rqt 0 0 6rz 0 3bt7 1iho 2169 vwu",-80076],
    ["03214",1,2,"3ra9j 1oyk 0 45bw 0 zvk 1bid j2x 2xft 0 1z1g 180ko 0 0 0 0 0 90w1 4rd3 5i1s 25o6 0 0 0 0 0",-79942],
    ["03214",1,3,"38d87 0 0 e1hw 0 1eis na2 4y3 1wqj 0 0 1ms2k 0 0 0 0 0 6p1v aeqt 0 0 0 0 3xz2 0 0",-147916],
    ["03214",1,4,"2xi99 0 0 7xh2 0 0 0 0 5lvc 0 13fz 1ju2b 3hjz 296k 0 0 0 1pug 67y4 d1g1 0 0 12p8 0 ab7a 92b",-414777],
    ["03214",1,5,"26ars 0 0 8aeb 0 18e5 4f20 1ajo 597j 0 1thi 1igbp 0 4oz1 0 0 5hob l57f 0 8jfj 1myf 0 4wui 14ym aci9 1db5",-20009],
    ["03214",2,2,"3j0xj 257x 0 7ohj 0 0 3bag 3zv 2g6y 2m4 0 1zg9v 0 0 31m 0 0 0 0 0 0 0 0 0 0 0",-46081],
    ["03214",2,3,"2rsfg dbe 0 a0wz 0 0 0 1o60 irq 0 0 2688i 0 0 0 0 0 ft8u 7wyx 0 0 0 0 0 0 0",-3029114],
    ["03214",2,4,"3kxtw 74d 0 0 0 byq jf9 0 0 0 ptc 1e8ow 2on 0 0 0 0 6hs4 8abd axrr zgj 0 0 3eu3 2hhn ov7",-9781899],
    ["03214",2,5,"2lymr 1qay 0 0 0 0 5eyj 0 38ws 0 6ors 1m5ca 0 0 0 0 95jb 25yf bduq 2rl7 5giy 0 0 6pku 0 7i3c",-6725380],
    ["03214",3,3,"1ey26 88j 8kte 0 aus 4rjg 0 0 0 2x4v cc0 2n3s0 0 0 0 0 a5yg 0 11ssi 0 0 0 0 0 2p7g hc8",-3844424],
    ["03214",3,4,"1tmvs oj7 0 0 0 kz8x 0 0 0 2hr7 fi5 1gtws 0 0 0 0 0 0 el8w zvo8 0 2n98 0 5w48 c9x8 0",-4142312],
    ["03214",3,5,"157ng 16s5 0 0 0 gom9 1c49 0 0 0 e527 11494 ojin 1vjh 0 0 hzw 0 mrgu dmh4 fvy5 0 o2m 0 3e1d jei9",-2308373],
    ["03214",4,4,"0 0 0 0 0 0 3i7te 0 0 0 0 0 0 0 b2mj 0 0 0 0 1zg9v 5lc0 0 0 0 0 0",-1001],
    ["03214",4,5,"0 9tba 0 0 0 0 3p2go 0 0 0 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0 0",-1000],
    ["03214",5,5,"z50v 4gt6 21d7 0 0 6ogy 0 0 mvco 0 bo3m khxi 9b0s 1epmq 0 0 0 1e62 dtda inrw eecv 0 0 0 2oo9 0",-2050337],
    ["03241",0,0,"3etsh b62b 0 0 ckru 5ogw 0 0 0 2suu 0 1dad1 0 0 0 0 0 1rp6 0 0 0 4o7y 1x84 1ml7 0 0",-45935],
    ["03241",0,1,"2yooq i2x9 0 0 c8ux 3lrn 29d4 8eo 0 0 o4g 0 atc2 48bi 0 0 zp2k 5zba 0 1hha 0 c3ky 0 47t 4lm 0",-147854],
    ["03241",0,2,"2uhno k0dv iov 0 kob1 eud 1u3r 0 0 0 1z 0 0 0 c14q 0 143f0 4pni wal 0 0 5utg 21z 4qn2 0 0",-2474462],
    ["03241",0,3,"2mvyu ap7k 0 0 9jj0 0 0 d8h 0 4eo 0 uto9 0 0 0 0 sxmi 3t7l 2v6l a15l 3d80 eh3m 3l5r tde 0 0",-1141236],
    ["03241",0,4,"2qwlp c352 0 0 0 7f1n 0 0 0 0 0 0 0 0 9w26 0 14bum 6e9u 0 0 rmvh 8fgl 38qr 0 0 0",-4662244],
    ["03241",0,5,"2u46b 0 0 0 cn9c iii 0 khd 0 nbf wfu a49d coht 22e6 k7nf 1ejd xo3j rp4 3gp9 9cn 0 b0xj 0 0 0 19qw",-159934],
    ["03241",1,1,"3ns13 8q5s 0 0 7jos 30tp 0 3ejy 0 2uio 0 1cwfm dku 0 0 0 0 0 0 0 0 0 3w4g 3u4y 0 0",-51989],
    ["03241",1,2,"37gh9 qwb 0 0 94hq f8f vnu 7kuc 0 0 0 1xhov 1eua 0 0 0 0 698v 0 0 0 0 21ez mtn afb 0",-46037],
    ["03241",1,3,"371fj 0 0 0 4gdk 1adj 2bk 89o 0 0 0 wgoc 0 0 0 0 0 blun rkvr 0 anu2 0 17b awtv 0 0",-64924],
    ["03241",1,4,"321do 1ca8 0 0 4fw1 3i2g jeo 0 0 6z5w 0 10wea 0 0 0 0 0 jdp4 fjkq 3s2k 0 0 33qw 8gh7 bw5 0",-80108],
    ["03241",1,5,"0 0 0 0 0 0 0 hoyj 0 0 1svtf 0 0 0 0 0 0 0 0 0 1oazz 0 0 0 0 1zg9v",-1001],
    ["03241",2,2,"3gijz 3dng 0 0 cjkg 28rt 0 0 0 2ilt 0 1rsxp 0 0 0 0 0 2umn 0 0 0 0 0 2hc0 0 0",-51961],
    ["03241",2,3,"1wp0r 0 0 0 4eqt 0 6ut 0 0 0 0 24ik4 0 0 0 0 0 vfnt nahi l6t 0 1heg 0 533p 1nmq zeb",-4934532],
    ["03241",2,4,"363ss 2h8m 0 0 147f 0 0 0 0 3mk 4d17 116mm 0 0 0 0 8kst r40 po0r 0 0 0 0 i1f2 1lo5 chu",-10026309],
    ["03241",2,5,"2i32w 0 3iuz 0 0 kkc 0 hat2 45hz 0 4dae 1l6cw 0 9qb 0 0 3tec v3z fcuh 0 0 0 0 5vsa 1jib 9f7l",-5622348],
    ["03241",3,3,"1ey26 88j 8kte 0 aus 4rjg 0 0 0 2x4v cc0 2n3s0 0 0 0 0 a5yg 0 11ssi 0 0 0 0 0 2p7g hc8",-3844424],
    ["03241",3,4,"2zww2 1yaq 0 0 0 0 50rl 1mvy 0 a7u 0 1zdah 0 0 0 0 0 hsk8 0 0 3i6q 3par 0 8l5 x2b 0",-8275164],
    ["03241",3,5,"1bly 0 3a4 0 0 9op 0 0 0 0 3wvru 13zp 0 0 0 0 0 1c0 97u 0 0 0 0 0 2hs 1yanw",-75044],
    ["03241",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-1666954],
    ["03241",4,5,"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 320v5 0 0 2ofx2 0 0 0",-19265774],
    ["03241",5,5,"0 0 0 0 0 0 0 0 0 3me4u chn3 0 0 0 0 0 0 0 0 0 1zg9v 0 0 0 0 0",-1001],
    ["10234",0,0,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,1,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,5,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,1,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,5,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,5,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014],
    ["10234",3,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",3,4,"45dl9 uigx 8rur 26b 0 0 0 0 2d64 0 0 eziq 0 0 0 0 0 0 0 58ht 0 0 0 0 0 30ry",-45985],
    ["10234",3,5,"0 2pwdr gssc 0 0 0 a9cd 0 bbbt 0 2o4g 0 0 0 0 0 0 0 188db 1oae 29iv 0 r7wk 0 0 0",-1000],
    ["10234",4,4,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014],
    ["10234",4,5,"4cii5 1a3t8 0 6phg 0 0 0 0 1v8t 0 3506 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-45971],
    ["10234",5,5,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014],
    ["10243",0,0,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,1,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,2,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,3,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,4,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,5,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,1,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,2,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,3,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,4,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,5,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",2,2,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",2,3,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",2,4,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",2,5,"3tl8f vpvd 0 18tb 3qua 0 0 0 0 amd 0 13qo2 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-46013],
    ["10243",3,3,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",3,4,"0 1lt0w 10a3t 16z20 0 0 0 0 0 2kth 38rs 0 0 0 0 0 0 gr8g 1ip1e 0 0 0 0 0 0 0",-998],
    ["10243",3,5,"3rhex vv30 0 0 2pr6 0 0 0 0 0 2nv4 nwgp 0 dawc 0 0 0 0 44i2 0 0 0 0 0 5ee 4o3",-45969],
    ["10243",4,4,"2ils5 akbs xq3b 4xkg ciay 0 0 0 0 0 0 z8ey 0 0 0 0 0 0 0 njyj 0 0 0 0 0 37lp",-147830],
    ["10243",4,5,"18uh1 655 jkil 0 0 0 0 0 0 0 4y5i im6v ut9q 0 7cpz 2l81 0 0 11os lbrl 12d6b 0 2gkd 0 2xpn jaga",-340202],
    ["10243",5,5,"4cii5 16m6e 0 0 0 0 0 0 0 f51z 2b9 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-46017],
    ["10324",0,0,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",0,1,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",0,2,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",0,3,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",0,4,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",0,5,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",1,1,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",1,2,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",1,3,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",1,4,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",1,5,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",2,2,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",2,3,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",2,4,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500],
    ["10324",2,5,"15gxw 5va 10yk 28t5 0 0 0 0 kn2n 0 0 o6vr 1d2h1 0 0 0 0 5h70 9b16 ixy2 0 0 0 0 rmn9 e5o5",-100306],
    ["10324",3,3,"4cii5 14gib 6z8p 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 a4ud 0 0 0 0 8ya 0",-45971],
    ["10324",3,4,"3r8k8 rhdi 31gi 0 0 0 0 0 1o8k 0 0 18kd4 0 0 0 0 0 0 0 0 0 0 w7 0 0 2b5p",-45950],
    ["10324",3,5,"4cii5 18avr 0 akw4 0 0 0 0 2xrr 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-46017],
    ["10324",4,4,"44pm4 yzmp 453t 0 0 0 0 0 a3tw 0 0 gdv9 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-46008],
    ["10324",4,5,"2ogao 18nub ekhd 0 0 0 0 0 7thx 0 vpw ftha 0 0 0 0 0 0 0 bpsh a5fr 0 8en3 0 0 3uv3",-46060],
    ["10324",5,5,"4j1zg 1dc2o 0 0 0 0 0 0 0 0 1xzo 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-12822500]
  ]},
  {"p":[0,0,1,5,15],"n":5673,"chambers":[
    ["01234",0,0,"41z98 slf9 0 0 0 hxw9 0 0 0 0 0 0 0 0 0 0 lth3 0 0 0 0 0 0 0 0 0",-10432435],
    ["01234",0,1,"2yooq i2x9 0 0 c8ux 3lrn 29d4 8eo 0 0 o4g 0 atc2 48bi 0 0 zp2k 5zba 0 1hha 0 c3ky 0 47t 4lm 0",-2774836],
    ["01234",0,2,"39odk 184v 0 52qm 3b94 48qa 3ul1 0 blu bcp 0 131h fv8u 8pbv 3xon 0 lmli bh1a 33i2 osn cvg 6kqm 4lrz 1pp 8xv 0",-174651],
    ["01234",0,3,"2xjxm ejw h4kh 0 0 au51 0 f6p 0 0 ni3 0 0 0 0 0 j0ks qn2r 1ngp 0 72un 3yze jxsr 0 11f0 0",-99989],
    ["01234",0,4,"2voej dxuq 80ma 0 0 62qp 0 4jqb 742 0 9lk 2b9o 0 0 lwol 0 xn2l 38dr 4ccu 12gc 0 9c90 1m6w 0 0 5bz",-147864],
    ["01234",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["01234",1,1,"3ulkd 2k6e 1bo4 2021 0 0 4pr1 0 0 0 0 16b5j 0 0 0 0 0 dqzc 92p0 0 0 0 0 0 0 0",-2042113],
    ["01234",1,2,"3obn7 8oid cj0 0 0 0 1owl 0 150s rh0 0 1h8c5 0 0 0 0 0 6xu9 85wr 11vp 0 0 0 0 0 0",-147948],
    ["01234",1,3,"3l134 966i 2tcc 0 0 3ha 1v9k 1ac5 0 0 0 15q7u 0 0 0 0 0 6jc6 gsuf 0 0 0 0 4zyi 0 0",-8759772],
    ["01234",1,4,"2naay 0 0 0 0 1wep 0 0 0 0 0 1h98d 0 249c 0 0 2rrn pem1 h7dx 0 0 12o2 8iqp 57x5 1kqz 0",-45926],
    ["01234",1,5,"2b8an 2rkx 124h 158x 0 0 5xl4 0 2my3 0 0 1khy2 45eh 0 0 0 1v5a ed5c jj5k 0 0 1h6 2ugg 0 9z02 8aj8",-45889],
    ["01234",2,2,"13j4s 141ex 0 0 0 vvl 0 0 0 i3n 0 297oo 0 0 0 0 0 1cirm 0 0 0 0 0 25m8 0 1hgd",-211936],
    ["01234",2,3,"3gk6u gncj 0 0 0 0 0 dg7 0 0 irm 1cimu 0 0 0 0 0 ybv cxni 0 0 0 0 7mj5 1rlx fjd",-1439220],
    ["01234",2,4,"3n779 clvn ofl 0 0 0 0 0 0 0 0 160hh 6tdr 0 0 0 0 0 gkbn 0 0 0 0 3r7o cae cue",-110020],
    ["01234",2,5,"399bt aatv 0 3yhw 0 0 0 0 0 0 83o 14v9g 8526 0 0 0 0 cl5 kua4 11re 0 0 0 0 0 bccb",-8049095],
    ["01234",3,3,"1hg1i yhn8 2in9 0 4t4 0 0 0 0 phj 12um 1zcdj 0 0 0 0 0 17fr7 3nyn 0 0 0 0 0 3ih7 0",-4073624],
    ["01234",3,4,"1usqi u1b6 1vd0 0 0 e5aj 0 0 iwj z0b 0 1v67g 0 0 0 0 27n9 hiup a2ol 0 0 0 0 0 1k92 1fss",-25035],
    ["01234",3,5,"xhku 8p8h 1f9e 0 0 15g7b 0 0 1lat 0 0 z4c3 ac1q 0 0 0 3rdq 5gar lb2l s8wa 1unf 0 yr5 0 0 kn19",-117966],
    ["01234",4,4,"2atxk 80s5 9its 0 0 6hd4 0 0 0 0 0 1mpau baw6 8z9m 0 0 25k8 0 dec kmrd 393i 0 0 0 0 22v5",-46014],
    ["01234",4,5,"2ry42 la1c 0 0 0 ewpa 0 0 0 0 0 1j2lb 0 0 0 0 0 ezew 0 856y 0 0 0 0 0 0",-7226635],
    ["01234",5,5,"2ry42 la1c 0 0 0 ewpa 0 0 0 0 0 1j2lb 0 0 0 0 0 ezew 0 856y 0 0 0 0 0 0",-7226635],
    ["02134",0,0,"3b34f e1fl c2zf 0 0 0 0 2qkx 2uvr 0 0 0 0 0 r824 0 0 0 7gjt 0 0 jfot 99ag 5gi 0 0",-25020],
    ["02134",0,1,"3c0hp 74py fjjg 0 0 sjg 0 0 ogb 0 0 x0xl 9t3w 0 2zcu 2trx ejy8 5kbp 0 0 11xq 0 0 cx2 0 0",-46005],
    ["02134",0,2,"3ehen 7wy6 f316 0 0 usy 0 0 nd8 0 0 1721w 3atj 0 3fdd 0 9i70 67r0 0 76e 167p 0 0 gws 0 0",-110203],
    ["02134",0,3,"2mnv3 0 9xiy 869b 0 2lzv r17 0 1i5l 0 8y 18m2 acvf 9q14 0 61kq 12zjk 4u2e ol5 11p3 0 ksds 0 240y 3iu s1s",-4839547],
    ["02134",0,4,"35k7j 0 a55x 4ms1 0 3e0 0 0 13pz 0 0 rbgj 8u6e 2u63 3gw4 0 fzgy 95ns 3j28 0 0 9e36 3sxr 45s 3ac 9f9",-74029],
    ["02134",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["02134",1,1,"3qta0 nwr b9r8 0 0 3q0r 0 0 0 0 wf5 19kkp 0 0 0 0 0 fv0m 0 0 0 0 0 1j2l 0 0",-46020],
    ["02134",1,2,"3klt0 0 dmhq 0 0 1twy 1dpr 0 176e 0 0 1ntl2 0 0 0 0 0 7vcw 0 0 0 0 0 0 0 0",-147942],
    ["02134",1,3,"38o16 0 5yj5 9k1 0 0 2jdf 0 6o4 0 0 14r3m 0 0 0 0 0 kvqa av5c 6uj 17f 19bb 9s64 3xpj mlh e2c",-8426108],
    ["02134",1,4,"3k1o7 bz1 17bf 0 0 a697 0 0 0 0 10x 92c1 0 4xm1 0 0 0 ui5w 1vy0 8yxo 67ud 0 9bgt 3ni7 0 0",-930144],
    ["02134",1,5,"2b8an 2rkx 124h 158x 0 0 5xl4 0 2my3 0 0 1khy2 45eh 0 0 0 1v5a ed5c jj5k 0 0 1h6 2ugg 0 9z02 8aj8",-118105],
    ["02134",2,2,"3o5dl 5m4f zmp 0 0 a4sp 0 0 a5b 0 0 1rho1 0 0 0 0 0 0 0 0 0 0 0 0 1ob2 0",-45995],
    ["02134",2,3,"23o1k 0 0 0 0 ijsx 0 0 0 0 0 1kao1 0 96r 0 0 0 8ip1 nldp 0 0 1a80 0 qmfi izq 30mm",-5689600],
    ["02134",2,4,"3gm8r 1v6w 0 0 0 bj1c 0 0 mhv 0 0 1r2oh 0 0 1ckj 0 0 0 3cvm 0 74p 0 0 7j23 6rk 0",-46013],
    ["02134",2,5,"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1po04 0 0 0 0 0 0 4m9zm",-12638560],
    ["02134",3,3,"3l8ha 4neu 1e3l 0 0 b27s 0 0 18ot 0 0 1ur5i 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-46028],
    ["02134",3,4,"2gs6h c42h 0 0 0 kr9w 0 0 3ibp 0 0 1u8yc 0 0 0 0 3ttd 1sxw c8oc q6k 0 0 0 354x 0 16hv",-46013],
    ["02134",3,5,"3lolh 5m1b 0 0 0 buc5 0 0 e9h 0 0 1tms5 0 0 0 0 0 0 1617 0 0 0 0 0 0 0",-46009],
    ["02134",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-117871],
    ["02134",4,5,"y6s1 3ire 6q7g 0 0 u82s 0 0 mk1 0 0 128ow okuc 0 0 0 d7yl 0 mu87 87co k2m0 0 0 0 0 bvzg",-45965],
    ["02134",5,5,"g7ui 0 7802 0 0 0 88gd 0 ohtl 1zwu 0 m3qm dmfj 1mpvk 0 0 0 0 0 1iiwv 6cis uj4 0 0 0 0",-24995],
    ["02314",0,0,"52e9h 0 0 0 0 0 0 0 ev6t 0 0 4z1n 0 0 0 0 c3jv 0 0 0 0 0 0 0 0 0",-110050],
    ["02314",0,1,"3b34f hgbr 0 ga0m 0 0 0 0 c59 0 0 0 ndm4 0 25yb 0 r42g 5p81 19pm 0 0 0 0 1jv9 0 0",-24995],
    ["02314",0,2,"3a7av hwyy 0 ewsd 0 0 1w1q 0 5ph 0 0 0 n7ri 0 0 0 q060 7r1v 3r5p 0 0 0 j3c 0 0 0",-25020],
    ["02314",0,3,"390gs 9bkb 0 8koy 7rnm 0 0 fs5 bl5 3e8 0 e3ka 5kjn 0 0 0 mplo 63cf 8358 3wxo 1uzf 6tbj dp1 136t 6kz 0",-289612],
    ["02314",0,4,"2g8et 71g8 d19g 0 0 0 morb 0 0 0 7jy 45h6 ffqb p2r 0 0 wa06 58a7 ip2 2gm5 0 cib0 0 fi2 84kg 1abg",-2168075],
    ["02314",0,5,"0 0 n3ov 0 0 gebk 0 0 wvjt 5n9n 0 0 0 0 0 0 0 0 tpdj z5kk 0 0 0 0 0 1zg9v",-1000],
    ["02314",1,1,"3jjdx 2y6k 0 e4n4 0 0 12sg 0 0 0 0 1ppv8 0 0 0 0 0 0 2yco pm0 0 0 2xis bp4 0 0",-147856],
    ["02314",1,2,"3luub 32y7 0 7fko 0 9i3 12qm 0 3th5 9wz 0 15wbs 0 0 0 0 0 fs4w 6f8l 0 0 0 4fck 0 0 0",-929370],
    ["02314",1,3,"3rp9p 6t9s 0 0 0 0 afux 2aya ejc 0 0 15om4 0 0 0 0 0 b1h1 5i93 0 0 0 0 ftl 0 0",-45991],
    ["02314",1,4,"2lk3w 0 0 3jvt 0 0 khkz 0 3muh 0 0 1ikqa 4el3 395i 6i3 0 0 5hen 5ikc 0 2lgy 0 5zw 29br eg7y 7o8",-45964],
    ["02314",1,5,"0 0 0 0 0 0 19z9i 0 13lpz 0 0 0 0 0 2zwa 0 0 0 0 1iaw7 0 0 0 0 0 1zg9v",-1000],
    ["02314",2,2,"3j0xj 1fp6 0 7rv4 0 0 3gpm 0 1ygv 0 0 1zg9v 0 0 183o 0 0 0 0 0 0 0 0 0 0 0",-45997],
    ["02314",2,3,"2rsfg dbe 0 a0wz 0 0 0 1o60 irq 0 0 2688i 0 0 0 0 0 ft8u 7wyx 0 0 0 0 0 0 0",-74026],
    ["02314",2,4,"3kxtw 74d 0 0 0 byq jf9 0 0 0 ptc 1e8ow 2on 0 0 0 0 6hs4 8abd axrr zgj 0 0 3eu3 2hhn ov7",-9781899],
    ["02314",2,5,"0 0 49r 0 0 0 0 0 1ydva 0 0 0 0 0 l874 0 0 0 0 1f5ft 0 0 0 0 0 1zg9v",-1000],
    ["02314",3,3,"1ey26 88j 8kte 0 aus 4rjg 0 0 0 2x4v cc0 2n3s0 0 0 0 0 a5yg 0 11ssi 0 0 0 0 0 2p7g hc8",-3844424],
    ["02314",3,4,"3e2q7 cpx6 0 0 0 0 0 0 0 0 0 1pt6m 0 0 0 0 0 0 byjt 5ro0 0 0 0 0 0 0",-45995],
    ["02314",3,5,"0 0 0 0 0 0 1xqc5 0 215ft 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1zg9v 0",-1000],
    ["02314",4,4,"0 0 0 0 0 0 3i7te 0 0 0 0 0 0 0 b2mj 0 0 0 0 1zg9v 5lc0 0 0 0 0 0",-1001],
    ["02314",4,5,"0 pv6b 0 0 0 0 390lm 0 0 0 0 0 0 0 0 0 0 0 0 1srz4 0 0 0 0 0 6oar",-1001],
    ["02314",5,5,"0 1bfat 0 0 0 0 2ngh4 0 0 0 0 0 0 0 0 0 0 0 0 1guc2 ilxt 0 0 0 0 0",-1001],
    ["10234",0,0,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,1,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,5,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,1,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,5,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,5,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014],
    ["10234",3,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",3,4,"45dl9 uigx 8rur 26b 0 0 0 0 2d64 0 0 eziq 0 0 0 0 0 0 0 58ht 0 0 0 0 0 30ry",-45985],
    ["10234",3,5,"2xpex w2l8 0 0 4kr 0 0 0 1m1 0 0 1aq6h 0 fky 1t0s 0 4v1e ktpo 1qbm 0 0 0 0 0 0 0",-8633195],
    ["10234",4,4,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014],
    ["10234",4,5,"4cii5 1a3t8 0 6phg 0 0 0 0 1v8t 0 3506 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-45971],
    ["10234",5,5,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014]
  ]},
  {"p":[0,0,1,7,7],"n":3354,"chambers":[
    ["01234",0,0,"41z98 slf9 0 0 0 hxw9 0 0 0 0 0 0 0 0 0 0 lth3 0 0 0 0 0 0 0 0 0",-10432435],
    ["01234",0,1,"2up56 kfns 0 8po8 0 cxd esb 0 257t 0 0 55r3 0 d6oc 1d9m 0 10nh7 5c6a wlk 0 0 gvz9 0 2pu 0 0",-73894],
    ["01234",0,2,"30th9 adrx 0 7bd6 0 1lot 150e 0 1a0m alq 0 5lyx ocr ayle 38gq 0 u3du 9fc0 1h0b 2v8 39xo hbvu 1bz2 c9 0 0",-1548221],
    ["01234",0,3,"2r1od cpmi ktex 0 0 5ivo 0 0 a37 dfc 0 8fs8 5fd9 4veh 14gl 0 vcei 5urt 1amg 0 50t8 7y4k 3nj9 f7d 6em 0",-26190],
    ["01234",0,4,"30b6m jxmz 0 dfh7 0 315c wp7 0 4my 0 0 7xdr 7051 31ho ffz 22u4 t6o6 8k24 1qop a8j 0 6itr 1cfl 0 6to a8j",-1854587],
    ["01234",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["01234",1,1,"3ulkd 2k6e 1bo4 2021 0 0 4pr1 0 0 0 0 16b5j 0 0 0 0 0 dqzc 92p0 0 0 0 0 0 0 0",-2042113],
    ["01234",1,2,"36r7d 0 7mfg 0 0 3pmv 0 0 fqe 0 0 15kwc 0 4u6o 0 0 17xo qutb hot 0 0 0 ctiz 0 0 0",-261814],
    ["01234",1,3,"3l134 966i 2tcc 0 0 3ha 1v9k 1ac5 0 0 0 15q7u 0 0 0 0 0 6jc6 gsuf 0 0 0 0 4zyi 0 0",-8759772],
    ["01234",1,4,"2naay 0 0 0 0 1wep 0 0 0 0 0 1h98d 0 249c 0 0 2rrn pem1 h7dx 0 0 12o2 8iqp 57x5 1kqz 0",-45926],
    ["01234",1,5,"2b8an 2rkx 124h 158x 0 0 5xl4 0 2my3 0 0 1khy2 45eh 0 0 0 1v5a ed5c jj5k 0 0 1h6 2ugg 0 9z02 8aj8",-45889],
    ["01234",2,2,"13j4s 141ex 0 0 0 vvl 0 0 0 i3n 0 297oo 0 0 0 0 0 1cirm 0 0 0 0 0 25m8 0 1hgd",-211936],
    ["01234",2,3,"3n8jp jg4y 0 0 0 1yak 0 0 1xy5 0 2fh yy2y 0 0 0 0 0 0 ino3 0 0 0 0 4ygx w7i 89i",-340416],
    ["01234",2,4,"2hke9 vxvb 0 0 0 0 0 0 0 0 0 1b6yl 0 0 0 0 0 526z lnf1 0 0 4j0 0 d13h 5rl6 0",-160022],
    ["01234",2,5,"399bt aatv 0 3yhw 0 0 0 0 0 0 83o 14v9g 8526 0 0 0 0 cl5 kua4 11re 0 0 0 0 0 bccb",-8049095],
    ["01234",3,3,"2wcfx meqr flt 0 0 3xpy 0 4b2 0 0 bs9 1xr72 0 0 0 0 34x3 0 7ywz 0 0 0 0 0 14fw ryz",-74065],
    ["01234",3,4,"2ht17 bkjj 0 0 0 6ibn 0 0 0 0 1999 28y8v 6o6z 0 0 0 0 0 h0lr 0 0 jul 0 0 0 0",-24995],
    ["01234",3,5,"1sqhh ai61 dnk 0 0 9lr0 0 0 0 0 eb25 1idlw 0 0 0 0 0 1v5e 58aj qeyl 1edq 0 0 0 0 pijg",-25005],
    ["01234",4,4,"302yx cj74 27sw 0 0 0 0 0 0 0 k9 1toyu ctct 0 0 0 2by4 0 15n2 759v 0 1kym 0 0 0 rdc",-73960],
    ["01234",4,5,"2ry42 la1c 0 0 0 ewpa 0 0 0 0 0 1j2lb 0 0 0 0 0 ezew 0 856y 0 0 0 0 0 0",-7226635],
    ["01234",5,5,"2ry42 la1c 0 0 0 ewpa 0 0 0 0 0 1j2lb 0 0 0 0 0 ezew 0 856y 0 0 0 0 0 0",-7226635],
    ["01243",0,0,"41z98 slf9 0 0 0 hxw9 0 0 0 0 0 0 0 0 0 0 lth3 0 0 0 0 0 0 0 0 0",-10432435],
    ["01243",0,1,"2up56 kfns 0 8po8 0 cxd esb 0 257t 0 0 55r3 0 d6oc 1d9m 0 10nh7 5c6a wlk 0 0 gvz9 0 2pu 0 0",-73894],
    ["01243",0,2,"30th9 adrx 0 7bd6 0 1lot 150e 0 1a0m alq 0 5lyx ocr ayle 38gq 0 u3du 9fc0 1h0b 2v8 39xo hbvu 1bz2 c9 0 0",-1548221],
    ["01243",0,3,"2xjxm ejw h4kh 0 0 au51 0 f6p 0 0 ni3 0 0 0 0 0 j0ks qn2r 1ngp 0 72un 3yze jxsr 0 11f0 0",-99989],
    ["01243",0,4,"30b6m jxmz 0 dfh7 0 315c wp7 0 4my 0 0 7xdr 7051 31ho ffz 22u4 t6o6 8k24 1qop a8j 0 6itr 1cfl 0 6to a8j",-1854587],
    ["01243",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["01243",1,1,"3qta0 nwr b9r8 0 0 3q0r 0 0 0 0 wf5 19kkp 0 0 0 0 0 fv0m 0 0 0 0 0 1j2l 0 0",-46020],
    ["01243",1,2,"3obn7 8oid cj0 0 0 0 1owl 0 150s rh0 0 1h8c5 0 0 0 0 0 6xu9 85wr 11vp 0 0 0 0 0 0",-147948],
    ["01243",1,3,"3l134 966i 2tcc 0 0 3ha 1v9k 1ac5 0 0 0 15q7u 0 0 0 0 0 6jc6 gsuf 0 0 0 0 4zyi 0 0",-8759772],
    ["01243",1,4,"2naay 0 0 0 0 1wep 0 0 0 0 0 1h98d 0 249c 0 0 2rrn pem1 h7dx 0 0 12o2 8iqp 57x5 1kqz 0",-45926],
    ["01243",1,5,"0 0 qbd 0 0 1frdf 0 0 0 gywx kp19 0 0 0 0 8vhc 0 0 17uno 0 0 0 0 0 ofi7 1b0ro",-1000],
    ["01243",2,2,"13j4s 141ex 0 0 0 vvl 0 0 0 i3n 0 297oo 0 0 0 0 0 1cirm 0 0 0 0 0 25m8 0 1hgd",-211936],
    ["01243",2,3,"3n8jp jg4y 0 0 0 1yak 0 0 1xy5 0 2fh yy2y 0 0 0 0 0 0 ino3 0 0 0 0 4ygx w7i 89i",-340416],
    ["01243",2,4,"2hke9 vxvb 0 0 0 0 0 0 0 0 0 1b6yl 0 0 0 0 0 526z lnf1 0 0 4j0 0 d13h 5rl6 0",-160022],
    ["01243",2,5,"399bt aatv 0 3yhw 0 0 0 0 0 0 83o 14v9g 8526 0 0 0 0 cl5 kua4 11re 0 0 0 0 0 bccb",-8049095],
    ["01243",3,3,"2wcfx meqr flt 0 0 3xpy 0 4b2 0 0 bs9 1xr72 0 0 0 0 34x3 0 7ywz 0 0 0 0 0 14fw ryz",-74065],
    ["01243",3,4,"2ht17 bkjj 0 0 0 6ibn 0 0 0 0 1999 28y8v 6o6z 0 0 0 0 0 h0lr 0 0 jul 0 0 0 0",-24995],
    ["01243",3,5,"1sqhh ai61 dnk 0 0 9lr0 0 0 0 0 eb25 1idlw 0 0 0 0 0 1v5e 58aj qeyl 1edq 0 0 0 0 pijg",-25005],
    ["01243",4,4,"302yx cj74 27sw 0 0 0 0 0 0 0 k9 1toyu ctct 0 0 0 2by4 0 15n2 759v 0 1kym 0 0 0 rdc",-73960],
    ["01243",4,5,"2ry42 la1c 0 0 0 ewpa 0 0 0 0 0 1j2lb 0 0 0 0 0 ezew 0 856y 0 0 0 0 0 0",-7226635],
    ["01243",5,5,"1req1 6h8o jpq 0 0 6qd3 0 2ci 65e6 0 25mk 16orf 1d6rx 15sd 0 0 3vw3 1kz4 17f4 ikeq aimd 0 0 0 0 0",-46057],
    ["02134",0,0,"3bg9y cqnj g6y3 0 0 0 0 0 0 vkp 9hd 1c593 1v20 0 0 0 9vp1 3pwi 0 0 0 ek8 0 snd 0 0",-46024],
    ["02134",0,1,"2pe6s n1cb egc7 0 0 0 0 ifw 154 0 60b 0 gpvj 0 55zx 0 17hkk 0 0 0 0 dd58 0 0 0 0",-91033],
    ["02134",0,2,"36xdh etsn flm0 0 0 g2p 0 0 lq5 0 2hn l3cs fgqf 3lm ba3 l4a lw7j 4bzq 0 148p 0 2hul 0 gli 0 0",-25040],
    ["02134",0,3,"2mnv3 0 9xiy 869b 0 2lzv r17 0 1i5l 0 8y 18m2 acvf 9q14 0 61kq 12zjk 4u2e ol5 11p3 0 ksds 0 240y 3iu s1s",-4839547],
    ["02134",0,4,"2sjzl 8x5e k4ro 0 0 udr 0 0 0 0 0 0 fel9 0 0 0 s2hz bibw 3izu 0 16mh h3xe 4cnu 2q4p 0 0",-74051],
    ["02134",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["02134",1,1,"3qta0 nwr b9r8 0 0 3q0r 0 0 0 0 wf5 19kkp 0 0 0 0 0 fv0m 0 0 0 0 0 1j2l 0 0",-46020],
    ["02134",1,2,"3n4z9 6sxe 0 0 0 bc4u jun 0 0 1abi ds5 1kth0 0 14zf 0 0 0 4vlm 0 0 0 0 0 0 0 0",-45953],
    ["02134",1,3,"38o16 0 5yj5 9k1 0 0 2jdf 0 6o4 0 0 14r3m 0 0 0 0 0 kvqa av5c 6uj 17f 19bb 9s64 3xpj mlh e2c",-8426108],
    ["02134",1,4,"3k1o7 bz1 17bf 0 0 a697 0 0 0 0 10x 92c1 0 4xm1 0 0 0 ui5w 1vy0 8yxo 67ud 0 9bgt 3ni7 0 0",-930144],
    ["02134",1,5,"0 0 qbd 0 0 1frdf 0 0 0 gywx kp19 0 0 0 0 8vhc 0 0 17uno 0 0 0 0 0 ofi7 1b0ro",-1000],
    ["02134",2,2,"3mrx3 4lpo re3 0 0 azm5 0 0 1gie 0 pu8 1t127 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-45977],
    ["02134",2,3,"1wp0r 0 0 0 4eqt 0 6ut 0 0 0 0 24ik4 0 0 0 0 0 vfnt nahi l6t 0 1heg 0 533p 1nmq zeb",-73998],
    ["02134",2,4,"3gm8r 1v6w 0 0 0 bj1c 0 0 mhv 0 0 1r2oh 0 0 1ckj 0 0 0 3cvm 0 74p 0 0 7j23 6rk 0",-46013],
    ["02134",2,5,"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1po04 0 0 0 0 0 0 4m9zm",-12638560],
    ["02134",3,3,"38f52 2497 5st4 0 0 8ha3 0 0 0 err a0a 1thim 0 a2ah 0 0 0 0 59z8 0 0 0 0 0 0 0",-46022],
    ["02134",3,4,"3bzpg 3g1c 0 0 0 jid8 0 0 0 0 fo3 1h2f3 0 0 0 2h1f 0 0 8vyu 319y 0 3hkf 0 0 0 0",-8527259],
    ["02134",3,5,"2u21g 7yqp bf98 0 0 auoa 2zo 0 0 18vg 4ti2 1mbg9 0 0 0 0 0 0 3pzx 4fp5 0 0 0 0 2n90 6rkq",-74169],
    ["02134",4,4,"2ch1b 24nd dcz2 0 0 a6yp 0 0 0 0 2lcb 1nv34 k82f 0 0 0 0 0 0 cgvd 0 0 94j 8rxn 0 0",-360806],
    ["02134",4,5,"2ry42 la1c 0 0 0 ewpa 0 0 0 0 0 1j2lb 0 0 0 0 0 ezew 0 856y 0 0 0 0 0 0",-74063],
    ["02134",5,5,"2ry42 la1c 0 0 0 ewpa 0 0 0 0 0 1j2lb 0 0 0 0 0 ezew 0 856y 0 0 0 0 0 0",-74063],
    ["02143",0,0,"3bg9y cqnj g6y3 0 0 0 0 0 0 vkp 9hd 1c593 1v20 0 0 0 9vp1 3pwi 0 0 0 ek8 0 snd 0 0",-46024],
    ["02143",0,1,"2pe6s n1cb egc7 0 0 0 0 ifw 154 0 60b 0 gpvj 0 55zx 0 17hkk 0 0 0 0 dd58 0 0 0 0",-91033],
    ["02143",0,2,"374oi fzen fiul 0 0 gaj 0 0 0 kvc 93y lk89 dz6m 0 13un 2f lipm 4spt 0 0 0 2dgr 0 le0 0 h86",-24995],
    ["02143",0,3,"2mnv3 0 9xiy 869b 0 2lzv r17 0 1i5l 0 8y 18m2 acvf 9q14 0 61kq 12zjk 4u2e ol5 11p3 0 ksds 0 240y 3iu s1s",-4839547],
    ["02143",0,4,"2sjzl 8x5e k4ro 0 0 udr 0 0 0 0 0 0 fel9 0 0 0 s2hz bibw 3izu 0 16mh h3xe 4cnu 2q4p 0 0",-74051],
    ["02143",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["02143",1,1,"3qta0 nwr b9r8 0 0 3q0r 0 0 0 0 wf5 19kkp 0 0 0 0 0 fv0m 0 0 0 0 0 1j2l 0 0",-46020],
    ["02143",1,2,"3n5cf 6oox 0 0 0 baoa 0 7a9 1o5u 0 cgw 1kslh 0 1axm 0 0 0 4vw5 0 0 0 0 0 0 0 0",-46003],
    ["02143",1,3,"3mji5 6c60 0 0 0 bc19 0 8tu 1o53 0 adx 1keeo 0 29f3 0 0 0 4wcp 0 0 0 0 0 ct4 0 0",-46055],
    ["02143",1,4,"2q7cj 6o1v 5q2n 0 0 9aaq 0 0 0 0 0 1g9lc 0 5h5x 0 0 0 8gkg czoo 0 0 0 0 ekua ofe 0",-45989],
    ["02143",1,5,"2pe9z 0 9xi9 0 0 4k3h 0 0 0 0 40aq 1g5qn cl9i 1rrb 0 0 0 agwe 3v0r 1b8y 0 0 49u6 4zei 0 70p5",-560370],
    ["02143",2,2,"3hpd8 342a 69jx 0 0 7ssi 0 0 0 i5l 8ll 1ypip 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-45962],
    ["02143",2,3,"1wp0r 0 0 0 4eqt 0 6ut 0 0 0 0 24ik4 0 0 0 0 0 vfnt nahi l6t 0 1heg 0 533p 1nmq zeb",-73998],
    ["02143",2,4,"0 1rc8 0 0 0 3m8k8 0 0 0 6ssv 432m 0 0 0 0 0 0 0 0 0 0 0 0 1tpsd 5qhh 0",-999],
    ["02143",2,5,"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1po04 0 0 0 0 0 0 4m9zm",-12638560],
    ["02143",3,3,"38f52 2497 5st4 0 0 8ha3 0 0 0 err a0a 1thim 0 a2ah 0 0 0 0 59z8 0 0 0 0 0 0 0",-46022],
    ["02143",3,4,"3bzpg 3g1c 0 0 0 jid8 0 0 0 0 fo3 1h2f3 0 0 0 2h1f 0 0 8vyu 319y 0 3hkf 0 0 0 0",-8527259],
    ["02143",3,5,"3j08m 7a7e 0 0 0 az99 0 0 0 0 31x9 1pvjg 0 0 0 0 0 0 0 0 1n71 0 0 0 0 2hou",-45898],
    ["02143",4,4,"10rey 6ay6 c5o6 0 0 2nmd 0 0 edtu hu4 0 2dbbb 0 0 0 0 er8e 3uzx 0 rhx9 59zf ig1 0 33w5 18xs 0",-117871],
    ["02143",4,5,"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 320v5 0 0 2ofx2 0 0 0",-19265774],
    ["02143",5,5,"g7ui 0 7802 0 0 0 88gd 0 ohtl 1zwu 0 m3qm dmfj 1mpvk 0 0 0 0 0 1iiwv 6cis uj4 0 0 0 0",-24995],
    ["10234",0,0,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,1,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,5,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,1,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,5,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,5,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014],
    ["10234",3,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",3,4,"0 2reht fle3 0 0 0 0 0 gs28 0 2r2c 0 0 0 0 8cri 0 j6rw yt54 0 0 0 hgcv 0 0 0",-1000],
    ["10234",3,5,"2xpex w2l8 0 0 4kr 0 0 0 1m1 0 0 1aq6h 0 fky 1t0s 0 4v1e ktpo 1qbm 0 0 0 0 0 0 0",-8633195],
    ["10234",4,4,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014],
    ["10234",4,5,"4cii5 1a3t8 0 6phg 0 0 0 0 1v8t 0 3506 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-45971],
    ["10234",5,5,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014],
    ["10243",0,0,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,1,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,2,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,3,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,4,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",0,5,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,1,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,2,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,3,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,4,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",1,5,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",2,2,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",2,3,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",2,4,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",2,5,"3tl8f vpvd 0 18tb 3qua 0 0 0 0 amd 0 13qo2 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-46013],
    ["10243",3,3,"4s5fh 166mb 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-14095607],
    ["10243",3,4,"3jlpo 1cj9e 2iig 0 0 0 0 0 0 0 1yav 0 0 kj48 0 0 0 d756 0 0 0 0 0 0 0 0",-45990],
    ["10243",3,5,"0 2pwdr gssc 0 0 0 a9cd 0 bbbt 0 2o4g 0 0 0 0 0 0 0 188db 1oae 29iv 0 r7wk 0 0 0",-1000],
    ["10243",4,4,"2xllz 1022n 0 0 0 0 0 2so8 0 0 7h4 1c8aq 0 0 0 0 0 idfq 0 gqa 197m 0 0 0 0 1cjj",-7417372],
    ["10243",4,5,"0 27wbu 9ojq 0 0 0 0 0 0 1hawe 0 0 0 0 0 0 0 0 0 1nvi3 0 0 cy0 0 0 b7tr",-998],
    ["10243",5,5,"27wm3 14zyl 4grt 0 0 0 0 1dhd 0 2u98 0 1am0w 0 0 0 daov 0 6rsr i2g8 0 0 0 0 0 0 0",-46019]
  ]},
  {"p":[0,0,1,7,15],"n":4537,"chambers":[
    ["01234",0,0,"3fpw4 asp9 ar79 0 0 2gs6 0 0 90k 0 2vk 11qpi 4rvf 0 1brc 2wgi adiy 4t4n 35xz pm6 0 0 0 0 ao0 5wg",-45952],
    ["01234",0,1,"2up56 kfns 0 8po8 0 cxd esb 0 257t 0 0 55r3 0 d6oc 1d9m 0 10nh7 5c6a wlk 0 0 gvz9 0 2pu 0 0",-73894],
    ["01234",0,2,"31635 dhit ej1w 0 0 1s3c 0 1kt4 1a78 0 m7 8mir 4azu iru6 0 udq th0t 1whj 19pm 1chp 0 5y7z 0 0 0 0",-25010],
    ["01234",0,3,"2midl iey7 0 0 0 0 0 0 3tfo 0 izc 0 0 0 0 0 lwef uxcy 0 0 0 0 173bh 0 0 1586",-9259970],
    ["01234",0,4,"30b6m jxmz 0 dfh7 0 315c wp7 0 4my 0 0 7xdr 7051 31ho ffz 22u4 t6o6 8k24 1qop a8j 0 6itr 1cfl 0 6to a8j",-1854587],
    ["01234",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["01234",1,1,"3ulkd 2k6e 1bo4 2021 0 0 4pr1 0 0 0 0 16b5j 0 0 0 0 0 dqzc 92p0 0 0 0 0 0 0 0",-2042113],
    ["01234",1,2,"36r7d 0 7mfg 0 0 3pmv 0 0 fqe 0 0 15kwc 0 4u6o 0 0 17xo qutb hot 0 0 0 ctiz 0 0 0",-261814],
    ["01234",1,3,"3tvpd 0 506d 0 0 0 0 0 2zk 0 0 1kvaz 0 0 0 0 0 d1k6 4jq 1bq7 0 0 0 0 1g 0",-46043],
    ["01234",1,4,"3d09u 0 2zw4 0 0 29ge 0 0 3z 0 0 wrs6 0 0 0 0 0 na0d 5ulc 7ts1 bbh 35d7 d738 k69 v7a 907",-148357],
    ["01234",1,5,"2b8an 2rkx 124h 158x 0 0 5xl4 0 2my3 0 0 1khy2 45eh 0 0 0 1v5a ed5c jj5k 0 0 1h6 2ugg 0 9z02 8aj8",-45889],
    ["01234",2,2,"3n9mt gfi6 0 0 0 14l3 0 0 0 0 0 1mtc1 0 0 0 0 0 0 0 3x2d 0 0 0 23ss o4k 0",-329829],
    ["01234",2,3,"3oimn fvym rj3 0 0 0 0 0 0 0 0 1nuqz 0 0 0 0 0 0 3cz8 0 0 0 0 0 1y7b 0",-629505],
    ["01234",2,4,"1t1uv rufo 2pvs 0 0 4zpe 0 0 0 0 0 1ghak x5c 0 0 0 0 iifw q3ja xke 0 0 0 bfdd 3ctb 0",-211772],
    ["01234",2,5,"399bt aatv 0 3yhw 0 0 0 0 0 0 83o 14v9g 8526 0 0 0 0 cl5 kua4 11re 0 0 0 0 0 bccb",-8049095],
    ["01234",3,3,"2rfn8 f1r1 1639 0 0 1e71 0 0 0 0 0 2biwh 0 0 0 0 0 175v albn 0 0 0 0 0 1yz8 0",-25000],
    ["01234",3,4,"2jw0a kk05 0 4wto 0 79e9 0 0 0 0 0 1xx43 e5z 0 0 0 0 1cj7 f4bq 0 0 0 0 0 blk 2m2y",-154246],
    ["01234",3,5,"24gjp epka 5716 0 0 7m6w 0 0 0 0 0 1s851 1bto 0 0 0 0 acf ig9r j809 0 0 0 0 0 6u4o",-24970],
    ["01234",4,4,"0 0 0 0 0 2o28n 0 0 0 0 0 0 0 0 0 qwc2 0 0 0 1swbm cm1l 0 0 6jy8 0 7b5o",-998],
    ["01234",4,5,"2ry42 la1c 0 0 0 ewpa 0 0 0 0 0 1j2lb 0 0 0 0 0 ezew 0 856y 0 0 0 0 0 0",-7226635],
    ["01234",5,5,"2ry42 la1c 0 0 0 ewpa 0 0 0 0 0 1j2lb 0 0 0 0 0 ezew 0 856y 0 0 0 0 0 0",-7226635],
    ["02134",0,0,"3b34f e1fl c2zf 0 0 0 0 2qkx 2uvr 0 0 0 0 0 r824 0 0 0 7gjt 0 0 jfot 99ag 5gi 0 0",-25020],
    ["02134",0,1,"2pe6s n1cb egc7 0 0 0 0 ifw 154 0 60b 0 gpvj 0 55zx 0 17hkk 0 0 0 0 dd58 0 0 0 0",-91033],
    ["02134",0,2,"36xdh etsn flm0 0 0 g2p 0 0 lq5 0 2hn l3cs fgqf 3lm ba3 l4a lw7j 4bzq 0 148p 0 2hul 0 gli 0 0",-25040],
    ["02134",0,3,"2mnv3 0 9xiy 869b 0 2lzv r17 0 1i5l 0 8y 18m2 acvf 9q14 0 61kq 12zjk 4u2e ol5 11p3 0 ksds 0 240y 3iu s1s",-4839547],
    ["02134",0,4,"2sjzl 8x5e k4ro 0 0 udr 0 0 0 0 0 0 fel9 0 0 0 s2hz bibw 3izu 0 16mh h3xe 4cnu 2q4p 0 0",-74051],
    ["02134",0,5,"1eubg 0 0 0 0 0 0 0 0 0 fzy9 0 0 0 0 0 v9yg 1cn3w 1hrjy 0 0 0 d7v3 gprv 0 rp92",-3138709],
    ["02134",1,1,"3qta0 nwr b9r8 0 0 3q0r 0 0 0 0 wf5 19kkp 0 0 0 0 0 fv0m 0 0 0 0 0 1j2l 0 0",-46020],
    ["02134",1,2,"3klt0 0 dmhq 0 0 1twy 1dpr 0 176e 0 0 1ntl2 0 0 0 0 0 7vcw 0 0 0 0 0 0 0 0",-147942],
    ["02134",1,3,"38o16 0 5yj5 9k1 0 0 2jdf 0 6o4 0 0 14r3m 0 0 0 0 0 kvqa av5c 6uj 17f 19bb 9s64 3xpj mlh e2c",-8426108],
    ["02134",1,4,"3k1o7 bz1 17bf 0 0 a697 0 0 0 0 10x 92c1 0 4xm1 0 0 0 ui5w 1vy0 8yxo 67ud 0 9bgt 3ni7 0 0",-930144],
    ["02134",1,5,"0 0 qbd 0 0 1frdf 0 0 0 gywx kp19 0 0 0 0 8vhc 0 0 17uno 0 0 0 0 0 ofi7 1b0ro",-1000],
    ["02134",2,2,"4h72d 0 0 0 0 m6hj 0 0 0 0 0 uyhv 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-74031],
    ["02134",2,3,"1wp0r 0 0 0 4eqt 0 6ut 0 0 0 0 24ik4 0 0 0 0 0 vfnt nahi l6t 0 1heg 0 533p 1nmq zeb",-73998],
    ["02134",2,4,"3gm8r 1v6w 0 0 0 bj1c 0 0 mhv 0 0 1r2oh 0 0 1ckj 0 0 0 3cvm 0 74p 0 0 7j23 6rk 0",-46013],
    ["02134",2,5,"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1po04 0 0 0 0 0 0 4m9zm",-12638560],
    ["02134",3,3,"30yva 131k 50nl 0 0 amaf 0 0 0 0 0 1q9n1 0 d7vi 0 3rem 0 0 96mu 0 0 0 0 0 7mz 0",-45998],
    ["02134",3,4,"3bzpg 3g1c 0 0 0 jid8 0 0 0 0 fo3 1h2f3 0 0 0 2h1f 0 0 8vyu 319y 0 3hkf 0 0 0 0",-8527259],
    ["02134",3,5,"3al28 dk5x 0 0 0 us50 0 0 0 0 0 11hpt 0 0 0 0 0 0 0 0 0 0 0 0 dcbn kn7",-73999],
    ["02134",4,4,"26m2y 8k6r 1gg3k 0 0 0 0 0 0 0 0 18x6u 0 0 0 0 0 0 0 jdxw 0 0 0 7555 0 39eo",-74032],
    ["02134",4,5,"2g3m8 2s88 0 0 0 kasa 0 0 1n86 0 0 2205p 0 0 0 0 0 0 0 0 8wqa 0 0 80n1 6o9j 3wee",-25045],
    ["02134",5,5,"g7ui 0 7802 0 0 0 88gd 0 ohtl 1zwu 0 m3qm dmfj 1mpvk 0 0 0 0 0 1iiwv 6cis uj4 0 0 0 0",-24995],
    ["10234",0,0,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,1,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",0,5,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,1,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",1,5,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,2,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,4,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",2,5,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014],
    ["10234",3,3,"4kulb 1aqe6 0 0 0 0 0 0 2r2b 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13073693],
    ["10234",3,4,"0 2reht fle3 0 0 0 0 0 gs28 0 2r2c 0 0 0 0 8cri 0 j6rw yt54 0 0 0 hgcv 0 0 0",-1000],
    ["10234",3,5,"2xpex w2l8 0 0 4kr 0 0 0 1m1 0 0 1aq6h 0 fky 1t0s 0 4v1e ktpo 1qbm 0 0 0 0 0 0 0",-8633195],
    ["10234",4,4,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014],
    ["10234",4,5,"4cii5 1a3t8 0 6phg 0 0 0 0 1v8t 0 3506 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-45971],
    ["10234",5,5,"4p14y 19awu 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",-13659014]
  ]}
]
```

</details>

<a id="a3-b6-three-head-actual-completion"></a>
## A3真链/B6真三头完整原入口的技术附录

主入口的可读原OR见[README真三头](../README.md#w4-a3-b6-three-head-complete)。这里只记录余真实E2且Y反链、有真E→Y边时的有限原证。E为原x-only（真漏y,z），Y为实际y-not-z后继；该余域|E|=|Y|=2，原z的九枚实际不可比被真实A3、x,y、E,Y占齐，故其他真实晚／私名均等z。真正K是漏A末的共名，\(|K|=0,1,2,3\)，**不填虚名**。

### 真E链的狭窄剩余核（108个原强序）

其余情形由上面的真实一极小比较或二逆置换处理。下列两个真实形：E₁<E₂，真实Yt,Yu彼此不比、二者都真等x,y，只有Yt等E₁；再按Yt是否真等E₂二分。顺序b,a,c,t_A,x,y,z,E₁,E₂,Yt,Yu的后四名写真实完整非A祖掩码[17,145,177,49]或[17,145,433,49]。它们的真实A深度0..3，0为属于真实私B，至多两真0；真E₁≤E₂的深，真Yt≥E₁的深，实际等E₂时深亦≥E₂。若Yt真不比E₂，E₂,Yt,Yu至少一真深3，否则与真实t_A,z构成五反链。固定首个实际其余真外名（它等z，缺取末哨）、真实余词；完整原早位的候选恰为上述11名的真实理想，至少含b,z。遍历全部这类可能的真实祖深与前缀理想，不把上下文宽度筛网伪作完整P；每个该理想的前缀线扩等权。早位不足时两被比较名若都在后缀，原N用安全上包Z；一枚在后缀则实际顺序确定。真首共同名逆根、原a对B非根的\(5/11\)下界以及a在共名之前，使无平衡假设的真实全强序以b,a开始。

每原候选的29列为b<a；字面角色(x,y,z,E₁,E₂,Yt,Yu)按固定角色位置的21个字典序对，其方向由该行真实全强序w确定；最后a与这七个真实名按上述**字面角色序**的比较（a在前）。所有量为\(3N-2Z\)。固定每份真A深，严格祖位闭合，真前缀Z反向删极大递推；比较分子拒绝把所比前名在后名还在实际理想时删掉。每个候选在全部早位和真祖深的精确点积最大如下，非负非零向量与假设的全原强方向严格正矛盾。两真掩码原早位行2749/2662（分别75/73份真实祖深），70/38个全强序，最大−997/−998；独立原计数逐一复验。注意下列w是7个字面角色的零基排列，整数36进制，如前。

**真掩码[17,145,177,49]；真早位2749。**

```text
0123456 | 366zd hp3si 2espe phlo 0 0 0 hddoc 24jcn 0 0 0 7aclx 1fjxn 2k8ne 0 0 0 1eub8 a5sx 9d3p he9j 17ecp 81va 2a1g 8thn 0 0 ldyi | -999
0123465 | 0 iogtc 2bz7p 0 1jnn9 0 0 iogtc 1hwgt 7dwu 0 0 90bjq tur1 slg0 28lu5 0 0 22ejl 1h0k 0 lpqq 0 0 0 0 0 10iqs 0 | -1999
0123546 | 2nryi ie4h9 94us 0 u2ew 0 0 i5t0y 3aocf mewu 0 0 7hhek 0 206q9 tep2 0 0 26glg 34iq 0 0 u39d 14q4 1mrnv 0 0 0 8owr | -3003
0123564 | 0 cgujo er7r1 0 0 0 0 cgujo 0 0 0 0 dp816 dca 29kg4 e639 0 0 3889b 0 0 2qi8 0 0 0 0 64z3 0 0 | -1999
0123645 | 146y jtr03 fgm 183gt 0 0 0 jtzl1 0 1ju7d 0 0 9x3cz 1ppp 2motl 0 0 0 4bdr5 3o8k 0 17ao 7qb 4ah 1dj 0 0 0 0 | -999
0123654 | 3rs0 fdjbh d8p5e 3ik7 0 0 0 d6nb7 vgha 0 0 0 aasd5 x6jz cfcm 2ffma 0 0 1lkon 3d6p 5fmb pt4k 0 0 1ib7 0 ytc 0 1b6k | -8240
0126345 | 11inm j3wyc b6gbb 0 0 0 0 e989j 330ax 0 0 0 6jyww s66f 0 24vin 0 0 apyw ep0n gw23 0 0 0 0 0 0 0 7wck | -1997
0126354 | 0 icmky btqjw ri63 0 0 0 dxl59 0 0 0 0 8gmev 0 0 41kz5 0 0 0 8bxo vffa 11xao 0 0 0 0 0 0 0 | -2002
0132456 | 0 e1gei 0 18lwy 0 0 0 39q1u 7fv1l 0 0 0 gkqdd arqcp tfks 1708k 0 0 1tcc5 2dg7f 0 0 0 0 0 0 0 0 0 | -1000
0132465 | 0 0 r3jg1 0 0 0 0 0 0 0 0 0 qmgce 0 0 0 0 0 0 0 2s56o 3pug9 0 0 0 0 0 0 0 | -252327
0132546 | 0 d8ay4 0 254mg 0 0 0 0 6m5h2 0 0 0 jugf7 0 d8ay4 0 0 0 124fv 3b2qj 0 3swh 0 0 0 0 0 0 0 | -1001
0132564 | 0 d8ay4 0 2s035 0 0 0 0 6m5h2 0 0 0 jugf7 0 d8ay4 0 0 0 0 2x8hc du97 j1vm 0 0 0 0 0 0 0 | -1002
0132645 | 0 9x87l 0 3pxt2 0 0 0 4ym3t cej9i 0 0 0 evube 0 0 9x87l 0 0 0 0 18niy 2hb1w 0 0 0 0 0 0 0 | -1002
0132654 | 0 jb7b6 0 1b9lk 0 0 0 7aofo 46lbu 0 0 0 cjrzj 0 91su4 28jvc 0 0 0 2ie1s hqo3 lceo 0 0 0 0 0 0 0 | -1003
0134256 | t6185 0 0 b05c 0 0 0 30918 0 0 0 0 0 gu7dz 3gade 0 0 0 11vym 0 0 0 0 1i4im 0 0 47jui 0 0 | -1001
0134265 | t6185 0 0 3226t 0 0 0 30918 0 0 0 0 0 gu7dz 0 0 0 0 11vym 0 0 p8bx 0 1i4im 0 0 47jui 0 0 | -1001
0134526 | 52c2r 0 7e2b7 ekh6h 0 0 0 0 aw0vz 0 0 0 2arm8 1wown ahvai tq1a 0 0 pts3 3xgyh 0 0 0 0 1g3g8 0 0 0 0 | -1997
0134562 | 0 0 0 tkahv 0 0 0 0 0 0 0 0 0 0 0 jugf7 0 0 cnwu 0 3gwak 6b1dd 0 0 0 0 0 0 0 | -1000
0134625 | 374ap avk4m 0 7zxme 0 0 0 8dpe8 8ppfb 0 0 0 0 bgr0y 2jvwk 0 0 0 34fdf 0 9wun 0 0 0 0 0 2ych0 0 0 | -998
0134652 | iupmn ku6fy 0 0 0 0 0 af37z 0 0 0 0 0 0 3h12o 5yc4k 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0135246 | fi496 0 0 0 0 0 0 0 d10i1 0 0 0 d10i1 0 6tfx6 0 0 0 0 tecj 1cqt6 0 0 0 0 0 0 561f2 3tkqn | -1001
0135264 | fhmnj d2haz 0 0 0 0 0 8pnjb 0 0 0 0 0 0 b4svv 1qxcu 0 0 0 1zq8a 0 0 0 0 0 0 12srg 55vju 15g7q | -998
0135426 | 5za4h ecf7 0 amsbq 0 0 0 bh4z 3ih5m eejy8 0 0 1tsv6 hp6f1 0 0 0 0 0 26fhv 0 0 0 0 0 0 0 2l0li 0 | -999
0135462 | 0 0 0 tkahv 0 0 0 0 0 0 0 0 0 0 0 jugf7 0 0 cnwu 0 3gwak 6b1dd 0 0 0 0 0 0 0 | -1000
0135624 | 51i2n psp9z a6848 0 0 0 0 alv6c 23f42 4pke 0 0 175a2 0 0 2ybwp 0 0 0 0 v80d d4vj 0 0 0 0 1rz9 0 9b49 | -2004
0135642 | iupmn ku6fy 0 0 0 0 0 af37z 0 0 0 0 0 0 3h12o 5yc4k 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0136245 | 44frb jcvxq 0 0 0 0 0 fehtv ep86n 0 0 0 48fak 0 0 7jas 0 0 0 r2ue 0 0 0 0 0 r9ck 0 0 0 | -1000
0136254 | 2724 gx1lt 0 18vtw 0 0 0 57ec9 4jz1q 0 0 0 dnx55 0 bpn9k z4xt 0 0 244p8 330kb 0 0 0 0 0 0 0 0 0 | -1000
0136425 | 5hddn kzbd7 bo0fh 0 0 0 0 2w4jw 4xgqp dp8q 0 0 8ye0c 0 0 25xn9 0 0 0 0 xh9c 0 0 0 0 0 15jvb 0 0 | -2001
0136452 | 3iami 26zu2 26zu2 ngttc 0 0 0 qby1 d5z0 0 0 0 0 0 gx4n4 0 0 0 0 8vix6 6kzi 0 13hx1 0 0 0 0 0 0 | -1001
0136524 | 1uti2 tx8bs 5w9kf 0 0 0 0 ds1sw zdlf 0 0 0 0 3zbv5 0 349u3 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1999
0136542 | iupmn ku6fy 0 0 0 0 0 af37z 0 0 0 0 0 0 3h12o 5yc4k 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0162345 | 11snd nh3le 0 2hmlr 0 0 0 j099z rf5j 0 0 0 6ztxf 1yqj9 231sn u757 0 0 0 sjx 0 0 0 0 0 0 0 0 uj9e | -997
0162354 | mbbh j78t4 ey78z 8fzm 0 0 0 cdcsp 0 0 0 0 a0rrz 1d6eh ru5g 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -2001
0163245 | 2vkwk gnpkx 2av4g 5cfxe 0 0 0 4b1yk 24339 17o9q 0 0 d8jc7 6d2i9 3n4v 0 0 0 2okjk 16ojw 0 0 15fk8 0 0 0 0 0 0 | -1000
0163254 | 1srks gja3b 0 39obd 0 0 0 2qn3c 5l65g 0 0 0 h0wwe 0 8wrcs 2wfg 0 0 34tc 2gimi 0 0 0 nya6 0 0 dmuw 0 0 | -1000
0163425 | jufnf d8ay4 0 0 0 0 0 0 6m5h2 0 0 0 d8ay4 0 0 6m5h2 0 0 0 0 0 0 0 0 0 0 0 0 0 | -999
0163452 | iupmn ku6fy 0 0 0 0 0 af37z 0 0 0 0 0 0 3h12o 5yc4k 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0163524 | bwnhc mvq4t 0 0 0 0 0 9t0wx 1mu5h 0 0 0 4wigg 39oaz 0 54x1t 0 0 0 0 0 0 0 0 0 0 0 0 0 | -999
0163542 | iupmn ku6fy 0 0 0 0 0 af37z 0 0 0 0 0 0 3h12o 5yc4k 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0312456 | llns gm2fl e8c4 0 0 0 0 jhi34 6bvir 3i60t 0 0 0 6m8np 31fue ac1o 0 0 0 1crot 0 nws4 99a7 0 0 0 0 0 f7yc | -120468
0312465 | 0 0 0 0 0 0 0 ne438 3o81c 1q1ob 0 0 8jvj1 6fcpa 1w9ld arexn 0 0 0 uclv 0 299ab 0 0 0 0 g1f 0 0 | -12012
0312546 | 4xi4j hl6k 0 2h866 0 0 0 0 0 n6x 0 0 pwx51 0 gsxwf x7wd 0 0 tg7v 46ylg 0 0 2yw2h 0 0 0 0 0 0 | -15000
0312564 | 3mhje 0 0 0 0 0 0 0 0 0 0 0 r47to 29idl hwtp1 2hgcx 0 0 0 3egzq h6gm 0 1vny7 82bt 0 5gyv 0 0 0 | -15006
0312645 | 7v9bi 0 0 0 0 0 0 320q8 2kktv 0 0 0 k3acy cdsta 26ph0 24uf5 0 0 0 1exrg hgq0 239xr 3ezhb 0 0 0 ebur 1fusm 0 | -14979
0312654 | 0 0 0 7fi1p 0 0 0 eecwx asrop 2kdnh 0 0 8659f 3rnl 8laii 2tb5d 0 0 0 2hs5x 0 sch5 0 0 0 0 0 18n8z 51q5 | -3000
0314256 | gr1q3 0 51sx9 0 0 0 0 jzpgr 2zupm 0 0 0 10wed b47c 3cw87 0 0 0 0 0 0 z4kr 72k3o 2020a 0 a5i 0 0 0 | -168042
0314265 | 7masm 26d6g 0 0 0 0 0 iinfi 9f1ss 9uj8d 0 0 1cste 0 2po3u 0 0 0 0 15nm 1gs49 en9p 41vua 0 0 0 0 1dox1 jtc2 | -140286
0314526 | zpzzk 0 0 0 0 0 0 0 0 0 0 0 0 0 jugf7 0 0 0 0 3yw31 0 0 0 0 0 0 0 0 0 | -1001
0314562 | iupmn ku6fy 0 0 0 0 0 af37z 0 0 0 0 0 0 3h12o 5yc4k 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0314625 | efkzn p9b2z 0 0 0 0 0 cmnjh 0 0 0 0 0 0 0 77svp 0 0 0 0 0 0 0 0 0 0 0 0 0 | -998
0314652 | iupmn ku6fy 0 0 0 0 0 af37z 0 0 0 0 0 0 3h12o 5yc4k 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0315246 | 1dovq r18st 0 0 0 0 0 kg1nl 3z2xy 20j7m 0 0 0 4oije 0 0 0 0 0 0 0 0 8gq 0 0 0 0 0 0 | -15003
0315264 | 37rdx axul2 0 0 0 0 0 jugf7 b5xi3 aq6lr 0 0 0 0 0 0 0 0 0 0 e8to k2sl 0 0 0 0 0 2oudj 0 | -1001
0315426 | yq9yt 0 0 0 0 0 0 0 0 0 0 0 0 jugf7 0 0 0 0 0 4ym3t 0 0 0 0 0 0 0 0 0 | -1000
0315462 | iupmn ku6fy 0 0 0 0 0 af37z 0 0 0 0 0 0 3h12o 5yc4k 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0315624 | 0 0 0 4q3gw 0 0 0 0 0 0 0 0 0 0 0 jugf7 0 0 u5a7q 0 0 4tidz 0 0 0 0 0 0 0 | -1001
0315642 | iupmn ku6fy 0 0 0 0 0 af37z 0 0 0 0 0 0 3h12o 5yc4k 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0316245 | gf45z 0 62nbg 0 0 0 0 4o6ek 54cqs 0 0 0 5d7i5 3myy0 15m3n xyhr 0 0 47ne6 droz j4ms akzd 7x4pr 0 2sgpa kp8 0 0 0 | -997
0316254 | nxn2 5kfg8 0 2p7se 0 0 0 2rdhq 0 0 0 0 paei5 0 evlkk 0 0 0 21x8g 46n44 0 5hgk 0 0 0 clhu 0 xgbn af3 | -15009
0316425 | efkzn p9b2z 0 0 0 0 0 cmnjh 0 0 0 0 0 0 0 77svp 0 0 0 0 0 0 0 0 0 0 0 0 0 | -998
0316452 | iupmn ku6fy 0 0 0 0 0 af37z 0 0 0 0 0 0 3h12o 5yc4k 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0316524 | 0 a0mid 113ex 0 0 0 0 1scjr d2wh 2zffh 0 0 qgiag 7be3y 0 0 0 0 13l9x 0 0 2z3xl 0 0 0 0 3qnpa 0 74hb | -6745854
0316542 | iupmn ku6fy 0 0 0 0 0 af37z 0 0 0 0 0 0 3h12o 5yc4k 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0341256 | qzn03 0 0 0 0 0 0 jugf7 0 b43fp 0 0 0 0 0 0 0 0 0 0 0 0 0 1l5mt 0 0 0 0 0 | -1001
0341265 | qzn03 0 0 0 0 0 0 jugf7 0 b43fp 0 0 0 0 0 0 0 0 0 0 0 0 0 1l5mt 0 0 0 0 0 | -1001
0341526 | zpzzk 0 0 0 0 0 0 0 0 0 0 0 0 0 jugf7 0 0 0 0 3yw31 0 0 0 0 0 0 0 0 0 | -1001
0341562 | ufh7i 0 0 0 0 0 0 dw4an 0 99ev3 0 0 0 0 4mpfk 1bmp0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0341625 | rm05v 0 0 0 0 0 0 i4bv3 0 c2vwq 0 0 0 0 0 1q4k4 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0341652 | ufh7i 0 0 0 0 0 0 dw4an 0 99ev3 0 0 0 0 4mpfk 1bmp0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
```

**真掩码[17,145,433,49]；真早位2662。**

```text
0123456 | 0 jugf7 0 0 0 0 0 jugf7 1n9j5 0 0 0 89yog 0 5s8vd 27jcq 0 0 10p17 0 v2rz 1nek 0 0 0 0 0 0 0 | -1001
0123465 | 0 jugf7 0 0 0 0 0 jugf7 7g3f0 4cau 0 0 2h4sl 86g5 0 7pzy7 0 0 jt2d 0 0 1avoa 0 0 0 0 0 0 0 | -1001
0123645 | 0 jvsmy all14 ette 0 0 0 ejnwn 0 0 0 0 9e93j 29993 1ghhp n5n8 0 0 bau9 0 0 10rx 0 0 0 0 0 0 0 | -2002
0126345 | d4pq kibwi 0 0 0 0 0 jugf7 0 0 0 0 99cqa 0 0 8af6a 0 0 0 0 0 uyai 0 0 0 bxqn 0 0 2rio | -1001
0132456 | 2aa36 eaepc 0 4uwhq 0 0 0 0 757co 0 0 0 jugf7 b43fp 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0132465 | 2aa36 eaepc 0 4uwhq 0 0 0 0 757co 0 0 0 jugf7 b43fp 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0132645 | 2aa36 eaepc 0 4uwhq 0 0 0 0 757co 0 0 0 jugf7 b43fp 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0134256 | ojim 0 1u3d 23wqq 0 0 0 0 9o5wk a5dgx 0 0 9n8uw a5dgx cftro 0 0 0 1ptbu 0 0 2ongw x1p 0 0 0 0 0 7otp | -999
0134265 | 1qima ce2on 1itgt 4jn1 0 0 0 bzq75 8lwy8 0 0 0 0 73bhn 6ubzk 41mwg 0 0 0 0 1v610 rf4f 0 rgjl 0 0 1sev2 0 0 | -1997
0134526 | 7dyzy cyfck 0 63kc8 0 0 0 cyfck 887w6 0 0 0 0 0 6w12n 4j7fi 0 0 hi27 0 0 0 0 0 0 0 0 0 0 | -1001
0134562 | 0 8lp9k 0 ajyj9 0 0 0 8lp9k 4aums brxym 0 0 0 0 b8r5n 0 0 0 d8s0 0 pb9k 26mch 0 0 0 0 0 0 179ad | -1001
0134625 | d09fy kmufb 0 61s7c 0 0 0 7hp17 0 0 0 0 0 0 0 ccrdz 0 0 0 0 0 0 0 0 0 0 0 0 0 | -999
0134652 | adbn c9i6 0 li97j 0 0 0 cja1 o95v 6uyqs 0 0 613z 26vjh gz37t 0 0 0 8ma 0 1hp5 9r3su 0 2tz4 8vzp 25eh 0 0 0 | -8767
0136245 | a0iv eod9v 80f3 cq8ey 0 0 0 5uev5 8sfye 15nvl 0 0 0 0 1wqgm ds14y 0 0 0 0 0 0 407k 1fcs 0 0 0 0 0 | -999
0136425 | 0 jjyiy 8v9tx 0 0 0 0 2v1om 1h7n0 48wsa 0 0 0 cjrtm 0 0 0 0 0 0 0 73byp 0 0 0 0 2vu8q 0 0 | -1999
0136452 | pl70 0 0 qa49a 0 0 0 0 0 15igw 0 0 0 15igw ioxya 0 0 0 5xhu 0 0 bdqnl 0 0 0 0 0 0 0 | -999
0162345 | 99t35 ey6a1 2e3y2 0 0 0 0 cx1ul 0 3bmtu 0 0 3wos7 oz3h ebfv 32t9l 0 0 uupx 0 0 wpca 3rgpw 0 1ghcy 0 0 0 1m9s0 | -998
0163245 | 2aa36 eaepc 0 4uwhq 0 0 0 0 757co 0 0 0 jugf7 b43fp 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0163425 | d09fy kmufb 0 61s7c 0 0 0 7hp17 0 0 0 0 0 0 0 ccrdz 0 0 0 0 0 0 0 0 0 0 0 0 0 | -999
0163452 | kpuzn 0 0 iz12z 0 0 0 0 0 0 0 0 0 0 jugf7 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1000
0312456 | 0 0 0 0 0 0 0 py1x3 ab56z 1jsgn 0 0 0 5bn00 8zapj 76j1o 0 0 0 0 6u1n 2248 0 0 0 0 0 0 0 | -12018
0312465 | 0 51jr4 0 4vpvy 0 0 0 3d163 0 1oil1 0 0 oq4vo ghf94 1oil1 189uc 0 0 0 0 g6jh 0 0 0 0 0 0 0 0 | -3003
0312645 | 0 ckexl 19wmj 0 0 0 0 ebop9 0 2y3qj 0 0 c3rbt 9qic2 0 5kdbr 0 0 0 0 0 10lib 0 0 0 0 0 0 0 | -12006
0314256 | 0 13rx4 0 0 0 0 0 jugf7 ebycu 9x87l 0 0 0 0 9x87l 2j0hj 0 0 0 0 1sa0o 3ev9 0 0 0 0 0 0 0 | -1002
0314265 | 0 0 2u3zm 0 0 0 0 edc6y as058 enbyk 0 0 0 4j2wd 5nxun 53xqk 0 0 h8dp 0 o5bx g80b 0 0 0 0 0 0 0 | -2994
0314526 | kpuzn 0 0 iz12z 0 0 0 0 0 0 0 0 0 0 jugf7 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1000
0314562 | kpuzn 0 0 iz12z 0 0 0 0 0 0 0 0 0 0 jugf7 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1000
0314625 | gt94n khysz 0 0 0 0 0 cmnjh 2do50 0 0 0 0 0 0 77svp 0 0 0 0 0 0 0 0 0 0 0 0 0 | -998
0314652 | kpuzn 0 0 iz12z 0 0 0 0 0 0 0 0 0 0 jugf7 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1000
0316245 | gt94n khysz 0 0 0 0 0 cmnjh 2do50 0 0 0 0 0 0 77svp 0 0 0 0 0 0 0 0 0 0 0 0 0 | -998
0316425 | gt94n khysz 0 0 0 0 0 cmnjh 2do50 0 0 0 0 0 0 77svp 0 0 0 0 0 0 0 0 0 0 0 0 0 | -998
0316452 | kpuzn 0 0 iz12z 0 0 0 0 0 0 0 0 0 0 jugf7 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1000
0341256 | j18zs 0 0 7ye0b 0 0 0 jugf7 0 b43fp 0 0 0 0 0 0 0 0 0 0 0 0 0 1l5mt 0 0 0 0 0 | -1001
0341265 | j18zs 0 0 7ye0b 0 0 0 jugf7 0 b43fp 0 0 0 0 0 0 0 0 0 0 0 0 0 1l5mt 0 0 0 0 0 | -1001
0341526 | kpuzn 0 0 iz12z 0 0 0 0 0 0 0 0 0 0 jugf7 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1000
0341562 | kpuzn 0 0 iz12z 0 0 0 0 0 0 0 0 0 0 jugf7 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1000
0341625 | e3xpi 0 0 di2gd 0 0 0 i4bv3 0 c2vwq 0 0 0 0 0 1q4k4 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1001
0341652 | kpuzn 0 0 iz12z 0 0 0 0 0 0 0 0 0 0 jugf7 0 0 0 0 0 0 0 0 0 0 0 0 0 0 | -1000
```


### 真E反链、真Y反链：真实私槽K3与真短K的核

若E₁,E₂在真E反链，至少一个是全实际A深3的共同名，否则与真实t_A,y,z是五反链；用其为E₂（可按实际可交换身份规范标号）。真实B只有两额外私槽，不能同时放E₁,E₂（两者与y,z及任一真A名成五反链），也不能在有真实E→Y时同时放Y₁,Y₂（B真实理想会要额外真实E私槽）。其余五种实际支为零私、仅E、仅Y、E+Y且Y真等私E、E+Y且Y真漏私E。原底由真实A/B、四实际特殊名及真实K构成；其它原共名一定等z和A末。保所有真实祖理想、实际底度及宽。前缀I至少保真实A3,b,z；普通真实私名等待z，在所保实际私祖中选真理想，普通真实K保实际A深1/2及真实B/C祖。直接固定真容量/原根/α或实名相对位置，或采用同一真实\(\Phi_I=3N_I(a<b)-Z_I\)对原\(\Psi_I=3N_I(j<k)-2Z_I\)的非负有理系数\(\lambda\)使逐\(I\)有\(\Psi_I\le\lambda\Phi_I\)；精确区间为对正Φ取下界，对负Φ取上界，零Φ须Ψ≤0。原α票另有全I下界；真实头方向以上界排全原已设强序。需要时用同一原已强的两方向或非负乘数的联合上界。把每个真实前缀乘其实际外序完成权后才选择同一固定原票，不逐前缀替换。每个精确主体的真假前缀都按显示的原实际祖生成。

**K3独立重放。** 零私为26566底/12173容量直接/869801真实前缀；仅E为31814/617/1691213；仅Y为14439/7338/336262；E+Y且实际等私E为10259/136/443590（额外可比Y用解析门）；E+Y且实际漏私E按真实y-only或xy的实际私Y和另一Y真实深度分支，最多两个真正高深联合薄模，用固定\(\Psi_{xy}+\Psi_{yz}\le-10\)的原净。各可真复算分支下方给完整独立脚本，原真祖或实际角点不按历史键。

<details>
<summary>K3各实际私槽：独立完整生成与原前缀校验（展开）</summary>

```js
const EPawaits=(d)=>{let extras=3-(d<=2),n=11+extras,full=(1<<n)-1,M=[0,1,3,0,8,8,8,24,184,31],U=[],pc=x=>{let a=0;for(;x;x&=x-1)a++;return a;}, A=d=>(1<<d)-1;
let z=new Float64Array(full+1),vs=Array.from({length:4},()=>z.slice()),seen=new Int32Array(full+1),memo=seen.slice(),seq=0,stats=Array(9).fill(0),fail=[];
let pairs=[[1,5],[1,6],[0,3],[5,6]];
function proper(m,j){for(let i=0;i<j;i++)if((m>>i&1)&&(M[i]&~m))return false;return true;}
function run(){U=M.slice(0,n).map((_,i)=>M.slice(0,n).reduce((s,m,j)=>s|((m>>i&1)<<j),0));let E=U.map((u,j)=>full^(u|M[j]|1<<j));if(E.some(e=>pc(e)>9))return;
function wide(I,k){if(!k)return true;for(let b=I;b;){let q=b&-b;b^=q;if(wide(b&E[31-Math.clz32(q)],k-1))return true;}return false;}if(wide(full,5))return;stats[0]++;function blocker(i,j){return pc(M[j]&~M[i])+pc(U[i]&~U[j])+9-pc(E[j]);}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((E[i]>>j&1)&&blocker(i,j)<=1&&blocker(j,i)<=1){stats[1]++;return;}
seq++;let pass=Array(4).fill(true),bridges=Array.from({length:2},()=>[[0,1],null,true]);
function dp(I){if(memo[I]===seq)return;memo[I]=seq;if(!I){z[I]=1;for(let a of vs)a[I]=1;return;}let Z=0,p=Array(4).fill(0);for(let b=I;b;b&=b-1){let q=b&-b,j=31-Math.clz32(q),K=I^q;if(U[j]&I)continue;dp(K);Z+=z[K];for(let x=0;x<4;x++)if(j!==pairs[x][0]||!(I>>pairs[x][1]&1))p[x]+=vs[x][K];}z[I]=Z;for(let x=0;x<4;x++)vs[x][I]=p[x];}
function pool(I){if(seen[I]===seq)return;seen[I]=seq;dp(I);stats[2]++;let Z=z[I],N=pairs.map(([a,b],j)=>I>>a&1?vs[j][I]:I>>b&1?0:Z),Phi=3*N[2]-Z;for(let j=0;j<4;j++)pass[j]&&=3*N[j]<=2*Z&&(j===3||3*N[j]>=Z);
for(let j=0;j<2;j++){let Psi=3*N[j]-2*Z,[l,r,v]=bridges[j];if(3*N[j]<Z||(!Phi&&Psi>0))v=false;if(Phi>0&&BigInt(Psi)*BigInt(l[1])>BigInt(l[0])*BigInt(Phi))l=[Psi,Phi];if(Phi<0&&(!r||BigInt(-Psi)*BigInt(r[1])<BigInt(r[0])*BigInt(-Phi)))r=[-Psi,-Phi];bridges[j]=[l,r,v];}
for(let b=I&~79;b;b&=b-1){let q=b&-b;if(!(U[31-Math.clz32(q)]&I))pool(I^q);}}
pool(full);if(pass[0]||pass[1])stats[3]++;else if(pass[2])stats[4]++;else if(pass[3])stats[5]++;else {let j=bridges.findIndex(([l,r,v])=>v&&(!r||BigInt(l[0])*BigInt(r[1])<=BigInt(r[0])*BigInt(l[1])));if(j>=0)stats[6+j]++;else if(M[10]&256)stats[8]++;else if(fail.length<5)fail.push(M.slice(0,n));}}
for(let t=0;t<16;t++){let B=(t&1?16:0)|(t&2?128:0)|(t&4?256:0)|(t&8?512:0);M[10]=40|A(d)|B;if(!proper(M[10],10))continue;let T=[];for(let a=1;a<=2;a++)for(let s=0;s<4;s++)for(let P=0;P<16;P++){let q=72|A(a)|s<<4|P<<7;if(proper(q,11))T.push(q);}
T.sort((a,b)=>a-b);function step(i,j){if(i===extras){run();return;}for(let t=j;t<T.length;t++)for(let r=0;r<(1<<i);r++){M[11+i]=T[t]|r<<11;if(proper(M[11+i],11+i))step(i+1,t);}}step(0,0);}
return [stats,fail]};;
const EPomits=(d,xY1)=>{let extras=3-(d<=2),n=11+extras,full=(1<<n)-1,M=[0,1,3,0,8,8,8,24,40|(xY1<<4),31],U=[],pc=x=>{let a=0;for(;x;x&=x-1)a++;return a;}, A=d=>(1<<d)-1;
let z=new Float64Array(full+1),vs=Array.from({length:7},()=>z.slice()),seen=new Int32Array(full+1),memo=seen.slice(),seq=0,stats=Array(20).fill(0),fail=[];
let pairs=[[1,5],[1,6],[1,4],[0,3],[5,6],[4,6],[4,5]];
function proper(m,j){for(let i=0;i<j;i++)if((m>>i&1)&&(M[i]&~m))return false;return true;}
function run(){U=M.slice(0,n).map((_,i)=>M.slice(0,n).reduce((s,m,j)=>s|((m>>i&1)<<j),0));let E=U.map((u,j)=>full^(u|M[j]|1<<j));if(E.some(e=>pc(e)>9))return;
function wide(I,k){if(!k)return true;for(let b=I;b;){let q=b&-b;b^=q;if(wide(b&E[31-Math.clz32(q)],k-1))return true;}return false;}if(wide(full,5))return;stats[0]++;function blocker(i,j){return pc(M[j]&~M[i])+pc(U[i]&~U[j])+9-pc(E[j]);}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((E[i]>>j&1)&&blocker(i,j)<=1&&blocker(j,i)<=1){stats[1]++;return;}
seq++;let joint=true,pass=Array(7).fill(true),bridges=Array.from({length:7},()=>[[0,1],null,true]);
function dp(I){if(memo[I]===seq)return;memo[I]=seq;if(!I){z[I]=1;for(let a of vs)a[I]=1;return;}let Z=0,p=Array(7).fill(0);for(let b=I;b;b&=b-1){let q=b&-b,j=31-Math.clz32(q),K=I^q;if(U[j]&I)continue;dp(K);Z+=z[K];for(let x=0;x<7;x++)if(j!==pairs[x][0]||!(I>>pairs[x][1]&1))p[x]+=vs[x][K];}z[I]=Z;for(let x=0;x<7;x++)vs[x][I]=p[x];}
function pool(I){if(seen[I]===seq)return;seen[I]=seq;dp(I);stats[2]++;let Z=z[I],N=pairs.map(([a,b],j)=>I>>a&1?vs[j][I]:I>>b&1?0:Z),Phi=3*N[3]-Z; joint&&=(3*N[4]+3*N[6]-4*Z<=0);for(let j=0;j<7;j++)pass[j]&&=3*N[j]<=2*Z&&(j>=4||3*N[j]>=Z);
for(let j=0;j<7;j++){let Psi=3*N[j]-2*Z,[l,r,v]=bridges[j];if((j<3&&3*N[j]<Z)||(!Phi&&Psi>0))v=false;if(Phi>0&&BigInt(Psi)*BigInt(l[1])>BigInt(l[0])*BigInt(Phi))l=[Psi,Phi];if(Phi<0&&(!r||BigInt(-Psi)*BigInt(r[1])<BigInt(r[0])*BigInt(-Phi)))r=[-Psi,-Phi];bridges[j]=[l,r,v];}
for(let b=I&~79;b;b&=b-1){let q=b&-b;if(!(U[31-Math.clz32(q)]&I))pool(I^q);}}
pool(full);let direct=pass.findIndex(Boolean);if(direct>=0)stats[3+direct]++;else{let j=[0,1,2,4,5,6].find(j=>{let [l,r,v]=bridges[j];return v&&(!r||BigInt(l[0])*BigInt(r[1])<=BigInt(r[0])*BigInt(l[1]));});if(j!==undefined)stats[10+j]++;else if(joint)stats[17]++;else if(fail.length<5)fail.push(M.slice(0,n));}}
for(let t=1;t<=3;t++){let B=(t&1?128:0)|(t&2?512:0);M[10]=56|A(d)|B;if(!proper(M[10],10))continue;let T=[];for(let a=1;a<=2;a++)for(let s=0;s<4;s++)for(let P=0;P<16;P++){let q=72|A(a)|s<<4|P<<7;if(proper(q,11))T.push(q);}
T.sort((a,b)=>a-b);function step(i,j){if(i===extras){run();return;}for(let t=j;t<T.length;t++)for(let r=0;r<(1<<i);r++){M[11+i]=T[t]|r<<11;if(proper(M[11+i],11+i))step(i+1,t);}}step(0,0);}
return [stats,fail]};;
const Eplus=(d,e)=>{let extras=3-(d<=2)-(e<=2),n=12+extras,full=(1<<n)-1,M=[0,1,3,0,8,8,8,24,0,31],U=[],pc=x=>{let a=0;for(;x;x&=x-1)a++;return a;}, A=d=>(1<<d)-1;
let z=new Float64Array(full+1),vs=Array.from({length:7},()=>z.slice()),seen=new Int32Array(full+1),memo=seen.slice(),seq=0,stats=Array(20).fill(0),fail=[];
let pairs=[[1,5],[1,6],[1,4],[0,3],[5,6],[4,6],[4,5]];
function proper(m,j){for(let i=0;i<j;i++)if((m>>i&1)&&(M[i]&~m))return false;return true;}
function run(){U=M.slice(0,n).map((_,i)=>M.slice(0,n).reduce((s,m,j)=>s|((m>>i&1)<<j),0));let E=U.map((u,j)=>full^(u|M[j]|1<<j));if(E.some(e=>pc(e)>9))return;
function wide(I,k){if(!k)return true;for(let b=I;b;){let q=b&-b;b^=q;if(wide(b&E[31-Math.clz32(q)],k-1))return true;}return false;}if(wide(full,5))return;stats[0]++;function blocker(i,j){return pc(M[j]&~M[i])+pc(U[i]&~U[j])+9-pc(E[j]);}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((E[i]>>j&1)&&blocker(i,j)<=1&&blocker(j,i)<=1){stats[1]++;return;}
seq++;let joint=true,pass=Array(7).fill(true),bridges=Array.from({length:7},()=>[[0,1],null,true]);
function dp(I){if(memo[I]===seq)return;memo[I]=seq;if(!I){z[I]=1;for(let a of vs)a[I]=1;return;}let Z=0,p=Array(7).fill(0);for(let b=I;b;b&=b-1){let q=b&-b,j=31-Math.clz32(q),K=I^q;if(U[j]&I)continue;dp(K);Z+=z[K];for(let x=0;x<7;x++)if(j!==pairs[x][0]||!(I>>pairs[x][1]&1))p[x]+=vs[x][K];}z[I]=Z;for(let x=0;x<7;x++)vs[x][I]=p[x];}
function pool(I){if(seen[I]===seq)return;seen[I]=seq;dp(I);stats[2]++;let Z=z[I],N=pairs.map(([a,b],j)=>I>>a&1?vs[j][I]:I>>b&1?0:Z),Phi=3*N[3]-Z; joint&&=(3*N[4]+3*N[6]-4*Z<=0);for(let j=0;j<7;j++)pass[j]&&=3*N[j]<=2*Z&&(j>=4||3*N[j]>=Z);
for(let j=0;j<7;j++){let Psi=3*N[j]-2*Z,[l,r,v]=bridges[j];if((j<3&&3*N[j]<Z)||(!Phi&&Psi>0))v=false;if(Phi>0&&BigInt(Psi)*BigInt(l[1])>BigInt(l[0])*BigInt(Phi))l=[Psi,Phi];if(Phi<0&&(!r||BigInt(-Psi)*BigInt(r[1])<BigInt(r[0])*BigInt(-Phi)))r=[-Psi,-Phi];bridges[j]=[l,r,v];}
for(let b=I&~79;b;b&=b-1){let q=b&-b;if(!(U[31-Math.clz32(q)]&I))pool(I^q);}}
pool(full);let direct=pass.findIndex(Boolean);if(direct>=0)stats[3+direct]++;else{let j=[0,1,2,4,5,6].find(j=>{let [l,r,v]=bridges[j];return v&&(!r||BigInt(l[0])*BigInt(r[1])<=BigInt(r[0])*BigInt(l[1]));});if(j!==undefined)stats[10+j]++;else if(joint)stats[17]++;else if(fail.length<5)fail.push(M.slice(0,n));}}

for(let xy=0;xy<4;xy++)for(let anc=0;anc<2;anc++){if(anc&&!(xy&1))continue;M[8]=72|(xy<<4)|(anc<<7);
for(let t=0;t<5;t++)for(let u=0;u<5;u++){ // support 0 only-y; 1 x/y; 2/3/4 x/y with E1/E2/both
function make(g,h){let z=40|A(h);if(g)z|=16;if(g>=2){if((g-1)&1)z|=128;if((g-1)&2)z|=512;}return z;}
M[10]=make(t,d);M[11]=make(u,e);
if(M[10]>M[11]||!proper(M[10],10)||!proper(M[11],11)||(t<2&&u<2))continue;
let T=[];for(let a=1;a<=2;a++)for(let s=0;s<4;s++)for(let P=0;P<32;P++){let q=72|A(a)|s<<4|P<<7;if(proper(q,12))T.push(q);}
T.sort((a,b)=>a-b);function step(i,j){if(i===extras){run();return;}for(let t=j;t<T.length;t++)for(let r=0;r<(1<<i);r++){M[12+i]=T[t]|r<<12;if(proper(M[12+i],12+i))step(i+1,t);}}step(0,0);
}}
return [stats,fail]};;
const Yplus=(a,d,yxy)=>{let extras=3-(a<=2)-(d<=2),n=12+extras,full=(1<<n)-1,M=[0,1,3,0,8,8,8,40|yxy*16,0,24|((1<<a)-1),31],U=[],pc=x=>{let z=0;for(;x;x&=x-1)z++;return z;},A=d=>(1<<d)-1;
let z=new Float64Array(full+1),vs=Array.from({length:7},()=>z.slice()),seen=new Int32Array(full+1),memo=seen.slice(),seq=0,stats=Array(20).fill(0),fail=[];
let pairs=[[1,5],[1,6],[1,4],[0,3],[5,6],[4,6],[4,5]];
function proper(m,j){for(let i=0;i<j;i++)if((m>>i&1)&&(M[i]&~m))return false;return true;}
function run(){U=M.slice(0,n).map((_,i)=>M.slice(0,n).reduce((s,m,j)=>s|((m>>i&1)<<j),0));let E=U.map((u,j)=>full^(u|M[j]|1<<j));if(E.some(e=>pc(e)>9))return;
function wide(I,k){if(!k)return true;for(let b=I;b;){let q=b&-b;b^=q;if(wide(b&E[31-Math.clz32(q)],k-1))return true;}return false;}if(wide(full,5))return;stats[0]++;function blocker(i,j){return pc(M[j]&~M[i])+pc(U[i]&~U[j])+9-pc(E[j]);}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((E[i]>>j&1)&&blocker(i,j)<=1&&blocker(j,i)<=1){stats[1]++;return;}
seq++;let joint=true,pass=Array(7).fill(true),bridges=Array.from({length:7},()=>[[0,1],null,true]);
function dp(I){if(memo[I]===seq)return;memo[I]=seq;if(!I){z[I]=1;for(let a of vs)a[I]=1;return;}let Z=0,p=Array(7).fill(0);for(let b=I;b;b&=b-1){let q=b&-b,j=31-Math.clz32(q),K=I^q;if(U[j]&I)continue;dp(K);Z+=z[K];for(let x=0;x<7;x++)if(j!==pairs[x][0]||!(I>>pairs[x][1]&1))p[x]+=vs[x][K];}z[I]=Z;for(let x=0;x<7;x++)vs[x][I]=p[x];}
function pool(I){if(seen[I]===seq)return;seen[I]=seq;dp(I);stats[2]++;let Z=z[I],N=pairs.map(([a,b],j)=>I>>a&1?vs[j][I]:I>>b&1?0:Z),Phi=3*N[3]-Z; joint&&=(3*N[4]+3*N[6]-4*Z<=0);for(let j=0;j<7;j++)pass[j]&&=3*N[j]<=2*Z&&(j>=4||3*N[j]>=Z);
for(let j=0;j<7;j++){let Psi=3*N[j]-2*Z,[l,r,v]=bridges[j];if((j<3&&3*N[j]<Z)||(!Phi&&Psi>0))v=false;if(Phi>0&&BigInt(Psi)*BigInt(l[1])>BigInt(l[0])*BigInt(Phi))l=[Psi,Phi];if(Phi<0&&(!r||BigInt(-Psi)*BigInt(r[1])<BigInt(r[0])*BigInt(-Phi)))r=[-Psi,-Phi];bridges[j]=[l,r,v];}
for(let b=I&~79;b;b&=b-1){let q=b&-b;if(!(U[31-Math.clz32(q)]&I))pool(I^q);}}
pool(full);let direct=pass.findIndex(Boolean);if(direct>=0)stats[3+direct]++;else{let j=[0,1,2,4,5,6].find(j=>{let [l,r,v]=bridges[j];return v&&(!r||BigInt(l[0])*BigInt(r[1])<=BigInt(r[0])*BigInt(l[1]));});if(j!==undefined)stats[10+j]++;else if(joint)stats[17]++;else if(fail.length<5)fail.push(M.slice(0,n));}}


for(let xy=0;xy<4;xy++)for(let anc=0;anc<2;anc++){M[8]=72|(xy<<4)|(anc<<7);if(!proper(M[8],8))continue;
for(let t=1;t<=3;t++){M[11]=56|A(d)|(t&1?512:0)|(t&2?1024:0);if(!proper(M[11],11))continue;
let T=[];for(let a=1;a<=2;a++)for(let s=0;s<4;s++)for(let P=0;P<32;P++){let q=72|A(a)|s<<4|P<<7;if(proper(q,12))T.push(q);}
T.sort((a,b)=>a-b);function step(i,j){if(i===extras){run();return;}for(let t=j;t<T.length;t++)for(let r=0;r<(1<<i);r++){M[12+i]=T[t]|r<<12;if(proper(M[12+i],12+i))step(i+1,t);}}step(0,0);
}}
return [stats,fail]};;
const zero=(a,d,e)=>{let extras=3-(a<=2)-(d<=2)-(e<=2),n=13+extras,full=(1<<n)-1,M=[0,1,3,0,8,8,8,0,0,24|((1<<a)-1),31],U=[],pc=x=>{let z=0;for(;x;x&=x-1)z++;return z;},A=d=>(1<<d)-1;
let z=new Float64Array(full+1),vs=Array.from({length:7},()=>z.slice()),seen=new Int32Array(full+1),memo=seen.slice(),seq=0,stats=Array(20).fill(0),fail=[];
let pairs=[[1,5],[1,6],[1,4],[0,3],[5,6],[4,6],[4,5]];
function proper(m,j){for(let i=0;i<j;i++)if((m>>i&1)&&(M[i]&~m))return false;return true;}
function run(){U=M.slice(0,n).map((_,i)=>M.slice(0,n).reduce((s,m,j)=>s|((m>>i&1)<<j),0));let E=U.map((u,j)=>full^(u|M[j]|1<<j));if(E.some(e=>pc(e)>9))return;
function wide(I,k){if(!k)return true;for(let b=I;b;){let q=b&-b;b^=q;if(wide(b&E[31-Math.clz32(q)],k-1))return true;}return false;}if(wide(full,5))return;stats[0]++;function blocker(i,j){return pc(M[j]&~M[i])+pc(U[i]&~U[j])+9-pc(E[j]);}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((E[i]>>j&1)&&blocker(i,j)<=1&&blocker(j,i)<=1){stats[1]++;return;}
seq++;let joint=true,pass=Array(7).fill(true),bridges=Array.from({length:7},()=>[[0,1],null,true]);
function dp(I){if(memo[I]===seq)return;memo[I]=seq;if(!I){z[I]=1;for(let a of vs)a[I]=1;return;}let Z=0,p=Array(7).fill(0);for(let b=I;b;b&=b-1){let q=b&-b,j=31-Math.clz32(q),K=I^q;if(U[j]&I)continue;dp(K);Z+=z[K];for(let x=0;x<7;x++)if(j!==pairs[x][0]||!(I>>pairs[x][1]&1))p[x]+=vs[x][K];}z[I]=Z;for(let x=0;x<7;x++)vs[x][I]=p[x];}
function pool(I){if(seen[I]===seq)return;seen[I]=seq;dp(I);stats[2]++;let Z=z[I],N=pairs.map(([a,b],j)=>I>>a&1?vs[j][I]:I>>b&1?0:Z),Phi=3*N[3]-Z; joint&&=(3*N[4]+3*N[6]-4*Z<=0);for(let j=0;j<7;j++)pass[j]&&=3*N[j]<=2*Z&&(j>=4||3*N[j]>=Z);
for(let j=0;j<7;j++){let Psi=3*N[j]-2*Z,[l,r,v]=bridges[j];if((j<3&&3*N[j]<Z)||(!Phi&&Psi>0))v=false;if(Phi>0&&BigInt(Psi)*BigInt(l[1])>BigInt(l[0])*BigInt(Phi))l=[Psi,Phi];if(Phi<0&&(!r||BigInt(-Psi)*BigInt(r[1])<BigInt(r[0])*BigInt(-Phi)))r=[-Psi,-Phi];bridges[j]=[l,r,v];}
for(let b=I&~79;b;b&=b-1){let q=b&-b;if(!(U[31-Math.clz32(q)]&I))pool(I^q);}}
pool(full);let direct=pass.findIndex(Boolean);if(direct>=0)stats[3+direct]++;else{let j=[0,1,2,4,5,6].find(j=>{let [l,r,v]=bridges[j];return v&&(!r||BigInt(l[0])*BigInt(r[1])<=BigInt(r[0])*BigInt(l[1]));});if(j!==undefined)stats[10+j]++;else if(joint)stats[17]++;else if(fail.length<5)fail.push(M.slice(0,n));}}

for(let s=0;s<4;s++)for(let t=s;t<4;t++)for(let c=0;c<2;c++){if(c&&(s&~t))continue;M[7]=72|s<<4;M[8]=72|t<<4|c<<7;for(let i=0;i<5;i++)for(let j=0;j<5;j++){
function mask(t,d){return 40|A(d)|(t?16:0)|(t>=2?(t-1)<<9:0);}
M[11]=mask(i,d);M[12]=mask(j,e);if((d===e&&M[11]>M[12])||!proper(M[11],11)||!proper(M[12],12)||(i<2&&j<2))continue;
let T=[];for(let a=1;a<=2;a++)for(let v=0;v<4;v++)for(let P=0;P<64;P++){let q=72|A(a)|v<<4|P<<7;if(proper(q,13))T.push(q);}
T.sort((a,b)=>a-b);function step(i,j){if(i===extras){run();return;}for(let t=j;t<T.length;t++)for(let r=0;r<(1<<i);r++){M[13+i]=T[t]|r<<13;if(proper(M[13+i],13+i))step(i+1,t);}}step(0,0);
}}
return [stats,fail]};;
for(let d=1;d<=3;d++){console.log('EPawaits',d,EPawaits(d));for(let y=0;y<2;y++)console.log('EPomits',d,y,EPomits(d,y));}
for(let d=1;d<=3;d++)for(let e=1;e<=3;e++)console.log('Eplus',d,e,Eplus(d,e));
for(let a=1;a<=3;a++)for(let d=1;d<=3;d++)for(let y=0;y<=1;y++)console.log('Yplus',a,d,y,Yplus(a,d,y));
for(let a=1;a<=3;a++)for(let d=1;d<=3;d++)for(let e=d;e<=3;e++)console.log('zero',a,d,e,zero(a,d,e));
```

</details>

**实际K0、1、2独立修补。** 同一真实容量/前缀条件按**真正K数**参数化，真空位不借增强。以下按真实特殊私数2、1、0排列三元组[底,直接容量,真前缀]，真Y反链、真E依列；显示的原格所有失败数0。下方E链保险行只含“E₂的实际A深恰3”（脚本b=3），**不作为真E链的全范围理由**；真E链的实际深0..3及实际K任意完全由前面的纯原票与独立108个原早位序证明，前者已有真上/下集护栏，后者不枚举K数而只枚举真实祖深及真实早理想。真E反链b=3是实际五反链迫得，短K0..2的全部反链适用域在这段完整。不同生成器复核时，若保留可比Y（已有独立解析票），真E反链三档底数会较本表分别多2/30/371，恰全在E+Y两私格；剔该真可比支后逐格一致。不是将K3的精确正性冒作短K证据。

```text
E∥ K0: (11,0,189),(105,6,2734),(128,12,4866)
E∥ K1: (182,8,4618),(1274,38,46490),(1008,80,46528)
E∥ K2: (1685,30,59256),(8465,241,379854),(5683,682,289850)
E链 K0: (3,0,43),(22,0,529),(24,4,736)
E链 K1: (50,0,1136),(296,17,9150),(236,30,9345)
E链 K2: (521,0,16225),(2141,84,84782),(1537,178,72846)
```

<details>
<summary>真实短K的18格可重放源码（展开）</summary>

```js
function run(ip,limit=3,ks=2,chain=0) {
 const pc=m=>{let n=0;for(;m;m&=m-1)n++;return n};
 const ED=[[0,0,0],[0,1,0],[0,0,1],[0,1,1],[0,0,2],[0,0,3],[0,1,3]],am=d=>(1<<d)-1;
 function bridge(P,Q){let l=[0,1],h=null;for(let i=0;i<P.length;i++){let a=P[i],b=Q[i];if(a>0){if(BigInt(b)*BigInt(l[1])>BigInt(l[0])*BigInt(a))l=[b,a]}else if(a<0){a=-a;b=-b;if(!h||BigInt(b)*BigInt(h[1])<BigInt(h[0])*BigInt(a))h=[b,a]}else if(b>0)return false;}return !h||BigInt(l[0])*BigInt(h[1])<=BigInt(h[0])*BigInt(l[1]);}
 function* tuples(A,n,i=0,p=[]){if(n===0){yield p;return;}for(let j=i;j<A.length;j++)yield* tuples(A,n-1,j,[...p,A[j]]);}
 const R={n:0,p:0,cap:0,S:{},fail:0,w:[]}; let Gtot={};
 for(let a=0;a<=limit;a++){let b=3;
 for(let c=0;c<=3;c++)for(let d=c;d<=3;d++){
 let dep=[a,b,c,d],pr=dep.reduce((m,x,i)=>m|(x===0?1<<i:0),0);
 if(pc(pr)!==ip || (!chain&&(pr&2)))continue;
 let g=2-pc(pr),nk=ks-dep.filter(x=>x>0&&x<3).length;if(nk<0)continue;let N=11+g+nk,M=(1<<N)-1;
 for(let x=0;x<2;x++)for(let y=0;y<2;y++)for(let h=0;h<4;h++)for(let k=0;k<4;k++){if(!(h|k)||h&&!x||k&&!y||c===d&&(4*x+h>4*y+k))continue;
 if(chain&&(((h&2)&&!(h&1))||((k&2)&&!(k&1))))continue;if(chain&&(!x||(h&1))&&(!y||(k&1)))continue;if((h&1)&&a>c||(h&2)&&b>c||(k&1)&&a>d||(k&2)&&b>d)continue;
 let D0=[0,1,3,0,8,8,8,24|am(a),24|am(b)|(chain?128:0),40|(x?16:0)|(h<<7)|am(c),40|(y?16:0)|(k<<7)|am(d)];
 let BT=[];for(let m=0;m<4;m++)for(let f=0;f<16;f++){if(f&~pr)continue;let u=72|(m<<4)|(f<<7);if(D0.every((q,i)=>!(u>>i&1)||(q&u)===q))BT.push(u)}BT.sort((a,b)=>a-b);
 for(const B of tuples(BT,g))for(const E0 of g===3?ED:g===2?ED.slice(0,2):ED.slice(0,1)){if(E0.slice(0,g).some((m,j)=>B.some((q,k)=>(m>>k&1)&&(B[j]&q)!==q)))continue;
 let D1=[...D0,...B.map((q,i)=>q|(E0[i]<<11))],T=[];
 for(let f=1;f<=2;f++)for(let m=0;m<4;m++)for(let t=0;t<1<<(4+g);t++){let q=72|am(f)|(m<<4)|(t<<7);if(D1.every((d,i)=>!(q>>i&1)||(d&q)===d))T.push(q)}T.sort((a,b)=>a-b);
 for(let u=0;u<(nk?T.length:1);u++)for(let v=nk>=2?u:0;v<(nk>=2?T.length:1);v++)for(let w=nk>=3?v:0;w<(nk>=3?T.length:1);w++)for(let E of nk===3?ED:nk===2?ED.slice(0,2):ED.slice(0,1)){
 let Q=[T[u],T[v],T[w]].slice(0,nk);if(E.slice(0,nk).some((m,j)=>Q.some((q,k)=>(m>>k&1)&&(Q[j]&q)!==q)))continue;
 let D=[...D1,...Q.map((q,i)=>q|(E[i]<<(11+g)))],U=D.map((_,i)=>D.reduce((a,d,j)=>a|(d>>i&1)<<j,0)),deg=D.map((z,i)=>N-1-pc(z|U[i]));if(deg.some(x=>x>9))continue;let C=D.map((z,i)=>M^(z|U[i]|1<<i));
 function wide(m,k){if(!k)return true;while(m){let j=m&-m;m^=j;if(wide(m&C[31-Math.clz32(j)],k-1))return true}return false}if(wide(M,5))continue;
 R.n++;let key=dep.join("");let row=Gtot[key]??={n:0,f:0};row.n++;
 let f=(a,b)=>pc(D[b]&~D[a])+pc(U[a]&~U[b])+9-deg[b];if(D.some((_,a)=>D.some((__,b)=>b>a&&(C[a]>>b&1)&&f(a,b)<=1&&f(b,a)<=1))){R.cap++;continue;}
 let I=new Set(),mv=[4,5,...Array.from({length:N-7},(_,i)=>7+i)];function gen(m){if(I.has(m))return;I.add(m);for(const i of mv)if((m>>i&1)&&!(U[i]&m))gen(m^(1<<i))}gen(M);let Ms=[...I];R.p+=Ms.length;
 function V(a,b,hi){let C=new Map();function f(m){if(!m)return 1;if(C.has(m))return C.get(m);let z=0;for(let i=0;i<N;i++)if((m>>i&1)&&!(U[i]&m)&&(i!==a||!(m>>b&1)))z+=f(m^(1<<i));C.set(m,z);return z}return Ms.map(m=>a>=0&&!(m>>a&1)?((m>>b&1)||!hi?0:f(m)):f(m));}
 let Z=V(-1,-1,1), yz=V(5,6,1);if(Z.every((z,j)=>3*yz[j]<=2*z)){R.S.fastYZ=(R.S.fastYZ??0)+1;continue;}let ps=[[0,3],[1,4],[1,5],[1,6],[2,6],[7,8],[9,10],[4,5],[4,6],[5,6]],vv=ps.map(([a,b])=>[V(a,b,0),V(a,b,1)]);
 let s=ps.findIndex((x,i)=>Z.every((z,j)=>(i>=7||3*vv[i][0][j]>=z)&&3*vv[i][1][j]<=2*z));if(s>=0){R.S[s]=(R.S[s]??0)+1;continue;}
 let P=vv[0][0].map((x,k)=>3*x-Z[k]);s=ps.findIndex((x,i)=>i!==0&&(i>=7||Z.every((z,j)=>3*vv[i][0][j]>=z))&&bridge(P,vv[i][1].map((x,k)=>3*x-2*Z[k])));if(s>=0){let a="b"+s;R.S[a]=(R.S[a]??0)+1;continue;}
 let s2=[[7,9],[7,8],[8,9]].find(([a,b])=>bridge(P,Z.map((z,k)=>3*(vv[a][1][k]+vv[b][1][k])-4*z)));if(s2){let s="j"+s2.join("");R.S[s]=(R.S[s]??0)+1;continue;}
 let found=false;for(let a=0;a<N&&!found;a++)for(let b=0;b<N&&!found;b++){if(!(C[a]>>b&1)||a===0&&b===3)continue;let lo=V(a,b,0),hi=V(a,b,1);if(Z.every((z,j)=>3*lo[j]>=z)&&bridge(P,hi.map((v,j)=>3*v-2*Z[j]))){R.S["extra"+a+","+b]=(R.S["extra"+a+","+b]??0)+1;found=true;}}if(found)continue;
 let witness=null;for(let a=0;a<=8&&!witness;a++)for(let b=0;b<=8&&!witness;b++)for(let c=0;c<=8&&!witness;c++)if(a+b+c&&bridge(P,Z.map((z,j)=>3*(a*vv[7][1][j]+b*vv[8][1][j]+c*vv[9][1][j])-2*(a+b+c)*z)))witness=[a,b,c];if(witness){let m="head"+witness;R.S[m]=(R.S[m]??0)+1;continue;}
 R.fail++;row.f++;if(R.w.length<20)R.w.push(D);
 }}}}}
 return {R,Gtot};
}

for(let c=0;c<=1;c++)for(let k=0;k<3;k++)for(let p=2;p>=0;p--){let r=run(p,3,k,c).R;console.log([c,k,p,r.n,r.cap,r.p,r.fail,r.S]);}
```

</details>
