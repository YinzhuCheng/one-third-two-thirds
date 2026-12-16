# A joint twin-prefix bound with a real gate above one or both twins

Exact native stage 2 mode 0 rows: d8fd cid5/r1 (raw gate mask79; T01235467) and cid4/r3 (mask47; T01236457), and 656d cid6/r1,r2 (mask111; those two respective literal refs). True initial masks (0,0,1,1,3,7,7), exhausted 3 and 1, true unfinished pivot4. Complete original fixed unit pair transported by 5↔6 is [5<4]+[4<6], signed 1+3([5<4]−[6<4]). The gates genuinely require 5<7 in the oriented one-gate version, and both 5,6<7 in the two-gate version. This note replaces the common residual prefix minimization in the original four arguments, not their underlying literal insertions. In both forms there is one actual label 7; the distinction is whether it follows one or both twins.

## Exact literal model
Fix original exterior order E and core E+0,1,2,3; k is 2's original gap, d indicates that real3 follows release of 5/6, and H is the number of actual slots for 4 before twin release. Number actual tail positions at the common release. A,B,C,D are last slots of 4,5,6,7, including the exact number of initial zero slots; true A≤5+d, B,C≤7+d, D≤8+d (one gate) or 9+d (two gates). In one gate C≤6+d. At k>0 decrement these maxima by k. If A=0, all 4 precede twins, score pointwise 1. Otherwise hold 7 at any admissible slot b (1+d≤b≤D); each is a real pin because both twins have at least one slot when required. After splitting the slot around this held 7, real prefixes for 5,6 have lengths X=min(B,b) and Y=C+[b≤C] (one gate), or X=min(B,b), Y=min(C,b) (two gates). 4 has T=A+[b≤A] tail positions. For each actual tail rank t the lengths newly split by 4 are x=X+[t≤X], y=Y+[t≤Y], and the numbers before 4 are e=min(t,x),f=min(t,y). Exact signed count xy+3(ey−fx)+min(x,y) includes one extra true order per shared slot for 5 and6. For X≤Y this is ≥XY+min(X,Y). For X>Y, which forces b>C and Y=C, signed contributions Z_t are:
  (X+2)(Y+1)−3t(X−Y) (t≤Y);
  Y(3t−2X−1) (Y<t≤X);
  Y(X+1) (t>X).
Early-slot credit is H·Y(X+1). The normalized Z_t/[Y(X+1)] is nonincreasing in X≥Y (first-piece affine fractional slope negative, second is −2+(3t+1)/(X+1); third is 1, changing down at t=X), so one may use X's actual ceiling for each pinned count without varying any original letter.

## Common prefix inequality without checking prefix signs
An affine list increasing with step d>0 has negative-part sum determined by its initial negative count: if first =−g, and ℓ terms are retained, let r=min(ℓ,max(0,ceil(g/d))). Its total negative part is rg−dr(r−1)/2. For the first piece Z_t (decreasing), apply the same observation in reverse to its final term. Equivalently, any prefix includes at most the negative parts of its two affine segments, minus the first positive term if it is kept; every nonempty prefix does keep that term. Use this on the common true fixed Y, not a separate profile scan.

