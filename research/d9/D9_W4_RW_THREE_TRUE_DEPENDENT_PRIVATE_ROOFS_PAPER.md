# Three genuine v-dependent R-private roofs: complete width-four successor-ideal argument

## Actual input and fixed score outputs

Work in the same exact true two-chain \(K_c=P\setminus U(c)\) lower ideal, genuine seven head masks \((0,0,1,1,2,7,15)\) in order \(a,b,u,v,c,R,W\), and original fixed reference \(a\prec b\prec u\prec v\prec R\prec c\prec W\) at the head projection. Every actual nonhead roof follows \(R\) or \(W\); exterior consists of all genuine elements outside this lower ideal, hence above \(c\), with otherwise arbitrary true relations. Assume true width at most four and D9. In this note the genuine nonhead roof set is exactly \(\{f,t,q,r\}\), all \(R\)-private (not above \(W\)). Full actual \(D(f)=\{a,b,u,R\}\), full \(D(t)=\{a,b,u,v,R\}\), and all of \(t,q,r\) are genuinely above \(v\); \(f\parallel v\). Both \(f,t\) are after \(c\) in the fixed original reference. No genuine W-descendant is present, not even unmarked.

Write \(C=[c<R]\), \(F=[f<c]\), \(T=[t<c]\), \(V=[v<u]\). Use exactly one fixed nonnegative bank, determined by the true original predecessor relations before looking at any linear extension:

* If both \(q,r\) truly follow \(f\), use \(3C+F\).
* Otherwise, if both truly follow \(t\), use \(3C+T\).
* In the remaining true case, use \(8C+2F+T+4V\).

Each of these scores has expectation strictly larger than one third of its total weight under the uniform **original** linear extension law. Each named comparison is genuinely reversed relative to the fixed original reference. No new orientation depends on a retained word.

## True roof shape and exact counting kernel

Both \(c,W\) are truly incomparable with every \(f,t,q,r\), and \(c\parallel W\). Thus the actual retained roof induced width is at most two. The full lower sets of \(f,t\) imply they are genuine minimal elements of this roof poset and truly incomparable. No other actual minimal roof exists: it would give an antichain together with \(f,t\), hence a five-antichain with \(c,W\). Consequently each of \(q,r\) follows \(f\), \(t\), or both. If neither fixed root is shared by both, one is an actual \(f\)-only dependent (rename it \(q\)) and one an actual \(t\)-only dependent (\(r\)). They cannot compare without inheriting the other's root. This forces exactly the two independent true chains \(f<q,\ t<r\) in the roof ideal. The three cases exhaust actual geometries, not sample-rank configurations.

Fix a true exterior word and the identity, placements, and literal chronological order of the roof labels actually *after the first exterior*. When no exterior exists the whole retained roof block is treated as early. The early roof labels form an actual ideal of this four-point roof poset; every legal chronological shuffle thereof has exactly the same outer constraints, since exterior cannot be below any roof, all these roofs are before the first exterior, and the literal late order is unchanged. Reinsert the seven heads under their complete lower sets and actual successor cutoffs. This reconstruction is unique from the original extension and makes no equal-weight assertion about different held words.

Let \(x\) be the number of positive physical gaps for \(c\), equal to the number of real roofs before first exterior; let \(y,z\) be the true positive gap counts for \(v,W\) respectively, with \(y\le z\) because \(v<W\). With no \(W\)-descendant in the roofs, \(z\ge x\), and \(z\) is identical under legal early-roof shuffles in any held outer word. If a \(v\)-dependent roof appears early, \(y\) is the zero-based position of its *earliest* occurrence in the early word. Thus \(y=0\) if \(t\) is first (it is the only other actual roof minimal element); otherwise \(f\) is first and \(y=1\). If no \(v\)-dependent roof is early, \(x=0\) or 1 and \(y\ge x\). Let \(m_f=\min(x,\operatorname{rank}(f)-1)\), \(m_t=\min(x,\operatorname{rank}(t)-1)\) using the genuine retained ranks. These are the exact last positive \(c\)-slots before the held named roof. Positive \(c\) at physical index \(p>m_f\) gives \(F\), and \(p>m_t\) gives \(T\).

