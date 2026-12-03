# V363: width-six five unit lower windows, all five caps in {0,1}

This is a paper theorem for the specified real jointly fixed L/U block of a width-six poset with maximum incomparable degree at most 9. The marked antichain has five special points with genuine unit lower windows, and one ordinary point O of lower window zero and arbitrary true upper cap. The five special upper caps are all zero or one. Fix a literal marked reference; let S be its sum of five backward adjacent probabilities in the original block. With m the number of zero caps,

* m=0: S=5/2 (the all-one positive-cap case).
* 1≤m≤4: S≥2−1/[2(m+2)], respectively 11/6, 15/8, 19/10, 23/12.
* m=5: S≥2.

In particular the entire six-profile family has a common bound 11/6>5/3. Some individual bounds can be improved; they are not advertised here as exact minima. Mixed zero caps with cap2 or cap3 are outside this theorem, as are blocks with different lower windows.

## True spine and original reinsertion law

Let X be the real last lower label. Strip earlier lower labels, which precede all marks and hence all upper points in this fixed block. X precedes O, and is incomparable with all specials; O is incomparable to all specials. For 1≤m≤4, the first upper y0 exists. The m zero-cap labels must precede it, and the 5−m one-cap labels need not. Every actual upper from y1 onwards must follow every special in the fixed block. Let h,d be the counts of initial U incomparable to X,O; 0≤h≤d≤4, the last bound from O's five incomparable marked peers. Trim later true forced suffix or append fully comparable upper end padding only, so the ordered upper side contains y0,…,y3; this does not change the labelled comparison probabilities or replace the genuine y0.

Delete X and O only to group the real original words. A retained word consists of the five labelled specials and y0, with all zero-cap labels before y0, and then y1,y2,y3. Write g for the true rank of y0 among the first six. The admissible gap counts for X,O are H=g if h=0, otherwise 6+h; D=g if d=0, otherwise 6+d. Same-gap X,O has exactly their one forced order. Thus the number of true restorations is W(g)=HD−H(H−1)/2. This is constant for h≥1, increasing in g when h=0<d, and increasing for h=d=0 (then W(g)=g(g+1)/2). There is no assumption of equal old-word weights. Physical examples in the accompanying notes disprove a constant-weight assumption.

## Two colors and a real deletion of only one reference label

Within each color the original words and weights are exchangeable, because same-type labels have the same actual cutoff, no marked comparisons, and identical required positions relative to the fixed real side orders. With A a fixed zero-cap label and B a fixed one-cap label, conditional on g there are g−1−m B-type positions before y0. Therefore alpha(g)=P(A<B | g)=1−(g−1−m)/(2(5−m)). It follows alpha(g)≥1/2 and decreases with g. Unweighted alpha is 1/2+1/[2(m+2)]: keep the m zero marks before y0 in their literal order, and insert a named B uniformly among the m+2 gaps of that sequence. A named A has mean rank (m+1)/2, and additional B labels have constant joint completion counts, so the restriction to the displayed named B is legitimate. The increasing original W and decreasing alpha(g) have nonpositive covariance; after returning to the true original law, alpha remains in [1/2, 1/2+1/(2(m+2))].

Delete O from the *reference only*. The other five labels are still compared in the original weighted law. Their centered backward edge bias is an endpoint difference with two values separated by alpha−1/2, since within each color the probability is exactly half. Their four-edge sum is at least 2−(alpha−1/2). Returning O to the reference does not decrease the raw hit count in any original word: if internal, a backward hit on the deleted shortcut forces at least one backward hit on the two replacements by transitivity of that literal word; at a reference endpoint the additional hit is nonnegative. This proves the claimed bound. With m=5 the five specials are exchangeable even if U is empty, so the four-edge sum is exactly 2; the same comparison argument works. With m=0, y0 must await O (all five special caps are one) and X<O<y0, so the true retained shuffle has a three-chain with O in its middle and the five free specials. Reflection gives all marked pairs fair, including O, and the sum is 5/2.

Use the same literal reference and original block masses if combining conditional pieces. This is not a claim that every width-six D9 block lies in this family. All arguments use true labels and real slot weights; the attached exact checks are supplementary and do not prove the scope by a cutoff sign table.


# Width six: five unit lower windows with genuine upper caps (0,1,1,1,1)

**Paper proof, independently checked.** On a real fixed pair of lower/upper internal orders for a maximum six-antichain of a poset with maximum incomparable degree at most 9, suppose five labels have genuine lower window one, with upper cutoffs 0,1,1,1,1 respectively, and the sole ordinary mark has lower window zero and any actual upper cutoff. For every fixed reference of the six labels the original five adjacent backward probabilities sum to **at least 11/6**, an excess of 1/6 over 5/3. No assertion about the all-positive five-active family. The method uses the actual multiplicity of re-inserting the last lower and the ordinary mark, including when it is not constant.

