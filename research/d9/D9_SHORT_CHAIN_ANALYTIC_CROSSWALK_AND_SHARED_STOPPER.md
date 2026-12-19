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

## Three-point private chain with two immediate leaves: two SMALL/model-6 signs

These are the two original \(\texttt{three\_chain\_base}\) scores. The first has a structured-finite proof on its whole domain; the second has a paper subdomain, with an **840-profile sign kernel still carrying the rest**. The complete 1,344-profile integer calculation is retained as an independent check on the combined second proof. This section makes no catalogue-grade change.

**Frozen source and real cutoff gates.** In the same 085 metadata (SHA-256 \(\texttt{bbab5dbdfb130a966aecc6a86e03346df73e388b1478ea54399ec8451c93ddf4}\)), model 6 starts at line 470, physical order \(\texttt{auvbcd}\), complete strict predecessor masks \((0,1,1,0,8,24)\). The two original rows are at lines 482 and 502:
\[
\begin{array}{c|c|c}
\text{literal row} & \text{native triples} & \text{raw fixed score}\\ \hline
3ba+ub+vc & [[3,0,3],[1,3,1],[2,4,1]] & 3(3N(ba)+N(ub)+N(vc))-5N\\
vu+cv & [[2,1,1],[4,2,1]] & 3(N(vu)+N(cv))-2N .
\end{array}
\]
The fixed tagged key digests in order are \(\texttt{8c9ffe162e6228f61ff21c985cf662406e357f84aad1a07a3073da6900ba0ddc}\), \(\texttt{020ae29cb824ffdcc7fc08ecefc7a588c895d65e12cbac8214091bb2387edee6}\); singleton full-source digests \(\texttt{4f076e881fa85a33c17ee514f4d37166988472095498b914537fc4cfe2822b1b}\), \(\texttt{c0f0f876feb5b8c7046d5d187978585c52f4e317c178f785b34038f0b42d98a7}\). The latter source payload has the shared model count 1,624; the actual row-2 count is 1,344.

The frozen \(\texttt{two\_min\_private/READING.md}\) (SHA-256 \(\texttt{367951fdcdc0e6fecaf51d321a375b11f413f3d9ea2189bf7e84552d83657681}\)), lines 3, 34–40 and 46–48, uses the true ideals \(A=P\setminus\uparrow b,\ B=P\setminus\uparrow a\), with \(B\) the **complete** chain \(b<c<d\). The only minimal points of \(A\setminus\{a\}\) are \(u,v\); both have complete predecessors \(\{a\}\). The marked set \(Q=\{a,u,v,b,c,d\}\) is an actual lower ideal, and all exterior labels are above \(a\). Each outside point not in \(A\) succeeds \(b\), and each outside point in \(A\) succeeds \(u\) or \(v\). In the narrower second entrance no true distinguisher in \(A\) above \(u\) and incomparable to \(v\) exists. A point of \(A\) not succeeding \(v\) would then succeed \(u\) and be incomparable to \(v\) (it cannot be a predecessor of the minimal \(v\) in \(A\setminus\{a\}\)), which is forbidden. Thus on **each** actual exterior word, with true first-successor gap ceilings in physical order \((h_a,h_u,h_v,h_b,h_c,h_d)\), one has
\[
h_a=0,\quad 0\le h_u,h_v\le5,\quad 0\le h_b\le h_c\le h_d\le6,\qquad
\begin{cases}
\min(h_b,h_u,h_v)=0 &\text{row 1},\\
\min(h_b,h_v)=0 &\text{row 2}.
\end{cases}
\]
The leaf and chain degree limits follow by subtracting their four and three internal incomparables, respectively, from nine. Empty exterior words have all caps zero. This uses the first **actual** exterior point, not the first point of a relabelled reference or a sampled suffix.

### Original counts: two independent finite recurrences

Apply the slot recurrence of the preceding section, now to the \(40=\binom63\,2!\) legal orders of the three-chain and three-point fork. Given a true held exterior word, each bare-order completion has a weakly increasing slot vector bounded by its named \(h\)'s. The recurrence \(f_{\rm new}(j)=[j\le h_i]\sum_{r\le j}f_{\rm old}(r)\) counts them exactly for each fixed bare order. Multiply by the corresponding **original** integer score and sum. In the independent ideal-by-gap recurrence, each edge either restores one legal core point at its current actual gap or advances to the next held exterior point. The exact oriented hit counts are accumulated at the insertion edge for the second comparison label. Both procedures retain all genuine same-gap orders, preserve all original multiplicities, and agree on the following complete comparison table (sizes and raw minimum scores indexed by \(L=\max_i h_i\)):

| \(L\) | row 1 profiles | row 1 min | row 2 profiles | row 2 min | row 2: \(h_b=0<h_v\), profiles | row 2: \(h_b=0<h_v\), min |
|---:|---:|---:|---:|---:|---:|---:|
|0|1|37|1|58|0|—|
|1|14|44|13|68|6|68|
|2|59|51|52|76|30|78|
|3|156|58|134|75|84|88|
|4|325|65|275|66|180|81|
|5|586|72|491|48|330|57|
|6|483|122|378|20|210|23|
|All|1624|37|1344|20|840|23|

Row 1's all-zero profile gives \(N=40\) with hits \((20,5,14)\) in order \(ba,ub,vc\). For row 2 the minimum over all profiles is witnessed by \(h=(0,0,0,6,6,6)\), \(N=440\), hits \(vu,cv=(220,80)\); the residual branch minimum uses \(h=(0,0,1,0,6,6)\), \(N=464\), hits \((164,153)\). The all-zero row-1 kernel is realized by the bare six-point core. The row-2 minimum profile is also realizable: take six genuine exterior labels above \(a,u,v\), incomparable to the full chain, with their own internal order of width three or four. Every fixed outside word then has this cap, the chain uses exactly nine incomparable names per point, and the resulting poset has width four or five. No realization assertion is needed for the residual sign minimum.

### Row 2: analytic payment when \(h_v=0\) (504 profiles)

First keep \(u\) in gap zero. Restoring \(u\) in any additional positive gap puts \(v\prec u\) and contributes at least one unit of raw score per new original completion, so lowering \(h_u\) to zero gives a conservative bound. For each fixed chain-gap vector let \(i\) be the number of chain names in gap zero. Interleave those \(i\) chain labels with \(a\) followed by the two leaf orders. The gap-zero completion counts at \(i=0,1,2,3\) are
\[
N_i=(2,8,20,40),\qquad N_i(vu)=N_i/2,\qquad N_i(cv)=(0,0,9,26).
\]
For example \(N_i(cv)=\sum_{r=2}^i[(r+1)(i-r+1)+\binom{r+2}{2}]\), by placing \(r\) chain labels before \(v\) and using either genuine leaf order. Hence the original integer residues for \(i=0,1,2,3\) are \((-1,-4,17,58)\).

Put \(D_0=h_d\). There is exactly one all-zero chain vector and exactly \(D_0\) vectors with two zeros (only \(d\) in a positive gap). At most \(\binom{D_0+1}{2}\) vectors have one zero and at most \(\binom{D_0+2}{3}\) have no zero, using the true weak gap order with all later gaps at most \(D_0\). Thus on each held real exterior word the row-2 raw residue is at least
\[
F(D_0)=58+17D_0-4\binom{D_0+1}{2}-\binom{D_0+2}{3}.
\]
Its second finite differences are negative for \(D_0\ge0\). On the integer interval \(0\le D_0\le6\), the minimum is therefore at an endpoint; \(F(0)=58,\ F(6)=20\). This pays the whole \(h_v=0\) subdomain directly, with all true multiplicities. The other subdomain \(h_b=0<h_v\) is still covered by its 840-case exact table, minimum 23; no proof avoiding that kernel is used here.

Finally sum integer scores separately for each original fixed row over all complete exterior orders, never giving normalized conditional probabilities equal weight. The two entrances and their ancestor hypotheses remain separate: a new exterior point waiting for \(a,u\) alone would still allow the first gate but is a genuine distinguisher, not a continuation of the second.

## Three-point private chain with three immediate leaves: seven SMALL/model-5 banks

This append records one complete **4,661-profile structured-finite fallback** and the independently reviewed short proofs indicated below. Only r2 and r3 here have a proof that removes their dependence on that common finite fallback. The earlier crosswalk remains a historical statement about separate arguments; no source key, grade or coverage statistic is updated by this append.

**Frozen source and original directions.** The same 085 \(\texttt{small\_lemmas/metadata.json}\) (SHA-256 \(\texttt{bbab5dbdfb130a966aecc6a86e03346df73e388b1478ea54399ec8451c93ddf4}\)), model 5 from line 257, has physical word \(\texttt{auvwbcd}\) and complete masks \((0,1,1,1,0,16,48)\). The first seven original rows are listed below; each has one original literal identity. Their sorted tagged-key digest is \(\texttt{12ebacc6b1e1d180cf801d6fdacb303248a864223688df52680fde09db96630e}\), the corresponding frozen full-source digest \(\texttt{b9c28e3ab5dd4b8f8c100515ac713e07a62d2631a9085ee9755113f9482e8382}\). The historic source profile count was 7,000 per row, not the profile count of the new six-label recovery. The original setup also appears in the [three-chain short-chain entrance](https://github.com/YinzhuCheng/one-third-two-thirds/blob/d1c1fbc640db1f07e780c3adefee5856c93b994d/research/d9/D9_W4_THREE_SUCCESSORS_3_CHAIN_PREFIX_PAPER_2026-12-12.md#L3-L13).

Use \(\delta_E(xy)=3N_E(x\prec y)-N_E\) for integer counts after freezing a whole real exterior word (not an exterior probability). Define four fixed prices
\[
Q_3=\delta(ub)+\delta(vu)+\delta(wv)+\delta(cw),\quad Q_2=\delta(vu)+\delta(cv)+\delta(wc),\quad
Q_1=\delta(cu)+\delta(vc)+\delta(wv),\quad Q_0=\delta(uc)+\delta(vu)+\delta(wv).
\]

| r, literal (line) | Original inverse comparisons (unit weights) | Fixed price used here |
|---|---|---|
| r1 \(\texttt{abuvwcd}\) (270) | \(vu,ub,wv,cw\) | \(Q_3\), same score; finite |
| r2 \(\texttt{abuvcwd}\) (295) | \(vu,cv,wc\) | \(Q_2\), same score; paper below |
| r3 \(\texttt{abuvcdw}\) (315) | \(cv,wd\) | \(Q_2\), replacement by three actual inverses of the same literal; paper below |
| r4 \(\texttt{abucvwd}\) (330) | \(cu,wv,vc\) | \(Q_1\), same score |
| r5 \(\texttt{abucvdw}\) (350) | \(cu,wd\) | \(Q_1\), replacement |
| r6 \(\texttt{abucdvw}\) (365) | \(wv,vd\) | \(Q_1\), replacement |
| r7 \(\texttt{abcuvwd}\) (380) | \(ba,vu,uc,wv\) | \(Q_0\), replacement omitting \(ba\) |

Every new direction above is an inversion of its **own** original named word, not a new choice after exterior conditioning. In particular \(Q_2\) for r3 is not an identity with the original two-term score \(cv+wd\). For r4–r7 the conservative certificate retains the finite fallback and the signed short table below; it does not assert a catalogue grade.

### One common 4,661-profile fallback for the four prices

The real source separator is the entire private chain \(P\setminus\uparrow a=b<c<d\), opposite the three genuine immediate private leaves \(u,v,w\) of \(a\) (full \(D=\{a\}\)); the full retained seven-label set is an ideal. For this calculation retain only the six-point lower ideal \(Q=(a,b,u,v,w,c)\), complete masks \((0,0,1,1,1,2)\), and keep \(d\) **in** the complete actual exterior word. All exterior labels other than \(d\) succeed \(a\). With true upper stopping gaps \(h\) in this six-label physical order, D9 gives \(h_{\rm leaf},h_b,h_c\le5\) (four true internal incomparables each), and \(0\le h_b\le h_c\).

- If \(h_a=0\), the common box has \(\binom72\,6^3=4536\) profiles, exactly the same six-label counting interface as model 4, but with these four prices.
- Otherwise the first held exterior label is precisely \(d\), the only exterior incomparable to \(a\); consequently \(h_a=1,\ h_b=h_c=0\), and \(1\le h_u,h_v,h_w\le5\) since the earliest exterior label is incomparable to all three. This gives \(5^3=125\) extra profiles. There is no global zero cutoff assumption for any leaf in the first case.

For each price, use the **same** original completion algorithm above: the 90 bare six-point words weighted by the weak-gap recurrence, or the independent ideal-by-gap calculation recording a comparison at the insertion of its second endpoint. This retains all same-hole named orders and the fixed full exterior, including \(d\). The two-shell raw minima are
\[
\begin{array}{c|r|rrrr}
&\#&Q_3&Q_2&Q_1&Q_0\\ \hline
h_a=0&4536&58&81&126&156\\
h_a=1,\ h_b=h_c=0,\ 1\le h_{\rm leaf}\le5&125&270&315&315&132\\
\text{union}&4661&58&81&126&132
\end{array}
\]
so the full certificate is independent of all refinements below. Raw residues are summed over actual exterior words, with their exact completion multiplicities. Do not replace this box by the much larger old source profile table, and do not charge four separate kernels for the one common insertion calculation.

### r2 and r3: corrected first-gap payment, with the sharp conditional bound \(Q_2(E)\ge81\)

First require \(a\) in gap 0 and fix the actual skeleton preserving \(a,b,u,c\) together with the whole exterior word. The two missing leaves \(v,w\) have true initial segments of available positions after \(a\), of lengths \(V,W\). Let \(I,J\) count the actual positions after \(a\) and respectively before \(c,u\) (use \(I=0\) if \(c<a\)). Thus \(p=\min(V,J)\). All split holes produced by the actual \(u\) remain; no older computation treating \(u\) as merely a cutoff rather than a real splitting label is used.

On a single completed word, \(Q_2/3=[v\prec u]+[w\prec c\prec v]-[v\prec c\prec w]\). The first term in this held skeleton has count \(pW+\min(p,W)\), the increment being the second legal same-hole leaf order. The opposite \(c\)-sides in the last terms have no such increment. Their difference gives
\[
F=W\bigl(p-\min(V,I)\bigr)+V\min(W,I)+\min(p,W). \tag{5.1}
\]
When \(u,c\) both use gap 0, \(b\) also uses gap 0. The six real \(a,u;b,c\) orders \((aubc,abuc,abcu,bauc,bacu,bcau)\) in (5.1) give in order
\[
5+3h_v-2h_w,\quad 10+3h_v-h_w,\quad 15+2h_v+h_w,\quad
4+2h_v-h_w,\quad 8+h_v+h_w,\quad 3+h_w.
\]
Thus this always present real group gives \(F_0=45+11h_v-h_w\ge40+11h_v\).

If \(u\) is late and \(c\prec u\), each word already has \(v\prec u\) or \(c\prec v\). If \(u\prec c\), then \(J\ge2,\ W\le9\). Formula (5.1) is nonnegative for \(V\le J\) or \(W\le I\). Otherwise \(V\) cannot equal \(I\): \(c\) is not a true \(v\)-successor and in the skeleton the last admissible position cannot stop between the two sides of \(c\). Separate \(V\le I-1\) from \(V\ge I+1\); (5.1) is decreasing in the first range, increasing in the second. The respective bounds
\[
I(I-1)-(I-1-J)W+J,\qquad I(I+1)-(I-J)W+J
\]
are at least \((I-5)^2+4,\ (I-4)^2+4\), using the actual ranges. Hence late \(u\) never needs the first-gap reserve.

For \(u\) early and \(c\) at actual late gap \(t\ge1\), write \(x=h_v\). If \(h_w<t\), \(w\prec c\) already holds in each word. Otherwise \(W>I\), and the skeleton score is nonincreasing in \(W\), so use \(h_w=5\) for a lower bound. With \(b\) at gap 0 the actual skeleton prefixes are \(b,a,u;\ a,b,u;\ a,u,b\), with \((I,J)=(t+2,1),(t+3,2),(t+3,1)\). For \(b\) in actual gap \(1\le j\le t\) use \((t+3,1)\), keeping the true same-gap order \(b\prec c\) at \(j=t\). Equation (5.1) gives the following lower values \(A_*,B_*,C_*\) for the three prefixes and \(C_*\) or \(D_*\) for each possible late \(b\):
\[
\begin{array}{c|rrrr}
& A_* & B_* & C_* & D_*\\ \hline
t\le x & 9-(t+2)(5-x) &20-(t+3)(5-x)&10-(t+3)(5-x)& C_*\\
t>x &9-(x+2)(6-t)&20-(x+3)(6-t)&10-(x+3)(6-t)&10-(x+2)(6-t)
\end{array}
\]
In the second row use \(C_*\) when \(j\le x\), \(D_*\) otherwise. If \(t\le x-1\), then \(A_*\ge0,\ B_*\ge8\); \(C_*\) can be negative only at \(t=1\) and then at most two terms cost two units each. If \(t\ge x+2\), \(A_*\ge(t-3)^2,\ D_*\ge1,\ C_*\ge(t-2)(t-3)-2,\ B_*\ge8\); at most \(x+1\le4\) terms of \(C_*\) are present. Consequently only the **two actual adjacent layers \(t=x,x+1\)** can require payment.

In those two layers the first three lower terms agree:
\[
A_*=x^2-3x-1,\quad C_*=x^2-2x-5,\quad B_*=C_*+10;
\]
the second can have one additional late \(b\) term \(A_*+1\). Put \(T_*=A_*+B_*+C_*+x\min(0,C_*)\); the two lower bounds are \(T_*,T_*+\min(0,A_*+1)\), with absent layers or positions charged only by negative part. At \(x=1\) they are \(-11,-13\), and the always real first-gap reserve gives \(51-11-13=27\). Otherwise \(A_*\ge-3,\ C_*\ge-5\) by integer \(x\ne1\); the two possible debts are at most \(3+5x,\ 5+5x\), leaving \(32+x>27\). Thus \(Q_2(E)\ge3\cdot27=81\). If \(h_a=1\), first apply the same proof to the real subfamily with \(a\) in gap 0. In every additional word \(b<c<d<a<u,v,w\) (with the leaves still unordered), hence \(cv=1,\ wc=0\) and \(Q_2/3=[v\prec u]\ge0\).

True boundary checks: the six-point head with complete suffix masks \((5,77,239,495,1007)\) has a unique exterior word and \(Z=609,\ (vu,cv,wc)=(203,178,255),\ Q_2=81\) (private chain length two). The true three-chain full masks \((0,0,1,1,1,2,34,5,141,399,911)\), with \(d\) physical 6, attain these same counts on exterior \(\texttt{7,8,6,9,10}\), but its full score is 969, not 81. The real six-hole control \((0,0,1,1,1,2,5,77,207,495,1007,2031)\) gives \(Z=867,(vu,cv,wc)=(289,197,378),Q_2=-9\); only \(w\) exceeds D9, reaching ten incomparable names. It is a boundary outside D9 (and not a three-chain source counterexample). The proof above uses neither the superseded layer values from the calculation that omitted \(u\)'s hole split nor the 4,661-profile fallback.

### r4–r7: signed seven-negative-suffix reduction

For \(Q_1\) put \((x,y,p,q)=(u,c,b,a)\), for \(Q_0\) put \((x,y,p,q)=(c,u,a,b)\). Here \(p,q\) name the true predecessors of \(y,x\), respectively, and \(v,w\) always wait for \(a\). Each bare word has signed degree \(D=[y\prec x]+[v\prec y]+[w\prec v]-1\) in units of score divided by three. Let \(A(R)\) be the sum of \(D\) over all bare words ending in a given nonempty named suffix \(R\) of length at most five. The empty-late totals for \(Q_1,Q_0\) are respectively \(45,52\). The seven negative suffix values (the same for both prices) are
\[
(vw,yvw,pyvw,xyvw,pxyvw,xpyvw,qxyvw):\qquad(-3,-3,-1,-2,-1,-1,-1).
\]
They are obtained by restoring whole early prefixes of the only three bare words having negative degree and retaining all positive words with matching suffixes; alternatively use each of the 90 bare words and add its degree to every nonempty proper suffix. All other suffix totals are nonnegative.

In gap \(i>0\) let \(F_i=\{z\in Q:h_z\ge i\}\), nested true upper sets, no positive gap allowing both \(a,b\). For first occupied gap \(i\), put \(F=F_i\); for second occupied gap \(j>i\) put \(G=F_j\). The one-gap total is \(C_1(F)=\sum_{R\subseteq F} A(R)\) over proper nonempty ordered suffixes. The exactly two-gap total \(C_2(F,G)\) multiplies each such \(A(R)\) by the length of the longest final segment of \(R\) lying in \(G\), **capped by \(|R|-1\)** so the first occupied gap is nonempty. For \(k\) additional occupied gaps, at most \(\binom{\ell}{k+1}\) cuts of that final segment of usable length \(\ell\) are possible; apply this bound only to negative \(A(R)\).

The independently checked small sums (two columns \(Q_1/3,Q_0/3\)) are
\[
\begin{array}{c|rr@{\qquad}c|rr}
F&C_1(F)&& (F,G)&C_2(F,G)&\\ \hline
vw&9&12&(yvw,vw)&-6&-6\\
xvw&57&75&(pyvw,vw)&-8&-8\\
qxvw&60&96&(pyvw,yvw)&20&6\\
yvw&32&28&(xyvw,yvw)&61&62\\
pyvw&41&28&(pxyvw,yvw)&106&70\\
xyvw&147&158&(qxyvw,yvw)&75&98\\
pxyvw&207&170&&&\\
qxyvw&165&248&&&
\end{array}
\]
If \(F\) omits \(v\) or \(w\), all suffixes contribute nonnegatively. To verify the totals retaining both, for first gap \(i\) and second gap \(j\), set \(r=5-i,\ s=5-j\). The additional columns of cuts cost at most \(\binom{s}{k}\) choices for \(k\) further occupied gaps. The following grouped lower bounds include all possible second and later gaps:

- For \(F=vw,xvw,qxvw\), only \(vw\) can give debt, at most \(3r\) below \(C_1(F)\). For \(F=yvw\), use \(28-6r-3\binom r2\).
- For \(F=pyvw\), if \(G\) lacks \(yvw\) the deficit after fixing the second gap is at most \(8+4s\); if \(G\) contains \(yvw\), the lower bound is \(6-6s-\binom s2\ge-8-4s\) for \(0\le s\le3\). Thus the combined lower bound is \(28-8r-4\binom r2\).
- For \(F\supseteq xyvw\), a \(G\) lacking \(yvw\) makes the longest negative usable suffix at most two, giving lower bound \(-19-8s\). For \(G\supseteq yvw\), the relevant two-gap table gives at least 61; enlarging \(G\) can add at most two negative length-four suffix payments, so 50 suffices. The three-, four-, and five-gap negative costs have coefficients at most \(24,11,2\) from the seven-entry table (no \(F\) contains both \(p,q\)). Thus use \(50-24s-11\binom s2-2\binom s3\). Taking the smaller of these two bounds for \(s=0,1,2,3\) gives \(-19,-27,-35,-57\), total cost at most 138, against \(C_1(F)\ge147\).

The worst complete first-gap group over the categories is therefore bounded below by \(0,0,0,-8,-28\) for \(r=0,1,2,3,4\). Each real first occupied gap occurs only once in this sum, apart from the separate empty-late group. This gives \(Q_1(E)\ge3(45-8-28)=27\), \(Q_0(E)\ge3(52-8-28)=48\) on the real gate. The short proof still keeps the displayed fixed integer suffix tables; the section retains the common finite certificate and does not infer any grade or wider cutoff. The seven original source identities are not new coverage entries merely because different proofs or legal fixed directions are recorded here.

### Model 6, row 2: paper completion on the remaining \(h_b=0<h_v\) gate

This supplements rather than edits the original model-6 certificate and its 840-profile receipt above. The independently signed argument below proves the residual case for the **same** score \(S=3N(vu)+3N(cv)-2N\) on the **same genuine source domain**. In conjunction with the prior \(h_v=0\) proof, the 1,344-profile r2 check is now a corroboration and no longer carries the sign. The separate r1 score \(3ba+ub+vc\) is not affected.

Hold the complete original exterior word. Since \(h_a=h_b=0\), both \(a,b\) stay in gap 0. Write \(C=h_c,D=h_d\) with \(0\le C\le D\le6\); let \(p,j\) be the actual gaps of \(u,v\), respectively. Every weak pair of \(c,d\) gap assignments is restored with all allowed same-gap orders. All expressions here are **raw scores of original completions**, not group probabilities.

An elementary partial sum used in both cases is
\[
\begin{aligned}
V_j(C,D)={}&\sum_{i=1}^{\min(C,j-1)}\bigl(D-i+1+[j\le D]\bigr)
-[j\le C](D-j)\\
&\ -2\sum_{i=j+1}^{C}(D-i+1),\qquad j\ge1 .
\end{aligned}
\tag{6.al}
\]
It describes \(c\) in a **positive** gap \(i\) with \(d\) no earlier than \(i\), when \(u\) is already strictly before \(v\) in the held outside-gap order. If \(i<j\), \(cv\) holds, and \(d\) sharing \(j\) adds one positive contribution. If \(i=j\) and \(d>j\), the two named \(c,v\) orders give \(-2+1=-1\); if both chain labels tie with \(v\), the three orders give \(-2+1+1=0\). If \(i>j\) the score is \(-2\) per completion. Thus the formula includes the actual tie orders. \(V_j(C,D)\) increases up to \(i=j-1\), then has nonpositive increments, so its minimum over \(C\) is at \(0\) or \(D\). If \(j>D\), all its terms are nonnegative. For \(1\le j<D\), in the endpoint \(C=D\), shifting \(j\) to \(j+1\le D\) changes \(V_j(D,D)\) by \(3(D-j)+3>0\), directly by its two adjacent gap contributions. These endpoint facts require no profile signs.

**\(u\) in gap \(p=0\).** At \(j=0\), the score from \(c=d=0\) is 58; \(c=0<d\) gives \(17D\); the remaining \(c>0\) vectors give \(-4\) apiece. These are the same first-gap interlacings tabulated in the \(h_v=0\) proof. Thus the \(j=0\) contribution is at least
\[
58+17D-2D(D+1).
\]
For \(j\ge1\), \(a,u\) form a two-name chain in the initial gap with the initial private chain prefix. When \(c=d=0\) there are ten initial orders; when \(c=0<d\) there are six, and a tied \(d,v\) adds another six. If \(c>0\), the initial \(a,u,b\) has three orders. Therefore the exact \(j\)-score is
\[
10+6D+6[j\le D]+3V_j(C,D).
\]
For \(j=1\le D\), its two endpoint values at \(C=0,D\) are \(16+6D\) and \(19+6D-3D^2\), with the latter no greater. Hence the combined \(j=0,1\) score is at least \(77+21D-5D^2\), with endpoint minimum 23 on \(1\le D\le6\). If \(D=0\) there is no negative gap-1 case. The true gate \(0<h_v\) makes gap 1 available whenever this payment is needed.

For \(2\le j\le D\), take the **smaller** of the \(C=0\) bound \(16+6D\) and the \(C=D\) bound \(25+6D-3(D-2)(D-1)\) obtained at \(j=2\), using monotonicity in \(j\) on the latter endpoint. Both are positive for integer \(2\le D\le6\) (the concave second expression has endpoints 37 and 1). It would be invalid to use only the latter at \(D=2,3\), when the other endpoint is lower. All \(j>D\) contribute positively. Thus this fixed \(u\)-gap is paid over its genuine \(v\)-prefix.

**\(u\) in gap \(p\ge1\).** If \(j<p\), each word has \(vu\) and hence score at least \(+1\). If \(p>h_v\), there is no \(j=p\) layer and the earlier layers already suffice. Otherwise the actual \(j=p\) layer has the lower bound
\[
20+15D-D(D-1)\ge20.
\tag{6.tie}
\]
Indeed, when \(c=d=0\) the four permutations of \(a\) with \(b<c<d\) contribute \(4\cdot5\), because \(u,v\) have two orders and \(cv\) is certain. For \(c=0<d\), there are three initial orders and at least five units per \(d\)-gap (a tie with \(d\) only adds positive weight). If \(c<p\), the \(cv\) hit is certain. If \(c=p\), \(cv\) holds in at least half the true same-hole orders: exchange \(v\) and \(c\) in an opposite word, moving \(c\) earlier without breaking its order with any tied \(d\). The \(vu\) count is exactly half by symmetry of the two leaves in their common gap, so the \(c=p\) part is nonnegative. If \(c>p\), there are two initial \(a,b\) orders and the two leaf orders at \(p\), with raw score \(-2\) for each \((c,d)\) assignment. There are at most \(D(D-1)/2\) such assignments, since \(c\ge2\). This gives (6.tie) rather than treating the tied layer as a probability half without the other multiplicities.

For \(j>p\), separately restore the real split positions of \(u\) if \(c\) or \(d\) occurs in gap \(p\). All such extra interlacings have \(cv\) (because \(p<j\)); retaining just one legal \(u\) position there only lowers the raw score. The initial counts for \(c=d=0,\ c=0<d,\ c>0\) are now 4, 3 and 2. Therefore a lower bound for the held \(j\)-score is
\[
4+3D+3[j\le D]+2V_j(C,D).
\]
If \(j>D\) it is positive directly. If \(3\le j\le D\), use **both** endpoint bounds: \(7+3D\) at \(C=0\), and \(15+5D-2(D-3)(D-2)\) at \(C=D,\ j=3\) (thereafter nondecreasing in \(j\) through \(j=D\)). Both are positive for integer \(3\le D\le6\) by the two end values in \(D\). Only \(p=1,j=2\le D\) may cost anything. Its two endpoint bounds are \(7+3D\) and \(13+3D-2(D-2)(D-1)\); the latter costs at most 9 on \(2\le D\le6\). This case implies \(h_v\ge2\), so in this very same real word the \(j=p\) term of (6.tie) is present and alone pays the deficit once. No payment crosses to another \(u\) gap or exterior word.

All actual \(u\)-gaps and their original \(v\) prefixes have now been counted or conservatively paid on their own exterior word. In particular the expected earlier finite minimum 23 in the residual gate is attained by \(p_{\max}=h_u=0,\ h_v=1,\ C=D=6\), now also realized by the complete masks \((0,1,1,0,8,24,11,79,207,463,975,1999)\) in the same physical order followed by six exterior chain labels. The first exterior point waits for \(a,u,b\) but not \(v\); the second waits for \(v\); none waits for \(c,d\). The two latter core labels each have nine incomparable points and no other point has more. Full ideal counting gives \(N=464,\ (N(vu),N(cv))=(164,153)\), hence 23. This is a check, not an input to the bound. The fixed r2 numerator is strictly positive under the complete native \(\min(h_b,h_v)=0\) gate by this completion and the \(h_v=0\) argument. No grading or wider-entry claim is made.

## The ONE terminal route: a finite short-window certificate and the two unequal stoppers

This section gives a single reproducible **structured finite** proof for three frozen SMALL rows: model 7, r4 (short entrance), and model 9, r2/r3 (the two unequal-stopper parents). It uses the recorded prices, not a surrogate whose directions or domain differ. The equal-stopper parent is already proved in [the paper proof above](#paper-proof-for-the-shared-stopper) and is not another entry here.

### 1. The actual entrance and selection of one global bank

Use the retained lower ideal \(H=(a,b,u,v,c,d,w)\) with complete masks
\[
 (0,0,1,1,2,18,5).
\]
Thus \(b<c<d\) is the full private chain outside \(\uparrow a\), the two immediate leaves are \(u,v\), and \(w\) is above \(u\) with complete lower set \(\{a,u\}\). The **unique minimal** distinguisher assumption in this entrance means that every exterior point in \(P\setminus\uparrow b\) that is above \(u\) but not above \(v\) waits for \(w\): the set of such distinguishers has unique minimum \(w\). In particular an exterior point not waiting for \(b\) or \(v\) waits for \(w\). To see this, it lies in the down ideal \(P\setminus\uparrow b\), and in that ideal every point above \(a\) lies above a genuine immediate leaf \(u\) or \(v\). All exterior labels really lie above \(a\). This proves the true **first-exterior** condition, not an assumption on a uniformly sampled deleted poset.

Take a fixed complete original exterior word. Its actual gap cutoffs, in physical head order, are \(h=(0,B,U,V,C,D,W)\), where \(h_i\) is the last gap before the first genuine exterior successor of \(i\), or the final gap if none. The structural caps are
\[
 0\le B\le C\le D\le5,\qquad 0\le U\le W\le5,\qquad
 0\le V\le4,\qquad \min(B,V,W)=0.                       \tag{S}
\]
Every private-chain label and \(w\) already has four core incomparables; \(v\) has five. As the head is an ideal, earlier exterior points not above a core label are genuinely incomparable to it. The last condition is from the first-exterior condition (and is automatic for an empty exterior). These caps define 3,080 conservative gap vectors, not necessarily realizable continuations.

The common majority literal is \(\mathtt{abuvcwd}\). Write \(N\) for the number of completions of the actual exterior word and \(N(ij)\) for the number having \(i\prec j\). Define \(\delta(ij)=3N(ij)-N\). There are two exhaustive alternatives.

- **No actual long exterior word**: every actual exterior word misses at least one of \(C\ge4,D=5,W\ge4\). Use only the raw short score
  \[
  S_0=5N(vu)+3N(ub)+6N(cv)+N(wc)-5N.
  \]
  It is one third of the corresponding weighted sum of the \(\delta\)'s. The proof below checks every short vector satisfying (S).
- **At least one actual long exterior word**: let \(R=P\setminus H\) and \(F_i=R\setminus U_P(i)\), where \(U_P(i)\) is the complete strict successor set. The first five exterior labels of a long word exhaust \(F_d\), and the first four lie in \(F_c\cap F_w\); moreover \(F_c\subseteq F_d\) and \(|F_w|\le5\). Thus choose the following branch from actual sets in the complete poset, **before** summing any conditional scores:
  1. If \(F_d=F_w\), use \(\delta(dw)\) and the previously proved shared stopper.
  2. Otherwise \(|F_d\cap F_w|=4\). If \(|F_c|=4\), then necessarily \(F_c=F_d\cap F_w\); use \(Q_2=6\delta(vu)+5\delta(cv)\).
  3. In the remaining case \(F_c=F_d\); use \(Q_3=9\delta(vu)+10\delta(cv)+4\delta(wc)\).

For every original exterior word, its cutoff \(h_i\) is the length of its initial run in \(F_i\). Consequently case 2 gives
\[
 C=\min(D,W)\le4
\]
on **every** word, including short ones. Case 3 gives
\[
 C=D,\qquad \min(D,W)\le4
\]
on **every** word. The same bank is used throughout each whole poset in the long alternative; the short score is not used as a credit in it. The displayed directions are genuine incomparable pairs against the literal: in particular the literal has \(w\prec d\), \(u\prec v\prec c\), \(b\prec u\), and \(c\prec w\). Strict positivity of the selected bank after summing over the original law is incompatible with every one of its inverse directions having probability \(<1/3\).

### 2. Integer certificate in actual gaps

The three short rows below form a disjoint partition of the complement of the actual long shape within (S). The long rows are determined by complete sets as above; they are not additional disjoint samples of short continuations. The minima are raw, in the score units displayed in §1.

| Domain relative to (S) | Score | Vectors | Minimum | One minimizing \((B,U,V,C,D,W)\) |
| --- | --- | ---: | ---: | --- |
| \(C\le3\) | \(S_0\) | 2,440 | 80 | \((0,0,1,3,5,5)\) |
| \(C=D=4\) | \(S_0\) | 205 | 137 | \((0,0,0,4,4,0)\) |
| \(C\ge4,\ D=5,\ W\le3\) | \(S_0\) | 226 | 2 | \((0,0,1,5,5,3)\) |
| \(C=\min(D,W)\le4\) | \(Q_2\) | 815 | 170 | \((0,0,1,4,5,4)\) |
| \(C=D,\ \min(D,W)\le4\) | \(Q_3\) | 945 | 68 | \((0,0,1,5,5,4)\) |

Two distinct counts give these entries. For the first method, in each of the 105 bare linear extensions of \(H\) let \(f_0(j)=[j=0]\); use gaps \(j=0,\ldots,\max_i h_i\). On the next bare label \(i\), apply
\[
 f_{\rm new}(j)=[j\le h_i]\sum_{k=0}^j f_{\rm old}(k).
\]
The sum of the final \(f\) is exactly the multiplicity of the bare word. This counts all weakly increasing gap sequences, keeping each allowed same-gap order as a distinct bare word. Add this multiplicity to the corresponding hit counts. The fixed exterior suffix after the largest cap contributes no multiplicity.

For the second method let \(A(j,I)\) count paths with exactly the first \(j\) real exterior labels passed and core ideal \(I\) restored, carrying also the five totals for \(vu,ub,cv,wc,dw\). Start at \((0,\varnothing)\) with count 1 and all hit totals zero. From \((j,I)\) place a core label \(i\notin I\) if \(j\le h_i\) and the complete core predecessors of \(i\) are in \(I\). On this move inherit every hit total and add the present path count to each hit whose second label is \(i\) and whose first label is in \(I\). Alternatively pass the next exterior label if no unplaced core label has cutoff \(j\), inheriting all counts. At \((\max h_i,H)\) evaluate the score in each applicable table row. The two methods agree on the raw vector of counts for all 3,080 vectors in (S). To reproduce the domains, iterate \(D=0,\ldots,5,\ C=0,\ldots,D,\ B=0,\ldots,C,\ W=0,\ldots,5,\ U=0,\ldots,W,\ V=0,\ldots,4\), retaining the true first-exterior test in (S), then apply the displayed row predicates. No old native verifier or assertion of a pure-paper replacement is needed.

### 3. Complete-mask calibrations and the indispensable case-2 gate

Use physical order \(a,b,u,v,c,d,w\), then the listed exterior chain. The first five rows below realize the minimizing vectors, with the count shown; the last is a control. The supplied masks are **complete** predecessor masks of the new exterior labels.

| Domain/check | Exterior masks | \(N\) | Selected raw score |
| --- | --- | ---: | ---: |
| short, \(C\le3\) | \(7,143,399,927,1951\) | 2,878 | \(S_0=80\) |
| short, \(C=D=4\) | \(79,207,463,975\) | 435 | \(S_0=137\) |
| short, \(W\le3\) | \(7,143,399,975,1999\) | 2,247 | \(S_0=2\) |
| case 2 | \(7,143,399,911,2015\) | 2,645 | \(Q_2=170\) |
| case 3 | \(7,143,399,911,1999\) | 2,711 | \(Q_3=68\) |
| omit the case-2 cap \(\le4\) | \(7,135,399,911,1935\) | 4,155 | \(Q_2=-315\) |

In the final fixture the actual cutoff is \((B,U,V,C,D,W)=(0,0,2,5,5,5)\), with \(N(vu)=1005,N(cv)=1820,N(dw)=1558\). It is a true width-four D9 poset. It has \(C=\min(D,W)\) but not \(C\le4\); the 875-vector domain with only the equality has minimum \(-315\) at precisely this vector. This is the **equal-stopper** parent, where the correct bank instead gives \(\delta(dw)=519\). In the case-3 fixture the case-2 bank also gives \(-178\), while the correct bank gives 68. These are tests of incorrect routing, not failures of the properly chosen bank or of the balanced-pair conjecture. The raw calibrations do not assert all the upstream majority assumptions on each fixture.

### 4. Frozen source and limits of this replacement

The 085 SMALL metadata SHA-256 is `bbab5dbdfb130a966aecc6a86e03346df73e388b1478ea54399ec8451c93ddf4`. The common source physical order is \(\mathtt{auvbcdw}\) with masks \((0,1,1,0,8,24,3)\); this is the same head as above with a different indexing order. The frozen rows are model 7 r4 `15term_short` (metadata L592), model 9 r2 `case2` (L853), and model 9 r3 `case3` (L868), all attached to the literal \(\mathtt{abuvcwd}\) by their routes. The short score and both parent prices agree with those rows. The three tagged-key/full-source sorted JSONL SHA-256 values (full-source model-profile convention) are `41b57c9b0ebdd0d51b2c931259d8917a8b317e3d10652a353bbd378a54c555b9` and `dc14d1893b90609071b3ada62892453d21ecfe1ab52a2427622349037cf67538`. The source tags distinguish the three original banks despite the common literal. They are disjoint from the separate ONE/TWO eleven-bank replacement.

The [historical terminal routing](https://github.com/YinzhuCheng/one-third-two-thirds/blob/5d50d800f248554a44bb5c50daf8b47965741e5b/research/d9/D9_TWO_LEAF_TERMINAL_BANKS_AND_WIDTH3_M8_UPDATE.md#L3-L21) records the abstract 3,499/3,780 old short-window check and the 2,082/945 old parent profile occurrences. This proof restricts to the physically forced first-exterior gate and, in case 2, the true set intersection. It does not claim to have checked the larger old abstract tables. The explicit new finite certificate remains load-bearing; there is no claim here about a change of any live grade, count, or rate.

## Chain-end windows from the Neon mechanism: single and double predecessor forks

**Attribution.** The external Neon contribution proposed fixing the entire fork skeleton and counting the atomic gaps it leaves for the private chain. The two results below are independent, repaired derivations of that mechanism (separately checked by two reviewers). They keep the original integer weights. No external manuscript or correspondence is reproduced. These are two different genuine domains, not a single rule for all forks; the three-immediate-leaf gap analysis remains separate and has not been made table-free here.

### A. One extra predecessor at the fork: the last five gaps suffice

Let \(H\) be the true lower ideal on \(a,u,v,w,b,c,d\) with exactly the relations generated by \(a<u<w,\ a<v,\ b<c<d\). Fix the complete original exterior word \(E\). Use \(h_x\) for the last gap before the first genuine exterior successor of \(x\), or the final gap if none. Assume only \(h_b\le h_c\le h_d=D\le5\); the other caps need not be bounded. The score of a completion is \(3[u\prec b]+3[c\prec w]-2\). If \(S_j\) is the sum with \(d\) in real exterior gap \(j\), then each \(S_j>0\) for \(j<D-4\) and
\[
 \sum_{j=\max(0,D-4)}^D S_j>0.
 \tag{N1}
\]
These are assertions about sums over the actual fork skeletons, not positivity of each one.

Fix the genuine placement of \(a,u,v,w\) among \(E\). Write \(t_x\) for a fork point's exterior gap. A gap \(i\) containing \(k_i\) fork points becomes \(k_i+1\) atomic gaps \([L_i,R_i]\), with \(L_0=0,\ R_i=L_i+k_i,\ L_{i+1}=R_i+1\). Let \(p_x\) be the atomic gap immediately after \(x\). Thus \(p_w>p_u\ge2\). Set \(B=R_{h_b}\), and \(C=\min(g_d,R_{h_c})\) for an atomic placement \(g_d\) of \(d\). The exact raw score is
\[
 F(C)=\sum_{c'=0}^{C}\sum_{b'=0}^{\min(c',B)}
       \bigl(3[b'\ge p_u]+3[c'<p_w]-2\bigr).
 \tag{N2}
\]
The nondecreasing atomic positions of \(b,c,d\) give a bijection with original completions, with equality carrying the forced chain order.

If \(h_c<t_w\), every word hits \(cw\). If \(t_w>j\), the whole \(j\)-gap is also positive. Hence when doing the remaining signed estimates we really have \(R_{h_c}\ge p_w\). This ensures that \(C=g_d\) at all early atoms \(g_d<p_w\). For late atoms write \(J=F(p_w-1)\). When \(B<p_u\) the exact affine formula is
\[
 F(C)=J-\Delta(C-p_w+1),\quad J=(B+1)(p_w-B/2),\quad \Delta=2(B+1).
 \tag{N3}
\]
In particular \(J/\Delta\ge(p_w+2)/4\). When \(B\ge p_u\), increasing \(B\) further adds only positive terms. At the conservative value \(B=p_u\), the reserve and decrement are
\[
 J=\tfrac12p_u(p_u+1)+(p_w-p_u)(p_u+4),\qquad\Delta=2p_u-1.
\]
Here \(4J-(p_w+2)\Delta\ge p_u+19\), and \(2J-5\Delta\ge p_u^2-7p_u+13>0\). We sometimes use a higher genuine lower bound for \(B\) in (N2). In any genuine window containing the first \(M\) late atoms, the affine lower sum is \(MJ-\Delta T(M)\), where \(T(M)=M(M+1)/2\). Replacing \(C\) by \(g_d\) is safe only in this late, nonincreasing proxy. A shorter real tail is accounted for by concavity or the exact sum, not by assuming it always improves the score.

The only possible pre-window gap is \(j=0,D=5\). If \(w\) is in gap zero, then \(a,u,w\) are all there, \(B\ge p_u\), and there are at most two late atoms in that gap. Their proxy is positive, as are all the earlier atoms. This also proves positivity of gap zero when \(D=0\).

Write \(r=t_w\). If the window does not reach \(w\), or \(h_c<r\), no further work is needed. We handle the other cases with true, disjoint same-\(E\) payments.

1. **\(r\ge3\).** The atom before \(w\) supplies \(J\); \(p_w\ge r+3\) and \(M\le D-r+2\le7-r\). Its reserve plus the tail is at least \((M+1)\Delta((r+5)/4-M/2)\ge0\); the preceding original gap \(r-1\) lies in the window and is strictly positive.

2. **\(r=2\).** If \(v\prec w\), then \(p_w=6,M=D-1\le4\). One reserve suffices, with a possible equality only at \(D=5,\ B=p_u-1=4\) in (N3). Then \(u,w\) are in the same gap and the additional positive atom before \(u\) pays strictly. If \(w\prec v\), then \(p_w=5,M\le5\). The \(B\ge p_u\) proxy pays strictly with one reserve. Otherwise \(h_b<t_u\le2\); only \(a\) can be in gap zero, hence \(L_1\le2\). The atoms \(2,3,4\) are available. For \(B=0,1\) their totals are \(12,21\), with late sums \(5M-2T(M)\ge-5\) and \(9M-4T(M)\ge-15\). This includes the actual \(h_b=1,t_a=t_u=2\) layer. For \(B=2\), necessarily \(h_b=1,t_u=2,t_a=0\) or 1. The early totals are \(27,30\) and the late bound is \(12M-6T(M)\). For \(M\le4\) there is no debt; at \(M=5\) the lower scores are \(-3,0\). Move \(u\) to gap 1 after \(a\) with the same \(t_a,t_v,t_w\). It has only \(a\) as predecessor and moving earlier respects its real cap. This true new skeleton has \(p_u=3,B=3,J=20,\Delta=5\), early totals \(39,42\), and late lower sum 25. It is uniquely specified for each deficient skeleton and pays only that one.

3. **\(r=1,\ w\prec v\).** Then \(p_w=4,M\le6\), the latter fixed by \(t_v\). If \(h_b\ge1\), the two cases \(t_u=0,1\) use the proxies \(B=2,4\) and bounds \(15+15M-3T(M)\), \(19+13M-4T(M)\), both positive by the endpoints. If \(h_b=0\), the possible \((t_a,t_u)\) in order are \((0,0),(0,1),(1,1)\). The triples (early sum, \(J,\Delta\)) in gap 1 are \((15,15,3),(12,7,4),(9,4,2)\). For fixed \(t_v\) the actual legal list is an initial segment, since moving \(a,u\) to earlier allowed gaps preserves all their order and caps. Its three possible sums are bounded by \(15+15M-3T(M),\ 27+22M-7T(M),\ 36+26M-9T(M)\), with respective lower bounds \(15,12,3\).

4. **\(r=1,\ v\prec w\).** Here \(p_w=5,M=D\le5\). For \(h_b\ge1\) take \(B=5\) in (N2); \(p_u=2,3,4\) gives \((J,\Delta)=(33,0),(24,3),(18,6)\), each sufficient with one reserve. For \(h_b=0\), the true arrangements around the first exterior point (semicolon) give the following early and late data from (N2):

   | \((t_a,t_v)\) | Skeleton | Early in gap 1 | \(J\) | \(\Delta\) |
   | --- | --- | ---: | ---: | ---: |
   | (0,0) | \(a,u,v;\,w\) | 29 | 29 | 2 |
   | (0,0) | \(a,v,u;\,w\) | 20 | 20 | 5 |
   | (0,0) | \(a,v;\,u,w\) | 21 | 12 | 6 |
   | (0,1) | \(a,u;\,v,w\) | 36 | 21 | 3 |
   | (0,1) | \(a;\,u,v,w\) or \(a;\,v,u,w\) | 21 | 9 | 4 |
   | (1,1) | \(;\,a,u,v,w\) or \(;\,a,v,u,w\) | 14 | 5 | 2 |

   In the first class, both early orders are legal whenever the third row is legal, and each early order is positive on its own. The sum of those three when the late-\(u\) row is present is bounded below by \(70+61M-13T(M)>0\). All the remaining rows are individually positive by the two endpoints \(M=0,5\). This is a bounded list of actual fork orders and three-term arithmetic, not a grid of cutoff tests.

5. **\(r=0\).** If \(t_v>0\), take \(B=3,\ p_u=2,\ p_w=3\), giving \(J=9,\Delta=2\). Actual old gaps \(1,\ldots,D\) contain the late-index run \(2,\ldots,m'\) with \(m'\le7\), of lower score \((m'-1)(7-m')\ge0\) (zero if empty). Gap zero, when included, is positive. If \(t_v=0\), all three fork orders in gap zero are legal. At \(B=4\), the first two, \(a,u,v,w\) and \(a,v,u,w\), jointly give at least \(27-5j>0\) in each actual gap \(1\le j\le D\). The last, \(a,u,w,v\), gives at least \(6-j>0\) there, using reserve 9 and the decrements 2 at the first late atom and 1 thereafter. Thus some strict group always survives even if all the other skeletons merely give zero.

This proves (N1); summing the raw scores over original exterior words gives the original-law positive score. For a calibration, use complete masks \((0,0,1,1,2,18,5,0,131,463,975,1999)\) in physical order \((a,b,u,v,c,d,w)\) followed by the exterior chain. This is width four and D9. In the skeleton \(t_a=1,t_u=t_w=t_v=2\), with \(u,w,v\) in that order, gap counts \(1,9,54,21,24,27\) have scores \(1,9,27,-6,-12,-18\). The last five total **zero** in this skeleton, while the complete score is \(4170\) on \(7512\) original words. It is a real obstruction to strict positivity without the actual same-\(E\) donor, not to (N1).

### B. Two predecessors at the fork: the last four gaps suffice

Now change the true head: in physical order \((a,b,u,v,w,c,d)\) the complete masks are \((0,0,1,1,13,2,34)\). Thus \(a<u,v<w\), with \(u\parallel v\), is a diamond independent of \(b<c<d\). Retain the true-ideal hypothesis and the same fixed integer score and actual cutoffs, with only \(h_b\le h_c\le h_d=D\le5\). In this **different** head, the claim is
\[
 S_j>0\quad(j<D-3),\qquad
 \sum_{j=\max(0,D-3)}^D S_j>0.
 \tag{N4}
\]
In particular the early two gaps are safe when \(D=5\). No part of the five-gap conclusion for the previous head is an input.

Formula (N2), the condition \(h_c<t_w\) giving pointwise positivity, and the genuine affine lower sums with reserve \(J\) and decrement \(\Delta\) apply unchanged: they count the inserted chain after the complete genuine fork skeleton is fixed. The proof now uses the fact that \(w\) is the unique maximal fork label: after \(w\), no other fork label splits a gap.

- **\(t_w=0\).** The two orders \(a,u,v,w\) and \(a,v,u,w\) in gap zero are simultaneously legal. The conservative \(B=R_0=4\) gives \((J,\Delta)=(19,1),(13,4)\). For each old gap \(1\le j\le D\) their combined lower score is \(27-5j\ge2\). Old gaps 0 and 1 are even individually positive in either skeleton.
- **\(t_w\ge2\).** If \(t_w>D\), all placements are early. Otherwise the four-gap window contains \(t_w\). Write \(r=t_w,\ d'=D-r\); then \(p_w=r+4\). Keep the atom immediately before \(w\) and the following \(d'+1\) late atoms. Their lower sum is
  \[
  (d'+2)\bigl(J-\tfrac12(d'+1)\Delta\bigr)
  \ \ge (d'+2)\Delta(3r-6)/4.
  \]
  The only possible equality is \(r=2,D=5,\ B=p_w-2=p_u-1\). It forces \(u,w\) into the same true gap, where the distinct atom \(p_w-2\) supplies a further positive score.

For **\(t_w=1\)** we have \(p_w=5\). First take \(D=5\), so the selected window is the old gaps \(2,3,4,5\), with late indices \(2,\ldots,5\). Its lower sum is \(4J-14\Delta\). The following eight genuine orders exhaust the fork placements in the first two gaps. A semicolon marks the first exterior label.

| Skeleton | \(h_b=0\): \((J,\Delta)\); score | \(h_b\ge1\): \((J,\Delta)\); score |
| --- | ---: | ---: |
| \(a,u;v,w\) | \((21,3);42\) | \((21,3);42\) |
| \(a,u,v;w\) | \((29,2);88\) | \((29,2);88\) |
| \(a,v,u;w\) | \((20,5);10\) | \((20,5);10\) |
| \(a,v;u,w\) | \((12,6);-36\) | \((18,6);-12\) |
| \(a;u,v,w\) | \((9,4);-20\) | \((24,3);54\) |
| \(a;v,u,w\) | \((9,4);-20\) | \((18,6);-12\) |
| \(;a,u,v,w\) | \((5,2);-8\) | \((24,3);54\) |
| \(;a,v,u,w\) | \((5,2);-8\) | \((18,6);-12\) |

For the first three rows use the conservative \(B=R_0\) (here \(B\ge p_u\)); for remaining rows use the genuine \(R_0\) if \(h_b=0\), or the conservative \(R_1=5\) otherwise. These are evaluations of (N2) on explicit real skeletons. Group the rows by \((t_a,t_v)=(0,0),(0,1),(1,1)\). Whenever the late-\(u\) order in the first class is legal, both earlier \(u\) orders are legal by moving it earlier after \(a\). The \((0,1)\) class similarly has the early-\(u\) order whenever it needs a donor, and in either of the last two classes the two equal-gap orders of \(u,v\) are both legal or both absent. Thus for \(h_b\ge1\) the first class leaves at least \(88+10-12=86\) if there is a negative row; the paired late orders in each other class give \(54-12=42\). Other available skeletons add only nonnegative terms. For \(h_b=0\) the first two classes have lower sums \(88+10-36=62\) and \(42-20-20=2\) when their negative rows need payment. If the last class occurs, all four fork labels have genuine caps at least 1, so all these donors from the first two classes exist. Then the single joint sum is \(62+2-16=48>0\). No payment is repeated, and nothing moves to a different exterior word.

For **\(D=4\)** the window is actually \(1,2,3,4\); one must not spend gap zero. For \(t_w=1\) the same physical skeleton supplies the reserve in gap 1 immediately before \(w\), and the four late atoms from gaps \(1,2,3,4\) have indices \(1,2,3,4\). Therefore its actual lower sum \(5J-10\Delta\) is greater than \(4J-14\Delta\). The same real pairing in the table pays this four-gap window. If \(1\le D\le3\), keep the reserve and the \(D\) consecutive late atoms; the lower sum \((D+1)(J-D\Delta/2)>0\) since \(J/\Delta\ge7/4\). If \(D=0,t_w=1\), all positions are before \(w\).

Old gaps before the window can only be 0 and 1. If \(t_w\ge2\), both are entirely early; if \(t_w=0\) they were checked individually. If \(t_w=1\), gap zero is entirely early and gap 1 has at least \(2J-\Delta>0\). Thus the early-gap assertion is independent of the late-group payment. This proves (N4) in raw original counts.

For the following full models use the double-predecessor head in the physical order above followed by a true exterior chain with the stated complete masks.

| Exterior masks | True width and max incomparable degree | Successive raw gap scores | Sum of final four |
| --- | --- | --- | ---: |
| \(2,159,415,927,1951\) | 4, 9 | \(170,280,71,38,5,-28\) | 86 |
| \(11,159,415,927,1951\) | 3, 9 | \(147,140,52,34,16,-2\) | 100 |

The first model has \((N,N(ub),N(cw))=(260,64,100)\) in its last gap; the second has \((175,56,60)\) there and has \(834\) extensions in total with \(275\) having \(b\prec a\). Thus the latter even has strict \(b\) minority. Both refute per-gap positivity, not the genuine final-window statements.

Neither result changes any native proof grade or rate. Applying either to new original keys requires the separate full-source check of the true ideal, its window cap, and the original reference directions.

## Paper replacement for the first model-6 score: the same-hole double-leaf count

The exact original obligation is the original model-6 section's first three-chain row, not the already-paper second row: model 6, metadata L482, native \(\texttt{three\_chain\_base}\), original triples \([[3,0,3],[1,3,1],[2,4,1]]\), singleton tagged digest 8c9ffe162e6228f61ff21c985cf662406e357f84aad1a07a3073da6900ba0ddc and complete-source digest 4f076e881fa85a33c17ee514f4d37166988472095498b914537fc4cfe2822b1b. The earlier whole-domain finite proof is preserved in [the exact frozen model-6 section](https://github.com/YinzhuCheng/one-third-two-thirds/blob/03d1d766bd21349944de0de3fd071f1931b8de8f/research/d9/D9_SHORT_CHAIN_ANALYTIC_CROSSWALK_AND_SHARED_STOPPER.md#L175-L215).

Retain the genuine five-point lower ideal \(H=(a,b,u,v,c)\), masks \((0,0,1,1,2)\); fix a complete genuine exterior word including the actual \(d\). Let \(A,B,U,V,C\) be its genuine last-hole numbers for the five head points. We prove, without upper bounds on \(A,B,C\),
\[
\min(B,U,V)=0,\quad U\le8,\quad V\le6
\quad\Longrightarrow\quad
Q_E=3\delta_E(ba)+\delta_E(ub)+\delta_E(vc)\ge6.
\]
Here \(\delta_E(ij)=3N_E(i\prec j)-Z_E\). Real predecessor inclusion gives \(A\le U,V\) and \(B\le C\). In the native source \(P\setminus\uparrow a\) is the **complete** chain \(b<c<d\), and \(P\setminus\uparrow b\) above \(a\) has exactly the two actual minima \(u,v\). If the first actual exterior letter is \(d\) or waits for \(b\), then \(B=0\). Otherwise it lies outside the complete \(b\)-chain, is above \(a\) and belongs to \(P\setminus\uparrow b\), hence truly waits for \(u\) or \(v\). So the first gate holds for every true word (empty exterior included). Each leaf has three true head incomparabilities; D9 gives \(U,V\le6\) in this five-head accounting. No reweighting or resampling of the exterior word is used.

**Common restoration.** Any later-\(a\) word has \(A>0\). Then \(U,V>0\) force \(B=0\), so \(b\prec a\) and its original word score is at least \(9-5=4\). Leave these words aside. When \(a\) is in the first hole, let \(x=U+1,\ y=V+1\). Fix the real \(a,b,c\) skeleton and its exterior. If \(u,v\) have initial legal slot lengths \(P,L\) after their common predecessor \(a\), and the hit intervals \(u\prec b,\ v\prec c\) have lengths \(p,q\), the recovery count and hit counts are \(PL+\min(P,L),\ pL+\min(p,L),\ qP+\min(q,P)\), respectively. The intersection terms count the second real order at a shared slot. The fixed-skeleton score is therefore
\[
\Phi_\epsilon(P,L,p,q)=(9\epsilon-5)(PL+\min(P,L))
 +3\bigl(pL+\min(p,L)+qP+\min(q,P)\bigr),\qquad\epsilon=[b\prec a].
\]

Write \(i,j\) for the actual exterior holes of \(b,c\); \(0\le j\le C,\ 0\le i\le\min(B,j)\). Denote by \(f_{ij}\) the restored score for that pair of holes, summing all its legal first-hole orders. At \(i=j=0\) there are \(bca,bac,abc\), yielding
\[
\begin{aligned}
f_{00}&=\Phi_1(x,y,0,0)+\Phi_1(x+1,y+1,0,1)+\Phi_0(x+2,y+2,1,2)\\
 &=3(xy+\min(x,y)+x-y)+11\ge17.
\end{aligned}
\]
At \(i=0,\ j>0\), put \(P=x+[j<x], L=y+[j<y],q=\min(y,j+1)\). The two real first-hole orders give \(\Phi_1(P,L,0,q)+\Phi_0(P+1,L+1,1,q+1)\), namely
\[
f_{0j}=-PL-\min(P,L)-2P-2L+2+3q+6Pq+6\min(P,q).\tag{M6.1}
\]
At \(1\le i\le j\), the exact score is
\[
f_{ij}=\Phi_0(x+[i<x]+[j<x],\,y+[i<y]+[j<y],\,\min(x,i+1),\,\min(y,j+1)+[i<y]).\tag{M6.2}
\]
Both appearances of a head point splitting a common exterior hole count actual positions, including when \(i=j\).

**The three true first gates.**
- \(B=0\): only \(f_{0j}\) remain. If \(y=1\), (M6.1) is \(3P+8\). If \(y\ge2\), \(q\ge2,L\le8\) give \(f_{0j}\ge P-2\ge-1\). At \(j\ge2\), either \(y=2,L=2\) is positive directly or \(q\ge3\) saves at least \(3+6P\). Thus only \(j=1\) may lose 1 and the bound is \(16\).
- \(U=0\): now \(x=1\), \(f_{00}=17\); for \(j<y\), \(f_{0j}=11-3y+9j\) and \(f_{ij}=3j+3-2y\) for \(i>0\). For \(j\ge y\) they are \(5+6y\) and \(1+y+[i<y]\). With \(y\le7\), the three initial lower bounds for \((f_{0j}, f_{ij}\ (i>0))\) are \((-1,-8),(8,-5),(17,-2)\), giving \(-9,-2,11\) across all existing \(i\)'s, since at most \(j\) positive \(i\) positions occur. A missing whole layer never creates a new debt. For \(j\ge4\) every term is nonnegative. The total is at least \(17-9-2=6\).
- \(V=0\): now \(y=1\), \(f_{00}=6x+11\). For \(j<x\), \(f_{0j}=3x+11\), and \(f_{ij}=3i-2x\) for \(i>0\). For \(j\ge x\), \(f_{0j}=3x+8\); \(f_{ij}=3i-2x+2\) for \(0<i<x\), and \(x+1\) otherwise. Thus each \(j<x\) has lower bound \(3x+11-\sum_{i\ge1}(2x-3i)_+\), and each \(j\ge x\) has lower bound \(3x+8-\sum_{i\ge1}(2x-2-3i)_+\). These are concave on \(1\le x\le9\) (the sums have uniformly finite support), with endpoints \(14,-7\) and \(11,0\), respectively. The unbounded tail adds no debt, and altogether \(6x+11-7(x-1)=18-x\ge9\).

Adding the omitted nonnegative late-\(a\) words maintains these bounds. The original native obligation is therefore covered by these three formulas and the one-dimensional endpoint argument, with **no exterior cutoff sign chart**. The historical 1,624 profiles are not inputs to this proof. This paragraph does not itself change any source grade.

**True calibration and two budget boundaries.** With the five head labels in the order above, append a real exterior chain of \(\max(A,B,U,V,C)\) labels, adding each head point immediately before its first exterior successor with index equal to its rated cutoff (zero-based; no edge if the cutoff is the chain length), and take transitive closure. For the following monotone cutoffs the original full counts are:

| \((A,B,U,V,C)\) | \(Z,N(ba),N(ub),N(vc)\) | \(Q_E\) |
| --- | --- | ---: |
| (0,2,0,6,2) | 144,44,60,50 | 6 |
| (0,2,0,7,2) | 159,49,66,50 | −6 |
| (0,5,8,0,13) | 1143,170,308,1110 | 69 |
| (0,5,9,0,13) | 1251,187,308,1215 | −3 |

The second leaves D9 at \(v\), while the fourth tests the uncapped-chain extension, not D9. Without the first gate the true complete masks \((0,0,1,1,2,1,33,97)\) give \(560,140,140,340\), score \(-100\), and a real first letter waiting only for \(a\). Conversely, the original-shaped calibration \((0,0,1,1,2,18,5,69,197,471,983)\) gives \(938,288,400,345\), score \(137\). Of the 90 words whose exterior starts with \(d\), seven truly have \(a\) later and account for 28 of their score of 72. This is why deleting \(d\) from the head cannot be modeled by globally replacing \(A\) with zero.

## Complete successor-set split for the three ONE entrances

This is a structured-finite replacement route for the **same three original singleton obligations** in the earlier ONE section: model 7/r4 (\(\texttt{15term\_short}\)), model 9/r2 (\(\texttt{case2}\)) and model 9/r3 (\(\texttt{case3}\)); their common literal is \(\mathtt{abuvcwd}\). Do not conflate the three native banks or include the equal-stopper parent \(\texttt{case1}\) a fourth time. The proof uses only native hypotheses common to these entries, so it no longer uses the short/long test to select a score, nor assumes the unequal-stopper identities \(C=D\) or \(C=\min(D,W)\). Declaring an alternative score does not assert equality to every original score.

### 1. Read one true successor-set decision in the complete poset

Keep the true lower ideal \(H=(a,b,u,v,c,d,w)\) with full masks \((0,0,1,1,2,18,5)\) and the actual ONE first-exterior gate as in the original section: a real first exterior point waits for \(b\), \(v\), or \(w\) (all wait for \(a\)). Real cutoffs in each full exterior word obey \(h=(0,B,U,V,C,D,W)\), \(B\le C\le D\le5,\ U\le W\le5,\ V\le4,\ \min(B,V,W)=0\).

Let \(F_d,F_w\) be the complete exterior sets that do not wait for \(d,w\), respectively. Each has at most five points by D9, since the two labels already have four head incomparables apiece. If \(F_d=F_w\), use the [existing paper proof for the common stopper](#paper-proof-for-the-shared-stopper) and select the fixed inverse \(d\prec w\). Otherwise their intersection has at most four points, and the actual initial \(\min(D,W)\) exterior letters all belong to it. In this entire poset use one fixed price
\[
Q_*=9\delta(vu)+10\delta(cv)+4\delta(wc).
\]
All three comparisons are actual incomparable inverses of the native literal. The rest of the note proves strict positive score for each full exterior word under the sole extra cap \(\min(D,W)\le4\). The switch reads the complete true successor sets *once*, not the observed exterior word; different branches neither donate to nor average with one another.

### 2. Late \(u\): six actual \(w\)-position payments

Fix a late gap \(i\ge1\) of \(u\). It suffices to prove positivity for the lower per-word price \(q=27[vu]+30[cv]+12[wc]-23-\tfrac52\). If \(v\) is forced before \(u\), or \(c\) is forced before \(u\), every word hits at least one of \(vu,cv\), so \(q\ge3/2\). Otherwise \(V>0\), while \(U>0\) entails \(W>0\); the true first gate forces \(B=0\). Fix the actual position of \(d\) in the exterior skeleton and the actual position of \(u\), leaving \(a,b\) in the first gap. If \(d\) precedes \(u\), use the direct positive case. Otherwise, before inserting \(w\), the late real slot lengths \(y,z\) for \(c,v\) satisfy \(1\le y,z\le5\): the \(c\)-interval is cut at \(d\) and \(C\le5\), and \(d\) adds at most one \(v\)-slot since \(V\le4\) and \(i\ge1\). The late \(w\) interval has at most six slots, including a possible split at \(d\).

For the \(j\)-th actual \(w\) slot after \(u\), put \(r=y+[j\le y],s=z+[j\le z],k=\min(r,s),d_0=(r-j)_+\). The same-hole split means \(r,s\ne j\). At the first possible late \(u\) gap, \(a,b\)'s two orders give 16 restorations with both \(v,c\) early (eight in each relative order), five early slots for only \(v\), five for only \(c\), and two \(a,b\) orders when both are late. For instance at \(a\prec b\), the two early intervals have lengths \(3,2\) and overlap 2: \(3\cdot2+2=8\); with \(b\prec a\) the lengths reverse. A later actual \(u\) only adds early hit words, all with \(q>0\). With both late there are \(rs+k\) genuine restorations, \(ks-\binom{k}{2}\) with \(c\prec v\), and \(d_0s+(k-j)_+\) with \(w\prec c\). Thus twice the lower score at slot \(j\), with these genuine multiplicities, is at least
\[
528+15r+45s-102(rs+k)+120(ks-\tbinom{k}{2})
  +24(5d_0+2(d_0s+(k-j)_+)).
\]
Over \(1\le r,s\le6,\ r,s\ne j\), six fixed local evaluations by slot give lower bounds \(660,435,126,-159,-546,-465\), with minimizing pairs \((2,2),(6,3),(6,4),(6,5),(6,4),(5,4)\). The cumulative bounds \(660,1095,1221,1062,516,51\) are all positive. The legal \(w\)-slots form a nonempty initial interval, so actual sums are positive. This part still uses these six fixed small calculations, but never reads the original window tables.

### 3. Early \(u\): true \(D\) breakpoints and ordered \(b\) layers

Use only \(u\) in gap zero. Fix the actual exterior word, the holes \(i\le j\le k\) of \(b,c,d\), and the legal first-gap order with \(a,u\), before adding \(v,w\). In this five-label skeleton let \(\alpha,\upsilon,\gamma\) be the zero-based positions of \(a,u,c\), counting actual exterior letters. For a cutoff \(t\) put
\[
E(t)=t+2+[i\le t]+[j\le t]+[k\le t].
\]
The true slot \(r\) for \(v\) runs from \(\alpha+1\) to \(E(V)\), inclusive. After restoring \(v\), let \(\upsilon'=\upsilon+[r\le\upsilon]\), \(\gamma'=\gamma+[r\le\gamma]\). The exact \(w\)-length is \(A=E(W)+[r\le E(W)]-\upsilon'\), and the \(wc\) hit length is \(p=\min(A,(\gamma'-\upsilon')_+)\). The contribution is \((27[vu]+30[cv]-23)A+12p\), read after \(v\) is placed. Thus for \(k>C\) moving the real \(d\) never moves it before \(a,u,c\), and it affects these formulas only by crossing \(V,W\). Once a \(C\)-slice and a fixed \(i\) are specified, the sum as a function of \(D\) is affine between \(C,V,W,M\), where \(M=4\) if \(W=5\), otherwise \(M=5\). The end of the additive length interval is \(D\), so its exact minimum is at one of \(\{C,V,W,M\}\cap[C,M]\). There is no such reduction in \(C\); all its genuine integer values remain.

For fixed \(V,W\), compute \(L_i\), the minimum early score for \(b\) in its actual hole \(i\), over \(i\le C\le M\) and the just-described \(D\) breakpoints. True \(b\) positions form an initial interval and \(B=0\) if both \(V,W>0\), giving the conservative common bound
\[
L_0+\sum_{i=1}^{M}\min(0,L_i)
\]
in the former two first-gate classes and just \(L_0\) when \(V,W>0\). This permits different \(C,D\) at different \(b\) layers only in a lower bound, never treats them as one real word.

For reproducibility, independently one can use the simple ideal-and-exterior DP in the earlier ONE section for each of these **same** locations. Force \(a,u\) to gap zero and \(b\) to its prescribed \(i\). Start at \((Z,S)=(1,-23)\); when appending \(u,v,c\) add \(Z\) times respectively \(27[v\text{ already out}],30[c\text{ already out}],12[w\text{ already out}]\). Other head steps add zero; a true next exterior step is allowed only after the actual cutoff requirements. At each state sum the \(Z,S\) contributions. This gives exactly the same early score and keeps all true same-slot orders.

| Actual first gate | \((V,W)\) lower bounds | Lowest |
| --- | ---: | ---: |
| \(V=0\) | 6 | 156 |
| \(V>0,\ W=0\) | 4 | 298 |
| \(V,W>0,\ B=0\) | 20 | 68 |

There are exactly **677** local parameter locations, **79** ordered \(b\) blocks and **30** resulting bounds. The prior 935 full early profiles and 2,810 full unequal-caps profiles are only larger diagnostics. For example at \(V=0,W=4\) the genuine ordered-layer minima are \(1496,-814,-378,-129,-19,14\); charge just the negative parts to obtain \(156\). Combining with the disjoint late \(u\) layers proves the desired original-word positivity. These residual checks carry this replacement proof; it is **not** a paper upgrade.

### 4. Calibrations and the separate TWO research boundary

For the native seven-head order above, the following are exact full predecessor masks of an appended true exterior chain, not only deadline vectors. \(Q_2=6\delta(vu)+5\delta(cv)\) is the older two-inverse price.

| Complete exterior masks | \(Z\) | \(N(ba)\) | \(Q_2\) | \(Q_*\) | \(\delta(dw)\) |
| --- | ---: | ---: | ---: | ---: | ---: |
| 13,141,397,909,2015 |2310|594|690|156|−390|
| 13,141,397,909,1951 |2694|698|1122|−1092|162|
| 7,143,399,911,2015 |2645|918|170|227|−170|
| 7,143,399,911,1999 |2711|935|−178|68|−236|

In the second line \(F_d=F_w\) genuinely, and the common-stopper route, not \(Q_*\), works. The fourth fails the unconditioned older \(Q_2\) price. The latter two lines are arithmetic controls under the true gates, not examples asserted to pass strict \(b\) minority.

Do **not** transfer the eight-head variant under the native TWO weak first gate \(\min(B,U,V)=0\). Under the stronger \(\min(B,V,W,X)=0\) the analogous two-end calculations for \(Q_*+\lambda\delta(xw)\) use 2,132 early locations, 308 ordered \(b\) blocks and the same six late-\(u\) bounds; the strict interval in that stronger domain is \(111/55<\lambda<547/220\). Here all of \(B,C,D,W,X\) have cap 4 and \(V\) cap 3. For the two endpoints use \(55Q_*+111\delta(xw)\) and \(220Q_*+547\delta(xw)\). In the early recovery hold the actual backbone up to \(v\), replace the single \(w\)-count \(A\) by \(AA'+\min(A,A')\) for \(w,x\) with equal start, use \(pA'+\min(p,A')\) for \(wc\) and \(\min(A,A')(A+1)-\binom{\min(A,A')+1}{2}\) for \(xw\). Add \(X\) as a \(D\)-breakpoint; minimize in each true \(b\) layer as above. The two endpoint minima are nonnegative and have disjoint zero cases: \((B,U,V,C,D,W,X)=(4,0,0,4,4,4,4)\) and \((4,0,0,4,4,0,4)\). Interior \(\lambda\) is a strict convex combination; the late-\(u\) proof uses the lower \(q\) above since \(\lambda<5/2\) and a single word's \(xw\) center is at least \(-1\). In that proof keep the real \(x\) in the fixed outside skeleton with \(d\); its at most one extra split is paid by the lowered cap. The two true cutoff-end examples have appended masks \((13,269,781,1805)\) and \((77,333,845,1869)\) on the eight-head \(H\) with added \(x\) of complete mask 5. They give \((Q_*,\delta(xw))=(-15984,7920),(4376,-1760)\), so neither endpoint can be included for strict positivity.

The strong gate follows from the whole native poset having true width at most four, not merely from the displayed head's width. Indeed a genuine first exterior point failing to wait for each of \(b,v,w,x\) lies in \(P\setminus\uparrow b\), truly waits for \(u\) and is incomparable with \(v\). It is a third actual minimal distinguisher: no \(w,x\) or earlier exterior distinguishers are below it. With \(b,v,w,x\) it gives a genuine five-antichain, impossible at width four. At width five the two appended complete chains \((5,269,845,1869)\) and \((5,333,845,1869)\) of the same eight-head give \(Z=16280,11880\), \((Q_*,\delta(xw))=(-11344,880),(3312,-1980)\), requiring incompatible \(\lambda>709/55\) and \(\lambda<92/55\). The third chain \((5,269,781,1805)\) gives \(4Q_*+9\delta(xw)=-127812\). These are true D9 controls for the bare weak gate, not the full reference-majority input: in each \(wc\) exceeds one third. The TWO note here is a research boundary, **not** a change to the currently accepted TWO two-inverse proof or to its grade.

Only the three stated ONE entries are offered the new complete successor-set route. Their previous three-score proof is retained as historical verification and no grade changes in this document.

## M4/r1 and M5/r1: fixed original four-price with a 162-location replacement kernel

This note covers the original \(\mathtt{abuvwc}\) at M4 metadata L158 and \(\mathtt{abuvwcd}\) at M5 metadata L270, not their neighboring banks. Keep the original inverse score
\[
Q=\delta(ub)+\delta(vu)+\delta(wv)+\delta(cw)
\]
using the original extension counts. Fix each complete actual exterior word relative to the genuine lower ideal \((a,b,u,v,w,c)\), with \(a<u,v,w\) and \(b<c\) as its only generating relations. Use real last holes \((A,B,U,V,W,C)\). M4 gives \(A=0\), \(B\le C\le5\); in M5 the unmarked third chain element \(d\) belongs to this actual exterior word. When it is not first, \(A=0\). When it is first, \(B=C=0,A=1\), and it genuinely does not wait for the leaves, so \(U,V,W\ge1\). All other exterior points genuinely wait for \(a\). The true D9 bounds give \(V\le6\) on these entrances (in the six-head ideal \(v\) already has four incomparables). The claims, even for unbounded \(U,W\), are:
\[
\begin{array}{c|c}
A=0,\ 0\le B\le C\le5,\ V\le6 & Q(E)\ge58\\
A=1,\ B=C=0,\ U,V,W\ge1,\ V\le6 & Q(E)\ge270 .
\end{array}
\]
The second mathematical domain has the actual M5 first \(d\) shape. No assumption on the remaining exterior's internal partial order is needed once the real word and cutoff sets have been fixed.

### Three-leaf same-hole recovery

Write \(T_n=n(n+1)/2\), \(P(x,y)=T_y-T_{(y-x)_+}\), \(D_2(x,y)=xy+\min(x,y)\), and \(Z_3(x,y,z)=x_{(1)}(x_{(2)}+1)(x_{(3)}+2)\) on sorted lengths. Insert leaves in increasing cutoff order to obtain \(Z_3\): each already inserted leaf splits its slot in the longer true initial interval. Fix the actual \(a,b,c\) skeleton. The leaf slot lengths \(x,y,z\) for \(u,v,w\) all start after \(a\); \(p,q\) are the lengths before \(b,c\). Use zero when the event is impossible. Set
\[
P_3(x,y,z)=zP(x,y)+P(\min(x,z),y)+P(x,\min(y,z)).
\]
The first oriented pair has \(P(x,y)\) hits and the last two terms count its two genuine separate effects splitting the third leaf's allowed positions. The exact score of this skeleton is
\[
G(x,y,z;p,q)
=3\{Z_3(\min(p,x),y,z)+P_3(y,x,z)+P_3(z,y,x)-Z_3(x,y,\min(q,z))\}-Z_3(x,y,z).
\tag{M45.1}
\]
Here the last \(Z_3\) inside braces uses the complement of \(c\prec w\). Both real orders in a common slot survive. For example the true \(A,B,U,V,W,C=0,0,0,4,4,5\) has \(Q=308\); raising \(U\) to 1 gives 267. The 908 extra words retain zero \(ub\) hits and give increments \((344,454,399)\) in the other three comparisons, hence \(-41\). This is why \(U=0,1\) will be separate.

### Late b: pay within its actual layer, not across b positions

For now \(U,V,W\le6,A=0\). At actual \(b,c\) holes \(1\le j\le k\le C\) the skeleton is unique up to its recorded exterior: \(p=j+1,q=k+2\). Each leaf's length is \(h+1+[j\le h]+[k\le h]\), hence at most 9 and never equal to \(p\) or \(q\). An added \(w\) slot after \(c\) gives a separate nonnegative group. Fix \(w\) there; the resulting \(u,v\) lengths \(X,Y\le10\) give, even omitting \(wv\),
\[
\lambda_2(X,Y):=3\{\min(2,X)Y+\min(2,X,Y)+P(Y,X)\}-D_2(X,Y)\ge7.
\]
Indeed for \(X\le Y\), \(X=1\) gives \(2Y+5\), otherwise the expression is \((6-X)Y+6+(3X^2+X)/2\), bounded using \(Y\le10\). For \(X>Y\) use \(P(Y,X)=XY-T_{Y-1}\) and \(X\ge Y+1\). Earlier \(w\) restorations are unchanged.

For \(w\) confined before \(c\), write \(G_0=G(x,y,z;p,z)=3Z_3(\min(p,x),y,z)-Z_3+3D_*\), with \(D_*=N(wvu)-N(uvw)\). Swap \(u,w\) within their common legal slot square. For \(x<z\) the remaining \(uvw\) terms use a \(w\) placement in the exclusive tail; \(wvu\) cannot use that tail. Summing the true ordered triple gives \(-D_*\) as
\[
(z-x)T_y\ (y\le x),\quad
\frac{x}{2}[(z-x)(y+1)+(y-x)(z-y+1)]\ (x\le y\le z),\quad
\frac{x(z-x)(z+2)}2\ (y\ge z).
\tag{M45.2}
\]
For \(x>z\) exchange \(x,z\) and negate. In particular \(-D_*/Z_3\le(z-x)/(z+2)\) for \(x<z\). For \(x\ge z,y\ge z\), (M45.2) gives \(D_*/Z_3\ge(x-z)/22\) since \(x,y\le9\). As a function of one positive length \(x\), \(Z_3(x,y,z)/x\) is nonincreasing, directly from its three piecewise joined factors \(x,x+1,x+2\). Thus truncating \(x\) to \(p\) keeps at least \(\min(1,p/x)\) of the count.

These facts give \(G_0\ge0\) for \(p\ge3,z\le7\): if \(x\ge z\), use \(x\le9\) and \(D_*\ge0\). If \(x<z\) and \(x\le3\), the hit contribution is full and \(2-3(z-x)/(z+2)\ge0\); otherwise the relative lower bound is at least \(((x-5)^2+2)/(3x)>0\).

They give \(G_0\ge5\) for \(p\ge2,z\le5\) as follows; by monotonicity take \(p=2\).
- \(x<z\): \(y=1\) gives exact \(G_0=3(\min(2,x)+1)(z+2)-(x+1)(z+2)-3(z-x)\ge5\). For \(y\ge2,\ x\le2\), use the full hit and \(Z_3\ge3(z+2)\), so the lower bound is at least \(3(4+3x-z)\ge6\). For \(x=3,4\), use \(6/x-1-3(z-x)/(z+2)\) with \(Z_3\ge2(x+1)(z+2)\), giving at least 5 in the worst \(x=4,z=5\).
- \(z\le x\le5\): discard \(D_*\ge0\). For \(x\le4\), \(Z_3\ge2(x+2)\) gives at least 5 with the full hit or \(6/x-1\). For \(x=5\) the same ratio suffices if \(Z_3\ge25\). Otherwise \((y,z)=(1,1),(1,2),(2,1)\); the exact truncated \(Z_3\) term gives 10 or 15.
- \(x\ge6,\ y\ge z\): the relative bound is \(6/x-1+3(x-z)/22\), at least \(2\sqrt{9/11}-37/22>1/9\) for \(z\le5\). If \(z\ge2\), \(Z_3\ge48\). If \(z=1\), the bound improves by \(12/22\), more than enough for \(Z_3\ge16\).
- \(x\ge6,\ 2\le y\le z\): \(G_0\) is affine in \(x\), and at \(x=6,9\) is decreasing in \(z\ge y\). At \(z=5\) its respective lower expressions are \(42-6y+\tfrac32y(y+1)\), \(42-24y+6y(y+1)\), both greater than 5. For \(y=1,z\ge2\) the expression is \((4-x)z+16+2x\ge9\); at \(y=z=1\) it is \(x+17\).

For \(j\ge2\), clipping \(w\) before \(c\) gives \(z\le q\le7\) and the first bound is enough; any \(w\) after \(c\) adds at least 7. For \(j=1\), use the second bound up to \(q=5\). At \(q=6,7\) evaluate the two local tables \(G_0(x,y,6;2)\), \(G(x,y,8;2,7)\) on \(x,y\in\{1,3,4,5,6,7,8,9\}\), excluding 7 in the latter. These are 64 and 49 exact location evaluations of (M45.1). Column-wise minima over \(x\) are:

| \(y\) | first | second |
| ---: | ---: | ---: |
|1|4|25|
|3|15|32|
|4|16|40|
|5|3|15|
|6|−4|−5|
|7|0|—|
|8|0|0|
|9|0|18|

When \(q=6\), a true \(z\) is either at most 5, or at least 7 with an after-\(c\) addition paying the −4. When \(q=7\), \(z\le5\) is already positive, \(z=6\) loses at most 4, and \(z\ge8\) loses at most 5 by the second table and further positive positions. Thus only \(j=1,k=5\) can owe up to 5; its same true \(b\)-layer \(k=1\) exists and pays at least 5. All late \(b\) layers aggregate nonnegatively.

### b in the first gap: isolate U=0 and U=1 and pay all later u

For a real \(u\) after \(b\), restore \(v,w\) with lengths \(x,y\), using the count \(A_0\) of slots before \(u\) and \(H_0\) before \(c\) in that fixed skeleton. Let \(a_*=\min(x,A_0),m=\min(y,H_0)\). The true score is
\[
F(x,y;A_0,H_0)=3\{a_*y+\min(a_*,y)+P(y,x)-xm-\min(m,x)\}-D_2(x,y).
\tag{M45.3}
\]
The score increases in \(A_0\) and decreases in \(H_0\). Fix a newly allowed \(u\)-hole \(i\ge2\) and true \(c\)-hole \(k\). For the two first \(a,b\) orders \(n=1,2\), the unrecovered \(v,w\) lengths are \(X=V+n+[k\le V]\), \(Y=W+n+[k\le W]\). In the branch with \(u\prec c\) if sharing a hole, take the minimum of
\[
F(X+\epsilon,Y+\eta;\ 2+n+[k<2],\ k+n+[2\le k])
\]
over \(\epsilon\in\{0,[V\ge2]\},\ \eta\in\{0,[W\ge2]\}\): these include the actual added slots and the two \(A_0,H_0\) bounds are in the safe directions. For \(k\ge2\) **add** the negative part of
\[
F(X+[k\le V],Y+[k\le W];\ k+n+1,\ k+n),
\]
for the additional \(c\prec u\) same-hole case. This is actual when \(i=k\); when absent, adding a negative part is conservative. At \(k=0\) additionally include the \(bca\) first-hole order, contributing at least \(\min_{\epsilon,\eta}F(V+1+\epsilon,W+1+\eta;3,0)\). Denote the summed lower terms by \(D_k\).

For any six true per-\(k\) lower terms set
\[
\mathcal L(f)=\min(f_0,\ f_0+f_1+\textstyle\sum_{k=2}^{5}\min(0,f_k)).
\]
It lower-bounds every actual initial segment \(\sum_{k=0}^{C}f_k\). Compute \(P_0,P_1\) by (M45.1) at \(B=0\) with \(U=0,1\) and then \(\mathcal L\); compute \(D\) as \(\mathcal L(D_k)\). For the \(A=1\) first-\(d\) case \(B=C=0\), the extra late-\(a\) skeleton is exactly \(bcda\), of leaf lengths \(U,V,W\) and \(p=q=0\). Include its exact \(G(1,V,W;0,0)\) in the \(U=1\) start \(P_a\), and for each next \(u\) hole add \(\min_{\epsilon,\eta}F(V+\epsilon,W+\eta;2,0)\) to \(D_0\), obtaining \(D_a\). This is one signed whole-group addition, not omission of the late-\(a\) words.

### Genuine unbounded late tails and the last shared 49 locations

To extend \(W\) above 6 while \(U\le6\), the new \(w\) hole follows all other held head positions, so \(cw\) is true and \(wv\) false in every such word. Its exact score at a held skeleton equals \(\lambda_p(x,y)=3\{m y+\min(m,y)+P(y,x)\}-D_2(x,y)\), \(m=\min(p,x)\). At late \(b\) use \(\lambda_2\ge7\) above. For \(b\) first and \(c\) late, the pair of actual first-hole orders gives \(\lambda_1(x+1,y+1)+\lambda_0(x,y)\). When \(x\le y\le8\) this is \(3x^2+3x+7+2(1-x)y\ge3x^2-13x+23>0\). For \(x>y\) even \(\lambda_0(x,y)=2xy-\tfrac32y(y-1)-y>0\). For \(b,c\) both first, combine \(bca,bac,abc\) with lengths \(x,y\), \(x+1,y+1\), \(x+2,y+2\) and \(p=0,0,1\). If \(A=1\) add \(bcda\) with lengths \(x-1,y-1\) and \(p=0\). When \(x\le y\le7\), twice the first sum is \(9x^2+15x-6xy+26\ge9(x-1)(x-2)+8\); with \(bcda\) included it is \(12x^2+12x-8xy+2y+26\ge4(x-2)(3x-5)\) as \(x\ge2\). When \(x>y\), use the same positive \(\lambda_0\) in each skeleton. This proves a nonnegative genuine \(w\)-tail slope \(D_W\).

For a \(u\) hole above 6 with \(W\le6\), \(vu=1,ub=0\). With real \(v,w\) lengths \(x,y\) in the held skeleton, put \(m=\min(q,y)\). The exact score for that hole is
\[
H(x,y;q)=3\{P(y,x)+x(y-m)+\min(x,y)-\min(x,m)\}-D_2(x,y).
\]
For \(A=0\), group by \(c\)-hole \(k\), include the sum of all the actual early-\(b\) \(H\)'s and the negative parts of the possible \(H\)'s for \(b\)-holes \(j=1,\ldots,k\). The leaf lengths are just their true \(h+1\) plus the actual held \(b,c\) splits before their deadlines (and the number of held first-gap labels after \(a\)). Apply \(\mathcal L\) to these six bounds, calling the result \(D_\infty\); this keeps negative possible late-\(b\) slopes even though they may not all be legal simultaneously. For \(A=1\) the all-\(i\) bound \(D_a\) already applies. In either case this gives a positive \(u\)-tail slope.

When both leaves extend beyond 6, the \(u,w\) tail ranges of lengths \(r,s\) share a genuine initial slot run. Each both-tail word has score \(2\), since precisely \(vu,cw\) hit. For each fixed restored non-tail skeleton the number of such tail pairs is \(rs+\min(r,s)\). Thus, with \(Z_*\) the number of these skeletons in the actual exterior word,
\[
Q(6+r,6+s)=Q(6,6)+rD_U+sD_W+2Z_*(rs+\min(r,s)).
\]
There is no mixed-tail sign check.

The common 49 positions \(0\le V,W\le6\) in the short calculations above are shared across six functions (not 49 single signs). Their six minima over \(W\), indexed by \(V\), are:

| \(V\) | \(P_0\) | \(P_1\) | \(D\) | \(D_\infty\) | \(P_a\) | \(D_a\) |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
|0|84|121|37|37|—|—|
|1|58|164|58|58|270|98|
|2|71|105|79|79|323|139|
|3|127|122|82|100|376|150|
|4|160|230|85|121|429|161|
|5|179|252|88|142|482|172|
|6|198|274|90|163|535|183|

Here \(P_a,D_a\) are evaluated only when \(V,W\ge1\). The independent recovery (M45.1), (M45.3), and exact \(H\) recursions reproduce all values and the 64+49 earlier short positions. The total 162 counts **parameter locations**, not unique scalar inequalities or all individual slot restorations. \(U=0,1\) have separate safe bounds; every additional \(u\) hole has its computed uniform payment. With late \(b\) nonnegative in the bounded box and the two single slopes plus exact double tail, the complete native two-key statement follows. The new proofs remain structured finite, not paper; the old common 4,661 checks can cease being necessary **for these two prices only** once the source receipts switch.

### True endpoints and countercontrols

For a declared \((A,B,U,V,W,C)\), use the six-head above, a true appended exterior chain of length the maximum cutoff, and let its \(i\)-th letter wait for exactly those head labels with \(h_X<i\) plus the preceding exterior. This generates the true cutoff \(0,0,0,1,3,5\), with \(Z=620\) and hits \((200,222,215,209)\), thus \(Q=58\). The noncanonical full model with complete masks \((0,0,1,1,1,2,34,7,143,399,927,1951)\) realizes that same fixed-word case and full \(Q=1372\), but without strict \(b\)-minority. The A=1 lower bound 270 is attained at \((1,0,1,1,1,0)\) in the same chain construction, with real first letter \(d\).

If \(C=6\), a true complete model \((0,0,1,1,1,2,7,71,207,463,991,2015)\) has \(Z=1026\), \(N(ba)=308\), hits \((332,287,377,366)\), and \(Q=-18\); only the degree of \(c\) reaches 10, so this is outside D9. At \((A,B,U,V,W,C)=(1,0,1,7,170,0)\) the true chain model has \(Z=17410\), \(N(ba)=9710\), hits \((1925,3485,555,17246)\) and \(Q=-7\). This latter model is not strictly \(b\)-minority and only limits the stated unbounded mathematical extension.

## A frontier test for the same two-leaf score with an arbitrary private ideal

This is a mathematical extension of the [five-point same-hole proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/02cd1299c2a31689a4b41def40f2efc8ffb05e1e/research/d9/D9_SHORT_CHAIN_ANALYTIC_CROSSWALK_AND_SHARED_STOPPER.md#L580-L631), not another whole-key registration. Let \(P\) have exactly two minimal elements \(a,b\) and a genuine lower ideal \(H=(a,b,u,v,c)\) with complete masks \((0,0,1,1,2)\). In all of \(P\), suppose \(u,v\) are the only points whose full strict predecessor set is \(\{a\}\). There is no prescribed shape for the private ideal \(P\setminus(\{a\}\cup U(a))\). Write \(\nu(p)\) for the number of points incomparable with \(p\), and use the preceding five-point definitions of the actual last holes \(A,B,U,V,C\) for each fixed genuine exterior word \(E\).

**Frontier lemma.** Each \(X\in P\setminus H\) lies strictly above at least one of \(b,u,v\). If \(b\nless X\), the only minimal element below \(X\) is \(a\). In \(\{Y:a<Y\le X\}\) choose a minimal \(Y\); all its proper predecessors lie above or equal to \(a\), since none lies above or equal to \(b\). Minimality gives \(D(Y)=\{a\}\), hence \(Y=u\) or \(v\). Since \(X\) is exterior, \(Y<X\). Conversely, any third point with \(D(X)=\{a\}\) is an exterior minimum and can start a genuine exterior word with no release by \(b,u,v\).

Apply the lemma to the first exterior point (the empty word gives all last holes zero). Then \(\min(B,U,V)=0\). In particular, it is not necessary that the first exterior point wait for \(a\). If some exterior point occurs before \(a\) in a restoration, it cannot wait for \(u\) or \(v\), thus it waits for \(b\); such a word has \(b\prec a\) and contributes at least \(9-5=4\). The retained first-hole count is exactly the old one, including both actual orders at a shared hole. The three true head incomparabilities of each root give \(U\le\nu(u)-3,\ V\le\nu(v)-3\). With \(A\le U,V\) and \(B\le C\) from the true edges, the earlier proof applies exactly as written:
\[
\nu(u)\le11,\quad \nu(v)\le9
\quad\Longrightarrow\quad
Q_E=3\delta_E(ba)+\delta_E(ub)+\delta_E(vc)\ge6,\qquad
\delta_E(ij)=3N_E(i\prec j)-Z_E.
\]
This is per genuine exterior word, with no additional width, degree, or original minority hypothesis. Summing all true restorations gives \(Q(P)\ge6\,|\mathcal L(P\setminus H)|>0\). It is a fixed score, not a conclusion that any one of its three comparisons is balanced.

**Sharp budgets and necessity of the real frontier.** To realize the examples below, append a true chain of length \(\max(A,B,U,V,C)\). Exterior element \(e_i\), indexed from zero, waits for all preceding exterior points and for precisely the head labels whose cutoff is at most \(i\). These give complete predecessor masks, not descriptions for a projected law. Independent ideal counting gives:

| Actual cutoffs \((A,B,U,V,C)\) | \(Z,N(ba),N(ub),N(vc)\) | \(Q_E\) | Boundary |
| --- | --- | ---: | --- |
| (0,2,0,6,2) | 144,44,60,50 | 6 | exact integer minimum; true width three, \(\nu(v)=9\) |
| (0,2,0,7,2) | 159,49,66,50 | −6 | \(\nu(v)=10,\ \nu(u)=3\); only \(v\) is above degree nine |
| (0,6,9,0,12) | 1244,176,336,1208 | −4 | \(\nu(u)=12,\ \nu(v)=3\); \(c\) has degree 15, so not a D9 counterexample |
| (0,2,1,4,2) | 228,68,72,100 | −12 | true width four and D9, but \(e_0\) has \(D(e_0)=\{a\}\), an actual third leaf |

In the first example the same exterior word's three actual \(c\)-hole subtotals are \(17,-9,-2\); the early subtotal must be kept with the other two.

**The margin is an integer margin, not a uniform probability gap.** When \(A=V=0,\ B\le U,\ C\ge U\), increase \(C\) by one, holding the other cutoffs fixed; in the actual chain construction this appends a new exterior point that still does not wait for \(c\). For the new \(c\)-hole \(j=C+1\), equation (M6.1) gives \(3U+11\) for \(b\)-hole zero, and (M6.2) gives \(3i-2U\) for each actual \(1\le i\le B\). Thus
\[
\Delta_C Q_E=3U+11+\frac{3B(B+1)}2-2UB.
\]
Take \(U=8,B=5,C\ge8\). The slope is zero. At \(C=8\) the complete counts are \((708,120,168,675)\). Each new \(c\)-hole has \(32\) words for \(i=0\) (the two first-hole orders with \(10+22\) recoveries), \(11\) words for each \(i=1,\ldots,5\), and \(10\) new \(b\prec a\) hits. Consequently \(Z=87C+12,\ N(ba)=10C+40,\ Q_E=69\), and \(Q_E/Z\to0\) even though the true \(b\) minority is strict. Here only the theorem's two stated leaf budgets are imposed.

**Use at the older two-chain entrance, without a new rating.** The [published description of that source gate](https://github.com/YinzhuCheng/one-third-two-thirds/blob/f6a82b74b858427f6bd7a712fc1e3003bf3de430/research/d9/D9_W4_FOUR_MARK_RELEASE_AND_TERMINAL_INSERTION_PAPER_2026-12-12.md#L5-L9) has complete private side \(b<c\) and the two real \(a\)-only leaves. Therefore \(A=0\), and D9 gives \(U,V,C\le6\) with \(B\le C\); the frontier lemma gives the zero in \(B,U,V\). Its 616 conservative parameter positions split as \(7^3+(1+\cdots+6)(7^2-6^2)=343+273\), all within the signed five-point inequality. This only shows mathematical reuse for the stated gate. The 616 bank's exact original-script attachment and operational status are separate from the M6/r1 1,624 domain; neither is re-registered or counted here.

## A paper replacement for the four exact ONE scores

Use the true seven-point lower ideal \(a,b,u,v,c,d,w\), complete masks \((0,0,1,1,2,18,5)\), and the genuine ONE source gate. As in the preceding successor-set section, all exterior points wait for \(a\); the first truly waits for at least one of \(b,v,w\). On any complete exterior word use the actual zero-based last holes
\[
0\le B\le C\le D\le5,\quad 0\le U\le W\le5,\quad 0\le V\le4,\quad \min(B,V,W)=0.
\]
For a true label \(x\), let \(F_x\) be the **whole** exterior set not above \(x\). Under D9 each of \(F_d,F_w\) has at most five points. Read this relation once on the original poset and choose
\[
A=13\delta(vu)+12\delta(cv)\quad(F_d\subseteq F_w),\qquad
G=9\delta(vu)+10\delta(cv)+4\delta(wc)\quad(F_d\not\subseteq F_w).
\]
The first branch forces \(D\le W\) in every actual exterior word. The second has \(|F_d\cap F_w|\le4\), hence \(\min(D,W)\le4\) in every actual exterior word. We prove \(A_E\ge140\) on the first cap domain and \(G_E\ge68\) on the second, with \(\delta_E(ij)=3N_E(i\prec j)-Z_E\) using full recovery weights. These are legal fixed reversals of both original reference shapes. The proof never selects a price by exterior order or by an apparent conditional minority.

### When \(u\) is late

Fix a true positive \(u\) hole and \(u\)'s position in it. If \(v\) or \(c\) is forced earlier, every recovery hits \(vu\) or \(cv\) (unless \(vu\) already hits, \(c\prec u\) implies \(c\prec v\)), giving a positive contribution. Otherwise the source gate forces \(B=0\) since \(V>0\) and \(U\le W\). Hold \(d\) in its actual position; a \(d\) before \(u\) is again immediate. Let \(y,z\in[1,5]\) be the respective true late slot lengths for \(c,v\) before restoring \(w\). The \(c\) interval ends at \(d\); the \(v\) interval can use the added \(d\)-split but \(V\le4\). At the \(j\)-th true \(w\)-slot after \(u\) set
\[
r=y+[j\le y],\quad s=z+[j\le z],\quad k=\min(r,s),\quad p=(r-j)_+.
\]
Include both orders in shared slots. At the first possible late \(u\) hole the two orders of \(a,b\) give 16 both-early restorations of \(c,v\) (eight in each order), \(5r\) with only \(v\) early, \(5s\) with only \(c\) early, and \(2(rs+k)\) both-late with \(2(ks-\binom{k}{2})\) hits of \(cv\). For a later actual \(u\) the extra early words already hit one of \(vu,cv\). Including a portion of the \(wc\) hits, the two lower scores per \(w\)-slot are
\[
\begin{aligned}
A &: 512+70r+55s-50(rs+k)+72(ks-\tbinom{k}{2}),\\
G &: 304+20r+35s-46(rs+k)+60(ks-\tbinom{k}{2})+60p .
\end{aligned}
\]
Each bound is increasing in \(s\) for \(s\ge r\). With \(s\le r\) the first becomes \(512+70r+(41-50r)s+36s^2\); the affine \(r\) endpoints are \(s,6\), and the \(r=6\) discriminant bound is \(932-259^2/144>0\). The second becomes \(304+20r+(19-46r)s+30s^2+60p\); for \(r\le5\) use \(r=s,5\), the latter bounded below by \(404-211^2/120>0\). At \(r=6\) one must have \(y=5,j\le5\). Its bound is \(424-257^2/120+60(6-j)\). The legal \(w\)-positions form a true **initial** interval. On any nonempty prefix of its first five positions the mean of \(6-j\) is at least 3, so the prefix sum is positive; a sixth position if present is in the already positive \(r\le5\) case. Thus no six-row sign test remains.

### Early \(u\): true gap sums, not a cutoff chart

Now \(u\) is in hole zero. In the actual exterior word fix \(b,c,d\) in holes \(0\le i\le j\le k\) with \(i\le B,j\le C,k\le D\). Restore \(v,w\) in their true intervals after \(a,u\). The formula for each gap follows from splitting a shared hole whenever a restored label lies in it; for example if \(i=0,j\ge1\), the actual first-hole orders of \(a,u,b\) are \(aub,abu,bau\), with **four** \(u\)-after first-hole slots in total. Below \(T(n)=n(n+1)/2\), and "first \(v\)-hole" means hole zero.

**\(V=0\).** For \(A\) the \(j=0\) sum is \(1080+716W+D(358+214W)\). For \(j\ge1\), the contribution per fixed \(k\) is \(-180-44(W+2)\) at \(i=0\) and \(-36-11(W+3)\) for each \(i>0\). All negative terms can be included at \(B=C=D\) as a lower bound. Thus
\[
A_0=1080+716W+D(358+214W)-\sum_{j=1}^{D}(D-j+1)\{180+44(W+2)+j(36+11(W+3))\}.
\]
For fixed \(W\) it is discretely concave in \(D\), hence only \(D=0,W\) matter.

For \(G\), put \(M=5-[W=5]\) so \(D\le M\). The \(j=0\) sum is \(G_{00}=756+400W+D(168+80W)+80\min(D,W)\). For \(j\ge1\), put \(e_i=[0<i\le W],e_j=[j\le W],e_k=[k\le W]\). The exact contribution on the true skeleton is
\[
g_{ijk}=\begin{cases}
-30+4[-19(W+e_j+e_k)+24\min(W,j)],&i=0,\\
-6-19(W+e_i+e_j+e_k)+24(\min(W,j)+e_i),&i>0 .
\end{cases}
\]
For instance at \(i>0\) the three literal first-gap orders of \(a,u,v,w\) contribute \(-6\); each later \(w\)-slot contributes two \(u,v\) orders, base \(-19\) and additional 24 when \(w\prec c\). Define the lower bound \(G_0=G_{00}+\sum_{1\le j\le k\le D,\,0\le i\le j}\min(0,g_{ijk})\). For \(j\le W\) the terms are nonpositive, and adding a \(d\)-slot gives decreasing increment up to \(D=W\). Past \(W\) the increments from old \(j\le W\) terms are constant; for \(j>W\) the three contributions (\(i=0,\ 0<i\le W,\ i>W\)) are \(20W-30,5W-1,5W-6\), so negative terms can accumulate only for \(W=0,1\). This makes the sum piecewise concave with endpoints \(0,W,M\) where admissible. These are sums over genuine repeated layers, with absent negative placements added only as lower bounds.

**Late \(v\) with \(W=0\).** For \(A\) this forces \(D=0\), so every added late word hits \(cv\). For \(G\) fix \(\lambda\ge1\), an actual hole of \(v\). If \(C<\lambda\), \(cv\) already hits in all these words. Otherwise \(j=0\) supplies \(188+118(D+1)\), while each \(k\) of an actually present \(j>\lambda\) can cost at most \(11(j+5)\): the four \(i=0\) carriers, \(j\) later \(b\) sites, and the extra same-hole \(i=\lambda\) order. At \(j=\lambda\) the only possible negative part, \(-3\), is the actual same-hole \(i=j=\lambda<k\) case and must be included. The lower bound
\[
188+118(D+1)-11\sum_{j=2}^{D}(j+5)(D-j+1)-3(D-1)
\]
is discretely concave with positive values 424 and 4 at \(D=1,5\).

**Late \(v\) with \(W>0\).** Then \(B=0\). For a real \(\lambda\ge2\), \(C<\lambda\) is again immediate; otherwise keep the existing \(j=0,1\) layers and bound the later \(j\)'s through \(C=D\) (padding only negative \(j>\lambda\)). For \(A\), \(W\ge D\). With \(L=13+3W\), every positive-\(j\) relative order has that true \(w\)-restoration count. The \(j=0\) contribution is \(11[10(W+3)+(D+1)(22+6W)]\), the two terms inside brackets divided by \(L\) being at least \(5/2\) and \(17(D+1)/10\). Layer \(j=1\) adds \(11L(D+1)\); the debts from \(j=k=2\), the rest of \(j=2\), and \(j\ge3\) are bounded by \(3L,14L(D-2),25LT(D-2)\). The resulting divided lower sum
\[
11[5/2+27(D+1)/10]-3-14(D-2)-25T(D-2)
\]
is positive by the two endpoints \(D=2,5\). For \(G\) write \(e=[\lambda\le W]\), \(L=10+3(W+e)\), \(q=4+3\min(W,3)\). The same retained layers and true common-hole counts give the lower sum
\[
48+48(D+1)+7[10(W+e+2)+(D+1)(10+6(W+e))]+(D+1)[7(L-3)+84]-9L
 +(D-2)(-16L+168)+T(D-2)(-23L+12q).
\]
The three terms starting at \(-9L\) pay respectively the true \(j=k=2\), the rest of \(j=2\), and later layers. The expression is concave in \(D\), affine in \(e\), concave in \(W\) (the positive coefficient on \(q\) leaves a downward slope change). Its eight outer endpoints \(D=2,5,\ e=0,1,\ W=1,5\) give minimum 362. These are proof inequalities on one-dimensional endpoints, not a physical cutoff grid.

**First-hole plus the actual \(v\)-hole 1.** The only outstanding case is \(B=0,W\ge1,C,D\ge1\); with \(C=0\) the added words have \(cv\). For \(A\), combine the two layers and enlarge the negative \(j\ge1\) part to \(C=D\). The resulting bound is
\[
A_1=1080+716W+D(358+214W)-T(D)(180+44(W+2))
 +11[10(W+3)+(D+1)(22+6W)]
 -(13+3W)[3+14(D-1)+25T(D-1)] .
\]
It is discretely concave in \(D\), so use \(1,W\). For \(G\), the joint \(j=0\) donor is exactly
\[
J=G_{00}+48+48(D+1)
 +7[10(W+3)+D(16+6W)+6\min(D,W)+22+6W].
\]
For \(1\le j\le k\le D\), put \(l=7+3(W+[j\le W]+[k\le W])\). The combined score is the actual first-hole term \(g_{0jk}\) plus
\[
\begin{cases}
288-9l,&j=k=1,\\
204-16l,&j=1<k,\\
-23l+12(7+3\min(W,j)),&j>1 .
\end{cases}
\]
Here 288 corresponds to the three true \(v,c,d\) orders in the same hole with \(wc\) counts \(10,7,7\); 204 corresponds to the two true \(v,c\) orders with counts \(10,7\). The combined terms are negative; taking \(C=D\) gives the lower bound \(G_1\) by adding them to \(J\). At fixed \(W\), the triangular sums are discretely concave on either side of \(D=W\), so compare \(1,W,M\) in the actual interval.

The remaining one-parameter endpoints are as follows; the simple \(D=0\) values are already \(\ge1080\) for \(A\) and \(\ge756\) for \(G\). Empty cases do not contribute.

| \(W\) | \(A_0(W,W)\) | \(A_1(W,1)\) | \(A_1(W,W)\) | \(G_0(W,W)\) | \(G_0(W,M)\) | \(G_1(W,1)\) | \(G_1(W,W)\) | \(G_1(W,M)\) |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0 |1080|—|—|756|936|—|—|—|
| 1 |1976|3064|3064|1288|1756|2282|2282|2522|
| 2 |2652|4183|3890|1590|1728|2813|2746|2188|
| 3 |2808|5302|3916|1440|1152|3344|2480|1326|
| 4 |2100|6421|2785|588|156|3875|1181|68|
| 5 |140|7540|140|—|168|4406|—|836|

All extra late \(u\) and late \(v\) components proved above are positive. Thus \(A_E\ge140\) and \(G_E\ge68\) hold on their actual cap domains. These small integer endpoints/closed sums replace the named finite-cutoff score checks; they are not a claim of zero arithmetic.

### Exact controls and native scope

Appending to the true seven masks a genuine chain of masks \(13,141,397,909,1933\) gives \(A=140,G=-1244\); replacing only the last mask by 1997 gives \(A=-320,G=296\). The change removes 440 actual words and adds the true final \(w\) prerequisite. The true width-four D9 chain tail \(7,143,399,911,1999\) realizes \(W=4,D=5,V=1\), giving \(Z=2711\), actual \(vu,cv,wc\) counts \(841,967,892\), and \(G=68\). These are source-geometry controls, not additional accepted keys.

The complete 12-point masks \((0,0,1,1,2,18,5,7,135,13,655,1935)\) instead have actual width four, D9, \(F_d=F_w\), \(Z=15465\) and true hits \(N(ba),N(vu),N(cv),N(wc)=(5115,5295,5180,4525)\). In the full original law \(Z-3N(ba)=120>0\), yet \(2\delta(vu)+\delta(cv)+\delta(wc)=-975\). The selected original-law price \(A=6360>0\), whereas \(G=-3030\). This is a countercontrol to replacing the genuine successor-set decision by a uniform weaker fixed score, not to existence of a balance. It is not obtained by averaging restricted exterior orders as if they retained the original minority.

The matched whole original keys are ONE M7/r3 \(\mathtt{abuvcdw}\) (metadata 572), M7/r4 \(\mathtt{abuvcwd}\) (\(\texttt{15term_short}\), 592), and M9/r2, M9/r3 \(\mathtt{abuvcwd}\) (853/868). Price \(A\) is a fixed legitimate replacement; in the other branch \(G\) equals the original M9/r3 price and the current unequal-successor price of the previous structured replacement, not literally all four original scores. The M7/r3 5880 check is the remaining use on **this** key, not a new exit for the two TWO keys. For the other three this supersedes the previously accepted 677 early positions/79 \(b\)-groups/30 terminal lower bounds/six late local checks on the relevant route; historical 4631 is not counted again. M9/r1's separately signed common-stopper argument is untouched.

## M4/r1 and M5/r1: the common short-word coefficient proof

This is a second proof of positivity for the **same** four original inverse comparisons and complete original extensions. It has a different scope from the [162-location route](https://github.com/YinzhuCheng/one-third-two-thirds/blob/dcd39aa7326552a32f217fc1df75f4e9de8e9bb3/research/d9/D9_SHORT_CHAIN_ANALYTIC_CROSSWALK_AND_SHARED_STOPPER.md#L701-L827): it allows \(a,b\) both to remain available past the first hole and arbitrary exterior shape, but assumes
\[
A\le\min(U,V,W),\quad B\le C,\qquad U,V,W,C\le5.
\]
Here \(H=(a,b,u,v,w,c)\) is a genuine lower ideal with complete head masks \((0,0,1,1,1,2)\). Capitals denote the six actual exterior cutoffs in this order. The score is \(Q_E=\delta_E(ub)+\delta_E(vu)+\delta_E(wv)+\delta_E(cw)\), with \(\delta_E(ij)=3N_E(i\prec j)-Z_E\). Positivity is claimed for each fixed true exterior word \(E\). The complete masks imply \(A\le U,V,W,\ B\le C\); each of \(u,v,w,c\) already has four incomparable head labels, so the four caps hold in actual D9. In M5 the rest of the true private chain (including \(d\)) stays in \(E\), with no artificial conditional reweighting. Thus this proof covers both full native D9 obligations. It does not replace the stronger old numerical lower bounds \(58/270\) or the widened old unbounded-\(U,W\) statement.

### Late \(b\): dispense with the two cutoff tables

At a fixed \(a\)-first skeleton use the preceding (M45.1), (M45.2) with the genuine \(b,c\) holes \(j_0,k_0\), \(p=j_0+1,\ q=k_0+2\), and denote the three true leaf slot lengths by \(x,y,z\) in this paragraph only. They are at most 8. For \(j_0\ge2\) the existing \(p\ge3,\ z_{\rm before\ c}\le7\) inequality is already algebraic; for \(j_0=1,\ z_{\rm before\ c}\le5\) the lower bound is 5. Each newly allowed genuine \(w\)-slot after \(c\) adds at least 7 by \(\lambda_2\) in that same derivation. The only remaining local bounds are
\[
G_0(x,y,6;2)\ge-4,\qquad G(x,y,8;2,7)\ge-5.
\]
In the second case \(q=7\) means \(k_0=5\), so a true leaf length cannot be 7.

For \(2\le x\le y\le6\), both expressions are
\[
\tfrac32 b_0x^2-D(y)x+6b_0(y+1),\quad
D(y)=(c_0+\tfrac32z)(y+1)+\tfrac32y(z-y+1),
\]
with \((z,b_0,c_0)=(6,8,8)\) or \((8,10,7)\), by (M45.2). Complete the square. On \(2\le y\le5\), the normalized \(D(y)/\sqrt{y+1}\) is increasing: the concave quadratic \(2(y+1)D'(y)-D(y)\) is positive at both endpoints. The continuous minima at \(y=5\) are \(45/16\) and \(72/5\); dividing by \(6\) at \(y=5\) and multiplying by \(y+1\ge3\) shows the uniform bounds **\(45/32\)** and **\(36/5\)**. At \(y=6\) the expressions are \(12x^2-128x+336\) and \(15x^2-160x+420\); the integer minimum is attained at \(x=5\), giving \(-4,-5\).

For \(2\le y\le x\le6\) both expressions are affine in \(x\), with the already covered endpoint \(x=y\), and at \(x=6\) the values \(48-8y\), \(60+8y-3y^2\), respectively. For the \(z=6\) bound with \(2\le x\le6\le y\), the remaining slope in \(y\) is \(7(3\min(2,x)-x)\ge0\). If \(x\ge6,\ 2\le y\le6\), the value is affine in \(x\) and the extra endpoint \(x=8\) is \(48-19y+3y^2>0\). If \(x,y\ge6\), (M45.2) gives \(D_*/Z_3\ge(x-6)/20\); the resulting relative bound is
\[
6/x-1+3(x-6)/20=(x-6)(3x-20)/(20x)\ge0
\]
on the **integer** lengths \(6,7,8\), not on the whole real interval. For the \(z=8,q=7\) bound the remaining lengths greater than 6 can only equal 8: \(x=8,\ 2\le y\le6\) gives 60; \(y=8,\ 2\le x\le6\) gives \(15(x-6)^2\); double 8 gives 90. The length-one endpoints follow directly from (M45.1): on \(x=1\) both expressions increase with \(y\), starting from 17 and 25; on \(y=1\) their \(x=1\) values are the same, and for \(x\ge2\) use \(46-5x\) through \(x=6\), then \(40-4x\), in the first expression, and \(59-4x\) through \(x=6\), then the legal \(x=8\) value 30, in the second.

It follows that \(q=6\) with a genuinely late \(w\)-slot pays \(-4\) by its extra slot. Only \(q=7\) can retain up to 5 debt: the actual \(j_0=1,k_0=1\) layer exists whenever \(k_0=5\) exists and gives at least 5 within the same true \(b\)-hole. Thus the late-\(b\) sum is nonnegative without either old 64- or 49-location table.

### Early \(b\): fixed short words, not cutoff locations

Partition by the earlier actual hole of \(a,b\), subtract that exterior-prefix length from all cutoffs, and call the current hole zero. This partition retains the original prefix and has a unique inverse. The branch \(a\) now, \(b\) later uses the preceding late-\(b\) inequality. For the remaining branch \(b\) now, the four residual cutoffs of \(u,v,w,c\), placed in numerical order without renaming their labels, have consecutive gaps \((x,y,z,t)\), with largest cutoff \(x+y+z+t\le5\). Let \(B_j(n)=\binom{n+j-1}{j}\) for \(j>0\), with \(B_0(n)=1\). An ordered block of \(j\) names distributed among \(n\) consecutive holes has \(B_j(n)\) true recoveries.

We need lower polynomials \(P_*,E_*\). For \(P_*\), put \(a,b\) both in hole zero and use their actual six-point bare words with their true original weights. To obtain \(E_*\) at a later hole of \(a\), keep all \(c\) after \(a\), with bare four-label weights \(3([v\prec u]+[w\prec v]+[c\prec w])-4\), and retain two \(c\)-before-\(a\) positions, with bare three-label weights \(3([v\prec u]+[w\prec v])-1\) in each. Here \(b\) precedes all of these. In both constructions form a suffix of respectively \(l,i,j,k\) named letters in the four positive-hole blocks, whose permitted sets are nested of sizes \(4,3,2,1\). Sum the signed weights of all legal bare words and take the coefficientwise minimum over all 24 true named orders of the four cutoff labels. This defines the following fixed coefficients: row \(ijk\) multiplies \(B_i(y)B_j(z)B_k(t)\), and each tuple lists the coefficients of \(B_l(x)\) in increasing \(l\).
 
| \(ijk\) | \(P_*\) | \(E_*\) |
|---|---|---|
| 000 | 84,84,72,54,24 | 36,36,36,36,12 |
| 100 | 47,35,18,0 | 10,10,10,0 |
| 010 | 25,13,3,−6 | −1,−1,−1,−3 |
| 001 | 6,−6,−12,−12 | −6,−6,−6,−6 |
| 200 | 16,0,−12 | −4,−4,−6 |
| 110 | 0,−12,−16 | −10,−10,−8 |
| 101 | −10,−15,−14 | −7,−7,−7 |
| 020 | 2,−6,−8 | −4,−4,−4 |
| 011 | −11,−12,−10 | −5,−5,−5 |
| 300 | 0,−12 | −6,−6 |
| 210 | −9,−14 | −7,−7 |
| 120,201 (each) | −9,−10 | −5,−5 |
| 111 | −9,−8 | −4,−4 |

This has 84 fixed short-word coefficients, including zeros, not 84 physical cutoff positions. It can be reproduced by the displayed suffix rule on 90 six-point bare words, the four-name permutations, and the three-name permutations. In row \(010\) the allowed two-label set \(\{v,c\}\) gives a total three lower than the one using \(\{w,c\}\) in the first two \(P_*\) entries; retaining original labels gives \(25,13\). The \(E_*\) coefficient at \(010,\ l=3\) has true minimum \(-3\). Permutations of equal cutoffs do not change any actual count; the coefficientwise minima remain valid.

The three base quantities \(2P_*(0,y,z,5-y-z)\), \(2P_*(1,y,z,4-y-z)\), and \((P_*(1,y,z,4-y-z)+E_*(0,y,z,4-y-z))\) have coefficients \((a,b,c)\) as quadratics \(az^2+bz+c\):
\[
\begin{array}{c|lll}
& a&b&c\\\hline
1&24+9y&-70-57y+18y^2&228-47y+9y^3\\
2&54+15y&-158-71y+30y^2&444-144y+13y^2+15y^3\\
3&30+9y&-96-53y+18y^2&234-98y+y^2+9y^3
\end{array}
\]
Their \(4ac-b^2\) values are respectively \(16988-4284y-2421y^2+2916y^3,\ 70940-26900y-1393y^2+8280y^3,\ 18864-13512y-2761y^2+3024y^3\). They are positive at \(y=0,1\) and have positive coefficients in \(y-2\) for integer \(y\ge2\). Replacing the actual \(t\) by its upper bound only decreases these lower polynomials, apart from \(P_*(0,0,0,t)=84+6t>0\); indeed only the constant-in-\(x,y,z\) term of the \(P_*\) slope in \(t\) can be positive, and it is already dominated as soon as one of the integer variables is positive.

For \(x\ge1\), write \(\Delta P_*(x)=P_*(x+1,y,z,t)-P_*(x,y,z,t)\). Both \(\Delta P_*\) and \(\Delta P_*+E_*\) have nonpositive slope in \(t\); take \(t=4-x-y-z\) when both \(x,x+1\) are admissible. On putting \(x=1+s\), all coefficients of positive powers of \(s\) in either expanded polynomial are nonnegative, from the displayed binomial tuples. The constant-in-\(s\) polynomials are bounded below by
\[
288-23y-40z+15y^2+21z^2,\qquad
372-58y-73z+13y^2+30z^2-23yz.
\]
Both are positive by completing squares (use \(23yz\le8y^2+17z^2\) in the second).

Finally, if \(a\) is in a later hole \(i\) no later than the cutoff of \(c\), then \(1\le i\le x\); there are \(i+1\ge2\) actual positions for \(c\) before \(a\). The two kept positions and all after-\(a\) positions together give at least \(E_*(x-i,y,z,t)\). The omitted before-\(a\) positions are nonnegative: with \(cw\) automatic, \(ub\) absent, and all three leaf lengths at most 5 after this later \(a\), their group is \(2Z_3+3D_*\ge(2/7)Z_3>0\), using (M45.2) and \(-D_*/Z_3\le4/7\) if \(D_*<0\). When \(a\) lies beyond the cutoff of \(c\), all its allowed cases are of this latter type. Thus the full contribution of the \(b\)-now branch is bounded below by \(P_*(x,y,z,t)+\sum_{l=0}^{x-1}\min(0,E_*(l,y,z,t))\). The three base inequalities handle \(x=0,1\), and the two positive differences handle each increment of \(x\). In particular the true earliest possible hole has a strictly positive contribution and no other group is negative. Summation over exterior words uses their actual numbers of completions.

Only formula positivity on the native two-key domain is obtained by this route. The old strict \(58/270\) numerical guarantees and the true degree-ten \(-18\) cap countercontrol remain in the previous section. The 84 fixed signed coefficients still carry the early proof, so this is structured finite, not paper-only. It retires the earlier 162 cutoff locations as inputs for these two native prices, not the distinct uses of the older shared large domain.

### Native-only specialization: one coefficient column, not two

For the exact metadata entries M4/r1 L158 (\(\mathtt{abuvwc}\)) and M5/r1 L270 (\(\mathtt{abuvwcd}\)), the argument uses only the **42 coefficients of \(P_*\)** in its 14 blocks. At \(A=0\), \(a\) is in hole zero: \(b\) either shares that hole, paid by \(P_*>0\) via its first two base polynomials and \(\Delta P_*>0\), or appears later, paid by the late-\(b\) proof. The only other native case is when the actual M5 chain point \(d\) starts the exterior word. Then \(A=1,\ B=C=0\) and \(U,V,W\ge1\). If \(a\) uses hole zero, \(b\) is there too; use \(P_*\) again. If \(a\) uses hole 1, every \(c\) recovery precedes \(a\), hence also \(w\). Fix its true earlier position and apply the positive three-leaf bound \(2Z_3+3D_*\ge(2/7)Z_3\) with no comparison change. The 42 \(E_*\) coefficients, third quadratic, and \(\Delta P_*+E_*\) estimate are therefore for the broader theorem only, never inputs to these two native obligations.

The \(P_*\) column can equivalently be generated with just the increasing named cutoff order \(u,v,w,c\), then subtract \(3z(1+x)\). This subtracts 3 at \(010,l=0,1\), where the two-label set \(\{v,c\}\) yields the smaller coefficients \(25,13\) instead of \(28,16\). It is an identity of the coefficientwise lower polynomials, not a claim that every actual word attains its lower bound in one named order. The fixed short-word coefficients remain proof inputs; the native replacement is still structured finite. Neither the 42-coefficient specialization nor the 84-coefficient broader theorem retires the older \(V=6\) or unbounded-\(U,W\) results, or other scores in the same original banks.

## Six SMALL scores: two-root, four-leaf release along a comparison path

Let \(H\) be a true lower ideal with two incomparable minimal roots and four labelled leaves \(x,y,v,w\); the complete strict predecessor set of each leaf is its assigned singleton root. Fix a full actual exterior word. Each head label may use the initial run of holes up to its first actual exterior successor, including the hole immediately before that successor. Suppose the four leaf cutoffs are at most 5 (thus at most 6 actual holes, including the first). The fixed score is three times the sum, over restorations, of
\[
S=[y\prec x]+[v\prec y]+[w\prec v]-1.
\]
Normalize by naming the parent of \(x\) root 1; write the root assignments in the order \(x,y,v,w\). Exactly \(\mathtt{1111,1121,1211,1212,1221,1222}\) ensure strict positive score on **every** actual exterior word. The word \(\mathtt{1112}\) or \(\mathtt{1122}\) need not give a positive full-law total. Width or any majority assumption is not used in the positive result.

### Same-hole counting and a safe initial-segment truncation

The sole leaf order giving negative \(S\) is \(xyvw\). Shorten the \(v\) cutoff to the smaller of its own and the \(w\) cutoff, then the \(y\) cutoff against \(v\), then the \(x\) cutoff against \(y\). At each step every removed word has a nonnegative score: a negative leaf order would have had nondecreasing exterior hole indices. This leaves monotone cutoffs and a valid lower bound. Partition by the earliest true root hole; after reindexing this hole as 0 let \(1\le a\le b\le c\le d\le6\) denote the residual available leaf lengths in that order. These are numbers, not the names of the native roots. In a nonempty group both roots can be at hole 0 in either actual order. If the second root is at relative hole \(j\), a leaf of length \(\ell\) whose parent is first has \(\min(\ell,j+1)\) possible holes *before* the second root. A leaf after the second root has \((\ell-j)_+\) holes. The common physical exterior hole \(j\) is split by the real second root, so these choices preserve same-hole order. The admissible \(j\)'s form an actual initial segment.

For \(k\) jointly released leaves with nondecreasing true lengths \(\ell_1,\ldots,\ell_k\), restore them from shorter cutoff to longer. Their word count is \(Z_k=\prod_{i=1}^k(\ell_i+i-1)\), because each inserted shorter leaf splits a genuine hole of every later leaf. In the resulting uniform count the adjacent reverse probability from leaf \(i+1\) to leaf \(i\) is \((\ell_i+i)/(2(\ell_{i+1}+i))\): the newly inserted leaf \(i\) has uniform rank over its allowed initial positions, whose mean is \((\ell_i+i)/2\); later insertions multiply all weights equally. These formulas apply in each of the two actual root intervals.

In particular the whole jointly released four-leaf group is positive even for \(d\le7\). Indeed \(t=c+2\) gives
\[
\frac{a+1}{b+1}+\frac{b+2}{c+2}+\frac{c+3}{d+3}
 \ge 2\sqrt{2/t}+1/t+(t+1)/10
 \ge 17/10+t/42+1/t>2.
\]
The second inequality uses the **convex** tangent at \(t=7\) and \(\sqrt{2/7}\ge8/15\), with \(3-t/7>0\); the final inequality is AM–GM.

### Four types where \(x,y\) wait for different roots

This proves \(\mathtt{1211,1222,1212,1221}\). Leaves emitted before the second root can be negative only if their set is a prefix of \(xyvw\); the only possible nonempty such prefix is \(\{x\}\). First earmark the two same-hole root orders with all leaves after them, and the three groups with only \(y,v,w\), respectively, before the second root in that hole (each uses the genuine parent-first order). In units \(a/2\), their total is at least
\[
2\{2(c+2)(d+3)+(b+1)(b+2)(d+3)+(b+1)(c+2)(c+3)-2(b+1)(c+2)(d+3)\}
 +(c+1)(c+2)+2(d+2)+2(c+2)+(b+1)(b+2).
\]
These are the joint count and the two- or three-leaf marginal counts above. No selected group is reused. When \(x\) alone is early, its exact loss at \(j<b\) is
\[
\frac{\min(a,j+1)(b-j)}2\bigl((c-b)(d-j+2)+(d-c)(c-j+1)\bigr);
\]
this is the remaining three-leaf group after its two adjacent probabilities are subtracted from 1. Enlarge the true initial segment of \(j\) to all \(0\le j<b\), and \(\min(a,j+1)\) to \(a\), to get the following upper bound in the same units:
\[
T_b\bigl((c-b)(d+2)+(d-c)(c+1)-(d-b)(b-1)/3\bigr),\quad T_b=b(b+1)/2.
\]
Here \(\sum_{j<b}j(b-j)=T_b(b-1)/3\).

The surplus lower bound (the displayed supply minus this bound) is affine in \(d\). At \(c=b\) its slope is \(-14(b-1)-10\binom{b-1}{2}-2\binom{b-1}{3}\); moving \(c\) up from \(b\) decreases this slope by \((c-b)(b+1)(b+2)\). Thus it suffices to take \(d=6\). The surplus is then at least \(A c^2+(54-13A)c+E\), where
\[
A=(b+2)(b+3)/2,\qquad E=94+19(b+1)(b+2)-60(b+1)+b(b+1)(-b^2+31b-24)/6.
\]
Completing the square gives strict \(>22\): \(4A(E-22)-(54-13A)^2\) at \(b=1,2\) is \(1056,384\); for \(n=b-3=0,\ldots,3\) it is \(39+4248n+11845\binom n2+10398\binom n3>0\). Thus the sum of \(S\) exceeds \(11a\) in each retained earliest-root group. The same compensation applies in the two positive types below where it is used; there is no exterior cutoff table.

### The other four types and genuine failure examples

For \(\mathtt{1111}\), fix the unused root's position in the genuine exterior word and then the common parent position. The extra root can split at most one allowed hole of each leaf; use the jointly released bound for \(d\le7\).

For \(\mathtt{1121}\), the supply and \(\{x\}\) loss above remain unchanged. The only new potentially negative early set is \(\{x,y\}\). At a fixed real second root hole \(0\le j<c\) write \(K=j+1,\ A_0=\min(a,K),\ B_0=\min(b,K),\ C=c-j,\ D=d-j\). The \(\{x,y\}\) subtotal is
\[
-\tfrac12 A_0C\bigl((B_0-A_0)(D+1)+(B_0+1)(D-C)\bigr).
\]
With the same second-root hole, the real \(\{x,y,w\}\) group exists and gives \(A_0C(A_0+1)(K+2)/2\) by the adjacent formula on the early interval. Since \(A_0\ge1,\ B_0\le K,\ d\le6\), the positive part of their joint debt in the units \(a/2\) is at most
\[
\bigl[(c-j)\{6+9j-2j^2-(j+2)(c-j)\}\bigr]_+ .
\]
Use a further disjoint same-hole group with just \(y,w\) early; its score \(S\) is 1 on each of \(2a(c+1)\) words, supplying \(4(c+1)\) in these units. Total available supply now exceeds \(26+4c\). For \(c=1\) the extra debt bound is 4; for \(c=2,3\) the potential three terms are bounded by \(4,14,12\); for \(c=4,5\) the positive-part sum is \(-18c^2+154c-290<40\); for \(c=6\) it is zero. In every case the remaining supply is positive. This uses the two distinct early sets for distinct payments, with their actual recovery counts.

For the negative controls write complete masks in order root 1, root 2, \(x,y,v,w\), then the true exterior chain. The model
\((0,0,1,1,2,2,5,69,205,461,991)\) has type \(\mathtt{1122}\), \(Z=1104\), \(N(2\prec1)=320\), hits \((276,305,480)\), total \(3\sum S=-129\). The model \((0,0,1,1,1,2,5,69,205,461,989)\) has type \(\mathtt{1112}\), \(Z=1540\), \(N(2\prec1)=280\), hits \((385,550,476)\), total \(-387\). Each has just one exterior word, true width 4, maximum incomparability degree 9 and strict root minority. The true \(\mathtt{1211}\) calibration \((0,0,1,2,1,1,5,79,207,479,991)\) has \(Z=622\), \(N(2\prec1)=202\), hits \((164,254,246)\), and score \(+126\). The two negative controls defeat this fixed price, not existence of a balanced pair.

### Six exact native uses (not six new coverage keys)

The [frozen M4/M5 original acceptance records](https://github.com/YinzhuCheng/one-third-two-thirds/blob/1ea84b8dd40b3a45b3f0a3b960de4d8ea1439f77/research/d9/D9_W5_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L1396-L1422) retain the true six-head ideal \((a,b,u,v,w,c)\). The complete predecessors are \(D(u)=D(v)=D(w)=\{a\},D(c)=\{b\}\), and each leaf has four incomparable head labels; actual D9 gives the needed cutoff 5. In M5 the true private-chain element \(d\) remains in the complete exterior word, whether first or not. Use \(Q_1=\delta(cu)+\delta(vc)+\delta(wv)\) on path \((u,c,v,w)\) of type \(\mathtt{1211}\); use \(Q_0=\delta(uc)+\delta(vu)+\delta(wv)\) on path \((c,u,v,w)\), physical type \(\mathtt{2111}\) and normalized type \(\mathtt{1222}\). The latter root exchange changes the representation only, never a physical comparison or the original uniform law.
 
| Native key and frozen metadata | Original reference | Original directions | Paper price |
|---|---|---|---|
| M4/r3, L203 | abucvw | cu, wv, vc | \(Q_1\), unchanged |
| M4/r4, L223 | abcuvw | ba, vu, uc, wv | \(Q_0\), fixed alternate |
| M5/r4, L330 | abucvwd | cu, wv, vc | \(Q_1\), unchanged |
| M5/r5, L350 | abucvdw | cu, wd | \(Q_1\), fixed alternate |
| M5/r6, L365 | abucdvw | wv, vd | \(Q_1\), fixed alternate |
| M5/r7, L380 | abcuvwd | ba, vu, uc, wv | \(Q_0\), fixed alternate |

Each chosen pair is a true incomparable reversal of its own literal; a positive sum of these centered comparisons proves that at least one reversal exceeds \(1/3\), without any pointwise domination of an old score. The original M4 domain of 4,536 positions is contained in M5's 4,661 (125 additional true first-\(d\) positions), not a second domain to be added. The later seven-negative-suffix and two occupancy tables were an alternative argument for the same obligations, not additional original positions. Neither carries this paper proof. This does not affect either model's separately retained r1 coefficient proof or any other original bank. The other positive types and both countercontrols are mathematical results only and have no native receipt here.

## True two-point private chain: the first-letter exchange and the two-omission bound

Here the physical six-label ideal \(H=(a,b,u,v,c,R)\) has complete masks **\((0,0,1,1,2,3)\)**: \(R\) waits for \(a,b\), not for a leaf. This differs from the six-point independent-roof head with mask 7 at \(R\). The true private arm is \(P\setminus(\{a\}\cup U(a))=\{b,c\}\) with \(b<c\).

### Two source references, with no degree budget for the short proof

In the [frozen 085 denominator](https://github.com/YinzhuCheng/one-third-two-thirds/blob/10a3c0b5a089644d1a979c31edbfb6911e953feb/research/d9/D9_W5_085_FORMAL_DENOMINATOR_2026-12-13.md#L5), ord74 (cid17/r2, seventh mask 39) and ord77 (cid18/r2, seventh mask 43) are mode-0 references with the same actual word \(\texttt{0123546}\). The seventh point waits for \(R\) and respectively \(u\) or \(v\). If an exterior point misses both \(c,R\), a minimal such point has all its true predecessors among \(a,b,u,v\), since every exterior predecessor would also miss both supports. It belongs to the full \(K_c=P\setminus U(c)\), is available with the first six physical labels fixed, and has mask at most 15, strictly preempting 39 or 43. Thus every exterior point waits for \(c\) or \(R\). This argument uses the full original canonical choice, not exhaustion or a projected renaming.

Write \(\delta(ba)=3N(b\prec a)-Z\). In the whole law, delete \(a,b\); let \(L_i\) count the true remaining words with \(i\) leaves before their first \(c\) or \(R\). Here the only possible preceding names are \(u,v\), by the established exterior support. For \(a\prec b\), \(a\) is first and \(b\) can be placed in any of the \(i+1\) slots before that \(c\) or \(R\). For \(b\prec a\), the only starts are \(ba\) and \(bca\) because \(\{b,c\}\) is the **entire** private arm. Consequently
\[
 N(ab)=L_0+2L_1+3L_2,\qquad N(ba)=L_0+L_1+L_2+B,\qquad B=e(P\setminus\{a,b,c\}).
\]
Any word counted in \(L_2\) starts with the two leaves followed by one of \(c,R\). Move that \(c\) or \(R\) to the first position. After deleting \(a,b\) it is already released and incomparable with both leaves; the result is a true word in \(L_0\) and its inverse is unique. Hence
\[
 \delta(ba)=L_0-L_2+2B\ \ge\ 2B>0.
\]
The actual word orders \(a\) before \(b\), so this is a valid single fixed inverse for both references, without claiming that their earlier four-term scores agree with it. The mathematical result is source-matched, but there is no accepted current grade for either key inferred here.

### Sharp \(25/74\) bound with at most two points missing both supports

Now allow exterior points that miss both \(c,R\), still require every exterior point to wait for **both** \(a,b\), and assume actual D9. Let \(q\) be the number missing both supports. Fix a true complete exterior word and use \(C,D\) for the late insertion capacities of \(c,R\). Then \(C\le5,D\le6\) by their four and three respective incomparables in this head, and \(\min(C,D)\le q\): all exterior labels before both releases miss both. We prove the bound \(F=74N(ba)-25Z\ge0\) within each original exterior word when \(q\le2\).

After deleting \(a,b\), let \(i\) be the leaf count before the first \(c,R\) or exterior point. Every exterior waits for both deleted minima, so an individual skeleton yields \(i+1\) \(ab\)-words, one \(ba\)-word, and precisely one additional \(bca\)-word if the skeleton begins with \(c\). Its contribution to \(F\) is \(24-25i+49[\text{first is }c]\). Fix the actual early leaf set and all late leaf positions/orders. Before the first exterior, all actually early \(u,v,c,R\) are free in the deleted head. Sum their short permutations to get this exact table; columns fix the early set among \(c,R\):
\[
\begin{array}{c|rrrr}
\text{early leaves}&\varnothing&c&R&c,R\\\hline
0&24&73&24&97\\
1&-1&72&23&192\\
2&-52&92&-6&470
\end{array}
\]
With zero early leaves, every term is positive. With one early leaf, the fixed late leaf splits at most one additional gap for each of \(c,R\), leaving \(C'\le6,D'\le7\). Both late give at most \(C'D'+\min(C',D')\le48\) recoveries, counting both true orders in shared gaps. The both-early payment 192 is legal with that same late leaf and covers the whole negative contribution. With two early leaves, exact late recovery instead gives
\[
 F_{EE}=470+92D-6C-52(CD+\min(C,D)).
\]
If \(D\le2\), the expression decreases in \(C\), so it is at least \(440-220D\ge0\). If \(C\le2\), it is at least \(354-12D\ge282\); these two cases cover \(\min(C,D)\le2\). Thus \(\Pr(b\prec a)\ge25/74\) after summing the real exterior words. Equality requires every exterior word to force both leaves early and have \(C=5,D=2\).

For minimal failure, keep this same physical head and append the complete masks below. Exact full ideal counting gives:
\[
\begin{array}{l|rrrrr}
 \text{exterior masks}&q&Z&N(ba)&\delta(ba)&F\\\hline
 15,79,239,495,1007&2&296&100&4&0\\
 15,79,207,495,1007&3&364&120&-4&-220\\
 15,79,207,463&4&382&126&-4&-226
\end{array}
\]
All three are true width four; the maximum incomparability degrees are \(9,9,8\), respectively. Only the second is a \(q=3\) failure; the last is a separate \(q=4\) canonical-gate countercontrol (first mask 15 preempts 39 and 43). A \(q=3\) negative \(\delta(ba)\) needs at least five exterior points: the late-leaf groups above have positive \(F\), hence positive \(\delta(ba)=(3F+Z)/74\) on their respective genuine words. For two early leaves, the same short recovery for \(\delta(ba)\) is \(20+4D-2(CD+\min(C,D))\). With at most four exterior points and \(\min(C,D)\le3\), the \(D\le3\) branch is at least \(20-6D\ge2\); the alternative \(D=4,C\le3\) is at least 6. The \(q=3\) model with five exterior points thus realizes the minimum size in this true scope.

This independent mechanism records no native grade change, no proof-bearing old kernel retirement, and no width-catalog increment.

### A fallback pair without a bound on shared omissions

Keep exactly the preceding real head \(H=(a,b,u,v,c,R)\) with physical masks \((0,0,1,1,2,3)\), true D9, and every exterior point above **both** \(a,b\). There is no bound on how many exterior points miss both \(c,R\). Write \(\delta(xy)=3N(x\prec y)-Z\). On each fixed actual exterior word, with its original extension counts, the two signed bounds are
\[
 \delta(cR)+3\delta(ba)>0,\qquad 4\delta(Rc)+21\delta(ba)>0.
\]
They remain strict after summing with original weights. If \(\Pr(b\prec a)\le1/3\), these inequalities give both \(\Pr(c\prec R)>1/3\) and \(\Pr(R\prec c)>1/3\). Otherwise every deleted skeleton has at most twice as many \(ba\) as \(ab\) restorations, so \(1/3<\Pr(b\prec a)\le2/3\). The pair is selected for the whole original poset, not separately for different exterior words.

**Original short weights.** Fix the genuine exterior word and delete \(a,b\). Group by the actual early leaf set (size \(k\), before the first exterior point), fixing the actual positions and order of the \(2-k\) late leaves in the skeleton without \(c,R\). With empty exterior all leaves are early. Let \(C,D\) be the legal late gap counts of \(c,R\), starting immediately after the first exterior. Their exterior cutoffs before adding the fixed late leaves are at most 5 and 6, because \(c,R\) have respectively four and three core incomparables. Each late leaf can split at most one extra gap, so \(0\le C\le7-k,\ 0\le D\le8-k\). The legal gaps are initial segments of the same physical list. Put
\[
 s=\min(C,D),\qquad L=CD+s,\qquad J=sD-s(s-1)/2 .
\]
Here \(L\) counts both-late orders, including both real orders in their common gap, and \(J\) counts those with \(c\prec R\). A common gap contributes precisely one order to \(J\).

For an individual deleted skeleton let \(i\) be the number of leaves before its first \(c,R\), or exterior point. The exact root restorations are \(i+1\) \(ab\)-words and \(1+[\text{first is }c]\) \(ba\)-words: \(c\) is the only possible extra first name between \(b\) and \(a\). This also proves the \(2/3\) upper bound above. Summing short permutations of the actual early symbols gives triples \((Z,\delta(ba),N(cR))\) before the late-gap multiplication:
\[
\begin{array}{c|rrrr}
 k & \text{neither early} & c\text{ early} & R\text{ early} & \text{both early}\\\hline
 0&(2,1,0)&(3,3,3)&(2,1,0)&(5,4,3)\\
 1&(3,0,0)&(6,3,6)&(5,1,0)&(16,8,9)\\
 2&(8,-2,0)&(20,4,20)&(18,0,0)&(70,20,38)
\end{array}
\]
Either \(c,R\) may be advanced to the early group with the same fixed late leaves and exterior word. In the first column multiply \(Z,\delta(ba)\) by \(L\) and count \(N(cR)\) instead as that column's displayed \(Z\) times \(J\). Multiply the other columns by \(D,C,1\), respectively.

**Polynomial endpoint checks.** The coefficients below are in the basis \((J,L,D,C,1)\). At fixed \(s\) an expression is affine in the larger cutoff, so the three endpoint substitutions are \((C,D)=(s,s),(s,8-k),(7-k,s)\), with \(s\) ranging over integers from \(0\) to \(7-k\). The last column records the exact minima of those three quadratics.
\[
\begin{array}{c|l|r|r}
k & \text{expression} & \text{coefficients}& \text{endpoint minima}\\\hline
0&\delta(cR)+3\delta(ba)&(6,1,15,1,16)&(16,136,23)\\
1&\delta(cR)+3\delta(ba)&(9,-3,21,-2,35)&(35,182,23)\\
2&\delta(cR)+3\delta(ba)&(24,-14,52,-18,104)&(104,316,6)\\
0&4\delta(Rc)+21\delta(ba)&(-24,37,51,37,88)&(88,496,347)\\
1&4\delta(Rc)+21\delta(ba)&(-36,24,39,61,188)&(188,461,554)\\
2&4\delta(Rc)+21\delta(ba)&(-96,22,4,144,524)&(484,2,484)
\end{array}
\]
Test the interval endpoints and, for an upward quadratic with the vertex inside, the neighboring integers of its vertex. The two tight quadratics are \(12s^2-20s+14\) at \(s=1\) and \(48s^2-326s+548\) at \(s=3\). Thus the group scores are at least 6 and 2 respectively. This is fixed endpoint arithmetic, not a scan of actual exterior cutoffs.


**Two improved probability endpoints under strict minority.** On the same four-column restoration counts, write \(M=N(cR)\) and \(B=\delta(ba)\). The identical endpoint test also gives
\[
 330M-124Z+761B\ge0,\qquad 985Z+2671B-1479M\ge0 .
\]
For the lower-price expression, the triples of minima in the same endpoint order are \((3414,26622,7005)\), \((7074,31707,7920)\), \((7920,15714,0)\) at \(k=0,1,2\). For the upper-price expression they are \((11172,63420,43659)\), \((23817,59160,69393)\), \((57498,0,57498)\). The only tight endpoint families are \(k=2,C=5\) in the lower-price expression, with polynomial \(1320(s-2)(s-3)\), and \(k=2,D=6\) in the upper-price expression, with \(5916(s-3)(s-4)\). Both are nonnegative on the integers. In the whole law, \(B<0\) therefore yields
\[
  \frac{62}{165}<\Pr(c\prec R)<\frac{985}{1479}.
\]
If \(B=0\), the same expressions provide closed inequalities. These are proved endpoints, not assertions of sharp extrema.

**A countercontrol to two proposed upper constants.** Append the complete masks \(15,79,207,463,991,2015\) to this six-point head. This is true width four, with degrees \((2,3,4,4,8,9,2,2,2,2,1,1)\) and four exterior points missing both supports. Complete original ideal counting gives \(Z=486,\ N(ba)=158,\ N(cR)=302\). Here strict \(b\)-minority holds and \(\Pr(c\prec R)=151/243\), which exceeds both proposed upper constants \(359/585\) and \(242/401\). The fixed fallback remains valid. These failed constants do not affect the just-proved paper endpoints or the balanced pair; no sharp uniform extreme or native-grade change is claimed here.

### Sharp strict-minority upper endpoint, with a six-point finite kernel

Keep the same real head \((a,b,u,v,c,R)\) of masks \((0,0,1,1,2,3)\), both roots below every exterior point, and D9. With the additional whole-poset hypothesis \(\Pr(b\prec a)<1/3\), the sharp upper bound is
\[
 \Pr(c\prec R)\ \le\ \frac{9071}{13712}.
\]
Here the 770-type check below is load-bearing, so the upper bound is **structured finite**, not a further paper-only endpoint calculation. It concerns this mathematical scope, with no native grade inference.

For any original group put \(N=N(c\prec R)\), \(B=3N(b\prec a)-Z\), and \(A=9071Z-13712N\). The preceding short-count table applies to each true exterior word, fixing the late leaf positions and their actual order. In the notation \(C=h_c,D=h_R\) for the exterior-only cutoffs, let \(P,Q\) be their actual **late gap counts after including the fixed late leaves**. Thus \(C\le5,D\le6\), \(P\le7-k,Q\le8-k\) for \(k\) early leaves; for \(k=2\) one has \(P=C,Q=D\). With \(s=\min(P,Q)\) let \(J=PQ+s\) count two late labels and \(F=sQ-s(s-1)/2\) count the \(c\)-before-\(R\) orders, with both true same-hole orders represented. The original group totals are
\[
\begin{array}{c|lll}
k&Z&N&B\\\hline
0&5+2P+3Q+2J&3+3Q+2F&4+P+3Q+J\\
1&16+5P+6Q+3J&9+6Q+3F&8+P+3Q\\
2&70+18P+20Q+8J&38+20Q+8F&20+4Q-2J .
\end{array}
\]
For \(k=0,1\) the minima of \(A+11000B\) on these small rectangles are 48219,109728, and of \(A+60000B\) are 244219,501728. For \(k=2,D\le5\) the first expression is positive everywhere (minimum 8020), and the second is positive after excluding \((C,D)=(5,5)\) (minimum 28814). At \(D=6\), the values in increasing \(C=0,\ldots,5\) are
\[
\begin{array}{c|rrrrrr}
A+11000B&40994&-99928&-131154&-52684&135482&433344\\
A+60000B&2196994&1370072&652846&45316&-452518&-840656 .
\end{array}
\]

### Only one six-point exterior ideal requires a structural census

Let \(F_R\) be the exterior points not above \(R\), an actual exterior lower ideal of size at most six, and let \(q\) count those in \(F_R\) also missing \(c\). If \(|F_R|\le5\), use the first auxiliary price over the entire law. If \(q\le3\), use the second: \(\min(C,D)\le q\) makes \(D=6\) require \(C\le3\), and rules out \((5,5)\). Either nonnegative auxiliary total implies \(A>0\) when the whole \(B<0\). Also \(q\le5\) since \(c\) already has four core incomparables. For \(q=5,|F_R|=6\), the block \(D=6\) has just one \(c\)-successor inside \(F_R\). Delete it, fix the other five-word and the entire complement tail. No other member of \(F_R\) can follow it by a true relation, since all five miss \(c\). Its legal positions are therefore a genuine terminal segment, giving a suffix of \(C=0,\ldots,5\). For \(A+11000B\) the suffix sums, starting with the single \(C=5\) case, are \(433344,568826,516142,384988,285060,326054\), all positive. Late leaves are handled separately as above. This leaves only \(q=4,|F_R|=6\), so write \(F_R=M\cup\{x,y\}\) with four points missing \(c\) and exactly two genuinely above \(c\). The two marked points need not be incomparable.

Fix a complete true order of the exterior complement. In its \(D=6\) block every true order of \(F_R\) is accessible before that complement. In the both-early-leaf group \(C\) is the number of \(M\) points before the first marked point, and does not depend on the complement tail. The following enumeration is in six complete internal predecessor masks, on four neutral labels first and two marked labels last. These are topological labels, not additional physical-order assumptions. Generate all masks for each successive label by allowing precisely lower ideals of its earlier labels; this gives 4,824 labeled descriptions. Quotient by permuting the four neutral labels and the two marked labels, preserving their marked status, to obtain 770 types. For each type take all its topological orders, evaluate the \(k=2,D=6\) formula with \(C\) as just defined, and sum \(A_6,B_6\). Then:
- 283 pass \(A_6+11000B_6\ge0\).
- Of the remaining types, 477 pass \(A_6+60000B_6\ge0\).
- The ten exceptions have no order with \(C<2\), have \(B_6\le0\), and their least average \(A_6+60000B_6\) per six-word order is \(-43281.2\).

For either passing class use its chosen auxiliary price on the whole poset: all earlier layers pass, since \((5,5)\) is impossible for \(q=4\), and all late-leaf blocks also pass. In an exceptional type, if some \(F_R\) point does not wait for a given leaf, choose a minimal such point. It is truly minimal in \(F_R\) and can be moved to its start; at least a sixth of the six-word orders can then restore that leaf just after the first exterior point with the other leaf early. These genuine \(k=1\) groups contribute at least \(501728\) each to the second auxiliary price, on disjoint six-word orders within the same complement word. Since \(501728/6>43281.2\), they cover the full both-early deficit; other late-leaf groups are nonnegative. Thus only the ten types in the actual case where every point of \(F_R\) waits for both leaves require the following extra check.

### Earlier layers, a negative aggregate, and the nine-restore payment

If \(D\ge1\), both leaves are now truly early because the first exterior point is in \(F_R\). If \(D=0\), the first exterior point already waits for \(R\), so the augmented late count **\(Q=0\) even if a leaf is late**. The genuine \(k=0,1\) unassisted \(A\) values there are \(4219+18142P\) and \(21728+45355P\). For \(k=2,D\le4\), the ten types give \(A>0\): when \(C<D\) one has \(C\ge2\), since every first \(c\)-following member of \(F_R\) really waits for at least two \(M\) points, as verified by the \(C\)-minimum of each type. The other \(C\ge D\) cases satisfy the same direct inequality on the \(k=2\) formula.

At \(D=5\), fix the actual missing maximal \(y\in F_R\) and the full suffix after the first five exterior points, including \(y\)'s true later position. The first five points are exactly \(F_R\setminus\{y\}\). Sum the \(D=5\) formula on **every** order of those five; they are all admissible with that suffix because the prefix ideal is fixed. This defines \(A_5,B_5\), not a single word's contribution. In the ten exception types there are 28 such last-label deletions (keeping the deleted identity for each type), all with \(A_5\ge108404\). For reproduction, list all full six-word topological orders ending in the specified maximal \(y\), remove the final \(y\), and sum the \(k=2,D=5\) formula using \(C\) as the rank before the first marked point in that five-word, or 5 if absent. Seven exceptions have \(A_6>0\) and are done. The remaining three, represented in neutral-first internal numbering, have \(B_6=0\):
\[
\begin{array}{c|r|l|r|r}
\text{six internal masks}&A_6&\text{allowed marked }y&A_5&A_5+9A_6\\\hline
(0,1,0,5,3,3)&-64312&4\text{ or }5&2792552&2213744\\
(0,1,0,5,3,19)&-32156&5&2792552&2503148\\
(0,1,1,7,7,5)&-141852&5&1276668&0
\end{array}
\]
In the last row deleting 4 gives \(B_5=8\), not the eligible negative aggregate. Here all \(A_6,B_6,A_5,B_5\) count full true orders, not local representative similarities.

For any of these three types, since the whole \(B<0\) and every entire \(D=6\) complement block has \(B_6=0\), some **earlier** negative contribution exists. If it is in \(D=5\), partition those words by their fixed missing \(y\) and exact full suffix and select a **negative aggregate \(B_5\)**; selecting a single negative word would not justify the table. That aggregate uses one of the allowed marked \(y\) above. If the negativity is earlier, \(D=0\) has no negative \(B\), and for \(1\le D\le4\) a negative \(B\) implies \(C\ge D\) by the both-early formula. Thus neither of the two marked \(c\)-successors precedes the first complement point there; choose an allowed maximal marked \(y\) from the table. In either case the actual first complement point \(e\) in the chosen earlier group is genuinely minimal in the complement, and its exterior predecessor set is contained in \(F_R\setminus\{y\}\). Since \(F_R\) is an ideal and \(e\) does not wait for \(y\), \(e\parallel y\).

Fix this **one** valid pair \(e,y\) for the whole model. For a true complement order in the \(D=6\) groups move \(e\) to first, without altering any other order. All complement points passed this way are incomparable with \(e\). As \(y\) already uses one of \(e\)'s nine slots, at most eight complement points can precede it; the move has at most nine preimages per target word. For each resulting \(e\)-first complement word, use the actual donor group consisting of every order of \(F_R\setminus\{y\}\), then \(e,y\), then that fixed residual complement tail. All predecessors of \(e\) are present, and \(y\) is released with all its internal predecessors present, so these are legal. Distinct target complement words give disjoint donor groups, each of score \(A_5\). Since \(A_6<0\), at most nine negative blocks plus this full positive group have score at least \(A_5+9A_6\ge0\). Remove these used \(D=5\) groups from their independent positive sum; all other earlier words stay independently nonnegative. Thus the whole \(A\ge0\). The nine preimages are true positions, not a ratio of independently chosen exterior models.

### Attainment in a true twenty-one-point model

The complete predecessor masks
\[
 (0,0,1,1,2,3,\ 15,79,79,463,479,351,2047,\ 4095,12287,28671,61439,126975,258047,520191,1044479)
\]
give a true width-four D9 model, with degree vector \((2,3,4,4,8,9,2,4,3,4,3,5,9,1,1,1,1,1,1,1,1)\). Exact original ideal counting gives \(Z=54848,\ N(ba)=18280,\ N(cR)=36284\), so \(B=-8\) and \(A=0\). The true exterior multiplicities for \((C,D)=(2,6),(3,6),(4,6),(3,5),(4,5)\) are \(18,72,36,2,2\), with both leaves early. Here the payment uses physical \(y=11\) and \(e=12\) as exterior labels (unrelated to the four-label side notation elsewhere). The eight-chain complement is incomparable with \(e\), yielding all nine preimages; the fourth and fifth multiplicities are the one genuine donor group. Consequently \(36284/54848=9071/13712\) really is attained under strict minority.

Only the mathematical sharp upper endpoint is recorded here. The 770-type census, ten exceptional types and 28 exact deletions are structured finite support, not validated original-catalogue memberships or historical checks retired.

### A new marked successor on the private-chain head: shared gaps and two fixed prices

Keep the actual seven-label ideal in order \(a,b,u,v,c,R,X\), with complete masks \((0,0,1,1,2,3,m)\), \(m\in\{5,9,13\}\), and true D9. In particular \(D(R)=\{a,b\}\), not the mask-7 head of the separate bare-D7 theorem. All ordinary exterior labels must genuinely follow \(a\); one subdomain also requires that they all follow \(b\). Put \(Q_\lambda=\lambda\delta(cR)+\delta(RX)\) for \(\lambda=1,2\), using original signed counts \(\delta(xy)=3N(x\prec y)-Z\). On each fixed complete ordinary exterior order, the independently checked analytic bounds are:
\[
\begin{array}{c|l|l}
m&\text{ordinary exterior support}&\text{original signed bounds}\\\hline
5,\ 9&\text{all above }a,b& Q_1\ge105,\ Q_2\ge132\\
5,\ 9&\text{all above }a& Q_2\ge42\\
13&\text{all above }a& Q_1>0,\ Q_2>0
\end{array}
\]
The three integer bounds are attained. No strict \(b\)-minority is assumed or passed to a conditional exterior order.

**Exact recovery.** In a fixed ordinary order, hold the complete skeleton after deleting \(a,b,c,R\); it retains \(u,v,X\) and every ordinary label. Write \(B,P,Q\) for the actual numbers of skeleton labels before the first successors of \(b,c,R\), using the real end if no successor exists; \(i\) is the one-based position of \(X\). Then \(B\le\min(P,Q)\), \(P\le7\) (the genuine head already spends two \(c\)-incomparables on \(a,R\)), and \(i\ge2\). For \(p,q\) initial slots for \(c,R\) with common origin and \(r\) the number of \(R\)-slots before \(X\) clamped to \([0,q]\), put
\[
 t=\min(p,q),\quad Z_0=pq+t,\quad N_0(cR)=t(q+1)-\binom{t+1}{2},\quad N_0(RX)=pr+\min(p,r),
\]
and define \(g_\lambda=3\lambda N_0(cR)+3N_0(RX)-(\lambda+1)Z_0\). The extra common terms count the two distinct real orders at a shared gap. The full score on this actual skeleton is
\[
\begin{aligned}
 F_\lambda(P,Q,B,i)={}&g_\lambda(P+1,Q+1,i)
 +(2\lambda-1)(Q+1)+3\min(i,Q+1)\\
 &+\sum_{j=0}^{B}g_\lambda(P+1-j,Q+1-j,i-j).
\end{aligned}
\]
The three contributions are the initial \(ba\), initial \(bca\), and \(a\)-first with \(b\) in its actual gap \(j\). In the middle case \(c\prec R\) is already a hit. All other labels wait for \(a\); hence these starts are exhaustive. The full \(b\) insertion range is essential when exterior labels need not wait for \(b\). The expression is nondecreasing in \(i\).

**Two elementary endpoint reductions.** If \(Q\ge P\), each \(g_\lambda\) in the recovery is nondecreasing as the larger \(R\)-range increases, as are the other terms, so reduce to \(Q=P\). At \(P\ge Q\), \(g_2/3=q(q+1)-(p+1)q+(p+1)r\) decreases as \(p\) increases, allowing \(P=7\). The diagonal is independently nonnegative (in fact positive in the full score). At \(P=7\), \(i=2\), \(B\ge1\),
\[
 F_2/3=46+(Q+1)-(7-Q)\left[(B+2)(Q+1)-\binom{B+1}{2}\right].
\]
The \(B=0\) value is positive, and the display decreases in \(B\). At \(B=Q\), adding 9 to the displayed expression and doubling yields \((Q-4)(Q^2+2Q-21)\ge0\) for integer \(0\le Q\le7\). At \(B=1,2,3\) the respective short expressions for \(F_2/3\) are \(3(Q-3)^2+6,\ 4Q^2-26Q+40,\ 5Q^2-35Q+54\). Thus the \(i=2\) bounds for \(B=0,1,2,3,4,\ge5\) are strict positive, strict positive, \(-6,-18,-27,-6\), respectively. At \(P=7,B\ge2,Q\ge2\), raising \(i\) from 2 to 3 adds exactly 102; this follows by keeping the two \(j=0\) terms, \(j=1,2\) and the middle branch's additional \(RX\) hit, with later \(j\)'s unchanged. In particular \(i\ge3\) is always positive; for \(B=3,4,\ge5\) the lower bounds are \(84,75,96\).

For \(Q_1\), on \(P\ge Q\) use the affine endpoints \(P=Q,7\), and otherwise the same diagonal reduction. For \(B\le3\) the diagonal reduces to concave quadratic pieces in its range: substitute the clamped \(r\), using the short initial cases separately. For \(B=0,1,2,3\) its minima at \(i=2\) are \(14,43,25,10\); at \(i=3\) they are \(14,43,92,106\). At \(P=7,\ Q\ge\max(1,B),i=2\), the four values of \(2F_1\) in order of \(B=0,1,2,3\) are
\[
 6Q^2-52Q+170,\qquad 9Q^2-81Q+218,\qquad
 12Q^2-112Q+246,\qquad15Q^2-145Q+300 .
\]
When \(Q=0\) the direct expression is positive. The first two quadratics are positive, and the last two give \(F_1\ge-7,-25\), respectively. At \(i=3\) the endpoint values are positive for all \(B\le3\). In the needed \(B=3\) case the \(P=7\) endpoint is larger by 102, with minimum 77 only at \(Q=5\), and at least 82 otherwise; the diagonal already pays more.

**Real payment, with one compelled packet in every exterior order.** Use \(m=5\); swapping the actual leaves \(u,v\) and their relations proves \(m=9\) without changing a scored direction. For \(X\) in position 2, the skeleton must start \(u,X\). After also deleting \(v\), its only possible underlying order is \(u,X,E\), where \(E\) is the fixed ordinary exterior order. This order is always legal (the genuine head cannot wait for exterior labels), and so is the \(v\)-restore directly after \(X\). Thus each ordinary \(E\) has **exactly one delete-\(v\) skeleton capable of \(i=2\)**, and it really has that case. It also has both actual \(i=3\) donors \(v,u,X,E\) and \(u,v,X,E\). Move \(v\) forward only; it waits just for \(a\). No other delete-\(v\) skeleton can need payment, since its \(i\ge3\) groups are already positive. The two donors are used once within this packet, not reused for each loss. As \(v\) has five head incomparables, there are at most five positions after \(X\) (the first and at most four later ordinary gaps).

Let \(b_0=h_b\) in the ordinary order. The two donors have \(B=b_0+3\). If the late \(v\) follows \(r\) ordinary points, a loss skeleton has \(B=b_0+2+[r\le b_0]\). For \(b_0=0\), only one loss can cost 18 and four cost at most 6, against \(2\cdot84\). For \(b_0=1\), at most two cost 27 and three cost 18, against \(2\cdot75\), giving 42. For \(b_0\ge2\), use \(2\cdot96-5\cdot27=57\). Thus even without every exterior waiting for \(b\), the entire order has \(Q_2\ge42\).

If the exterior also waits for \(b\) then \(b_0=0\). Put \(d=h_R\) in that order. For the two donors and the \(v\)-restore directly after \(X\), \(B=3,Q=d+3\). For the remaining late \(v\)-words \(B=2,Q=d+2+[r\le d]\). The diagonal branch is safe independently. In the possible losing endpoint branch \(P\ge Q\), the \(B=2\) formula is nonnegative when \(d=0\) or \(d\ge2\), and when \(d=1\) at most three words have \(Q=3\) and cost 6 (those with \(Q\ge4\) are nonnegative). This gives \(Q_2\ge2\cdot84-18-3\cdot6=132\). For \(Q_1\), again only the \(P\ge Q\) endpoint risks a loss. Unless the donors have \(Q=5\), their minimum is 82 each, and \(2\cdot82-25-4\cdot7=111\). At \(Q=5\) for a donor one has \(d=2\); among the remaining words at most two have \(Q=5\) and at most two have \(Q=4\). Their costs are 7 and 5 respectively, so \(Q_1\ge2\cdot77-25-2\cdot7-2\cdot5=105\). This payment gives a true uniform bound because the compelled packet is present for every exterior order and all other groups add positively.

For \(m=13\), \(X\) waits for both leaves, so \(i\ge3\), giving strict \(Q_2>0\) directly. For \(Q_1\) and \(B\le3\) the preceding endpoints already give positivity. When \(B\ge4\), the two initial branches and the \(b\)-gaps \(j=0,\ldots,3\) have the very same bound \(\ge77\) as \(B=3,i\ge3\). At extra gaps \(j=4,5,6,7\) the \(c\)-slot caps are \(4,3,2,1\), respectively. Ignoring \(RX\), the minima of \(3N_0(cR)-2Z_0\) at these caps (use \(q\ge p\) monotonicity and the quadratic for \(q\le p\)) are \(-12,-7,-3,-1\), leaving at least 54. This proves the requested positive \(Q_1\) without common waiting for \(b\).

**Whole-law checks at the true boundaries.** The following appended complete masks use the same seven-head with \(m=5\); all are genuine width four, maximum incomparability degree nine. The counts are \((Z,N(ba),N(cR),N(RX))\), with the resulting \(Q_1,Q_2\) in the last column:
\[
\begin{array}{l|r|r}
\text{tail masks}&\text{counts}&(Q_1,Q_2)\\\hline
71,231,487,999&(970,320,312,390)&(166,132)\\
15,223,479,991,2015&(887,295,648,287)&(1031,2088)\\
71,111,495,1007&(988,320,315,458)&(343,300)\\
69,197,487,999&(1400,400,525,390)&(-55,120)\\
69,231,487,999&(1020,320,322,390)&(96,42)\\
71,199,487,999&(1260,400,485,390)&(105,300)
\end{array}
\]
The chain models attaining 132, 42 and 105 each have a single genuine ordinary exterior order. The negative equal-weight example still has positive \(Q_2\); it does not refute existence of a balanced pair. Where a source reference actually includes all needed marks, both scored directions are fixed inverses in \(\texttt{0123654}\) (raw \(X=6\)), so the result may be summed without conditional majority. This is a mathematical attachment only: no exact newly matched native key, grade, or finite kernel retirement is inferred.

### Exact native intake: four private-chain Q7 references in both widths

The actual six-head has complete masks \((0,0,1,1,2,3)\) in order \(a,b,u,v,c,R\); the real seventh marked point \(X\) is not removed from the model. The author two-chain entrance keeps the complete private chain \(P\setminus\uparrow a=\{b,c\}\) with \(b<c\), hence every ordinary exterior point genuinely follows \(a\). The actual seven-head is an ideal, the masks are complete, and the ambient degree is at most nine. For the following source rows with \(X\)-mask \(5,9,13\), apply the preceding whole-word \(Q_2=2\delta(cR)+\delta(RX)>0\) in its version that requires only the common waiting for \(a\). No additional waiting for \(b\) is inferred from the reference.

**Mask 7, the extra true \(b<X\) edge.** Use the same genuine skeleton obtained by deleting \(a,b,c,R\), keeping all actual ordinary letters and \(X\). The starts \(ba\), \(bca\) and \(a\)-first are still exhaustive, and the existing three-term \(F_2(P,Q,B,i)\) recovery remains exact: \(X\) can only add a \(b\) successor constraint to the legitimate \(b\) slots. Since \(b<X\), the first genuine \(b\)-successor in the skeleton is no later than \(X\), so \(B\le i-1\). If \(i\ge3\), the previous independent endpoint inequality is positive already on the unrestricted \(B\) range. If \(i=2\), only \(B=0,1\) occur; both were strictly positive on the diagonal and the larger-\(R\) reduction, and on the \(P=7\) endpoint (for \(B=1\), \(F_2/3=3(Q-3)^2+6\)). Thus every real skeleton is positive without the old \(i=2,\ B\ge2\) paired recovery. This is a paper implication from the already signed endpoint argument; no new finite grid carries it. No strict minority is needed inside any fiber.

| Ordinal, phase 0/mode 0 | Original record | Actual \(D(X)\) mask | Unique literal | Original colex |
|---|---|---:|---|---|
| 36 | cid10/r7 | 5 | `0126354` | [[8,1],[9,2],[11,1]] |
| 39 | cid11/r2 | 7 | `0123654` | [[9,1],[10,1],[12,1]] |
| 48 | cid12/r3 | 9 | `0123654` | [[3,1],[9,1],[13,1]] |
| 59 | cid14/r2 | 13 | `0123654` | [[3,1],[9,1],[12,1]] |

All four literals have \(X\prec_T R\prec_T c\) on the **actual** raw labels \(X=6,R=5,c=4\); \(RX,cR\) are true incomparable reversals, so the same fixed \(2:1\) alternate price is valid in the full original law. It is not an identity with any of the four old prices. Independently normalized four-key/four-alias compact-LF SHA-256: `a8bc7be79a274fe8bd1d355e633d9a5acd58b6dfca48ce1937015e169e75175b` / `fae48cefd428510d09e122e6e677a104f217671c3c7cb1006d96fe1af76d6f26`. Prior proof obligations were the four literal `small3` Q7 bindings in [the historical V311 net intake](https://github.com/YinzhuCheng/one-third-two-thirds/blob/4e154f9c54b45e93c96bf0b7f90803344a666e57/research/d9/D9_V311_V313_STRUCTURED_PROOF_GRADE_RECONCILIATION.md#L13-L23). Only these four binding dependencies are replaced; retained mask 127 meant seven true labels, not 127 checks or all Q7 proofs. Ord44/65 are already P/P, while ord31/53 lack a current-grade receipt and are not counted.

## Two genuine D3 roots of a private two-chain: two paper prices and an independent static rule

Keep the actual lower ideal \(H=(a,b,u,v,c,R,X)\) with complete masks \((0,0,1,1,2,3,3)\), the full private two-chain \(P\setminus\uparrow a=\{b,c\}\) with \(b<c\), and true D9. In particular ordinary exterior points really wait for \(a\), and neither \(R\) nor \(X\) is an alias for the other. The five real labels \(u,v,c,R,X\) are incomparable, so this is a width-five mechanism when imposed within the native width limit. Both roots' actual later successor sets remain unrestricted. On any **complete actual** ordinary exterior order \(E\),
\[
  F_E=\delta_E(cR)+2\delta_E(ba)\ge198,\qquad
  G_E=\delta_E(Rc)+\delta_E(RX)+2\delta_E(ba)\ge4 .
\]
These two bounds are paper endpoint inequalities, with no strict minority assumed in any fiber. Here \(\delta_E(st)=3N_E(s\prec t)-Z_E\) is the actual centered count in that fiber. Strict original \(\delta(ba)<0\), if required, is used only after restoring all actual words.

### True three-point insertion and the two endpoints

Fix \(E\) and a true interleaving of \(u,v\) with it, i.e. a bottom word with \(a,b,c,R,X\) deleted. Write \(B,c_0,r_0,x_0\) for the numbers of bottom letters before the respective first true \(b,c,R,X\) successors; retain the final slot if absent. With \(p=c_0+1,q=r_0+1,t=x_0+1\) the true bounds are \(0\le B\le6,\ B+1\le p\le7,\ B+1\le q,t\le8\). For instance \(B\le c_0\) since \(b<c\), and the \(c\)-incomparability budget leaves at most four ordinary exterior incomparables in addition to the two retained leaves. The root budgets allow at most five ordinary incomparables each, in addition to the leaves. These caps count the two actual leaves already restored.

For the common three-point restore \((Z,C,D,L)=\mathcal A(p,q,t)\) count total words and the three events \(cR,Rc,RX\). At fixed \(R\) slot \(j=1,\ldots,q\), put \(h=\min(p,j), f=t+[j\le t], k=\min(p,t)\). The exact contribution is
\[
 C_j=hf+\min(h,t),\quad
 D_j=(p-h+[j\le p])f+(k-j+1)_+,\quad
 L_j=(t-\min(t,j)+[j\le t])(p+[j\le p])+(k-j+1)_+,\quad
 Z_j=C_j+D_j .
\]
Each inserted singleton splits its actual shared slot; the second same-slot order is retained by the min and positive-part terms. In particular a true common slot has all six real three-letter orders. Sum each coordinate over \(j\). For a fully fixed bottom word \(\sigma\), use subscript \(i\) for \(\mathcal A(p-i,q-i,t-i)\); also write \(J=qt+\min(q,t)\), \(N=\min(q,t)(t+1)-\binom{\min(q,t)+1}{2}\). The three disjoint origins are initial \(ba\) with \(c\) still to restore, initial \(bca\) with only the two roots left (their \(J,N\) counts), and \(a\)-first with \(b\) in its real \(i=0,\ldots,B\) slots. Consequently the two exact full scores are
\[
 F_\sigma/3=2J+2C_0-\sum_{i=1}^B D_i,\quad
 G_\sigma=2J+3N+2(3D_0+3L_0-Z_0)+\sum_{i=1}^B(3D_i+3L_i-4Z_i).
\]

For \(F_\sigma/3\), the true additional \(R\) slot gives increment at least
\[
 2(1+\min(p,q+1))t-B(p-q)_+(t+2-(B+1)/2)>0 .
\]
When \(p>q\), use \(p-q\le6-B,\ q,t\ge B+1\); for \(B\ge3\) the net coefficient of \(t\) is at least \((B-2)^2+2\), and \(B=0,1,2\) directly give positivity. Reduce to \(q=B+1\); the \(C_0\) term is then independent of \(p\) and all \(D_i\) nondecrease with \(p\), so take \(p=7\). The score is affine in \(t\) on \(B+1\le t\le7\), with \(t=8\) the remaining endpoint.

For \(G_\sigma\), put \(H_k(j)=3D_j+3L_j-kZ_j\), using \(k=1\) in the two initial-three-point copies and \(k=4\) in the shifted layers. Inside the intervals split by \(m=\min(p,t), M=\max(p,t)\), \(H_k\) is affine. At a distinct smaller cutoff the drop is \((6-k)(M+2)\) and at the larger cutoff it is \((3-k)m\): beyond both cutoffs the count is \(Z_j=pt+m\), not \(pt\). Across the larger cutoff the two initial pieces and shifted layers therefore have combined drop \(4m-\sum_{i=1}^B(m-i)=(4-B)m+B(B+1)/2\ge0\), using \(B\le m-1\), \(m\le7\). At coincident cutoffs the drop including the two-root term is \((8-2B)p+25+4B+B(B+1)>0\). The two-root term \(2J+3N\) itself has nonincreasing differences, so \(G_\sigma\) is discretely concave in \(q\); keep \(q=B+1,8\).

At \(q=B+1\), a new \(c\) slot lies after the last \(R\) slot. At least half of the new words hit \(R<X\): before the new \(c\) slot splits a shared \(X\) gap, the two-root ranges have \(t\ge q\) and the excess of twice the \(RX\) count over the total is \(q(t-q)\); the extra split, if present, is after all \(R\) slots, so preserves the bound. This pays even the coefficient \(k=4\). A new \(X\) slot is symmetric in \(c,X\) for this part and adds only nonnegative change to \(2J+3N\). Thus increasing \(p,t\) cannot reduce this endpoint.

At \(q=8\), when a new \(c\) slot is gained at \(p\), in layer \(i\) write \(P=p-i,Q=8-i,T=t-i,\epsilon=[p\le t]\). The exact increases are \(\Delta Z=(Q+2)(T+\epsilon)\), \(\Delta D=P(T+\epsilon)+\min(P,T)\), \(\Delta L=(T+\epsilon)(T+\epsilon+1)/2\), from the two real split-slot ranges \(Q+1,T+\epsilon\). Hence the change of the non-\(bca\) part is \(2A(0,1)+\sum_{i=1}^B A(i,4)\), where
\[
 A(i,k)=(t-i+2\epsilon)\{3(p-i)+\tfrac32(t-i+3-2\epsilon)\}-k(10-i)(t-i+\epsilon).
\]
For \(\epsilon=0,1\) take the smallest allowed \(p=t+1,B+2\), respectively. The resulting quadratics in \(t\) increase from their allowed first integer (their first differences there are nonnegative and the leading coefficients positive); their first values at \(B=0,\ldots,6\) are \((4,2,7,32,90,194,357)\), \((24,4,11,58,158,324,569)\), respectively. The non-\(bca\) part is symmetric in \(p,t\), and \(2J+3N\) nondecreases with \(t\). Thus both \(q\) endpoints may use \(p=t=B+1\).

\[
\begin{array}{c|rrr|rr}
B&F:t=B+1&t=7&t=8&G:q=B+1&q=8\\\hline
0&30&102&114&31&17\\1&69&114&126&111&15\\2&111&99&105&252&2\\
3&165&111&111&460&12\\4&255&195&195&735&105\\5&420&387&399&1071&367\\6&714&714&756&1456&910
\end{array}
\]
For every real \(E\), both \(uvE\) and \(vuE\) are genuine different bottom words and have \(B\ge2\), since neither leaf waits for \(b\). Each contributes at least 99 and 2, respectively; all other groups are positive. This proves the full original-exterior lower bounds without the former diagnostic cutoff scan. True sharpness controls append respectively \((47,175,431,943)\) and \((95,223,479,991,2015)\): \((Z,N_{ba},N_{cR},N_{RX})=(1220,480,326,930)\) and \((674,294,524,162)\) give \((F,G)=(198,3472)\) and \((1314,4)\). Neither calibration needs strict minority. For a source with a root before \(c\) choose \(F\) with that genuine root named \(R\); when both roots follow \(c\), choose \(G\) with the later reference root named \(R\). These are fixed genuine reverse directions, not necessarily the historical coefficients or a dynamic exchange of names.

### A true failure of root balance, and a separate structured finite static rule

Appending complete masks \((13,141,397,207,2015)\) to \(H\) gives true width five, maximal incomparable degree nine, and \((Z,N_{ba},N_{cR},N_{cX},N_{RX})=(8040,2670,4578,3170,2678)\), so \(\delta(ba)=-30\) but \(\delta(RX)=-6\). The negative score is on the complete law, not only an outer fiber. Its real canonical variant is \((0,0,1,1,2,3,3,13,141,175,397,1983)\) after exchanging the physical roots and reordering the exterior labels; the bad direction changes name, not value. Thus a general double-root balance claim is false.

Under full-law strict \(\delta(ba)<0\), if \(U(R)\not\subseteq U(X)\) for the **complete true** strict successor sets, then \(\delta(RX)>0\). This independent proof is structured finite. On the same bottom word,
\[
 L_\sigma=\delta_\sigma(RX)+2\delta_\sigma(ba)
 =3\{J+N+2L_0-\sum_{i=1}^B(Z_i-L_i)\},\quad
 \delta_\sigma(ba)=Z_0+2J-\sum_{i=1}^B Z_i.
\]
The \(1092\) local inputs \(0\le B\le6,\ B\le c_0\le6,\ B\le r_0,x_0\le7\) are checked by the explicit one-slot formula above. The only negative \((B,c_0,r_0,x_0;L_\sigma)\) are \((2,6,7,2;-6),(3,6,7,3;-57),(4,6,7,4;-45)\). The same checks give: negative \(\delta_\sigma(ba)\) needs \(\min(c_0,r_0,x_0)\ge5\); for \(r_0\le6\), \(\delta_\sigma(Rc)+2\delta_\sigma(ba)=3J+6D_0-3\sum_{i=1}^B C_i\ge24\) (the \(bca\) term counts both \(ba\) hits and \(Rc\) misses). These are load-bearing checks, unlike the endpoint arithmetic for \(F,G\).

A negative \(ba\) skeleton exists by strict global minority; its first five positions furnish at least three ordinary points that wait for none of \(c,R,X\). A negative \(L_\sigma\) skeleton exhausts the four ordinary incomparables of \(c\) and five of \(R\), by its \(c_0=6,r_0=7\) cutoffs with the two genuine leaves. Four ordinary points miss both \(c,R\); exactly one \(W\) of them waits for \(X\), by the \(x_0\) cutoff and the three common neutral points just obtained. The fifth omission of \(R\) is a true \(Y\) that waits for \(c\). Group the negative words by deleting \(W\) and fixing the five neutral labels (three ordinary plus \(u,v\)) in their actual order, then \(Y\), then the full remaining suffix. All three debts together are at most 108. Putting \(W\) after the five neutral labels and before \(Y\) is legal (no neutral label waits for \(W>X\)); it gives \((c_0,r_0,x_0)=(6,7,5)\) and \(L_\sigma\ge69\). If \(Y\) does not wait for \(W\), placing \(W\) after \(Y\) adds a distinct donor of at least 183 or 429 at \((5,7,5)\) or \((5,7,6)\).

If \(W<Y\), choose one true \(e\in U(R)\setminus U(X)\) minimal in that difference, fixed for the full poset. Its ordinary predecessors must miss \(R\) (otherwise they also belong to the difference by transitivity) and cannot be \(W,Y\) (both really follow \(X\)); they are among the three common neutral ordinary points. Also \(e\) waits for \(c\) since the ordinary \(c\)-incomparables were exhausted, and \(e\) is incomparable with \(W,Y\). Move it immediately after the five neutral labels, before \(W,Y\). At \((5,5,6)\) the genuine donor gives at least 855. A preimage returns that same \(e\) to its original place after \(Y\) in the fixed remaining suffix; \(e\) already uses two D9 slots on \(W,Y\), leaving at most seven incomparable suffix points and at most eight return slots. The excess \(855-8(108-69)=543>0\) pays all such groups. The two \(W\) positions and the new early \(e\) cutoff distinguish the donors. Summing all real weights gives \(\delta(RX)+2\delta(ba)\ge0\); strict minority is used here, not within the paid groups.

Thus equal whole successor sets give true twins, with root order probability \(1/2\); mutually noncontaining sets give both strict root directions by exchanging names in the theorem. Under strict containment, the root with the larger successor set has at most four ordinary incomparables because the other root misses those same points and at least one more. Its \(r_0\le6\) then yields the fixed \(Rc\) direction under whole-law minority; it is a legal inverse where the reference puts \(c\) before both roots. Otherwise one may use the already proved \(F\) direction from that reference. This is a static exit, not a universal claim that the two roots balance under strict containment. The separate 1092-input certificate remains in force. This attachment does not certify current catalogue membership for the seven-key/ten-alias candidate group and changes no proof grade or index.

### Sharp \(9071/13712\) upper endpoint: a true predecessor shortcut for 444 first-stage types

This supplements the [existing sharp-bound proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/b0f788b9bac3b1f27ebe938c03c61c03f1d417be/research/d9/D9_SHORT_CHAIN_ANALYTIC_CROSSWALK_AND_SHARED_STOPPER.md#L1231-L1294) without changing its scope or extremal model. In its only hard census case, \(F_R\) is the genuine six-point exterior ideal of points not above \(R\); it has four neutral points \(M\) not above \(c\) and two marked points actually above \(c\). For the same complete original scores \(A=9071Z-13712N(c\prec R)\), \(B=3N(b\prec a)-Z\), there is a direct rule:
\[
 \text{if either marked point has at most one true predecessor in }M,\qquad A+24000B>0 .
\]
Under whole strict \(B<0\) this gives the desired upper inequality on this branch. It does not assume minority or a sign condition on any single exterior word. If the two marks are comparable, take the earlier one as the chosen mark; its neutral predecessor set is contained in that of the other.

For \(D<6\) or any late leaf, use the two previous auxiliary prices \(A+11000B\) and \(A+60000B\) and their convex combination with weights \(36/49,13/49\). In this case \(C=D=5\) is impossible because it would require five joint \(c,R\) omissions. The remaining \(D=6\), both-leaves-early block, with the true complete complement word fixed, permits every actual order of \(F_R\). In such an order \(C\) equals the number of neutrals before the first mark. The five scores for \(C=0,\ldots,4\) at the fixed new price are
\[
 f=(612994,290072,76846,-26684,-20518).
\]
Fix a real order on \(M\), and a permitted order of its two marks. Let \(r,s\) be their true neutral release indices (zero when there is no neutral predecessor, otherwise the rank of the last true predecessor). For the first mark in neutral gap \(i\ge r\), there are exactly \(5-\max(i,s)\) choices of the second gap, all at least \(i,s\); in a shared gap keep the prescribed true order. Thus the score is
\[
 H(r,s)=\sum_{i=r}^4 (5-\max(i,s))f_i .
\]
For incomparable marks use \(H(r,s)+H(s,r)\), counting the two actual orders. For comparable marks use only the allowed order. Conservative minima over \(s=0,\ldots,4\), in order \(r=0,\ldots,4\), are
\[
\begin{array}{c|rrrrr}
\text{comparable}&932710&319716&29644&-73886&-20518\\
\text{incomparable}&912192&299198&5920&-147772&-67720 .
\end{array}
\]
They follow by direct substitution into \(H\). For the chosen mark with no neutral predecessor, \(r=0\) is already positive. If it has a single neutral predecessor \(p\), then \(p\) is truly minimal in \(M\) by transitivity. After deleting \(p\) from a fixed true neutral word, its legal restores form a genuine initial rank interval in \(1,\ldots,4\), each with its actual uniform weight. In each row replace the fourth-rank entry by the third-rank entry, giving a nonincreasing lower envelope. The sums at ranks \(1,\ldots,4\) are \(201588\) and \(9574\), respectively. The mean on any actual initial rank interval is at least its full-interval mean. Summing over the complete true neutral words, and separately over the true complement words, proves the strict sign. No exterior cutoffs are optimized using conditional probabilities.

On the same census of 4824 labeled descriptions and 770 neutral-/mark-preserving types, this actual relation test covers exactly **444 of 770** (207 with comparable marks); **326** still use the first-stage census (141 with comparable marks). Of these 326, the five-bin vectors counting true six-word orders by first mark position have 94 distinct shapes after division by a positive gcd. First-stage auxiliary signs can therefore use the same computation within a proportional vector, but these are **not** 94 physical types: their original identities and weights must be kept when restoring/deleting a mark. This compression was independently verified by the actual color-preserving relabeling and real topological-order counts. None of the ten old exceptional types satisfies the new guard; all ten, the 28 exact maximal deletions, and their genuine nine-restore payment are unchanged. This replaces 444 first-stage sign decisions with a structural argument, not any catalogue grade or the finite dependence of the overall sharp bound.

### Two exact width-five double-D3 bindings of the paper price

Only the following two phase-0/mode-0 \(\texttt{two_chain}\) keys are matched here. All four actual references belong to the genuine double-\(D3\) ideal \((0,0,1,1,2,3,3)\), with the real private two-chain and arbitrary true remaining successors, as in the [complete \(F,G\) proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/e6fbe46bebb2d821dc495c4e23548521f0ec4436/research/d9/D9_SHORT_CHAIN_ANALYTIC_CROSSWALK_AND_SHARED_STOPPER.md#L1373-L1440). Each reference has \(a\prec_T b\) and a real root preceding \(c\). Choose that already named root once from its actual literal as shown below, and use the fixed alternative \(F=\delta(cR)+2\delta(ba)\). The two comparisons are genuine incomparable inverses, and \(F_E\ge198\) in every true exterior order. No fixed-choice or positivity step from the separate 1092-input successor-set certificate is needed.

| Actual ordinal | Source | Literal | Original colex | Named \(R\), zero-based physical | V311 BIND line |
|---:|---|---|---|---:|---:|
| 20 | cid9/r1 | `0123645` | `[[3,1],[11,1],[12,2]]` | 6 | 1 |
| 23 | cid9/r4 | `0123546` | `[[3,1],[8,1],[9,2]]` | 5 | 4 |
| 21 | cid9/r2 | `0123654` | `[[9,1],[11,1],[13,1]]` | 6 | 2 |
| 29 | cid9/r10 | `0123564` | `[[8,1],[12,1],[13,1]]` | 5 | 7 |

Ord20/23 are the single normalized key \((0,(0,1,2,3,5),(0,0,1,1,3,2,3),0)\); ord21/29 form the other normalized key \((0,(0,1,2,3,6),(0,0,1,1,3,3,2),0)\). The compact-LF tagged and full colex-explicit group digests are `879e17ec2d9205c1781ebb1b7a596acf393b6d91c82aed6fa73f510dc771279d` / `79810fb85f87d5d45f8abd00358b560947e2bbb48ba11de7ffae6fe5b751ce80`. Only these four literal V311 comparisons are replaced. Ord22,24,27,28 are already paper; the exact current grade of the ord25/26 group is not established here. There is no W4 admission: \(\{u,v,c,R,X\}\) is a true five-antichain. A retained-127 mask lists seven fixed marks, not the number of previous checks or a shared bank that has been retired.

## M4/r1 and M5/r1: named truncation removes the native short-word coefficient kernel

Keep the real six-point ideal \(H=(a,b,u,v,w,c)\) with complete masks \((0,0,1,1,1,2)\), written in this label order. Use the **original four unit inverses** \(P=\delta(ub)+\delta(vu)+\delta(wv)+\delta(cw)\), where \(\delta(ij)=3N(i\prec j)-Z\) inside the true original recovery group. Fix a complete actual exterior order. In the native two-root first-hole group, \(a,b\) both use hole zero and the true later cutoffs satisfy \(0\le U,V,W,C\le5\) (each leaf and \(c\) have four genuine head incomparabilities). The claim for this group is \(P\ge58\), achieved at \((U,V,W,C)=(0,1,3,5)\).

### True common release and three intact truncations

For a common-release group, order actual slot lengths \(l_1\le\cdots\le l_n\) for counting only; names and score directions are unchanged. Set \(d_i=l_i+i-1\). Successive true insertion gives \(Z=\prod d_i\) and, for \(i<j\), \(\Pr(j\prec i)=\tfrac12\prod_{t=i}^{j-1}(d_t+1)/d_{t+1}\), by updating the mean insertion rank of the earlier inserted label. In particular \(Z_{xy}=\min(x,y)(\max(x,y)+1)\). The real prefix partition has: the two orders with \(a,b\) both before all the leaves and \(c\); \(a\) then a nonempty specified set of leaves before \(b\), retaining their actual order; and the extra \(b,c,a\) prefix. These exhaust the true two-root first-hole group and do not interchange any leaf names.

**Shorten \(U\) to \(V\) if \(U>V\).** Hold an extra \(u\)-slot. Then \(vu\) is certain and \(ub\) absent. In each of the two common-root orders, \(\Pr(wv)+\Pr(cw)\ge1/2\): either one direction already has mass at least half or the product formula gives their sum at least \(\sqrt{(l_{\min}+1)/(l_{\max}+1)}\ge1/2\), with the actual split lengths at most seven. Together these orders pay at least one whole common three-point recovery. In the other prefix groups \(c\) before \(a\), or just \(w\) before \(b\), gives one certain hit. If \(v,w\) are both early their two actual orders give half of the \(wv\) hits. Only \(v\) alone early can owe, at most one \(w,c\) recovery; it is paid by the preceding common reserve, since each such recovery admits at least one genuine \(v\)-slot.

**Shorten \(W\) to \(C\) if \(W>C\).** Hold an extra \(w\)-slot; \(cw\) is certain and \(wv\) can be ignored. Use \(x,y,z\) for the actual remaining \(u,v,c\) lengths. If \(x\ge y\), the common \(vu\) direction has mass at least half and the other prefixes already pay. For \(x<y\) let \(N_{xyz},N_{xy}\) count \(vu\) in the indicated common restorations. The same disjoint prefixes give the bound
\[
2(3N_{xyz}-Z_{xyz})+(3N_{xy}-Z_{xy})+2Z_{yz}+2Z_{xz}+7z .
\]
The \(7z\) term uses both named orders of the two early leaves. By the product formula this decreases in \(y\) in each of the ranges \(z\le x,\ x\le z\le y,\ y\le z\); substitute \(y=7\) in the corresponding polynomial, extending the last polynomial algebraically, not forcing a different real order. The lower polynomials are
\[
\begin{array}{ll}
(3x^2-7x+13)z+(3x^2-13x)/2,& z\le x,\\
(3x^2-13x+23)z+(15x^2-33x)/2,& x\le z\le y,\\
(3x^2-11x+21)z+(15x^2-61x)/2+14,& y\le z.
\end{array}
\]
They are positive on the indicated integer ranges (in the last use \(z\ge x+1\) and its \(z\)-coefficient at least 11).

**Shorten \(V\) to \(W\) if \(V>W\).** This truncates a whole real initial segment, not each extra \(v\)-hole separately. Write \(a_*=U+1,\ y=W+1\), and fix an extra \(v\) at \(y\le t\le V\le5\); \(wv\) hits. First retain the \(u\prec v\) words. Their common lengths for \(u,w,c\) are \(x=\min(a_*,t+1),y,z=C+1+[t\le C]\). Now \(N_{xyz},N_{yz}\) count \(cw\). Real early prefix orders give
\[
K=2(3N_{xyz}-Z_{xyz})+2Z_{xy}+2Z_{yz}+3N_{yz}-Z_{xz}+4z .
\]
It is nonnegative when \(z\le y\) by the favorable \(cw\) direction. For \(z>y,x<y\) the bound is \(x(3y^2+7y+3-(2y+3)z)+(2y+4)z+7y/2+3y^2/2>0\), using \(x\le y-1,z\le7\). For \(y\le x,y<z\) the bound is \(x(3y^2+y-1-(2y+1)z)+15y(y+1)/2+4z\); when \(z\le x\) there is an additional nonnegative \((2y+1)(x-z)\). The first bound in this latter case is positive for \(y\ge4\) using \(z\le7,x\le6\); otherwise it is at least \(A_y-B_yx\) with \((A_y,B_y)=(43,18),(73,22),(118,20)\) for \(y=1,2,3\).

Now return the genuine \(v\prec u\) words. Each hits \(wv,vu\); the disjoint deleted-\(u\) skeleton count is \(2y(z+1)+y+z\), with at least \((a_*-t)_+\) real \(u\)-positions after \(v\), including the lawful same-hole order. Twice the skeleton count is at least \(B_y\) when \(z>y\). Since \(x=a_*-(a_*-t-1)_+\), the combined lower row at \(t\) is \(A_y-B_ya_*+B_y(a_*-t)_++B_y(a_*-t-1)_+\). It is decreasing in \(t\). The full initial sums \(t=y,\ldots,5\), minimized over integral \(y\le a_*\le6\), are \(17,28,134\) respectively, so every nonempty available initial segment is positive. Indeed \((2,4,0,5)\to(2,5,0,5)\) has score \(399\to388\); single-hole monotonicity would be false even when \(wv\) certainly hits. Applying the three truncations in order \(w,v,u\) preserves every original name and reaches \(U\le V\le W\le C\).

### Ordered first-hole endpoint

For this calculation abbreviate the ordered lengths \(U+1,V+1,W+1,C+1\) by \(u,v,w,c\). The same true common-release counts give
\[
\begin{aligned}
2P={}&21u^2w+48u^2+21uv^2+6v^2+6uvw^2+9uw^2+3vw^2+6w^2\\
 &-20uvw-5uv+6uw+5vw+26u+16v+8w\\
 &+c(6u^2w+15u^2+6uv^2+3v^2-16uvw-16uv-12uw-7u-2vw+9v+2w+24).
\end{aligned}
\]
The endpoints in \(c\) are \(w,6\). The quadratic in \(u\) is strictly convex and \(P(3)-P(2)=Av^2+Bv+D>0\): \(A>0\) and \(4AD-B^2\) is respectively \(22319/4+5265w+1292w^2-18w^3-25w^4\), or \(189575/4-5857q+1772q^2-132q^3-9q^4\) for \(q=6-w\), positive on the true cap. Thus it suffices to keep \(u=1,2\). For \(c=w\) and \(v\ge2\) the \(w\) quadratic is concave, leaving \(w=v,6\). The \(w=v=c\) values \(37+39v+8v^2,\ 122+90v+8v^2-2v^3\) exceed 58 on the allowed interval, and \(v=1\) there has minimum 84. The \(w=6\) instance belongs also to the other endpoint.

For \(c=6\) the two \(w\)-quadratics have coefficients
\[
\left(\tfrac{9v+15}2,\tfrac{11-123v}2,\tfrac{81v^2-31v+266}2\right),\qquad
\left(\tfrac{15v+24}2,\tfrac{116-239v}2,69v^2-66v+332\right).
\]
After subtracting 58 their \(4AD-B^2\) for \(v\ge3\), \(q=v-3\), are \(971+4167q+(14859/4)q^2+729q^3\) and \((23543/4)-(5771/2)q+(22727/4)q^2+2070q^3\). Both are positive (complete the square for the second). The remaining three integer vertices \((u,v)=(1,1),(1,2),(2,2)\) have minima \(94,58,176\) at \(w=2,4,3\) respectively. The minimum is attained in a true first-hole group: at \((0,1,3,5)\) the true \(Z=620\) and hit counts \(200,222,215,209\) give 58. This is the precise first-hole result; it does not extrapolate to an unbounded number of leaves or release caps.

### Complete original source use

The [signed late-\(b\) analytic initial-group sum](https://github.com/YinzhuCheng/one-third-two-thirds/blob/f87104ba67c148632e15e4f48ca4dd28887bdbd0/research/d9/D9_SHORT_CHAIN_ANALYTIC_CROSSWALK_AND_SHARED_STOPPER.md#L978-L999) is reused without the short-word coefficients. In the actual M5 first-\(d\) branch keep \(d\) in the real exterior. Its \(A=1,\ B=C=0\) (now capitals are the corresponding head cutoffs); if \(a\) is late then \(c\) precedes it and hence precedes \(w\). Hold the genuine earlier \(c\)-position: the [signed three-leaf group](https://github.com/YinzhuCheng/one-third-two-thirds/blob/f87104ba67c148632e15e4f48ca4dd28887bdbd0/research/d9/D9_SHORT_CHAIN_ANALYTIC_CROSSWALK_AND_SHARED_STOPPER.md#L1046-L1050) gives \(2Z_3+3D_*\ge(2/7)Z_3>0\) after recovery, not pointwise nonnegativity. These independent parts complete the original four-price proof without changing any actual exterior law.

The exact sources are SMALL metadata M4/r1 L158 \(\texttt{abuvwc}\) and M5/r1 L270 \(\texttt{abuvwcd}\), one alias each in W4 and W5. Only their earlier common **14-block \(P_*\), 42 short-word coefficients**, cease to be inputs to the original proof. The separate 42 \(E_*\) extension coefficients, older cutoff-position mechanisms, and extra-leaf research (including its finite small-leaf domain) are not active parts of these two obligations and are not counted again. No other original key is included.

## Two true leaves and one common successor: sharp strong-gate bounds

Here the true lower ideal \((a,b,u,v,c,R,X)\) has physical masks \((0,0,1,1,2,3,m)\), \(m=13,15\), with \(P\setminus\uparrow a=\{b,c\}\); \(u,v\) are genuine direct successors of \(a\) in this head and \(X\) waits for both. There is no assumption of an exterior chain, and the proof uses D9, not a width cap. For a complete actual exterior word \(E\) use \(L_{vu,E}=\delta_E(ba)+\delta_E(vu)\), where a centered hit is \(3N_E-Z_E\); define \(L_{uv,E}\) by the opposite leaf direction. Under the strong real gate that every exterior is above \(c\), above \(R\), or above both \(u,v\), the sharp pointwise-in-\(E\) raw bounds are
\[
 L_{vu,E},L_{uv,E}\ \ge\ 80\quad(m=13),\qquad
 L_{vu,E},L_{uv,E}\ \ge\ 71\quad(m=15).
\]
For a native head selected in the full \(K_c\), this gate follows by true preemption: a minimal violating exterior point cannot wait for \(X\), and every external predecessor would also violate it. Its full predecessor mask is at most 11 on \(\{a,b\}\) and at most one leaf. It therefore lies in \(K_c\) and, with the first six actual labels selected, preempts the genuine seventh mask 13 or 15. This is not exhaustion of a shorter canonical head.

Let \(B,U,V,C,R_0,x\) be the true exterior deadlines for \(b,u,v,c,R,X\). They count outer names strictly before the first true successor (including the terminal convention). D9 gives \(C\le4,R_0\le5,U,V\le5\), and \(x\le6\) or \(7\) respectively. The first exterior gives \(C=0\), \(R_0=0\), or \(U=V=0\). If \(U>0\) or \(V>0\), it therefore waits for \(c\) or \(R\), so \(B=0\). The original leaf inverse named \(vu\) is held fixed below; applying the same bounds with the two actual cutoffs exchanged proves the other direction.

### Real short-prefix counts

Split at the first actual exterior point. On a genuine early ideal \(I\) write \(z_I,b_I\) for its extension count and its \(b\prec a\) hits. When both leaves are early a true exchange gives \(vu\) in exactly half, so the bare prefix contribution is \(3b_I-z_I/2\). When \(u\) is early and \(v\) late it is \(3b_I-2z_I\). These are true bare ideals, not parameter checks. Counts can be generated by deleting the maximal last name of \(I\), collecting a new hit only when the last name is \(a\) with \(b\) already present. The needed signed outputs, arranged by the set of late names and scores for \(m=13,15\), are
 
| Late names | 13 | 15 |
|---|---:|---:|
| None | 80 | 82 |
| \(X\) | 55 | 55 |
| \(c\) | 10 | 11 |
| \(R\) | 15 | 16 |
| \(c,X\) | 9 | 9 |
| \(R,X\) | 14 | 14 |
| \(c,R\) | 1 | 2 |
| \(c,R,X\) | 2 | 2 |
| \(v,X\) | −8 | −8 |
| \(v,c,X\) | −4 | −4 |
| \(v,R,X\) | −3 | −3 |
| \(b,c,R\) | −1 | impossible |
| \(b,c,R,X\) | −1 | −1 |

If \(u\) is late, \(b\) is early and at least one of \(c,R\) is early. Fix the actual placements of \(u,X\) and any late \(c\) or \(R\). The \(v\)-early bare sums are \(15,11,40\) according as only \(c\), only \(R\), or both are early; a possible fixed late-\(v\) placement gives respectively at least \(0,-1,-1\) in the *aggregate of its early bare words*. It has at most seven legal choices: five true outer holes, at most one split by \(u\) and one by the other late name, while \(X\) waits for \(v\) and does not add another slot. Thus these disjoint groups are positive and can be left out of the lower estimate. From now on \(u\) is early.

### Both leaves forced early, or \(v\) allowed late

If \(U=V=0\), use \(M(i,j)=ij+\min(i,j)\) for the number of actual placements of two independent late names, and \(M(i,j,k)\) for the three-name version with all real shared-hole orders. A late \(b\) must precede both \(c,R\), so there are at most four late \(b\) placements for fixed late \(c,R\), and at most one more if \(X\) is late and splits a hole. After using the corresponding \(b\)-early \(c,R\)-late reserves, these debts are at most \(3M(C,R_0)\) and \(3M(C,R_0,x)\). They are paid by \(10C+15R_0\) and \(9M(C,x)+14M(R_0,x)\), respectively: \(M(C,R_0)\le6C,5R_0\); inserting the third name into a fixed pair of positions gives \(M(C,R_0,x)\le7M(C,x)\) and \(\le6M(R_0,x)\), and \(9/7+14/6>3\). These are separate scores with genuine restorations, and the all-early \(80/82\) and \(55x\) reserves remain.

Otherwise \(V>0,\ B=0\) and one of \(c,R\) is early. Let \(T(x)=\sum_{j=1}^x\min(j,5)\), equal to \(x(x+1)/2\) through \(x=5\) and \(5x-10\) thereafter. Only negative prefix sums accompany late \(v\), so one may expand its legal window to \(\min(5,x)\) for a lower bound; \(v<X\) is the unique local order in a shared hole. With \(F_0=80,82\) the retained common term is \(F_0+55x-8T(x)\). A possibly late \(j=c\) or \(R\) of cutoff \(k\) adds
\[
 k[d+bx-aT(x)]+\min(k,x)[b-a(x+1)] ,
\]
where \((d,b,a)=(10\ \text{or }11,9,4)\) for \(c\), and \((15\ \text{or }16,14,3)\) for \(R\). Indeed \(j,X\) have \(kx+\min(k,x)\) placements, and \(j,v,X\) with \(v<X\) have \(kT(x)+(x+1)\min(k,x)\): if \(j\) splits a genuine \(v<X\) same-gap slice, the extra placements split into \(x-i+1\) and \(i\) for the two roles at hole \(i\le x\). The real \(k\le5\) is within the five-hole cutoff used in the expansion.

In the \(R\) case each added \(k\le x\) is at least \(15+11(x+1)-3T(x)>0\) using \(T(x)\le25x/7\); for \(k>x\) one has \(x\le4\) and \(15+14x-3T(x)>0\). In the \(c\) case \(k>x\) can only give a positive increment since \(x\le3\). The possibly negative steps for \(k\le x\) are \(d+5(x+1)-4T(x)\), at most four copies. Thus the lower contribution beyond \(F_0\) is
\[
 \min\bigl(55x-8T(x),\ 75x+4d+20-24T(x)\bigr).
\]
The first expression is nonnegative. The second is concave through \(x=5\) (both endpoints positive) and decreasing affine thereafter; it equals 30 at \((x,d)=(6,10)\) and \(-11\) at \((7,11)\). This gives the claimed \(80/71\) without a cutoff grid. Summing all actual exterior-word totals before imposing strict \(b\)-minority makes both \(\delta_P(vu),\delta_P(uv)>0\), so the one fixed leaf pair is strictly balanced.

### Sharp strong-gate models and the weak-gate failure

The real bare \(m=13\) head has \((Z,N(ba),N(vu))=(128,48,64)\), attaining 80. The \(m=15\) head with true exterior chain of absolute masks \((39,167,423,935,1975,4031,8127)\) gives \((2354,946,647)\), attaining 71. The last two true \(X\)-window cases before and after the seventh slot give \(116\) and \(71\) because the newly allowed completion group has \((342,142,71)\), changing the two centered scores by \(+84,-129\). These are genuine equalities for the stated \(L\) bounds; no per-word conditional minority is used. Both cases also explain why the seventh \(X\) slot cannot be lost in a projection. For a sharpness control at \(m=15\), the stronger \(2\delta(vu)+\delta(ba)\) fails with \(-342\).

Do not weaken the strong gate merely to demanding that each true exterior waits for \(b\). The full D9 width-four poset
\[
 (0,0,1,1,2,3,13,7,135,391,463,2015)
\]
has five real exterior names with orders \(12345,12435\); all five wait for \(b\). Their exact \((Z_E,N_E(ba),N_E(vu))\) are \((3702,1246,1155)\) and \((2446,801,875)\), giving the **full-law** \(\delta(ba)=-7,\delta(vu)=-58\). If the mask 463 is replaced by 207, exactly the real relation \(e_2<e_4\) is removed and a third exterior order \(14235\) is gained. Its group contributes \((1422,-87,363)\) in \((Z,\delta(ba),\delta(vu))\), bringing the whole \(\delta(vu)\) to \(305\). This diagnoses a first-real-successor release obstruction even with all outsiders waiting for \(b\), not a failure of the strong-gate theorem or of the conjecture.

This is a transferable paper mechanism with an exact full-law boundary, not a new catalogue intake. In particular neither this wider implication nor the weak-gate model changes any already classified obligation, width tally, or proof-grade receipt.

## Four exact W4 \(D(R)=3\) terminals: the fixed four-unit comparison

The true seven-label ideal in physical order \((a,b,u,v,c,R,S)\) has complete predecessor masks \((0,0,1,1,2,3,m)\). Use the full original canonical \(K_c=P\setminus U(c)\), with the first five labels fixed as in the frozen native proof. In the common literal \(\mathtt{0123546}\) the four directions \(vu,Rv,cR,Sc\) are all genuine incomparable reversals, regardless of whether the original bank listed them. The proof uses the fixed score
\[
 P_4=\delta(vu)+\delta(Rv)+\delta(cR)+\delta(Sc).
\]
For each complete real exterior order of this canonical seven-point prefix the aggregate score is strictly positive at width at most four and D9. The sign proof does not need a strict \(b\)-minority. In the original strict-majority contradiction all four inverse events are strictly below \(1/3\) under the full law, so one fixed score suffices after summing the actual exterior-word subgroups.

### Actual first exterior point and the retained finite envelope

Fix a complete exterior order \(\mathcal E\). For each head label \(j\), let \(h_j\) count the actual exterior names before its first genuine exterior successor (or the whole length if there is no successor). The head is a true ideal, so these names are incomparable with \(j\); thus \(0\le h_j\le9-\nu_H(j)\), where \(\nu_H(j)\) counts only its genuine incomparable head labels. Also \(h_x\le h_y\) on each real head edge \(x<y\). Let \(J_0=\{j:h_j=0\}\) (as a bitmask). For a nonempty \(\mathcal E\) the first point \(F\) is minimal in the actual exterior, so its **complete physical predecessor mask is exactly \(J_0\)**. The true zero set must hit every head four-antichain by the width bound. If \(F\) does not wait for \(c\), it is in the complete \(K_c\). Should its true mask satisfy \(J_0<m\), it cannot wait for \(S\) (which would require bit 6), so it is available before \(S\) immediately after the chosen first six labels. This strictly improves the full canonical tuple at the seventh label, a contradiction. At equality leave both physical resolutions in the envelope; do not re-normalize the selected mathematical subproblem. For the empty exterior all \(h_j=0\), so both stipulated tests already pass. No further restriction such as \(h_a=0\) is needed in this conservative envelope.

For each seven-vector passing these tests, use the real ideal/exterior-index recurrence \((I,k)\) for head ideal \(I\) and the number \(k\) of fixed exterior names already passed. From the empty state, append legal \(j\) iff \(D_H(j)\subseteq I\) and \(k\le h_j\); the next exterior name can be appended iff all \(j\) with \(h_j\le k\) already belong to \(I\). If the next exterior position is tied with one or more head deadlines, this rule uses the actual rank of each insertion; head labels within the same exterior hole occur in all their legal labelled orders, not as a single ordering. Track \(Z\) and the sum of integer hits of the four fixed events by adding the already-placed corresponding first label on entry of each event's second label. Once \(k=\max h_j\) one may stop appending exterior names and finish the head, because any remaining specified exterior tail follows the completed head in every legal word with this fixed exterior order. No extra true comparability is asserted. The terminal value is \(3\sum N(\text{event})-4Z\).

| \(m\) | Bounds \(9-\nu_H\) in physical order | Four-antichain masks | Retained shapes | Lower total |
|---:|---|---|---:|---:|
| 5 | \(7,5,5,4,4,5,5\) | \(60,120\) | 3012 | 195 |
| 7 | \(7,6,5,4,4,5,6\) | \(60,120\) | 3570 | 174 |
| 13 | \(7,5,5,5,4,5,6\) | \(60\) | 2363 | 109 |
| 15 | \(7,6,5,5,4,5,7\) | \(60\) | 2688 | 48 |

The finite test is independently reproduced with both ideal and actual gap counts. For the first three the minima occur at the genuine bare heads; at \(m=15\) the minimum envelope vector is \((0,0,0,0,3,1,7)\). A genuine control uses exterior masks \((15,47,303,831,1855,3903,7999)\): the first exterior and \(S\) are true twins, and the actual canonical first seven can use the original \(S\). With that complete real exterior order, \(Z=1632\), the hits are \(816,436,600,340\) and \(P_4=48\). This attains the lower bound in the mathematical domain without a strict minority hypothesis; it does not certify sharpness under the stricter original entrance. Conversely, append the true chains \((5,133,431,959)\) to the \(m=15\) head or \((5,175,431,959,1983)\) to the \(m=13\) head. These are genuine width four, degree eight, with strict \(b\)-minority and raw scores \(-2,-20\) (\(Z=2666,1913\)). In both the actual first exterior point misses \(c\) and has support \(5<m\), so it strictly preempts the printed \(S\) in \(K_c\). They are stops on dropping the true canonical gate, not counterexamples to the native theorem or conjecture.

### Frozen original bank and live W4 scope

All four are independent \(\mathtt{two\_chain}\), phase 0/mode 0, singleton originals with literal \(\mathtt{0123546}\). The original 085 archive digest is `37ba683847007a7fe80a5682d079ccbccce82c1614487d4ebdd9bb672027cc0c`; its two_chain certificate member digest is `7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83`. The original proof supplies the full \(K_c\) convention, not a canonical check on just the displayed marks.

| Ordinal / coordinate | \(m\) | Literal original colex | Decoded original weights |
|---|---:|---|---|
| 33 / cid10r4 | 5 | `[[3,1],[8,1],[9,1],[12,1]]` | \(vu+Rv+cR+Sc\) |
| 41 / cid11r4 | 7 | `[[3,1],[8,1],[9,2],[11,1]]` | \(vu+Rv+2cR+Sc\) |
| 60 / cid14r3 | 13 | `[[1,3],[3,7],[8,5],[9,6]]` | \(3ub+7vu+5Rv+6cR\) |
| 66 / cid15r3 | 15 | `[[3,7],[8,6],[9,10],[10,1]]` | \(7vu+6Rv+10cR+Sc\) |

Here \(P_4\) is literally original only for ord33. The other three are legal fixed alternatives, including the new genuine \(Sc\) on ord60, not assertions that the historical weights themselves are positive. The normalized tags are \(\mathtt{["two\_chain",[0,[0,1,2,3,5],[0,0,1,1,3,2,m],0]]}\). SHA-256 for, respectively, tags, grouped raw aliases, and grouped aliases with original colex is `e62a975fc1385a8d66aa1106910050503fec6a5ff0fedb99f14b3b9a62d41035` / `b69b256c6d2369957e30886d9cea10a582feeda6cb1fe2cd0a4bf227238a12df` / `29d901ef8d68b88708506ca3ab3d2be2cbefd71e38ed282067abb93c52df943a`. Serialization is one compact outer JSON array plus one LF, ordered by \(m\); a grouped raw record is `[tag,[[phase,cid,r,rawH,literalAsArray,mode]]]`, with original colex appended to the alias for the last digest.

The exact independent post-replay join subtracts 50 accepted keys / 54 aliases from the frozen \(115/133\) two_chain \(U\) roster, leaving \(65/79\). The complete four singletons above are all in that live residual. Only these four move **W4 U→F**; the 11,633 retained shape checks across four head types are the **new load-bearing structured certificate**, not an old check retirement or a paper grade. No W5 status is implied, including similarly numbered aliases or earlier private-chain alternatives.

### W4 native \(m=13,15\): two higher short-chain keys become paper

Take just ord60/cid14r3 (\(m=13\)) and ord66/cid15r3 (\(m=15\)) from the four exact previously admitted W4 finite singletons above. Both are phase 0/mode 0, original \(\mathtt{0123546}\), physical \((a,b,u,v,c,R,X)\) with masks \((0,0,1,1,2,3,m)\). The actual frozen colex lists are `[[1,3],[3,7],[8,5],[9,6]]` and `[[3,7],[8,6],[9,10],[10,1]]`. The new fixed \(L_{vu}=\delta(ba)+\delta(vu)\) uses two legal original reversals; their legality is not an assertion about the earlier colex price or four-unit substitute.

This is a full native bridge to the [existing strong-gate paper theorem](https://github.com/YinzhuCheng/one-third-two-thirds/blob/0e5159f4f05b9deb3ccd2def45ca220063967d52/research/d9/D9_SHORT_CHAIN_ANALYTIC_CROSSWALK_AND_SHARED_STOPPER.md#L1539-L1598). The frozen 085 \(\mathtt{two\_chain/PROOF.md}\) (SHA-256 `685e6196fce2bbd925026355ddd783447f6421b413bfb59c7fb6bf89a653945d`, lines 3, 7, 9, 13) gives \(P\setminus\uparrow a=\{b,c\}\) with inclusive \(\uparrow a\), the complete \(K_c=P\setminus U(c)\) with strict \(U(c)\), and a true seventh mark of the chosen full minimal physical tuple. If some original exterior point waits for neither \(c\) nor \(R\) and not for both leaves, choose a true minimal one among these points. All exterior predecessors would themselves violate the gate, hence there are none. This point cannot wait for \(X\) because \(X\) waits for both leaves. Its full predecessor set is thus contained in \(\{a,b\}\) and at most one leaf: complete mask \(\le11\). It lies in the full true \(K_c\), is available after the unchanged actual first six marks, and strictly preempts the actual seventh mask 13 or 15. This proves the strong gate for **every genuine original continuation**, without requiring \(K_c\) to be exhausted or using a short renormalization of the reference.

The paper theorem gives \(L_{vu,\mathcal E}\ge80,71\) on every complete true exterior word respectively. Under the native strict-majority reference \(ba,vu\) are both true inverse events; summing their raw scores rules out that original reference. The two old structured-finite obligations are now independently discharged without their former \(2363,2688\) variable cutoff signs, by the early-prefix and analytic window estimates of the paper theorem. This is **two W4 F→P**, no net coverage gain. The low-head m5/m7 source keys (ord33 and 41) are not part of this receipt; their earlier \(3012,3570\) counts and all other grades are unaffected here. W5 is untouched.

Positive old F is the precise [four-key receipt](https://github.com/YinzhuCheng/one-third-two-thirds/blob/ebb9f0bfeb6135a3d4fc996ceb23a23050a31a6c/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L1456-L1462), with no intervening accepted exit for either high key. In increasing \(m\), compact outer JSON plus LF SHA-256 of the two typed tags / grouped raw aliases / original-colex grouped aliases is `90f91bfccd91a68620f8771a226f5d59f9f527240d81f8b82e3860b68b429b66` / `3c9c019b432c165a583866e15268d74737983a4d56463155287aec8d69c7c451` / `cd465b567a35ce3abea14bd88569b3220688d0f3c806e60474a893923c22208a`, using the same codec as above. Each key has exactly one original alias.

### W4 native \(m=5,7\): the other two short-chain keys become paper

For the two **lower** marks in the original four-key finite receipt, retain the true seven-head \(H=(a,b,u,v,c,R,S)\) of masks \((0,0,1,1,2,3,m)\), original two-point private chain \(P\setminus\uparrow a=\{b,c\}\), width at most four and D9. On each complete true exterior word \(\mathcal E\), use
\[
 K_4=4\delta(ba)+\delta(vu)+\delta(cR)+\delta(Sc).
\]
All four are actual incomparable reversals to \(\mathtt{0123546}\). This is a fixed alternative to both old banks and to the four-unit finite proof. No conditional strict \(b\)-minority is assumed in the signed sums; the full original strict-majority hypothesis is used only after adding them.

### Fixed head moments and the first three real releases

All exterior points wait for \(a\), so \(a\) is truly early before the first exterior point. For its actual early ideal \(I\), put \(Z_I=e(H[I])\) and \(B_I\) equal to its signed count with every not-yet-determined hit of two late labels omitted. In a true late restore adding \(j\) unit hits, the signed contribution is \(B_I+3jZ_I\); the \(ba\) comparison is already decided because \(a\) is early. The following are fixed bare \((Z_I,B_I)\) moments, obtained by the last-name ideal recurrence with actual \(ba,vu,cR,Sc\) hits:

| \(I\) | 9 | 11 | 13 | 15 | 19 | 23 | 27 | 31 | 35 | 39 | 43 | 47 | 51 | 55 | 59 | 63 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| No \(S\) | \(1,-4\) | \(3,0\) | \(2,-11\) | \(8,-20\) | \(3,12\) | \(6,12\) | \(6,30\) | \(20,46\) | \(2,-2\) | \(5,-11\) | \(5,4\) | \(18,-27\) | \(5,10\) | \(16,11\) | \(16,59\) | \(70,89\) |

| \(I\) | 69 | 71 | 77 | 79 | 87 | 95 | 103 | 111 | 119 | 127 |
|---|---|---|---|---|---|---|---|---|---|---|
| \(m=5\) | \(1,-4\) | \(4,-4\) | \(3,-9\) | \(15,-9\) | \(10,20\) | \(45,102\) | \(9,0\) | \(42,18\) | \(35,31\) | \(192,240\) |
| \(m=7\) | — | \(3,0\) | — | \(11,4\) | \(9,21\) | \(40,104\) | \(8,4\) | \(37,35\) | \(33,36\) | \(180,264\) |

The two real four-antichains \(\{u,v,c,R\},\{v,c,R,S\}\) force the actual first exterior to wait for at least one of \(c,R,S,v\). Use that order for the case split on its full support; the actual early ideal can contain other marks too. The empty word gives 240 or 264 directly. Write \(T(n)=n(n+1)/2\), \(Z(p,q)=pq+\min(p,q)\), and \(H(p,q)=\sum_{j=1}^q\min(j,p)\) for the exact two-name restores and first-before-second count. Thus \(H(p,q)+H(q,p)=Z(p,q)\).

* If the first point waits for \(c\), all compatible early moments are positive and remaining hits only help.
* If it waits for \(R\), \(b\) is early. When \(u\) is late, fix \(u,S\)'s actual positions and restore \(c,v\) in windows \(C,V\le6\). The early moments give at least \(59+4C+10V-2Z(C,V)\ge59+4C+8V-2CV\ge59\) by the rectangle corners. When \(u,v\) are early, the true \(c,S\) windows \(C\le4,S_0\le6\) give \(240+89S_0+18C-27Z(C,S_0)+54H(S_0,C)\ge240+89S_0-27S_0^2/4\), using \(H(S_0,C)-H(C,S_0)\ge-S_0^2/4\). With a fixed late \(v\), the two windows have at most one extra same-hole split each; their bound is \(31+11S'-11Z(C',S')+15H(S',C')\), \(C'\le5,S'\le7\). Its increments in \(S'\) are nonincreasing (the kink of the last two terms has net nonpositive change), so use the zero and maximal endpoint. It is \(\ge-107\), or \(\ge-19\) for \(S'\le3\). There are at most four physical late \(v\) positions. At \(S_0\le2\) the early \(v\) reserve is \(\ge240\); at \(S_0\ge3\) it is \(\ge446.25\). This single reserve pays all such debts in the same exterior word.
* If it waits for \(S\), \(u\) is early. With \(v\) early, late \(c,R\) lengths \(C,R_0\), and \(h_i=\min(i,R_0),p_i=(R_0-i+1)_+\), the actual lower sum is
\[
 A_S=240+102R_0+18C+\sum_{i=1}^C(36p_i-9h_i-9T(h_i))\ge240.
\]
Here the part \(9T(h_i)\) conservatively counts late \(b\)'s at most \(k\) real positions before a given \(R<c\) position \(k\); \(C\le4\) gives \(\sum(h_i+T(h_i))\le11R_0\). With an actual late \(v\) fixed, the same split gives \(31+20R_0+\sum_{i=1}^C((8-i)p_i-4h_i-4T(h_i))\), \(C\le5,R_0\le6\), with nonincreasing increments in \(C\). At \(C=5\) the seven \(R_0\) values are \(31,18,3,-7,-5,16,61\); \(C=0\) is positive. Hence the shared early \(v\) sum pays the at most four debts of 7. The \(m=5\) genuinely late \(b\) remains in these groups.

### First \(v\)-release: the joint \(S\) cutoff has just two endpoints

When \(v\) is early and \(u\) late, fix \(u,S\) and restore \(c,R,b\) with \(C\le6,R_0\le7\). The early moments (59,27,43,11 for the \(b\)-early terms) and the per-order \(b\)-late lower \(-4+3[cR]\) give
\[
 59+30R_0+4C+\sum_{i=1}^C((9-i)p_i-4T(h_i))
 \ \ge\ 59+30R_0-4\sum_{i=1}^{6}T(\min(i,R_0)).
\]
The eight values for \(R_0=0,\ldots,7\) are \(59,65,55,37,19,9,15,45\).

If both leaves are early, use \(c_0\le4,r_0\le5\) for the actual \(c,R\) late windows with \(S\) not restored. The whole early \(S\) reserve is the same \(A_S(c_0,r_0)\ge240\). Put \(S\) in the actual late outer hole \(j\le6\). Its true split gives \(C=c_0+[j\le c_0]\), \(R_0=r_0+[j\le r_0]\); the signed lower sum for this \(j\) is
\[
 D_j=89+46R_0+\sum_{i=1}^Cd_{ij},\qquad
 d_{ij}=\begin{cases}
 -27+(4-5i)p_i-20h_i-11T(h_i),& i\le j,\\
 27+28p_i+4h_i-5T(h_i),& i>j .
 \end{cases}
\]
The bare \(c\)-early contributions are \(89\) with \(R\) early and \(46\) per \(R\) late. With \(c\) late, the possible \(R\)-early, \(c,R\)-late \(b\)-early, and all-three-late weights are \(-27+54[Sc]\), \(-20+24[cR]+24[Sc]\), and \(-11+6[cR]+6[Sc]\), respectively. In the last class the both-hit score is positive and can be dropped; count other actual \(b\) slots by the applicable initial interval before \(c,R\). This is the origin of the \(5i,11T(h_i),5T(h_i)\) debts. In \(m=7\) forcing \(b<_P S\) can only remove these charged negative pieces, and improving \(m=7\) early moments were not needed.

For \(D_{j+1}\le D_j\) keep the **old dividing row \(j\)** while crossing the two real cutoffs. If \(j=c_0\), first delete the actual last \(c\)-row \(i=j+1\) still using its second formula: \(27+28p_i+4h_i-5T(h_i)\ge0\). At \(i=5\), \(h_i=5\) gives \(p_i\ge1\), and \(h_i=4\) is impossible at this actual split; smaller \(i\) are immediate by the same bounds. If \(j=r_0\), **next** remove the last \(R\)-position with that same old dividing row. Its lost contribution is
\[
 46+\sum_{i=1}^{\min(j,C)}(4-5i)+28[C\ge j+1]+(C-j)_+(4-5(j+1))\ge12.
\]
For \(C\le j\) we have \(C\le4\) at this actual crossing, and for \(C>j\) bounding \(C\le5\) yields \(69+(5j^2-45j)/2\ge19\) on \(1\le j\le4\). In the synchronous crossing \(j=c_0=r_0\) the prior \(c\)-step has already reduced \(C\) to \(j\). **Finally** switch the surviving \(i=j+1\) from the second formula to the first: the difference is \(-54-(24+5i)p_i-24h_i-6T(h_i)\le0\). Consequently the true late-\(S\) cumulative lower bound is discretely concave; only zero and six matter.

At the six endpoint track the **original** \(c\) hole \(i\le c_0\) and the unshifted \(h_i=\min(i,r_0),p_i=(r_0-i+1)_+\). Misses \(c\prec S\) from \(j\ge i\) occur \(7-i\) times with actual row \(i\): \(h_i\) is unchanged and \(p_i\) increases once in exactly \(p_i\) of those arrangements. Hits \(S\prec c\) from \(j\le i\) occur \(i\) times with actual row \(i+1\): \(p_i\) is unchanged and \(h_i\) increases once in exactly \(h_i\) arrangements. The \(j=i\) overlap retains **both** legal same-hole orders. Thus the miss term is \((7-i)d^-(i)+(4-5i)p_i\) and the hit term is \(i d^+(i)+4h_i-10T(h_i)\), with \(d^\pm\) the displayed two row formulas. Adding the early-\(S\) term yields
\[
 A_S+\sum_{j=1}^{6}D_j=
 774+424r_0+\sum_{i=1}^{c_0}
 \bigl[54i-171+(68-16i+5i^2)p_i+(24i-145)h_i+(6i-96)T(h_i)\bigr].
\]
Here the constant part is \(240+102r_0+6(89)+46(7r_0)\). For \(r_0=0\), at most 189 is lost, giving at least 585. For \(r_0,c_0\ge1\), retain the first positive \(57r_0\), drop other positive \(p_i\) terms, and extend the remaining negative terms to four. The five lower bounds are \(447,241,150,294,775\). When \(c_0=0\) the constant is already positive. These finite one-variable endpoint substitutions and fixed early moments are all paper arithmetic; there is no multiaxis cutoff grid left. Both endpoints are positive, proving \(K_4>0\) on every complete true exterior word.

### Exact low-head receipt and a width boundary

Only ord33/cid10r4 and ord41/cid11r4 move **W4 F→P**. Their original phase-0/mode-0 colex entries are respectively `[[3,1],[8,1],[9,1],[12,1]]` and `[[3,1],[8,1],[9,2],[11,1]]`, as in the [four-key finite receipt](https://github.com/YinzhuCheng/one-third-two-thirds/blob/ebb9f0bfeb6135a3d4fc996ceb23a23050a31a6c/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L1456-L1462). Neither had a later exit; the previous paper upgrade concerned only the disjoint higher \(m=13,15\). The two original tag / grouped raw / colex hashes in increasing \(m\) on the same compact outer-JSON-plus-LF codec are `9728617c0073ba8331d2b13a217664b1e5ac0b938af86edf7fc87460be12c777` / `df600ab304e96cdd6386dfd7df3c9918d1d1c3a475bfade2feb33709fd9016ca` / `dda0409fc62c17ac4ddc8c54b4d40feed2bce8943445c837c5acd58c638c2c0f`. The previously active \(3012,3570\) shape checks for these two keys are no longer needed, independently of the high-head transfer. No new coverage or W5 grade is implied.

For the true wider \(m=5\) boundary, the complete masks \((0,0,1,1,2,3,5,5,79,167,167,1719,3775)\) have width five, D9 and strict \(b\)-minority. Here \(Z=29466\), \((\delta(ba),\delta(vu),\delta(cR),\delta(Sc))=(-516,-11946,234,12504)\), giving \(K_4=-1272\) on the whole law. The full \(K_c\) is the first eleven physical labels: interchanging the competing D5 marks replaces the early 79 option by 143 and the two 167 options by 103, so the true full convention chooses the displayed order. The example genuinely prevents indiscriminate removal of width four for \(m=5\); it is not a counterexample in either accepted W4 paper scope.

## Two native-to-Early-prefixes bridges, with explicit limits

The original D9 bank is indexed by true native supports and a fixed reference, not by mean-rank names. The primary source for the comparison below is [Early prefixes and conditional insertion, v2, §§7–9](https://hexagonmath.org/2612.02085v2). These checks transfer **specific mechanisms**, not either whole key, and do not give a new proof grade.

### W4 cid30/r1+r2: shared release estimates do not impose true \(d_6=7\)

The frozen 085 source is `v_first` phase 0/mode 0, zero-based record 29, flat 191/192. Complete physical head \(H=(a,b,u,v,y,R,S)\) has masks \((0,0,1,1,3,7,7)\). The actual references are `0123564` / `0123654`, with respective complete colex banks `[[6,1],[9,3],[10,2]]` / `[[7,3],[8,1],[10,2]]\), i.e. the directions \(Rv+3yS+2SR\) and \(Sv+3yR+2RS\). One key with these two aliases occurs in the positive reconstructed [W4 residue](https://github.com/YinzhuCheng/one-third-two-thirds/blob/1341354e40a00788efecb400dfe684951e696729/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L1260-L1622) in that frozen snapshot; current per-key membership and grade have not been verified here. It is not the D5 witness case with similar literal orders.

Here \(P\setminus\uparrow a=\{b\}\) with inclusive \(\uparrow a\), and \(u,v\) have true complete support \(\{a\}\). In the true canonical \(K_v=P\setminus U(v)\), fixed \(a,b,u,v\) precede the first D3 \(y\) and then the two D7 roots \(R,S\). A second D3 or any D5 would be in \(K_v\) and available in time to preempt a D7; D2 would contradict \(P\setminus\uparrow a=\{b\}\). There are exactly two D1 labels by the native two-leaf premise. Under the full strict-no-balance hypotheses and fixed majority reference, the paper's actual increasing mean-rank order begins \(a,b,u,v\), and \(R,S\) are before \(y\). The permitted first additional true masks \(2,3,5,7\) therefore leave \(d_5=7\); the actual \(d_6\) still has the alternatives \(7,9,11,13,15,23,31\).

Let \(M=\mathbb E\max(f(a),f(b))\) in the original law. Fix the word after deleting \(y\), with \(K\) its actual slots after both minima through its first true successor. Then \(K\le\nu(y)+1\le10\), and the conditional rank gap averages \((K+1)/2\) using the original \(K\)-weighted projection. Thus \(h_y-M\le5.5\). For \(i=R,S\), the true predecessor inclusion \(D(y)\subset D(i)\) and the actual minority \(y\prec i\) give \(h_i-M\le62/15\) by [§8(16), \(m=0\)](https://hexagonmath.org/pdf/2612.02085v2#page=23). First use \(d_5=7\) for \(M<3.20\) in [§7](https://hexagonmath.org/pdf/2612.02085v2#page=22); in the common original release environment \(D_i=\{a,b,u\}\), \(M(D_i)\ge M+\Pr(b\prec u)>M+2/3\). The two true first-release events in the common deleted word have separate masses bounded by \(p_i\ge1/(2h_i-M(D_i)-2)>5/44\). Their true first events are disjoint, so the combined \(g>5/22>.210\) permits the stronger \(M<3.15\) from §7. This uses the source's §7 bound, not a new paper proof of its finite frame. It yields \(h_R,h_S<437/60,\ h_y<8.65\); the paper's displacement \(1.688\) places both D7 names by label 8, and \(y\) in labels 7–10. If true \(d_6=23\) or 31, the actual sixth \(z\) can use §8 with \(m=1\) to give \(h_z-M\le119/30\), hence the fifth \(h_5\le h_z-1<367/60\). These are bounds, not full release coverage. In particular [§9.1](https://hexagonmath.org/pdf/2612.02085v2#page=26) has its own true \(d_6=7\) and no-2/3 prefix gates; the later possible locations of \(y\) cannot be deleted from those gates by renaming the canonical roofs.

Complete true control: \((0,0,1,1,3,7,7,9,39,295,807)\), width four, degree eight, \(Z=4185\). Its complete \(K_v\) is canonically \((0,0,1,1,3,7,7,39,167,423)\); exchanging the two D7 roots increases the later 39 to 71. Independent ideal sums for the physical rank moments are \((5445,9410,13020,20370,30445,21780,32445,35295,28890,36000,43110)\). Thus the actual mean-rank order of physical labels is \((0,1,2,3,5,8,4,6,7,9,10)\), with actual codes \((0,0,1,1,7,23,3,7,9,55,567)\). The four early majority counts \(a<b,b<u,b<v,u<v\) are \(2925,2835,3360,2970\); however \(N(y\prec S)=2295\), violating the full r1 reverse minority. This refutes only automatic transfer of the true sixth mask from the canonical head, not the original full hypothesis or the paper.

#### cid30/r1+r2: the complete bare-D39/D71-free subdomain and one true extra D7

Keep the preceding exact 085 \(v_{\rm first}\) phase-0/mode-0 entrance and the actual ideal \(H=(a,b,u,v,y,R,S)\). Use \(\delta(ij)=3N(i\prec j)-Z\). In the r1 orientation, the **original** price is \(Q=\delta(Rv)+3\delta(yS)+2\delta(SR)\). For a D9 model of width four with no exterior point of complete predecessor mask 39 or 71, \(Q>0\) in every fixed complete true exterior word, including the empty word. There is also a width-five D9 extension specified below. Neither result requires the strict minority \(b\prec a\); no original key is assigned a new grade.

**Where the first genuine releases can be.** The set \(\{v,y,R,S\}\) is a real four-antichain. In width four every exterior name waits for one of those four (the head is an ideal). A first exterior name missing \(v\) therefore has complete mask in \(\{19,23,39,55,71,87,103,119\}\), by joining \(y,R,S\) with their heads' complete predecessors (allowing the optional \(u\) above the (y)-only gate). If any exterior point waits for \(R\) but misses \(v,y,S\), take a true minimal such point. Any true exterior predecessor of it must also miss \(v,y,S\), and the four-antichain then forces that predecessor to wait for \(R\), a contradiction. The minimal point has exactly the full predecessor mask 39. The \(S\)-side analogue is 71. Thus the hypothesis excludes the actual one-root-only release, not just two canonical word fragments.

An explicit reason the real successors still matter is given by the true width-four D9 tails \((47,175,495,1007,2031)\), \((47,239,495,1007,2031)\). The second adds only \(S<e_2\), with the same complete first D47. Their original \((Z,N(ba);N(Rv),N(yS),N(SR))\) are \((470,140;145,180,132)\) and \((367,110;116,121,132)\). The edge deletes 103 actual words; removing the term \(2\delta(SR)\) would send the score from \(175\) to \(-31\), although \(Q=27\) in both.

**Width-four price on each original exterior word.** Use true first-successor cutoffs \(Y=h_y,V=h_v,r=h_R,s=h_S\), with \(Y\le5\) from the four head misses of \(y\). The single-word score is \(3[Rv]+9[yS]+6[SR]-6\). At a nonempty first exterior point, the forbidden one-root-only release gives \(V=0\), \(Y=0\), or \(r=s=0\); no exterior-word scoring choice is introduced.

- If \(Y=0\), a late \(S\) with early \(y\) gives at least \(3\) per word; an early \(S\) with late \(R\) gives nonnegative price. For both roots early, the fixed head contribution is 411; each only-\(y\)-late hole gives \(-57\), each only-\(v\)-late hole \(117\), and when both are late each named layout contributes zero. Hence the both-roots-early block has at least \(411-57Y\ge126\), also proving the entire \(r=s=0\) branch. The empty word gives 411.
- If \(V=r=0\), the early \(S\) reserve is \(411-57Y\). With \(A(x,z)=\sum_{j=1}^z\min(x,j)\), the late \(S\) block gives \(144s+42A(Y,s)-57A(s,Y)\), counting the two actual orders at ties. For \(s\le Y\) this is \(s(136.5-57Y+49.5s)\ge-99\) on integer holes with \(Y\le5\); for \(s>Y\) it is positive. At least 27 remains.
- If \(V=0,\ r>0\), reserve the early \(S\), late \(R\) group separately: \(y\) early gives \(207r\), \(y\) late gives zero. For both roots late, freeze the actual \(u,b,y,v\) positions and pair the two named assignments of \(R,S\) in their common legal window (including true ordered positions inside a shared hole). If \(c\) is the number of the two reserved root positions **before** \(v\), the paired price for \(y\) before, between, or after them is \((12,3,-6)+3c\), respectively; here \(c=0\). Let \(i\ge1\) be the earlier root's late hole. If negative \(y\)-holes exist, there are at most five after the roots and at least \(i\) before them, or \(i+1\) when late \(u\) splits one more hole. For early \(u\), early \(b,y\) give 216, early \(b\) with late \(y\) gives at least \(96i-240\), and late \(b\) owes at most \(36i\); the pair group retains \(60i-24>0\). For late \(u\) these amounts are \(60,\ 36(i+1)-90,\ 18(i+1)\), with residue \(18i-12>0\). Every late \(b\) position used in these estimates still permits a genuine \(y\) position before the first root. With no negative \(y\)-holes no such payment is needed.

Extra \(R\) holes outside the common window are nonnegative. For extra \(S\) holes (so \(i\le r<j\), with \(j\) the \(S\) hole), the early \(b\) score is at least \(54+24(j+1)-48(6-j)\) for early \(u\), or \(15+9(j+2)-18(6-j)\) for late \(u\). For late \(b\) at \(\ell\le i\), a true prefix has at least \(j-\ell+2\) genuine \(y\) positions before \(S\), and its price is at least \(3(j-\ell+2)-6(6-j)\); there are two such prefixes for early \(u\) and one for late \(u\), with at most one extra late-\(u\) \(b\)-hole. Thus \(j\ge4\) owes nothing; \(r=1\) has at most 171 debt for \(j=2,3\), paid by 207, and \(r=2\) has at most 108 for \(j=3\), paid by 414. The separate single-late-\(R\) reserve, common-window pairs, and extra \(R,S\) windows are disjoint actual restore groups. There is no second use of a positive restore.

**Width five with one additional genuine D7.** Allow exactly one exterior name \(z\) of complete mask 7, still no true bare D39 or D71. Add the genuine gate that every exterior point missing \(v,y\) and waiting for only one of \(R,S\) must wait for \(z\). Keep \(z\) in the **complete** exterior word. If the first point is not \(z\), it cannot wait for \(z\); it either waits for \(v\) or \(y\), or waits for both roots since \(\{v,y,R,S,z\}\) is a true five-antichain. The preceding true-cutoff argument applies. This does not say that the forbidden bare masks alone prohibit one-root-only releases in width five.

If \(z\) is first, \(a,b,u\) are early. Early \(v\) is the \(V=0\) calculation on that actual subcollection. For each fixed true late \(v\) position, retain its physical gap split; now there are at most six late \(y\) positions.

- Both roots and \(y\) early give 117; two early roots with \(y\) late give zero under the actual exchange. Only \(R\) late and \(y\) early gives at least 45 per \(R\) position, with its late \(y\) nonnegative. Only \(S\) late gives nonnegative early \(y\) and late-\(y\) debt at most 45: each of the three actual prefixes obeys \(9\binom{q+1}{2}-21q\ge-15\) when the \(S\) window has \(q\) holes and the \(y\) window is longer.
- For common-window late roots use the same paired price \((12,3,-6)+3c\). If \(v\) follows both roots, there is no negative hit; if \(v\) lies between them, the debt is at most 45 and early \(y\) gives at least 60. If \(v\) precedes both roots, the late debt is at most 90, but if nonzero there is a true \(y\) hole before the first root giving another 36 on top of the early 60.
- Extra \(R\) holes stay nonnegative. For an extra \(S\) position \(j\) in the actual table split by \(v\), the early \(y\) payment is at least 15 and late \(y\) gives at least \(9(j+1)-18(7-j)\). Only \(j=2,3\) can owe 48,21. If there is one late \(R\) position, the combined deficit is at most 69 against the disjoint single-late-\(R\) reserve 45; if two, the debt is at most 42 and that reserve already pays it. In the worst case the distinct all-three-early reserve leaves \(117-45-(69-45)=48>0\). These allocations do not draw on the common-window early-\(y\) terms.

The true width-five D9 tail \((7,167,431,1007,2031)\) gives \(Z=1842,Q=2178\). Here the actual D167 waits for \(R,z\), not \(S,y,v\), so the extra gate is exercised. For r2 exchange \(R,S\) in the **complete actual poset**, including all exterior predecessors and successors, and keep its own original colex references; do not swap roles within an exterior word without also transferring the real relations. The exact frozen source is unchanged. At least one true bare D39/D71 release in width four remains outside this proof; the original whole-key grade and present membership are not verified by this subdomain result.

#### NEON-D9-1218-A: the full width-four seven-head price, including real bare releases

**Returned proof, independently checked; still not a native-grade receipt.** Keep the actual ideal \((a,b,u,v,y,R,S)\) with complete masks \((0,0,1,1,3,7,7)\), exact width four, D9, and all outside points truly above \(a\). In r1 the unchanged original price \(Q=\delta(Rv)+3\delta(yS)+2\delta(SR)\) is at least \(27\) on **each fixed full actual exterior word**, even if there are genuine bare D39 or D71 points. The empty word gives \(411\). The complete r2 argument swaps \(R,S\) in the actual poset, including every external relation and its original reference. No original \(b\)-minority is needed. This replaces the preceding *width-four* no-bare restriction; it does not remove the separate width-five gates.

**Hold the actual word and remove \(y\).** On a fixed genuine retained word let \(B,A\) count its legal \(y\) holes respectively before and after \(S\). Its exact combined price is
\[
 B(3+3[Rv]+6[SR])+A(3[Rv]+6[SR]-6).
\]
Use the real outer cutoffs \(V,Y,r,s\) of \(v,y,R,S\); in particular \(Y\le5\) because \(y\) already misses four head labels. Below, “early” means before the first actual outside point, and late external gap \(j\) means that \(j\) external labels have been read.

**\(R\) early.** If \(v\) is early, the group with \(S\) early provides \(411-57Y\ge126\) as in the true equal-window calculation above. Each late \(S\) gap \(j\le s\) contributes the exact sum
\[
144+42\min(Y,j)-57(Y-j+1)_+
=\begin{cases}87+99j-57Y,&j\le Y,\\144+42Y,&j>Y.\end{cases}
\]
The positive \(42\) term includes the relative order inside the shared gap; the negative term counts late \(y\) gaps \(j,\ldots,Y\). Only \(j=1\) can be negative, at worst \(-99\), leaving \(27\) after summing this family. If \(v\) is late and both roots early, exchange the two true early root names: both orders precede all exterior points, satisfy the same root predecessors and give the same total number of \(y\) holes. The paired price is \(9(B+B')\ge0\), with \(B'\) the before-\(S\) count after swapping. If \(S\) is late while \(v\) is late, \([Rv]=1,[SR]=0\); the exact price is \(6B-3A\). It is nonnegative if there is no after-\(S\) hole. Otherwise \(S\) in late gap \(j\) gives \(B\ge j+2\) (among the earlier names \(b\) is already out before \(R\)), and \(A\le7-j\) (at most five exterior gaps for late \(y\), with the retained late \(v\) and the true order in the \(S\) gap adding at most two positions). Thus \(6B-3A\ge9(j-1)\ge0\). These later-\(v\) terms cannot lower the early-\(v\) reserve.

**\(R\) late.** The true four-antichain \(\{v,y,R,S\}\) forces the first outside point to wait for at least one of these labels, so \(\min(V,Y,r,s)=0\). A late \(R\) already means \(r>0\). If \(s=0\), \(S\prec R\) and every word is nonnegative. If \(Y=0\), \(y\) is early: either \(y\prec S\) gives at least \(3\), or \(S\prec y\prec R\) gives nonnegative price. In the remaining \(V=0\) branch use exactly the genuinely shared late-root window and the separated single-late-\(R\) reserve proved above, with paired price \((12,3,-6)\). Extra \(R\) is nonnegative; the early-\(S\), late-\(R\) reserve \(207r\) pays the extra \(S\) losses of at most \(171\) for \(r=1\) and \(108\) for \(r=2\). No part of the already-closed \(R\)-early block is drawn on a second time. This branch uses true \(V=0\), not the absence of a bare release. Therefore the entire true word retains the \(27\) floor.

**Original-law boundary of smaller fixed menus.** The full closed masks and actual counts below are exact width four D9. Let \(g\) be the first external label in both physical displays and \(h\) the second in the two-bare model. Every comparison listed in the menu column lies outside \([1/3,2/3]\) on the whole original law. The two examples disprove those smaller fixed menus, not the original weighted proof or balanced-pair existence.

| Full masks | \(Z\) | Named menu and original numerators | \(N(y\prec R)\) |
|---|---:|---|---:|
| \((0,0,1,1,3,7,7,39,79,335,847,1871)\) | 2569 | \((Rv,yS,SR,gS,gv)=(580,681,1719,161,116)\) | 1001 |
| \((0,0,1,1,3,7,7,39,71,79,847,1903)\) | 5715 | \((Rv,yS,SR,gS,gv,hR,hv)=(1682,1475,3812,351,406,1848,783)\) | 2125 |

The experiment on \(3,074\) abstract cutoff inputs also gives the floor \(27\), but none of those input signs carries the proof. The original frozen references \(\texttt{0123564}/\texttt{0123654}\) retain their separate true orientations under the actual root exchange; current ledger membership/grade remains unverified. No count or grade change is made here.

#### cid30/r1+r2: the same original price in width five and without a width cap

Keep the exact frozen \(\texttt{v\_first}\) phase-0/mode-0 key, not another cid30: full physical head \(H=(a,b,u,v,y,R,S)\), masks \((0,0,1,1,3,7,7)\), flat 191/192, references \(\texttt{0123564}/\texttt{0123654}\) and their respective colex banks above. The typed key \(\texttt{["v_first",[0,[0,1,2,3],[0,0,1,1,7,7,3],0]]}\) has compact-LF SHA-256 \(\texttt{6f34456b6607509c6943d98ba6d79ef1d383f852fa3969558249cfeb7018c568}\). Preserve the actual ideal, full canonical \(K_v\), every exterior point truly above \(a\), and exactly two true D1 labels. With D9 and the unchanged r1 price \(Q=\delta(Rv)+3\delta(yS)+2\delta(SR)\), each fixed complete true exterior word has \(Q\ge27\), **without a width restriction**, including words with any number of additional genuine D7 names allowed by the hypotheses. An empty exterior gives 411.

If the actual first outside point waits for at least one of \(v,y,R,S\), then \(\min(V,Y,r,s)=0\) for their genuine exterior upper cutoffs, and the previously proved same-price argument applies. That argument used width four at precisely this first-gate inference, not in the subsequent named payments. If the first point misses all four, its complete predecessors lie in \(\{a,b,u\}\) and include \(a\), so its only possible masks are \(1,3,5,7\). The two existing D1 points exclude 1. A D3 or D5 would be in the complete true \(K_v\) and available before a D7 root, preempting the actual canonical prefix with a smaller mask. This leaves a genuine bare first D7, forcing \(a,b,u\) before it. In the fixed actual exterior word, the subcollection with \(v\) early uses the existing \(V=0\) calculation and contributes at least 27; this is a genuine subcollection of the **old** words, not a transfer of weights between different original posets.

Now fix one genuine late \(v\) position. The three actual early orders are \(a,b,u\), \(b,a,u\), \(a,u,b\). In the underlying slot column starting after all three names, write \(r',s'\) for the initial lengths of the real \(R,S\) windows and \(w\) for the number of slots before \(v\) before imposing either upper cutoff. At least two underlying slots precede \(v\), one before and one after the first outside point, so \(w\ge2\). The common-start \(y\) column has length \(L\le7\): \(Y\le5\) and the start and the real \(v\)-split can add at most two. Each of the first two early orders contributes one additional early \(y\) slot before \(u\).

- **Common root slots.** Fix the two actual root slots \(i\le j\) in their common window, reserving both named assignments of \(R,S\), including both possible named orders when the slots coincide. Let \(c_0\) be the number of these root places before \(v\). The paired word price for each \(y\) before, between or after the two roots is \((12,3,-6)+3c_0\). If a true after-root \(y\) position exists, the three early orders offer \(3i+2\) before-root positions and at most \(3(8-j)\) after-root positions, with their real same-gap orders. For \(c_0=1\), \(j\ge3\), the before-root reserve is at least 75 against debt at most 45; for \(c_0=0\), \(i,j\ge3\), at least 132 against 90. For \(c_0=2\) the after-root price is zero. With no after-root slot the group cannot lose. The distinct pair \(i=j=1\) has both roots before \(v\) and gives exactly \(5\cdot18+3\cdot9=117\): its later \(y\) slots contribute zero.
- **Unpaired root slots.** An extra \(R\) slot gives \(S\prec R\), making its individual price \(3[Rv]+9[yS]\) nonnegative. For an extra \(S\) slot \(j\), \(i\le r'<j\) for the \(R\) slot \(i\), so \(R\prec S\). If an after-\(S\) \(y\) position is available, preceding \(R\) splits one more genuine \(y\) slot before \(S\). The resulting counts across the early orders are \(3(j+1)+2\) before \(S\), at most \(3(8-j)\) after. If \(R\prec v\), the price is bounded below by \(27j-42\). If \(v\prec R\) it is bounded below by \(27j-129\); here \(i>w\ge2\) and \(j>i\), so only \(j=4,i=r'=3,w=2\) can owe anything, at most 21 in a single group. If there is no after-\(S\) position no charge arises. The charge is covered by the same late-\(v\) group's separate 117 reserve, which was not used in any of the other pairs.

Thus a fixed real late \(v\) position leaves at least 96, without drawing on \(v\)-early or any other exterior word. Adding all groups proves the 27 bound. For r2 transport the **entire** poset by exchanging the two root roles \(R,S\), including their actual predecessors and successors outside the head, and use its own frozen reference and opposite directions. This is not an exchange within a fixed old exterior word or an assumption that every physical canonical label is unchanged.

**Real counts.** The true width-five D9 tail \((7,39,71,999,2031)\), with actual exterior order \((7,8,9,10,11)\) and \(v\) placed between 7 and 8, has \(r'=3,s'=4,w=2,L=7\). The grouped \((Z,Q)\) are \((58,117)\) for the common pair \((1,1)\) and \((29,-21)\) for the extra pair \((3,4)\), both in the same real \(v\) fiber. The true width-five tail \((7,39,71,295)\) gives \((Z,N(Rv),N(yS),N(SR),N(ba))=(1776,1066,732,666,576)\) on the displayed exterior order, and \((13320,8190,5200,5328,4320)\) overall. The width-six D9 tail \((7,7,39,71)\) includes two additional bona fide D7 points and keeps the complete canonical head; it gives \((3330,1794,1590,1332,1080)\) on \((7,8,9,10)\) and \((39960,21840,15600,19980,12960)\) overall. These are original-law checks, not finite sign duties. This proves the original mathematical price for the whole two-reference scope, not the width-specific present membership of the key; historically frozen evidence and current grade are separate. No accepted catalogue count moves.

#### NEON-D9-1218-D: even the entire seven-head comparison menu can fail

**Returned counterexample, checked by complete-ideal counting on the original law.** In physical order \((a,b,u,v,y,R,S,o_1,\ldots,o_6)\) take the complete predecessor masks
\[
 (0,0,1,1,3,7,7,47,175,431,959,1983,4031).
\]
The seven names form the true head ideal above; the full poset has exact width four, degree nine, and every exterior name actually waits for \(R\). In particular, the example does not need a true bare D39 or D71. There are \(Z=661\) complete extensions. In the displayed directions the true head-only numerators are:

| Fixed head comparisons | Original counts in that order |
|---|---:|
| \(Rv,Sv,yR,yS,RS\) | \(198,69,211,460,557\) |
| \(ab,bu,bv,uv,uy,yv\) | \(462,451,518,441,585,142\) |

These are all the incomparable pairs inside the head; their probabilities are all strictly outside \([1/3,2/3]\), with \(uv=441/661\) just above \(2/3\). Reversing a direction cannot repair its balance. The only balanced pairs in the **entire** poset, below in the indicated directions, are \(y\prec o_1\) (\(346\)), \(S\prec o_2\) (\(289\)), and \(S\prec o_3\) (\(370\)). These counts follow from the full predecessor-ideal recurrence, scoring a comparison when its second name is appended and its first name is already present.

Both named original scores remain strictly positive: \(Q=1392\) and its \(R,S\)-exchanged counterpart \(Q'=1482\). Thus the example disproves a guarantee using only head pairs, **not** the two original weighted inequalities or balanced-pair existence. The smaller five-comparison menu also fails in a distinct true bare-D39 example, with complete masks \((0,0,1,1,3,7,7,39,167,423,951,1983,4031)\), exact width four, degree nine, \(Z=1423\), and original \((Rv,Sv,yR,yS,RS)=(960,462,403,988,1230)\). There \(N(yv)=724\), so unlike the first model it does not rule out every head pair. Neither example is a source-grade receipt.

#### NEON-D9-1218-G: pick a real outside label when the head-only menu fails

**Returned paper result for a true outside chain; checked original-law boundary for \(S\)'s second outside layer.** Keep the complete true head ideal \(H=(a,b,u,v,y,R,S)\) with masks \((0,0,1,1,3,7,7)\). Write \(O=P\setminus H\) and assume \((R,S)\) is an unbalanced incomparable pair. First let \(O\) be a true nonempty chain \(o_1<o_2<\cdots\), every outside point actually above \(R\), with D9. There is a fixed balanced comparison \((S,o_1)\) or \((S,o_2)\), chosen from the original law. No exact width is required here.

**An actual prefix identity and monotone gap weights.** Since \(R<o_1\), every original word with \(S\prec R\) also has \(S\prec o_1\). In a word where both roots occur before \(o_1\), swapping them is a genuine involution (same complete predecessors; both are before all outside successors). Thus \(\Pr(S\prec o_1)=2\Pr(S\prec R)\). This also forces \(\Pr(S\prec R)\le1/2\), and unbalance gives \(\Pr(S\prec o_1)<2/3\).

If this first comparison is below \(1/3\), keep the actual complete outside chain and fix any of the three genuine internal orders of \(a,b,u,R\), all of which are before \(o_1\); restore \(S,v,y\). Before \(o_1\) the two actual \(S\) holes on either side of \(R\) both split a common legal \(v,y\) hole, so they have the same true restoration count. Every subsequent legal \(S\) gap offers one placement. For each such placement the \(v,y\) weight is \(n_v n_y+n_{vy}\), with \(n_v,n_y\) their actual legal interval lengths and \(n_{vy}\) common holes (the extra real same-hole order). Moving \(S\) later can only stop splitting an admissible interval, never add one. Thus, also after summing the three seed orders, the true \(S\)-gap masses satisfy \(J_0\ge2J_1\ge2J_2\ge\cdots\). Any exterior gap usable by \(S\) lies before its first actual exterior successor. \(S\) already misses \(v,y,R\), so there are at most six positive usable gaps. With \(s\le6\) of them, the denominator is at most \(J_0+sJ_1\), giving
\[
 \Pr(S\prec o_2)=\frac{J_0+J_1}{\sum_{j=0}^s J_j}
 \ge\frac{J_0+J_1}{J_0+sJ_1}\ge\frac38,
 \qquad
 \Pr(S\prec o_2)\le\tfrac32\Pr(S\prec o_1)<\tfrac12 .
\]
If there are fewer than two outside points then the first mass is at least \(2/3\), so the second case cannot arise. The derivation actually needs only \(s\le6\), not a width cap or degree bounds on all points; allowing \(s\le7\) gives the weaker second-label lower endpoint \(1/3\). For the two true chain examples just above, the ordered numerators for \(S\prec o_1,o_2\) are respectively \(208,289\) over 661 and \(386,579\) over 1423. Only the first example defeated every head pair.

**A rigorously bounded layered extension, not an arbitrary three-layer theorem.** For general \(O\), let \(F_i\) be its successive real minimal layers and \(U_S=\{o\in O:S\parallel o\}\), a true lower ideal of \(O\) (since \(H\) is a true ideal). Thus the layers \(F_i\cap U_S\) are also those of \(U_S\). For the named orientation \(\Pr(S\prec R)<1/3\), comparing actual words before the first external point gives
\(\Pr(S\prec O)=\Pr(S\prec F_1\cap U_S)\le2\Pr(S\prec R)\): in the branch \(R\prec S\prec O\) both roots are early and can be swapped injectively. Now assume the stronger true relation \(R<F_1\) (hence \(R<O\)), and \(F_1\cap U_S=\{o_1\}\). If the first probability is below \(1/3\), \(|U_S|\) is five or six: the same gap estimates give at least \(2/(|U_S|+2)\) for the first comparison in each genuine outside word. Before the first true successor of \(S\), the fixed actual outside order reads only \(U_S\); the three early seed orders and gap formulas above still apply, with the real truncation.

For \(x\in F_2\cap U_S\), let \(p_x\ge1\) be its zero-based position in the actual restricted \(U_S\) order. If the first actual \(S\)-successor is before \(x\), then the conditional comparison \(S\prec x\) is automatic. Otherwise its conditional lower bound is \(3/8\) by the second gap formula. In either case its conditional upper bound is \((p_x+2)\Pr(S\prec o_1\mid O\text{-word})/2\), summing \(J_0\) and at most \(p_x\) positive gaps, each at most \(J_0/2\) (truncate at a real earlier \(S\)-successor). If there are **fixed** nonnegative weights on \(F_2\cap U_S\), summing to one, with weighted \(p_x\) at most 2 **in each actual restricted word**, then real weights on outside words give some fixed comparison \((S,x)\) in \([3/8,2/3)\). This holds when the second layer is a singleton; at size five and two second-layer names, take a name with at least two true \(U_S\)-successors if available, else both have one, so the first position is 1 and the later at most 3 and equal weights work. At size six and two second-layer names, a name with at least three true successors suffices; if both have at least two, equal weights work. Other layered configurations are not claimed covered.

**A true limit of the layer menu.** In the same physical head order, the full masks \((0,0,1,1,3,7,7,47,175,447,431,1983,431,4095,6143)\) give width four, D9 and \(Z=15000\). With zero-based full labels \(F_1=\{7\},F_2=\{8\},F_3=\{9,10,12\}\). The only balanced comparisons between a head and an external label are \((y,7)\) and \((S,8)\), with indicated direction numerators \(8008,6819\), and none uses the third layer. There are also balanced exterior pairs (e.g. \(N(9\prec10)=6740\)); this is not a conjecture counterexample. The full counts use the true ideal recurrence and fix no synthetic outside order. None of these results assigns a native-key grade or changes a directory statistic.

#### NEON-D9-1218-J: two minimal \(S\)-incomparable outsiders with no private branch

On the same seven-head entrance as G, assume true width four, D9, \(R\) below every outside point, and all eleven head-internal incomparable pairs unbalanced. Let \(p,q\) be the only minimal points among outsiders incomparable with \(S\); require every other such outsider to be truly above **both** \(p,q\). Then at least one of the two fixed comparisons \((S,p),(S,q)\) balances. This is **structured finite**, not a proof for general private branches or a native-key receipt.

The original events \(S\prec p,S\prec q\) share \(A=\{S\prec\text{all outsiders}\}\), with two disjoint extras requiring the other minimal outsider first and \(S\) in the first later hole. The same head swap as in G gives \(\Pr(A)=2\Pr(S\prec R)\), and \(J_0\ge2J_1\) bounds the extras together by \(\Pr(A)/2\), ruling out one weak and one strong comparison. For fixed true exterior order use caps \((h_v,h_y,h_S)\in[0,4]\times[0,5]\times[0,6]\). If \(h_S\ge2\) the first two outsiders are \(p,q\); \(\min(h_v,h_y)\le1\) or these two and \(v,y,S\) form a five-antichain. The **150** allowed cutoff triples include harmless relaxed cases. In the ideal/outer-pointer recurrence, pass the next exterior name only after \(a,b,u,R\) and every label whose cap is reached; retain true head precedences and score hits when their second label is appended. The minimum sum of the two \(S\)-probabilities is \(805/1129>2/3\), so both cannot be weak. If \(h_S=0\) that sum is 2; if \(h_S=1\) it is \(1+\Pr(S\prec e_1)\); otherwise use the two actual first positions.

The same recurrence gives \(\Pr(v\prec R)\ge112/333\) and \(\Pr(y\prec R)\le403/658\) in each group. For the two directions of the unbalanced \((y,S)\), the respective pointwise upper bounds are
\[
\begin{aligned}
 4(1/3-\Pr(S\prec R))+6(1/3-\Pr(y\prec S))+\Pr(v\prec R)-2/3&\le-89/1410,\\
 2(1/3-\Pr(y\prec R))+\Pr(S\prec p)+\Pr(S\prec q)-4/3+2(\Pr(y\prec S)-2/3)&\le0 .
\end{aligned}
\]
Read these with the full real completion weights. If both outside comparisons were strong, the appropriate left side would be strictly positive by the internal unbalance conditions and \(\Pr(A)=2\Pr(S\prec R)\). As checks, the true absolute tails \((47,47,431,959,1983,4031)\), \((47,47,303,959,1983,4031)\), \((63,63)\) have \(Z=1322,1983,396\); the last already has balanced head pairs. Allowing a private branch above only one of \(p,q\) changes the extra mass, and two sign patterns of that wider question remain open.

#### NEON-D9-1218-N: two private short chains, with a paper exit rather than the old sign table

**Exact hypotheses.** Use the same real seven-head \((a,b,u,v,y,R,S)\), D9, width at most four, \(R\) genuinely below all outsiders, and all eleven head-internal incomparable pairs unbalanced. Let \(U\) be the actual exterior ideal of labels incomparable with \(S\). If \(U\) consists of two mutually unrelated real chains of length at most two, with first names \(p,q\), one of \((S,p),(S,q)\) balances. The rest of the exterior may have any compatible order. This is a paper proof of this private short-chain domain; it does not import or replace J's 150-input sign table.

**First rule out a low \(y,S\) endpoint without an older sign classification.** In any fixed true exterior word, \(a,b,u,R\) precede its first point \(e_1\). Temporarily require \(y\prec e_1\), deleting only \(R\prec y\) words, and fix the true late order of the remaining names. The four early choices for \(v,S\) have \((Z,N(y<R))=(8,5),(37,23),(22,13),(124,73)\) in the order neither, \(v\) only, \(S\) only, both. Within each choice the true late multiplier is common. Restoring the deleted words cannot increase the fraction; hence \(P(y<R)\le5/8\), and internal unbalance forces it below \(1/3\). Also the \(S\)-hole-zero swap with \(R\) gives \(N(S<R)=J_0/2\), so unbalance forces \(P(S<R)<1/3\).

For \(\delta(ij)=3N(i\prec j)-Z\) use two fixed scores
\[
 A=\delta(yS)+6\delta(vR),\qquad
 B=10\delta(yS)+7\delta(SR)+2Z-3N(v<R).
\]
Both are positive on every fixed true exterior word when \(h_S\le4\). To derive their coefficients, fix the early flags for \(v,y,S\), with bits \(1,2,4\). In order \(0,\ldots,7\) the early vectors \((Z,N(v<R),N(S<R),N(y<S))\) are
\[
 (3,0,0,0),(11,8,0,0),(8,0,0,8),(37,26,0,37),
 (6,0,3,0),(28,19,14,0),(22,0,11,13),(124,82,62,73).
\]
For a true late order take its running minimum deadlines **from the right**, giving ordered positive-gap caps \(d_1\le d_2\le d_3\). Count weakly increasing actual gap choices with one-slot weight \(d_1\), two-slot weight \(d_1d_2-\binom{d_1}{2}\), and three-slot weight \(d_1(d_2d_3-\binom{d_2}{2})-d_3\binom{d_1}{2}+\binom{d_1}{3}\). Distinct named same-gap orders are distinct terms. If both \(y,S\) are late, their actual order supplies the whole corresponding early count or zero. Thus these are fixed early permutations and late-hole identities, not cutoff sign lookups.

For explicit sign algebra, sort \((h_v,h_y,h_S)\) as \(a,a+j,a+j+k\) and put \(a_i=\binom ai,\ j_2=\binom j2\). If the maximum is at most 4, the six orders of \(A\) have the common coefficient lower bound
\[
 827-115k-53j-42jk-84j_2+271a-107ak-166aj-21ajk-42aj_2
 -179a_2-42a_2k-75a_2j-99a_3.
\]
The coefficient of \(k\) is negative, so use \(k=4-a-j\); the resulting \(j\) slope is negative, and \(j=4-a\) gives \(3(29a^2-61a+74)/2>0\). If the maximum is 5 it must be \(y\)'s cap; the smaller of the two ordered forms is \(S,v,y\), the same polynomial with the \(k,ak\) coefficients replaced by \(146,-17\). Now \(k=5-a-j\) and \(j\le4-a\); the negative \(j\) slope yields \((87(a-1)(a-2)+2a+4)/2>0\) for integral \(a\).

For \(B\), the \(v,S,y\) and \(S,v,y\) orders give, respectively,
\[
\begin{aligned}
 &1386-183k+246j-189jk-48j_2+723a-306ak+45aj-45ajk+138a_2-90a_2k,\\
 &1386-183k+54j-27jk-54j_2+723a-306ak-303aj-45ajk-90aj_2+138a_2-90a_2k-90a_2j.
\end{aligned}
\]
The \(v,y,S\) and \(S,y,v\) forms dominate these respectively coefficient by coefficient in the binomial basis; with \(y\) shortest both forms have nonnegative coefficients and positive constant. For the two displayed lower forms substitute \(k=5-a-j\) by the sign of its coefficient. The first resulting quadratic in \(j\) has leading term \(45a+165\) and discriminant \(-36(20a^2+1155a+1911)\); the second has positive slope \(45a^2-150a+129\) and positive intercept \(3[(a-1)(a-2)(15a+80)+54a-3]\) for integral \(a\ge1\), or 471 at \(a=0\). This proves both positive scores. If \(P(y<S)<1/3\) and \(P(v<R)<1/3\), \(A\) would be negative in the whole law; if \(v<R\) is above \(2/3\) instead, \(B\) would be negative since \(P(S<R)<1/3\). Therefore \(P(y<S)>2/3\).

**Two earliest holes pay the double-high contradiction.** The G inequality \(J_0\ge2J_1\ge2J_j\) for \(j\ge1\), with \(h_S\le|U|\le4\), gives \(P(S<p),P(S<q)\ge1/3\). If both were unbalanced they would both be high. For each true exterior word, the real hole-zero \(R/S\) swap cancels the difference \(N(y<S)-N(y<R)\); at \(j\ge1\) the difference counts \(A_j=N(R<y<S,\ S\text{ in hole }j)\). The first outside name when \(h_S>0\) is one of \(p,q\); if \(h_S\ge3\) both have appeared by the third name because each chain has length at most two. Thus \(N(p<S)+N(q<S)\ge J_1+J_2+2J_3+2J_4\), with absent holes zero.

To see that the first two slots suffice, put \(d=(h_y-j+1)_+-\min(h_y,j)-1,\ m=\min(h_v,j)+1,\ m_y=\min(h_v,h_y,j)+1,\ t=(h_v-j+1)_+,\ t_y=\min(t,(h_y-j+1)_+)\). Directly restoring \(v,y\) gives
\[
 J_j-2A_j=18+8d+(5+3d)(m+t)-3m_y+3t_y .
\]
The three \(a,b,u\) orders give five \(y\)-before-\(R\) holes in sum; the eight early-\(v\) placements give eighteen. A middle \(v\) split is counted with \(-3m_y\), a late split with \(+3t_y\), as in the formula. At \(j=1\) the right side is at least 8. The sum for \(j=1,2\) is at least \(18,7,18,40\) in the four ranges \(h_y=0,1,2,\ge3\): in increasing \(h_v\) each pre-transition difference is \(5+3d-3[h_v<h_y]\), at \(h_v=j-1\) it is \(2(5+3d)\), and after that it is \(5+3d+3[h_v<h_y]\). The combined minimum is attained already at \(h_v=0\) in each range. Later holes use \(A_j\le J_j\). The result \(2(N(y<S)-N(y<R))\le N(p<S)+N(q<S)\) is weak on each word (both sides zero for \(h_S=0\)). Summing with original integer weights contradicts both outside high probabilities together with \(P(y<S)>2/3\) and \(P(y<R)<1/3\).

**Separate structured-finite exclusion with up to six misses.** Drop the short-chain hypothesis, retaining exactly two true minima \(p,q\) in \(U\), and \(|U|\le6\). This only rules out simultaneous \(P(v<R)<1/3,\ P(y<R)<1/3\), hence one remaining sign pattern, not closure of the two-layer selection. Use the true ideal/outer-pointer count on the 210 box vectors \((h_v,h_y,h_S)\in[0,4]\times[0,5]\times[0,6]\). It gives \(\min\delta(vR)=122,100,78,56,-69\) by \(h_v=0,\ldots,4\); all 19 negative boxes have \(h_v=4\), and the \(h_S=0\) minimum is 30. If \(v\) precedes both minima, each word either begins with a successor of \(v\) or has \(h_S=0\). If \(v\) precedes just \(p\), delete that true minimum and restore it to all legal positions: at most nine per fixed deleted word, since \(p\parallel S\). Where a negative occurs, four early positions give at least \(356\) against at most \(5\cdot69\) debt.

If neither minimum waits for \(v\), the true width-four five-antichain obstruction \(v,y,S,p,q\) forces one of them, say \(p\), to wait for \(y\). Delete \(p\); the remaining leading \(v\)-miss run \(k_v\) is at most three. Use \(\Phi=20\delta(vR)+\delta(yR)\): the 168 boxes with \(h_v\le3\) have minimum 1266. If \(k_v=3\), the first \(r\le4\) legal restorations have \(h_v=4\). With deleted-word \(y,S\) caps \(k_y,k_S\), position \(j=1,\ldots,r\) has \(h_y=\min(k_y,j-1)\) and \(h_S=k_S+[j\le k_S+1]\). The 144 groups \((r,k_y,k_S)\in[1,4]\times[0,5]^2\) have \(\sum\Phi\ge426\). Any later restorations have \(h_v\le3\). Each genuine deleted-word group is used once. Both finite sign domains carry this argument; the general double-high possibility with a longer private branch is not closed. There is no native-key transfer.

**Asymmetry check.** On the actual seven-head append \((47,47,303,959,1983,4031)\), the three true exterior orders each have 661 extensions; the third order \((8,9,7,10,11,12)\) cannot exchange 7 and 8 due to \(8<9\), leaving a genuine \(162\) difference between the two \(S\)-numerators. The original totals are \((Z,N(S<p),N(S<q),N(S<p,q))=(1983,867,705,624)\). With 303 replaced by 431 only the first two orders remain, giving \((1322,497,497,416)\). Neither the proof nor the broad obstruction relies on treating the two real minima as exchangeable.

#### NEON-D9-1218-P: exact two-carrier weights exclude the general double-high sign

Keep the seven-head hypotheses of N, \(R\) below all outsiders, \(U=\{o:S\parallel o\}\) the true exterior ideal, \(|U|\le6\), and exactly two real minima \(p,q\) in \(U\). Do **not** assume \(U\) is a union of shorter chains or prohibit cross edges. For a fixed real exterior word \(E\) let
\[
 G(E)=2(N(y<S\mid E)-N(y<R\mid E))-N(p<S\mid E)-N(q<S\mid E).
\]
The genuine hole-zero swap cancels the first difference there. At hole \(j\ge1\) the contribution is \(2A_j-(1+[j\ge r])J_j\) if the first exterior name is a minimum in \(U\), where \(r\) is the real position of the other minimum and \(A_j,J_j\) are from N. If the first name is outside \(U\), \(h_S=0\) and \(G(E)=0\). The verified result is \(\sum_E G(E)<0\), excluding the simultaneous four signs \(P(S<p),P(S<q),P(y<S)>2/3\), \(P(y<R)<1/3\). By itself this does not guarantee a pair in the two-name menu.

**Exact unit coverage of true words; finite sign count.** Delete \(p\) from the exterior and hold a genuine remaining word \(E'\) beginning with \(q\). Restore the true minimum \(p\) in every legal place (first \(L\) positions, \(2\le L\le9\), since \(p\parallel S\) uses at least one degree). Let the contributions of the first two restored words have weight \(1/2\) each, all subsequent ones weight 1; repeat symmetrically deleting \(q\). A word beginning with \(p,q\) or \(q,p\) occurs twice at half weight, a word beginning with only one of the two occurs exactly once at full weight, and a word beginning outside \(U\) has zero score. These weights only allocate each true word once; scores already carry its unnormalized original integer mass.

For reproducibility fix the true relations of \(v,y\) to restored \(p\), each \(<\) or incomparable. Let \(k_v,k_y,k_S\) be their respective first-successor cutoffs in \(E'\). With \(v<p\) or \(y<p\), the corresponding new cutoff is \(\min(k_i,j-1)\) in restored position \(j\); with \(i\parallel p\), it is \(k_i+[j\le k_i+1]\). The \(S\) cutoff uses the second expression and \(r=\max(2,j)\). The degree caps give \(5+4\) options for the \(v\) pair of relation/cap, \(6+5\) for \(y\), \(1\le k_S\le5\), and \(2\le L\le9\). Independently using a true head-ideal/outer-pointer count with the real \(S\) hole and an indicator of \(R<y<S\) gives
\[
 \max\Bigl(G(E_1)+G(E_2)+2\sum_{j=3}^L G(E_j)\Bigr)=-110
\]
over all \(9\cdot11\cdot5\cdot8=3960\) covering inputs. At least one genuine carrier exists, so the original sum is strict. The **3960** signs still carry this structured-finite inequality; the old J 150/210 and N 144 uses are not reduced. For a real third-hole control append \((47,47,303,815,1983,4031)\): the word \((8,9,10,7,11,12)\) has \(Z_E=766\), third-hole score \(+2\) but \(G(E)=-220\); the whole law has \(Z=3064\), sum \(-1340\). Appending \((47,47,175,303,1327)\) instead gives word \((8,10,11,7,9)\) with \(Z_E=779\), third-hole score \(-9\), \(G(E)=-251\), and whole \((7790,-4055)\). This separates a local hole deficit from the full true law.

**What the combined sign routes do and do not close.** With head unbalance, the N early-head argument still gives \(P(y<R)<1/3\), and its **separate finite** 210/144 exclusion then forces \(P(v<R)>2/3\); the \(J_0\) swap gives \(P(S<R)<1/3\). Extend N's score \(B=30N(y<S)+21N(S<R)-3N(v<R)-15Z\) from the real layers with \(h_S\) clipped at four. For a newly restored true hole \(j\ge5\), put \(T=N(S<y\mid S\text{ in hole }j)\) and \(V'=N(v<R\mid S\text{ in hole }j)\), both raw counts in that word. Its score is \(30(J_j-T)-3V'-15J_j\), since \(S<R\) is impossible there. By \(h_y\le5\), \(T\ne0\) only at \(j=h_y=5\); deleting \(y\) there leaves at most one after-\(S\) position and two different legal images before \(S\) (in the same hole and in the preceding exterior hole). Thus \(T\le J_j/3\) and the restored score is at least \(2J_j\). With \(v<R\) high and \(S<R\) low this forces \(y<S\) high; it does not make the N finite bridge to \(v<R\) paper.

The **two** low \(S\)-probabilities can independently be excluded. If \(h_S\le1\) this follows from \(J_0\ge2J_1\); if \(h_S\ge2\) and \(p,q\) are the true first two, width four forces \(\min(h_v,h_y)\le1\) and J's old per-word bound \(805/1129\) applies even with other relations in \(U\). Otherwise the second minimum is third or later, and the combined numerator is at least \(2J_0+J_1+J_2\); from \(h_S\le6\) and monotone \(J_j\), three times that count minus \(2Z_E\) is at least \(4J_0+J_1-7J_2\ge2J_1\). This is a new use of J's finite lower bound, not the unrelated simultaneous \(v<R,y<R\) low exclusion.

The general survivor is **one low and one high**. A useful exact subcase: let \(C=\sum_E J_0(E)\), and \(E_p\) be the additional \(S\)-before-\(q\) mass in words beginning with \(p\) (sum true \(S\) holes from 1 through \(\min(h_S,r_q-1)\)), with \(E_q\) symmetric. Then \(N(S<p)=C+E_q,\ N(S<q)=C+E_p\), and \(S<p\) low with \(S<q\) high implies \(E_p-2E_q>C\). If \(q\) has at most two true incomparable partners **in \(U\)**, at most two names may be passed by \(S\) before the true minimum \(q\) in such words. Thus \(E_p\le2\sum_{\mathrm{first}\ p}J_1\le C\), excluding this direction. If both minima satisfy this budget, both directions are excluded even with cross edges. The unrestricted asymmetric case is not closed. These are separate mechanism statements, with no native-grade transfer.

#### NEON-D9-1218-S: a real obstruction to the mixed two-name menu

Already in the same true seven-head domain, the two-name menu \((S,p),(S,q)\) **fails**. Take the full strict-predecessor masks
\[
 (0,0,1,1,3,7,7,47,175,431,943,1967,4095,63)
\]
in physical order \((a,b,u,v,y,R,S,q,q_1,q_2,q_3,q_4,w,p)\). The head is an ideal and all exterior labels wait for \(R\). The true missed set \(U\) is \(q<q_1<q_2<q_3<q_4\) plus the incomparable isolated \(p\); the only point outside the head and \(U\) is \(w>S,q_4\) with \(w\parallel p\). This is actual width four, D9, and has seven exterior words.

Counting full extensions gives \(Z=4430\), \(N(S\prec q)=1465<Z/3\), \(N(S\prec p)=3268>2Z/3\). The named head counts are \(N(y\prec S)=2963,\ N(v\prec R)=3100,\ N(y\prec R)=1454,\ N(S\prec R)=714\); all eleven incomparable head pairs miss the interval. In increasing physical index order the other seven numerators, for \(ab,bu,bv,uv,uy,vy,vS\), are \(3093,3028,3478,2959,3907,3451,3956\). The paired-carrier quantities in P are \(C=1428,E_p=37,E_q=1840\), with \(E_q-2E_p-C=338>0\); the low minimum \(q\) and high minimum \(p\) are **not** forced into the budget that would exclude this direction (the tested high minimum \(p\) has five true incomparable partners in \(U\)). The same complete law has a balanced pair \((y,q)\) of numerator \(2385\) (and also \((S,q_1),(S,q_2),(q_3,p),(q_4,p)\)). Only the designated menu is refuted, not the existence of a balanced pair.

The true model and original counts were independently checked. The two narrower finite positivity proposals in the NEON S return are not certified here. This control does not withdraw the 3960-sign double-high route or the existing J/N inputs and has no native grade effect.

##### Three independently reviewed fixed alternatives to the failed menu

Retain the same true seven-head, D9 and \(R\) truly below all exterior points. Alternatives (1) and (2) assume the eleven incomparable head pairs all fail, or just the original-law condition \(\Pr(y\prec R)<1/3\). Alternative (3) has a different hypothesis and needs no head failure.

**1. Every other exterior minimum waits for \(y\).** Let \(q\) be an actual exterior minimum with \(v<q\); assume \(y<m\) for every other actual exterior minimum \(m\). On each original word, \(y\prec q\) is exactly the event that \(y\) occurs before the first exterior name: if that name is not \(q\), it waits for \(y\). To evaluate the early-\(y\) mass, fix the named exterior order, the early/late status of \(v,S\), and their actual late placements when present. The four early front counts \((Z,N(y\prec R))\), in order both late, \(S\) early, \(v\) early, both early, are \((8,5),(22,13),(37,23),(124,73)\). These come by placing \(R,y\) on the three actual \(a,b,u\) orders \(abu,aub,bau\): with \(S\) late the totals are \(3,2,3\) and hit counts \(2,1,2\); with \(S\) early they are \(8,6,8\) and \(5,3,5\). Inserting early \(v\) gives \(5,5,4\) slots in the first case and \(6,6,5\) in the second. True late multipliers are kept. Forcing \(y\) early deletes only \(R\prec y\), so \(\Pr(y\prec R)\le5/8\) on the full law, and head failure puts it below \(1/3\). The least early ratio is \(73/124\), giving \(\Pr(y\prec q)<124/219\).

For the lower bound, if \(q\) is the first exterior name, \(v\) is early. With true cutoffs \(h=h_y\le5,\ s=h_S\le6\), the complete counts are \(Z=124+28h+37s+11(hs+\min(h,s))\), \(N(y\prec q)=124+37s\). Both true orders are counted in a common \(y,S\) hole. Maximize the denominator at \(h=5\); on \(s\le5\), \((124+37s)/(264+103s)\) decreases to \(309/779\), and \(s=6\) gives the larger \(346/871\). On other first names the conditional probability is 1. Mixing by the actual counts proves \(\Pr(y\prec q)\in[309/779,124/219)\). Tail \((47,175,431,943,1967,4095)\), with \(q\) the first appended name, has true width four, degree nine, and \((Z,N(y\prec q),N(y\prec R))=(779,309,188)\). The preceding 14-point menu countercontrol satisfies this structural entrance and indeed has \(N(y\prec q)=2385\) of 4430.

**2. A genuine pair of exterior-word prefixes.** Instead let exactly \(p,q\) be exterior minima, with \(q\) below every other exterior point except \(p\). Both truly wait for \(v\) and are incomparable with \(y,S\). A real \(p\)-first exterior word must begin \(p,q\), and switching to \(q,p\) is a reversible move preserving \(h_y,h_S\ge2\); keep the genuine unpaired \(q\)-first words. For \(s=h_S\), each word has \(N(y\prec R)=73+23s\), and a \(q\)-first word has \(N(y\prec q)=124+37s\). In the \(p,q\) word the extra \(y\) hole after \(p\) adds \(28+11(s+1)\) (including both legal same-hole orders with \(S\)), giving \(163+48s\). The paired ratio of the two raw numerators is \((287+85s)/(146+46s)\le457/238\) for \(s\ge2\); unpaired first-\(q\) words have ratio at most \(124/73\). The early-\(y\) lower bound from the four-term count above applies to each actual word since \(v\) is early, and every early \(y\) precedes \(q\). The exact original sum thus gives \(\Pr(y\prec q)\in[309/779,457/714)\). Tail \((47,47,495,1007)\), first two appended names \(p,q\), is true width four, degree eight, and attains the paired ratio with \((840,457,238)\) in the same count order. This is not the previous 14-point model's entrance, since its \(p\) waits for \(y\).

**3. Follow the low comparison one step up a real chain.** Let \(U=\{o\text{ exterior}:o\parallel S\}\), and \(q<q_1\) in \(U\), with at most one other element of \(U\) not truly above \(q_1\). No extremality condition on \(q\) is needed. Fix \(E\), let \(x=h_v,y'=h_y\), and put \(J_j=0\) on illegal \(S\)-holes. The early count is \(J_0=124+22x+28y'+6(xy'+\min(x,y'))\). At a real \(j\ge1\) it is \(37+8X+11Y+3(XY+\min(X,Y))\) with \(X=x+[j\le x],Y=y'+[j\le y']\); the split of a hole by \(S\) counts the actual orders. The early count is twice this latter polynomial at \(X=x+1,Y=y'+1\), hence \(J_0\ge2J_1\ge2J_j\). Since \(q_1\) has exterior rank at least two and \(h_S\le |U|\le6\), the per-word lower ratio is at least \((J_0+J_1)/(J_0+6J_1)\ge3/8\). The additional holes from \(S\prec q\) to \(S\prec q_1\) come after \(q\) and before \(q_1\), and in a legal \(S\)-prefix all names belong to \(U\). This includes at most the gap immediately after \(q\) and one further gap. Their mass is at most \(2J_1\le J_0\le N_E(S\prec q)\). Therefore \(\Pr(S\prec q)<1/3\) gives \(\Pr(S\prec q_1)\in[3/8,2/3)\) under the original law. Tail \((39,167,423,935,1967,4031)\), first two exterior names \(q<q_1\), is true width four D9 and gives \((Z,N(S\prec q),N(S\prec q_1))=(1903,496,744)\).

**4. Two second releases, with at most one private later point.** Keep the same head, D9 and \(R\) below the entire exterior. The ideal \(U\) has exactly two real minima \(p,q\), both truly above \(v\). The remaining \(B=U\setminus\{p,q\}\) has exactly two true minima \(q_1,q_2\), necessarily incomparable, both truly above \(q\); they may also wait for \(p\). All remaining names in \(B\) wait for both \(q_1,q_2\), except possibly one real \(d\) waiting for just one of them. No additional equality of true predecessor sets is needed. If \(\Pr(S\prec q)<1/3\), at least one of the fixed pairs \((S,q_1),(S,q_2)\) has probability in \([3/8,1043/1584)\).

On any genuine positive \(S\)-hole the first exterior name belongs to \(U\), hence is \(p\) or \(q\) and has already released \(v\). With \(y'=h_y\le5\), the formulas in (3) give \(J_0=124+28y'\) and \(J_j=37+11(y'+[j\le y'])\); thus \(J_j/J_0\le103/264\), including \(y'=0\) directly. The lower \(3/8\) holds for both gates as they follow \(q\). If every later name waits for both gates, the added genuine holes after \(q\) and before the two gates number at most 2 and 3 (count \(q,p\) and, only for the later gate, the other gate; a successor of \(S\) cuts off real holes). So the two increments over \(N_E(S\prec q)\) sum to at most \(5(103/264)J_0\).

With just one private \(d\), six additional holes require the actual first four exterior names \(q,p,q_i,d\), for the gate \(q_i\) that \(d\) waits for. On each such word pair it bijectively with the actual word obtained by switching its two truly minimal names to \(p,q\); that image has at most four added holes, and is not itself a six-hole word. Write \(A,B_0\) for their two \(J_0\) counts and \(W\) for the image's real first-hole \(J_1\), so their \(S\prec q\) masses are \(A\) and \(B_0+W\). The actual cutoffs need not agree. Since \(A\le264<124+5\cdot37\le B_0+5W\),
\[
 6A+4B_0\le5(A+B_0+W).
\]
After applying the common \(103/264\) factor, the paired extra mass is no larger than \(5(103/264)\) times their joint \(S\prec q\) mass. All unpaired words have at most five added holes. Therefore the full original average of the two \(S\)-before-gate probabilities is at most \((1+\tfrac52\cdot103/264)\Pr(S\prec q)<1043/1584\). No equality of per-word normalizers or uniform reweighting of true words was used.

Two true width-four D9 calibrations, with masks appended to the above head and entries \((Z,N(S\prec q),N(S\prec q_1),N(S\prec q_2))\), are \((63,47,303,303,1839,3887)\) in order \(p,q,q_1,q_2,t_1,t_2\), giving \((7302,2402,3872,3872)\), and \((47,175,175,431,1967,4095,63)\) in order \(q,q_1,q_2,d,e,w,p\), giving \((13290,4395,6767,7953)\). In the second \(w\) is outside \(U\), and the true switched words have different \(y\) cutoffs (1 and 0). The argument just given needs at most one private point; the next refinement covers the remaining two-gate shapes.

**All real two-gate continuations.** Keep the two actual minima \(q_1,q_2\) of \(B\), but now allow any relation of the at most two later \(B\)-points. Every such point is truly above at least one gate because the gates are the only minimal names of \(B\). A point is private if it waits for exactly one gate. If the two later names are not private to the same gate, keep weights \(1/2,1/2\). If both are private to one gate, assign in the **whole poset** weights \(3/4\) to that gate, \(1/4\) to the other.

Delete \(p\) just for counting the potential extra holes beyond \(q\) in a fixed actual word. All of \(B\) must follow \(q\). In the equally weighted case the first gate has position 1 in the \(B\)-projection and the other at most 3: two names before the other gate would have to be private to the first. The mean potential extra count after \(q\) is at most 2. In the same-side case, if the heavy gate comes first the corresponding positions are 1 and at most 4; if the light gate is first, the heavy gate is second. Both weighted counts are at most \(7/4\). Real cutoffs only remove holes from these potential counts. Restoring \(p\) can add the weight of one gate (at most \(1/2\) or \(3/4\)); it can precede both gates after \(q\) while still adding legal holes only if the actual word begins \(q,p\). Pair every such prefix with the unique original \(p,q\) prefix on its same true remaining word. The two potential weighted extras in such a pair are bounded by 3 and 2 (in the same-side case by \(11/4,7/4\)), and the unpaired cap is \(5/2\). The same inequality \(6A+4B_0\le5(A+B_0+W)\), with each word's own \(J_0\) and the image's actual \(J_1\), then gives a \(5/2\) weighted extra-hole bound at factor \(103/264\) on the original \(S\prec q\) mass. Thus at least one fixed gate still lies in \([3/8,1043/1584)\).

For two private points on the same side, the tails \((47,175,175,431,1455,4095,63)\) and \((47,175,175,431,431,4095,63)\) (same name order as the preceding private-point calibration) give a true chain and true incomparable pair of private points, respectively. Their widths are four and five, both D9, and \((Z,N(S\prec q),N(S\prec q_1),N(S\prec q_2))\) are \((17720,5860,8825,11790)\), \((35440,11720,17650,23580)\). The first assigns weight \(3/4\) to \(q_1\). This refinement includes the preceding single-private case and does not enter a \(B\) with three true minimal names.

**5. Exactly three real second gates.** Keep \(p,q\) the only two true minima of \(U\) and \(v<p,q\), but let \(B=U\setminus\{p,q\}\) have three real minimal gates \(q_i\), each truly above \(q\). If \(B\) consists only of these gates, \(h_S\le5\), so the same positive-hole estimate yields \(\Pr(S\prec q)\ge264/(264+5\cdot103)=264/779>1/3\). Otherwise there is exactly one remaining name \(d\). According as \(d\) truly waits for one, two, or three gates, fix weights \(1/2\) on its sole ancestor and \(1/4\) on each remaining gate; \(3/8\) on each of its two ancestors and \(1/4\) on the other; or \(1/3\) on every gate. The weights are fixed by the poset for the entire law. They give \(\sum_i w_i N(S\prec q_i)\le2N(S\prec q)\), using the following true-hole proof.

Delete \(p\) from the genuine exterior word and hold its complete actual remainder. If its first name is not \(q\), all \(S\)-events in question occur automatically in every restoration: either the first name not in \(U\) already cuts off \(S\), or it follows a restored \(p\) but still precedes \(q\). A member of \(B\) cannot precede \(q\). In the remaining carriers the true \(p\)-positions \(j=1,\ldots,L\) are an initial interval (the first true \(p\)-successor gives the end). Write \(r_i\) for the gate positions after \(q\) in the \(U\)-projection with \(p\) removed, \(b=\sum_iw_i r_i\), and \(t_j=\sum_i w_i[r_i\ge j-1]\) for \(j\ge2\). By the gate ancestor weights, \(b\le9/4\): with one ancestor, count where that gate occurs in the sequence subject to preceding \(d\); with two, the three positions of the nonancestor give \(17/8,2,17/8\) as upper bounds, and with three \(b=2\). Also \(t_2=1,\ t_3\le3/4,\ t_4\le1/2,\ t_5\le1/4,\ t_j=0\) after that. These are upper counts of extra **real** holes, since a first true \(S\)-successor can only cut them short. At \(j=1\), the \(S\prec q\) count is \(Q=J_0+J_1\) and the weighted gain over \(Q\) is at most \(bJ_1\); at \(j\ge2\) it is \(Q=J_0\) and the gain is at most \((b+t_j)J_1\).

If \(p\parallel y\), the actual \(J_1\)'s are nonincreasing along these restores: moving a true \(y\)-incomparable exterior name later can only bring the first \(y\)-successor earlier in exterior-gap number. With \(c=264/103-9/4=129/412\), subtract the weighted gain from \(Q\), using the bound on \(J_1/J_0\) from (4). The resulting coefficient lower bounds for \(J_{1,j}\) are \(c+1\) at \(j=1\) and \(c-t_j\) thereafter. Their successive prefix sums are at least \(1+c,2c,78/412,1/412\), and never drop after the fourth. Summation by parts proves nonnegative total on this actual carrier. This argument also applies when \(h_y\) is identically zero.

If \(y<p\), let \(k\) be the \(y\) cutoff in the fixed reduced exterior word, so \(h_y=\min(k,j-1)\). For \(k\ge1\), at \(j=1\) the reserve is at least \(161-37b\). At \(j=2\) the actual first two names are \(q,p\); the first positive \(S\)-hole has mass 59, but each further real hole has mass 48, **eleven fewer** since \(h_y=1\). This gives reserve \(152-59-48b\) and the first two total at least \(251/4\). At \(j=3\) use \(b+t_j\le3,\ h_y\le2\) to lose at most 30; at \(j=4\), \(b+t_j\le11/4,\ h_y\le3\) to lose at most \(59/4\); all subsequent reserves are positive by \(b+t_j\le5/2\). Thus every actual prefix sums to at least 18 once both possible debts are included; a carrier ending after the first restore is already positive. No opposite \(p<y\) is possible because the head is a true ideal. Summing with original word counts proves the weighted assertion and, if \(\Pr(S\prec q)<1/3\), at least one of the three real comparisons has probability below \(2/3\). Each is at least \(3/8\) from its true exterior rank and the original \(J_0\ge2J_1\) bound.

The actual tail \((47,63,175,175,175,687)\) in order \(q,p,q_1,q_2,q_3,d\) is width five D9 and gives \((Z,N(S\prec q),N(S\prec q_1),N(S\prec q_2),N(S\prec q_3))=(43812,14412,24212,29112,29112)\). Adjoining the absolute mask 7935 preserves true width five and D9 and changes the counts to \((53160,17580,29440,35370,35370)\); now all eleven head pairs fail. This is a true use of the three-gate result, not an extra assumption in its proof.

**Independent width-four exclusion of this three-gate entrance.** If the entire model has width at most four, \(\Pr(S\prec q)\ge1/3\) already, irrespective of the gate weights. Words with \(h_S\le5\) have the stronger \(264/779\) bound. For \(h_S=6\), all six \(U\)-names precede the true ordinary tail \(\tau\); fix \(\tau\) and the named \(q+B\) projection with \(p\) deleted. Restore \(p\) in the whole initial segment of real gaps \(j=1,\ldots,L\) in that \(U\)-block. At least one gate must wait for \(p\), and at least one for \(y\), by the potential five-antichains with \(S\) and the three gates. If \(p\parallel y\), at least two distinct gates lie above \(p\) or \(y\): otherwise the two missing gates with \(S,p,y\) would be a five-antichain. In each real restore \(Z=346+105h_y\), \(Q=N(S\prec q)\) has base \(J_0=124+28h_y\) and, for first \(p\), adds \(J_1\). Thus the price \(3Q-Z\) has base \(26-21h_y\), with \(3J_1\) added at \(j=1\) when \(p\) is first. Every carrier starts with \(p,q\) there, because all \(B\) waits for \(q\).

If \(y<p\), then \(h_y=\min(k,j-1)\) with \(k\) the actual deletion cutoff. The price along the at most five positions is bounded below by \(137,5,-16,-37,-58\), whose least prefix sum is 31. If \(p\parallel y\), \(h_y=k+[j\le k+1]\). For \(k=0,1,2,3\), the actual price lists up to position 5 are
\[
 (182,26,26,26,26),\quad (194,-16,5,5,5),\quad
 (206,-37,-37,-16,-16),\quad(218,-58,-58,-58,-37);
\]
every initial segment is positive. At \(k=4\) the unique first gate waiting for \(y\) must be last in \(B\). A different gate waits for \(p\); consequently \(L\le4\). The only debt is \(L=4\), with \(230,-79,-79,-79\) giving \(-7\). Its real \(B\)-order must be \((C_*,d,A_*,Y_*)\), where \(A_*\) waits for \(p\), \(Y_*\) for \(y\), and \(d\) waits for just \(C_*\). Swap the last two true incomparable gates in the **same** deleted-\(p\) word and keep \(\tau\) untouched. The new cutoff has \(k'=3\), \(L'=4\) if \(Y_*\) also waits for \(p\) and 5 otherwise; its true reserve is 44 or 7, paying the deficit. This recipient is unique by swapping its last two gates back and belongs to a disjoint \(k=3\) class. No negative group borrows twice.

For width-four D9 tail \((47,47,431,191,175,2223)\) in order \((q,p,A_*,Y_*,C_*,d)\), the whole law has \((Z,N(S\prec q))=(28392,9942)\), yet the two actual \(q,B\) carrier totals are \(-7,+7\). The first has original \((Z,Q)=(871,367),(871,264)\) three more times; the second has \((766,328),(766,236)\) three more times and \((661,208)\). Adding just \(p<Y_*\) changes 191 to 447 and gives whole \((23357,8282)\) and the same deficit with the first four donor layers, now \(+44\). This validates the true pairing and its equality boundary, not individual nonnegativity before pairing. The width-four exclusion is separate from the width-independent weighted statement under \(\Pr(S\prec q)<1/3\).

**6. A minimal name with two true incomparable peers.** On the same true seven-head, \(R\) below all exterior names and D9, let \(U\) again be the true exterior ideal missing \(S\). Assume every true minimum of \(U\) waits for \(v\), and \(q\in\min U\) has **exactly two incomparable names in \(U\)**, without a restriction on their mutual order. Then
\[
 \Pr(S\prec q)\ \ge\ \frac13+\frac{2}{13065},
 \qquad
 \Pr(S\prec q)\ \le\ \frac{235}{132}\Pr(S\prec p)
 \quad\text{for every exterior }p .
\]

If \(h_S\le5\), the lower bound follows already from \(264/779\) as in (5): every positive \(S\) hole forces the first exterior name in \(U\) and thus \(v\) early. For \(h_S=6\), all six of \(U\) form the actual complete prefix of the exterior word before its ordinary suffix. Delete the two true incomparable names of \(q\), holding fixed their actual relative order (whether forced or one of two), the full true suffix, and the remaining four-name \(U\)-projection. That projection starts with \(q\), which is below the other three; none of those three can precede either removed name since \(q\) misses them. Their recoveries are two weakly increasing slots \(0\le i\le j\le b\le4\), with \(i\le a\le b\) after clipping its actual last slot to \(b\). Equal slots use only the fixed named order. The three actual numbers of recoveries with \(q\) at exterior ranks \(3,2,1\) are \(1,b,ab-\binom a2\), respectively, with the last at most \(b(b+1)/2\le5b/2\). These count \(q\)'s real placements before the initial ordinary suffix; other words were already in the \(h_S\le5\) part.

On each restored outer word \(Z=346+105h_y\le871\). The score \(3N(S\prec q)-Z\) at these ranks has respective lower bounds \(248,137,-79\) from the positive-hole formulas: start with \(26-21h_y\), add the first \(J_1\) at rank two and \(J_1+J_2\) at rank three, all with coefficient 3. The true deleted group thus pays at least \(248+137b-79(5b/2)\ge6\); it has at most \(\binom62=15\) restorations of exterior order and at most \(15\cdot871=13065\) full extensions. Recombining with the actual original weights proves the uniform margin. For the opposite comparison, only the two real misses can occur in a legal \(S\)-prefix before \(q\), so per exterior word \(N_E(S\prec q)\le J_0+2J_1\le(235/132)J_0\); \(J_0\le N_E(S\prec p)\) holds for any exterior \(p\). This proves the second bound without assuming equal exterior laws. In particular neither orientation of strict one-low/one-high is possible with this \(q\), but this argument alone does not rule out both being high.

True width-four D9 tails \((47,63,63,175,1199,3247)\) and \((47,63,319,175,1199,3247)\) have \(q\) the first appended name; its two missed names are respectively incomparable and chained. In order \((Z,N(S\prec q),N(S\prec x_1),N(S\prec x_2))\) for the next two appended names, the exact counts are \((14580,5284,9540,9540)\) and \((7290,2642,3930,5610)\).

**At least two peers: a joint proof by monotone retention.** In (6), keep the hypothesis that every true minimum of \(U\) waits for \(v\), but allow any \(k=|I_q|\ge2\), where \(I_q=\{x\in U:x\parallel q\}\). The same lower bound \(1/3+2/13065\) holds, and for \(k\ge3\) it improves to \(264/779\). The reverse comparison \(235/132\) above does **not** extend by this argument beyond two peers.

For \(h_S\le5\) use the old per-word \(264/779\) bound. Otherwise fix the actual ordinary suffix \(\tau\) and the true named orders of \(I_q\) and \(C_q=U\setminus I_q\); the latter begins with \(q\). The missed set \(I_q\) is a true ideal of \(U\): a predecessor of one of its names cannot follow \(q\). Thus the only cross edges go from \(I_q\) to \(C_q\). A colour shuffle is truly legal just when the number of \(I_q\) slots before each \(C_q\) name meets the threshold given by that name's last \(I_q\) predecessor in the fixed true inner order. Write \(a\) for the number of \(I_q\) names before \(q\), and \(f_a\) for the fraction of **bare, unconstrained** shuffles at that value satisfying the true thresholds.

The \(f_a\)'s are nondecreasing. From a uniform bare shuffle at level \(a<k\), mark one of its \(k-a\) specific \(I_q\) slots after \(q\), remove that slot, put a new \(I_q\) slot just before \(q\), and restore all \(I_q\) names in their original fixed inner order. Each output has \(5-a\) marked inverses, inserting the marked slot in any gap of the shorter suffix (even adjacent equal-colour positions count as distinct markings). Thus the output is uniform at level \(a+1\). The number of \(I_q\) slots before every \(C_q\) name only increases or stays the same, so real threshold satisfaction cannot be lost.

On an actual outer word set \(h=h_y\le5\). The original score \(3N(S\prec q)-Z=26+111a+(33a-21)h+33\min(a,h)\) is at least \(g(a)=26+111a-105[a=0]\). The same-direction covariance of \(g\) and \(f_a\) under bare shuffle weights gives a mean original score per retained exterior word at least the bare \(\mathbb E g\); this averages unnormalized **scores**, not the normalized \(S\)-probabilities. The bare law is the uniform weak composition of \(k\) into the \(7-k\) gaps around the \(C_q\) names. Hence \(\mathbb E a=k/(7-k)\), \(\Pr(a=0)=(6-k)/6\), and the bare means for \(k=2,3,4,5\) are \(2/5,227/4,139,286\). Each actual word has \(Z\le871\); dividing these score reserves by \(3\cdot871\) and mixing the original weights gives the asserted lower bounds, including \(264/779\) when \(k\ge3\).

True width-four D9 tails \((47,175,431,47,1071,3135),(47,175,47,559,1583,3647),(47,47,303,815,1839,3903)\) give \(k=3,4,5\), with \(q\) first appended and \((Z,N(S\prec q))=(15845,6185),(12435,5687),(5121,3035)\). A nontrivial cross-edge calibration is \((47,47,303,831,943,2991)\) in order \((q,i_1,i_2,i_3,c_2,c_3)\), with \((Z,N(S\prec q))=(7450,3331)\). Both inner orders are chains; the true condition before \(c_2\) is at least two \(I_q\) names, giving bare counts \((10,6,3,1)\) and retained counts \((3,3,3,1)\) by \(a=0,1,2,3\). These are tests of real thresholds, not new catalogue counts.

These are signed paper subdomains for **new comparisons**, not a restoration of the two failed candidates. They neither use nor withdraw S's proposed finite certificates, P's 3960 carrier checks, or any native ledger row.

### W5 cid67/r1,r4: true first release and global, not fiberwise, minority

At the time of this calibration, one W5 F key with two original aliases (`two_chain`, phase 0/mode 0, frozen `length_two_certificates.json`, zero-based record 66); keep it separate from the already P r2 score. The true complete physical head \((a,b,u,v,c,R,S,T)\) has \((0,0,1,1,2,3,13,13)\), and the actual references are r1 `01234576`, colex `[[3,2],[9,1],[15,1],[16,2]]`, and r4 `01234567`, colex `[[3,2],[9,1],[12,1],[16,2]]`. The exact original score is \(2\delta(vu)+\delta(Rc)+\delta(XR)+2\delta(YX)\), with \((X,Y)=(T,S)\) for r1 and \((S,T)\) for r4. The [W5 grade receipt](https://github.com/YinzhuCheng/one-third-two-thirds/blob/c40331ac77c4fbc85c4a721eb71e41ee4e3c8b02/research/d9/D9_W5_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L173-L176) records that previous structured-finite classification; the complete paper replacement appears below.

The true entrance has sole minima \(a,b\), \(P\setminus\uparrow a=\{b,c\}\), \(D(c)=\{b\}\), and original \(\Pr(b\prec a)<1/3\). Delete the real minimal \(b\) and hold any complete retained word. Let \(K\) be the one-based position of its first **actual** \(b\)-successor, so there are exactly \(K\) true recoveries. Every retained word starts \(a\) or \(c,a\), and exactly its first hole gives \(b\prec a\). Hence \(N(ba)=Z_0\), the number of retained words, and strict original minority is exactly \(\mathbb E_{-b}K>3\) on the uniform whole deleted law. The original score reassembles as
\[
\sum_{\text{true retained words}}K\,s,\qquad
s=6[vu]+3[Rc]+3[XR]+6[YX]-6.
\]
No comparison in \(s\) involves \(b\). If all exterior labels are kept in a fixed true exterior order during this deletion, the same recovery identity holds but not necessarily the strict-minority inequality. The original mean rank has \(h_b>h_a\): the difference is at least 1 on \(a\)-first words and at least \(-2\) on \(b\)-first words since \(a\) has rank at most 3. This does not identify the entire mean-rank reference with the native one.

The marker \(c\) has six true incomparable head labels, and any exterior point missing \(b\) also misses \(c\). Thus D9 allows at most three such exterior labels; \(b\) uses five internal misses, so \(K\le9\). There are always true first releases \(c,R\), but as many as three additional possibilities: a new minimal member of \(U(b)\) cannot wait for \(c\) and spends one of those three \(c\)-misses. It is not legitimate to replace the first actual release by \(\min(f_{-b}(c),f_{-b}(R))\).

Three complete controls use the same head \(H\):
1. Append \((77,333,847)\), retaining \(S<X_1<X_2<F\) in the tail and \(b<F\), with no other independent new relations. The canonical \(K_c\) holds the prescribed head: swapping \(S,T\) lifts the first new mask 77 to 141. The deleted word \((a,u,v,S,X_1,X_2,F,R,T,c)\) has \(K=7\), but the displayed two-release minimum equals 8. The true full counts are \((Z,N(ba),Q_{r4},Q_{r1})=(3168,800,5808,14772)\). For example \(Z_0=2\cdot5\cdot8\cdot10=800\) by successively placing the \(u,v\) order, \(T\), \(R\), then \(c\). Before inserting \(c\), let \(J\) be the earlier true rank of \(F,R\); the \(c\)-insertions give a total \(J(21-J)/2\) for the \(b\)-holes. This gives \(3168\). The model has width four and degree nine; adjoining a common five-point maximal antichain makes its width exactly five, multiplies all counts by \(5!\), and preserves its original pair probabilities and releases.
2. Append \((77,27,333)\). The whole law has \((Z,N(ba))=(7088,2224)\), strictly below one third. On the fixed actual exterior word \((9,8,10)\) the counts instead are \((2552,948)\), above one third. The other two exterior words \((8,9,10),(8,10,9)\) give \((1968,584),(2568,692)\). These three true weights sum to the original counts.
3. Append \((77,27,333,863)\). The whole counts \((Z,N(ba),Q_{r4})=(15368,4966,18948)\) are consistent with the true minority and positive original bank. The actual word \((8,9,10,11)\) has 2598 restorations of score \(2964\), but its genuine \(K=1\) slice has 108 restorations and score \(-6\). The needed payment can extend beyond a first-release slice. This is not a full-bank failure.

Neither control nor partial bridge consumes another native key or transfers the other paper's whole classification.

### W5 cid67/r1,r4: a separate complete original-price proof with real \(K\)-weights (structured finite)

Use exactly the two original aliases and the \(Q=2\delta(vu)+\delta(Rc)+\delta(XR)+2\delta(YX)\) price above; \(X,Y=(T,S)\) for r1 and \((S,T)\) for r4. The frozen native key, masks, original colex and independent grade receipt are unchanged. What follows proves \(Q\ge393\) **per complete true exterior word** with the stated native entrance. It is a new sufficient F route for the existing key, not retirement of the earlier mixed-grade evidence or removal of any already paper-covered alias.

**True source gate and reduced cutoffs.** An exterior point must wait for \(c\), \(R\), or both \(u,v\). Otherwise take a true exterior-minimal violator: its exterior ancestors would also violate the gate, so there are none. It cannot wait for \(X,Y\), which wait for both leaves. Its complete mask is at most 11 and it belongs to \(K_c=P\setminus U(c)\); after the first four true names it is ready, strictly before the first 13, still so if its code ties with the intervening \(R\). This contradicts canonical lexicographic minimality. The core is the actual lower ideal, and \(P\setminus\uparrow a=\{b,c\}\) with inclusive \(\uparrow a\). The cutoff vector \((B,U,V,C,R_0,x,y)=(h_b,h_u,h_v,h_c,h_R,h_X,h_Y)\) therefore satisfies
\[
0\le B\le C\le3,\quad B\le R_0\le4,\quad
0\le U,V\le\min(x,y)\le\max(x,y)\le5,\quad
C=0\ \text{or}\ R_0=0\ \text{or}\ U=V=0.
\]
The caps come from intrinsic misses and the other inequalities from genuine predecessor containment; the disjunction is the first exterior label's true gate.

Restore \(b\) with its actual first successor \(K\) exactly as above. The comparison prices prior to subtracting 6 in the retained word are \(6[vu]+3[Rc]+3[XR]+6[YX]\). We can reduce to \(U\le V,\ x\le y\) without increasing the worst-case price. For the leaves or for the two children, compare two cutoff models on the same ordered exterior, not two claimed native reclassifications. Words in the two short windows admit both orders, and the swap cancels the marked comparison difference there. In the remaining words the long-window label must occur after the short one. Giving the long window to \(v\) costs the \(vu\) hit; giving it to \(Y\) costs the \(YX\) hit (6) and can gain at most 3 on \(XR\). The swaps keep \(c,R\) and the outer positions unchanged, hence keep the true identity of the first \(b\)-release and its rank \(K\). This pays with the genuine weighted words and does not impose conditional minority.

**Fixed-word exact recurrence.** After removing \(b\), the internal seven-label masks of \((a,u,v,c,R,X,Y)\) are \((0,1,1,0,1,7,7)\). Let \(n=\max(B,U,V,C,R_0,x,y)\). Only the first \(n\) labels of the fixed exterior need to be counted: any suffix beyond \(n\) is forced late relative to all heads **in this fixed word's completions**, not necessarily above those heads in the original order. If a true cutoff is the terminal \(h_i=N\) of an \(N\)-label exterior there is nothing to trim. The real first release cannot get lost: \(c,R\) already furnish releases and any exterior release is an exterior index whose one-based number exceeds \(B\).

Use states \((I,j,k)\), for the issued internal ideal, the number of already issued exterior labels and the recorded true first release rank (0 if not yet issued). Each legal head extension respects its genuine internal predecessor mask and its actual cap \(j\le h_i\); each next exterior step requires \(a\) and every retained head whose \(h_i\le j\). Adding \(c,R\), or the \((j+1)\)-th outer point when \(j+1>B\), changes \(k=0\) to \(|I|+j+1\). For every edge, add its price \(\omega\in\{0,\ldots,18\}\), the sum of weights of comparisons whose second endpoint is newly issued and whose first endpoint is present. Carry the path count \(N\) and total hit weight \(A\) by \((N,A)\mapsto(N,A+\omega N)\), adding arrivals. At the end recover \(k(A-6N)\) into the first \(K=1\) component (equivalently the word begins with \(c\)) or the remaining component. No same-hole order is discarded. An independent computation uses full real ideals instead of the head/outer-pointer compression and puts the multiplier on the exact edge first hitting the release set \(c,R,\{j+1>B\}\).

The input count after the two monotonic reductions is **1680**, with disjoint rows:
\[
\begin{array}{l|r|rr|r|r}
&\#&\min Q_1&\min Q_{\ge2}&\text{sum of separate minima}&\min(Q_1+Q_{\ge2})\\\hline
C=R_0=0&126&-408&726&318&600\\
C=0<R_0&504&-792&804&12&393\\
R_0=0<C&378&-408&1248&840&1176\\
B=0,\ C,R_0>0&252&-108&1854&1746&1854\\
B>0&420&-108&1890&1782&1920 .
\end{array}
\]
The 504-input row's first minimum occurs at \((0,1,4,0,2,4,5)\); \((0,0,2,0,1,2,5)\) gives its later minimum and total least 393. The separate minimum sum 12 is a safe uniform envelope, not the minimum of the original total. Nor is the compression domain's least total asserted to be sharp over actual posets. The finite sign tests were load-bearing for this historical route, even though the genuine release lifts identify a single joint statistic. The complete paper replacement below no longer uses those tests for this key.

**A limitation of smaller retained data.** In the actual width-five, degree-eight model with tail \((15,351,415,2047)\) on the same head, the whole \((Z,N(ba))=(6040,1912)\). The two genuine exterior words \((8,9,10,11)\) and \((8,10,9,11)\) have the same first and last labels and same complete \(K\)-distribution; each has \((Z_{\cal E},N_{\cal E}(ba))=(3020,956)\). But \((Q_{\rm r4},Q_{\rm r1})\) changes from \((6330,9438)\) to \((9438,6330)\) when the children's first actual exterior successors switch. Thus even knowing the full \(K\)-distribution and both exterior endpoints does not read which fixed price is greater. In the same model the retained words \((a,u,v,c,R,S,T,8,9,10,11)\), \((a,v,u,c,S,R,T,8,9,10,11)\) have identical first-release label \(c\), \(K=4\), and last head \(T\), but their r4 single-word scores are \(-6,3\). Finally, in the actual tail \((77,27,333,863)\), r4 in the fixed group \((8,9,10,11)\) has successive weighted \(K\)-scores \((-6,132,234,360,870,828,546)\), and the \(c\)-first component itself has \((-6,-12,54,168,330,360,336)\). These true controls explain why the proof must keep the real cross-layer integer payment. No original-key net change follows.

## Two real private leaves: fixed comparison branches at the last support 11 or 15

**Separate geometric theorem, not a native-grade transfer.** Use a genuine lower ideal \(H=(a,b,u,v,c,d,R,S)\) with complete predecessor masks \((0,0,1,1,2,2,7,m)\), \(m\in\{11,15\}\). Every exterior point really waits for \(a\), all true incomparable degrees are at most nine, and the full width is at most five. Thus \(c,d\) are genuinely distinct private successors of \(b\), and \(\{c,d,R,S\}\) is a true four-antichain. Put \(Z=\#\mathrm{LE}(P)\), \(\delta(xy)=3N(x\prec y)-Z\), \(G=\delta(ba),\ V=\delta(vu),\ C_R=\delta(Rc)+\delta(Rd),\ F=\delta(SR),\ F_{\rm rev}=Z-F=\delta(RS)\). These are fixed named comparisons and the original full law.

The old SMALL fork source is the real \(\texttt{bst}\) header \((0,1,1)\), with its two complete opposite orientations and original terms \(\bigl[[-1,0,2],[1,2,1]\bigr]\) and \(\bigl[[-1,0,2],[2,1,1]\bigr]\). Both already have their independent **P** route in W4 and W5, using the same fixed comparison on the two fork leaves. See the [original comparison](https://github.com/YinzhuCheng/one-third-two-thirds/blob/4738456acf9f6391abd80ba98b5f34fd010b296f/research/d9/D9_W4_SMALL_EIGHT_FIXED_SOURCE_PAPER_2026-12-13.md#L3-L45), [W4 acceptance](https://github.com/YinzhuCheng/one-third-two-thirds/blob/4738456acf9f6391abd80ba98b5f34fd010b296f/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L68-L78) and [W5 transfer](https://github.com/YinzhuCheng/one-third-two-thirds/blob/4738456acf9f6391abd80ba98b5f34fd010b296f/research/d9/D9_W5_WIDTH_FREE_TWO_CHAIN_RETURN_TRANSFER_2026-12-13.md#L32-L38). The new prices address other named directions; they are not the old original scores and do not replace or demote that proof.

### Width four: a paper exit on \(b,a\)

Every exterior point must really wait for \(b\): a point not waiting for \(b\) is incomparable to all four of \(c,d,R,S\), contradicting width four. Delete \(b,c,d\) and hold the true complete retained word. It begins with \(a\), and the real \(b\)-hole index \(i\) is at most 3 (in the bottom, every nondeleted point other than \(a,u,v\) waits for \(b\)). For \(c,d\), let \(\ell_c,\ell_d\) be their actual final allowed base holes, with a no-successor cutoff at the last hole. For this counting argument exchange their names if necessary so \(\ell_c\le\ell_d\). Each is at most 8: once \(b,c,d\) are deleted there are at most five head points and at most three exterior points before the first actual successor (or at most that many exterior points when there is no successor). At a fixed \(b\)-hole \(i\), the two labels wait for \(b\); their restorations have exact count
\[
 W_i=(\ell_c-i+1)(\ell_d-i+2)\quad (i\le\ell_c),\qquad W_i=0\quad(i>\ell_c).
\]
Indeed distinct holes each have their prescribed order, while the same available base hole admits both physical orders of \(c,d\); in the \(b\)-hole both must follow \(b\). Exactly \(W_0\) restorations give \(b\prec a\). The ratios \(W_i/W_0\) are maximized at \(\ell_c=\ell_d=8\), so \(W_1+W_2+W_3\le(17/9)W_0\). Every such true fiber has \(G\ge W_0/9>0\), and the original law preserves the strict bound. This is a one-sided paper exit, not a claim of a two-sided bound for that fixed comparison without any minority condition.

### Width at most five: three fixed finite branches

The exterior points not waiting for \(b\) form a chain (two incomparable ones with \(c,d,R,S\) would form a six-antichain), of length at most three because \(c\) misses them all and already has six true head incomparables. Any genuine first exterior point missing \(b\) has complete head support one of \(1,5,9,13\). For a fixed complete actual exterior word \(E\) let \(h_i\) count the points before its first true successor of \(i\), using \(|E|\) if none. Take \(h_c\le h_d\) by the \(c,d\) symmetry of the price. The following enlarged cutoff box contains all true profiles:
\[
\begin{split}
&h_a=0,\ 0\le h_b\le h_c\le h_d\le3,\quad h_v\le4,\quad h_u\le4+[m=15],\\
&\max(h_b,h_u)\le h_R\le5,\qquad
 \max(h_b,h_v,[m=15]h_u)\le h_S\le5+[m=15].
\end{split}
\]
Here head degree gives each upper cap and true head relations give the lower constraints. Put \(n=\max_i h_i\). If the \((n+1)\)-st exterior point exists, its exterior prefix through that point collectively requires the entire head: for every head label the first actual successor in the held word lies no later. Therefore that point and the remainder of this same exterior word are forced after the whole head when counting this fixed exterior word. This does not say later exterior points all truly dominate the head in \(P\).

To reproduce the exact finite check, list all legal head orders (600 at \(m=11\), 508 at \(m=15\)). For each order and each exterior index \(j=0,\ldots,n-1\), the first \(j+1\) exterior labels collectively require exactly the head labels \(\{i:h_i\le j\}\). Its number of already-emitted head labels ranges from the greatest head rank of an element of that set (or \(0\)) to \(8\). Count the weakly increasing sequence of these lengths by a prefix-sum recurrence on these nine actual holes. Every such sequence and head order gives exactly one extension of the held external word; all head hit indicators are fixed by that head order. Sum their actual multiplicities to evaluate the centered prices, and only then reassemble distinct exterior words with their actual counts. The permitted cutoff box only enlarges the arithmetic domain, not any physical original-law grouping.

| \(m\) | Fixed price | Inputs by \(h_b=0,1,2,3\) | Exact minima in that order |
|---|---|---|---|
| 11 | \(9G+V+2C_R+3F\) | \(4000,2166,867,196\) | \(2652,5428,2136,614\) |
| 11 | \(V+F_{\rm rev}\) | same 7,229 inputs | \(570,1084,2350,7092\) |
| 15 | \(2G+V+F_{\rm rev}\) | \(4550,2550,1083,268\) | \(510,56,326,3504\) |

Thus the two \(m=11\) prices and the last-15 reverse price are strictly positive on the complete law. At \(m=15\), a strict global \(b\)-minority \(G<0\) implies \(V+F_{\rm rev}>0\); there is no need and no license to assume \(G<0\) per exterior word. The second \(m=11\) price reuses the same true cutoff vectors, not a second independent input population. The two total profile populations are 7,229 and 8,451; the three verifications are structured finite evidence. None is a new D9 directory acceptance.

### True controls for the remaining last-15 forward menu

At \(m=11\), appending the full masks \((1,261,773,1847,3967)\) gives \(h=(0,3,1,4,3,3,4,5)\) on its true exterior chain, \(Z=75074\) and \((G,V,C_R,F)=(-2108,226,44,6424)\). The first price is exactly \(614\).

At \(m=15\), append instead \((5,261,775,1847,3903,8063)\). This is true width five and degree nine; \(Z=53390\) and the original hit vector for \(ba,vu,Rc,Rd,SR\) is \((17774,11428,17010,17010,17774)\), giving \((G,V,C_R,F)=(-68,-19106,-4720,-68)\). With the single extra true comparison \(S<13\) (zero-based physical labels, last mask changes \(8063\to8191\)), \(Z=45740\), the hit vector becomes \((15136,10212,14580,14580,17774)\), and the four centers become \((-332,-15104,-4000,7582)\). The removed 7,650 words are exactly the genuine \(R\prec13\prec S\) words: the last point already waits for \(R\). Thus \(\delta(SR)\) rises by exactly 7,650, with its hit count untouched. In both real models \(c,d\) have identical true predecessor and successor sets, so \(\Pr(c\prec d)=1/2\). This is a failure of the stated forward menu, not a no-balanced-pair example or a negative result for any earlier native proof.

## W5 cid67/r1+r4: complete paper replacement of the original joint \(K\) test

**Exact two native aliases, one original normalized key.** Keep the real eight-point head and canonical entrance of the preceding cid67 sections, with fixed \((X,Y)=(T,S)\) or \((S,T)\) according to the corresponding original literal. The old colex scores are unchanged:
\[
 \mathcal Q=2\delta(vu)+\delta(Rc)+\delta(XR)+2\delta(YX),\qquad
 \delta(xy)=3N(x\prec y)-Z.
\]
For every complete true exterior word the original extensions above it have score \(\mathcal Q\ge393\). The result proves both **original** alias obligations, without altering W4, the separately paper-covered r2, or any unrelated finite bank. The earlier 1,680-profile route is retained as a historical alternative, but is no longer load-bearing for this original key.

**The real domain and two reductions.** Let \((B,U,V,C,R_0,x,y)=(h_b,h_u,h_v,h_c,h_R,h_X,h_Y)\) be the real first exterior-successor cutoffs, as defined above. All exterior points wait for \(a\). Each waits for \(c\), \(R\), or both \(u,v\): take an exterior-minimal true violator, whose exterior predecessors would also violate the gate; it cannot wait for either child \(X,Y\), so has true predecessor mask at most 11. It lies in \(K_c\) and is ready after the true first four. Even if its mask ties the intervening \(R\), it must preempt the first mask 13. This contradicts the actual normalized canonical entrance, without an exhaustion assumption. Thus
\[
 B\le C\le3,\quad B\le R_0\le4,\quad U,V\le\min(x,y)\le\max(x,y)\le5,\quad
 C=0\ \text{or}\ R_0=0\ \text{or}\ U=V=0 .
\]
The degree caps come from real head misses and predecessor relations, as in the earlier \(K\)-test. On the fixed actual outer word place the remaining real labels, including \(b\), before restoring the two children. The comparisons selecting the worse orientation of the two leaf windows or two child windows keep the original \(b\)-release: within the overlap the swaps pair genuine equal multiplicities. A long-window-only placement loses 6 on \(vu\) when the late leaf is \(v\); putting the late child at \(Y\) loses 6 on \(YX\) and can gain at most 3 on \(XR\). Nothing moves \(c,R\) or an outer release. Thus it suffices to bound the auxiliary orientation \(U\le V,\ x\le y\); these are not redefinitions of the frozen \(X,Y\) names or assertions about another canonical source. The exterior word may be truncated after \(\max h_i\) for counting only: by the next exterior position all labels have been required by that exterior prefix, so the remainder of this same real exterior word is forced late, not necessarily above the full head as true relations.

Put \(d=y-x\). In a fixed real skeleton after both leaves, the children have common release and ordered initial hole intervals of lengths \(\xi\le\eta\); let \(p\) count \(X\)'s holes strictly giving \(X\prec R\), using the split real order at any shared hole. Then
\[
 Z=\xi(\eta+1),\qquad N(X\prec R)=p(\eta+1),\qquad
 N(Y\prec X)=\xi(\xi+1)/2 .
\]
The two same-hole orders of \(X,Y\) are both included. For matched leaf orders the averaged contribution to \(\mathcal Q/3\) is
\[
 [R\prec c]\xi(\eta+1)+\xi(\xi-\eta)+p(\eta+1). \tag{1}
\]
An unmatched order \(u\prec v\) incurs an additional \(-\xi(\eta+1)\); an actual solo late leaf then has later cutoffs than the other leaf's overlap. All formulas below are in units \(\mathcal Q/3\).

### The \(C=0\) branches: honest release slots

Here \(B=0\) as well, so \(a,b,c\) are early. Increasing \(V\) up to \(x\) only adds potentially nonpositive new \(u\prec v\) layers: if \(R\not\prec c\), \(p\le\xi\) and (1) with the nonpaired correction is nonpositive; if \(R\prec c\) in such a layer then \(R\) is early, before the late last leaf and both children, so \(p=0\) and the corrected value is \(\xi(\xi-\eta)\le0\). This is a comparison in the bounding cutoff domain; the real canonical source is not changed.

With \(V=x\), increasing \(U\) by one adds the disjoint true layers (i) \(u\) in the new hole \(J=U+1\) with \(v\) earlier; (ii) both leaves in hole \(J\), with both true orders; (iii) \(u\) in \(J\) and \(v\) genuinely later. Here \(t=x-U\ge1\). Holding an actual \(R\)-hole \(k\), the direct bookkeeping from (1) shows that the added total is positive:
- **\(k=0\).** Write \(M=16+5U,H=7+2U\). Supply (i) is \(M t(t+1)+H t(t+d+1)\); (ii) contributes \(2[2t(t+d+1)-5td]\); the (iii) layers sum \(-\sum_{s=1}^{t-1}s[3(s+1)+8d]\). On division by \(t\) the sum is \((28+7U-t)(t+1)+(5+2U-4t)d\), bounded below by \(23(t+1)-20t>0\), since \(0\le d,t\le5\).
- **\(1\le k<J\).** The earlier-\(v\) prefix weight is \(M=6+3U+3\); the final 3 is the real additional order with \(v,R\) in the same \(k\)-hole. The three contributions are \(Mt(t+1),-6td,-3\sum_{s=1}^{t-1}s(s+2d+1)\). Their sum is \(t(t+1)(M+1-t-3d)>0\), since \(U\ge1\) and \(d+t\le5-U\).
- **\(J<k\le x\).** The first two layers give at least \(6[(t+3)(t+2)+2d]\) and \(6[2(t+2)-(t-1)d]\). For the first estimate use that \(X\) has at most \(t-1\) holes failing \(X\prec R\). For the third layer charge the base debt \(3\sum_{s=1}^{t-1}s(s+2d+1)\); the extra \(R\)-after-release layers add at most \(3(t-1)(t+2d)\), including the second order at \(j=k\) without counting the base order twice. The stated lower difference is decreasing in \(d\); at \(d=5-t\) it is at least \(126-9w+33\binom w2+12\binom w3>0\), \(w=t-2\). (Subtracting this latter expression from the displayed combined bound gives \(3(t-1)(10-t)/2\).)
- **\(k=J\).** For (i) the contributions per true earlier-\(v\) order are \(t(t+1)\) if \(R\) is before \(u\), and \((t+2)^2+d\) if \(u\) is before \(R\), with at least six earlier-prefix orders for each of the two real placements. For (ii) there are six actual skeletons before the shared release and three after, for **each** of the two leaf orders; paired averages are \(-td\) and \(t+2-td\), respectively. In (iii), for each \(j>J\) there are three real orders of the zero-hole labels with \(u\prec R\) at \(J\) and three with \(R\prec u\); setting \(s=x-j+1\) yields six terms \(-s(s+2d+1)\), total debt \(2t(t-1)(t+1+3d)\). The total is at least \(-2t^3+12t^2+38t+36+(6-12t-6t^2)d\), hence at least \(4t^3-6t^2-28t+66>0\) for \(1\le t\le5\) using \(d\le5-t\).
- **\(k>x\).** All \(X\) holes give \(X\prec R\). The first layer yields at least \(12t(t+1)\), the shared-leaf layer at least \(6t(t+1)\), and the later single-\(v\) layers owe at most \(9t(t-1)\), using \(d+[k\le y]\le6-x\). The remainder is positive.

These counts use the true zero-hole \(a,b,c\) prefix orders (3 with neither leaf early, 6 with one specified early leaf when \(R\) is genuinely late). In positive holes with \(R\) before the child release \(p=0\); writing the pre-split child length as \(s\) gives the paired and solo contributions \(-sd,-s(s+2d+1)\) when \(Rc\) is absent. With \(R\) at or after release and \(k\le x\), use the split length \(\xi=s+1\) and \(\xi-p=x-k+1\), so the paired contribution is \(\xi(\xi+1)-(\xi-p)(\xi+d+1)\), with a further \(-\xi(\xi+d+1)\) in the unmatched order. The two real same-hole orders account for the overlapping endpoint in the partial sums. Thus moving from \(U=0\) to the actual \(U\) cannot reduce the score.


It remains to evaluate the \(U=0,V=x\) lower bound on the complete real \(R\)-initial segment. For \(R\) in its zero hole, the fixed one-leaf-order bare matrices at \(g=1,2,3,4\) (available early child-hole counts) have \((\#\mathrm{skeletons},\#(Rc),\sum p)\) equal to \((16,7,0),(11,5,6),(6,3,9),(2,1,5)\). They are obtained by listing the true zero-hole orders of \(a,b,c,R,u,v\), with \(a<R,\ b<R,\ b<c,\ a<u,v\), and fixing the order of the leaves. With both leaves early this yields \(32x^2+192x+358-d(38x+28)\). For a single later \(v\) the real zero-hole \(u\) skeletons number 16, with \(Rc\) hit in 7, giving the later term \(-9t(t+1)-25td\), \(t=x-j+1\). Thus the full zero-\(R\) contribution is
\[
 P_0=32x^2+192x+358-d(38x+28)-\sum_{t=1}^x(9t(t+1)+25td). \tag{2}
\]
When \(R\)'s true positive hole \(k\) is beyond \(x\), the all-early two-leaf reserve is \(20x^2+80x+84\) and the total late debt is at most \(3(6-x)x(x+1)\le18x(x+1)\); such whole layers are positive. For \(1\le k\le x\), set \(s=x-k+1\), \(t_j=x-j+1\), and \(n_1,n_2,n_3=(6,3,1)\). For either early leaf order, these are the real multiplicities of \(g=1,2,3\) when \(R\) is genuinely late and \(X\) has \(\xi=x+g+1\) true holes. The exact whole contribution is
\[
\begin{split}
 P_k={}&2\sum_{g=1}^3 n_g\big((x+g+1)(x+g+2)-s(x+g+d+2)\big)\\
       &-6\sum_{j=1}^k\big((t_j+1)d+s(t_j+d+2)\big)
        -6\sum_{j=k}^x t_j(t_j+2d+1).
\end{split} \tag{3}
\]
In both sums the endpoint \(j=k\) occurs because it contains separate physical orders \(v\prec R\) and \(R\prec v\). The first line is the paired early reserve using \(\xi-p=s\); the two later-loss sums follow (1) with the child release respectively before or after \(R\). No hypothetical slot at \(k>R_0\) is used.

All \(P_0,P_k\) are nonincreasing in \(d\), so upper-bound \(d\) by \(5-x\). Let \(q=\min(R_0,x)\). Summing (2) and (3) over the true initial segment \(1,\ldots,q\) reduces by the sums of consecutive integers and squares to five fixed one-variable identities. In coefficients of \(1,w,\binom w2,\binom w3\), with \(w=x-\max(q,1)\), they are:
\[
\begin{array}{c|rrrr}
q=0&200&61&136&57\\
q=1&204&-73&176&81\\
q=2&249&9&321&105\\
q=3&560&300&514&129\\
q=4&1434&872&755&153 .
\end{array}
\]
At \(x=0\) use (2) directly, giving at least 218. The only potentially harmful linear term is \(q=1\); \(w=1\) gives 131, and for \(w\ge2\) its quadratic term is at least \(88w\). Therefore the complete \(C=0\) price has \(\mathcal Q\ge3\cdot131=393\), and the \(C=R_0=0\) slice gives at least \(600\). The identities are fixed arithmetic from the exact real-slot sums, not a scan of cutoff vectors.

### The \(C>0\) branches

If \(R_0=0<C\), then \(B=0\). Fix the genuine \(c\)-hole \(k\). Its zero hole yields the \(C=R_0=0\) supply just proved. For each actual \(k\ge1\), \(R\prec c\) always. Both leaves early give nine true early orders per leaf order, 18 in all, and reserve at least \(18(x+1)(x+2)\) in (1). A matched later last-leaf order is positive; only a solo late \(v\) can owe \(\xi(\eta-\xi)\). For fixed late \(v\)-hole \(j>U\), with the early \(u\) in hole 0 there are 5 prefix orders of \(a,b,R,u\); when \(u\) uses a specified positive hole at most \(U\) there are 2 early \(a,b,R\) orders. Only when \(u\)'s positive hole equals \(k\) is there an extra 2, and only when \(v\)'s hole equals \(k>U\) are there up to \(5+2U\) additional orders instead. Both cases cannot occur in the same layer. With \(t=x-U\), when \(k\le x\) the total debt is thus at most
\[
 d\left[(7+2U)t(t+3)/2+(5+2U)(t+1)\right].
\]
At \(x=1\) only \(U=0\) can owe anything, and it owes at most 96 versus the 108 reserve; at \(x=0\) there is no debt. For \(x\ge2\), \(d\le3\), and replacing the second coefficient by \(7+2U\) gives the bound \(\frac32(7+2U)(t^2+5t+2)\). This last product decreases with \(U\): differentiating at fixed \(x\) gives \(2t^2-4t-31-2U(2t+5)<0\) on \(0\le t\le5\). At \(U=0\), \(x^2+5x+2\le 4(x+1)(x+2)/3\), so the debt is at most \(14(x+1)(x+2)\). When \(k>x\) the exact \(\xi=x-j+1\) and \(\eta-\xi\le6-x\) give debt at most \((5+2U)t(t+1)(6-x)/2\). Its integer forward difference in the first product is \(t(2t-12-4U)\le0\); at \(U=0\) it is strictly below the reserve. Hence all positive \(c\)-holes have a nonnegative total, separately, and the early supply remains.

If both \(C,R_0>0\), the first outer support misses both \(c,R\), so \(U=V=0\) by the canonical gate. Both leaf orders genuinely pair. The \(c,R\)-both-early group also has \(b\) early and supplies the complete zero-\(c,R\) bound. In the other groups, \(Rc\) hit is directly positive in (1). If it is not hit then \(c\prec R\), with \(R\) really late. For \(k>x\), \(p=\xi\) pays directly. For \(1\le k\le x\), all other head labels except the two children are already out before \(R\), so \(\eta-\xi=d,\ \xi-p=x-k+1\le x\). Both leaves precede the first exterior point, hence \(p\ge k+1\ge2,\ \xi\ge x+1\). Formula (1) gives a lower value \(2(x+2)-x(5-x)=x^2-3x+4>0\). Together with the untouched early supply this proves the full result.

**True lower-bound calibration and dependency status.** In the existing head with original r4's \(X=6,Y=7\), append complete exterior masks \((23,311,895,1919,3967)\). The unique exterior chain has true cutoffs \((0,0,2,0,1,2,5)\), genuine width four and degree nine; \(Z=3430\) and \((N(ba),N(vu),N(Rc),N(XR),N(YX))=(1368,1465,1123,834,1052)\), giving exactly 393. This sharpness is for the true fixed-word theorem, not the strict-\(ba\)-minority entrance, since this example is not a strict \(b\)-minority. Real local losses do occur: in the same model, fixing the actual \(v,X,Y\)-deleted word \((0,1,2,4,8,5,9,10,11,12)\) gives the seven true \(v\)-holes \((N,\mathcal Q)=(45,171),(45,171),(45,-99),(32,-84),(21,-69),(12,-54),(5,-24)\), whose sum is \(12\). The proof pays across the specified real groups, not each later hole alone. The original 1,680 prior cutoff inputs are now a reproducibility check/alternate F route only for this key, with neither earlier certificates nor shared history removed.

## Span-16 source bridge: marked-pair exclusion and genuine unmarked arrows

The [D9 strict-majority-reference theorem](https://github.com/YinzhuCheng/one-third-two-thirds/blob/aca95e1ab7c6a7fc5e265d16a1dcd02ff92a9b28/research/d9/D9_LOCAL_WINDOW_NOTES_04_06_2026-12-16.md#L1035-L1122) needs a real topological reference in which **all** incomparable pairs favor their reference direction strictly above \(2/3\). A canonical physical word, or a short original reference with scored comparators, does not supply the missing exterior majority arrows. This section checks what is and is not transferred by several genuine \(\texttt{two_chain}\) entries; no native grades change.

### A filter for named endpoints in the frozen reference

Use the original \(\texttt{two_chain}\) interface \(D(c)=\{b\}\), \(P\setminus\uparrow a=\{b,c\}\) (the up-set here includes its generating point), and \(K_c=P\setminus U(c)\) for the **strict** successor set \(U(c)\). Thus \(|K_c|=1+|D(c)|+\nu(c)\le11\). The marked true ideal \(Q\subseteq K_c\) contains \(c\). Let \(\tau\) be the true original reference restricted to \(Q\), not the physical canonical numbering. For \(x,y\in Q\), \(x\parallel y\) and \(x\prec_\tau y\), every actual topological order \(T\) extending \(\tau\) satisfies
\[
 \operatorname{rank}_T(y)-\operatorname{rank}_T(x)
 \ \le\ \operatorname{rank}_\tau(y)-\operatorname{rank}_\tau(x)
 +(11-|Q|)+[c\prec_\tau y]\,(9-\nu_Q(y)).
\]
Only \(11-|Q|\) more names in \(K_c\) can intervene. A point outside \(K_c\) truly waits for \(c\); if it appears before \(y\), and \(y\) is after \(c\) in the reference, it must be incomparable to \(y\). The opposite true order would either put \(y\) outside \(K_c\) or contradict \(T\). These intervening points are charged against the real remaining incomparable degree of \(y\).

The frozen 085 original reference and support were checked for the following exact W5 keys in their former mixed-grade receipt (then one **F** per pair of aliases) ([existing ledger](https://github.com/YinzhuCheng/one-third-two-thirds/blob/c40331ac77c4fbc85c4a721eb71e41ee4e3c8b02/research/d9/D9_W5_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L173-L176)). The two maxima below use the broader set of all marked incomparable pairs and then the narrower set of scored original pairs; neither may reach 16.

| Key and original ordinals | Upper span for any marked pair | Upper span for scored pairs |
|---|---:|---:|
| cid67/r1+r4, 235/238 | 14 | 9 |
| cid76/r1+r4, 254/257 | 12 | 10 |
| cid352/r11+r12, 1250/1251 | 11 | 8 |

The cid67 pair has since received its separate [complete paper transfer](https://github.com/YinzhuCheng/one-third-two-thirds/blob/31b222bbf98db5a337dd6713c076031e82d2784a/research/d9/D9_W5_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L2111-L2124); the bounds here are unrelated to that grade. Only the historical mixed-grade rows are being compared.

For the special source-tight case, the actual strict original entrance additionally has \(T|_{Q_0}=(a,b,u,v,c)\), \(Q_0\subseteq K_c\), using the original no-balance reduction and its existing root score. In particular \(c\) is at least fifth within \(K_c\). If \(x=c\), its span to a later incomparable \(y\in K_c\) is at most \((11-5)+8=14\), not the geometric bound one could get by placing \(c\) third. An end point \(y\) at or before \(c\) cannot have any exterior interveners. For \(y\) after \(c\), \(x\ne c\), the two known incomparable labels \(x,c\) consume two of \(y\)'s slots, so at most seven outside labels can intervene. Also \(a\) is not incomparable to such \(y\). Thus the span-16 geometry **within this true source entrance and with both ends in \(K_c\)** needs \(x=b\) second, \(|K_c|=11\), \(y\) last in \(T|_{K_c}\), and exactly seven actual exterior interveners. Then \(y\) is incomparable inside \(K_c\) precisely to \(b,c\) and genuinely waits for every remaining internal name. This uses the source's fixed opening; it is not a claim that pure geometry alone excludes \(x=c\), nor a proof that the necessary seven strict-majority arrows exist.

There is a second, geometry-only obstruction to the proposed tight entrance \(y\parallel b,c\), \(K_c\setminus\{b,c,y\}\subseteq D(y)\): each of these three marked heads has a true marked \(R\in K_c\setminus\{b,c\}\) with \(b<R\) (head support \(\{a,b\}\) for the first two and \(\{a,b,u\}\) for the third). If \(y=R\) it cannot miss \(b\); otherwise \(R<y\) would give \(b<y\). This excludes that tight terminal shape even with unmarked points in \(K_c\), not every conceivable trigger of the new theorem. In particular these are source filters, not reclassifications or claims about all unmarked endpoints.

A real example shows why the original canonical numbering is not a full majority reference. For the cid67 head in its physical order \((a,b,u,v,c,R,S,T,F,X,L_1,L_2)\), take masks \((0,0,1,1,2,3,13,13,15,77,319,1343)\). The actual canonical \(K_c\) reads the physical \(T\) before \(F\); the extra mask 77 distinguishes the order of the two physical supports 13. Yet \(Z=15612,\ N(b\prec a)=5076<Z/3\) and \(N(F\prec T)=10434>2Z/3\). The actual \(u,v\) comparison is exactly \(7806/15612=1/2\). This width-five, degree-eight example tests a single strict exterior arrow, not the simultaneous strict-reference premise.

### A true tight raw fit and why extra true arrow evidence is still needed

The common complete \(K_c\) on 11 points in physical order \((a,b,u,v,c,z_1,z_2,z_3,z_4,z_5,y)\) has masks \((0,0,1,1,2,13,45,109,237,493,1005)\). The true \(y\) succeeds every other \(K_c\)-label except \(b,c\); it is incomparable with \(b,c\) and with all seven added exterior names, which truly wait for \(c\). The displayed initial nine points match the canonical raw 085 entry \(\texttt{two_chain}\), phase 0/mode 0, **cid413/r1**, original ordinal 1465, reference \(\texttt{012345678}\), original colex \(\texttt{[[1,4],[3,8],[6,1]]}\) for the inverse comparisons \(ub,vu,cv\). The normal key digest is \(\texttt{73394cdb33fa8103904fe1811800e38d94ec22a18344807411a4a3694dde6d02}\). This is a genuine raw-source match; no current grade is asserted for it.

Any reference putting \(a,b,u,v,c,z_1,\ldots,z_5\) first in their true order and then the seven real exterior points before \(y\) has span 16 from \(b\) to \(y\). The true geometry can actually occur at width four and five with degree nine and strict **whole-law** \(b\)-minority, without all seven exterior points being strict majority ancestors of \(y\) in the reference:
- W4 append \((127,2175,6271,127,16511,127,65663)\). The seven exterior points are three chains of lengths \(3,2,2\). \(Z=3418800,\ N(ba)=900900;\) the three maxima have \(N(e\prec y)=1895544,2222640,2222640\), none above \(2Z/3\).
- W5 append \((127,2175,127,8319,127,32895,255)\). Three exterior length-two chains and a singleton supply exact width five. \(Z=8510040,\ N(ba)=2203740\); the three maxima have \(N(e\prec y)=5420520\), below \(2Z/3\), while the singleton gives \(6320160\).

There are also genuine positive seven-arrow controls at the **same** raw entry and degree:
- W4 append \((27,2111,2111,2111,10303,18495,6207)\) to the same complete \(K_c\). Then \(Z=3793680,\ N(ba)=1259280<Z/3\) and the seven exact original counts \(N(e\prec y)\) are \((3783780,3528504,3528504,3528504,2556036,2556036,2556036)\), all \(>2Z/3\).
- W5 append \((27,2075,6207,63,22591,16511,6207)\). The full counts are \(Z=4149080,\ N(ba)=1365090<Z/3\), and the minimum of those seven actual \(N(e\prec y)\) is \(2828212>2Z/3\).

The last two models still do **not** yield an all-pair strict-majority reference: their true counts for \(u\prec v\) are respectively \(1772100/3793680\) and \(1926490/4149080\). In the W4 model, interchanging identical actual exterior arms also supplies a fair pair. Thus the seven strict arrows alone do not imply the theorem's premise or an accepted proof for cid413.

The W4 seven-arrow assertion also has a short original-weight proof. The first exterior point \(A_0\) waits for \(a,v,b,c\), not \(u\). Three disjoint actual two-chains wait for both \(A_0,z_1\); the true \(y\)-chain \(z_2,z_3,z_4,z_5,y\) waits for \(z_1\). Stop the true prefix when both gates have arrived. If \(r\) of the five \(y\)-chain labels have already occurred, its suffix has \(E_r=(11-r)!/(8(5-r)!)\) extensions; each exterior chain maximum \(e\) has conditional \(e\prec y\) probability \((5-r)/(7-r)\). There are \(L_0=26\) original gate prefixes with \(A_0\) first (the six orders of \(a<v,b<c\), followed by the true insertions of \(u\) after \(a\)). With \(z_1\) first, the number of gate prefixes initially leaving \(d\) actual \(b,c\)-labels is \(B_d=2\binom{5-d}{3}\), \(d=0,1,2\); before \(A_0\) then interleave those \(d\) labels with the \(r\) head-chain labels, \(\binom{r+d}{d}\) actual ways. Recombining with the real suffix weights gives, for each chain maximum,
\[
 3N(e\prec y)-Z
 =\sum_{r=0}^{5}\frac{1-r}{7-r}E_r
 \left(L_0[r=0]+\sum_{d=0}^{2}B_d\binom{r+d}{d}\right)
 =5940L_0+2358B_0-7866B_1-28962B_2=80748.
\]
The earlier exterior names precede a true maximum and hence also have the required strict arrow. This is a fixed factorial identity with actual prefix weights, not a sign table or a new grade. For a real transfer of the span theorem from a short reference, the corresponding test is to add to the true comparison graph only the proved strict-majority arrows and the genuine fixed reference arrows. Requiring fifteen distinct actual intermediary labels between an incomparable pair in the resulting reference would give a span-16 obstruction, but the unproved arrows cannot be read from physical/canonical order alone.

### All nine first supports in the saturated cid413/r1 continuation

**Paper proof, independently checked, of the original price on this whole physical continuation branch.** Use the precise frozen 085 \(\texttt{two\_chain}\) phase 0/mode 0 key cid413/r1 above (ord1465, reference \(\texttt{012345678}\)); keep \(P\setminus\uparrow a=\{b,c\}\) with inclusive \(\uparrow a\), D9, the exact eleven-label \(K_c=P\setminus U(c)\) displayed above, and exactly seven genuine \(c\)-successors, all incomparable with \(y\). This is not an assertion about other physical continuations of that raw key. No bound on the number of minimal upper points and no original \(b\)-minority assumption is used for positivity. Let \(\delta(ij)=3N(i\prec j)-Z\). The unchanged price is \(Q=4\delta(ub)+8\delta(vu)+\delta(cv)\); a single word scores \(12[ub]+24[vu]+3[cv]-13\).

Fix any complete real word of the seven external labels. Every one truly waits for \(a,b,c\): the gate gives \(a\), while \(b\)'s nine incomparable labels in \(K_c\) leave no additional miss, and \(c<e\) rules out \(e<b\). The external first point has no external predecessor. On \(z_1<\cdots<z_5<y\) it waits for a genuine prefix not containing \(y\). If that prefix is empty, its leaf requirements on \(u,v\) are arbitrary, giving masks \(19,23,27,31\); otherwise both leaves are already true predecessors and the possibilities are \(63,127,255,511,1023\). The occupied \(K_c\)-incomparability budgets in these buckets are respectively \(8,7,7,6,5,4,3,2,1\), leaving at most \(1,2,2,3,4,5,6,6,6\) of the other six outside labels that can miss this first point.

First restore the six-point inner chain. Write \(i_j\) for the number of external labels before its \(j\)-th label, and let \(h_j\) be the last gap before its first true external successor (or \(7\) if there is none). Its genuine layouts are \(\Gamma=\{0\le i_1\le\cdots\le i_6\le7,\ i_j\le h_j\}\). No external point can be a predecessor of the inner chain, since it waits for \(c\) and the chain is in \(K_c\). Once a layout is fixed, restore \(a,b,u,v,c\) and sum over those actual original words.

* If \(i_1=0\), let \(q\) be the number of chain points before the first external point. The leaves and \(a\) are before \(z_1\); \(b<c\) has \(q+4\) common early gaps in each leaf order, with only one order in a shared gap. For \(T(n)=n(n+1)/2\), the two \(ub\) hit counts are \(T(q+2),T(q+1)\); the \(cv\) hit counts are \(T(3),T(2)\). Combining the two leaf orders gives exactly \(12[T(q+2)+T(q+1)]-2T(q+4)+27=11q^2+39q+55\). The five supports that wait for \(z_1\) occur only here.
* If \(i=i_1>0\), the case where both leaves are already before the first external label contributes \(55\). A later \(v\) contributes \(-48\) per actual gap (six early orders of \(a<u,b<c\), one \(ub\) hit and six \(cv\) hits); a later \(u\) contributes \(75\) (six \(vu\) and three \(cv\) hits). Thus \(31\) gives \(55\), \(27\) is positive per layout, and \(23\) has layout lower bound \(55-48i\).
* With first support \(19\), label the true late prefix gaps of \(u,v\) respectively by \(1,\ldots,p\) and \(1,\ldots,r\). Both caps are between \(1\) and \(i\), determined by the next real successor and by \(z_1\). When both leaves are late there are three early orders of \(a,b,c\); one placement ordered \(v\prec u\) contributes \(42\), one \(u\prec v\) contributes \(-30\). An unequal gap pair has weight one and a shared gap has both leaf orders. Counting the four disjoint cases (neither, just \(u\), just \(v\), both late) gives
  \[
  F(p,r)=55+75p-48r+72\sum_{j=1}^{p}\min(j,r)-30\{pr+\min(p,r)\}.
  \]
  At \(p=1\) this is \(172-78r\). The increment at \(j\ge2\) is \(75+42\min(j,r)-30(r-j+1)_+\); throughout the actual caps the only negative possibility is \(j=2,r=7\), with value \(-21\). It follows that a decreasing lower bound is \(172-78i-21[i=7]\).

**Pay the two potentially negative first supports without averaging probabilities.** In either case use the exact early expression and the appropriate late lower bound as a single coordinatewise decreasing layout score \(f\), including across \(i_1=0\) to \(i_1>0\). The untruncated weakly increasing layout space \(\Omega\) is a finite distributive lattice under coordinatewise min/max, its uniform mass is log-supermodular, and the genuine cap event \(\Gamma\) is decreasing. FKG gives the average of \(f\) on \(\Gamma\) at least its average on \(\Omega\); the averages are of integer **score totals per layout**, not of probabilities conditional on layouts. The early sum is \(\sum_{q=1}^6 \binom{12-q}{6-q}(11q^2+39q+55)=123640\). The late sum is \(\sum_{i=1}^7\binom{12-i}{5}f(i)=-31548\) for first \(23\) and \(25059\) for first \(19\), leaving \(92092\) and \(148699\), respectively. Every real external word therefore has positive total original price. Recombination preserves the actual numbers of returns; no cutoff-sign table or strict \(b\)-minority is needed.

**Original-law calibration (not required for the proof).** On the same eleven-label head the following actual complete tails give the indicated counts; all have maximum degree nine. The table keeps the original directions, not directions selected from the realizations. The first four rows have exact width four; the last has exact width five.

| Complete external tail | \(Z\) | \(N(ub)\) | \(N(vu)\) | \(N(cv)\) | \(Q\) |
|---|---:|---:|---:|---:|---:|
| \(19,2111,2111,2111,10303,18495,6207\) | 4292640 | 1200870 | 2146320 | 1639440 | 15036120 |
| \(23,2111,2111,2111,10303,18495,6207\) | 3793680 | 1200870 | 1772100 | 1265220 | 11418660 |
| \(27,2111,2111,2111,10303,18495,6207\) | 3793680 | 1159290 | 2021580 | 1140480 | 16533000 |
| \(31,2111,2111,2111,10303,18495,6207\) | 3544200 | 1159290 | 1772100 | 1015740 | 13414500 |
| \(23,2071,6207,63,22591,16511,6207\) | 4149080 | 1336490 | 1926490 | 1368810 | 12442030 |

In the last model \(23,2071\) can both precede \(z_1\), giving a genuine individual \(-41\) layout; \(63\) can also truly lead another external word. This is why one must sum the layouts, not claim every layout is positive. The result covers every legal external continuation **within the stated saturation branch**, not all raw-key geometries. The current W4/W5 grades have not been verified for this key; neither ledger changes.

### From the saturated branch to every true continuation of frozen cid413/r1

**Independently checked paper proof for the exact frozen original obligation; no current-width grade receipt asserted.** Keep the original 085 \(\texttt{two\_chain}\) phase 0/mode 0 cid413/r1, ord1465, reference \(\texttt{012345678}\), colex \(\texttt{[[1,4],[3,8],[6,1]]}\), and unchanged price \(Q=4\delta(ub)+8\delta(vu)+\delta(cv)\). The frozen source is \(\texttt{length\_two\_certificates.json}\) (SHA-256 \(\texttt{7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83}\), \(\texttt{records[412].rows[0]}\)). The naming rule from \(\texttt{continuation\_085/verification/degree\_nine/two\_chain/PROOF.md}\), lines 7–13 (SHA-256 \(\texttt{685e6196fce2bbd925026355ddd783447f6421b413bfb59c7fb6bf89a653945d}\)), chooses the real topological ordering of full \(K_c=P\setminus U(c)\) lexicographically by predecessor masks after the fixed first five names. It does not posit the eleven-point saturated realization above.

**Canonical forcing is used once, before counting.** The frozen nine-point initial segment has physical names \((a,b,u,v,c,z_1,z_2,z_3,z_4)\) and complete masks \((0,0,1,1,2,13,45,109,237)\). If an additional point of \(K_c\) missed \(z_3\), take a minimal one among such additional points. Every predecessor also misses \(z_3\); no additional predecessor remains by minimality. Since the point is in \(K_c\), it does not wait for \(c\). Its complete predecessors are therefore among the already placed \(a,b,u,v,z_1,z_2\), of total mask \(111\). It can genuinely occupy slot nine of the full \(K_c\) order, beating \(237\), a contradiction. Hence every further inner label genuinely waits for \(z_3\), and all inner labels wait for \(a,u,v\) and miss \(c\). The inner order may be arbitrary after its initial \(z_1<z_2<z_3\). The first three inner labels miss \(b\), but later ones may wait for \(b\). Every exterior point waits for \(a,b,c\), by the original \(P\setminus\uparrow a=\{b,c\}\) and \(b<c\).

Fix an **actual inner linear extension** of \(n\ge4\) inner labels and an **actual entire exterior word**. If the first true exterior successor of the chosen last inner label is at position \(M+1\), keep the first \(M\) exterior positions for joint restoration; if no such successor exists, \(M\) is the length of the full exterior word. This last inner label misses \(c\) and the first \(M\) exterior points, so \(M\le8\) by D9. In that fixed word the real first successor and later names must be after all inner points, so the omitted word suffix attaches uniquely; this does not assert that all of its labels truly wait for all of \(K_c\). The real weakly increasing layout \((i_1,\ldots,i_n)\) of inner points in \(0,\ldots,M\) is again truncated by their individual true exterior upper caps, with no outside predecessor of an inner point.

**Score floor for a fixed layout.** For \(q>0\) inner names in gap zero the unrestricted \(b<c\) count still gives \(11q^2+39q+55\). If the first true inner \(b\)-successor is the \(k\)-th inner name, then \(k\ge4\). Only pairs of \(b,c\) holes both after this \(k\)-th name were counted illegally. In the two true leaf orders those discarded placements cost \(23\) and \(-1\) per common ordered pair of \(b,c\) holes: both leaves now precede \(b,c\). Thus the net loss is at most \(22\binom{q-2}{2}\) (zero for \(q<4\)), and the remaining score floor
\[
 g(q)=11q^2+39q+55-22\binom{q-2}{2}
\]
is increasing on the positive integers (from \(q=3\) it is \(94q-11\)). With \(q=0\), no true inner \(b\)-successor can restrict \(b,c\) further: both are before the first outer point. The previous D23 floor \(55-48i_1\), D27 positive payments, and D31 score \(55\) apply. This classification here means the first outer point waits for **no** inner label, so its full support is one of \(19,23,27,31\). If it waits for any inner label, \(q>0\) is automatic; it is not necessary to classify its complete inner support. For D19 use the same four disjoint late-pocket counts \(F(p,r)\) above, now with \(1\le p,r\le i_1\le8\). Only increment \(j=2\) can be negative; its loss is \((30r-189)_+\), giving the decreasing floor \(172-78i_1-(30i_1-189)_+\).

**Uniform stars-and-bars envelope on true layout scores.** For the first 23 and 19 supports, respectively, combine the increasing \(g(q)\) before the outside word with the decreasing late floor into one coordinatewise decreasing score on the lattice of untruncated layouts; across the two cases \(q>0\) and \(q=0\) the score only drops. Uniform lattice weight and the decreasing event of satisfying all genuine inner caps give an average on actual layouts at least the uncapped average (FKG). Each layout score is an integer sum over its full true five-head recoveries, not an equally reweighted probability. For the uncapped average, represent a layout as a binary shuffle of \(n\) inner and \(M\) outer symbols. Inserting another symbol of either type in a uniformly chosen gap gives a uniform shuffle of the new sizes: every resulting word has the same number of deletions of that type. An added inner symbol only increases the floor (increases \(q\) or moves the first inner earlier), while an added outer symbol only decreases it. Thus it suffices to use \(n=4,\ M=8\), a deliberately loose comparison (with exactly the four frozen inner labels the last also misses \(b\), so \(M\le7\)). The early sum is
\[
 \sum_{q=1}^4\binom{11-q}{4-q}g(q)=21505.
\]
For each \(i=1,\ldots,8\) the late weight is \(\binom{11-i}{3}\). These weights give late sums \(-19866\) for D23 and \(-5151\) for D19, leaving \(1639\) and \(16354\). The other first supports have strictly positive layout bounds directly. This proves strict positivity on every fixed genuine pair of inner and exterior words, and summing their actual extensions proves the exact original D9 obligation. No saturation, uniform inner chain, paper sign scan, or r1/r2 alias transfer is used.

**True checks, not proof inputs.** Append to the frozen nine-point head \((239,19,19)\) or \((495,19,19)\). Both are width four with maximum degree eight; in order \((Z,N(ba),N(ub),N(vu),N(cv),Q)\) their counts are \((3864,1248,1320,1932,1200,15576)\) and \((1940,624,668,970,600,7876)\). The long true tail \((495,1007,19,19,7167,15359,31743,64511,130047,261119)\) exercises \(M=8\); its corresponding counts are \((14440,4584,5068,7220,4356,59444)\), width four, degree nine. These are complete physical masks. This is a mathematical paper proof of the whole frozen key; the present W4 and W5 per-key memberships/grades have not been separately established, so no ledger entry or count changes.

## A separate ten-degree experiment on the cid67 geometry

**Structured finite; not used in the native paper transfer.** Keep the same genuine eight-point head, the actual \(P\setminus\uparrow a=\{b,c\}\) entrance and the same named two-alias price \(\mathcal Q\), but drop the first-out \(c/R/\{u,v\}\) gate. Allow only \(Y\) to have incomparable degree ten, with all other points still satisfying D9. Put \(G=\delta(ba)\). The independent positive certificate is for \(\mathcal Q+G\) on every held full true exterior word; the true whole-law condition \(G<0\), not a fiberwise minority, then gives \(\mathcal Q>0\). This is an enlarged geometric mechanism, not an alternative explanation of the original D9 transfer.

Use the true cutoff envelope \(0\le B\le C\le3,\ B\le R_0\le4,\ 0\le U\le V\le x\le5,\ x\le y\le6\), after the same two genuine monotonic overlap reductions (they leave \(b,a\) unchanged). There is no first-release disjunction. For each input list the 420 actual bare head orders. On such a head order, the successive counts \(j=0,\ldots,8\) of heads already out at the next exterior point are weakly increasing, with the first \(e\) exterior points requiring exactly the cumulative cutoff mask \(\{i:h_i\le e-1\}\). Count restorations by nine-hole prefix sums with the actual required heads; the original \(\mathcal Q+G\) hit indicators for that true internal order are fixed. Beyond the largest cutoff the exterior suffix is forced after the head **within that held word** and need not actually dominate it. Grouped by \(B=0,1,2,3\), the input counts are \(3640,2184,1092,364\) (total **7,280**) and the exact minima are \(322,749,2886,4192\). This finite check is still load-bearing for this particular enlarged assertion and is not one of the retired 1,680 original inputs.

True r4 control: append the complete masks \((23,1,519,639,2943,8063)\). It has true width five, only \(Y\) at degree ten, and full \((Z,N(ba),\mathcal Q)=(150232,49182,89694)\). Its true exterior word \((8,9,10,11,12,13)\) has \((8072,3306,-456)\); the local \(\mathcal Q\) really is negative, but there \(G=1846\) and the combined price is \(1390\). This demonstrates why a global minority and a complete outer-word sign are different.

For the degree boundary attach \((5,279,791,1919,3967,8063,16383)\), then remove only the true \(Y\)-edge into the last point (last mask \(16255\)). Both models have true width five and strict whole-law \(b\)-minority; only \(Y\) reaches degree ten and eleven respectively. The original \((Z,N(ba),\mathcal Q)\) changes from \((14138,4686,1338)\) to \((15752,5248,-2130)\); the added 1,614 genuine words score \(-3468\). This is sharpness of this fixed-price degree boundary, not a negative result for balanced-pair existence. There is no change of official keys or native grades.

## W5 cid76/r1+r4: the true two-15 head and the original five-term paper price

**One normalized original key, two exact reference aliases.** The frozen physical down-set is \((a,b,u,v,c,R,S,T)\) with complete masks \((0,0,1,1,2,3,15,15)\), within the genuine private-chain entrance \(P\setminus\uparrow a=\{b,c\}\) (inclusive \(\uparrow a\)), D9 and width at most five. Use the true \(K_c=P\setminus U(c)\) canonical rule. Hold \((X,Y)=(T,S)\) for the original r1 and \((S,T)\) for r4, and retain their **unchanged** price
\[
 Q=\delta(vu)+\delta(cv)+\delta(Rc)+\delta(XR)+\delta(YX),
 \qquad \delta(ij)=3N(i\prec j)-Z.
\]
The full original price is at least **322 on each complete true exterior word**, without using even global strict \(b\)-minority in the inequality. The previous mixed-grade entry had a direct paper r1 and retained finite evidence for r4, the only newly paper-proved original alias. This theorem is different from cid67 (notably there is still the \(cv\) term and both true children wait for \(b\)).

**Complete support gates.** A true exterior-minimal point among points missing \(b\), if present, cannot wait for \(c,R,X,Y\), and has no true exterior predecessor because any such predecessor also misses \(b\). It would be in \(K_c\), with complete mask at most 13, preempting the first genuine mask 15. Thus all exterior points really wait for \(b\). Likewise any exterior-minimal violation of the gate “wait for \(c\), \(R\), or both leaves” has no exterior predecessor or \(X,Y\) predecessor and has true mask at most 11, again preempting the first 15. In a fixed actual exterior word use its true first-successor cutoffs
\[
 (B,U,V,C,R_0,x,y)=(h_b,h_u,h_v,h_c,h_R,h_X,h_Y).
\]
Then \(B=0,\ C\le3,\ R_0\le4,\ U,V\le5,\ U,V\le\min(x,y),\ x,y\le6\), and \(C=0\) or \(R_0=0\) or \(U=V=0\). The disjunction reads the true first outer support. A suffix after the greatest actual cutoff is forced late in the **fixed** word (its prefix has collectively required every marked name); it need not dominate the head as true relations of \(P\).

It is enough to bound the auxiliary case \(U\le V,\ x\le y\). Compare the two placements of swapped cutoff lengths on a fixed true outer word, not two asserted native references. Mutually short-hole placements pair in the two physical orders. The leaf monopolizing the extra long-hole suffix costs 3 on \(vu\) when it is \(v\), and \(cv\) can repay at most 3, only in the competing position of \(c\) between the two leaf locations. Giving the children’s extra suffix to \(Y\) loses 3 on \(YX\) and can gain at most 3 on \(XR\). The real \(b\)-release and true multiplicities of corresponding words stay in the comparison. Thus neither change increases the lower envelope.

After fixing the complete real six-label skeleton other than \(X,Y\), their common true release is after \(a,b,u,v\) have all occurred. If the two actual hole counts are \(P\le D\) and \(p\) is the number of \(X\)-holes realizing \(X\prec R\), then the exact group size and the combined child hit weight are
\[
 I=P(D+1),\qquad H=3p(D+1)+\frac32P(P+1). \tag{1}
\]
This includes both original same-hole orders. The original skeleton's score is \((3[vu]+3[cv]+3[Rc]-5)I+H\).

### Both \(c,R\) early

When \(C=R_0=0\) and both leaves are early, set \(g=1,2,3\) for the true zero-hole child slots after the common release, including the actual \(b\)-constraint. For each \(g\) the bare triple (number of skeletons, sum of \(vu,cv,Rc\) hits, sum of \(p\)) is
\[
 (32,54,0),\quad(22,30,12),\quad(16,16,24).
\]
They follow by listing the real orders of \(a,b,u,v,c,R\) before the exterior; in particular if \(b\) is after both leaves the child release is still after \(b\). From (1), the full paired-early contribution is
\[
 S(x,y)=478+293x+105x^2-(26+50x)y\ge322-7x+105x^2. \tag{2}
\]
For the actual late last-leaf hole \(j\) let \(A=x-j+1,\ D=y-j+1\). In the only single-late negative possibility, \(v\) is late and the full 16-prefix family contributes \(-11A(D+1)+48\binom{A+1}2\); a single late \(u\) contributes \(13A(D+1)+48\binom{A+1}2>0\). For both late, the five-prefix family for each fixed pair of real holes is positive when the leaf orders can be paired: its average is \(\tfrac72 A(D+1)+15\binom{A+1}2\). Otherwise \(u\prec v\), and the **whole five-prefix group** (not one skeleton) has \(-4A(D+1)+15\binom{A+1}2\). There are at most four real earlier positive holes in that unpaired case \(j>U\). Allowing \(D\le6\), only \(A=1,2\) owe anything across these rays, to maxima 81 and 54 respectively. At \(x=0\) there is no late leaf; at \(x=1\) only the single-late debt, at most 29, is possible. Thus this entire branch gives \(Q\ge322\) and supplies the genuine early reserve for the other branches.


### \(C=0<R_0\): a possibly negative layer at the first real \(R\)-hole

Keep the true zero-\(R\) reserve of (2). For each positive real \(R\)-hole \(k\), write \(d=y-x\). When the last leaf is in actual positive hole \(j\), put \(t=x-j+1\). Let \(M=-2I+H\) be a solo late \(v\) score and \(N=-I+2H\) the sum for the two leaf orders with the earlier leaf in a specified positive hole. When \(R\) is before the child release,
\[
 M=-\mathcal L(t),\quad \mathcal L(t)=t((t+1)/2+2d),\qquad N=t(2(t+1)-d).
\]
When \(R\) is after the release and \(k\le x\), splitting its real hole gives \(P=t+1,\ D=t+d+1,\ p=k-j+1\); \(M,N\) increase by at least \(2t+d+5,\ 10t+16+5d\) respectively. Include both real orders when \(j=k\). If the earlier leaf was in hole zero, the six true prefix orders carry \(6M\) unpaired and \(6M+3N\) after adding the other leaf order, because only three of the newly matched prefixes supply the genuine \(cv\) hit.

At fixed \(V\), increase \(U\) by one to \(J=U+1\le V\), with \(t=x-J+1\). In \(k<J\) the true early-v orders and shared release supply the \(J\)-layer; after subtracting the possible later debt \(3\sum_{s<t}\mathcal L(s)\), its net is at least
\[
 t\bigl((20+7.5U-.5t)(t+1)+3(U-t)d\bigr)>0
\]
using \(U\ge1,\ t+d\le6-U\) (the extra actual \(R,v\) order in hole \(k\) is included). In \(J<k\le x\) the \(J\)-layer gain is at least \(6[N+10t+16+5d]\); the later debt is bounded by \(3\sum_{s<t}\mathcal L(s)+3\mathcal L(t-1)\), the last term allowing the genuine extra same-hole order at \(k\). For \(t\ge2,d\le6-t\) these, divided by \(t\), are respectively at least 72 and at most 61. If \(J=k\le x\), use the early-zero prefix split \(3N_{\rm before}+3N_{\rm after}\) and the actual shared-hole split \(6N_{\rm before}+3N_{\rm after}\), with later debt at most \(6\sum_{s<t}\mathcal L(s)\) (both \(u,R\) orders in that hole). The net is at least
\[
 -t^3+30t^2+91t+96+(30-9t-6t^2)d.
\]
It is positive at \(t=1\); for \(t\ge2\), \(d\le6-t\) reduces it to \(5t^3+3t^2+7t+276>0\). Thus for \(k\le x\) taking \(U=0\) is a valid lower estimate. If \(k>x\), all \(X\)-holes hit \(XR\), so the late-leaf groups have positive \(M,N\). The two-early groups with one/two remaining zero holes then contribute respectively \(21P(D+1)+18P(P+1)\) and \(4P[2(P+1)-d']\), where \(d'\le7-x\) and the second group has \(P=x+2\). Only at \(x=0\) can the second group owe up to 8, paid by the first.

With \(U=0\) let \(s=x-k+1\) and
\[
 M_{\rm after}(t)=(\tfrac52(t+1)-3s)(t+2)+(t+1-3s)d,\quad t\ge s.
\]
As \(j\) increases these contributions decrease, the true same-hole \(j=k\) gives the separate negative \(R\)-before term, and all later single-\(v\) terms are negative. Hence the partial sums in \(V\) are bounded below by the smaller of the \(V=0\) and full \(V=x\) endpoints; the latter is only an algebraic extension of the real possible prefix. The all-early contribution and the full-\(V\) endpoint are
\[
\begin{split}
 E_k &= \sum_{g=1}^2[(A_gP_g+B_g(k+g))(P_g+d+1)+D_gP_g(P_g+1)],\\
 &P_g=x+g+1,\quad (A_1,B_1,D_1)=(-15,36,18),\quad(A_2,B_2,D_2)=(-28,24,12),\\
 F_k &= E_k+6\left(\sum_{t=s}^{x}M_{\rm after}(t)-\sum_{t=1}^{s}\mathcal L(t)\right).
\end{split} \tag{3}
\]
The true aggregate early matrices for one/two zero-hole slots (both leaf orders) are \((\#,\ vu+cv\text{ hits})=(12,15),(8,4)\), giving the coefficients. The two \(t=s\) endpoints are actual distinct relative orders of \(R,v\). Both \(E_k,F_k\) increase in \(k\): in \(F_k\) reducing \(s\) by one adds \(3(t+d+2)\) to each old later term, and the new term together with the removed old debt is \(3(s+1+d)\).

It suffices to use the following fixed one-variable coefficient identities from (3); they are written in the basis \(1,w,\binom w2,\binom w3\) at the two affine \(d\)-endpoints:
\[
\begin{array}{c|c|c|c}
& w & d=0 & d=6-x\\\hline
E_1&x-1&(364,8,-26,0)&(299,-151,60,0)\\
F_1&x-1&(394,-10,-50,-6)&(239,-295,72,30)\\
F_2&x-2&(834,36,-56,-6)&(778,-223,102,30).
\end{array}
\]
The \(E_1\) left expression is concave and positive at both ends; the right quadratic has negative discriminant. The \(F_2\) left expression is positive at both ends of its concave range, and the right expression has least 434 by increasing first differences. The \(F_1\) left expression decreases to \(-216\), and the right expression has least \(-400\) by increasing first differences. At \(x=1,2\) the latter \(F_1\) lower bounds improve to 239 and \(-56\), respectively. Thus all actual layers \(k\ge2\) are positive and only the first may borrow, at \(x=1,2,\ge3\), respectively from the already real zero-\(R\) reserves at least \(391,593,1111\). Those leave true totals at least \(630,537,711\); \(x=0\) has no layer of type \(k\le x\). No earlier reserve is counted twice.


### \(R_0=0<C\), and then both real positive holes

When \(R_0=0<C\), the actual \(c\)-zero group is already paid. At a genuine \(c\)-hole \(k>0\), the \(Rc\) hit is always true. If \(c\) comes before the child release, unpaired late \(v\) hits \(cv\), and paired late \(u\) hits \(vu\); these earlier-release-side contributions are positive. For the remaining \(c\)-after-release slice put \(\epsilon=[k\le x]\), \(d'=y-x+[x<k\le y]\). At a last-leaf hole \(j\) use the true short length \(A=x-j+1+\epsilon\); the solo loss is \(-A((A+1)/2+2d')\), and the mate-pair contribution is \(A(2(A+1)-d')\). Increasing \(U\) adds, in the new hole, gain divided by \(A\) at least \(16.5(A+1)+3d'\), against subsequent debt divided by \(A\) at most \((A-1)((A+1)/3+2d')\). For \(A\le7,\ d'\le6\) the gain dominates. This comparison is only within the \(c\)-after-release slice; if the later holes have \(c\) earlier they were already positive and discarded. We may use \(U=0\) and pay a widened set \(j=1,\ldots,x\), inserting each earlier zero-hole leaf in its five real orders. With both leaves early, for each leaf order there are five options with \(R\) before the common release and four with \(R\) after it. Writing \(P=x+1+\epsilon\) gives
\[
 5P(2(P+1)-d')+
 4\bigl[(P+1)(2(P+2)-d')+6(P+d'+2)\bigr]
 -5\sum_{A=1+\epsilon}^{x+\epsilon}A((A+1)/2+2d'). \tag{4}
\]
At \(d'=0,7-\epsilon-x\) this has fixed coefficients in \(1,x,\binom x2,\binom x3\):
\[
\begin{array}{c|rr}
\epsilon & d'=0 & d'=7-\epsilon-x\\\hline
0&(140,107,26,-5)&(217,-18,14,25)\\
1&(252,133,21,-5)&(264,-14,39,25).
\end{array}
\]
Use \(\binom x3\le(4/3)\binom x2\) and \(x\le6\). Every such true late-\(c\) hole contributes at least 109, beyond the \(c=R_0=0\) reserve.

Now take \(C,R_0>0\); the true first support forces \(U=V=0\). The early-early and two exactly-one-late modal pieces are the preceding ones. For the residual both-late contribution there are four actual early \(a,b,u,v\) orders for each fixed true leaf order. Hold \(R\) in positive hole \(i\), \(c\) in \(j\). For \(j\le i\le C\), pair each actual \(c\prec R\) choice with the exchanged \(R\prec c\) choice, including the two true orders in a shared hole. When \(i\le x\), the sum per pair of leaf orders/slot exchange is
\[
 2(x+3)(2(x+4)-d)+6(i+j-x)(x+d+4)>0 .
\]
For \(x\le2\) use \(i+j\ge2\); otherwise the \(d=6-x\) lower bound \(6x^2-38x+132>0\) suffices (the other affine endpoint is also positive). At \(i>x\) the \(c\prec R\) member has \(p=P\); apply (1) to get at least \(2P(2(P+1)-d')+6(D+1)>0\) with \(d'=D-P\le8\). The remaining \(R\prec c\) choices are positive from (1), since at least one admissible hole of \(X\) lies before the two actual late labels.

Only \(j\le C<i\) remains unpaired. For \(i\le x\) each leaf-order pair is bounded below by \(3x^2-49x+60i-54\); \(i=4\) owes nothing. Put \(D_2=(49x-3x^2-66)_+\), \(D_3=(49x-3x^2-126)_+\). Since \(C=1\) allows at most one \(j\) each for holes 2 and 3 and \(C=2\) at most two for hole 3, the full first-type debt is at most \(4(D_2+D_3)\). At \(x\ge2\) it is paid by the \(105x^2-7x\) reserve in (2), since \(D_3\le D_2\) and \(129x^2-399x+528>0\). For \(i>x\), only \(x=0,1\) can owe, at most 4 or 2 per actual leaf-order pair. There are at most \(C(R_0-C)\le4\) such hole pairs when the overhang is nonempty, hence debts at most 64 or 32, including all four early skeletons. The \(x=0\) debt is paid by one real \(c\)-late 109 layer (which exists in this branch), and \(x=1\) by (2)'s spare reserve. This gives the same overall bound \(Q\ge322\).

**Original-law calibrations.** Append complete tail \((127,383,895,1919,3967,8063)\) to the real original head, with r4's fixed names. Here \(Z=1132,\ N(ba)=428\), and the five original hits \(vu,cv,Rc,XR,YX\) are \((566,354,532,348,194)\), giving the exact fixed-word minimum 322. Append instead \((23,311,823,1847,3967,8063)\): \((Z,N(ba),Q)=(6356,2704,1874)\). Changing only the first mask 23 to 55 adds \(R\)'s wait to that first point and removes a true late-\(R\) group of 1,808 extensions with five hit counts \((604,1086,0,504,686)\), of score \(-400\). Thus the new whole \((Z,N(ba),Q)=(4548,1940,2274)\). All three examples have true width four and degree nine. The sharpness is of the stronger mathematical fixed-word theorem without minority, not claimed in the strict \(b\)-minority source subclass.

### A separate paper extension allowing naked support 13

Drop only the first normalized-15 preemption condition for outer points that miss \(b\). Keep the two genuine D15 children, complete private chain, D9, width at most five and the true four-name exterior gate “wait for \(c\) or \(R\), or for both leaves.” Allow up to three ordinary exterior points genuinely missing \(b\), keeping the original fixed five-term price. This is an **enlarged mathematical domain**, not a condition used for the native-key transfer. The claim here is \(Q>0\) on each complete true outer word, without strict \(b\)-minority, not a 322 sharp bound on the enlargement.

If \(B=0\), use the preceding theorem. Otherwise \(B>0\) and the first true exterior misses \(b\) and hence \(c,R\); therefore \(U=V=0\) by the same genuine support gate. The actual \(b\)-zero group is exactly the previous model with all its real zero-hole \(b\) positions, and already has its supply. In a true later \(b\)-hole \(l\ge1\), all \(c,R,X,Y\) wait for \(b\); starting at the first actual subhole immediately after \(b\) translates their cutoffs to \(C-l,R_0-l,x-l,y-l\). The two leaf orders are early, each with a single specified \(a\)-prefix. The \(cv\) hit is absent, since \(c>b\) is now later than both leaves.

Use \(x'=x-l,\ y'=y-l\). For the residual \(c\prec R\) choices with \(R\)-subhole \(i\le x'\), the real split lengths satisfy \(P=x'+3,\ K=P-p=x'-i+1,\ D+1\le9\). The paired expression has true positive part \(P(2(P+1)-(y'-x'))\) and possible debt \(6K(D+1)\). The positive part is at least \(3(x'+3)(x'+1)\ge9K\), so a pair owes at most \(45K\). The \(R\prec c\) terms are positive. When \(i>x'\), all \(X\) holes hit \(XR\); only \(x'=0\) can contribute a further loss, each at most 3, with total allowance at most 36. The real late-\(b\) segment contains at most one hole with \(x'=0\).

Using \(C\le3,\ R_0\le4\), summing \(K\) across all actual late holes is bounded by
\[
 \sum_{l=1}^{\min(3,x)}\sum_{i=0}^{4-l}
 (\min(i,3-l)+1)(x-l-i+1)_+
 =
 \begin{cases}
 1&x=1,\\
 5&x=2,\\
 16x-33&3\le x\le6.
 \end{cases}
\]
The fixed column weights after collecting by displacement \(l+i=1,2,3,4\) are \(1,3,6,6\). Pay the resulting \(45\sum K+36\), together with the genuine double-late \(c,R\) debt where applicable, from the same \(b\)-zero reserve. At \(x=1,2,3\) the conservative balances are at least \(307,387,319\). At \(4\le x\le6\), \(D_2+D_3=98x-6x^2-192\), and the remaining lower bound is \(129x^2-1119x+2539>0\) (discriminant \(-57963\)). These are fixed actual-slot payments, not a finite profile search.

For a true width-five D9 calibration use tail \((13,269,799,1823,3903,8063)\) in the same head. Its \((Z,N(ba),Q)=(20370,6294,10686)\). Changing the first two masks to \(15,271\) forces the real \(b\) earlier; the actual counts become \((18726,6294,10734)\). The removed 1,644 late-\(b\) words really score \(-48\). These original schedules clarify which system is widened, not an extra paper alias or a claim about the remaining normalized keys.

## W5 two-chain cid352/r11+r12: true first-gate paper proof for both original directions

**Scope.** This is the W5 D9 \(\texttt{two_chain}\) phase-0/mode-0 original two-alias key, with actual head \((a,b,u,v,c,R,S,T,Z)\) of complete masks \((0,0,1,1,2,7,15,15,47)\), in the true native private-chain entrance \(P\setminus\uparrow a=\{b,c\}\), with inclusive \(\uparrow a\). Here \(Z\) is a label; use \(N\) for the number of original words and \(\delta(ij)=3N(i\prec j)-N\). The original fixed scores are \(Q=\delta(ST)+\delta(TZ)\) for r11, and \(\delta(TS)+\delta(SZ)\) for r12. Interchanging the two roofs in the proof proves the second **fixed** comparison pair; it does not choose a better direction after seeing an outside word. For every complete legal exterior word \(E\) the original conditional **integer sum** is strictly positive. No global or within-word \(b\)-minority assumption is used to prove this stronger statement.

The true first \(F\) of any nonempty \(E\) is a minimal point outside the head and is above \(a\). If it misses \(c,S,T,Z\), then \(F\) belongs to the true \(K_c=P\setminus U(c)\). Its complete support lies in \(\{a,b,u,v,R\}\), so it is already available before the displayed \(Z\). A smaller mask would strictly preempt the frozen mask 47; the only remaining possibility is exactly 47, so in particular it truly waits for \(R,v\). Consequently the four covers below exhaust the first gate: truly above \(Z\); truly above one roof \(S,T\); true mask 47; truly above \(c\). These covers can overlap, and a fixed \(E\) only needs one. The empty \(E\) has the all-early score 1062 below. In each argument \(h_i\) counts the exterior names preceding the first true successor of \(i\) in the **fixed** \(E\) (or \(|E|\) if there is none). A bound on a later index within \(E\) is not a claim that all later labels intrinsically wait for the whole head.

**First point waits for \(Z\).** The names \(a,b,u,v,R,Z\) are then all early. Write \(d=h_c\le2,\ s=h_S\le5,\ t=h_T\le5\), from their genuine head incomparability counts. For two truly late roofs in physical positive holes, put \(m=\min(s,t)\) and
\[
 G=\#(S\prec T)=
 \begin{cases}st-s(s-1)/2 &s\le t,\\t(t+1)/2&t\le s,\end{cases}
 \qquad B=3G-2(st+m).
\]
Each equal hole allows two true orders and gives exactly one hit. For the bare early word \((a,b,u,v,R[,c])\) write \(g\) for the early holes after \(\max(a,b,u,v)\) and \(k\) for the suffix of those holes after \(R\) as well. Its \((g,k,\#)\) rows with \(c\) are \((3,1,8),(3,2,8),(2,1,12),(2,2,3),(1,1,9)\), and without \(c\) are \((2,1,8),(1,1,3)\). Inserting one early roof and \(Z\) has \(k(g+1)\) real words and the \(TZ\) count is the sum of the indices of the last \(k\) holes (one-based); inserting the other early roof multiplies by \(g+2\). Thus with \(c\) early the all-early counts \((N,N(ST),N(TZ))\) are \((750,375,479)\), one early \(T\) gives \((168,106)\) for (total, \(TZ\)), and no early roof gives 51. With \(c\) deleted the corresponding entries are \((114,57,73),(30,19),11\). The early-\(c\) score is
\[
 P=1062-18s+168t+51B\ge543.
\]
For \(s\le t\) the minimum is bounded by setting \(t=s\) and checking the ends of the resulting concave quadratic (\(\ge1047\)); for \(s\ge t\) use \(s=5\), where the margin over 543 is \((t-2)(153t-429)/2\ge0\) for integer \(t\).

For \(c\) late, restore to its \(d\) ordinary positive holes and one extra slot for each of the true late roof insertions in holes at most \(d\); if the roofs share a hole both added slots exist. The resulting additional score is exactly
\[
 d(162-3s+30t+11B)-3\min(s,d)+30\min(t,d)+11C,\quad
 C=\sum_{i\le\min(s,d)}\!\left(3(t-i+1)_+-2(t+[i\le t])\right)
 +\sum_{j\le\min(t,d)}\!\left(3\min(s,j)-2(s+[j\le s])\right).
\]
Here the four possible \(i=1,2\), \(j=1,2\) terms are respectively at least \(-1,-3,-9,-6\), so \(C\ge-19\). The coefficient of \(d\) is at least 39: for \(s\ge t\) take \(s=5\), with difference \((t-3)(33t-72)/2\ge0\); for \(s\le t\) take \(t=s\), giving at least 132 by concavity. When \(d\ge1\) the late adjustment is at least \(39-6-209=-176\), so \(Q\ge367\). If \(d=0\) retain \(Q\ge543\).

**First point waits for a roof.** For \(Q=\delta(ST)+\delta(TZ)\), if \(F>S\) use the following exact conditional comparison. With \(E\) fixed, freeze all real order-polytope coordinates except the three genuinely incomparable roofs. Their intervals are \([L,C_S],[L,C_T],[\max(L,R),C_Z]\), where \(L\) is the last of \(a,b,u,v\). In this branch \(C_S\le C_Z\), because \(S\) stops at \(F\), and every exterior point is after \(F\) in this conditioned exterior word. The \(Z\) interval has both endpoints at least the corresponding \(S\) endpoints. Independently sampling from the three conditional uniform intervals gives \(\Pr(T\prec Z)\ge\Pr(T\prec S)\); integrating in the original conditioned measure gives \(Q\ge N>0\). (Both directions similarly follow whenever the true \(U(Z)\subseteq U(S)\cap U(T)\), without the first-gate assumption.) If \(F>T\), then \(T\) is early. Every word with \(Z\) late earns \(TZ\), hence score at least 1 pointwise; this includes \(R\) late. For \(R,Z\) early, the \(c\)-early reserve is \(1062-18s\ge972\) from the same real matrix above. For each actual fixed positive \(c\) hole, the early \(S\) reserve is 162 and each late \(S\) hole costs 3; the \(c\) insertion can split at most one physical hole, so this costs at most \(3(s+1)\le18\). Nothing is inferred by equal-weight mixing different \(E\).

**First point has true mask 47.** The names \(a,b,u,v,R\) are all early. The \(Z\)-early subfamily has just the same \(Z\)+roof restoration matrices as in the first gate, hence gives at least 367. Fix a true late \(Z\) hole \(j\). If \(c\) is early, the bare \(g\) multiplicities for \(3,2,1\) are \(16,15,9\). Both roofs early give score 750 (\(ST\) hits half and every word has \(TZ\)); one-early/one-late contributes at least \(87(s+t)\), already ignoring positive extra orders at the shared late hole. When both roofs are late the only negative order is \(Z\prec T\prec S\), contributing \(-2\), with one such real order for a fixed hole triple. The support of these orders has at most \(D=m(2s-m+1)/2\) choices of two roof holes, even after dropping the constraint \(i_T\ge j\). Thus the early-\(c\) part is at least \(750+87(s+t)-80D\ge406\). Without \(c\) the same calculation with the bare multiplicities \(8,3\) for \(g=2,1\) gives \(135+19(s+t)-22D\ge-7\). These last two scalar bounds follow by setting \(t=s\) when \(t\ge s\) (concave endpoint bounds 420 and \(-5\)), and when \(t\le s\) optimizing linearly in \(s\); at the adverse endpoint \(s=5\) the relevant quadratics are \(1185-353t+40t^2\) for \(t\ge2\), and \(230-102t+11t^2\) for \(t\ge1\). The omitted \(t=0,1\) endpoints of the first bound and \(t=0\) of the second are nonadverse.

Restoring late \(c\) gives \(d+[j\le d]\le3\) common true slots, plus the extra slots from late \(S,T\) holes at most \(d\); same-hole orders retain each real extra slot. Among \(Z\prec T\prec S\) the former extra occurs for at most 3 choices of \((i_T,i_S)\), the latter for at most \(2s-1\le9\) choices. The entire extra debt is at most \(3\cdot7+2\cdot11(3+9)=285\), leaving each late \(Z\) hole with at least 121. If \(c\) must be early, this same late-\(Z\) calculation gives at least 406.

**First point waits for \(c\).** Fix a true word obtained by deleting the three roofs, and number genuine holes after the common \(S,T\) release by \(1,2,\ldots\). In this clause \(s,t\) denote the actual lengths of the \(S,T\) hole intervals in that word, not just exterior cutoffs \(h_S,h_T\). The true \(Z\) hole interval lies after its additional \(R\) predecessor, with every available \(j\le s\) in the part not already settled by \(C_Z\ge C_S\). For each fixed \(j\), insert \(T\) in original hole \(k\): retain both orders if \(k=j\). Inserting \(S\) then has \(s+[k\le s]+1\) slots, of which \(\min(s,k)+[Z\prec T]\) hit \(ST\). The score for \(T\prec Z\) is \(A_k=s+2+3k\) if \(k\le s\), and \(4s+1\) otherwise; for \(Z\prec T\) it is \(B_k=3k-2s-1\) if \(k\le s\), and \(s+1\) otherwise. Therefore
\[
 Q_j=\sum_{k\le\min(j,t)}A_k+\sum_{j\le k\le t}B_k,\qquad
 Q_1=s+5+\tfrac32 m^2+(\tfrac12-2s)m+(t-m)(s+1).
\]
For \(j<t\) when both next slots are relevant, \(Q_{j+1}-Q_j=3s+6\); for \(j>t\) only the positive \(A\) terms occur. Since \(s\le8\) from the exterior cap 5 plus retained head names and the base hole, the completed-square estimate \(4s+11-(2s-\tfrac12)^2/6>0\) covers the \(2\le j\le t\) part. First set aside the subfamily with all \(a,b,u,v,c,R\) early: its \(Z\)-early reserve is at least 543 and every late \(Z\) hole is positive by the preceding calculation. Outside that subfamily, if \(R\) is after the common release there is no \(j=1\); otherwise one leaf is late. When \(R\) is before the common release and a leaf is late, the rest of the bottom word contains only real exterior labels, giving \(s\le5\) and first available \(j=1\). With at least two \(Z\) holes, \(Q_1+Q_2\ge5s+16-(2s-\tfrac12)^2/3>0\) if \(t\ge2\), while \(t=1\) has \(Q_1=7-s>0\). With only one \(Z\) hole, \(s\le4\) gives \(Q_1\ge(3/2)(m-2)(m-3)\ge0\); for \(s=5\) the identity \(Q_1+5=(m-3)(3m-10)/2+(t-m)(s+1)\) gives at most 5 debt. Negative words require \(h_S=5\), first positive release hole, \(h_Z=1\) and \(R\) earlier than the release, so \(v\) is the last leaf (as \(u<R\) is true). There are at most 18 such bottom words in one fixed \(E\): nine with \(u,R\) early (the three permissible early orders before restoring \(c\) give \(3,2,4\)), six with \(u\) early and \(R\) at the first exterior hole before \(v\), and three with all \(u,R,v\) there and in that order. Charge their at most 90 once to the disjoint all-early reserve just set aside. The resulting full score is at least \(543-90=453\) in this cover; no deletion words are given equal artificial weights.

**Exact calibrations and grades.** Appending true complete masks \((319,831,1983,4031,8127)\) to the head gives true W4, degree 9, \((N,N(ba),N(ST),N(TZ),Q)=(2538,848,864,1009,543)\), attaining the \(d=0\) gate bound but not strict \(b\)-minority. The true tail \((303,815,1983,4031,8127)\) gives \((3768,1178,1290,1383,483)\) with strict minority and actual late \(c\) slots; 367 is just the universal lower bound of that calculation. Tail \((55,831,1855,4031,8127)\) gives \((5554,1942,2173,2261,2194)\) and one actual roof-deleted word \((0,1,2,5,4,9,3,10,11,12,13)\) with \((N,N(ST),N(TZ))=(28,10,7)\), so its contribution really is \(-5\); the full original score stays positive. These calibrations are not load-bearing sign scans. The two-alias joint proof is paper and independently reviewed. Of the two original aliases, r11 already had direct P; this replaces the finite side of r12 only. The official normalized-key receipt is separate; neither same-cid r1/r3 nor r9/r10 is part of this transfer.

### Both widths: cid352/r1+r3 uses the same paper theorem, with a different exact source key

The frozen 085 \(\texttt{two_chain}\) phase-0/mode-0 original \(\texttt{records[351].rows[0]/rows[2]}\) has the same **physical** head as above, \((a,b,u,v,c,R,S,T,Z)\) with complete masks \((0,0,1,1,2,7,15,15,47)\). The candidate reference here places \(R\prec_T c\), whereas the preceding r11/r12 source key has \(c\prec_T R\). The candidate reference is not a true comparability or a renumbering of \(K_c\). The prior theorem sums the same physical two scores on every complete true exterior word and uses neither candidate ordering of \(c,R\).

| Original alias | One-based flattened ordinal | Full original reference | Original colex | Original fixed score |
|---|---:|---|---|---|
| cid352/r1 | 1240 | \(\texttt{012354867}\) | \(\texttt{[[13,1],[15,1]]}\) | \(\delta(TS)+\delta(SZ)\) |
| cid352/r3 | 1242 | \(\texttt{012354876}\) | \(\texttt{[[13,1],[16,1]]}\) | \(\delta(ST)+\delta(TZ)\) |

The true canonical argument is still in \(K_c=P\setminus U(c)\) and uses its actual \(c\)-anchored physical head. For a genuine first exterior \(F\) missing \(c,S,T,Z\), its entire support is within \(\{a,b,u,v,R\}\), it belongs to \(K_c\), and it can already be chosen at the displayed real mask 47 (after the two 15s). A mask below 47 would strictly preempt; hence \(F\) has true mask 47, irrespective of the placement of \(c\) in the candidate reference. The same four first-support covers and actual equal-hole multiplicities therefore apply to both aliases as stated, without using global or within-word \(b\)-minority. This is a **new exact source binding of the previous paper proof**, not a new theorem.

This normalized tag is \(\texttt{["two_chain",[0,[0,1,2,3,5],[0,0,1,1,7,2,31,15,15],0]]}\). Bare typed tag SHA-256 \(\texttt{cee5a51765a1e78c55712901813a2a0ca4f5449ee235f48575997cca1c1ac4f5}\); full group including original colex \(\texttt{0e36b30bd2f111942a6c252a317906de1c406c1ef8b5f3e5d24576e792a27dc6}\) (compact terminal-LF serialization). The frozen mixed-F rosters independently include the group in [W4](https://github.com/YinzhuCheng/one-third-two-thirds/blob/472c46ce9cc5cfaaf583611b2242160daa1d46a6/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L146-L148) and [W5](https://github.com/YinzhuCheng/one-third-two-thirds/blob/c40331ac77c4fbc85c4a721eb71e41ee4e3c8b02/research/d9/D9_W5_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L173-L176). Only r1/1240 actually replaces finite: V314 item 155, held head 511, q9-support2 completion line 124 and independent audit line 197 (\(\texttt{1240 511 0 28 2 0}\)). r3/1242 already has the independent whole-scope W185 paper receipt. The already distinct r9/r10 and r11/r12 are not counted in either transfer.

### Separate roof-budget and asymmetric-head results (no original-key credit)

Use the true private chain \(P\setminus\uparrow a=\{b,c\}\), with \(\uparrow a\) inclusive. Fix the entire actual exterior word. These theorems concern a fixed original integer price in that word, not a per-word selection of a favorable direction. No strict \(b\)-minority is used. Unlike the native cid352 admission, the results below are **mathematical enlargements or different heads**, and do not add any grade receipt.

**Common roof formula.** For the price \(\delta(AB)+\delta(BZ)\), register \(A,B\) in that order (either can be the fixed physical \(S\) or \(T\)). After their common release, if that release is before \(Z\), let \(g\) be its genuine gaps before \(Z\) and let \(p,q\) be the true additional \(A,B\) gaps after \(Z\). The original signed sum is exactly
\[
 F_g(p,q)=\tfrac52 g(g+1)+g(p+q)+B(p,q),\quad
 B(p,q)=
 \begin{cases}pq-\tfrac32p^2-\tfrac12p&p\le q,\\
 \tfrac32q^2-\tfrac12q-2pq&p\ge q .
 \end{cases}
\]
Both roofs before \(Z\) yield \(g(g+1)\) words, with \(AB\) in half and \(BZ\) in all. One on each side gives score 1 per word; if both follow \(Z\), count the two true shared-gap orders separately. If a roof's deadline is before \(Z\)'s outside gap, every restoration already has at least one of the two price hits.

#### Symmetric true two-15 head: five roof gaps, or one fixed roof at degree ten

With the actual cid352 physical head and fixed \(Q_S=\delta(TS)+\delta(SZ)\), write \(p\) for the after-\(Z\) slots of \(T\) and \(q\) for those of \(S\). First suppose \(h_S,h_T\le5\) with **no cap on \(h_c\)**. Alternatively let \(\nu(T)\le10\), all other points of degree at most nine, width at most five, and use \(h_c\le2,\ h_S\le5,\ h_T\le6\), now genuine degree consequences. Then \(Q_S>0\) in the first domain and \(Q_S\ge8\) in the second; 8 is sharp. There is no canonical first-gate restriction in these statements.

Fix the true skeleton deleting \(v,c,S,T\). It has \(L_0=\max(a,b,u)\prec R\prec Z\). After a specific \(c\) restore, there are \(G\ge2\) true skeleton gaps after \(L_0\) and before \(Z\). Reinsert \(v\): any true \(g=1\) landing gives the whole sequence \(1,\ldots,G\), plus an additional earlier \(v<L_0\) landing with \(g=G\); otherwise all landings have \(g\ge2\). The proper release remains before \(Z\) since \(v<Z\). For \(q\le6\), the three one-variable endpoint bounds on \(F_2,F_1+2F_2,F_1+F_2+2F_3\), respectively, at \(p\le5,6,7\) are \((13,21,80),(9,7,65),(3,-12,43)\). To derive these, in \(p\le q\) take \(q=p\) and use concavity; in \(p\ge q\) the slope in \(p\) is constant at fixed \(q\), and the surviving quadratic in \(q\) is minimized at its integer endpoint/vertex. When \(Z\) is in a positive exterior gap \(j\), the only additional splitter after it can be \(c\), so \(p\le h_T-j+2\). The only potential loss is \(G=2,p=7\) with \(g=1\) available, requiring first positive \(Z\) gap and split by a true late \(c\). There are at most two such \(c\) placements. Restoring the same \(c\) between \(L_0,R\) always works (its true predecessor \(b\) has arrived), gives \(G=3,p=6\), and pays both possible debts using that **one** genuine restore. Positive-\(Z\) groups therefore have nonnegative total; their bound 7 need not give 8 on their own.

The zero-\(Z\) groups always exist (place the entire genuine ideal before the exterior word). For \(p=h_T+1,q=h_S+1\), the complete deleted-\(c\) count uses three orders of \(a,b,u\) and yields \(A=3F_1+8F_2=135+19(p+q)+11B\). Real zero-\(c\) choices before \(L_0\), between \(L_0,Z\), after \(Z\) have counts \(3,6,3\), giving \(E=912+84p+117q+51B\). Each actual positive \(c\) gap \(j\) contributes exactly \(A(p+[j\le h_T],q+[j\le h_S])\). For five roof gaps, the \(p\le q\) subdomain has positive terms by the equal-window endpoint bound; for \(p\ge q\), use \(p=6\) and get \(E\ge543,\ A\ge39\), each split adjustment \(\ge-30\). At most five \(c\) gaps split either roof; every remaining \(c\) gap adds a positive deleted-\(c\) term. This is why the actual \(c\) horizon need not be bounded. With one fixed roof reaching six gaps, only \(p=7\) remains. For \(q\le2\) the reserve at least 561 pays two losses at most 113 apiece. For \(q\ge3\), evaluate zero and two restored \(c\) gaps: the first reserve is at least 234 and the full value is \(1782+109.5q^2-881.5q\ge8\) (integer minimum \(q=4\)). The one-gap value lies in between. Thus the zero-\(Z\) group supplies the global 8.

Four complete calibration tails are \((303,815,1855,3967,8063)\), \((303,815,1839,3967,8063)\), and each with \(16255\) appended. Their respective \((N,N(ba),Q_S)\) are \((4456,1400,514),(5178,1594,492),(4925,1550,8),(5721,1764,-105)\), all true width four. Changing only \(c\)'s third gap gives the exact losses 22 or 113; the extra joint 74 words carry only 19 \(SZ\) hits and no new \(TS\), for the difference \(-91\). The last example has **both** \(c,T\) at degree ten, not a counterexample to the single-roof result. The true width-five positive-\(Z\) pressure tail \((1,815,1855,3967,8063,16255)\) has \(N=23495,\ N(ba)=6795,\ Q_S=6248\). On the genuine \(v,c,S,T\)-deleted word \((1,0,9,2,5,8,10,11,12,13,14)\) one actual early \(c\) group of score 98 pays two later groups of \(-9\) each; do not reuse it or mix exterior words.

#### Asymmetric true head: fixed \(Q_T\) at \(M=39\), combined price at \(M=15,39,47\)

Take the genuine masks \((0,0,1,1,2,7,13,15,M)\) instead. For \(M=39\) the fixed \(Q_T=\delta(ST)+\delta(TZ)\) has \(Q_T\ge129\) in true width at most five and D9; in this paragraph \(p\) counts \(S\)-gaps and \(q\) counts \(T\)-gaps. First add the real edge \(b<S\). Each lost word has \(S\prec b\prec T,Z\) and contributes at least 1, so this law can be used only if that leftover is accounted for. Use the original caps \(h_S\le4,h_T\le5,h_c\le2\). As before \(L_0<R<Z\), but \(M=39\) permits \(v\) after \(Z\). The \(v\)-late negative debt in a fixed skeleton is at most
\[
 D(p,q)=\sum_{i=0}^{\min(p,q)-1}[-B(p-i,q-i)]_+ .
\]
For \(p\ge q\) this is \(\binom{q+2}3+(p-q)q(q+1)\); for \(p\le q\) it is at most \(\binom{p+2}3\). In positive \(Z\) gaps \(F_2\ge13\); the bound on \(F_1+2F_2-D\) is 12 for \(p\le4\) and \(-14\) for \(p\le5\). In the \(p\ge q\) half it is \(35+5p+5q^3/6+(5-p)q^2+(19/6-7p)q\), checked at the specified \(p\) endpoint by its adjacent differences; in the other half use the equal-window endpoint. When \(G\ge3\), add \(2F_3-F_2>0\) from the genuine longer release. The only remaining \(G=2,p=5\) arises from first positive \(Z\) hole and late \(c\) splitting \(S\); at most two actual debts of 14 are covered by one early \(c\) restore between \(L_0,R\), giving at least 55 in its own real group. If \(v\) cannot go after \(Z\) there is no late-\(v\) debt.

For zero \(Z\) use \(A,E\) as above with the interchanged physical roofs. The twelve zero-\(c\) skeletons incur nine debts \(D(p,q)\) and three \(D(p+1,q+1)\). Add back the \(S\prec b\) words: real zero-\(c\) restores contribute \(66+6q\); a real hole \(j=1,2\) for \(c\) contributes \(16+2q+2[j<q]\). These counts follow from the two true leaf orders in \(a,u/v,u/v,S,b,R,Z\), with the three zero-\(c\) possibilities giving \(3,3,2\) early \(T\) slots and \(q,q,q+1\) late slots in each of the two leaf orders; each prior \(T\prec Z\) order is worth 4 and each other order worth 1. Thus the reserve is \(C=E-9D(p,q)-3D(p+1,q+1)+66+6q\); the \(j\) adjustment is \(L_j=A(p_j,q_j)-3D(p_j,q_j)+16+2q+2[j<q]\) where \(p_j=p+[j<p],q_j=q+[j<q]\). With \(p\le q\) use the equal-length lower endpoint and the binomial debt cap: \(C\ge765,L_j\ge-20\). With \(p\ge q\) use \(p=5\); \(q=1,2\) give \((C,L_1,L_2)=(897,132,132),(543,-74,14)\). For \(q=3+w\) the reserve and full two-gap totals are \(363+54w+294\binom w2+60\binom w3\) and \(129+88w+444\binom w2+90\binom w3\); the intermediate level lies between. Hence 129 is sharp (true tail \((295,807,1983,4031)\), \(N=4260,N(ba)=1360\)). Adding \(b<S\) alone would give \(-3\); these removed real words supply the necessary 132.

The two fixed roof directions cancel in their sum
\[
 J=Q_T+Q_S=3[N(SZ)+N(TZ)]-N.
\]
For \(M=15,39,47\) this is strictly positive on each complete true exterior word in the same width/degree scope. This is **not** a fixed inverse bank for a single reference: both opposite roof comparisons were used. Add \(b<S\) as above, which deletes words of \(J\ge2\). Replace \(F_g\) by \(H_g=5g(g+1)+2g(p+q)-pq-m\), \(m=\min(p,q)\) (scores 5,2,−1 for both before, split, both after \(Z\)); the exact late-\(v\) debt upper bound is \(D_J=2\binom{m+2}3+|p-q|\binom{m+1}2\). For \(M=39,47\), at positive \(Z\) use \(H_2\ge36\), \(H_1+2H_2-D_J\ge-10\), improved to 38 for \(p\le4,q\le5\), from the linear slope \(10-3m-\binom{m+1}2\) at fixed \(m\). The same early-\(c\) restore pays at most two exceptional \(p=5,G=2\) debts; \(M=47\) in fact has no late-\(v\) branch. At zero \(Z\), the \(A,E\) expressions become \(270+38(p+q)-11(pq+m)\) and \(1824+201(p+q)-51(pq+m)\); the latter is at least 1824. The late-debt sum is at most 1164, and at most two positive \(c\) gaps can each owe 163 (use \(A\ge236,D_J\le133\) in the expanded window), leaving at least 334.

For \(M=15\), \(Z\) waits for the two leaves but not \(R\). At positive \(Z\), hold the actual skeleton with \(c,R,S,T\) deleted, counting the real restores after \(L=\max(a,b,u,v)\). If \(c,R\) both precede \(Z\), \(H_g\ge4\). With one following \(Z\) the debt is at most 3. If a negative layer actually occurs and the other point is before \(L\), place the late point between \(L,Z\) as its unique donor: the negative layer forces enlarged windows \(5,6\), so the unsplit \(4,5\) donor has \(H_2=42\ge36\) against at most four such debts. If both follow \(Z\), each debt is at most 12 with at most ten true restores. When those debts really occur the enlarged windows are each at least 3, so after moving both labels back each residual window is at least 1. Both same-hole orders between \(L,Z\) thus pay at least \(2\cdot70\). No such donor lower bound is asserted on empty debt branches. The remaining one-between restores are nonnegative. At zero \(Z\) the eight true orders of \(a,b,u,v\) have 12,3 slots for \(c,R\) before \(L\) respectively and 9 two-label before-\(L\) realizations. With \(H_g^{+i}=H_g(p+i,q+i)\) their zero-\(c,R\) reserve is \(9H_1+15H_2+16H_3+15H_1^{+1}+16H_2^{+1}+16H_1^{+2}\ge2010\). A late \(R\) layer costs at most 56, a late \(c\) layer supplies at least 52, by the two affine regions split at \(p=q\); an actual double-late restore can owe 184 over the eight orders. For \(d=h_c\le2,r=h_R\le4\) the real total is at least \(2010-56r+52d-184(dr+\min(d,r))\ge50\). No variable cutoff scan carries these fixed endpoint payments.

For true calibrations, \(M=39\) tail \((295,807,1847,3967,8063)\) gives \((Q_S,Q_T)=(-791,2581)\); adding exactly \(v<Z\) gives \(M=47\), tail \((303,815,1855,3967,8063)\), and \((604,2626)\). The 1,440 removed words all place \(Z\prec v\), missing \(SZ,TZ\); their respective \(TS,ST\) counts are 495 and 945 and their old prices are \(-1395,-45\). In \(M=15\) tail \((271,783,1823,3871,8063)\) has \(J=1298\) and adding \(b<S\) leaves \(J=50\). With \(M=7\), true D9 tail \((263,775,1815,3871,8063)\) gives both fixed prices negative \((-14036,-776)\). That defeats the enlargement to \(M=7\), not the existence of a balanced pair. All these new head and budget mechanisms leave the original cid352 keys and grade totals unchanged.

### Native cid322/r2: one exact asymmetric-roof original key, unchanged price

This is the exact frozen 085 \(\texttt{two_chain}\), phase 0/mode 0, \(\texttt{records[321].rows[1]}\), one original alias (one-based ord1113). The true physical head is \((a,b,u,v,c,R,S,T,Z)\) with complete masks \((0,0,1,1,2,7,13,15,47)\); full original reference \(\texttt{012345867}\), colex \(\texttt{[[14,1],[16,1]]}\). As fixed physical pairs the score is \(Q_S=\delta(TS)+\delta(SZ)\), not the combined price of the preceding mechanism. Normalized tag \(\texttt{["two_chain",[0,[0,1,2,3,4],[0,0,1,1,2,7,47,13,15],0]]}\), bare compact-LF SHA-256 \(\texttt{643d07a642bdb2b29219dea7a6e52e33d4d553fd1ea4756448306038e14d5ad9}\); full group (singleton list of tag and original colex alias group) \(\texttt{39e486efcc138d2f852bc5d9bc3ced59433942fbf3d569a1bc640f06d46fa915}\).

**Fixed-word paper reduction.** Work in the actual original canonical \(K_c=P\setminus U(c)\). If the first true exterior point \(F\) misses \(c,S,T,Z\), it is in \(K_c\) and, having no outside predecessor, its complete actual predecessors are contained in \(\{a,b,u,v,R\}\). It is available before the displayed true 47, so any smaller complete mask would strictly preempt 47. Thus it has actual mask exactly 47. This gives the same four genuine first-support alternatives as for the true two-15 head. Now add the real comparison \(b<S\), and close transitively. Since \(b\) is minimal, all new strict relations start at \(b\); the true head becomes the two-15 head, degree and width do not increase, and the same genuine outside word is still possible (the whole ideal may precede it). Each of the four already proved true first-support alternatives persists after the added edge; in the exact-47 case no predecessor other than previously present names is gained. There is no reliance on the canonical \(K_c\) of the strengthened poset retaining the old encoding: we use the four gates proved for the actual original poset. Apply the fixed two-15 per-word proof to the retained original words. Every removed word has \(S\prec b\prec T,Z\); hence it misses \(TS\) but hits \(SZ\), with exact score \(+1\). Adding them back preserves strict positive \(Q_S\) on the same complete real exterior word. Neither the proof nor this weighted sum needs strict \(b\)-minority.

The actual positive finite baseline independently bound this exact alias in V314 \(\texttt{NEW_NATIVE_BINDS}\) item 108, full held head 511, with q9-support2 completion line 124 and independent audit line 182: \(\texttt{1113 511 0 28 146 0}\). This is 28 retained diagrams of old minimum 146, not 28 new proofs and not a retirement of shared V314 machinery. Compare both matched exact ledgers, not same-cid r1/r7 or r5, and not the true double-15 cid352 branches. Two actual checks of the reduction are:
| Complete extra tail | Before \(b<S\) \((N,N(ba),N(TS),N(SZ),Q_S)\) | After \(b<S\) |
|---|---|---|
| \((95,895,1919,3967,8063)\) | \((2788,892,561,2207,2728)\) | \((2680,892,561,2099,2620)\) |
| \((47,575,1855,4031)\) | \((9523,3054,5240,4214,9316)\) | \((9369,3054,5240,4060,9162)\) |

They have actual widths four and five, respectively, both with degree nine and strict original \(b\)-minority. The second has authentic first exterior 47. The +108 and +154 differences are precisely the original removed words, each worth one.

### Native ord269/270 / cid83 r2+r3: two true 47 sisters and the same original three inverses

**Exact original entrance.** Frozen 085 \(\mathtt{two\_chain}\), phase/mode \(0/0\), zero-based \(\mathtt{records[82].rows[1:3]}\), flat positions 268/269. The true physical eight-head lower ideal \((a,b,u,v,c,R,6,7)\) has complete strict masks \((0,0,1,1,2,3,47,47)\). Ord269/cid83 r2 has original literal \(\mathtt{01235476}\), and ord270/cid83 r3 has \(\mathtt{01235467}\); each has physical colex \(\mathtt{[[3,1],[8,1],[9,1]]}\). Take the first 47 name of the actual original word as \(X\) (physical 7 or 6 respectively), and the other as \(Y\). Both sisters truly wait for \(a,b,u,v,R\). This includes \(R<X\); no edge is removed. The original inverses are \(vu,cR,Rv\), with
\[
J=\delta(vu)+\delta(cR)+\delta(Rv),\qquad \delta(xy)=3[x\prec y]-1.
\]
No comparison involving the roofs is added to the price.

**True partition of each outside order.** Keep \((a,b,u,v,c,R,X)\) as a true seven-name lower ideal and put the physical \(Y\) into the full exterior word \(E\), together with all other genuine exterior labels. Do not reselect the original canonical order, change any relation, or reweight any completion. Every originally exterior point is strictly above \(a\) by the native \(P\setminus\uparrow a=\{b,c\}\), and \(Y\) is also above \(a\). In particular the first exterior point \(F\) exists and \(a\) is early. If \(F=Y\) or \(F\) succeeds \(X\), then \(F\) succeeds \(u,v,R\). Otherwise, if \(F\) misses \(c\), it belongs to the full original \(K_c=P\setminus U(c)\), has no predecessor in \(E\), and misses \(X\). Its complete strict predecessors thus lie among \(a,b,u,v,R\), with mask at most 47. A smaller true mask after the six original core names would strictly preempt the first 47 in the complete \(K_c\) order. Hence in this case its actual mask is 47 and it succeeds \(u,v,R\). The two gates, \(F\) succeeding \(c\), and \(F\) missing \(c\) but succeeding \(u,v,R\), exhaust \(E\).

The fixed true short-head counts, with the indicated late names reinserted after the early block, are
\[
\begin{array}{c|r|rrr|r}
\text{early names}&N&vu&cR&Rv&J\\
a,b,u,v,c,R,X&88&44&38&37&93\\
a,b,u,v,c,R&70&35&38&30&99\\
a,b,u,v,R&18&9&0&7&-6
\end{array}
\]
In the last row \(c\) is late and \(X\) can be appended as the only possible last early name or kept late. These fixed moments can be checked by deleting a genuine maximal name and summing the underlying arrangements and their three inverse hits. To obtain the first row from the second, insert \(X\) after all of \(a,b,u,v,R\). Each of the 70 orders has a final slot; exactly the 18 with \(c\) last have one extra slot before \(c\). The latter short block has hits \(9,0,7\) for the three comparisons and adds \(-6\), giving \(99-6=93\).

**First point succeeds \(c\).** Then \(c,b\) are early. If \(R\) is late, \(cR\) hits. If \(R\) is early and \(v\) late, \(Rv\) hits; if \(R,v\) are early and \(u\) late, \(vu\) hits. All three classes are individually nonnegative in the original score. In the remaining group the six core names are early. Early \(X\) gives score 93; each actual late \(X\) hole gives 99, with any true deadline checked on the same \(E\). The entire exterior fibre is therefore at least 93.

**First point misses \(c\) and succeeds \(u,v,R\).** The only possible late head names are \(c,X\) (since \(R\) succeeds \(b\)). Let \(k=h_c,x=h_X\) be their actual late hole counts in the full \(E\). These are initial windows. The two names are genuinely incomparable. If both are late, the number of real placements is \(kx+\min(k,x)\), keeping both named orders in a shared hole. The exact fibre score is
\[
J_E=93+99x-6(k+kx+\min(k,x))
   \ \ge (93-6k)(1+x)\ \ge69 .
\]
The final inequality is D9 on \(c\): already incomparable to \(a,u,v,R,X\) in the retained head, it has at most four more incomparable labels before its first actual exterior successor. This count includes \(Y\) if it is before that successor, and includes the genuine final hole when there is no successor. Thus the possible actual \(X\) holes are not cut down using the size of a shorter calibration tail.

**Two genuine calibrations, not minority assertions.** With \(X=6,Y=7\), append absolute mask 19 to the true eight-head. This is width four and maximum incomparability degree six; 19 is above \(c\), so \(K_c\) is exactly the original eight head names. The fixed \(E=(8,7)\) gives \((N,J,N(ba))=(436,783,204)\), and the full original law gives \((736,1050,324)\). Instead append \((47,47)\), giving width five and maximum incomparability degree eight. The full \(K_c\) after the six core names has four interchangeable true 47 names; keeping \(X\) first in this part is legitimate. The fixed \(E=(7,8,9)\) gives \((568,300,216)\), and the full law gives \((3408,1800,1296)\). Neither example is strict \(b\)-minority. This premise is not needed: adding the integer scores over the real exterior words gives strictly positive original score for either literal, impossible if all its three fixed inverse probabilities are strictly below \(1/3\). There is no replacement score or exact-width-five hypothesis. [Sharp extension when only the true degree of c is capped](#the-sharp-d47-local-degree-threshold-for-the-original-three-score).

### Native ord271 / cid84 r1: a true \(47<111\) pair, same three-score proof

The exact frozen 085 \(\mathtt{two\_chain}\) entrance is phase/mode \(0/0\), zero-based \(\mathtt{records[83].rows[0]}\), flat 270. The physical head \((a,b,u,v,c,R,X,Y)\) has complete masks \((0,0,1,1,2,3,47,111)\), and the sole original literal is \(\mathtt{01235467}\) with natural physical colex \(\mathtt{[[3,1],[8,1],[9,1]]}\). Keep the original \(J=\delta(vu)+\delta(cR)+\delta(Rv)\), \(\delta=3[\prec]-1\). Unlike the two incomparable sisters in the [ord269/270 proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/a0e3d2741d8989ea6d44d1bc2df91492883e3e72/research/d9/D9_SHORT_CHAIN_ANALYTIC_CROSSWALK_AND_SHARED_STOPPER.md#L2546-L2576), this head has \(X<Y\) as well as \(R<X\).

Fix the complete genuine exterior word \(E\) outside the retained seven-name lower ideal \((a,b,u,v,c,R,X)\). The actual \(Y\) stays in \(E\); no relation or deadline is removed and the full original \(K_c=P\setminus U(c)\) entrance is not recomputed. If any point outside these seven names misses both \(c\) and \(X\), choose a true minimal one in that set. Any of its exterior predecessors would also miss both, so there are none; \(Y\) in particular is not such a predecessor. Its complete predecessors are confined to \(a,b,u,v,R\), giving a mask at most 47. It belongs to \(K_c\), and after the actual first seven head names it could be taken before \(Y111\), strictly improving the original complete mask sequence. This contradiction proves that every exterior label succeeds \(c\) or \(X\). Thus the first real exterior point either succeeds \(c\), or misses \(c\) but succeeds \(X\). The latter includes \(F=Y\). Also every exterior label follows \(a\), by the original \(P\setminus\uparrow a=\{b,c\}\) and by \(a<Y\) for the removed head name.

The fixed seven-head moments \((N,N(vu),N(cR),N(Rv);J)\) are those of the [same retained head above](https://github.com/YinzhuCheng/one-third-two-thirds/blob/a0e3d2741d8989ea6d44d1bc2df91492883e3e72/research/d9/D9_SHORT_CHAIN_ANALYTIC_CROSSWALK_AND_SHARED_STOPPER.md#L2546-L2576): all early \((88,44,38,37;93)\), only \(X\) late \((70,35,38,30;99)\), and \(c\) late with \(X\) early \((18,9,0,7;-6)\). They count physical head permutations, not a test over outer cutoff tuples.

If \(F>c\), then \(a,b,c\) are early. Any remaining late \(R\) gives a \(cR\) hit, or early \(R\) and late \(v\) give \(Rv\), or early \(R,v\) and late \(u\) give \(vu\). Each of those actual words is nonnegative. In the remaining actual words, the six core labels are early; the all-early head gives 93 and each true available late \(X\) hole gives 99. Since \(Y\) is a genuine successor of \(X\), its position is a true upper cutoff for that insertion if it is the first such successor. This is a restriction on \(X\)'s actual coarse exterior hole, not a claim that \(X\) is immediately adjacent to \(Y\) in a completed word: a fine order \(X,c,Y\) within the last shared coarse hole can be legal, but a reverse \(Y,X\) order cannot be used.

If \(F\) misses \(c\), it succeeds \(X\), hence \(a,b,u,v,R,X\) are early. Only \(c\) may be late. It has five genuine head incomparables \(a,u,v,R,X\), hence \(k=h_c\le4\), counting actual exterior names before its first true successor, including \(Y\) if it occurs there, or to the real end if there is no successor. Thus the fixed group is exactly \(J_E=93-6k\ge69\). These two true first gates prove the original price is positive under the same original law, with no \(b\)-minority assumption or change of width. No auxiliary bank is invoked.

For one genuine width-four, degree-six calibration, append the absolute mask 19 (actual \(e>c\)) to the physical eight-head. This keeps the full original \(K_c\) prefix. The two true exterior words are \(E=(e,Y)\), allowing one actual late \(X\) hole and giving \((N,J,N(ba))=(262,438,120)\), and \(E=(Y,e)\), with no late \(X\) hole and \((106,87,42)\). The original joint law gives \((368,525,162)\). These are two genuine exterior words of one poset; both retain \(X<Y\), and neither asserts sharpness of 69 or strict \(b\)-minority.

### Three freely rooted leaves: a sharp \(b\prec a\) bound using only the degree of \(c\)

This is a mechanism, not a catalogue admission. Let \(P\) be a finite poset with actual complete strict predecessor sets
\[
D(a)=D(b)=\varnothing,\quad D(c)=\{b\},\quad D(R)=\{a,b\},\quad D(u_i)=\{a\}\ (1\le i\le m).
\]
Every other actual point either succeeds \(c\), or succeeds \(R\) and every \(u_i\). There is no requirement that successors of \(c\) themselves succeed \(a\), and no width restriction or restriction on other relations between exterior points.

For \(m=3\), if \(c\) has at most nine actual incomparable points, then under the original uniform linear-extension law
\[
\Pr(b\prec a)\ \ge\ \tfrac13 .
\]
Equality holds exactly when (i) \(a\) precedes every retained name in the poset obtained by deleting \(a,b,c\); (ii) \(c\) has exactly nine incomparable points in \(P\); and (iii) every retained point incomparable to \(c\) precedes every strict successor of \(c\) in the true partial order. If \(c\) has no strict successor, (iii) is vacuous. Equivalently there are exactly four true exterior points missing \(c\), and each true \(c\)-successor succeeds all four: all of those points wait for the four head names \(R,u_1,u_2,u_3\), so this equivalent form also entails (i) and (iii).

**Proof.** Fix a genuine complete bottom word after deleting \(a,b,c\). Let \(n\) be its number of legal \(c\)-holes, including the initial hole: equivalently \(n\) is one plus the number of bottom names before the first actual \(c\)-successor, or one plus the bottom length if none. Let \(t\) be the length of its initial run of the distinguished leaves \(u_i\). First count the words with \(a\) before all bottom names. At zero hole for \(c\) the actual early orders are \(abc,bac,bca\), with two hits of \(b\prec a\); the difference \(N-3N(ba)\) is \(-3\). If \(c\) uses later hole \(j\in\{1,\ldots,n-1\}\), the first non-leaf bottom name before \(c\), if present, must be \(R\): every other name not succeeding \(c\) waits for \(R\) and all the leaves. Hence the true \(b\)-holes are \(0,\ldots,\min(t,j)\), since \(b\) must precede both \(c,R\). The zero hole has two actual \(ab\) orders, and each further \(b\)-hole gives one word. Exactly one word hits \(b\prec a\), so the difference is \(\min(t,j)-1\). These are all constraints on \(b\): every other name is above \(c\) or \(R\).

The remaining true words, with \(a\) after some bottom name, only decrease the difference. Their actual first bottom name cannot succeed \(a\); it must therefore succeed \(c\), so \(b\prec c\prec\text{first bottom name}\prec a\), and each word contributes \(-2\). No such word is added or dropped in the final original count. Since \(a\parallel c\) and \(D(c)=\{b\}\), the \(c\)-degree cap gives \(n\le9\).

For three leaves and \(n\le4\), the counted early-\(a\) difference is at most zero on each bottom word, with equality possible only at \(n=4,t=3\). For \(n\ge5\), the first four bottom names are exactly \(R,u_1,u_2,u_3\): none of the names that wait for all four can appear first, and no successor of \(c\) has yet appeared. Fix their actual common suffix. These four are incomparable and minimal in the bottom order, so all their permutations are true, of the same \(n\); \(t=0,1,2,3\) occurs equally often. For \(j=1,2,\ j\ge3\), the mean contributions are respectively \(-1/4,1/4,1/2\), giving total mean \((n-9)/2\le0\) including the initial \(-3\). This averages the integer *differences*, not conditional probabilities on exterior words. Summing the actual counts gives the result.

For strictness, any bottom word with \(n<9\) belongs to a strict-negative pool, unless it is the short zero case. In that case move the genuine minimal \(R\) to the front, keeping all other bottom names in order. The first \(c\)-successor shifts one position right, giving an \(n=5\) pool, which is strict. If any retained point does not succeed \(a\), a true extension can put it before the minimal \(a\), creating an extra \(-2\). Conversely all differences sum to zero if there are no such late-\(a\) words and \(n=9\) in every bottom word. The latter condition is precisely (ii) and (iii): besides \(a\), there must be eight retained incomparable points, all before all successors in every bottom extension, equivalently forced so by the partial order. This proves the stated equality criterion.

**Exact sharpness and failure of the extension to four leaves.** Use the physical order \((a,b,c,R,u_1,u_2,u_3,\ldots)\). The complete true predecessor masks \((0,0,2,3,1,1,1,123,251,507,1019)\) give four additional chain points, each above \(R\) and all three leaves and incomparable to \(c\). The actual width is five and maximum incomparability degree nine. There are 24 bottom words with \(n=9\), and \(N=720,\ N(ba)=240\). Add only one further actual chain point of absolute mask 2043. Now only \(c\) exceeds nine (its degree is ten), and \(N=804,\ N(ba)=264\), so the probability becomes \(22/67<1/3\).

For four leaves use \((0,0,2,3,1,1,1,1,247)\) on \((a,b,c,R,u_1,u_2,u_3,u_4,e)\). The actual point \(e\) succeeds \(c\) and every leaf but misses \(R\). The model has actual width six and global maximum incomparability degree six, already the minimum possible \(c\)-degree for this head. The 120 bottom words with \(e\) last have \(n=6\) and mean difference zero, with \(N(ba)=7\) per bottom word. In the other 24, all four leaves precede \(e\prec R\), giving \(n=5,t=4\), difference 3 and \(N(ba)=6\) each. Thus \(N=3024,\ N(ba)=984\), and \(\Pr(b\prec a)=41/126<1/3\). Both controls refute the corresponding extension of this *fixed-pair* bound, not the balanced-pair conjecture. No native key or grade change follows from this section.

### The sharp D47 local degree threshold for the original three-score

Keep the true \((47,47)\) physical eight-head, full original \(K_c=P\setminus U_{\mathrm{strict}}(c)\), and original private chain of the same ord269/270 proof above. The price remains exactly \(J=\delta(vu)+\delta(cR)+\delta(Rv)\). With only \(\Delta(c)\le20\), the score is strictly positive in every genuine complete exterior word \(E\). No other degree or width restriction and no \(b\)-minority assumption is used. The local degree threshold is sharp without a minority hypothesis: at \(\Delta(c)=21\) the full original law can have strictly negative score.

Retain \((a,b,u,v,c,R,X)\) and leave the other genuine roof \(Y\) in \(E\), with all true relations fixed. The genuine first-\(c\) gate above has \(J_E\ge93\) without reading any degree bound. In the first-outside gate missing \(c\) and truly waiting for \(u,v,R\), put \(k=h_c,x=h_X\). The retained seven-head already has the five actual incomparables \(a,u,v,R,X\) of \(c\); hence \(k\le\Delta(c)-5\), including the genuine terminal gap if there is no true exterior successor. \(Y\) is counted as an exterior label when it is before the \(c\) cutoff, never as a second retained head name. The original fixed-moment identity gives
\[
J_E=93-6k+(99-6k)x-6\min(k,x)\ \ge\ 3+3x>0\qquad(k\le15).
\]
This uses the original truth of both relative orders in the shared \(c,X\) hole, and does not require an \(X\)-window cap. Complete original-law positivity follows by combining the actual exterior words without new weights.

**True sharp countercontrol.** In the physical numbering \((a,b,u,v,c,R,6,7)\), extend the genuine masks \((0,0,1,1,2,3,47,47)\) by a chain \(C_0<\cdots<C_{14}\) with complete strict masks \(2^{8+j}-145\) for \(0\le j\le14\). These chain labels truly succeed physical 6 but miss \(c\) and physical 7. All belong to \(K_c\). After the fixed first five, the real sixth is \(R3\). The two available 47s tie in complete mask, and both occur before the first chain name; the lexicographically smaller complete suffix labels the **physical parent of the chain as 6**, since the ninth mask is then \(111\) rather than \(175\). Thus this is a legitimate original canonical entrance, not an arbitrary exchange of equal masks. The poset is genuinely width four, and \(c\) has six true head incomparables and fifteen chain incomparables, so \(\Delta(c)=21\).

Retain physical 6 as \(X\). \(E\) is the true chain with one physical \(Y=7\) inserted in it. In all sixteen exterior words \(k=16\). The one with \(Y\) first has \(x=1\) and \(J_E=-6\); each other word has \(x=0\) and \(J_E=-3\). Retaining physical 7 instead puts physical 6 ahead of its whole chain in the exterior, giving one exterior word with \(k=x=16\) and the same full-law score. Independent original-law ideal counts give
\[
(N,N(vu),N(cR),N(Rv),N(ba);J)=(6392,3196,646,2533,2244;-51).
\]
This is **not** strict \(b\)-minority, and is a counterexample to this stronger fixed-score statement only. Shorten the same true chain to fourteen points to obtain degree \(20\); an actual \(k=15,x=0\) exterior word attains \(J_E=3\), whereas the whole original law has \((5728,2864,608,2272,2016;48)\). Thus \(3\) is a sharp single-exterior certificate at the stated cap, not a claimed sharp full-law total. Neither change modifies any native D9 catalogue grade.

### General final-roof mechanism: exact directional moments and at most six integer points (no catalogue)

Let \(H\) be a true lower ideal and initial segment of the **complete** minimum-predecessor-mask canonical order of \(K_v=P\setminus\uparrow^{\,\mathrm{str}}v\) (delete strict successors of \(v\), not \(v\) itself). Its last physical name is \(y\); assume \(D(y)=H\setminus\{v,y\}\), denoted \(D_0\). Then \(v\parallel y\): \(v\not<y\) by \(y\in K_v\), and the post-\(v\) position of \(y\) excludes \(y<v\). This is a separate mechanism from the preceding roof-budget examples and imports none of their additional private-chain or width restrictions. Fix a complete actual exterior word \(E\) whose first name \(F\) misses \(v\).

**Two true first-support cases.** Since \(H\) is an ideal and \(F\) is the first name in a real exterior extension, \(D(F)\subseteq H\). If \(F\) waits for \(y\), transitivity gives \(D(F)=D_0\cup\{y\}\). Otherwise \(D(F)\subseteq D_0\) and \(F\in K_v\). It is available before the actual choice of last head \(y\); if its support were a proper subset of \(D_0\), its mask would be strictly smaller with the same already-fixed physical labels, contradicting the complete canonical choice. Thus \(D(F)=D_0\) in the second case. Equal masks are retained, not conflated. In both cases all names of \(D_0\) are forced before the true first exterior name; only the two actual head names \(v,y\) may be late. The proof does not say all later exterior names miss \(v\).

**Five fixed original score sums.** For any fixed linear price in physical head comparisons, keep the raw same-head score sums \(A,B_1,C\) with respectively neither late, only \(v\) late, only \(y\) late, and \(a,b\) with both actually late in physical orders \(v<y,\ y<v\), respectively. They are computed on the corresponding true fixed induced head words; \(a,b\) are coefficients, not head labels. Use \(q=h_v\ge1\), \(t=h_y\ge0\) for the numbers of allowable positive exterior gaps before the first actual successor of the corresponding head (with the terminal gap retained if needed). All of \(D_0\) are before those gaps, so each fixed head word restores once per admissible actual gap or gap pair. The common gap contributes each of its two legal *named* orders once. Hence
\[
 S(q,t)=\sum_{i=1}^{q}(t-i+1)_+
       =\tfrac12 p(p+1)+p(t-p),\quad p=\min(q,t),\qquad
 J_E=A+qB_1+tC+aS(q,t)+bS(t,q).
\]
Replacing the two directed coefficients \(a,b\) by their average would omit the exact signed term \(\tfrac12(a-b)\min(q,t)(t-q)\). In particular same-gap symmetry alone says nothing about symmetry of distinct-gap contributions. One sufficient *unbounded* sign test is \(A+B_1>0,\ B_1\ge0,\ a,b\ge0,\ C+a\ge0\) (use \(S(q,t)\ge t\) at \(q\ge1\)); that test is not necessary for bounded D9.

**Bounded sign check.** In true D9, \(Q=9-\deg_{\mathrm{inc},H}(v)\), \(T=9-\deg_{\mathrm{inc},H}(y)\) give necessary cutoffs \(1\le q\le Q,\ 0\le t\le T\): every exterior name before a first wait is genuinely incomparable with the head name, because \(H\) is a true ideal. If \(Q<1\) this late entrance is empty; if \(T=0\) minimize \(A+B_1q\) on the integer interval. Otherwise write \(M=\min(Q,T)\), \(L=a+b\). For \(q\le t\) the price is affine in \(t\) at fixed \(q\) (slope \(C+aq\)), and for \(1\le t\le q\) affine in \(q\) at fixed \(t\) (slope \(B_1+bt\)). Thus one needs only the zero line and the following three **one-variable** polynomials on integer \(p=1,\ldots,M\):
\[
\begin{array}{c|l}
(q,t)&J_E\\ \hline
(p,p)&A+(B_1+C)p+Lp(p+1)/2\\
(p,T)&A+TC+(B_1+aT+L/2)p+(b-a)p^2/2\\
(Q,p)&A+QB_1+(C+bQ+L/2)p+(a-b)p^2/2 .
\end{array}
\]
The zero line on \(q=1,\ldots,Q\) is \(A+B_1q\). The split at \(q=t\) is why the upper side cannot be extended into the other triangle when \(Q\ne T\). A convex quadratic needs one nearest integer to its vertex clamped to the allowed interval (either in a nearest tie); a concave quadratic needs its two endpoints and an affine polynomial one endpoint selected by slope. Since the two upper-side quadratic coefficients are opposites, together they need at most three points; with the diagonal's at most two and the zero line's one, this proves the bound **at most six integer points**, for arbitrary signs of the five sums. The minimum so found is exact for the necessary box, not necessarily attainable by a true poset or true canonical exterior word.

**True positive and orientation controls.** For \(H=(0,0,1,1,5,5,55)=(a,b,u,v,R,S,y)\) and reference \(0124563\), take the physical inverse comparison \(\delta(v,y)=3N_{v<y}-Z\). The five fixed sums are \((86,-10,96,20,-10)\); the head gives \(Q=4,T=8\). Over the entire rectangle,
\(J_E\ge86-10q+(96-10q)t\ge46+56t\).
The actual chain tail \((119,247,503,1015)\) waits for \(D_0,y\), misses \(v\), and has \((q,t)=(4,0)\), so \(Z=98,N_{v<y}=48,J_E=46\). It is true W4 D9 (the antichain \(\{b,v,R,S\}\) is real), and the full \(K_v\) preserves \(H\); hence this specific lower bound is genuinely sharp. Its negative coefficients are allowed by the bounded theorem.

For the separate **geometric** orientation warning only, \(H'=(0,0,1,1,1,23)\) and true tail \((23,87,215,471,983,2015)\) give a real W4 D9 fixed word with \(q=5,t=6\) for the price \(\delta(y,v)\), \(v=3,y=5\). Its five sums \((-14,16,-30,-8,16)\) and \((S(q,t),S(t,q))=(20,15)\) give \(Z=538,N_{y<v}=168,J=-34\); averaging the directional coefficients incorrectly gives \(+26\). The equal-mask candidates here do not have the same exterior successors, so no assertion is made that this physical head is the complete globally lexicographic canonical prefix. This warning is not a counterexample to the positive calibration or to a native original-key obligation.

Source: C2A true-support/moment return `01a28ee1-c5b4-7643-a18d-a72def136d24` and exact integer-domain return `01a28ee3-d7e6-71f0-95e4-0c23f9c8164c`; independently signed; true model counts checked separately. No old kernel or historical call is charged, and no W4/W5 grade or count moves.

#### 46/r1+r2: paper for the true late entrance (not a grade change)

In the same physical head \(H=(0,0,1,1,5,5,55)=(a,b,u,v,R,S,y)\), keep the two [frozen original prices](https://github.com/YinzhuCheng/one-third-two-thirds/blob/ad01e8da78ad0429643b4dd2fd1a0f7d728fbaa4/research/d9/D9_W4_PROOF_GRADE_RECONCILIATION_2026-12-13.md#L6474-L6482), \(J_1=4\delta_{21}+\delta_{43}+5\delta_{54}\) and \(J_2=4\delta_{21}+\delta_{53}+5\delta_{45}\). Fix a **complete actual exterior word** whose first point misses \(v\), with \(H\) the stated initial ideal in complete canonical \(K_v\). The two exact first supports are \(55\) (the last roof is absent and any stricter mask preempts it) and \(119\) (the first point waits for that roof). In either case all names except \(v,y\) are forced early; \(v\parallel y\).

Use raw order \((Z,N_{21},N_{43},N_{54},N_{53},N_{45})\). The four distinct fixed moments, by actual late set, are
\[
\begin{array}{c|rrrrrr|c}
 & Z&N_{21}&N_{43}&N_{54}&N_{53}&N_{45}&J_1=J_2\\\hline
 \varnothing&58&36&28&29&28&29&371\\
 v&10&6&10&5&10&5&77\\
 y&48&30&18&24&18&24&294\\
 v,y&10&6&10&5&10&5&77\quad\text{per named order}.
\end{array}
\]
The last row holds separately for each of \(v<y\) and \(y<v\). It is an equality of these fixed moments, not a rule identifying the original prices on arbitrary early-entrance words. With \(q=h_v\ge1,t=h_y\), each admissible ordered pair of distinct gaps contributes once; one shared gap gives its two distinct named orders. Therefore both original prices on the same genuine \(E\) are
\[
 371+77q+294t+77\bigl(qt+\min(q,t)\bigr).
\]
For first support \(55\) one has \(t\ge1\), giving the sharp floor \(896\) at \((q,t)=(1,1)\); for \(119\) one has \(t=0\), giving the sharp floor \(448\) at \(q=1\). These are the real \(H+55\) and \(H+119\) W4 \(\Delta6\) controls in the original receipt, not hypothetical cap-only extrema.

Source: exact C2B late-entrance proof return `01a28efa-80cc-75e6-86be-cd89035e82c7`, independently reviewed; raw fixed moments independently recomputed from the legal named head words. This paper alternative replaces the sign check on the 36 late profiles (32+4) in that receipt only; the 3,003 early profiles still carry the native whole-item finite proof. The canonical key and both aliases stay **F**; no W4/W5 grade, count or coverage changes.
