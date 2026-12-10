# Width five: one true-release proof for all original refs of #232 and #233

Use the [pinned native masks and fixed letters](./D9_W5_NATIVE_232_233_DISTINCT_RELEASE_PAPER_SLICE_2026-12-10.md). Each source row has two mode-0 references, both paying \(T=[3<2]+[4<3]+[5<4]-1\) pointwise. The actual release of 7 is \(\{0,1,2,3,5\}\); that of 8 is \(\{0,2,3,5,6\}\) in #232 and additionally includes 1 in #233. Neither returned label is treated as a copy of the other. The cores have width three; the source may have true ambient width five. We keep the literal original exterior tape and all genuine orders.

## Native entry, before any score calculation

Let \(e_1\) be the first real exterior point, when present, and call the real gap before it early. Pivot 4 is already marked; the native canonical search uses \(K=P\setminus U(4)\) with strict upper set \(U\). The preliminary reduction in the pinned v22 \(\texttt{PROOF.md}\) (the initial \(a,b,u,v,w=0,1,2,3,4\) reduction, lines 7, 9 and 11) forces each exterior point above 0 and above at least one of 1,2,3: the original private ideal outside the filter of \(a\) is \(\{b,w\}\), and the branch not above \(b\) enters \(A-a\), with minima \(u,v\). The marked initial set is an ideal. Thus if the first exterior \(e_1\) belongs to \(K\), and all its actual predecessors are among the first eight marked names, it is eligible for the canonical ninth position (index 8) in the same predecessor-mask comparison. It has no exterior predecessor, and the remaining choices can continue topologically in \(K\).

Two uses of this rule are sufficient:
- If actual 5 is late and \(e_1\in K\), then \(e_1\) cannot require 5, 7 or 8 (both 7 and 8 require 5), or 4. Its mask is at most 79, smaller than either original mask 109/111: contradiction. Hence actual late 5 is possible only when \(4<e_1\) in the poset, so 1 and 4 are both forced early on this tape.
- If actual 6 is late and \(e_1\in K\), \(e_1\) cannot require 6 or 8. If it also omits 7, its mask is at most 47, again too small. Thus actual 7 and all its predecessors \(0,1,2,3,5\) are early.

From their actual core comparable counts, \(h_5\le5,\ h_7\le6,\ h_8\le6\) in #232 and \(h_8\le7\) in #233. These true degrees, and not a common fictitious cutoff of 7 and 8, will bound the few late locations.

## True return weights

When actual 4 is omitted from a retained scaffold, let \(I_7,I_8\) be the two genuine insertion intervals. Their joint return mass is \(C=|I_7||I_8|+|I_7\cap I_8|\). This counts both actual orders in a shared hole. Returning actual 4 creates one extra slot in each \(I_j\) to which its own hole belongs, and a shared extra slot only when the hole belongs to both. Every such multiplicity increment is nonnegative and occurs after both actual 3 and 5, since both release 7 and 8. For these increments \(T=[3<2]\ge0\). Thus in every account below it is safe to use the old return mass before returning 4, while keeping its genuine legal slots.

## Actual 6 early: five real stems

Then \(0,2,3\) are early. Any actual word with 5 early but 1 late is already nonnegative (4 is past both 3 and 5), as is any extra late 4 slot when 5 and 1 are early. Count the block with 5 and 1 early, returning 4 in the early gap. The five genuine stems on \(0,2,3,5,6\) are \(02536,02356,02365,03256,03265\). Insert 1 anywhere early; if the resulting ranks are \(r_1,r_3,r_5\), the sum over true early 4 holes after 1 is
\[
 (7-r_1)[3<2]+(r_3-r_1)_+-(r_5-r_1)_+.
\]
Summing the eligible 1 holes on each stem gives \(4,-4,-9,14,9\); equivalently these are \(21[3<2]+\operatorname{tri}(s_3)-\operatorname{tri}(s_5)\), with \(s_3,s_5\) the original stem ranks and \(\operatorname{tri}(s)=s(s+1)/2\).