## 1. An original six-letter spine and its two-cut lottery

Let X be the actual last lower label. All earlier lower labels in the fixed L order precede every mark (all lower windows ≤1), hence precede every genuine upper label, since each is above some mark. Strip that forced prefix bijectively. Let A denote the special mark of upper cap 0, let B1,...,B4 denote the special cap-1 marks, and let O be the ordinary mark. In this retained block X<O, X is incomparable with all five specials, and O and all specials are marked-antichain peers. Denote the actual ordered upper labels by y0,...; forced *terminal* padding to four upper labels is harmless if a true upper side is shorter. There is at least one actual upper label because all B have true cap1. No upper label can be poset-below a lower or marked label, and all transitive constraints in this fixed-order block are captured by their original cutoffs. In particular y0 requires A but none of the B marks, and y1 and every later upper follows all five specials, including when y1 is a terminal pad.

Let h be the number of initial upper labels incomparable to X, and d the actual upper cap of O. Both lie in 0..4; h≤d since X<O. Only genuine comparabilities (including the transitive consequences of the two fixed side orders) determine h,d. Delete X,O jointly. The exact retained extensions consist of six letters A,B1,...,B4,y0 subject only to A<y0, then the unique tail y1,y2,y3. In a retained word let g be the true rank of y0, so 2≤g≤6. Using gap labels equal to the number of retained letters already present, X and O have strict upper gap caps H,D, where H=g if h=0 and H=6+h otherwise; D=g if d=0 and D=6+d otherwise (10 means all nine retained labels may precede it). The actual placement count is
[
 W(g)=\#\{(i,j):0\leq i<H,\ i\leq j<D\}=HD-\binom H2 .
]
Same-gap tie has the single order X,O, and every choice gives a distinct original extension. This is a bijection including genuine interleavings with the upper side. For h≥1 (so d≥1) the multiplicity is constant; for h=0<d it is gD−binom(g,2), nondecreasing; for h=d=0 it is binom(g+1,2), nondecreasing. Nothing here re-uniformizes a reduced poset when its old masses differ.

Unweighted retained words with fixed g occur (g−1)·4! times, and A's rank among the five marks is uniform from 1 to g−1. Thus for any named B,
[
 \alpha(g)=\Pr(A<B\mid g)=(10-g)/8.
]
Original weighting by W(g) keeps this conditional value. Under the unweighted retained law α=2/3: on A,B,y0 the three allowed orders have equal number of completions and two place A before B. Because α(g) is decreasing and W(g) nondecreasing, the true weighted α≤2/3. In detail, twice their covariance is the expectation of (W(g)−W(g'))(α(g)−α(g'))≤0 for two independent old ranks. And α≥1/2 because every α(g)≥1/2. This uses the physical increasing multiplier, not generic fixed-spine independence. In fact the lower bound can be sharpened to 3/5 if desired: h=d=0 gives α=3/5 by summing these five elementary terms, and in the only other nonconstant case the ratio W(g)/binom(g+1,2)=(2D−g+1)/(g+1) decreases in g, which can only raise α above 3/5. The proof below needs just [1/2,2/3].

## 2. Path lemma with an exchangeable bulk and two singletons

All four B labels are genuinely interchangeable *within this whole fixed-side block*. Let a=Pr(A<B)−1/2, b=Pr(B<O)−1/2, c=Pr(A<O)−1/2. These are full raw-mass-normalized original marginals, identical for a fixed named B. The centered **forward** edge bias on A→B, B→O, A→O is a,b,c respectively, its reverse negates it, and B→B is zero. Assign potentials g(A)=−a, g(B)=0, g(O)=b. Edge biases telescope except for an actual A–O adjacency, whose oriented residual is R=c−a−b.

If A,O are not adjacent, the forward bias sum loses at most span{−a,0,b}. If A→O is adjacent, the endpoints either are both B types, or start A and end B, or start B and end O. They cannot start A and end O since four genuine B labels would have nowhere to go. These cases give R,R+a,R+b, and reverse orientation gives their negatives. Therefore the exact maximum over reference orders is
[
 \max\{\operatorname{span}(−a,0,b),\ |c-a-b|,\ |c-a|,\ |c-b|\}.
]
The span is at most |a|+|b|≤1/6+1/2=2/3. The triangle residual magnitude is ≤1/2, because wordwise [A<O]−[A<B]−[B<O] is 0 or −1. The third term is |Pr(A<O)−α|≤max(α,1−α)≤2/3. The last is |Pr(A<O<B)−Pr(B<O<A)|, also ≤max(α,1−α), since the former lies inside the original A<B event and the latter inside B<A. Thus the total five backward probabilities are at least 5/2−2/3=11/6, as claimed. The lemma only requires honest exchangeability across the B pair marginals and balanced α; no association hypotheses on O.

