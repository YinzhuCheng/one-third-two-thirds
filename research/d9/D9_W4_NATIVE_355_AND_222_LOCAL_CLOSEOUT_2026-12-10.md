# Width-four native local closeout: #355 and #222

Scope: all four original references of §4.2 #355 and all three of §5.1 #222 now have independently checked replacements; the entries and theorem outside these two nodes are unchanged. Last #355 references are paper; last #222 uses a shared finite rank-prefix guard.

## #355 references 3 and 4: one literal paid comparison

Original core p=(0,0,1,1,2,7,15,15,239). Native modes are both 0; the fixed references are 012354678 and 012354768, each [[8,1]]. The only paid comparison is 4<5 in both. The two scores are equal pointwise on the original true counts, despite the differing order of 6 and7 in the reference.

On one fixed true exterior tape, if h4=0 and 5 is late, 4<5 automatically. Otherwise in the h4=0 case, fix which labels are before the first exterior letter. The necessary early core set {0,1,2,4,5} can contain precisely the following additional early ideals of the spectators (where only genuinely realizable sets are used):
\[
\emptyset,\quad 3,\quad 36,\quad 37,\quad 367,\quad 3678.
\]
Fix the complete true late word. Delete/reinsert 4 after 1 in the early word, preserving all real labels. This gives (mass, paid mass) pairs
\[
(9,6),\ (40,26),\ (87,54),\ (87,54),\ (300,180),\ (354,180).
\]
All are positive in 3N45−N. Each entry can be recovered by summing, on early orders without 4, the number of gaps after 1, and the subset before 5.

For h4>0 use the original canonical first-exterior condition, exactly as for #355 ref. 1: all labels other than 4,8 precede the exterior. Put P=h4≤2,H=h8. The two true cutoffs can be unequal. Both early has score 186. Only 8 late adds 240 per true gap, only 4 late costs 54 per gap. Both late costs 54 per actual labelled placement; if they tie there are two legal relative orders since 4 and8 are incomparable. Thus the whole exact score is
\[
186+240H-54(P(H+1)+\min(P,H))\ge78.
\]
The lower bound is attained at P=2,H=0. Add two actual exterior points in a chain above 8, full masks 495,1007. Independent extension DP gives exact width 4, Δ=9, N=462,N45=180 and score 78. The canonical gate is used for this paper replacement; the ungated result for #355 r2 is a separate finite proof only.

## #222 reference 3: two true y<f roofs and one debt roof

Original core (0,0,1,1,5,23,23,55) named a,b,u,v,x,y,f,g. Literal final ref. 01234657, mode0, [[1,1],[5,1],[8,1]] pays u<b, x<v, y<f. Raw score 3(U+X+YF−Z). The pivot and source mode remain exact; no terminal condition is used.

The common real insertion kernel from refs. 1–2 applies. For base ranks n≤i≤j≤k≤l, set K(t)=#{n,i,j,k,l≤t}, B=min(2+d+K(d),4+j), V=1+q+K(q), O=min(B−1,V) (the true overlap of the b and v gap sets). Then
\[
Z=BV+O,\quad U=(B-2-n)_+V+(O-1-n)_+,\quad
X=B(V-2-i)_++(O-2-i)_+ .
\]
The latter counts the actual v positions after x and their extra true shared-slot order. Class-by-class combine on the same exterior tape: the yfg and ygf roofs contribute 3(U+X), while fyg contributes 3(U+X−Z). Use the same signed n-prefix and i-prefix bounds as ref. 2. Independent exact replay over all 2508 common aggregate cap tuples, r=min(Y,F)=0,…,6, yields
\[
198,\ 534,\ 831,\ 966,\ 1491,\ 2616,\ 4461.
\]
This resolves the third and last reference at this node without a new per-poset table.

Two exact controls: add four exterior points with mask255, each above the core and pairwise incomparable. True width 4, max degree 6; the 24 exterior tapes each attain 198. Total (Z,U,X,YF)=(1944,1008,1224,1296), score 4752. The real width-4 Δ=9 exterior chain with masks (3,268,512,1024,2048,4096), transitively closed, gives full (13716,4716,4392,9144), score 13608; in its actual n=1,i=j=k=l=6 layer each admissible named top order has Z=7,U=X=0 and the merged layer has −21. The latter is a true local sign failure, not a negative full tape.