* k>0: X≤6,T≤5,H≥2. At X=6, for Y≥3 the decreasing piece ends at 3Y²−10Y+8>0 and the increasing piece starts at Y(3Y−10), so the latter can owe only its first term at Y=3, debt 3. For Y=1 the only decreasing-piece term is 1; increasing segment negative terms have initial debt 7, step 3, giving 12. For Y=2 decreasing-piece terms are nonnegative and increasing segment has initial debt 8, step 6, giving 10. In each case ≤2·7Y, so each gate layer is paid separately.
* k=0,d=0: the exact five core words 0132,0231,0312,0321,1032 have respective H=2,0,1,0,2; true mean H=1, same exterior and same retained caps. Here X≤7. At X=7 and Y≥4, decreasing end 3Y²−12Y+9≥9 and increasing start Y(3Y−12)≥0. For Y=3 the decreasing piece is nonnegative, increasing can only owe 9, less than early credit24. For Y=2 the first term 12 is retained, the decreasing tail owes at most3 and the increasing segment owes at most12+6: hence ≥16+12−21=7. Only Y=1 may owe. At X=7 first term is 0, increasing segment starts with debt9 and step3, sum18, true credit8 ⇒ debt≤10. At X=6 the first term is 1, increasing segment debt12 and H credit7 ⇒ debt≤4. At X=5 the first term is 2, increasing debt starts5 with step3 ⇒ total7, early credit6 ⇒ positive. All smaller X follow by normalized monotonicity.
* k=0,d=1: the three exact zero words 0123,0213,1023 give H=1,0,1, true mean 2/3; X≤8 and Y≥2 on the asymmetric sector (the two original zero slots are genuine). At X=8 and Y≥4, the first piece ends at 3Y²−14Y+10≥2. Second-piece start Y(3Y−14) is negative only for Y=4, where just −8 is paid by early credit24. For Y=3 first term25, decreasing tail debt5, increasing debt15+6; credit18 pays. For Y=2 decreasing piece is 12,−6, increasing segment starts with debt16 and step6, total30; H credit12 gives debt≤12 at X=8. At X=7 with Y=2 the same preceding calculation gives first12, debt3+12+6 and early credit32/3, hence +5/3. Smaller X are covered.

These inequalities apply to every nonempty genuine prefix (the stronger T range in the printed proof is not required). The difference of two cap regions is controlled by separate true early gate pins.

## Recover the actual signed gate sum (disjoint genuine pinned positions)
**One gate.** In d=0 if any negative gate layer occurs, then Y=C=1,B≥6 and b≥6. Through D≤8 debt is at most 4+2·10=24. True b=1,2,3,4 are all available. At b=1 the split gives (X,Y)=(1,2), T≥2, and early mean H=1, so reserve≥9. At b=2,3,4, (X,Y)=(b,1). The displayed affine terms give minima 8,7,5 after H credit: first terms 5,4,3 and following maximal debt 0,1,3 respectively; include H(b+1). Total≥29>24. In d=1 a negative layer has Y=C=2,X=8,b≥8. Through D≤9 debt≤24. Genuine earlier b=2 yields (X,Y)=(2,3), T≥3 and H=2/3, so credit≥88/3>24.

**Two gates.** In d=0, Y=C=1, b≥6, D≤9 ⇒ debt≤34. b=1 gives (1,1), with exact reserve 2A+8 (first split 6, other T−1 terms 2, H credit2). If A≥3 this is ≥14, and old b=2,3,4 each genuinely available give 8,7,5; sum≥34. If A≤2 all late debt pins have T=A. At X=6 the true initial terms 1 and −7 plus early credit7 are already positive for T=1 or2. At X=7 the first terms 0,−9 and early credit8 mean possible debtor only when T=2, cost1 per such layer, ≤3 total through b=9. True b=1 pays. In d=1 debt only when Y=C=2,X=8,b≥8, through D≤10 cost≤36; b=2 gives (2,2) with exact 6A+22 reserve (two split positions score12 each, others 6, early credit4), ≥40 if A≥3. If A=2 the late prefix T=2 has 12−6+12=18, hence no debt. All donor pin populations disjoint.

Source hashes d8fd key 094172e048634b24fd9d2e1c8993dc416345c5ccb830cf46f2942f05fabfab4c / whole alias 180632b745303b56da1d9ae8f3c21ebde2dbe73604a594aeb1fcc094b5229afc; 656d ccd4f318b71b23e437908945d99cb123a24eaf95d62a2ad0349135731cba68bb / 0f4519a18d10884395640c5567a6dbe889ccee9acce64b93766322587b418f31. Both old unclassified. For the preceding exact native literal model see the original archived d8fd and 656d proofs, but no table from either is used here. Do not apply to a different bank with an equal initial mask.

## Phase 3, mode 0: two complete r2 entries with a common three-term bank

### Exact head, actual law, and fixed score