## 3. Actual controls, not a proof scan

Masks are in label order X,A,B1,B2,B3,B4,O,y0,y1,y2,y3. Exact ideal adjacency counts use the whole block (there is one true lower and an already ordered true upper side in each example).

- Genuine width6 Δ9 nonconstant-spine control (0,0,0,0,0,0,1,3,191,447,959), (h,d)=(0,4). True W(g)=(19,27,34,40,45); N=13440, pair hits (A<B1, B1<O, A<O)=(8526,10416,11760). The original A/B is 8526/13440, **not** the unweighted 2/3. Across references actual weakest five-edge numerator28098. Thus a blanket constant-spine reduction is physically false.
- Genuine width6 Δ9 constant control (0,0,0,0,0,0,1,2,190,446,958), (h,d)=(4,4). W(g)=55, N=19800, pair hits (13200,16440,18120), min five-edge numerator39660. The source with no forced X→U allows real releases before X; they were never discarded.
- Genuine width6 Δ7 with y0 forced after O, masks (0,0,0,0,0,0,1,67,255,511,1023), (h,d)=(0,0). W(g)=(3,6,10,15,21), N=5040, pair hits (3024,2688,3360); α=3/5. This also keeps both variable caps rather than treating O as already placed.

The fixed reference is not re-sorted. To apply at a parent with varying blocks, use the same global reference and the actual original labelled block masses; this manuscript alone is only the stated null-upper cutoff geometry. No source scans or ledger edits.

---

# Independent paper PASS: width6 true five-active (11111;01111)
Only d9-w352-width6-five-lower-active-11111-upper01111-paper.md. True last L is X; earlier fixed L precede every mark and upper and form a forced prefix. Ordinary O awaits X; all other five marked labels miss X, leaving at most four true U misses for X under Δ9. O has lower0 and five mark peers, so its true upper cap is d≤4; since X<O, true h≤d. If any U ≥ y4 exist then all marks and X precede y4, so the actual terminal chain beyond four may be stripped; if fewer than four, only fully comparable terminal padding is used. y0 is genuine because B cap1. No blanket assumption X<y0; all actual bridge thresholds admitted.

Delete true X,O: each retained genuine word has six-label shuffle A,B1..B4,y0 with A<y0, then true or harmless fixed y1,y2,y3. For true rank g of y0, strict gap counts H=g if h0 else 6+h, D=g if d0 else 6+d. Since h≤d, H≤D. Every original completion is one true slot pair i≤j (tie forced X then O), with i<H,j<D; exact W(g)=HD−binom(H,2). For h≥1 weight constant; otherwise nondecreasing in g. There are (g−1)4! base words and A uniformly at positions 1..g−1 among five marks, hence conditional alpha(g)=P(A<B|g)=(10−g)/8, decreasing with g and at least1/2. Unweighted alpha=2/3 by symmetry between three legal A,B,y0 orders; nonpositive covariance of W(g) and alpha(g) gives actual alpha≤2/3. The proof uses original multiplicities for each base word, not independent deletion or a fictitious X/O order.

For the four conditionally exchangeable B and literal A,O, write forward centered a=alpha−1/2,b=P(B<O)−1/2,c=P(A<O)−1/2. Potential g=(-a,0,b) leaves only actual adjacent AO residual R=c−a−b. If not adjacent, all endpoint-potential spans can occur and loss ≤|a|+|b|≤2/3. If A→O adjacent, possible endpoints are B→B, A→B, B→O ONLY (could not have A,O at both ends while adjacent because four Bs have no legal path positions); values R,R+a,R+b. Reverse orientation gives negatives. Triangle R in [−1/2,1/2] using true 0/−1 wordwise [A<O]−[A<B]−[B<O]; |R+b|=|P(A<O)−alpha|≤2/3 and |R+a|=|P(A<O<B)−P(B<O<A)|≤max(alpha,1−alpha)≤2/3 because each actual event sits under one opposite A/B outcome. Thus exact topology bound yields 11/6, strictly >5/3. Taking two unrelated max absolute edges can overestimate (constant h=d=4 crude sum .745…): endpoint coupling matters. No need to sign individual caps by scan.

