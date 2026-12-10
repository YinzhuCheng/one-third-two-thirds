# Width seven: one-sided sharing of actual blockers

Scope: D9, actual width-seven saturated no-00 side-order fiber with exactly one depth-one label; probabilities below are on all original linear extensions, never conditional probabilities after picking a side order. In the necessary no-balance shape assume the genuine named incomparable sets
```
      lower                upper
x     L1,α                 R1
y     L1                   R1,β
z     L1,L2,α              ∅
q     L1,L2                μ
w     ∅                    R1,R2,δ
```
with β≠δ and μ≠R1. The q label is the non-fully-left 20 from saturation (n2=2−f3); its hidden upper μ is not the first actual upper label R1. The physical dual handles right-only sharing. The class of simultaneous left/right sharing remains open in this approach.

We use the standard actual single-blocker 2-to-1 comparison inequality. Suppose no balanced pair exists. Let E={x<α}, F={β<y}, C={z<α}, D={μ<q}. The right witness w gives P(F)<1/6 as in [the nonsharing argument](D9_W7_SATURATED_NAMED_BLOCKERS_NONSHARING_2026-12-10.md). For D, take y as a witness if μ≠β, w if μ=β. The witness is strictly below μ, has all lower predecessors of q below it, and the direction witness<q has at most one actual blocker (μ). Thus P(witness<q)<1/3. Swapping μ and q on D stays in witness<q but leaves D: predecessors of q are before the witness and successors of μ are true upper points, all strict successors of q. Hence P(D)<1/6.

We have α<q<R1, α<w<β, and α<y, so α is below every real upper point. Also every actual predecessor of α is a lower point before α in the fixed side order. In shared left capacity α is before L2 and L1 in that side order, so Pred(α)⊆Pred(x)∩Pred(z). Swapping z and α on C is legal and gives P(C)≤1/2; **the no-balanced-pair assumption on the actual incomparable pair z,α** now strengthens this to P(C)<1/3. Similarly swapping x,α yields 2P(E)≤P(x<q). If P(x<q)<1/3, then P(E∪F)<1/3 and the two 11 labels are balanced by 2P(y<x)=1−P(E∪F), with P(y<x)≤1/2. Hence work in the remaining case P(q<x)<1/3. Also P(x<z)<1/3 because B(x,z) is empty.

Set T={z<x<q}, H={q<x<z}. True swap z↔q gives a bijection T minus (C∪D) to H: the only extra predecessor of q is α and the only extra successor of z is μ, exactly what outside C,D protects; the reverse is automatic on H. Therefore
```
P(T∩(C∪D))=P(T)−P(H)=1−P(q<x)−P(x<z)>1/3.
```

## The overlap must be included: three disjoint image accounts
For swapping z,x within T, z may need to be moved past L2 first: if z<L2<x, swap z,L2 first, then z,x. This is legal because α is incomparable to L2 (α cannot be below L2 since L2<x, nor above it in the actual side order); all true predecessors of L2 are already predecessors of z, as L1 follows it in the side order. Also x occurs before **every** real upper point in T: x<q implies that for all except μ, and x<μ directly. Thus moving z to x's position cannot cross its true successors. Each image of this two-case operation has at most two preimages (with or without the initial L2 repair).

1. **Image in C outside T and D.** From T∩C but not D, if α<x swap x,q (with α already before x and all uppers after q); if x<α use the z,x operation above. The two resulting orders are disjoint: z<q<x versus x<z<q. Also put here the portion of T∩C∩D with α<x. It has z<α<x<μ<q. Move q to x's position, x to μ's, μ to q's. Pred(q)=Pred(z)∪{α} is already satisfied. No actual x-successor except μ could be before q in the source, and μ moves later. No μ-successor could be before old q either: it would be a real upper unequal to μ and hence itself follows q. The resulting order is z<α<q<x<μ. Its possible preimages are this fixed 3-cycle, or the first direct x,q swap above, at most one each. The z,x images are separate and still have at most two preimages.
2. **Image in D outside T and C.** From T∩D but not C, use z,x with its possible L2 repair; q and μ are unchanged, α stays before z, and there are at most two preimages.
3. **Image in C∩D outside T.** The remaining part of T∩C∩D has x<α; use z,x with its possible L2 repair. The new z remains before α, D is fixed, and there are at most two preimages.

Summing within these three disjoint image accounts yields P(T∩(C∪D))≤(2/3)P(C∪D)<1/3, contradiction. No global path score is needed.

## Why the overlap step cannot be omitted
A genuine D9 width-seven fixture has side-antichains L1…L5 and R1…R5, every L below every R, and marks p,w,x,y,z,q,t with real incomparable sets
```
p:(4,12), w:(∅,123), x:(15,1), y:(1,14),
z:(125,∅), q:(12,5), t:(145,∅).
```
Fixed exterior side orders L5…L1 and R1…R5 give visible types 02,03,11,11,20,20,10. Hence this is precisely left-only sharing (α=L5, β=R4, δ=R3, μ=R5). Exact ideal counts: N=210114880, T∩C∩D has 336384 completions. This is not a counterexample to balance, but proves that the overlap cannot be silently dropped as an impossible local pattern. The three-case injection above is the pure-paper repair; only the concrete fixture counts use computation.
