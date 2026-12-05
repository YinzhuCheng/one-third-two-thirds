# W563: #363 h2 first109, all second supports truly missing q

Analytic proof for the exact complementary family to W562. This does not reprove the true-second-q family. It covers all genuine E with first literal support109, h_c=2, and second true marked support omitting q. Let ε=[b∥f] and h be the number of initial E' letters before its first true q-successor (all E' letters if none). The exact original whole counts are
(N,U,X,S)=(738+27ε+(175+5ε)h, 400+27ε+(88+5ε)h, 210+56h, 354+27ε+(82+5ε)h).
The new suffix-sensitive factor is necessary; there is not one universal denominator across true E.

Native binding from W513: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83. Original #363 zero-based flag0, Q=(0,0,1,1,2,5,13,77) on (a,b,u,v,c,x,p,q), ref 01235467, literal [[1,1],[9,1]], original unit [u<b]+[c<x]. Here 109={a,u,v,x,p}, genuinely b/c/q-free. The native c-free second ideals with q omitted are the 15 masks 3,5,7,9,11,13,15,37,39,45,47,77,79,109,111. This is the W559 native 19 supporting the a-plus-a-nonempty-subset-of-b/u/v rule minus the four genuine q supports. The algebra would work for any q/c-free second ideal; the native guard is only needed to identify these 15 supports.

## Both holes really miss q; preserve the actual late q suffix

Fix actual E=(e,f,E') with h_c=2, D_Q(e)=109 and D_Q(f) missing c,q. Any true e<f forces the second marked support to contain first109, hence can occur only at second109 or111, and both occur physically. The true E already respects such a chain. A true f<e excludes the chosen e-first order. Thus the other genuine e-first fibers have incomparable holes. No actual predecessor is added by conditioning.

Q is an ideal. In particular no outside point can ever precede q or c as a genuine ancestor. Because both e and f genuinely miss q and c, they are actually incomparable to each of q and c. If E' is nonempty its first actual label succeeds c; all b,c and the first two holes are therefore before it, although some later E' labels can miss c. The first real hole e requires exactly the five old residual marks a,u,v,x,p, all necessarily early. As f does not require q or c, all its true old prerequisites except a possible b are already before e. If it genuinely requires e that is retained by the fixed original outside order.

Partition genuine E by q before the first E' letter (including all words if E' is empty), or q after some actual E' letters. As q is an old maximal whose old predecessors a,u,v,p all precede e, the latter case has exactly h genuine q placements, after 1 through h initial E' labels, respecting the first actual q-successor. There is one genuine suffix word per such placement with E' fixed. All old residual labels except q plus b,c,e,f are ahead of E'; none can couple its earlier placement to q's position after E'. This is not uniform renormalization of q. The bound h≤4 follows from three true old q-incomparables {b,c,x}, the two true q-incomparable e,f, and one new true incomparable for each E' letter before its first q-successor. With E' empty h=0.

## Original pre-E' chamber, including q genuinely after both holes

Here the six residual old marks a,u,v,x,p,q precede first E'. Temporarily taking out b,c,e,f, the possible old six tapes are the same structural seven: either a,u,x,v,p,q, or the two root orders after a with x before, between, or after the original p<q chain. Let r,s be old ranks of u,x. The actual old e/f gaps are i≤j with i after all a,u,v,x,p; there is no j≥rank(q) rule. Thus (i,j)=(6,6) on all seven old tapes. In the five old tapes where q is last, both (5,6) and **(5,5)** are also real. The latter put *both* holes before q, even though q still precedes first E'. The other two tapes (x last) cannot realize either extra gap, since e genuinely needs x. This partitions original placements without checking any exterior mask profile.

The actual b,c gaps are 0≤B≤C≤8 with b then c on ties. e genuinely misses b. If f needs b, first actual exterior b stopper is at rank j+2, hence B≤j+1. If f also misses b, there is no exterior cutoff at either hole and B≤8. These are the original choices, with any earlier c still handled by B≤C. Since e and f follow x,u, the two hits are B≥r and C<s. Each allowed B has 9−B original C sites, and X=binom(s+1,2) (any B≤C<s respects the true stop). The five q-last old tapes have three r2 and two r3 versions, with s=3,4,5,4,5. The seven always-available old tapes have four r2 and three r3, with s=3 and twice each 4,5,6.

