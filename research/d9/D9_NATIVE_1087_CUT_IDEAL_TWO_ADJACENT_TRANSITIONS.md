# Original D9 #1087: a genuine depth-two cut-flow repair, not a relaxed negative poset

Transfer of the native cut-ideal exchange/adjacent-flow method to private-chain exact #1087 flag0, not an author282 or author559 example. Use the cited original unit directions \([v<u],[c<v],[x<c]\). Write \(C=[v<u]+[c<v]+[x<c]-1\) for the per-word signed excess, and \(R=3C\) for the original integer raw. We keep the actual three hit indicators on every prefix, not an average over exchange-related states. This example does not change the source ledger.

## Real physical frame and exact old cut ideals

Original Q=(0,0,1,1,2,7,11,47,175) on (a,b,u,v,c,x,y,z,t), native source #1087 flag0 with identity reference. Use the actual W504 thin control, full predecessor masks
\[
(0,0,1,1,2,7,11,47,175,5,525,1567,3615,7775,15967,32383)
\]
on (a,b,u,v,c,x,y,z,t,e,f,U1,U2,U3,U4,U5). Original e needs a,u; f genuinely waits e,a,u,v. Both e and f are c-holes; all U follow c and the holes, the U chain is real; y first genuinely tested at U3 and x at U5, while no U genuinely depends on z or t. Crucially \(z<t\) is real and U5 is incomparable with both z,t. Incomparable-degree vector (2,5,4,5,9,9,9,9,9,7,6,4,4,3,3,2), so Δ9. Width4 from actual antichain {v,c,x,e} and chain cover (a,u,x,z,t), (b,c,U1,U2,U3,U4,U5), (v,y), (e,f). E unique and genuine. Entire original labeled word traversal yields \(N=73480\), hits (25351,18266,30086), C=223 and native R=669. Rank fitting is from the literal predecessor masks of this physical parent.

Use tail sets \(P\setminus I\), whose complements are the true lower ideals. For ranks 13,14,15 all prefix words already determine every original comparison: none of u,v,c,x is in any tail. Independent prefix ideal recurrence starts with N(empty)=1; append only actual eligible vertices, propagating each hit with its true earlier label, and sum the complete original prefix counts. The exact selected states are:

| rank | tail in order | prefix N | original hits (vu,cv,xc) | signed excess C |
|---|---|---:|---|---:|
|13|A=U3,U4,U5|27502|(9247,6530,14072)|2347|
|13|B=t,U4,U5|12218|(4237,3102,4664)|−215|
|13|C=z,t,U5|3108|(1131,810,674)|−493|
|14|a=U4,U5|39720|(13484,9632,18736)|2132|
|14|b=t,U5|15326|(5368,3912,5338)|−708|
|14|c=z,t|3108|(1131,810,674)|−493|
|15|p=U5|55046|(18852,13544,24074)|1424|
|15|q=t|18434|(6499,4722,6012)|−1201|

The masks of their respective ideals are (8191,16127,32383), (16383,32511,65151), (32767,65279). Each R coefficient is three times its displayed C. No state relabeling changes these prefix hit moments. At these ranks even the forward signed coefficient identities follow by summing along the same real transitions below, since all hits have been determined.

## A one-layer obstruction survives one exact adjacent relation

Let uppercase A,B,C and lowercase a,b,c,p,q also denote their nonnegative suffix weights. In rank13 the only exchange edges are A—B and B—C. For A/B, U3 exclusively precedes U4,U5 in the common remainder and t has no successor there, giving A≤B≤3A. For B/C the common remainder is t,U5: U4 genuinely precedes U5, z genuinely precedes t, each one exclusive, giving B≤2C and C≤2B. There is no A/C edge (two replacements). Hence the same-layer cone admits (A,B,C)=(1,3,6), with signed projected excess −1256 (native projected −3768). This vector is **not** an actual suffix word law.

From literal available minimal points, the rank13→14 relations are A=a, B=a+b, C=b+c: remove U3 from A; remove t or U4 from B; remove z or U5 from C. In rank14 the exchange edges a—b and b—c give \(a≤b≤2a,\ c≤b≤2c\). In the first edge U4→U5 is real and t∥U5; in the second z→t is real and U5∥t. The relaxed assignment (a,b,c)=(1,2,2) satisfies those inequalities and its image (A,B,C)=(1,3,4) also satisfies the rank13 exchange cone. Yet its original projected excess is \(2132-2·708-2·493=-270\) (native −810). Thus even that true **one** adjacent-flow link plus both same-layer cones is insufficient to certify this particular starting cut. No claim that such weight vectors arise in any poset, nor that all other starting cuts need depth two.

## Second actual layer gives exact repair

The actual rank14→15 equations are \(a=p,\ b=p+q,\ c=q\): U4 is the only minimum in tail a, **both** t and U5 are genuinely minimal in tail b, and z is the only minimum of c. Their common remainder at rank15 is empty, so the exchange factor between p and q is exactly one; write p=q=L. Consequently (a,b,c)=(L,2L,L), then (A,B,C)=(L,3L,3L). The original rank13 objective now obeys
\[
2347 A-215 B-493 C=(2347-645-1479)L=223L,
\]
i.e. native raw \(669L\), attained by the physical suffix law with L=1. Equivalently the exact local additional constraint is b=2c (two actual orders of tail {t,U5} versus one of the true chain {z,t}); abstract local ratios alone could not certify it. The one-step witness violates the real second-layer count b=a+c. This gives a reusable two-transition terminal motif with honest physical support, and a certificate that depth two is necessary **within the described downstream tail cone at rank13**. The proof uses no source changes or additional key.
