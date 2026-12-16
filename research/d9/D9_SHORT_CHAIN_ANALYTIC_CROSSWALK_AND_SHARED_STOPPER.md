# D9 short-chain analytic crosswalk and the shared-stopper rule

## What is covered

- **Three immediate leaves, three-point minority chain:** nine of the ten original entrance banks now have independently checked analytic replacements. Only `abuvwcd: vu ub wv cw` remains. The proofs keep the original comparisons and work on each actual exterior ordering.
- **Three immediate leaves, two-point minority chain:** these are four different entrance banks, with a different leaf cutoff cap. The corresponding `abuvcw: vu cv wc` has an analytic replacement; the other three are not included here.
- **Two immediate leaves, three-point minority chain:** this is a different later branch. The additional label $w$ is above $u$, not a third immediate leaf. The parent whose $d,w$ successor complements agree needs the one fixed comparison $d<w$; the 630-profile sign table for this parent is replaced below. The 2,082 and 945 parent families and the upstream routing requirements are separate.
- **Four-point minority chain:** both original two-comparison inequalities now have independently checked analytic replacements across real exterior orders. Completion of these two signs does not prove the full D9 dispatch.
- **Width-three singleton-leaf branch:** all fourteen enlarged types of $(1,3)$ are analytically excluded within their original reference routing. Thirteen retain the original comparison. The exceptional type uses a single fixed alternate $5\Pr(s<t)+\Pr(t<v)\ge2$, not the original five banks. This does not include the separately counted ninety-eight old-domain types.

### Three-point chain entrance banks

| Reference | Fixed reverse comparisons | Status |
| --- | --- | --- |
| abuvwcd | vu, ub, wv, cw | Remaining |
| abuvcwd | vu, cv, wc | Analytic |
| abuvcdw | cv, wd | Analytic |
| abucvwd | cu, wv, vc | Analytic |
| abucvdw | cu, wd | Analytic |
| abucdvw | wv, vd | Analytic |
| abcuvwd | ba, vu, uc, wv | Analytic |
| abcuvdw | ba, wd | Analytic |
| abcudvw | ba, wv, vd | Analytic |
| abcduvw | ba, ud | Analytic |

These entrance numbers do not amend any continuation-tree ledger.

## Paper proof for the shared stopper

Use the native marked order $a<u<w,\ a<v,\ b<c<d$ with no cross-relations between these two private pieces. In every actual exterior word take $h_a=0$, $\min(h_b,h_v,h_w)=0$, and $h_d=h_w\le5$, as supplied by the parent routing. These imply $P(d<w)>1/3$ under the original uniform linear-extension law.

Fix an actual skeleton consisting of the exterior and $a,u,v$. Before the common stopper let there be $K$ available skeleton gaps, and let $l$ count the gaps before $u$, which cannot contain $w$. Then $3\le K\le9$ and $2\le l<K$. Inserting the chain $b,c,d$ into weakly increasing skeletal gaps $i\le j\le k$ contributes exactly
$$
N_w=K-l+[i>l]+[j>l]+[k>l],\qquad
H_w=K-\max(k,l+1)+1 .
$$
Here $N_w$ is the number of genuine places for $w$ and $H_w$ counts the ones with $d<w$, including the allowed same-gap place after $d$. The score $3H_w-N_w$ decreases in the weak triple. The uniform weak-triple lattice is log-supermodular, and so is its restriction $i\le4$. Imposing the genuine upper cutoffs for $b,c$, a decreasing event, can only raise the average score by FKG. For two actual skeletons with identical genuine chain grids the same argument applies to the sum of their scores.

On the full grid the mean of $N_w$ is $(K-l)(1+3/K)$. The mean of $H_w$ is $(K+3)/4-\binom{l+3}{4}/\binom{K+2}{3}$, by summing the number of triples with $k\le g$ over $g=l+1,\dots,K$. The mean score per suffix gap is increasing in $l$. At $l=2$ the mean is $(K+3)(8-K)/(4K)-90/[K(K+1)(K+2)]$; it is positive up to $K=7$. At $K=8,9$ the full-grid raw totals at $l=2$ are $-15,-70$, while at $l=3$ they are $+120,+120$.

