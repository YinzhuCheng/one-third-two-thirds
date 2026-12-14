# Six-head common prices for two real r7 references

In native 085 phase 0/mode 0 under D9, use the complete canonical K_c prefix with the true eight marks (a,b,u,v,c,R,W,S), masks (0,0,1,1,2,5,13,13) or (0,0,1,1,2,5,13,15). Both roofs are real retained names. For each genuinely retained word after the six-head deletion, let \(A=N(v\prec u)\), \(D_L=N(L\prec R)\), \(M_0=2A-D_S\). Then \(Z<15M_0\), implying the same fixed original-law inverse score \(2\delta(v\prec u)+\delta(R\prec S)=3M_0>Z/5\) on both literals 01234756. More generally if nonnegative prices for (vu,WR,RS) satisfy \(\gamma>0,\ \alpha+\beta\le11\gamma/5,\ 2\alpha-\beta\ge19\gamma/5\), the score is positive: use \(3\gamma M_0+(\alpha-2\gamma)(3A-Z)+\beta(3D_W-Z)\) and bound the last two terms below by \(-\gamma Z/5\). This is only a sufficient region.

## Actual gates and shared moments

A minimal new point that misses c,u or misses c,v,R would have complete predecessor mask at most 11 or 7 respectively, in the actual \(K_c\), preempting 13. Thus \(h_a=0\) and one of \((h_u,h_R),(h_u,h_v),(h_b,h_c)\) is (0,0). Real D9 gives \(h_b\le h_c\le5,\ h_u\le h_R\le6,\ h_v\le5\). With the [common gap normalization](D9_W5_NATIVE108_R5_R6_JOINT_MOMENTS_ALTERNATE_PROOF.md), the sixth moment of the independent exponential total cancels the simplex normalization. Use nested windows \(B,U,V,C,H\) with shapes \(b,u,v,c,r\), and high coordinate \(L^+\) of each retained roof \(L\); \(B\le C,\ U\le H,\ U,V\le L^+\). Set \(Q=BC-B^2/2,\ P=UH-U^2/2,\ K=\int_0^U\min(V,t)\,dt,\ I=\int_0^U\min(V,t)(H-t)\,dt\).

The low ideal masks have total and fixed \(vu\) hits \((13,2,1),(15,8,4),(19,3,*),(23,6,0),(27,6,6),(31,20,10),(37,1,0),(39,4,0),(45,3,1),(47,15,5),(55,10,0),(63,45,15)\); in mask 19 the two labels are high. These are the genuine shuffles of the two head arms. The first-gap averaged volume of each legal low order is one. Integrating the high labels gives
\[
\begin{array}{c|l|l|l}
&Z&A&D_L\\
u,R=0&\mathbb E(VQ)+4\mathbb E(CV)+3\mathbb EQ+15c+10v+45&\mathbb EQ+5c+15&0\\
u,v=0&2\mathbb E(QH)+8\mathbb E(CH)+20r+3\mathbb EQ+15c+45&\mathbb E(QH)+4\mathbb E(CH)+10r+\mathbb EQ+5c+15&\mathbb E[(2Q+8C+20)(H-L^+)_+]\\
b,c=0&3\mathbb E(VP)+6\mathbb E(VH)+6\mathbb EP+20r+10v+45&3\mathbb EI+6\mathbb EP+10r+15&\mathbb E[(3UV+6V+6U+20)(H-L^+)_+].
\end{array}
\]
For an exponential prefix \(X\) of shape \(x\) and a sum \(G\) of nonnegative degree-\(d\) gap monomials, \(\mathbb E(XG)\le(x+d)\mathbb EG\) by the factorial moments. Nested prefixes have \(\mathbb E(XY)=xy+\min(x,y)\). The first row gives \(Z\le10\mathbb EQ+39c+95\le5M_0\). The second gives \(Z\le19\mathbb EQ+71c+165\le(19/2)M_0\): cancel to get \(M_0=2\mathbb EQ+10c+30+\mathbb E[(2Q+8C+20)\min(H,S^+)]\).

In the last row write \(\ell\) for the number of high gaps before S, \(H_0=\min(H,S^+)\) and \(t_0=\min(r,\ell),d=(r-\ell)_+\). Replacing \(H\) by \(H_0\) gives \(P_0,I_0\). For \(d>0\), the nested tail \(H-H_0\) is independent of the earlier windows and has mean \(d\). Cancellation now yields
\[
M_0=30+20t_0+12\mathbb EP_0+6\mathbb EI_0+d\mathbb E[3(2K-UV)+6(U-V)].
\]
For \(r\le\ell\), \(Z\le27\mathbb EP_0+50r+125<15M_0\). Otherwise \(Z\le27\mathbb EP+165+52\ell\), \(\mathbb EP=u[r+(1-u)/2]\), \(\mathbb EP_0=u[\ell+(1-u)/2]\). The tail is nonnegative when \(v\le u\); otherwise its expectation is \(-3d(u+2)(v-u)\) by the shared second moments. If \(u=0\), \(15M_0-Z\ge90\ell^2-292\ell+285>0\). For \(u\ge1,v\le u\), \(27\mathbb EP\le162\mathbb EP_0\), giving margin \(18\mathbb EP_0+285+248\ell>0\). For \(1\le u<v\) use \(\ell\ge2\), \(\mathbb EP_0\ge\ell\), \(27\mathbb EP\le108\mathbb EP_0\); AM–GM bounds the tail debt by \(3(6-\ell)(\ell+2)^2/4\le512/9\). The margin is at least \(320\ell-1705/3\ge215/3>0\). Everything is on the same retained word, with real same-gap multiplicities.

## Source and scope

Frozen 085 length-two member SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83, exact whole-catalog replay. #108/cid109 r7 (zero-based flattened 341, one-based 342) has reference masks (0,0,1,1,2,15,5,13), frozen colex [[3,1],[12,1],[14,1]] = 32+65+57. Its singleton tag/group SHA-256 e577b8e163ab2191cfacf96fdc5c5e908fa8a9d3765bac155bfdbd86787ee324 / 08a2fc3d717e5368993ea4d4e4a680ab4469b3ddf40d1cd510eab571cb4c4be8. The live old-14 F proof used V311 BIND line 131 and small3-audit line 238, original 342 with 312 flags, minimum 38; the new proof does not call it. #107/cid108 r7 (333/334, tail 13,13) has original 32+57 and is already P by the [existing V292 route](D9_TWO_CHAIN_ROOTED_IDEAL_FIVE_NATIVE_LIFTS_PAPER.md). Independently checked full mathematical scopes and distinct sources: only #108/r7 moves F→P, one key and one alias. This is not a statement about the other #108 references outside the old-14 group.
