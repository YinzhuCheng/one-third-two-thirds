# Fixed roots on the real three-point private fork

This is a source-independent paper lemma for the width-three to width-four transition in D9. It is not a claim of full width-four closure or of a new original key count.

**Lemma.** Let \(P\) be a finite poset with exactly two minimal points \(a,b\), and write
\[
A=P\setminus{\uparrow b},\qquad B=P\setminus{\uparrow a},\qquad
C={\uparrow a}\cap{\uparrow b},
\]
where each principal up-set includes its generating point. Suppose \(|A|\ge3\) and that the actual \(B\) consists of \(b<y,z\) with \(y\parallel z\). If every point has at most 9 incomparable points, then \(\Pr(a<b)>1/3\) in the full uniform extension law. In particular, if \(a\) is the minority candidate (\(\Pr(a<b)\le1/2\)), the same pair \(a,b\) is balanced. If both actual private sides are three-point forks, the pair is balanced in both directions. The lemma does not handle the opposite minority orientation when \(A\) is not a fork.

**Proof.** These sets are genuine private ideals and a common part. Each point of \(C\) lies after both roots, and all cross pairs from \(A,B\) are incomparable. Strip \(a,b\) from a full extension, or equivalently start with any true extension of \(P-\{a,b\}\). A leading run of \(\ell\) letters of \(A-\{a\}\) gives \(\ell+1\) distinct legal restorations starting with \(a\) and one starting with \(b\). A run of \(B-\{b\}\) reverses the counts, with \(\ell\le2\); a word starting in \(C\) has one lift in each direction. Indeed both roots must be inserted before their first actual successors; the two orders in the common initial gap are included. Thus for the directed margin \(2N_{a<b}-N_{b<a}\), the coefficient of a leading \(A\)-run is \(2\ell+1\), that of \(B_1\) is 0, that of \(B_2\) is \(-1\), and that of a \(C\)-start is 1.

Partition the stripped words by their true internal word on \(A-\{a\}\). For each such word fix its first two real letters \(x,w\) in that order, then project out \(x,w\) and fix the complete retained word. These data determine disjoint subfamilies. A negative term requires the retained word to start with \(y,z\) in one of their actual orders. Consider any such retained word, using \(y,z\) to name its first two positions. The true insertion gaps for \(x,w\) are initial intervals: neither has retained predecessors outside \(A\), and the fixed internal word puts both before every retained \(A\)-letter. They can share a physical gap in the single order \(x,w\) in this subfamily. If \(x,w\) are incomparable, the other order is in a different internal-word subfamily, not a second copy here.

Let \(v\) count legal gaps for \(w\) after both \(y,z\). Then \(0\le v\le7\). Between the gap after \(z\) and the last such gap only common-part letters incomparable to \(w\) can occur: no retained private \(A\)-letter may precede \(w\), and any common letter preceding \(w\) would contradict \(w\in A\) if it were a predecessor. The three actual \(B\)-letters already use three incomparable places, so there are at most six such common-part letters. Both initial gaps before \(y\) and between \(y,z\) are legal.

There are at most \(v(v+1)/2\) negative lifts, by choosing a gap for \(w\) after \(z\) and a weakly earlier gap for \(x\) also after \(z\). In the same retained word, \(v+1\) lifts start \(A_1\): put \(x\) before \(y\), and \(w\) in any real gap starting with the gap between \(y,z\). There is one \(A_2\) lift, with \(x,w\) both before \(y\) in their actual order. Thus the margin on this whole retained word is at least
\[
 3(v+1)+5-\frac{v(v+1)}2=8+\frac{5v-v^2}{2}\ge1
 \qquad (0\le v\le7).
\]
Other retained words cannot carry a \(B_2\) debt. If there is no retained word with debt, some actual extension after stripping starts with a minimal \(A\)-letter and contributes strictly positively; thus the final margin is strict. This counts the original extensions with one fixed comparison and never picks a comparison based on their exterior words.

**Transfer boundary.** In width 3, if a private side is a chain, the rank of one minimal point gives comparisons with fixed labels of that chain. At width 4, the width-sum constraint permits two private sides of width 2; a word-dependent rank is no longer a fixed compared label. The argument above replaces that step in a specific real fork entrance by one exact signed reinsertion budget. Nothing here assumes that an induced three-point pattern with additional private successors is the actual entire private side. Before assigning native width-four proof credit, match the whole source entrance including the minority orientation.