Use the physical order \(H_m=(a,b,u,v,W,R,S,T,z)\), with complete head masks
\[
 (0,0,1,1,3,7,7,39,m),\qquad m\in\{9,13\}.
\]
In particular \(D(T)=\{a,b,u,R\}\), \(D(W)=\{a,b\}\), and \(z\) waits for \(a,v\), as well as \(u\) in \(H_{13}\). The head is a true lower ideal. Fix an actual complete exterior word \(E\), and use \(h_i\) for the number of its letters before the first true exterior successor of \(i\) (the whole length if absent). The claim is
\[
 h_v=0,\quad h_z\le4
 \quad\Longrightarrow\quad
 \delta_E(WR)+\delta_E(SW)+\delta_E(zS)>0,\qquad
 \delta_E(ij)=3N_E(i\prec j)-N_E.
\]
No other degree cap is used. In the native two entries \(P\setminus\uparrow a=\{b\}\), hence \(h_a=0\). In phase 3 the fixed label 3 is exhausted from the preceding phase: every legal first exterior label must wait for \(v\). The present unfinished pivot is label 1, \(b\), which is not asserted to have cap zero. Thus \(h_v=0\) on every actual exterior word. Also \(z\) has six incomparable core labels in \(H_9\), five in \(H_{13}\), so D9 gives respectively \(h_z\le3,4\). The sharper, purely mathematical hypothesis \(h_z\le4\) allows degree ten at \(z\) in \(H_9\).

Work in units \(Q_A/3\). Per word the score is
\[
 [W\prec R]+[z\prec S\prec W]-[W\prec S\prec z].
\]
Its sole negative order is \(R\prec W\prec S\prec z\). Truncating \(S\) at \(z\)'s cap, \(W\) at the new \(S\) cap, and \(R\) at the new \(W\) cap only discards nonnegative words. Moreover a \(W\) before the later of \(b,u\) hits \(WR\), and an early \(z\) hits \(zS\). We may discard these except for the specified early-\(W\) donors below.

### Work at a true exterior gap, not an absolute rank

Cut at the later of \(b,u\), denoted \(m_0\). Group the cut using its **gap in the original exterior word**, not its absolute rank or the identity of the later mark. Different legal prefixes in the same exterior gap can have different lengths. For the remaining \(R,W,S,z\), their suffix gap lengths, including the first available gap, satisfy
\[
 1\le p\le q\le r\le d.
\]
Empty intervals cannot contain the negative order and need no donor. In a nonempty potentially negative group, split on the original exterior gap of \(T\). If \(T\) is in the first \(p\) suffix gaps, retain \(R<T\) with common cap \(p\); both true orders of unrelated labels in one gap are retained, but \(R,T\) have only their forced order. Call this \(k=2\). If \(T\) is strictly later, fix its **original exterior gap**, include its single position among exterior labels in the new exterior word, and keep all actual interleavings around it in that gap. Then \(R\) is already before \(T\); call it \(k=1\). Splitting that gap adds at most one allowed gap to any other mark. In both cases
\[
 d\le7-k.
 \tag{1}
\]
The late \(T\) cap may be arbitrarily large; each admissible late \(T\) gap is handled on its own.

Let \(C\) be the restricted suffix score when \(v\) is already in the prefix and all four marks are remaining. Let \(L\) be the score when \(v\) is restored in the first suffix gap with \(v\prec z\). Let \(E_*\) be the donor score with \(W,v\) already placed but with the same remaining caps for \(R,T,S,z\). For cut gaps later than zero, \(h_v=0\) forces \(v\) to be in the prefix; only \(C\) is needed. When \(b,u\) both occupy original gap zero the early root words \(abu,bau,aub\) give \(2,1,2\) admissible earlier positions for \(v\), respectively, and one remaining \(v\)-case per word. These give \(5C+3L\) with the same actual suffix constraints. The five additional prefixes
\[
 abvW,\quad abWv,\quad avbW,\quad bavW,\quad baWv
\]
are taken before \(u\) in the original gap zero. They then restore \(u\) before starting the same suffix problem. Since \(W\) waits only for \(a,b\) and \(v\) only for \(a\), all are legal and disjoint from the preceding \(C,L\) words. On these donors the remaining score is \([z\prec S]\). Their five contributions give \(5E_*\); there is no use of these same words in a different exterior gap. For \(m=9\), the lack of the predecessor \(u\) for \(z\) only adds discarded nonnegative early \(z\) words. We need only
\[
 C>0,\qquad 4C+3L+5E_*>0.
 \tag{2}
\]
This leaves one copy of \(C\) unused. The all-first-gap head is legal and ensures some strict group even for a short or empty exterior.

