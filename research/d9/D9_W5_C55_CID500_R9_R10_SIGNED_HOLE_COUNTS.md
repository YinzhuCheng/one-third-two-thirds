# The two C55 signed hole counts, cid500/r9 and r10

Let $P$ have D9 and a true nine-point ideal with complete masks $(0,0,1,1,7,7,7,23,55)$. On its uniform extension law, $\delta(54)+\delta(46)>0$ and $\delta(46)+\delta(78)>0$. In particular this covers both original width-five canonical continuations, without an additional width hypothesis.

Fix the real exterior word and the actual placements of 012 and 3. If the five remaining labels can be inserted, their basic legal gaps are prefixes of lengths $a,b,c,d,e$ for 4,5,7,8,6 respectively. The 3 split contributes an extra gap only for a label still allowed there. The true caps give $a\le c\le7$, $b\le7$, $\max(a,b)\le d\le8$, $e\le6$, all positive. The only edges among these five are $4<7,4<8,5<8$. Once the four other names are inserted, true label 6 has $L$ holes of which $L_4$ are before 4. The exact sum is $(1+3A)L-3L_4$, with $A=[54]$ or $[78]$.

## r9: a short quadratic and one fixed-layout repayment

Insert 4 and 7 at baseline indices $i\le j$, then 8 at its rank $t$ from $i+1$ to $d+[j<d]$. A 5-hole before 8 is needed. When $i\ge b$, every actual 5 insertion pays $54$, so this part is positive. Otherwise sum the true 5 holes: put
$$
 K=\min(a,b,j+1,t),\quad n=\min(b+1+[j<b],t+1).
$$
For $k=i+1\le e$ set $E=e+1+[j<e]$, $L_0=E+[t<E]$, $m=\min(n,E)$. The row contribution for this $k$ is $nL_0+m+3k(L_0-n)$. For $k>e$ it is $e(3k-2n)+\min(n,e)$. Indeed among the $n$ placements of 5, the first $k$ pay $54$ and the first $\min(n,E)$ split a true 6 hole; when $k>e$ all true 6 holes are before 4. Summing $1\le k\le K$ gives the lower subaccount $F$:
$$
F/K=nL_0+m+\tfrac32(K+1)(L_0-n)\quad(K\le e),\qquad
2F/e=3K^2+(5-4n)K+(3e-1)n+3e+5\quad(K>e).
$$
When $e\ge 2$, $K\le e$, the first formula is positive for $K=1$ using $L_0\ge3$, and for $K\ge2$ by $L_0\ge K+1$, $n\le9$. When $K>e\ge3$, the second is at least $3K^2-31K+30e-4>0$.

The remaining shallow rows use only the single quadratic in $K$: replace $n$ by its upper bound where its coefficient is negative and evaluate at the closest integer to its vertex, clipped to the actual $K$ interval. For $e=1$, $j=0$ gives column lower bounds $(16,16,11,11,11,11,11,11,11)$; for $j\ge1$ the first four columns can use $(11,5,3,0)$. In the later columns the bound is
$$
\frac12\min_{1\le k\le\min(j+1,t,B_*)}
       (3k^2+(5-4M)k+2M+8),\qquad
 M=\min(B_*+1+[j<B_*],t+1),
$$
where $B_*$ is any upper bound on $b$. The last five entries per row are nonpositive and nonincreasing. The full-column rectangle as a function of the number of columns is concave from column 4; any partly present last column beyond 4 only removes nonpositive terms from rows with $j\ge d$. Thus take the smaller of endpoints 4 and 9. With $B_*=5$, the complete nine-column row totals are at least $(109,-8,-26,-30,-30,-6,-6)$, leaving 3 even with seven rows. With $B_*=6,7$, summing from row zero gives the respective debt bounds over $1\le c\le7$:
$$
D_6=(0,0,0,0,51,102,132),\qquad
D_7=(0,0,0,30,99,168,237).
$$
For $e=2$, the column lower bounds from the same formulas are the rows in the following table. The $K=1$ bound is included; all true prefixes are positive since the nonpositive terms only come at the end.
| $j$ | $t=1,\ldots,9$ |
|--|--|
| 0 or 1 | 21,21,21,16,16,16,16,16,16 |
| 2 | 16,16,11,11,11,4,-3,-10,-10 |
| 3 | 16,16,11,11,11,2,-9,-20,-20 |
| 4 or more | 16,16,11,11,11,2,-9,-24,-24 |

For a receiver with $a\ge2,b\ge6$, the same formula can retain $K\ge2$ for $j\ge1,t\ge2$ and $n\ge\min(7,t+1)$ in the first two rows. Its row 0 bounds become $(21,24,27,21,22,23,23,23,23)$ and row 1 $(21,54,57,39,38,37,36,35,35)$. In higher rows, the second and third entries improve to 39 and 21, and the fourth to 18. There are at least seven entries in each of the first two rows (eight for $b=7$) because $d\ge b$; the other rows have at least six entries and sum to at least 50 each. Thus the receiver lower bounds are $443+50(c-2)$, or $501+50(c-2)$ at $b=7$.