Independent full labelled physical checks (columns A<B,B<O,A<O) [{"d":0,"b":0,"N":5040,"h":[3024,2688,3360],"minHits":11928},{"d":4,"b":0,"N":13440,"h":[8526,10416,11760],"minHits":28098},{"d":4,"b":4,"N":19800,"h":[13200,16440,18120],"minHits":39660}]; genuine widths/degrees independently [{"p":[0,0,0,0,0,0,1,3,191,447,959],"wd":6,"delta":9},{"p":[0,0,0,0,0,0,1,2,190,446,958],"wd":6,"delta":9},{"p":[0,0,0,0,0,0,1,67,255,511,1023],"wd":6,"delta":7}]. Particularly W(g) variable at h0,d4 gives A/B8526/13440, not 2/3. Conditional exchanges only, true original aggregation with one literal reference across compatible covered blocks. No other zero patterns or prior cap theorem audited.

---

# Width-six, five true lower1, upper hats (0,0,0,1,1)

**Author paper theorem, independent audit pending.** Suppose a fixed genuine L/U internal-order block has exactly five unit lower windows, their genuine upper cutoffs are (0,0,0,1,1), and the sixth mark O has lower0 and any true upper cap. For every fixed reference of the six marks, the five original backward adjacent probabilities sum to **at least 19/10>5/3**. Only this hat and genuine full block; no 00111 or all-positive family is presented or graded here.

## Real spine with exact increasing weights

Three special A labels have upper cap0, two special B labels have cap1. X is the final lower label; earlier lower labels are truly before all marks along the chosen lower order, hence before all U, and can be stripped bijectively. In the retained block X<O, X is incomparable with all specials, and every mark is incomparable with every other mark. The conditioned upper is an actual chain with y0 genuine; if shorter than four, only forced terminal padding is used. By the actual upper caps, y0 follows the three A labels and none of the Bs; y1 and later follow all five specials (including genuine terminal padding if needed). In the residual after deleting X,O, the first six letters are exactly the five specials and y0, with only the three A<y0 relations, followed by y1,y2,y3 in their fixed order.

Write h for the actual number of initial upper labels incomparable to X, d for O's true upper cap. Because X<O, h≤d; all forced upper bridges at or beyond h are retained. For the actual rank g of y0, here g∈{4,5,6}, the true X/O gap caps are H=g or 6+h according as h=0 or h>0, and D=g or 6+d according as d=0 or d>0 (10 is the right end sentinel). Each old word has exactly W(g)=HD−binom(H,2) original labelled extensions: choose i<H then j<D with j≥i for X and O, retaining the unique X,O order in a joint gap. For h≥1 this is constant, for h=0<d it is gD−binom(g,2), and for h=d=0 it is binom(g+1,2). In all cases W is nondecreasing. The formula includes true U releases ahead of X when h>0; it does not silently force a separated exterior.

For fixed g all three A labels are before y0. A named B is before y0 with probability (g−4)/2. Conditional on this event, any named A and that B are symmetric in their relative order within the front positions, so their probability is 1/2. If B is after y0, A is surely before it. Thus
`α(g)=Pr(A<B | g)=1−(g−4)/4=(8−g)/4`.
W(g) only depends on g, so this is also the conditional probability with original insertion multiplicities. The unweighted retained law gives α=3/5: after omitting the other B, fix an old order of the three As then y0. A named B has five equiprobable genuine positions, while the named A has uniform old rank 1,2,3, so an average of three such slots place B after that A. Reinstating the other B adds the same number of true positions to every such order. Since W is nondecreasing and α(g) nonincreasing, their covariance over the unweighted old g law is nonpositive; hence original weighted α≤3/5. Its original lower bound is ≥1/2 pointwise. Both interfaces are actual full pooled counts, not equal-weights on g.

## Regular two-type path plus the true ordinary mark

After pooling X/O, the three A are genuinely exchangeable in the fixed block, and likewise the two B; this holds for every named pair and gives centered forward edge bias 0 within a type, a=α−1/2 on A→B and −a on B→A. Thus on any reference of the five regular special marks the sum of centered forward biases telescopes to a potential difference with span |a|≤1/10.

Insert the actual ordinary O in the original fixed six-label reference. If it is an endpoint, the new single edge has centered bias of magnitude at most 1/2. If internal, the short edge S→T in the O-deleted reference is replaced by S→O→T. On each original linear extension the difference in centered bias is exactly
`[S<O]+[O<T]−[S<T]−1/2`,
which is +1/2 or −1/2 by transitivity of three real labelled letters. This holds even if S,T are the same *type*; they remain distinct actual marks. Averaging in the same original full block gives magnitude at most 1/2, and no conditional independence of O is asserted. Therefore five forward centered biases sum to at most 1/10+1/2=3/5, giving backward total at least 5/2−3/5=19/10. This insertion argument is applicable to two exchangeable mark types plus one actual ordinary in any random-total-order law; the only special proof here is the honest α bound.