### Three exact suffix formulas

Put \(x=p+k,\ y=q+k,\ s=r+k,\ D=d+k\), so \(k+1\le x\le y\le s\le D\le7\). Define
\[
 B=\binom{p+k-1}{k},\quad
 \beta=\frac{x}{p},\quad \lambda=\frac{x+1}{p+1},\quad \eta=\frac{x+2}{p+2},
 \qquad
 A_i=\frac{(x+i)(s+1+i)}{k+1}
      +\frac{(y+i)(y+1+i)}2-(y+i)(s+1+i).
\]
The exact original count identities are
\[
 \frac{C}{B}=(D+2)A_0+\frac{y(s+1)(s+2)}2,\qquad
 \frac{E_*}{B}=\frac{s(s+1)}2,
 \tag{3}
\]
\[
 \frac{L}{B\beta}
  =(D+3)A_1+\frac{(y+1)(s+2)(s+3)}2
  -\lambda\left(\frac{(x+2)(s+3)}{k+1}+\frac{(y+2)(y+3)}2\right)
  +\lambda\eta(y+3).
 \tag{4}
\]

For a derivation with actual same-gap orders, denote the ordered exterior bound coordinates of gaps \(p,q,r,d\) by \(X,Y,Z,F\), with \(A\) the coordinate of the first gap's right endpoint. A bound at the end of the suffix is represented by the constant right endpoint 1. The \(R\) chain has conditional volume \(X^k/k!\) and its first point has mean \(X/(k+1)\). Direct integration of the three score events gives respectively
\[
 \begin{array}{ll}
 C:\ &\displaystyle \frac{X^k}{k!}\left(\frac{XZF}{k+1}+Y\left(\frac{YF}{2}+\frac{Z^2}{2}-ZF\right)\right),\\[3pt]
 L:\ &\displaystyle \frac{X^k}{k!}
  \left[\left(AF-\frac{A^2}{2}\right)\left(\frac{XZ}{k+1}+\frac{Y^2}{2}-YZ\right)
   +Y\left(\frac{AZ^2}{2}-\frac{A^2Z}{2}+\frac{A^3}{6}\right)\right],\\[3pt]
 E_*:\ &\displaystyle \frac{X^k Z^2}{2k!}.
 \end{array}
\]
In the second line \(v\) is integrated over \((0,A)\) and \(z\) waits for \(v\). To recover raw counts, for \(n\) exterior coordinates the moment of a product of \(\ell\) order coordinates with sorted indices \(i_1\le\cdots\le i_\ell\) is \(\prod_{j=1}^{\ell}(i_j+j-1)/(n+1)^{\overline\ell}\); allow the virtual index \(n+1\) for the constant endpoint. This follows from the ordered-simplex integral. Multiply by \((n+\ell)!/n!\) in **each** line with its own \(\ell\), converting back to the number of original completions. These factors cancel that line's denominator, yielding (3)–(4). In particular the different powers of the first-gap endpoint produce \(\beta,\beta\lambda,\beta\lambda\eta\); they cannot be replaced by one common normalization. This calculation counts every possible same-gap precedence by its original simplex volume.

### Positivity without a multidimensional sign check

Since \(x\le y\le s\) and \(k\ge1\), \(A_0,A_1\le0\). Taking \(D=7\) gives a lower bound in (3)–(4). Using \(x/(k+1)\ge1\) in (3) gives \(C/B\ge C_0\) with
\[
 2C_0=9y^2-(15s+7-s^2)y+18(s+1)>0.
\]
Indeed \(15s+7-s^2\le5s+32\), and \((5s+32)^2<648(s+1)\) for \(2\le s\le7\) by convexity and the two endpoint values. This proves \(C>0\).