Only the two $l=2$ cases need repair. Then $h_w\ne0$. If $h_v=0$, the skeleton $a,u,v$ before the first exterior label pairs with $a,v,u$ in exactly the same positions. This genuine swap changes $l$ from two to three, preserves $K$ and the genuine chain caps, and has a unique inverse. The joint unrestricted score is positive, so conditioning on the common true grid also gives positive joint score. Otherwise $h_b=0$; the first exterior label is at most fourth in the skeleton, so $i\le4$. The removed triples $i\ge5$ all have $N_w=K+1$ and have mean $H_w=(K-1)/4$. Removing their score leaves totals $+60,+70$, still before conditioning on the actual caps. Sum these genuine skeleton groups with their actual multiplicities and then over the genuine exterior law. No per-profile sign check is used.

## Four-point private chain: the two original SMALL/model-3 inequalities

This expands the four-chain entry in the crosswalk above. It proves the two original signs on their real source domain, at arbitrary width under D9. It does not change a catalogue grade or count.

**Source and actual domain.** In the frozen 085 source \(\texttt{two\_min\_private/READING.md}\), lines 3 and 24–30 (SHA-256 \(\texttt{367951fdcdc0e6fecaf51d321a375b11f413f3d9ea2189bf7e84552d83657681}\)), the minority ideal is the **whole** complement of the principal filter of \(a\), not a retained four-point fragment. Here \(P\setminus\uparrow a=\{b,c,d,e\}\) is the true chain \(b<c<d<e\). The two chosen leaves \(u,v\) lie in the opposite private ideal, have complete \(D(u)=D(v)=\{a\}\), and are incomparable to the four-chain and to one another. \(Q=\{a,u,v,b,c,d,e\}\) is a true ideal, and every exterior label is above \(a\). Those are the frozen premises used below; a displayed internal chain by itself would not suffice. In \(\texttt{independent-remaining-audit/small\_lemmas/metadata.json}\) (SHA-256 \(\texttt{bbab5dbdfb130a966aecc6a86e03346df73e388b1478ea54399ec8451c93ddf4}\)), model 3 lines 96–139 has physical word \(\texttt{auvbcde}\), complete masks \((0,1,1,0,8,24,56)\), and original rows:

| Original row / canonical tagged key | Literal coefficient triples | Fixed original score |
|---|---|---|
| r1, \(\texttt{["small",["four\_chain","cv+vu"]]}\) | \(\texttt{[[4,2,1],[2,1,1]]}\) | \(3N(cv)+3N(vu)-2N\) |
| r2, \(\texttt{["small",["four\_chain","ba+vc"]]}\) | \(\texttt{[[3,0,1],[2,4,1]]}\) | \(3N(ba)+3N(vc)-2N\) |

Here \(xy\) denotes \(x\prec y\); \(N\) and \(N(xy)\) are always original completion counts for the word being held, or their sums. These two tags each have their original singleton row. The two-tag digest is \(\texttt{8823204720bd07f87d2391602856b39026b6100eb082b72d2f6f80b57ad52d2a}\), the complete-source group digest is \(\texttt{ab14a9e904b0758cd53f2348b0662e50455c53b39182ac28200853b68162cc31}\), and the containing frozen 085 source package has SHA-256 \(\texttt{37ba683847007a7fe80a5682d079ccbccce82c1614487d4ebdd9bb672027cc0c}\). The two independently reviewed analytic replacements, rewritten below as one argument with a shared insertion setup, do not use the historic 5,250-profile checker.

### The shared original-word insertion problem

