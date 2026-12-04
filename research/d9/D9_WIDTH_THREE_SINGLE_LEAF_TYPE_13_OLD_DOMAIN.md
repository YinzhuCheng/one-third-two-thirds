# Width-three D9: three fixed banks for the 98 old children of type (1,3)

This proof concerns one retained root reference in the width-three singleton-leaf route. Its old domain consists of 98 children. The 14 enlarged children were handled separately. We are not proving the initial root reduction, other root references, or all of width three here.

## Set-up and routing

The marked ideal is $(a,b,u,v,s,t)$ with strict lower masks $(0,0,1,1,3,7)$ in that order. The retained strict-majority reference is $a,b,u,v,t,s$. All directions used below are reversals in this reference, and all compared marks have at most three strict predecessors in the original poset. The comparison therefore stays inside the original $M_8$ localization.

Call a marked point early if it precedes the first exterior point. In any fixed genuine exterior order, calling $s$ or $t$ zero means it is forced to be early, not that it happens to be early in one extension. Select one of the following three banks per entire child type, from its complete actual third-layer predecessor masks. Do not select it again after seeing an exterior word.

- **A:** When every such mask contains $s$, use $\Pr(s<v)\ge1/3$.
- **B:** Among the other children, when every mask contains $t$ or $v$, use $2\Pr(v<u)+\Pr(t<v)\ge1$.
- **C:** The remaining children have all their masks either containing $s$ or equal to $39$. Use $2\Pr(t<v)+\Pr(s<t)\ge1$.

Independent binding to the original archive gives $51+39+8=98$ distinct old-domain children. The masks, not the old sign values, bind the proof to those children.

## A. The forced-early point $s$

Any original word with $v$ late already hits $s<v$. In the rest, fix the whole suffix and the actual early subset of $u,t$. Since $u<t$, the possibilities are neither, only $u$, or both. Each available order of the induced marked prefix has exactly the same fixed continuation. The corresponding counts (total, $s<v$ hits) are $(5,2),(18,7),(37,15)$: remove $v$, list the orders of the remaining chain and its one free branch, and reinsert $v$ after $a$; the selected places are those after $s$. Each ratio is at least one third. This proves A in every actual fiber.

## B. Swap before the first exterior point

On every $u<v<t$ word, interchange the positions of $u,v$. Both have the same strict lower set $\{a\}$. Both positions precede the first exterior point because either $t$ or $v$ is forced early. The only marked successor of $u$ is $t$, which stays after both positions. Thus the interchange is a legal injection into $v<u$ words. Since the three events $v<u$, $u<v<t$, and $t<v$ partition the actual law, the bound follows.

## C. A fixed bank across two kinds of exterior entrance

When $s$ is forced early, a late $t$ guarantees $s<t$ and pays its word; if $t$ is early and $v$ late, $t<v$ pays twice. When all six are early, their 37 true orders give 23 hits of $s<t$ and 11 of $t<v$, also enough.

For first mask $39$, the four marks $a,b,u,t$ are forced early. Let $\alpha,\beta$ be the actual external cutoffs of $s,v$ so $1\le\alpha\le6$ and $\beta\ge1$. The upper bound for $s$ uses its three internal incomparable marks. Compute the raw score as three times the weighted hits less three times the total. Both early contribute $+24$. For $s$ late and $v$ early, the early five-mark ideal has 11 orders and three $t<v$ hits, giving $-15\alpha$. For $v$ late and $s$ early it has eight orders and five $s<t$ hits, giving $+39\beta$. When both are late, the early ideal has three orders and there are $\alpha\beta+\min(\alpha,\beta)$ ways to place both, including the two literal same-gap orders; this contributes $+9(\alpha\beta+\min(\alpha,\beta))$. The combined raw score is at least $72-6\alpha\ge36$.

Finally average each fixed bank using the original distribution of exterior words in its child. In a no-balance reference every reverse probability used here would be strictly below one third, contradicting the corresponding bank. No original cutoff-sign table enters the proof.
