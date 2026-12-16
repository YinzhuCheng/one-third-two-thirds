# Paper replacement for the eight mode-0 cid5/cid6 continuations

This argument keeps one fixed score \(Y=\delta(WR)+\delta(SW)\) on the same eight exact original keys, with the same full continuation hypotheses as the [frozen finite proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/dc9719c233873695fd5e461867ad69dabcb3eb52/research/d9/D9_LATER_PHASE_CID5_6_COMMON_SCORE_FINITE_2026-12-16.md). The two halves below are the signed first-gap difference proof and later-gap two-label insertion proof. They replace the 408 first-gap values, 49 first-gap combinations, and 245 later-gap tests. Only fixed small-head arithmetic and explicit polynomial inequalities remain. No rank/profile scan is used.

## 1. Exact original domain and partition

The nine marked points form a true lower ideal. Physical order \((a,b,u,v,W,R,S,T,z)\) has masks \((0,0,1,1,3,7,7,p,m)\), with \(p=39\) in phase 4 and \(p=55\) in phase 6, and \(m=79\) at cid5 and \(m=111\) at cid6. Both modes are 0 and both references \(012354678,012354687\) have \(R\prec W\prec S\); \(WR,SW\) are the same fixed true inverses. Four of the eight original scores already equal \(Y\); for the other four this is a fixed replacement. For source re-indexing the two fixed-position vectors are \((0,1,2,3,5,4,6,7)\), \((0,1,2,3,5,4,6,8)\) and the normalized mask prefix is \((0,0,1,1,7,3,7)\). The remaining two masks are:

| Phase, cid | r1 | r2 |
| --- | --- | --- |
| 4,5 | (23,79) | (79,23) |
| 4,6 | (23,95) | (95,23) |
| 6,5 | (55,79) | (79,55) |
| 6,6 | (55,95) | (95,55) |

These eight single-alias keys have tagged/full-source SHA-256 `d3d10d8c1980148c90a6f2894ab82e690ee3a51d188a2d22b49975ec4f3ca5ad` and `59b671a5f62383d270bc60206fa7981183fb13b7911bd360e2a386eaa0436902`, reconstructed from the original packet and source named in the finite proof.

Fix a complete actual exterior word \(E\). \(H_x\) counts the exterior letters before the first actual exterior successor of \(x\), or the exterior length if none. The original true entrance implies \(H_a=H_b=H_v=0\) (the actual exhausted pivots are \(v,b\), **not** \(W\)). The D9 caps give \(H_S\le5\) and \(H_z\le7\). In phase 4, \(H_W\le3,H_T\le5\); in phase 6, \(W<T\) and \(H_W\le4,H_T\le6\). In both heads \(T\) truly waits for \(R\). Neither \(W\) nor \(T\) is comparable with \(z\), and \(S<z\) in both heads. Only \(m=111\) has \(R<z\).

Put \(z\) at any actual original exterior gap \(0\le j\le H_z\), making it one more distinguished item in \(E^+\). Any remaining \(x<z\) has new deadline \(k_x=\min(H_x,j)\); otherwise its deadline is \(H_x+[j\le H_x]\). Here \(k_S\le\min(5,j)\). This construction is a bijection after retaining all same-gap label orders. Split by the actual gap \(r\) of \(R\) in \(E^+\). The per-word score \(3[W\prec R]+3[S\prec W]-2\) is negative exactly in the order \(R\prec W\prec S\).

## 2. Later gap \(r\ge1\): insert \(T\), then two actual windows

If \(k_W<r\) or \(k_S<r\), every word in this part is positive. Otherwise fix the \(E^+\)-gap of \(T\), which is after \(R\) in the extension, and keep the base \(a,b,u,v,R\). After \(R\), \(W,S\) use initial segments of the same sequence of atom slots; write their lengths \(x,y\). Truncate \(W\)'s segment just before \(T\) if \(p=55\). There is always a first such slot immediately after \(R\) (before \(T\) on a shared gap). Their widths do not depend on the placement of \(u\) in the base. The slot at \(T\) adds at most one to the exterior gaps already allowed, so \(1\le y\le k_S-r+2\le6\). When \(z\) precedes \(R\) in the 79 head, \(S\) already precedes \(R\) and only the harmless case applies.

