# True width-five b-only twin countercontrol to the migrated symmetric score

One complete finite poset, in zero-based label order \((a,b,u,v,w,x,y,E,G_1,G_2,G_3,G_4)\), has strict transitive predecessor masks
\[
(0,0,1,1,1,3,3,7,135,391,943,1983).
\]
Equivalently there are true minima a,b; u,v,w have sole strict predecessor a; true D(x)=D(y)={a,b}; D(E)={a,b,u}; E<G_1<G_2<G_3<G_4 with v,x below \(G_3\) and w below \(G_4\), and no extra generators. In particular y has no genuine successor. The source roles are genuine and b is the strict minority first. The original canonical K_w retains two ready mask3 children first; E has mask7, and the x-naming that gives the smaller subsequent cutoff mask is the canonical tie resolution. The score below is symmetric in the two children regardless.

The true five-antichain \(v,w,x,y,E\) proves width at least 5. A five-chain cover is \((a,u,E,G_1,G_2,G_3,G_4),(b,x),(v),(w),(y)\). The exact incomparable degrees in raw name order are \(1,4,5,8,9,7,9,4,4,4,2,1\); hence this is genuinely D9 and exact width5. There are exactly \(Z=7597\) extensions, with 2400 having b<a, so the stipulated minority b condition holds.

For each event below the exact table gives its extension count and \(\Delta(F)=3N(F)-Z\):
\[
\begin{array}{c|r|r}
F&N(F)&\Delta(F)\\\hline
v<u&1685&-2542\\
w<v&3354&2465\\
x<w&3824&3875\\
y<w&3028&1487\\
u<b&2132&-1201\\
w<u&1488&-3133\\
y<x&2945&1238\\
E<w&4621&6266\\
b<a&2400&-397
\end{array}
\]
For independent reproduction one may use any ideal-prefix recurrence: initialize \(f(\varnothing)=1,g(P)=1\), then for each true ideal I and each eligible next j add \(f(I)\) to \(f(I\cup j)\) and \(g(I\cup j)\) to \(g(I)\) (forward and backward orders respectively). The event i<j accumulates \(f(I)g(I\cup j)\) at eligible j whenever i is truly in the preceding ideal I. This is an exact diagnostic, not the proposed positivity proof.

Consequently the old symmetric whole-law bank
\[
138\Delta(v<u)+100\Delta(w<v)+50\Delta(x<w)+50\Delta(y<w)+89\Delta(u<b)+38\Delta(w<u)
\]
is **−62139**. This is not a balance conjecture counterexample: for instance the genuine fixed \(P(E<w)=4621/7597\) itself lies strictly between 1/3 and 2/3. A fixed price +10 on \(\Delta(E<w)\) would move this particular raw score to +521, not prove a universal price.

A substantive mechanism obstruction is that E is ancestor of **every** true external label. Hence E is necessarily the first exterior on every true retained exterior order; there is no legal E-late reinsertion in this example. U=B=ξ are genuine, not relaxed caps. The remaining true ext order is a chain. True excess cannot be restored merely by summing legal E-late reinsertion donors, since none exist.