## True labelled controls
Masks use label order X,A1,A2,A3,B1,B2,O,y0,y1,y2,y3. Direct ideal path counts score the complete original block; no scan over all cap rows needed.
- (0,0,0,0,0,0,1,15,191,447,959) is true width6 Δ9, h=0,d=4. Genuine W at g4,5,6 is (34,40,45), original (N;H(A1<B1),H(B1<O),H(A1<O))=(7728;4548,6096,6608), weakest full reference raw backward hits 16404. The unweighted α=3/5 is **not** the true 4548/7728; constant-spine shortcut would be false.
- (0,0,0,0,0,0,1,14,190,446,958) is width6 Δ9, h=d=4 with genuine early U possibilities. W=55 constant, original (9900;5940,8220,8780), weakest raw 20490.
- (0,0,0,0,0,0,1,79,255,511,1023) is width6 Δ7, h=d=0, W=(10,15,21), original (3360;1920,1920,2240), weakest raw 7840; here α=4/7. 
Use the same fixed marked reference and true labelled block masses if blending applicable blocks at the parent level. No other hats, source-bank promotion or ledger edits.

---

# Independent paper PASS: width6 true five-active (11111;00011)
Only d9-w352-width6-five-lower-active-11111-upper00011-paper.md. Earlier actual fixed L precedes all marks/U so strip it bijectively. All marks and X lie below any actual y4 and later, since the unique ordinary O has at most four actual upper holes and X<O, and positive cap1 labels only miss genuine y0. Thus when necessary trim that true forced suffix (or pad only fully comparable terminal labels if shorter). Keep exact bridge threshold h=min actual X-succeeding upper index, d for O, 0≤h≤d≤4. Delete only X,O to recover exact completed nonempty original six-letter spine A1,A2,A3,B1,B2,y0 with three A before y0, then fixed tail y1,y2,y3. True g ranks 4,5,6 with base counts12,48,120. Slot caps H=g if h0 else6+h, D=g if d0 else6+d. Original two-letter re-insertion choices i<H,j<D,i≤j, with same-gap only actual X then O, give W(g)=HD−binom(H,2). This is positive constant for h≥1 and nondecreasing otherwise; all actual bridges retained, no false X<y0.

With fixed g, a named B precedes y0 with (g−4)/2; conditional A/B order in those front positions is fair, otherwise A<B certain. Hence α(g)=(8−g)/4. Unweighted α=(12·1+48·3/4+120·1/2)/180=3/5 (independent check of deletion argument); W(g) nondecreasing while α(g) decreasing, so true original weighted α in [1/2,3/5]. This is actual mass-weighted, not averaging g uniformly. Both literal A and literal B classes independently permute in the same original fixed-order law. Centered forward two-color A/B edges are exact potential differences, span≤1/10 on any reference of the five special marks. Delete O only from the REFERENCE path, not from the probability law. Endpoint O adds one true centered edge of magnitude≤1/2. Interior O replaces S→T by S→O→T; for EACH actual total order the changed centered value [S<O]+[O<T]−[S<T]−1/2 equals ±1/2, including equal types S,T as long as their literal labels differ. Thus even allowing all bridge-dependence on O, actual five-edge backward sum≥5/2−(1/10+1/2)=19/10. Equivalent anchor-potential verification handles both O adjacent labels of same color (adjacent residuals cancel) or mixed (one triangle remainder); no stronger bound assumed. Same literal global reference and actual original joint masses needed for aggregation.

Three full eleven-label physical replays independently gave [{"N":7728,"H":[4548,6096,6608],"m":16404,"wd":6,"D":9},{"N":9900,"H":[5940,8220,8780],"m":20490,"wd":6,"D":9},{"N":3360,"H":[1920,1920,2240],"m":7840,"wd":6,"D":7}]; both conditional exchange and variable W are genuine. In h0,d4 case A1<B1=4548/7728≠3/5. No 00111, 01111 or other cap patterns audited.

---

# Width six, five genuine lower1 and upper cutoffs (0,0,0,0,1)

**Author paper theorem, independent audit pending.** Fix both actual internal side orders of a genuine width-six Δ≤9 block. Five marks have true lower window1, four A marks with upper cap0 and one B with cap1. The sixth mark O has lower0 and any real upper cap. Every fixed reference has the five original backward probabilities summing to **at least 23/12>5/3**. Only 00001; this does not repeat 00011 or consider 00111.