Erase \(b,c,d,e,v\) and hold one complete legal word on all surviving names. Its first letter is \(a\), and it contains \(u\) at rank at least 2. Give a gap index \(k\) meaning that \(k\) surviving letters precede it. The observer \(v\) can go in exactly the base gaps \(1,\ldots,H\), with \(H\) the number of surviving letters preceding its first real successor, or the word length when none. The true survivors before that successor are \(a\), possibly \(u\), and exterior incomparables of \(v\). The four chain labels and \(u\) already use five incomparable names, so \(1\le H\le6\).

For \(b,c,d,e\), let \(B,C,D,E\) be their respective terminal base gaps, true first-successor stops or the word end. There are no required predecessors outside the chain. The actual chain insertion vectors are
\[
0\le i\le j\le k\le l,\qquad i\le B,\quad j\le C,\quad k\le D,\quad l\le E .
\]
Every such vector uniquely describes the chain interleaving before the observer is restored. The ceilings are nondecreasing along the chain. Each is at least 1 since the initial \(a\) is incomparable to each chain member. Each is at most 8: a chain label has the three true incomparables \(a,u,v\); among the surviving labels before its first successor, the possible \(a,u\) and the exterior incomparables therefore number at most \(2+6\). The second proof below needs no separate upper bound on these four chain ceilings.

Insert \(v\) after restoring the chain. Each chain label in \([1,H]\) contributes **one additional true position** of \(v\) in that same gap, preserving all chain order. The total and the number placing \(v\) before \(c\) are, respectively,
\[
N_i=H+\#\{i,j,k,l\text{ in }[1,H]\},\qquad
X_i=\min(j,H)+[i\in[1,H]] .
\]
The second formula counts the base positions through the \(c\)-gap (when legal) plus the position behind a legal \(b\); a \(d\) or \(e\) position cannot precede the tied \(c\). Also \(b\prec a\) holds in all these \(N_i\) insertions exactly when \(i=0\). This restores all original words exactly once. The score may safely be summed over surviving words, but normalized probabilities of those words are not assigned equal weight.

### r2: pay the whole cell \(ba+vc\) before summing the next gap

Fix \(j,k,l\), put \(m=\min(B,j)\), and let \(z\) count \(j,k,l\) in \([1,H]\), counting their occurrences. Summing the exact formula above for \(i=0,\ldots,m\) gives the raw r2 residue
\[
S_{jkl}=3(m+1)\min(j,H)+(1-2m)(H+z)+\min(m,H).
\]
For \(j=0\) this is the reserve \(H+Z\), where \(Z\) counts \(k,l\) in \([1,H]\). For \(j>H\), \(z=0\) and the residue \((m+4)H+\min(m,H)\) is positive. For \(1\le j\le H\), \(S_{jkl}\) is affine on \(0\le m\le j\), with positive \(m=0\) endpoint and \(m=j\) endpoint
\[
F_j=3j^2+4j-(2j-1)(H+1+Z).
\]
In particular \(F_j\ge3j^2-14j+9>0\) when \(j\ge4\), and \(\min(0,F_j)\) is always a valid lower bound for each possibly negative term. For \(H\le4\) the possible first three debts are bounded by \(0,-1,0\). When \(H=5,\ Z\le1\) the same bound applies; for \(H=5,\ Z=2\) they are bounded by \(-1,-4,-1\), paid by the reserve 7. The cases with fewer admissible \(j\)'s only remove allowed debt, so each sum over the true \(j\)-prefix is positive in these regimes. For \(H=6,\ Z\le1\), \(Z=0\) needs at most one unit and \(Z=1\) at most six, both less than the reserve \(6+Z\).