Summing these explicit original positions yields:

| Actual early q position | (i,j) | (N,U,X,raw), f requires b | (N,U,X,raw), f misses b |
| --- | --- | --- | --- |
| q before e | (6,6) | (308,168,98,182) | (315,175,98,189) |
| q between e,f | (5,6) | (220,121,56,91) | (225,126,56,96) |
| q after f but before E' | (5,5) | (210,111,56,81) | (225,126,56,96) |

For reproducibility: N per old tape at j6 is 44 or45, and N at j5 is 42 or45, according to genuine f b-incidence. U subtracts 9r−binom(r,2)=17 at r2 or24 at r3, and X is the indicated old binomial. In particular the q-after-f row has real B≤6 when f actually needs b (earlier f actual rank7), not a large j6 late cap. In the thinner r3,s4 old member of this row, original raw can be 0 when f requires b. The positive full early sector is (738+27ε,400+27ε,210), raw354+27ε.

## Original late q: one equal-mass prefix per genuine suffix gap

For each actual late q suffix position, the old early tape has exactly five residual marks a,u,v,x,p. The actual old hole gaps are then i=j=5, preserving e then f. If f needs b, first actual outside b stop B≤6 (rank f is 7); otherwise B≤7, while 0≤B≤C≤7 with b then c in both variants. The first true c-successor begins the retained suffix, so all b,c and both holes finish in this prefix; the remaining legitimate q/externals order is uniquely fixed per late q position. No probability is assumed about that order.

The five early old tapes are a,u,x,v,p or either order of adjacent u,v followed by x,p or p,x. Their r distribution is three r2/two r3 and s distribution 3,4,5,4,5. Per tape N=35+ε, U=N−[8r−binom(r,2)], X=binom(s+1,2), since b/free uses actual 8−B c sites. So each genuine late q gap contributes (175+5ε,88+5ε,56), raw82+5ε. Together with the real early sector this proves the exact formula at the head of the note for every actual E.

## Genuine width4 controls with h=4 and real e<f controls

For any of the 15 native S, core poset Q plus literal outside masks (109,S,1023) with actual e∥f and T above all previous realizes h=0 and physical width4 Δ≤8. Indeed {c,q,e,f} is a real four-antichain. If an antichain includes e then it can use at most one of b,c and at most q plus f; if it excludes e then old Q of width3 plus f gives at most4. T cannot enlarge width. Old degrees max6 grow by at most2; e/f degrees are also ≤8. Direct full labeled traversal of all 15 leads returned the exact early sector formula.

A sharp geometric h=4 fixture for each f type uses closed masks (109,S,895,1919,3967,8063,16383) on (e,f,G1,G2,G3,G4,T), with actual E in that order, S=79 if b-gated or77 if b-free. Each G genuinely needs all original old points except q and all prior exterior labels; G1 is the true first c successor, every G genuinely misses q, and T needs q. Width stays4 with {c,q,e,f}; max Δ is exactly9 because old q misses precisely the six exterior e,f,G1,...,G4 and its three original old incomparables. Each G can contribute a distinct late q placement. Direct original traversal matches all three early rows plus all four actual late rows, respectively total (1438,752,434,682) and (1485,799,434,729).

For true e<f, use Q plus (109,365,895,2047,13) for second old109/b-free or (109,367,895,2047,13) for second old111/b-gated, exterior labels (e,f,G,T,l). The +256 makes e<f genuine without changing the exact old support. The last outsider l truly requires a,u,v and misses c,q, but it occurs after the true c and q successor T. The original E=(e,f,G,T,l) therefore has h_c=2 and h=1. Width4 via {c,x,p,l}; before l the true e<f core has width3: neither e nor f can be used together, and each misses only a subset of {b,c,q} among old labels, of width two. G is above all earlier labels except q, and T is above all including q, so neither increases the core width. Direct antichain check, degree vectors and full original traversal give exact width4 Δ9 and totals (945,520,266,468) and (913,488,266,436), respectively. Thus actual chain incidence changes no original count once fixed and does not remove the q-after-second or late-q words. No other family or whole native source grade is asserted.

Independent replay confirmed all 15 q-free native supports, both sharp tail controls and both comparable controls. The separate first-109 second-q proof covers the four complementary native second supports, so together the two scoped results cover all 19 under the actual two-hole guard; there is no new ledger credit.