## The two ranks with full original X/O insertion weight

X is the final lower label; the earlier true lower labels precede every mark, hence every upper label (above some mark), and may be stripped with unique extension. X<O, with X incomparable to all five special marks. In the genuine upper order, y0 follows the four A labels but not B; the next y1 **follows all five special marks**, since B has exactly cap1. If there is no genuine y1, append forced terminal padding: this is an exact count bijection and not a transformation of a missing true upper into a comparable one. The assertion about y1 is only for those five specials; O can be later than y1 if permitted by its true cap, and X is not presumed to precede y1. With X,O omitted, the five specials and y0 are exactly the first six retained letters; the rest y1,y2,y3 is fixed. No extra implicit special comparisons arise from adding only the actual lower/upper internal orders: the marked labels are an antichain, and no upper element can precede a mark in the partial order.

Let h be X's true initial upper-incomparability length and d the true upper cap of O, so 0≤h≤d≤4. The old y0 rank is g=5 or 6. The literal X/O right cutoff positions are H=g for h=0 and H=6+h otherwise, and D=g or 6+d in the same way. If a cap is 4, 10 is the valid right sentinel after all nine retained labels. At joint gaps (i,j), X<O means 0≤i<H and i≤j<D, with the unique X,O tie order. Therefore the actual reinsertion multiplier is W(g)=HD−binom(H,2), not an averaging over possible cutoffs. It is constant when h≥1, W(g)=gD−binom(g,2) if h=0<d, and W(g)=binom(g+1,2) if h=d=0. All old interleavings are counted including real U releases ahead of X.

At g=5 the B follows y0, so there are 4!=24 actual retained orders and a named A<B in all. At g=6 the B is inserted in one of the five ordinary positions relative to the four labelled As, so there are 5!=120 and A<B in exactly half. Thus if r=W(6)/W(5),
`α=Pr(A<B)=1/2+1/(2(1+5r))`.
The three true cases have r=1, r=(6D−15)/(5D−10) with D≥7, or r=7/5; the middle ratio is between 1 and 6/5. Consequently the true exact uniform range is **9/16≤α≤7/12**, with both extrema attained by physical controls below. In particular one must not transfer the old unweighted α=7/12 when y0-dependent insertion weights differ.

## Reference path under original marginals

The four A labels exchange bijectively within the actual block. Erase O only from the *reference*, retaining the same full original probability law for all edge expectations. Among the five remaining marks, centered forward bias is 0 on A–A and ±a=±(α−1/2) on the two directions A–B. It telescopes along the regular path, giving forward excess at most a≤1/12. If O is inserted at a reference endpoint its edge adds at most 1/2. If O is inserted internally between S,T, the difference after replacing S→T by S→O→T is the actual expected value of `[S<O]+[O<T]−[S<T]−1/2`; it equals ±1/2 in every true word. This uses only transitivity of the original order and remains valid for two distinct A's as S,T. Full centered forward excess is at most 1/12+1/2=7/12, so backward sum is at least 5/2−7/12=23/12. Fixed reference and true full weights throughout.

## Controls with genuine labelled multiplicities

Original labels X,A1,A2,A3,A4,B,O,y0,y1,y2,y3. Direct labelled ideal-path count and every reference on each single test parent:
- (0,0,0,0,0,0,1,31,191,447,959): width6 Δ9, h0,d4, W(5,6)=(40,45), (N;H(A1<B),H(B<O),H(A1<O))=(6360;3660,5040,5400), weakest raw five inverses 13560. True α=61/106 differs from 7/12.
- (0,0,0,0,0,0,1,30,190,446,958): width6 Δ9, h=d=4, W(5,6)=(55,55), (7920;4620,6576,6960), weakest raw 16524. Real U may precede X. This attains true α=7/12.
- (0,0,0,0,0,0,1,95,255,511,1023): width6 Δ7, h=d=0, W(5,6)=(15,21), (2880;1620,1680,1920), weakest raw 6720. This attains true α=9/16.
Local grades only; any parent transfer must retain the literal same reference and original labelled masses of all covered fixed-side blocks. No official ledger or shared source edits.

---

# Independent paper PASS: width6 true five-active (11111;00001)
Reviewed d9-w352-width6-five-lower-active-11111-upper00001-paper.md only. Actual fixed-order L ends in X, earlier L force initial since below every mark and hence all U. There is genuine y0 omitted by cap1 B, four true cap0 As below it. Every y1 or later is above all FIVE specials but O/X may still be later. U beyond four are forced terminal because O has five other marked incomparables and cap≤4, and X<O; shorter chains use only harmless forced terminal padding. Actual X count h≤O cap d≤4, no fabricated lower-upper bridge or forced y1 position relative to O in actual full word.

