# D9 author node 559: first 31, second 11/15/31, arbitrary third, full-body tail
Independently reproduced original-weight cut calculation. Q=(0,0,1,1,7,7,23,39,119,503,503), original full raw −7+12[2<1]+6[5<4]+3[8<7]. Fix original linear order E of exterior labels, actual terminal orientation 9/10, and all exterior cut positions from the fourth label onward. First two literal supports 31,15; arbitrary third among the 15 actual allowed masks (literal exterior supports contain 0,1,3); only full-body/terminal masks 511/1023/1535/2047 thereafter. The first such later cut D is at least 5; absent it set D=7.

Use cut j for first31, d for true second15, c for third, in units of body marks following the four original roots. With literal first31 all roots precede every exterior; roots 0,1,2 precede the first body, while marked3 may be among body labels before the first exterior (the cut records only body marks): root order reduced to 012,021,102, with j+3,j+3,j+2 original slots. Hence N=3j+8 and H21=j+3. For each original body order w below let r_i be the one-based rank among body, with fixed terminal orientation. The true second cut d ranges over j…c, exactly c−j+1 choices with labels and same-gap order unchanged. Third eligibility is r_i≤c for each true body predecessor. Thus its packet is exactly
  sum over eligible w and r4≤j≤c of (c−j+1)[12(j+3)+(6[5<4]+3[8<7]−7)(3j+8)].
Replace the bracket by 3j+8 to recover its original mass. No body redraw or suffix pooling.

The nine body orders through marked8 are 45678,45687,45768,46578,46587,54678,54687,54768,57468. The summand in square brackets, in this order, is A,P,A,A,P,F,G,F,F with A=−9j−20; P=4; F=9j+28; G=18j+52. First ranks r4 are 1,1,1,1,1,2,2,2,3. Obtain each row by substituting the true rank tests below in this explicit arithmetic identity. Rows show raw c=1,2,3,4 (empty cut0):
- 11/15/31, no new rank: −79,−84,49,338.
- 47/63, r5: 0,0,49,338.
- 95, r6: 0,−84,57,338.
- 127, r5 and r6: 0,0,57,338.
- 175/191, r7 (7 already implies 5): 0,0,−8,−342.
- 255, r6 and r7: 0,0,0,−342.
- 383, r8: 0,0,0,680.
- 511 and terminal types: no allowable c≤4.
For c≥5 the third has no remaining restriction on these nine body orders (terminal-only extra requirements exclude entire c packets depending on orientation; threshold 6/7). The all-nine raw sum by j is −79 at j1, +74 at j2, 18j+84 at j≥3. Convolution with c−j+1 gives +801,+1456,+2321 at c5,6,7. This is a small load-bearing nine-word rank calculation, not an arbitrary-parent sign scan.

Payment: in any nonterminal-third row, all negative cuts are paid together by the single genuine c5 cut, because c5≤D while later true cuts remain fixed, and third c5 is legal for all nine body orders. Largest combined repayment cost is 350 (the −8 and −342 of 175/191). Other two-debt row incurs 163 (11/15/31), so the shared c5 reserve is never double spent and leaves at least +451. Positive c<5 can be discarded. Terminal-gate third has no debt, using its genuine earliest cut, not an artificial c5 when forbidden. All allowed suffix vectors have their own reserve. Cuts d have not been changed bijectively: their real multiplicities are summed on both sides, with same exterior and terminal orders.

Physical control: append actual closed predecessor masks (31,15,191) to Q, three exterior labels mutually incomparable, fixed held tape in just that listed order. Degrees (1,3,2,9,4,5,6,6,5,5,5,8,9,6); width5 (matching antichain {9,10,11,12,13}, exhaustive mask test). Per true terminal orientation note c3 N140/raw−8, c4 N666/raw−342, c5 N1749/raw+801, c6 N2690/raw+1456, c7 N3892/raw+2321. Thus the two liabilities are simultaneously physical and paid by one original reserve (net +451 across c3–5). No claim about arbitrary fourth or native coverage.

**Exact second masks 11 and 31.** In either case, every marked predecessor of the true second gate is already forced before the first exact 31 label. The proof for second 15 therefore preserves the original word counts when the actual second is 11 or 31: its label, exact real cutoff, tied order, and any actual ambient relation are retained. This is a statement within each fixed exterior order, not an equality of ambient posets or unspecified exteriors.

Independent check: each of the 15 literal third-gate rows was evaluated from the actual nine linear body orders with the exact integer cut multiplicities. Both original labeled physical terminal orientations give the listed (N, raw) at every real c, including both debts before the same genuine +801 reserve. No tally changes.