When \(R\) is genuinely initial, \(a,b,u,R\) are in the initial head block. In the three actual statuses both \(v,W\) initial, only \(W\) late, both late in correct order \(v<W\), the true \(c=0\) initial-head sizes and reads \((Z,N(C),N(V))\) are
\[
(87,54,36),\qquad(40,26,14),\qquad(9,6,0).
\]
With \(c\) in a fixed positive chronological slot the corresponding values are \((19,0,8),(11,0,4),(3,0,0)\). They are the same invariant seven-head calculation throughout: append only an available label under \(a<u<R,b<R,a<v,a,b,u,v<W,b<c\), using the specified initial subset; count the literal \(v<u,c<R\). Neither \(F\) nor \(T\) occurs when \(c=0\). For clarity, the \(c\)-excluded head orders are 19,11,3; inserting \(c\) into every allowable initial gap after \(b\) gives the displayed \(c=0\) values. This is fixed head arithmetic, not a scan of native configurations.

For a bank \((\alpha,\beta,\gamma,\nu)\) on \((C,F,T,V)\), write \(s=\alpha+\beta+\gamma+\nu\). The raw centered signed count is three times the total weighted hits minus \(s\) times the true number of completions. Let \(g_0,g_1,g_2\) be the \(c=0\) raw factors from the displayed counts (in the same three statuses), and \(h_i\) the raw factor with \(c\) positive but neither \(F,T\) occurring. Thus the \(c\)-positive raw at physical \(p\) is \(h_i+3n_i(\beta[p>m_f]+\gamma[p>m_t])\), with \(n_i=19,11,3\). For the three banks above these data are
\[
\begin{array}{c|rrr|rrr}
(\alpha,\beta,\gamma,\nu)&g_0&g_1&g_2&h_0&h_1&h_2\\
(3,1,0,0)&138&74&18&-76&-44&-12\\
(3,0,1,0)&138&74&18&-76&-44&-12\\
(8,2,1,4)&423&192&9&-189&-117&-45
\end{array}
\]

Let \(L(y,z)=\binom{y+1}{2}+y(z-y)\) be the true count of ordered positive \(v<W\) gap placements. Let \(D_j(y,z)\) count occurrences of either endpoint at an index \(\le j\) among these ordered pairs (including both occurrences if they agree). Let
\[
\ell_i=xh_i+3n_i\big(\beta(x-m_f)+\gamma(x-m_t)\big).
\]
Since \(z\ge x\), the exact raw score is
\[
\begin{aligned}
G={}&g_0+g_1 z+g_2L+\ell_0+(z+1)\ell_1+L\ell_2\\
 &+h_2D_x+
 9\big(\beta(D_x-D_{m_f})+\gamma(D_x-D_{m_t})\big).
\end{aligned}
\]
Indeed in the just-\(W\)-late case every positive \(c\)-index obtains one additional true ordering with coinciding \(W\). In the both-late case, for each coinciding endpoint of \(v,W\) there is exactly one further genuine chronological \(c\) position, counting both extras when both late labels share \(c\)'s physical gap. The indicator flags remain determined by that physical index; \(D_j\) accounts for all actual ties. For \(y=0\), \(L=D_j=0\); for \(y=1\), \(L=z\), and \(D_j=z+j\) if \(j\ge1\), \(D_0=0\).

The early-exterior, \(R\)-late block has \(c<R\) pointwise, and hence contributes positive raw in every fixed bank since \(3\alpha>s\). For \(R\) initial with \(x=0\), the \(c=0\) expression \(g_0+g_1z+g_2L\) is positive. For \(x=1\) and only \(f\) early, \(y\ge1,m_f=0,m_t=1,D_1=z+1\); the three banks respectively have
\[
105+60z+15L,\qquad 6+18z+6L,\qquad 270+114z-18L.
\]
The last is positive by \(L\le yz\le5z\), itself a genuine D9 consequence of \(v\parallel b,u,c,R\) and first actual \(v\)-successor cutoff. These are all \(y\ge x\) cases without an early \(v\)-dependent roof. In every other early block the first real roof forces \(R\) initial, so the formula applies.

## Case A: both actual dependents follow \(f\)

