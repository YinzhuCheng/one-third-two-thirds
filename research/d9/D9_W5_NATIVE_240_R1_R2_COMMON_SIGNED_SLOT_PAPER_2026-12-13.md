# Width 5, native #240 references 1 and 2: one shared 5-release pays two genuine heads

## The native score and its key difference from #239

Frozen v22 archive, degree-nine two-chain length-two bank (unpacked SHA256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83). Zero-based row #240 has strict predecessor masks
\[
(0,0,1,1,2,5,15,47,111).
\]
For one-based references 1 and 2, literal \(T=012345678\) and \(T=012345687\), both are mode 0, and both native vectors are \(\bigl[(3,1),(6,1),(9,1)\bigr]\) in the original incomparable-pair ordering. Thus the exact target is a strictly positive total of
\[
S=[3<2]+[4<3]+[5<4]-1
\]
in the genuine completion law. This is not implied by the five-edge #239r2 inequality: the dropped \(6<5\) and \(7<8\) contributions had positive banks in that proof. The new physical relation \(5<8\), rather than the removal of either scored comparison, is the mathematical mechanism here. We retain x as a prerequisite of **both** 7 and 8, one actual pair of return slots, and all tied-slot orders under a single true completion law.

Let \(a,b,u,v,c,x,y=0,\ldots,6\). A true exterior order is fixed, with an early gap 0 followed by actual gaps \(1,2,\ldots\). The marked Q is a genuine ideal, so the sole exterior restrictions on marks are their actual upper deadlines \(h_j\). The original entrance has \(P\setminus\uparrow a=\{b<c\}\) with inclusive upper ideal convention, hence a is early. D9 gives
\[
h_x\le5,\qquad h_7\le6,\qquad h_8\le7,
\]
by the marked incomparable sets for x,7,8 respectively \(\{b,v,c,y\}\), \(\{c,y,8\}\), and \(\{c,7\}\). No condition here presumes the exposed Q is the whole \(P\setminus U(c)\).

## 1. The real c-late account is nonnegative pointwise

If c is late, the actual first exterior e is in the genuine induced \(K=P\setminus U(c)\), where \(U(c)\) is strict. If \(8<e\) in P, then \(x<8<e\), so x is early. If not, all predecessors of e are among the first eight native labels and exclude c and8 (it lies in K and e is first exterior). Thus e is eligible for the native ninth mask in the true canonical K construction, and its mask cannot be below 111. If e had neither x=5 nor 7 as predecessor then the highest allowed mask would be \(2^0+2^1+2^2+2^3+2^6=79\). So x or7 is before e in P, and either implies x is early by x<7. Therefore \([x<c]=1\) and every individual word in the c-late account has \(S\ge0\). This argument would fail if \(5<8\) were not true: then an exterior name above 8 need not force x early, and original #239 uses genuine mask 79, not 111.

## 2. Local signed shuffle identities when c is early

If v is late, \([c<v]=1\) pays the entire threshold. If u is late and v early, \([v<u]=1\) pays it. Hence only both u and v early need accounting; b is early because c is early. For each of the eight literal stems of \(a,b,u,v\), restore c after b, x (if early) after u, and y (if early) after all four. Count every common-gap order. The score on that base is
\[
S_0=[v<u]+[c<v]+[x<c]-1,
\]
where \([x<c]=0\) when x is late. After constructing an early base with x,y present, for a word of length n let
\[
n_7=n+1-\max(\operatorname{rk}(b),\operatorname{rk}(v),\operatorname{rk}(x)),\quad
n_8=n+1-\max(\operatorname{rk}(x),\operatorname{rk}(y)).
\]
Here n=7 when x and y both early, and the n7 formula with n=6 remains valid when y late and x early. Both-early 7/8 have \(n_7n_8+\min(n_7,n_8)\) distinct legal orders. For a fixed legal late position of one head, retiring the other to early gives \(n_7\) or \(n_8\) completions. Because neither head is scored, only these true masses appear.

