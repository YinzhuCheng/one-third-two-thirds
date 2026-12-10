# W4 native #227 r9: terminal gate and one four-roof cutoff kernel

Pinned Fathi v22 singleton/two-leaf packet, SHA-256 `31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1`, record 227 reference 9: `01234567`, mode 1, \([[1,15],[3,3],[6,2],[9,2],[12,1]]\). Write \(Q_l\) for the roof's marked comparison sum \(2N_{54}+2N_{65}+N_{76}\) at common true lower hole \(l\), and \(N_l\) for its real mass. The score is \(3(15N_{21}+3N_{32}+Q)-23N\), not the r6/r8 score. Terminal mode means actual exhaustion of the pivot 3-neighborhood, forcing all true exterior points above 3 and hence \(h_3=0\). This does not follow from accidentally observing one chosen order with zero deadline.

At fixed true exterior tape, the genuine mode also has \(h_0=0\). Increasing \(h_1\) to allow one extra actual placement \(r\ge1\), with 2 earlier the score is positive; tying 2 at \(r\) adds the two actual orders with \(17N_r+6Q_r\); later \(2\) contributes at least \(-14\sum_{k\ge1}N_{r+k}\). For a fixed legal internal order of roof \(4,5,6,7\) in \(D\) holes, the uniform weak four-slot order has five exchangeable spacings summing to \(D-1\), so its expected minimum relative to \(r\) is \((D-1)/5\). Imposing true upper deadlines can only lower the mean minimum: given the first coordinate, the other three slots correspond to a uniform strict three-subset by adding offsets; deleting the first available element and replacing it uniformly if selected couples the three later coordinates monotonically upwards. Thus the upper-deadline event has nonincreasing probability in the first coordinate. This gives \(\sum_{k\ge1}N_{r+k}\le N_r\) since \(D\le6\), summed over the same real internal orders. Therefore the lower envelope can use \(h_1=0\). With \(h_1=0\), each extra real \(h_2>0\) placement contributes \(3(-14N_l+3Q_l)<0\) when nonempty: the unweighted per-word roof score is at most 4, since making all three paid comparisons positive contradicts \(4<7\). This eliminates both base cutoffs from the finite check.

Set \(s=(a,b,c,d)=(h_4+1,h_5+1,h_6+1,h_7+1)\). Count actual \(4<7\) chain locations \(0\le i<a,\ i\le j<d\). Put \(B=b+[i<b]+[j<b], C=c+[i<c]+[j<c], D=\min(B,C), m=\min(B,i+1)\). Their joint mass and marked counts are
\[
N=BC+D,\quad N_{54}=Cm+\min(m,D),\quad
N_{65}=D(2B-D+1)/2,\quad N_{76}=B(C-j-2)_++(D-j-2)_+.
\]
Sum into \(N(s),Q(s)\). Five of the eight all-early true orders avoid 3 last; the other three have one additional true roof hole. Their signed sum and the worst permitted late-2 extension give
\[
11N(s)+15Q(s)-24N(s+1)+9Q(s+1)
 +3\sum_{l=1}^{\min(s)-1}\big[-14N(s-l)+3Q(s-l)\big].
\]
The remaining finite guard is one check on \(1\le a\le d\le7,\ 1\le b,c\le6\) (1,008 possibilities) and has sharp minimum 132. An independent full-mask DP with true \(h_0=h_3=0\), true monotone cutoffs and D9 caps verified the same result on 4,662 signatures. Genuine bare core attains 132. This is analytically compressed **structured finite**, not full paper.

Countercontrol to dropping the original terminal gate: append one true exterior with core predecessor mask 55 (and keep the listed core). It is a genuine width-4 D9 nonterminal, with no relation \(3<e_1\). Its two true layers give \(242,-324\), thus total \(-82\). The example denies a terminal-free extension, not the original mode-1 reference.


## Tenth reference shares this roof, not a separate kernel

Fresh native ref 10 (zero-based row 9) is `01234657` mode 1, with \([[1,15],[3,3],[8,2],[9,2],[11,1]]\). Its actual paid comparisons are \(21,32,64,56,75\) with weights \(15,3,2,2,1\). The complete transposition \(5\leftrightarrow6\) maps r9's score word by word to this score. All exterior incidences and real deadlines are transported, and the actual exhaustion of pivot 3 is preserved: 3 itself does not move. Thus the same bound 132 applies and the same 1,008-profile roof sign check is still the only finite dependency of these two references.

A nonempty real terminal witness appends one exterior point of core mask 223. Its true \(h_5=1\) gives \((N,N_{21},N_{32},N_{64},N_{56},N_{75})=(291,102,60,97,120,131)\), giving 132 on r10; the untransported r9 score on this tape is different. A true nonterminal countercontrol with stable canonical prefix has full masks \((0,0,1,1,7,7,7,23,87,511,55)\), exterior tape in numeric order, \(h=(0,0,0,1,0,1,0,1)\). It gives \(-82\), but does not satisfy the real mode-1 neighborhood exhaustion. As before, transport of an inequality is simpler than unconditional preservation of canonical naming of a witness.