For \(3C+F\) and \(t\) first with \(x\ge1\), necessarily \(m_f=1\) whether \(f\) is second or absent (when absent there is just \(t\) early). The true raw is
\[
 G_0=138-30(x+3)+(74-11(x+3))z.
\]
For \(f\) first with at least one \(v\)-dependent early, \(m_f=0,y=1\), giving
\[
 G_1=138-33x+(89-14x)z.
\]
If \(x=1\), the true \(t\)-first raw is \(48+30(z-1)>0\); \(x=2\) is also positive in either first-letter class. If \(x=3,4\), \(f\) is present. An actual \(t\)-first word then begins \(t,f\), since the two other roofs truly need \(f\). Swap these two actual initial labels, giving a legal \(f,t\)-first word with the same later real names, same exterior placements and same \(z\). This is an injection with literal inverse on its image. With \(x=3\) the pair raw is \(-3+55z>0\), and with \(x=4\) it is \(-66+30z>0\) because \(z\ge4\). Unmatched \(f\)-first words are positive. The charge uses no other held outer word.

## Case B: both actual dependents follow \(t\), at least one not above \(f\)

For \(3C+T\), in a \(t\)-first word \(m_t=0,y=0\), giving
\[
 G_0=138-30x+(74-11x)z>0 \quad (1\le x\le 4).
\]
In an \(f\)-first word with any actual \(v\)-dependent early, \(t\) must be second (both other dependent roofs need \(t\)), giving \(m_t=1,y=1\) and
\[
 G_1=39-33x+(38-14x)z.
\]
Pair this word with \(t,f\) followed by the identical actual suffix; the pair raw is \(177-63x+(112-25x)z>0\) for \(x=2,3\). When \(x=4\), it is \(-75+12z\ge-27\), but there are at most two \(f,t\)-first words in this true full-early family (the final two named labels permit at most two orders). There is at least one actual \(t\)-first word not used by these images: choose a minimal true \(t\)-only dependent among \(q,r\), put it immediately after \(t\), then \(f\) and the remaining roof. The chosen label has no intervening true roof predecessor except \(t\); otherwise a predecessor above \(f\) would transfer \(f\), or another \(t\)-only predecessor would contradict its choice. The remaining roof may always go last. This unused genuine order has \(G_0\ge138\) at \(x=4,z\ge4\), strictly paying the at-most-54 combined debt of the pairs. Every other true order retains its own positive score.

## Case C: separate actual chains \(f<q\) and \(t<r\)

For \(8C+2F+T+4V\), a \(t\)-first order has \(y=0,m_t=0\); with \(m=m_f\) its exact raw is
\[
 G_0=423-36x-180m+(192-18x-66m)z .
\]
An \(f\)-first order with any actual dependent roof early has \(m_f=0,y=1\); with \(m=m_t\ge1\) its raw is
\[
 G_1=423-54x-99m+(174-36x-42m)z.
\]
The early family is the complete shuffle of two real chain prefixes, of lengths \(i,j\in\{0,1,2\}\) respectively. For \(i,j\ge1\), a \(t\)-first word with \(m\) labels of its chain before \(f\) has multiplicity \(\binom{i-1+j-m}{i-1}\), \(1\le m\le j\). The \(f\)-first counterpart with \(m\) before \(t\) has multiplicity \(\binom{j-1+i-m}{j-1}\), \(1\le m\le i\). This is the ordinary shuffle of literal remaining chain names after the first distinct opposite-chain root, preserving its true same-gap order. If \(i=0\) the sole nonempty chain has \(m_f=x\), \(y=0\); if \(j=0,i=2\) then the actual \(f,q\) word has \(m_t=x,y=1\). The \(j=0,i\le1\) cases were already positive. Summing the two displayed affine raw counts through these exact prefix multiplicities yields
\[
\begin{array}{c|r}
\text{actual early set}&\text{combined raw}\\\hline
t&315+108(z-1)\\
fq&153+18(z-2)\\
ft&687+150(z-2)\\
tr&39+24(z-2)\\
ftq&594+78(z-3)\\
ftr&558+102(z-3)\\
ftqr&414+18(z-4)
\end{array}
\]
All are strictly positive since \(z\ge x\). This is a shared symbolic two-chain calculation, not casewise original cutoff sign testing.

The genuine third-dependent complementation is therefore closed for every actual fixed-reference extension with the stated named head/roof promises. This note does not itself replay or promote a native source key: the earlier unique/linked/incomparable proofs, the source bridge that all actual nonheads follow \(R\) or \(W\), the D9 four-roof cap, the literal true \((39,47)\) memberships, and every original occurrence must be independently joined before any ledger credit. Width five is not addressed.