For (4) set \(B_2=(x+2)(s+3)/(k+1)+(y+2)(y+3)/2\), so \(B_2\ge3(y+3)\). Since \(1\le\lambda\le2\) and \(\eta\ge1+\tfrac23(\lambda-1)\), we have \(\lambda\eta\ge3\lambda-\tfrac83\), by \(\tfrac23(\lambda-2)^2\ge0\). Thus the last two terms in (4) have lower bound \(-2B_2+\tfrac{10}{3}(y+3)\). The terms still depending on \(p,k\) are
\[
 10\frac{x+1}{k+1}(s+2)-2\frac{x+2}{k+1}(s+3)
 =(8s+14)+\frac{(8s+14)p-2(s+3)}{k+1}.
\]
This is smallest at \(p=1,k=2\). The resulting bound for \(L/(B\beta)\) is
\[
 \begin{split}
 L_0={}&10\left[\tfrac43(s+2)+\tfrac12(y+1)(y+2)-(y+1)(s+2)\right]\\
 &+\tfrac12(y+1)(s+2)(s+3)
  -2\left[\tfrac53(s+3)+\tfrac12(y+2)(y+3)\right]+\tfrac{10}3(y+3).
 \end{split}
\]
If \(L_0\ge0\), (2) follows immediately. Otherwise \(\beta\le3\), and the lower bound for \((4C+3L+5E_*)/B\) is
\[
 4C_0+9L_0+\tfrac52s(s+1)
 =54y^2+\tfrac12(13s^2-195s-94)y+7s^2+61s+159.
\]
For \(y\ge4\) this is increasing by at least \(486-411>0\) in each step. At \(y=2,3,4\) the polynomials in \(s\) are
\[
 20s^2-134s+281,\quad
 \tfrac{53}2(s-4)(s-5)+7(s-4)+2,\quad
 33s^2-329s+835.
\]
The first and third have negative discriminant. The middle is positive for integer \(s\ge4\) and is 48 at \(s=3\). This proves (2). Summing every original exterior word with its actual number of completions proves the fixed original score, not a mixture of prices.

### Source and exact checks

The two original references are phase 3/mode 0, cid2/r2 and cid3/r2 in each width, with respective \(m=9,13\). Their sole original alias is \(\mathtt{012354687}\); the roles \((a,b,u,v,W,R,S,T,z)\) occupy these zero-based positions in that literal, not its digit labels: \((0,1,2,3,5,4,6,8,7)\). In the source labeling, the complete masks of the two rows are \((0,0,1,1,7,3,7,9,23)\) and \((0,0,1,1,7,3,7,13,23)\). Both use the same original three unit reverse directions \(WR,SW,zS\), with no price change. These two rows are not the r4 references. The frozen original phase routing is in the 085 source's `independent/PROOF.md`, lines 3, 5, 7, 11, 13, 15; in this branch `fixed[3]` exhausts label 3 and the pivot is 1. The pre-replacement width reconciliation was independently bound at commit `4f60833a87c3d7657c6f79179d7ae42b29aceb2d` (width-four blob `427c7d7b333ecb93b75ac670a0018f6b16851dc8`, width-five blob `f751d18655d1e843aa26fd232fca4dcc6becf3b5`). This section makes no grade change.

The necessity of keeping \(T\)'s real insertion weights can be seen in \(H_{13}\) with four exterior chain masks \((191,703,1791,3839)\) or \((47,703,1791,3839)\). The full original scores are 312 (3,086 words) and 1,077 (7,024 words). In the subset with \(T\prec W,S,z\), the original scores are instead \(-615\) on 494 words and \(-981\) on 1,102. These are true D9 examples of widths four and five. If the first model is extended by one more true exterior mask 7935, then \(h_z=5\), \(Z=3489\), \(N(ba)=1092\), and hits for \(WR,SW,zS\) are \(1497,1032,956\); its full score is \(-12\). Only \(z\) has incomparable degree ten in this width-four \(H_{13}\) model. It is a boundary for the actual cap, not a statement that degree ten at \(z\) fails in \(H_9\).

## Phase 3, mode 0: two complete r4 entries with a fixed two-comparison price