The full both-late count is \(xy+\min(x,y)\); the number with \(S\prec W\) is \(\sum_{i=1}^x\min(i,y)\), since a common slot has two actual orders and only one hits. Thus the signed both-late score is
\[
 f(x,y)=
 \begin{cases}
 (3x^2-x)/2-2xy,&x\le y,\\
 xy-(3y^2+y)/2,&x\ge y .
 \end{cases}
\]
If only \(W\) is early, place it right before the first exterior item or right before \(R\), respecting \(a,b\); these are different since \(r\ge1\), and \(S\)'s \(y\) late positions score 1 each. If only \(S\) is early, put it right before \(R\), after \(u\); it scores 1 per late \(W\) slot. If both are early, put \(S\) right before \(R\), and \(W\) just before the first exterior item, immediately before \(S\), or just between \(S\) and \(R\); the scores are \(1,1,4\). Even at \(r=1\) the first placement is separated by the exterior item. This disjoint part gives \(f+2y+x+6\); all remaining early words are positive.

If the base \(u\) occurs before the last exterior item preceding \(R\), insert \(S\) right before that item instead. This uses the other side of that item from both previous \(S\)-early groups. It adds the \(x\) late-\(W\) placements, and the three mutually distinct positions for \(W\) on either side of \(S\) in that gap or just before \(R\) in the next gap, for \(1+4+4\); retain only \(x+7\). At least \(5/8\) of the base completions have this earlier \(u\): putting \(a,b,u,v\) all in the first gap gives eight orders (keep just five), while if \(u\) is after that last exterior item but before \(R\), there is one \(u\)-slot and only the three orders of \(a,b,v\) with \(a<v\). All these counts fix the true exterior and the chosen \(R,T\) gaps. Thus eight times the signed sum per base completion on average is bounded below by
\[
 8(f+2y+x+6)+5(x+7).
\]
When \(x\le y\) the \(y\)-coefficient is \(16(1-x)\le0\); use \(y=6\) to get \(12x^2-87x+179>0\) (discriminant \(-1023\)). When \(x\ge y\), \(f+2y+x+6\) increases with \(x\) and at \(x=y\) is \(6+(5y-y^2)/2\ge3\). This proves strict positivity in all nonempty later groups without the late finite tests.

## 3. First gap \(r=0\): exact fixed-head sums

Now \(a,b,u,v,R\) all lie in gap zero of \(E^+\). Write \(F_p(w,s,t)\) for this head score with deadlines \(w,s,t\) for \(W,S,T\); indices \(4,6\) refer to phases. These are induced deadlines, so \(w\le4/5\), \(s\le5\), \(t\le6/7\), with \(w\le t\) in phase 6.

For clarity, the fixed coefficients from the head alone can be computed as follows. For each listed nonzero-gap suffix, put the remaining labels in gap zero. Start with the eleven base words: take \(abu,bau,aub\) and append \(R\), then insert \(v\) after \(a\) (including after \(R\)); this gives \(4+3+4=11\). In each such word insert the remaining early \(W,S,T\) in slots after \(a,b\), \(u\), \(R\), respectively. If both are early also impose \(W<T\) in phase 6. For two early labels in a common slot sum both real orders if legal. Add \(3[WR]+3[SW]-2\) for the result with the indicated suffix; this gives the following fixed coefficients (blank means no legal prefix/suffix).

| Late label order | phase 4 | phase 6 |
| --- | ---: | ---: |
| empty | 159 | 139 |
| \(W,S,T\) one label, respectively | \(51,-40,124\) | \(\text{blank},-6,124\) |
| \(ST,TS\) | \(-5,-5\) | \(-5,-5\) |
| \(SW,WS\) | \(14,-28\) | blank |
| \(WT,TW\) | \(28,28\) | \(28,\text{blank}\) |
| \(STW,SWT,TSW\) | \(11,11,11\) | \(\text{blank},11,\text{blank}\) |
| \(TWS,WST,WTS\) | \(-22,-22,-22\) | \(\text{blank},-22,-22\) |

For example \(ST,TS\) leave \(W\) in gap zero; 23 possibilities have \(W\prec R\) and 14 have \(R\prec W\), giving \(23-28=-5\). When all three are late, each legal late order comes from all eleven base words. The table only computes fixed naked-head coefficients; it is not a test over deadlines. Each suffix runs through all weakly increasing real positive gap numbers allowed by its label deadlines.