The local signed sums, per actual compatible set of specified late positions, are:
\[
\begin{array}{c|rrrr|rr|rr}
&\multicolumn{4}{c|}{x,y\text{ early}}&
\multicolumn{2}{c|}{x\text{ early},y\text{ late}}&x\text{ late}&x,y\text{ late}\\
\text{stem}&\sum S_0&\sum n_8S_0&\sum n_7S_0&
\sum(n_7n_8+\min)S_0&\sum S_0&\sum n_7S_0&
y\text{ early}&\\\hline
0123&-2&-2&-2&-4&0&0&-2&-1\\
0132&5&7&11&23&2&3&1&1\\
0213&-1&-1&0&-1&1&1&-2&-1\\
0231&-3&-3&-4&-7&-1&-1&-2&-1\\
0312&3&5&8&18&1&2&0&0\\
0321&5&8&14&30&2&4&0&0\\
1023&-2&-2&-2&-4&0&0&-2&-1\\
1032&7&9&14&28&3&4&2&2\\\hline
\text{sum}&12&21&39&83&8&13&-5&-1
\end{array}
\]
For a direct way to check this small table, use stem gaps \(0,\ldots,4\). The allowed gaps for c are from rank b through gap 4, and for x from rank u through gap 4. y uses gap 4. Within each used gap the returned c,x,y are mutually incomparable; give the literal order its own count, then apply the displayed n7 and n8. For example, with stem 0123, y late and x also late, c uses gaps 2,3,4. Its scores \(0,0,-1\) give −1. When only x is late in that stem, y adds one slot at its terminal gap and the two orders when c is also in gap 4; scores sum −2. This is a bounded local shuffle identity rather than a test of any exterior deadline, original row family or completion score.

## 3. True y late: one actual y/7/8 block pays x

Since y<8, 8 is late; if 7 is early then x is early, and the bank 13 in the table is nonnegative. Otherwise fix their actual three real late positions and their literal common-gap orders. Returning x to the early gap has total signed supply +8. Keeping x late gives −1 per legal x slot: it must be before both actual heads. There are at most \(h_x+1\le6\) such slots, the one extra being the only possible split of a gap by the equally fixed y while remaining before both 7 and8. Indeed without y there is at most one option per gap: if it contains either head, insert strictly before the first, and there cannot be another available option after a head. Thus this same real block has reserve at least \(8-6=2\). Returning x early is legal since u and v are early and x only needs u (and a); the actual specified head positions are unchanged. No amount from another y position is used.

## 4. True y early: the two heads share the same slot debt

If either head is early, x is early. The table gives exact deposits 83 when both heads are early, 21 for each late gap of 7 while 8 is early, and 39 for each late gap of 8 while 7 is early. Keep these three banks disjoint.

When both heads are late, fix their two actual late gaps and their literal order if tied. Let \(\ell\) be the earlier head's gap number, counting a tied pair once for each of its two orders. Returning x early gives +12. Keeping x late gives −5 per allowed x slot, and the actual count is \(\min(\ell,h_x)\), with just one placement in the joint earliest head gap, before both if both are there. Thus that two-head block is worth at least
\[
12-5\min(\ell,5).
\]
It can be negative only for \(\ell\ge3\), so none of the other banks is needed if either head has deadline smaller than 3. Otherwise both \(h_7,h_8\ge3\). For each \(\ell\le\min(h_7,h_8)\), the exact number of named two-head configurations with first gap \(\ell\) is
\[
(h_8-\ell+1)+(h_7-\ell+1)\le15-2\ell.
\]
The two summands distinguish the genuinely first label; at a common gap this retains both true orders. There are no negative blocks with first gap above \(\min(h_7,h_8)\), and this minimum is at most 6. Hence the total debt is at most
\[
3\cdot9+8\cdot7+13\cdot5+13\cdot3=187,
\]
at ranks \(\ell=3,4,5,6\). The three disjoint banks already supply \(83+21h_7+39h_8\ge263\), leaving at least 76. In the case with one deadline below 3 we retain at least the all-early deposit 83. The two heads are unordered with respect to each other in the poset, which is crucial to the stated literal counts.

## Conclusion and coverage boundary

For each fixed genuine exterior order the whole c-early score is at least 76 and the c-late score nonnegative. Thus #240 r1 and r2 both satisfy the strict original mode0 inequality for all true continuations, not only the c-early tail diagrams. No score is reassigned and the proof makes no choice between the two actual head labels phase by phase.

The ordered-mask keys for independent source join are
\[
(0,(0,1,2,3,4),(0,0,1,1,2,5,15,47,111),0),\qquad
(0,(0,1,2,3,4),(0,0,1,1,2,5,15,111,47),0)
\]
in two_chain. Mathematical coverage is separate from source alias and anti-join checks. This argument does not claim #240 r3/r4 or #239's alternate paid directions.

Independent mathematical review and original-source replay passed. The two complete keys have singleton zero-based aliases (240,0) and (240,1), are disjoint from all earlier credited keys, and have net sorted family-key JSON/LF SHA-256 `0be08fdaa8a42744187d0b9f4f713c4d1af14fe2e1a4fa282f8cf45db49fbd7a`.