Set \(a=h_7+1,\ b=h_8+1,\ C_0=ab+\min(a,b)\), the common terminal-rank return mass. Grouping the stem coefficients by last retained early name yields 13 for last 6, 2 for last 1, and \(-1\) otherwise. This is because the three stems ending in 6 contribute \(4,-4,13\) after excluding the position with 1 last; a last 1 contributes 1 only for each of the two stems with \(3<2\). With last 6, actual 7 gets one additional private hole and the mass grows by \(b\). With last 1, actual 8 gets a private hole only in #232 and the mass grows by \(a\). Thus the early supply is at least \(14C_0\), without pretending the releases are identical.

If actual 5 is late on this tape, the first native gate forces 1 and 4 early. Now pair the two genuine \(0236,0326\) backbones. With 5 fixed in a later exterior gap, both true releases are after actual 5; a legal early 4 hole scores, on the pair, \(+1,0,-1\) as 4 is before, between or after actual 2 and 3. For the five positions of 1 the corresponding early-4 sums are \(0,-1,-2,-2,-1\), hence \(-6\). If 5 is in gap \(k\ge1\), the return mass is \(C_k=(a-k)(b-k)+\min(a,b)-k\) on the genuine positive support, zero otherwise. For \(a\le b\),
\[
 C_k/C_0=(1-k/a)(1-k/(b+1))
\]
when \(k<a\), otherwise zero; by symmetry this ratio is nondecreasing in both actual lengths. Here \(a\le7,b\le8,k\le5\), giving \(\sum_k C_k/C_0\le130/63<13/6\) at \(7,8\). There is only one actual late 5 slot per exterior gap because every other retained mark is early. The actual negative account costs less than \(13C_0\), paid once by the disjoint early supplier \(14C_0\). When no late 5 is permitted, that supplier is already strict.

## Actual 6 late, first exterior in \(K\)

The second native gate makes \(0,1,2,3,5,7\) early. Hold the exterior and the true late position of 6. Actual 7 is necessarily last among these six retained early marks. Start with \(0253,0235,0325\), insert 1, and sum the real early 4 holes after 1 and before 7. The coefficients are \(15[3<2]+\operatorname{tri}(s_3)-\operatorname{tri}(s_5)=4,-4,8\), exactly the preceding triangular count with four stem names. The actual 8 window starts after late 6 on each such scaffold; its mass is independent of the early insertion positions. The sum is therefore eight times this common return mass. Any 4 slot after 7 (early or late) scores \([3<2]\ge0\). Empty return intervals have no words.

## Actual 6 late, first exterior outside \(K\)

Now actual 1 and 4 are early. If 3 is late then \([4<3]=1\); if 3 is early and 2 late then \([3<2]=1\). Those words are nonnegative. In the residual, \(0,1,2,3\) are all early; retain the exact late physical slot of 6 and the exterior.

For early 5, use the same three stems and all genuine early positions of 1. Their coefficients \(4,-4,8\) multiply a common mass \(C_0\): 7 starts after the early five-mark stem, and 8 after held late 6. The selected 4 corrections are nonnegative. Thus this genuine supplier gives at least \(8C_0\).

For each actual late location of 5, pair the two true early \(023,032\) orders. The four early 1 positions give paired 4 sums \(1,0,-1,-1\), totaling \(-1\). There are at most \(h_5+1\le6\) such late physical locations, with the possible additional location arising only in the real gap containing the held 6. At any such actual location the true return mass is at most \(C_0\). Indeed identify holes after deleting actual 5 while keeping the literal exterior and 6 slots. Moving actual 5 to the end of the early block advances 7's release. If 5 was before 6, the start of 8 and of the common interval remains after 6. If 5 was after 6, both those starts move from after 5 to after 6, and all old holes after 5 are still allowed up to the same true exterior caps. This comparison preserves the two possible named orders in a common hole. The total debt is therefore at most \(6C_0\), paid by the disjoint early block. If \(C_0=0\), every such late weight is zero as well.

These are disjoint groups of real named words on each original exterior tape, with no chosen reference changed between tapes. Strictness follows from the nonempty all-early base supplier in the actual-6-early account, always legal for the marked ideal. The empty-exterior case consists of early words only. Thus both original references of each native row #232 and #233 have a common pure-paper proof, without a native cutoff sign check. This does not give an ambient width-five denominator or close any other original source row.
