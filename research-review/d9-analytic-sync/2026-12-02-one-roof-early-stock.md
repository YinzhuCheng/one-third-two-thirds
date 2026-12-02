# One roof: two whole analytic reference exclusions by shared early mass

The fixed alternative is 24[c<x]+15[y<c]+10[w<y] at threshold 49/3, or signed score S=72[c<x]+45[y<c]+30[w<y]−49. These are two fixed alternate reference exclusions, not proofs of the original certificate sums.

## Source and genuine completion law

In the two pending references (stage 0, mode 0, pivot 3; marked masks (0,0,1,1,3,5,19,87 or 119), reference 01243567), omit the maximal mark 7, conditioning on its true position relative to the original exterior. The retained ideal a,b,x,y,c,w,d has masks (0,0,1,1,3,5,19). Every exterior label is above a and at least one of b,x,y. A true rank is the number of exterior letters already placed; tied ranks retain every legal literal order. Write u=h_y≤4, v=h_w≤5 and D=h_d≤6, using the original Δ≤9 and their marked incomparable counts 5,4,3. This does not redraw the exterior or its weights.

If h_c>0 and u>0, the first projected exterior label is incomparable with y (the native stage-0 pivot), and with c. It is not mark 7 since 7 lies above c. It has no predecessors among the projected exterior. A predecessor mask <19 would let it be named before original mark 6, contradicting the original lexicographically least valid naming of the pivot-incomparables. Hence it has predecessor w: without c it cannot have predecessor d, and without w the remaining allowed bits a,b,x give at most 7. Thus x,w,a are all initial in this sector.

## Sector I: h_c=0

Here b is initial and any word with positive-rank x has score at least 23 (because c<x). For x initial, split by rank j of d. For j=0 put Y=u,W=v; for j>0 put Y=u+[j≤u], W=v+[j≤v]. These count positive y,w slots, with one extra literal split at d when allowed. If both y,w are positive put A=number of placements y<w, B=number w<y. In common slots both literal orders count. For W≤Y, A=W(W+1)/2, B=A+W(Y−W); for W≥Y, B=Y(Y+1)/2, A=B+Y(W−Y).

The initial-d signed mass is G=666+128Y+358W−55A+155B, and each positive d rank contributes F=180−27Y+117W−101A+49B. The head checks are as follows. In type order (both y,w initial; only w initial; only y initial; neither initial with y<w), the fixed initial-d head counts are (90,16,32,7) and sums (666,128,358,−55). For positive d rank the corresponding counts are (42,9,18,5) and sums (180,−27,117,−101). These numbers come from interleaving a,b,x,c subject to a<x and a,b<c, and inserting the initial members of y,w,d after a,x,c respectively. Reversing the late y,w adds 30 per head.

If v≤u then G≥666. When W=0 we have F≥45; otherwise its slope in Y is 49W−27>0, giving F≥180+90W−26W(W+1). Only W=5 can owe, at most 150, and can appear at most four times because v≤u≤4. Thus G covers every debt. For v>u use W≥Y and L(Y,W)=min(0,180−27Y+117W−101Y(W−Y)−26Y(Y+1)). Ignoring positive-rank x and padding only negative groups (D≤6) gives lower bound
G+uL(u+1,v+1)+(v−u)L(u,v+1)+(6−v)L(u,v).
This expression is concave in real v∈[u+1,5]: weight factors are nonnegative at each breakpoint where affine derivatives of L drop, and between breakpoints the only second derivative is twice the difference of the partial slopes at v+1 and v, nonpositive. For u=0,1,2,3,4 the two endpoint bounds are (1024,2456),(1555,2328),(2090,1383),(1786,374),(775,775), all positive. This is a one-variable endpoint argument, not a cutoff-profile table.

## Sector II: h_c>0 and x,w initial (in particular u>0, or v=0)