Deleting X,O gives six-letter base spine A×4,B,y0 with only actual four A<y0 relations, then fixed three late uppers. True g of y0 is5 or6. Positions for true X and O have strict gap caps H=g if h0 else6+h and D=g if d0 else6+d. The right sentinel10 when cap4 includes the real final slot; joint same-gap has unique true X,O order. Thus exact original W(g)=HD−binom(H,2). Base counts n5=24 and n6=120. α(A<B) conditional on g is 1 and1/2, respectively: latter all five special permutations are fair. Consequently original α=1/2+1/[2(1+5r)] for r=W6/W5. Constant regime r1, h0<d regime r=(6D−15)/(5D−10) lies in [1,6/5] from D≥7, and h=d0 gives r7/5. Therefore α∈[9/16,7/12] with both endpoints achieved in genuine fixed-side geometries, not a substitution of unweighted α.

Four named A exchangeability is true within the fixed original block, scope not global twins. After removing O from the *reference only*, true centered forward A/B regular edges sum to a pure endpoint difference, at most α−1/2≤1/12. Inserting O on the literal reference endpoint changes only one edge by at most1/2. Inserting between actual S,T replaces its edge by two and true wordwise centered difference [S<O]+[O<T]−[S<T]−1/2 is ±1/2 in every original extension even for distinct A labels of same type. Thus same literal original path backward sum≥5/2−1/12−1/2=23/12. This is a simultaneous lower bound, not asserted exact overall minimum.

Independent full 11-label physical controls reproduce all declared counts and actual degree: [{"p":[0,0,0,0,0,0,1,31,191,447,959],"N":6360,"H":[3660,5040,5400],"m":13560,"wd":6,"D":9},{"p":[0,0,0,0,0,0,1,30,190,446,958],"N":7920,"H":[4620,6576,6960],"m":16524,"wd":6,"D":9},{"p":[0,0,0,0,0,0,1,95,255,511,1023],"N":2880,"H":[1620,1680,1920],"m":6720,"wd":6,"D":7}]. No 00011/00111 or related proof redone. True original labelled joint-side weights and same global reference required for any transfer.

---

# Independent companion: all genuine 0/1 hats of five unit lower windows

PASS on the root synthesis. On a genuine fixed pair of internally ordered exterior sides of width six Δ≤9, assume exactly five marks have true lower window1 and all five have true upper caps 0 or 1. The sole other mark O has lower0 and any actual upper cap. For a fixed reference, the five adjacent backward probabilities have the following normalized paper bounds: all one **5/2 exactly**; m=1,2,3,4 zero hats **2−1/(2(m+2))** (11/6,15/8,19/10,23/12); all zero **at least 2**. Every case is >5/3. This is a uniform derivation; no reprise of the separate 00111 exact calculation, no finite source scans and no new scope for larger hats.

## True fixed sides, truncated tail, original W
Let X be the last actual lower label; every preceding actual lower point is forced before all marks and U along the fixed lower order, hence strips bijectively. X<O and X is incomparable with the five specials. Every U lies above a marked point and cannot lie below any marked or lower point. Denote by d the true ordinary cap and by h the actual initial run of upper labels incomparable with X, so h≤d≤4 (O has five marked incomparable peers). If actual U is longer than four, everything from the fifth upper onward is after all marked, the whole retained lower, and the first four uppers, and strips bijectively for the fixed internal U order. If U is shorter, any needed extra labels are forced terminal pads only. When a cap1 exists, y0 is genuine.

For m from 1 to 4, delete X,O only temporarily. The first six retained positions contain five specials plus y0, constrained precisely by every zero cap mark before y0. The actual first retained tail label y1 follows all five specials; this does not force X,O before y1 when their actual caps permit the contrary. True right caps in this retained word are H=g if h=0 else 6+h, and D=g if d=0 else 6+d, where g is y0's actual rank and 10 is end+1. Keep both X,O insertions with their actual weight, W(g)=HD−binom(H,2), since gaps i,j have i<H, i≤j<D with unique X,O joint-gap order. When h≥1 W is constant; if h=0<d it is gD−binom(g,2); if h=d=0 it is binom(g+1,2). It is always positive and nondecreasing on the actual g range. Fixed X→upper bridge relations therefore genuinely participate without a redraw.