Use the same actual head \(H_m\) and cutoff convention as above, now with the fixed pairs \(W\prec z\) and \(z\prec R\). For each complete real exterior word,
\[
 h_v=0,\quad h_W\le3
 \quad\Longrightarrow\quad
 2\delta_E(Wz)+\delta_E(zR)>0.
 \tag{9}
\]
Indeed \(W\) is incomparable with six head points, so D9 implies the stated cap. The theorem itself does not constrain any other degree. Its original-word score, after dividing by 3, is \(2[W\prec z]+[z\prec R]-1\).

### Count exactly after the actual \(W\) cutoff

Let \(k=h_W\), and cut immediately before the next exterior label after gap \(k\), or at the end if none. Fix the actual head set before the cut and the complete suffix. The head points \(a,b,v,W\) are in the prefix. A late \(z\) gives strict positivity word by word; an early \(z\) with late \(R\) is nonnegative word by word. Thus only \(z,R\) both in the prefix require analysis. Then \(u\) also lies there. Remove \(v,W,z\), keeping the original prefix skeleton and the true positions of \(S,T\) if present. Let \(r\) be the actual exterior gap of \(R\); if \(h_z<r\), all reconstructions are nonnegative.

For \(h_z\ge r\), first restore \(v\) in gap zero after \(a\). Let \(A\) be the number of allowed positions for \(W\) before \(R\), and \(B\) the number after \(R\), both after \(a,b\) and within the cutoff. Inserting \(z\) in the \(j\)-th position after \(R\) creates exactly \(A+B+1\) placements of \(W\), of which \(A+j\) have \(W\prec z\); the extra one comes from the second real traversal of the split position. The score for that \(z\)-position is \(A-B+2j-1\). If \(v\prec R\), then \(z\) can be placed immediately before \(R\), for \(2A\); any other earlier \(z\)-placement contributes nonnegatively. The later \(z\)-positions form an initial interval, whose length-\(l\) sum is \(l(A-B+l)\). Thus this \(v\)-placement contributes at least
\[
 F(A,B)=2A-\left\lfloor\frac{(B-A)_+^2}{4}\right\rfloor.
\]
If \(v\succ R\) is the \(p\)-th post-\(R\) position in the skeleton, \(z\) starts at post-\(R\) position \(p+1\) after restoring \(v\); a corresponding lower bound is
\[
 G_p(A,B)=-\left\lfloor\frac{(B-A-2p)_+^2}{4}\right\rfloor.
\]
These are the minima of the two quadratic partial sums. All counted \(z\) positions are already after \(u\), so both \(D(z)=\{a,v\}\) and \(D(z)=\{a,u,v\}\) are legitimate. In particular no assumption on the order of unrelated labels sharing the \(R\) gap is being made.

### The only deficits and their disjoint payments

Let \(A_0\) be the number of valid \(W\)-positions before \(R\) in the skeleton before \(v\) was restored. Always \(A_0\ge1\). For early \(v\), \(A\ge A_0\) and \(B\le6-r\), from at most \(3-r\) exterior labels, two possible \(S,T\) and the terminal position. For late \(v\) necessarily \(r=0\), \(A=A_0\), and \(B\le7\). If \(A_0\ge2\), every early \(v\) placement has \(F\ge0\); when \(r=0\), the placement immediately before \(R\) gives \(A\ge3\) and \(F\ge4\). Late \(v\) placements together cost at most 2 (only \(p=1\) can cost, using \(G_1(2,7)=-2\)). If \(A_0=1,r\ge2\), there is no late \(v\), and \(F(1,4)=0\) is enough. Thus a deficit requires \(A_0=1\) and \(r=0,1\), which forces \(b\) to be placed immediately before \(R\), after \(u\). Indeed \(a<u<R\), so if \(b\) were before \(u\) there would be at least two legal \(W\)-positions before \(R\); no other mark or exterior label can lie between this \(b,R\).