On each actual held 012 configuration, move the 3 of any owing block ($e=1,b\ge6$) immediately after the last of 012. This preserves the true exterior and 012 order. Every roof with a completion has an available baseline hole there; precisely one is added to each unsplit prefix. The unique receiver has $e'=2,a'\ge2,b'\ge6$. Before-last sources require $s=0,h_5=5,b=6$, hence $b'=7$, and there are at most two such positions after 0. Post-last sources with $e=1$ must be in a strictly later gap, hence there are at most two by $h_3\le2$. For $b'=6$ deduct $2D_7(c')$; for $b'=7$ deduct $2D_6(c')+2D_7(c')$. Both leave strict surplus (minimum 13). The all-zero 012 layout with 3 immediately after it always exists and has a positive self-account or paid receiver. This proves strict positivity on the whole exterior word.

## r10: fixed 8 base gap, without moving 3

Fix actual baseline gap $w$ for 8 and $u$ for 7. Both orders at $u=w$ count. If $w\ge c$ there is only a positive orientation. Otherwise put $p=\min(a,w+1),q=\min(b,w+1)$. The two root prefix lengths for $8\prec7$ are $p,q$, and for $7\prec8$ are $p_u=\min(p,u+1), q_u=q+[u<q]$. Fixing 6 at a hole of rank $l$ with current root lengths $p,q$ gives total root assignments $M_l$ and hit count $J_l$ for $4\prec6$:
$$M_l=pq+\min(p,q)+[l<p]q+[l<q]p+2[l<\min(p,q)],\quad
J_l=kq+\min(k,q)+k[l<q],\quad k=\min(p,l+1).$$
The signs are $V_+=M_l+3J_l$ or $V_-=-2M_l+3J_l$. The last coefficient 2 in $M_l$ is the correction to six possible same-hole orders.

If $e>w$, in the negative orientation there are $r=e+[w<e]+[u<e]\ge w+2$ holes for 6. Writing $M=pq+\min(p,q)$, direct sums give $\sum M_l=(r+2)M$ and $2\sum J_l-\sum M_l=(r-p)M+p(q-\min(p,q))$. Its score is at least $-pM/2$. In the positive orientation $r=e+2$ and the sum of $V_+$ over $0\le u\le w$ is at least $(e+4)(w+1-(p-1)/2)M$. There are at most $7-w$ negative orientations. The combined lower bound is $(2w^2+w+3)M/2>0$.

If $e\le w$, fix the actual baseline hole $0\le l<e$ for 6. A positive $u<l$ moves its rank up by one; $u=l$ yields both positions and $u>l$ leaves the rank unchanged. Negative orientations split none of these holes. Their total is bounded below by $(7-w)\min(0,V_-(p,q,l))$. For $l=0$ put $n=w+1$, $m=\min(p,q)$, $A=np-p(p-1)/2$, $A_q=\sum_{i=1}^q\min(p,i)$. Substituting the true positive slots and the negative bound gives
$$
(q+1)A+2A_q+(n-q)m+4(n+2)q+8n+12-(8-n)((2p-1)q+2p+2m-2).
$$
This increases with $n$ for fixed $p,q$. At $n=p\ge q$ it is $(5p^2-19p)(q+1)/2+q+28>0$ (separate $p=1,2,3$). At $n=q\ge p$ it is a concave quadratic in $p$, with endpoints the previous diagonal and $6q^2+13q-4>0$. For $l\ge1$ there is no debt when $l\ge p$. Otherwise the negative part per orientation is at most $q\max(2p-2,3p-6)$: the two linear pieces of $V_-$ before and after $l=q$ increase up to $l=p$, so it suffices to use $l=1$ in the displayed formulas. The true positive holes contribute at least
$$q\left(\sum_{u=0}^{w}p_u+3(l+1)(w+1-l/2)+4(l+1)\right)\ge q(8w+12).$$
Here $2\le w$ and $1\le l\le w-1$; $(7-w)\max(2w,3w-3)\le27$. Thus all baseline holes repay independently. No orientation or competing hole borrows from a different $w$.

## Original source and grade

085 phase 0/mode 0, cid500 (#499 zero-based), originals r9 `012364578` with colex `[[6,1],[8,1]]` and r10 `012364587` with `[[8,1],[15,1]]`. Their reference-relative terminal masks are respectively $(39,103)$ and $(103,39)$. Full source replay finds two distinct singleton normalized active F keys, both in the exact 702 whole-box scope and disjoint from current P, with no 622/834 overlap. Joint tag/group SHA-256 `b21fc1ae501238e98cca9404ac41e137ea515c0cded52990ff2d25ab86349745` / `f300f6e151381f4a402404d5e8f4a3654306eb915b4a8b08535da746326008a7`. Already-paper width-four editions are not credited again. The fixed row arithmetic above derives signs by true prefix sums and a clipped one-variable quadratic, not the former enumeration of five-dimensional shapes.