## Comparison of the two regular types
Let A be a named zero-special and B a named one-special. At a fixed g, B precedes y0 with conditional probability (g−1−m)/(5−m). If it does, the relative A,B order within that front is fair (fix which named one caps are there; actual front permutations are unrestricted); if it does not, then A<B. Thus α(g)=1−(g−1−m)/(2(5−m)). In particular it is nonincreasing in g and at least 1/2. Under the unweighted retained law, temporarily ignore the other one-specials, which have the same number of labelled reinstatements for every projected order, since all six retained front labels are unconstrained with them except the fixed tail. An order of the m zeros and y0 has y0 last, and a named B has m+2 equiprobable slots among those labels. The named A's rank averages (m+1)/2; hence original old unweighted α=1/2+1/(2(m+2)). The true weighted α=E(Wα(g))/E(W) is no larger: the difference has sign of Cov(W,α(g)), nonpositive by evaluating the product of opposite-signed increments at two independent old ranks. Thus the same interval [1/2,1/2+1/(2(m+2))] holds with the full original multiplicities. No bound relies on assigning equal weights to the possible g values.

## Keeping O in the law while inserting it into the reference
The two regular types are within-type exchangeable in this whole actual block. In the O-deleted **reference** on five positions, still with all original complete-block pair marginals, centered forward bias telescopes: within a type it vanishes, zero→one has a=α−1/2, one→zero has −a. The four original backward expectations therefore sum to at least 2−a. Putting O back in the reference never decreases the backwards-hit sum on any actual whole labelled word. At an endpoint it adds a nonnegative hit. At an interior edge S→T it changes [T<S] to [O<S]+[T<O]. If [T<S]=1, both new hits cannot be 0 (that would give S<O<T); if old hit is 0 the inequality is automatic. In fact the gain is always 0 or 1. This avoids any independence assumption on O and proves the stated mixed m bound. It is equivalent to the centered triangle correction but cleaner, and uses no imagined distribution after deleting O from actual words.

If all five caps are zero, the five specials are interchangeable in the true fixed block, so their four backward expectations are exactly 2, and the same insertion inequality gives ≥2, also when there is no actual U. If all five caps are one, the first genuine upper y0 needs a true marked predecessor, which can only be O. Thus the prefix has the chain X<O<y0 and five free interchangeable B's, with every letter before y1 if there is an actual y1. Within that prefix a named B has four equally weighted placements relative to the chain (the other four B reinstate in equal true multiplicity); O occupies its middle, so P(O<B)=1/2. All pair marginals are 1/2 and every reference gives 5/2. This last claim uses X<O<y0 rather than the m>0 spine formula, which would not apply.

Only actual blocks having the stated five lower/upper windows are signed. A parent transfer must use the same literal global reference on all qualifying fixed side-order pairs and average with their true labelled masses. No physical sweep, closed counts or external edits.

## Independent exact checks

```python
"""Exact sanity check for all genuine 0/1 cutoff masks in normalized shape."""
from itertools import permutations
from functools import lru_cache
from fractions import Fraction
def run(m,h,d):
    p=[0,0,0,0,0,64,0]
    for u in range(4):
        p.append(((1<<m)-1 if u==0 else 31) | ((1<<5) if u>=d else 0) | ((1<<6) if u>=h else 0) | sum(1<<i for i in range(7,7+u)))
    n=len(p); z=(1<<n)-1
    @lru_cache(None)
    def f(s):
        if s==z:return 1
        return sum(f(s|1<<i) for i,r in enumerate(p) if not s>>i&1 and r&s==r)
    F={0:1}; H=[[0]*6 for _ in range(6)]
    for s in range(z):
        if s not in F: continue
        for j,r in enumerate(p):
            if s>>j&1 or s&r!=r: continue
            u=s|1<<j; F[u]=F.get(u,0)+F[s]
            if j<6:
                v=F[s]*f(u)
                for i in range(6):
                    if s>>i&1:H[i][j]+=v
    N=f(0)
    assert all(H[i][j]+H[j][i]==N for i in range(6) for j in range(i))
    mn=Fraction(min(sum(H[j][i] for i,j in zip(w,w[1:])) for w in permutations(range(6))),N)
    if 1<=m<=4: assert Fraction(1,2)<=Fraction(H[0][m],N)<=Fraction(1,2)+Fraction(1,2*(m+2))
    bound=Fraction(5,2) if m==0 else 2 if m==5 else 2-Fraction(1,2*(m+2))
    assert mn>=bound
    return mn
for m in range(6):
    R=[run(m,h,d) for d in range(5) for h in range(d+1) if m or (h,d)==(0,0)]
    print(m,len(R),str(min(R)))
```
