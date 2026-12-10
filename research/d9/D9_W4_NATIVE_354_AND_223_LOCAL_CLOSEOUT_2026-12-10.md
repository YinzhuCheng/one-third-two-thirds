# Width-four local closeout: native #354 and #223

All four refs at §4.2 #354 and both refs at §5.1 #223 now have independently checked local replacements. This does not replace the whole original width-four outer recursion.

## #354 last two refs: same paid event with an independent true top

Core masks (0,0,1,1,2,7,15,15,207). Native 012354678 and 012354768 both mode 0 [[8,1]]; their score is pointwise the same, 3N45−N. Mark 8 follows 6 and7 but not 5. Use original canonical consequence h4>0 ⇒ h6=h7=0; neither h5=0 nor h5≤h8 is valid.

For one actual exterior tape, if h4=0 and 5 is late, 4<5 always. If both are early, fix the genuinely early ideal and actual late order. Extra early ideals of (3,6,7,8) are empty, (3), (3,6) or (3,7), (3,6,7), full. The direct insertions of actual 4 after 1 give (N,N45)=(9,6),(40,26),(87,54),(300,180),(458,268), respectively. Each real late-word multiplicity just multiplies its own positive early account.

For h4>0, mandatory early labels are 0,1,2,3,6,7. If 5 is early, put P=h4≤2,H=h8. Both 4,8 early give 346. Only 8 late gives +240 per gap; only 4 late and 8 early gives −70 per gap; both late give −54 per true placement, including the two independent 4/8 orders at a tie. These are the genuine early orders with the indicated labels removed, respectively. The exact subaccount is
\[
346+240H-70P-54(PH+\min(P,H))\ge206+78H.
\]
If 5 is at a positive actual gap y, fix also the actual gap z of 8. All placements x of 4 with x≤y have nonnegative scores: if x=y, compare the two labelled orders by swapping 4 and5, possible since all their required core predecessors are already early and 8 has neither as a predecessor. The only debt possibility x>y is x=2,y=1. Its true count is at most 32 (at most two late tie orders of 8, unless 8 is early, where the actual residual layer has mass 16), giving at worst −32. The early-4 layer on that same pair (y,z) has at least 72 paid orders if 8 is late or 88 if early. Its score is at least +144 and is spent only in that layer. This proves sharp 206 with no assumption on h5 relative to h8.

Physical checks: append (495,1007) for width 4, Δ=9, (N,N45)=(598,268), score 206. Append (463,975) instead to permit 5 late while 8 is early: one real layer −16 is paid by +176 in its actual same (5,8) account; whole (870,492), score 606. If the canonical cutoff is discarded outright, append (39,551): width 4, Δ=9 and whole score 130 from (3530,1220). Thus the sharper bound 206 cannot transfer unchanged to the no-gate model. This is not a counterexample to positivity.

## #223 final ref: true transport of y,f and their actual hats

Core (0,0,1,1,5,23,23,119), fixed pivot v=3, mode0 literal 01234657 with [[1,1],[3,2],[5,2],[8,1]]. It pays u<b, v<u, x<v, **y<f** with weights 1,2,2,1. The first reference paid f<y instead. Here y and f have the same core predecessors (the points a,b,u,x), are both below g, and carry the same source cap 7. Transport both names and their full exterior incidences, fixing all other labels and each chosen real exterior tape. The original labelled order bijection preserves all four paid masses with exactly the required y/f event reversal. The previous ref1 common rank guard already covered both named cap assignments Y,F and is symmetric in its domain, so no claim that the canonical entrance itself must be invariant under the rename is needed. This transports the sharp lower bound 105 without a new table. The real earliest y/f occurrence still clips the b deadline.

Actual asymmetry: append two incomparable exterior labels above just y (full masks 55,55) or just f (87,87). Both are width 4, Δ=8; counts (N,U,VU,X,YF,FY) are (630,324,90,450,420,210) and (630,324,90,450,210,420). Ref2 scores are 1692 and 1062 on the unchanged named posets, and ref1 on the second is 1692, equal to ref2 on its genuine transported first. These are nonterminal, so this argument does not silently apply a mode-1 test.
