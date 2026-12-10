# Width four, native #227 r5: one bad chain-hole bank, genuinely repaid

Fresh source read of the pinned continuation_085 singleton/two-leaf packet SHA-256 31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1: phase 0 record #227, literal fifth row \(\texttt{01235476}\), mode 0, \(\texttt{[[6,1],[12,3]]}\). Core predecessor masks are \((0,0,1,1,7,7,7,23)\). The fixed true score is
\[
 S=3N_{45}+9N_{67}-4N.
\]
This is a distinct score from r1--r4. It does not need the canonical zero-cutoff gate or a true-terminal hypothesis in its actual native initial-ideal, D9 deadline setting.

Fix the real exterior word and the positions/order of \(0,1,2,3\). Before inserting the true chain \(4<7\), labels 5 and 6 share a real lower release after \(0,1,2\), with permitted initial hole lengths \(b,c\le7\). This bound is five exterior incomparable points at most, plus one true hole and possible late 3. Pick real feasible holes \(i\le j\) for the chain, indexed from zero after that lower release. Inserting the actual chain splits its holes and gives
\[
 B=b+[i<b]+[j<b],\quad C=c+[i<c]+[j<c],\quad
 d=\min(B,C),\quad v=\min(C,j+2).
\]
The common hole theorem gives
\[
 N=BC+d,\quad
 N_{45}=(B-i-1)_+C+(d-i-1)_+,\quad
 N_{67}=Bv+\min(B,v).
\]
The last two are unary restrictions in the newly split holes. In particular the \(+d\) counts both true same-hole orders and each marked overlap correction counts just the legal subset.

## Exact localization and repayment

If \(v=C\), the second mark is universal, hence \(S\ge5N\). If \(j\ge2\) and \(v<C\), \(v\ge4,\ C\le9\), so \(9v\ge4C\) and \(9\min(B,v)\ge4d\). Thus \(S\ge0\). For the small \(j\)'s with \(v<C\):
- \(i=j=0\): \(B,C\ge3\), and \(S=B(18-C)-3C+15-d\ge12\). It is increasing in \(B\), decreasing in \(C\), so use \(B=3,C=9\).
- \(i=0,j=1\): \(B\ge2,\ C\ge4\), and \(S=B(27-C)-3C+9\min(B,3)-d-3\ge22\) by \(B=2,C=9\).
- \(i=j=1,\ B\ge4\): \(S=B(27-C)-6C+21-d\ge35\) by \(B=4,C=9\).
- \(i=j=1,\ B=1\): \(S=32-4C\), negative only at \(C=9\). For this same-hole chain placement either \(B=1\) or \(B\ge4\), because both chain letters are inserted in the same actual hole. Thus the only negative signature is \(b=1,c=7,i=j=1\), with \(S=-4\).

On that very same fixed exterior and four-letter native tape, move the *chain* to \(i=j=0\), a genuine earlier legal release since its upper cutoffs are initial segments. The move leaves \(b,c\) and all other incidences fixed. This other full bank has \(S=12\) (\((N,N_{45},N_{67})=(30,20,8)\)); the negative bank had \((10,0,4)\). The banks are disjoint and each fixed tape has only one such negative signature, so the positive bank is never reused. No equality of individual-word weights after this change is needed: the exact separate bank totals are used.

## Sharp full score

The bad signature cannot occur among the tapes with all four native \(0,1,2,3\) labels before the exterior: if 3 is last then \(b\ge2\), and if 3 is not last then \(c\le6\). Its designated companion is on the same tape and outside the kept subtotal as well. Thus keep all eight early core orders and only the true 4/7 placements also before the exterior: five orders with 3 not last give the hole pair 00, and three with 3 last give 00, 01, 11. Put \(x=h_5+3,\ y=h_6+3\), \(3\le x,y\le8\). The displayed combination sums exactly to
\[
 297x-14xy-60y+417-14\min(x,y).
\]
It increases in \(x\) at fixed \(y\), since the slope is at least \(297-14\cdot8-14>0\). At \(x=3\) it is \(1266-102y\ge450\). This is algebra on the true hole formula, so no finite sign test is used.

Sharp width-four D9 witness: append a five-point exterior chain with core masks all 191 so \(h_5=0,h_6=5\) and all other core letters precede the exterior. Independently counting each true paid precedence gives \((N,N_{45},N_{67})=(495,330,160)\), hence \(S=450\). Real negative-bank fixture with ordered core masks \((39,191,191,191,191)\) retains the local \(-4\) and its companion \(+12\); actual whole score is 1215. The claims concern this original fixed score, not global strict majority admission. Other native rows do not inherit its sign by analogy.


## The same paper theorem pays the native seventh reference

The pinned source row \([0].\mathrm{records}[227].\mathrm{rows}[6]\) has reference `01236475`, mode 0 and \([[8,1],[11,3]]\). Its actual score is \(3N_{46}+9N_{57}-4N\). Transpose true labels 5 and 6, including all their incidences with every exterior label. It preserves the marked core (the two names are incomparable with each other and have the same marked predecessors), sends the true exterior deadlines to the exchanged deadlines, and induces a bijection on full words keeping the exterior order. In every word the two paid event indicators become exactly those of r5. The full-cap proof above allows the transported deadlines, so the same sharp 450 applies without a new finite sign guard. The use of the r5 bound requires only the transported true relations, not that the relabeled order be the canonical native seventh-reference route.

Sharp witness: append a five-point exterior chain with core masks all 223. Here \(h_5=5,h_6=0\) and \((N,N_{46},N_{57})=(495,330,160)\), giving 450. To exhibit a source-compatible nonterminal witness for the local debt, use full transitive predecessor masks
\[
(0,0,1,1,7,7,7,23,71,479,991,2015,4063,39).
\]
On the exterior tape \(8,9,10,11,12,13\) the true deadlines are \((0,0,0,1,1,5,0,1)\); its true width is 4 and maximum incomparability degree 9. The exterior label of mask 39 is incomparable to the first exterior label of mask 71, so canonical naming of the marked twins is not forced by a single later candidate. The transported negative chain hole and its actual early companion give \(-4,+12\); the whole tape has \((1170,585,460)\) and surplus 1215. The first and sixth references are not claimed by this transport. There is one paper sign theorem for these two native references, not two independent sign proofs.
