# C77: the three-rank proof without its width-four restriction

## Statement

Let \(P\) have maximum incomparability degree at most nine. The named lower ideal on \((a,b,u,v,r_0,r_1,r_2,E,X)\) has complete strict masks \((0,0,1,1,7,7,7,23,39)\). This is the initial segment of a lexicographically least complete topological naming of \(K_v=P\setminus U_{\rm strict}(v)\), with the given first four names fixed. No assumption that the nine labels exhaust \(K_v\) is made. The original two references are \(\texttt{012346578}\) and \(\texttt{012346587}\); both have the same original unit score
\[
S=3\{N(r_2r_0)+N(r_1r_2)\}-2Z.
\]
Then \(S\ge90\,|\mathcal L(P\setminus\{a,b,u,v,r_0,r_1,r_2,E,X\})|>0\), using the original extension law. In particular it holds at the original width-five entrance. There is no width bound in the mathematical statement.

The calculation below uses the [old three-rank proof](D9_W4_NATIVE_498_R4_R5_THREE_RANK_PREFIX_PAPER_2026-12-10.md). Its fixed score and all its genuine completion weights are unchanged. The only replacement is for the inference formerly made with a width-four antichain.

## The remaining signed case

Use raw labels \(0,\ldots,8\) in the order above. Hold the true exterior order; \(h_i\) is the number of labels before the first actual exterior successor of \(i\), or the exterior length if none. The respective D9 bounds are \(h_3\le2,\ h_6\le4,\ h_4,h_5,h_7,h_8\le5\). On the actual \(0123\) placement and order, start the remaining insertion gaps after the last of \(012\). Their lengths for \(4,5,7,8,6\) are \(a_*,b_*,c_*,d_*,e_*\). There is at most one extra gap from actual label \(3\), so \(a_*,b_*,c_*,d_*\le7,\ e_*\le6\). Keep the true chains \(4<7\), \(5<8\).

In the old signed formula, write \(i,j\) for the selected gaps of \(4,7\), respectively; \(B,D,E_*\) for the remaining gap lengths of \(5,8,6\) after this insertion; and \(I=\min(i+1,E_*)\). The unique negative kernel is \((I,B,D,E_*)=(1,9,9,4)\), score \(-5\). The unique zero is \((1,8,9,4)\). These facts come from the concave quadratic calculation on \(E_*\le B\le D\le9\) in the linked proof; for \(E_*>B\), lowering to \(B\) is a lower comparison, and an increment of \(I\) adds at least three times the actual number of valid \(5,8\) positions. In particular when \(a_*\ge2\), the true \((i,j)=(1,1)\) group contributes at least \(130\) and pays the at most seven negative groups in the same \(0123\) placement, leaving at least \(95\).

A surviving debt must therefore have \(a_*=1,\ b_*=d_*=7,\ e_*\ge2\). The bounds just stated force the last of \(012\) to be at exterior gap zero, actual label \(3\) in a later gap, and
\[
h_4=0,\quad h_3>0,\quad h_6>0,\quad h_5=h_8=5.
\]
The old width-four proof required \(h_7=0\) exactly here.

## Replace the width inference by eligibility in the complete naming

If \(h_7>0\), the true first exterior label \(f_1\) needs \(4\) and thus \(0,1,2\), but none of \(3,5,6,7,8\). The exterior order is an actual extension, so there is no unlisted predecessor of \(f_1\). Its **complete** predecessor set is exactly \(\{0,1,2,4\}\) and its mask is 23. It belongs to \(K_v\), because \(3\) is not its predecessor. Hold the first eight actual labels in the complete canonical naming. This second label of mask 23 is still available and can be taken instead of mask 39; the resulting topological naming can be completed, and is already strictly smaller at their first difference. This is impossible. Thus \(h_7=0\) in the necessary debt state, with no bound on the width of the full poset.

The old final payment is now valid on exactly the same real placements. Label \(6\) has \(h_6=1\); label \(3\) is in exterior gap two. The only deferred source has score \(-5\) and mass \(220\). Move label \(3\) just after the last of \(012\) in gap zero. All its actual predecessors and successors remain correctly ordered. Its new three banks have masses \(275,275,275\) and scores \(5,5,170\). The same true exterior and \(012\) order identify at most one source, leaving \(175>0\). For each of the three distinct valid early \(012\) orders the old all-early donor or its uncharged local counter already leaves at least 30. This proves \(90\) per genuine exterior order without an extra sign scan.

The availability test requires the point to be in the *same* canonical domain, to have all its real predecessors already named, and to have a *strictly* smaller full mask. Equal masks, or a smaller projected mask for a point with an unlisted predecessor, do not give this conclusion.

## A genuine width-five check and scope

Append \((11,523,55,119)\) to the nine masks. The true width is five and the maximum incomparability degree nine. Its exact \((Z,N(ba),N(uv),N(r_2r_0),N(r_1r_2))\) are \((156492,45540,109296,54432,102060)\). The first exterior can have mask 55, omitting \(r_2,E,X\); it truly needs \(r_1\) and is not the dangerous mask-23 state. Thus the old global width-four antichain rule is not being silently assumed.

The external proof shared on 2026-12-14, *以完整规范命名替代宽度门*, supplies the full independent three-rank calculation. This note records the transfer and independently checked decisive margins. It certifies mathematical coverage of both marked reference directions; it does not assert prior width-five ledger ownership or an original-key promotion.