Let \(C(w,k)=w-3k+1\) for \(k\le w\), and \(C(w,k)=-2w\) otherwise. This is the signed sum when \(S\) is assigned the new gap \(k\) and \(W\) runs through its \(w\) positive gaps: the same-gap \(WS,SW\) sum to \(-1\). Let \(D(w,s)=\sum_{k\le s}C(w,k)\); it is \(-2ws+(3w^2-w)/2\) for \(w\le s\), and \(ws-(3s^2+s)/2\) otherwise. Summing the table gives
\[
\begin{split}
F_4(w,0,t)&=159+51w+124t+28(wt+\min(w,t)),\\
F_6(w,0,t)&=139+124t+28(wt-w(w-1)/2).
\end{split}
\]
For an added \(S\)-gap \(k\) write \(t_* = t+[k\le t]\). The increments are
\[
\begin{split}
\Delta_s F_4&=-40-5t_*+(14+11t_*)C(w,k)+11C(\min(w,t),k),\\
\Delta_s F_6&=-6-5t_*+11\left(\sum_{i=1}^{w}(t-i+1)c(i,k)
                       -2\min(w,k)[k\le t]\right),
\end{split}
\]
with \(c(i,k)=-2,-1,1\) for \(i<k,i=k,i>k\), respectively. For phase 4, the free \(T\) has \(t_* \) atom slots after fixing \(S\); the last \(C\) term accounts for an extra slot from a same-gap \(W,T\). In phase 6 \(W<T\); its allowed \(t-i+1\) placements must be retained, including the extra same-gap \(T\) positions associated with \(W<S\), which yield the final correction. These are exact suffix sums of the displayed naked-head coefficients. For \(k\ge2\), \(C(w,k)\le0\) throughout the allowed \(w\), and
\(\sum_i(t-i+1)c(i,k)=(t-w)C(w,k)+\sum_{i=1}^w C(i,k)\le0\) in phase 6. Thus \(F_p\) strictly decreases as \(s\) increases from 1 through 5. It suffices to bound \(s=3\) for the early layers and \(s=5\) for the negative part. The \(s=0\) formulas are already positive.

### 3a. The first four \(z\)-positions

Adding \(T\)'s \(l\)-th positive gap contributes in phase 4
\[
 124+28w-5s+11D(w,s)
  +[l\le w](28+11 C'_s(l))
  +[l\le s](-5+11C(w,l)),
\]
where \(C'_s(l)=3l-2s-2\) for \(l\le s\) and is \(s\) otherwise. The two bracket terms are the new same-gap orders with \(W\) and \(S\). For \(s=3,w\le3\), the initial score at \(t=0\) is \(39-40w+21w^2\ge20\) on the integer range; for \(w=4\) it is 201. The two possibly negative-bracket regions give \(55-(65/2)w+(33/2)w^2\) and \(104-(131/2)w+(33/2)w^2\); both are strictly positive, as is the base region. At \(w=4\) the increment is at least 178.

For phase 6 and \(t>w\), increasing \(t\) gives the increment
\[
 124+28w-5s+11D(w,s)-(5+22w)[t\le s].
\]
This follows from the \(T\) suffixes with \(W<T\), in particular the paired same-gap \(S,T\) term when \(t\le s\). On \(t=w\le s\), summing the \(S\)-increments gives
\[
 F_6(w,s,w)=139-6s+(119-5s)w+(6+11w-22s)\frac{w(w+1)}2.
\]
One way to see this is to use \(\sum_{k=1}^s c(i,k)=3i-2s-2\) for \(i\le w\le s\), then sum the linear weights \(w-i+1\). For \(w>s\), increasing \(w,t\) simultaneously along the diagonal gives \(124+28w-5s+11D(w,s)\): first add the \(T\) gap at fixed \(w-1\), then let \(W\) use that same gap in the order \(WT\), adding \(28+11s\). At \(s=3,w\le3\) the diagonal is \(121+(w/2)(11w^2-49w+148)\ge121\). For \(w=4,5\) the diagonal increments are positive, and the off-diagonal \(t>w\) increments are positive too. In particular when \(w<t\le3\) their lower bound is \(104-(131/2)w+(33/2)w^2>0\); for \(t>3\) omit the subtracted term. Hence both phases have \(F_p(w,s,t)>0\) for \(s\le3\). When \(H_z\le3\) this pays every actual \(j\) separately; no nonexistent \(j=1\) is used.

### 3b. When \(H_z\ge4\), pay the late layers from the real first two

Now write \(w=H_W,t=H_T\) for the **original** deadlines in this paragraph. The first two real \(z\)-positions exist. For \(j\ge4\) there are at most four layers, and \(s=5\) is a common lower-bound replacement by the monotonicity above.

**Phase 4.** For \(j\ge4\) the \(W\)-deadline is still \(w\le3\). In \(F_4(w,5,0)\) the initial value is \(d_0=-41-96w+21w^2\). The three \(T\)-increment regions \(l\le w,\ w<l\le5,\ l>5\) are
\[
 1-\tfrac{153}{2}w+\tfrac{33}{2}w^2,\quad
 94-\tfrac{219}{2}w+\tfrac{33}{2}w^2,\quad
 99-\tfrac{175}{2}w+\tfrac{33}{2}w^2 .
\]
On the four fixed possible integer values of \(w\) they are all at least \(-86\), at least \(-59\) if \(w=1\), and nonnegative if \(w=0\). Thus for \(w\ge1\) a late layer is at least \(d_0-B(t+[t\ge4])\), with \(B=59\) or \(86\) respectively. Put \(n=w+1\); the true \(j=0,1\) layers score at least
\[
 311+79n+(124+28n)t,\qquad
 91+65n+(97+39n)(t+1)[t\ge1].
\]
Indeed at \(j=0\) use \(F_4(n,0,t+1)\) with \(\min(n,t+1)\ge1\). At \(j=1\) the induced cutoffs are \(n,s,t+[t\ge1]\) with \(s\in\{0,1\}\); use the displayed \(s=0\) formula and the \(k=1\) increment. For \(t'\ge1\), the formula at \(s=1\) has constant term \(42+76n+39\min(n,t')\ge91+65n\); at \(s=0\) the difference from that bound is \(68-14n+(27-11n)t'+28\min(n,t')\ge0\) for \(2\le n\le4,1\le t'\le6\), directly on the two affine pieces \(t'\le n\), \(t'\ge n\). When \(t'=0\) it is immediate from the formulas.