* **\(r=1\).** There are at most two early \(v\) placements (only \(a,u\) could precede the first exterior label before the adjacent \(b,R\)). Each can lose at most \(2\) by \(F(1,5)\). Move \(b\) to before \(a\) in the same skeleton. It is a true minimum, and moving it earlier preserves every constraint. The receiver has \(A_0\ge3\) and some \(F(3,5)=5\), so pays the debt with at least one left over. Each receiver has at most one preimage by reinserting \(b\) immediately before the same \(R\). This receiver still has \(r=1\).
* **\(r=0\).** The negative candidate starts \(a,u,b,R\). Its three early \(v\)-placements have \(A=1,1,2\); using \(B=6\) their total is at least \(-8\). Late \(v\) can cost at most \(4+1\), by \(G_1(1,7),G_2(1,7)\). Move to the two separate donor skeletons starting \(b,a,u,R\) and \(a,b,u,R\) with the same remainder. Each has two early-\(v\) placements giving \(F(3,6)=4\) each, and loses at most 2 on late \(v\). The two donors total at least 12, while the original debt is at most 13. The residual debt of one requires both \(S,T\) in the fixed prefix: if either is missing, the early bound is \(B\le5\) and the late \(B\le6\), giving a total debt at most \(4\). The donors have unique inverse within the corresponding \(r=0\) class by reading the unchanged order after \(R\); no donor here has \(S\prec R\).

In a fixed prefix-set/exterior/suffix group with both \(S,T\) present, there are at most \(2\binom{k+2}{2}\le20\) negative skeletons at \(r=0\), since after \(a,u,b,R\) only \(S,T\) and the \(k\) exterior labels are left. A distinct genuine common donor is \(b,a,u,S,R,T\) entirely in gap zero, with the exterior order unchanged. Here the condition \(R<T\) holds and \(S\) precedes \(R\), so it cannot be an individual receiver above. It has three early \(v\) placements giving \(A=4,B\le5\), each of score at least 8, and no negative late \(v\) bound. This gives \(24-20>0\). The groups with a true suffix containing \(S\) or \(T\) paid already without using this donor. All moves and all payments are within the same original exterior word.

For strictness even when there was no debt, keep the separate all-first-gap skeleton \(a,b,u,S,R,T\) unused until the end. It is neither of the individual receivers (which have \(R\) before any \(S\) in the \(r=0\) case, or \(r=1\)), nor the common donor with \(b\) before \(a\). In it \(A_0\ge3\), there are three early \(v\)-positions with \(A=4,B\le5\), and any late terms have nonnegative bounds. At least 24 score units therefore remain separately available. This proves (9) without using the historical cutoff sign checks or a sum of conditionally normalized scores.

### Original rows and concrete bounds

The original phase 3/mode 0 rows are cid2/r4 and cid3/r4 in both widths. Their sole alias is \(\mathtt{012358467}\); the roles \((a,b,u,v,W,R,S,T,z)\) occupy these zero-based positions in that literal, not its digit labels: \((0,1,2,3,6,4,7,8,5)\). Complete source masks are \((0,0,1,1,7,9,3,7,23)\) and \((0,0,1,1,7,13,3,7,23)\). Both literals have \(R\prec z\prec W\), so the price in (9) tests the same two genuine reverse directions in both. The original price is **1:1 for cid2/r4**, so this is a fixed comparison-price replacement, not a proof of that equal-weight score; cid3/r4 already has the \(2:1\) price. Neither r2 row is included in this pair. The genuine phase-3 ingress and the independently frozen pre-replacement width source are the ones cited above; in particular \(h_b\le h_W\) but need not be zero. No grade changes in this note.

For example, the genuine \(H_{13}\) D9 exterior chain with masks \((175,943,1967,4031)\) has \(Z=3838\), \(N(ba)=1117\), and hits \(N(Wz),N(zR)=(1822,709)\): its full equal-weight score is \(-83\). The contrast is between prices, not between realizability and a formal parameter box. Without the cap \(h_W\le3\), even one common two-term price need not exist. The mask chains \((303,943,1967,4015)\) and \((303,815,1967,4015)\) each have only \(W\) exceeding D9, with \(\nu(W)=10\), and centered pairs \((\delta(Wz),\delta(zR))=(5,-16),(-244,608)\), respectively. For a nonnegative fixed price with the second coefficient nonzero these require first-to-second ratio at least \(16/5\) and at most \(152/61\); a zero second coefficient also fails on the latter. These violate an enlargement of the two-comparison method, not the existence of a balanced pair.