It remains \(H=6,\ Z=2\), so \(1\le k\le l\le6\). The floors for \(j=1,2,3\) are \(-2,-7,-6\) after the reserve 8 has been set aside. The total for a held \((k,l)\) is therefore at least \(6,-1,-7\) for \(k=1,2,\ge3\), respectively, still with the true \(C\)-truncation. If \(k=0\), the exact value is 6 for \(l=0\), 7 for \(1\le l\le6\), and 6 for \(l>6\). If \(D=0\), this already proves positivity. Otherwise the \(l=0,1\) rows have totals at least 6 and 13 provided present, and every subsequent row \(2\le l\le6\) has bound \(7+6-1-7(l-2)=26-7l\): truncating a negative-floor term can only improve this bound. For a terminal \(t\in[2,6]\) the sum of these bounds is \(26t-7t(t+1)/2\), a concave quadratic with end values 31 and 9, both positive. Rows \(l>6\) have \(Z\le1\) and cause no debt. This proves positive r2 residue on every genuine surviving word; the 9 here is a local bound on this particular row summation, not an assertion about the sharp original profile minimum.

### r1: monotone proxy on the true chain domain, then a one-variable convex sum

Use as a lower bound for the \(v\prec u\) hits the genuine insertions in base gap 1: \(Y=1+\#\{i,j,k,l\text{ equal to }1\}\), since \(u\) occurs no earlier than the next surviving letter. As \(N(cv)=N_i-X_i\), the raw r1 residue is at least \(N_i+3Y-3X_i\). Expanded on a held vector, this lower bound is
\[
A=H+3-3\min(j,H)+f(i)+w(j)+w(k)+w(l),\qquad
f(x)=-2[x\in[1,H]]+3[x=1],\quad
w(x)=[x\in[1,H]]+3[x=1].
\]

Group the vectors by their count \(t\) of entries in \(\{0,1\}\) and the fixed list of subsequent entries, all at least 2. The \(t+1\) arrangements of the initial zeros and ones occur together or not at all under the true ceiling constraints, since every ceiling is at least 1. For \(t\ge1\), let \(Z'\) count the subsequent entries in \([2,H]\). A single lower proxy \(G\), constant within each such group, is
\[
G=
\begin{cases}
H+3+2t-9/(t+1)+Z',&t\ge2,\\
H+3-3\min(j,H)+\frac12+Z',&t=1,\\
H+3-3\min(j,H)-2+\#\{j,k,l\text{ in }[2,H]\},&t=0 .
\end{cases}
\]
It is the exact group mean of \(A\) when \(t\ge1\): for \(t\ge2\) the probability \(j=1\) among these \(t+1\) vectors is \(2/(t+1)\), the probability \(i=1\) is \(1/(t+1)\), and the mean count of ones is \(t/2\). For \(t=0\) it agrees with \(A\) except for a loss of 2 when \(i>H\), in which case all four entries exceed \(H\).

The proxy is decreasing in the coordinatewise order on weakly increasing four-tuples. While \(t\) is unchanged this follows from each \(\min(j,H)\) and the decreasing count of qualifying later entries. When advancing one former early entry from 1 to 2 with \(t\ge3\), the term \(2t-9/(t+1)\) drops by more than 2 and the later count can rise by at most 1. At the \(t=2\) to 1 change, \(j\) changes to 2, and \(H+4+Z'\) is replaced by \(H+3-3\min(2,H)+\tfrac12+Z'+[2\le H]\), a decrease. At \(t=1\) to 0, \(i\) moves past 1 and the initial contribution drops from \(1/2\) to \(-2\). These unit increases suffice to compare because coordinates can be advanced right to left while preserving sortedness.

Now take the **auxiliary uniform** measure on all weakly increasing four-tuples in \(\{0,\ldots,8\}\). This finite lattice is closed under coordinatewise min/max, and its uniform mass satisfies the finite FKG lattice condition. The event of satisfying the actual four ceilings is decreasing, as is \(G\); hence its conditioned mean of \(G\) is at least the full-lattice mean. It is nonempty (all zero is admissible). The actual raw r1 score divided by the number of admissible chain vectors is at least this conditioned mean, using the preserved group counts above. This comparison does not give the **original** extensions uniform tuple weights: all \(v\)-insertion multiplicities were already built into \(A\).

For the unrestricted lattice, compute the sum of \(G\) by temporarily taking an eight-letter formal base with wholly free chain shuffles. Fix \(v\) at the \(p\)-th base gap, \(p=1,\ldots,H\), then shuffle the four chain labels with the resulting nine-letter word. There are \(\binom{13}{4}=715\) ways. The count with \(v\prec c\) is
\[
D_p=\binom{12-p}{4}+(p+1)\binom{11-p}{3},
\]
according as no chain label or only \(b\) comes before \(v\). The \(Y\) lower event accounts for the \(715\) completions with \(p=1\). The proxy loses two for each tuple wholly above \(H\). It follows that the unrestricted sum is
\[
F(H)=715(H+3)-3\sum_{p=1}^H D_p-2\binom{11-H}{4}.
\]
Pascal differences give \(D_p-D_{p+1}=(p+2)\binom{10-p}{2}\), and hence \(F(H+2)-2F(H+1)+F(H)=(3H+7)\binom{9-H}{2}>0\) for the required interior differences. Since \((F(2),F(3),F(4))=(227,4,54)\), every integer \(1\le H\le6\) has \(F(H)\ge4>0\). This is an **unrestricted proxy sum**, not an assertion that the actual restricted raw minimum is 4. It makes the true conditional mean positive and finishes the original r1 proof.

Finally sum the two positive raw residues over all real surviving words, separately for each original row. This yields the stated original probability inequalities \(P(c\prec v)+P(v\prec u)\ge2/3\) and \(P(b\prec a)+P(v\prec c)\ge2/3\); the original strict small directions \(P(b\prec a),P(v\prec u)<1/3\) therefore make the same true pair \(c,v\) balanced. No profile-dependent comparator choice, additional case enumeration, or change to either width denominator is used.

## Two-point private chain with three immediate leaves: four structured-finite SMALL/model-4 signs

This is a **structured-finite replacement** for the four fixed comparison banks, not a claim that their sign kernel has been removed. It does not change any source grade or catalogue count. In particular it does not replace or weaken a separate analytic proof of the \(\texttt{abuvcw}\) bank where that proof applies.

**Frozen entrance.** The 085 \(\texttt{small\_lemmas/metadata.json}\) (SHA-256 \(\texttt{bbab5dbdfb130a966aecc6a86e03346df73e388b1478ea54399ec8451c93ddf4}\)), lines 146–253, gives model 4 \(\texttt{three\_successors\_2}\), physical label order \(\texttt{auvwbc}\), complete predecessor masks \((0,1,1,1,0,16)\), and four original literal rows. The true source domain is the complete two-chain \(P\setminus\uparrow a=\{b,c\}\) with \(b<c\), and three genuine immediate private leaves \(u,v,w\) with complete predecessors \(\{a\}\); the set \(Q=\{a,b,u,v,w,c\}\) is a true lower ideal. See the frozen \(\texttt{two\_min\_private/READING.md}\), lines 34–40 (SHA-256 \(\texttt{367951fdcdc0e6fecaf51d321a375b11f413f3d9ea2189bf7e84552d83657681}\)). All actual outside labels are above \(a\). Each of the three leaves has four actual core incomparables (the other two leaves and both chain labels); each chain label has the four actual core incomparables \(a,u,v,w\).

The original score for a row of \(k\) unit inverse comparisons is \(3\sum_{xy}\!N(x\prec y)-kN\), always in actual original-extension counts. In particular row 4 keeps **all four original comparisons**, not just a shorter same-sign alternative.

| Original literal (source line) | Original unit directions, in the displayed order | Exact minimum over the 4,536 vectors |
|---|---|---:|
| \(\texttt{abuvwc}\) (158) | \(vu,ub,wv,cw\) | 58 |
| \(\texttt{abuvcw}\) (183) | \(vu,cv,wc\) | 81 |
| \(\texttt{abucvw}\) (203) | \(cu,wv,vc\) | 126 |
| \(\texttt{abcuvw}\) (223) | \(ba,vu,uc,wv\) | 156 |

### Exact real-slot interface and finite certificate

Hold one actual complete exterior word \(E\) after deleting \(Q\). Give a gap index \(j\) meaning that \(j\) held exterior labels precede a placed core label. For a core name \(i\), \(h_i\) is the number of held exterior labels before its first true successor (or \(|E|\) if none). Because \(Q\) is an ideal, no core name has an exterior predecessor; each nonsuccessor outside it is genuinely incomparable. Thus admissibility consists exactly of the true core order plus the upper gaps, with every same-gap core order counted separately. Authentic source assumptions and D9 imply
\[
h_a=0,\qquad 0\le h_b\le h_c\le5,\qquad
0\le h_u,h_v,h_w\le5.
\]
All actual profiles lie in this 4,536-element box with the chain restriction: \(\binom{7}{2}\,6^3=4536\). Testing the whole box is conservative; not every profile need have an independently realizable full source example.

One exact enumeration is by the \(90=\binom62\,3!\) genuine bare extensions of \(Q\), interleaving the two-chain with the four-name fork. For each bare word \(\pi\), start \(f(0)=1,\ f(j)=0\) for \(j>0\). For each successive named core label \(i\) in \(\pi\), use
\[
f_{\mathrm{new}}(j)=[j\le h_i]\sum_{r=0}^{j}f_{\mathrm{old}}(r).
\]
Then \(\sum_j f_{\mathrm{final}}(j)\) is exactly the number of original completions having that bare word, since the gap labels must be weakly increasing. Multiply this count by the row's bare-configuration score \(\sum_{xy}(3[x\prec_\pi y]-1)\) and take the sum over the ninety bare words.

A second independent calculation traverses states \((I,j)\), where \(I\) is the true core ideal already placed and \(j\) exterior labels have been read. Place an available named core label \(i\notin I\) in gap \(j\) if \(D_Q(i)\subseteq I,\ j\le h_i\); or read the next exterior label, requiring that no needed expired core label is left behind. Finish with every core label placed; after the greatest cap there is at most a unique forced exterior suffix. Put each hit \(x\prec y\) on the edge inserting \(y\) when \(x\in I\); sum the forward count times the backward completion count for these edges. The two computations agree over the exact domain. The table gives the per-row minimum **integer** score at each \(L=\max_i h_i\), not the minima of conditional probabilities:

| \(L\) | Profiles | row 1 | row 2 | row 3 | row 4 (original) |
|---:|---:|---:|---:|---:|---:|
|0|1|84|135|135|156|
|1|23|90|132|135|163|
|2|138|96|129|135|170|
|3|478|102|126|135|177|
|4|1235|93|123|135|184|
|5|2661|58|81|126|191|

For one minimizer per row in cap order \((a,b,u,v,w,c)\), exact \((h,N,\text{hit counts in row order})\) are, respectively:
\[
\begin{array}{c|r|l}
(0,0,0,1,3,5)&620&(222,200,215,209)\\
(0,2,0,1,5,2)&609&(203,178,255)\\
(0,0,0,1,5,0)&246&(110,71,107)\\
(0,0,0,0,0,0)&90&(30,45,52,45).
\end{array}
\]
For example the last line gives \(3(30+45+52+45)-4\cdot90=156\) with the **original** row 4. These are certificate witness profiles, without claiming all four are separately realized by a complete source continuation. Sum the positive raw scores for the chosen **fixed** row over the original exterior words, without changing directions by word or averaging normalized probabilities. Each original literal is thus excluded when all of its fixed inverse probabilities are at most \(1/3\). The finite sign table over the 4,536 profiles still carries the present proof; neither a larger box nor another SMALL model enters this result.