At \(t=0\), the total lower bound is \(382-240w+84w^2\ge226\) for integer \(1\le w\le3\). For \(t\ge1\) the change from that bound is at least \((221+67n-4B)t+97+39n-4B[t\ge4]\), which is positive: the coefficients of \(t\) are at least 119 if \(n=2\), or 78 if \(n\ge3\), and for the subtracted case \(t\ge4\) these more than pay the constant. For \(w=0\), the first two contributions are at least \(390,119\) and each late layer is at least \(-41\), giving at least 345. No position-specific sign table is needed.

**Phase 6.** On the induced \(s=5\) domain the diagonal \(F_6(w,5,w)\) is at least \(-156\): for \(q=w-5\le0\) its formula is \(-156-(21/2)q+(36+(11/2)q)q^2\), and \(-5\le q\le0\). For \(w\le t\le5\) the \(t\)-increments are constant off the diagonal, and the endpoint \(t=5\) is at least \(-207\). Indeed for the integer \(x=w-3\in[-3,2]\) it is \(-207-(47/2)x+(93/2-11x)x^2\), with \(93/2-11x\ge49/2\). For \(t>5\) at most two increments remain, bounded below by \(-18\) from \(99-(175/2)w+(33/2)w^2\). Hence all late layers are at least \(-243\).

Return to the true original \(w,t\). If \(w=0,1\), \(j\ge4\) does not increase \(w\); those \(s=5\) scores are nonnegative by the diagonal and increment formulas at these two \(w\)'s. If \(w=t=2\), each late layer has \(F_6(2,5,2)=51>0\). In both cases the \(j=0,1\) layers are at least \(291,133\): the first follows from \(F_6(w+1,0,t+1)\) with \(t+1\ge w+1\ge1\); the second from the minimum of the \(s=0,1\) formulas on \(0\le w'\le t'\) over these induced bounds. More explicitly \(F_6(w',0,t')\ge139\), and
\[
 F_6(w',1,t')=106+(97+39w')t'-\tfrac{39}{2}w'(w'-1)
\quad(w'\ge1,\,t'\ge w'),
\]
which is at least 133; for \(w'=0\), \(F_6(0,1,t')=133+119t'-5[t'\ge1]\ge133\). These follow by applying the first \(S\)-increment above. Thus 424 is a bound for this **two-hole/combined** step, not every raw first-gap group.

Otherwise \(w\ge2,t\ge3\); \(j=0,1\) have induced \(w'\ge3,t'\ge4\). Their respective lower bounds are \(F_6(3,0,4)=887\) and \(F_6(3,1,4)=845\). For \(t'\ge w'\) both formulas increase with \(t'\) and do not decrease when \(w'\) increases; at the lower corner the \(s=1\) value is the smaller for the second layer. So the total is at least \(887+845-4(243)=760>424\). This completes the first gap without the 408 values or 49 combinations.

## 4. Return to the original measure

For each complete actual exterior word, sum the legal \(z\)-positions and \(R\)-groups with their **original integer multiplicities**. The first-gap part is positive (nonempty: choose a true head extension with \(R\prec z\), and place the entire head before the exterior), and the later groups are positive when present. Therefore \(Y(E)>0\). Summing \(Y(E)\) over all actual exterior words preserves positivity without changing either comparison. If the original strict-majority reference held with no balanced pair, each of the two fixed backward probabilities would be below \(1/3\), contradicting the positive sum. This conclusion neither chooses a new price per position nor assumes a balance upper endpoint for an individual comparison.

The historical 702-entry calculation and independent direct replay remain linked as diagnostics; neither is a proof input here.