For late c at rank i>0, fix d at rank j≥i and b at k≤i; all within-rank b<c<d ties have that order. Delete y temporarily. If k=0 there are four heads (a<x<w with b inserted), otherwise one. The sum over all initial y placements is 90 or 18 respectively: for the four heads, 15 placements, of which five add 30 and all have base −4; for the single head there are three such placements and one adds 30. Each positive y cut before c scores +26, each after c −19. There are min(i,u)+[0<k≤u] before and (u−i+1)_+ +[j≤u] after. Thus even tied b,c,d use their exact literal splits.

For i>u there is no debt, and for i≤u the expression per base head is β+45i−19u−19−19[j≤u]+26[k>0], where β=45/2 when k=0, 18 otherwise. For i≥3 this is nonnegative, since u≤4. If j≤u the two possible i=1 debt charges are at most 186,25 and only k=0 at i=2 can add 6. If j>u only i=1 can owe, at most 110,6. Thus debts per j are at most 217 or 116 respectively. This bound remains true when some b,c ranks are not allowed. At u=0 all late groups already sign.

The c-initial part, without any other use of these donors, has initial-d mass G=666+128u and positive-d mass F_j=180−27(u+[j≤u]), from the same head counts with w initial. The latter is at least 45 when j≤u, 72 otherwise. Residual debt then at most 6·44+4·(172−44)=776; for u>0 initial-d stock is ≥794. For u=0 it is strictly positive as well. Nothing is borrowed between exterior words.

## Sector III: h_c>0, u=0, v>0

Set m=h_x≤v. For fixed d rank j>0 with c,b initial, define W=v+[j≤v], M=m+[j≤m] when m>0 and M=0 otherwise. The positive x slots form an initial segment of the positive w choices. The number of ordered positive x,w choices is T=M(W+1)−M(M+1)/2 (each same literal slot admits exactly x before w). For j=0 use W=v,M=m to define T_0. The c-initial stock is 666+358v+296T_0 at j=0; at positive j it is 180+117W+250T. Indeed when both x,w are positive all initial heads have c<x; the initial d case has 7 heads, 3 with y<c, giving 23·7+45·3=296, while positive d gives 5 and 3, hence 250. The initial-only x or both initial constants are the same head counts of Sector I at Y=0.

Now fix i>0,k≤i≤j as in Sector II, after restoring c and b to positive ranks. Baseline positive w and joint positive x,w slot counts W,T acquire at most s new literal slots, s=1 if b initial, 2 otherwise. Each new slot creates at most W mixed old/new ordered pairs (for each old slot there is at most one direction, since x<w), and new/new choices total at most s(s+1)/2. Thus W'≤W+s and T'≤T+sW+s(s+1)/2. Head scores for x,w initial are +90/+18 as before; for x initial, w positive their combined mass is −32W' or −8W' (respectively 8 or 2 initial x,y heads), and for both positive the lower bounds are −12T' or −4T' (at most 3 or 1 heads scoring −4 each; c<x only improves the score). It follows that a late-c group with b initial costs at most 44W+12T, and with b late costs at most 10+16W+4T. There are at most j groups of the first kind, and J=j(j+1)/2 of the second. All groups share the actual same E and d rank and are disjoint.

If m≥1, T≥W and T_0≥v. The factor of T per j after combining is 250−12j−4J≥94, so the signed lower bound is
666+654v+Σ_{j=1}^D (180−10J)+Σ_{j=1}^D (367−56j−20J)(v+[j≤v]).
The first sum is nonnegative for every prefix through 6. The successive coefficients in the last sum are 291,195,79,−57,−213,−389; their prefix sums are ≥−94, and prefixes of length at most 5 are positive. Therefore the whole bound is at least 666+560v. If m=0 then T=T'=0, and the exact late groups cost at most 32W or 8W respectively. The lower bound is at least
666+358v+Σ_{j=1}^D (117−32j−8J)(v+[j≤v]).
Coefficients 77,29,−27,−91,−163,−243 have prefixes ≥−418, and prefixes through length 5 are ≥−175. Consequently total ≥491−60v≥191.

The three sectors exhaust all actual exterior fibres. Their strict signs under the same fixed score rule exclude each of the two original candidate majority references, since every scored direction reverses that reference and strictly two-thirds majority would require each backward comparison below one third. Projection and recombination use the original word multiplicity throughout.
