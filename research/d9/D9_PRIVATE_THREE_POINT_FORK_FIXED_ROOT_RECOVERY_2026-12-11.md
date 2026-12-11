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


## Reverse minority: a second globally fixed comparison closes the D9 fork

**Theorem.** Under the same hypotheses (the entire actual \(B\) is a three-point fork and \(|A|\ge3\)), D9 always gives a balanced pair among the two fixed candidates \(\{a,b\}\), \(\{y,z\}\). When \(a\) is the minority root, the earlier lemma already gives the root pair. When \(b\) is the minority root, its balance is not automatic. The proof below uses a joint signed margin on the same true extensions.

### Physical cutoff and two fixed margins

The fork heads have the same strict predecessor set \(\{b\}\). Their successor differences lie only in \(C\). If each difference has at most one point, the head pair is balanced. In one direction, swap the heads in words with no interval blocker. With unique blocker \(p\), rotate \(i\,\cdots\,p\,\cdots\,j\) to \(j\,\cdots\,i\,\cdots\,p\). Any obstructing intermediate successor of \(p\) would be a second successor of \(i\) not above \(j\); common predecessors of the heads are before both. Thus the rotation is legal. Both branches are reversible with the named blocker and the image has at most two preimages. The reverse direction follows by the same argument on its own blocker.

Assume for contradiction neither candidate is balanced and \(b\) is the minority root. Fix the globally favored direction of the two named fork heads, say \(y\) before \(z\). On all true words the margins
\(R=2N_{b<a}-N_{a<b}\) and \(M=2N_{z<y}-N_{y<z}\) would both be negative.

Strip \(a,b,y,z\), fix a true \(A/C\) word, and let \(\ell\) be its initial number of \(A\)-letters. Let \(U\le V\) be the two heads' legal prefix gap counts in this word (sorting numbers, not switching the comparison), and write \(u=U-\ell,\ v=V-\ell\). Each prefix gap cutoff is real: neither head has any retained predecessor, and both are incomparable to \(A\).

Write \(m=|A|\). Each head is incomparable to all of \(A\) and to the other head, hence to at most \(8-m\) actual common letters. If \(m\ge7\), the head-pair repair already applies. Otherwise \(\ell\le5\). A cutoff after \(\ell\) initial \(A\)-letters can include at most \(m-1-\ell\) additional \(A\)-letters, at most \(8-m\) incomparable common ones, and the empty gap, so \(v\le8-\ell\). If \(u\ge7-\ell\), the two cutoffs jointly pass at least \(u-1\) actual letters beyond the first \(\ell\), giving at least \(7-m\) common letters incomparable with both after removing the remaining \(A\)-letters. The two actual differences are again at most one, giving the fixed head pair. In the remaining case,
\[
 0\le\ell\le5,\qquad 1\le u\le6-\ell,\qquad u\le v\le8-\ell .
\]

### True conditional algebra

Let the same symbols \(R,M\) denote the contributions of this one retained word. Restoring the two actual heads to the first gap in a specified order gives four root restorations. If exactly one head is at the first gap, the multiplier is three; otherwise if the earlier head is at gap \(i\ge1\), its multiplier is \(W_i=2+\min(i,\ell)\). These count the true two roots and all initial-run slots; equal gap retains the designated internal order. In the common square the mass in **each** head direction is
\[
 X=4+3(U-1)+\sum_{i=1}^{U-1}(U-i)W_i.
\]
The extra mass supported by the longer prefix is
\[
 Y=(V-U)\left(3+\sum_{i=1}^{U-1}W_i\right).
\]
The extra mass always has the short-cutoff head first. For the single fixed global direction, its contribution to \(M\) is therefore either \(-Y\) or \(2Y\), so \(M\ge X-Y\) in every retained word, without changing which head comparison is scored.

For the root margin, a lead of one or two \(B\)-letters pays 3 or 5; a lead of \(j\) \(A\)-letters owes \(j-1\). There are \(U+V-2\) one-head-first placements and two two-head-first placements. For \(2\le j\le\ell\), the number of placements that start with at least \(j\) \(A\)-letters is the product of the remaining two prefix sizes plus their true diagonal overlap, equal to \((U-j)(V-j+1)\). Counting once per additional leading \(A\)-letter and adding genuine common starts yields
\[
 R=3(U+V-2)+10-\sum_{r=0}^{\ell-2}(u+r)(v+r+1)
   +[\ell=0](u-1)v .
\]
An empty sum is zero.

We have \(2R+X-Y\ge0\) throughout the displayed domain. For a direct paper check, it is affine in \(v\) at fixed \(\ell,u\). The table gives the coefficients of \(u^2,u,1\) for **twice** \(2R+X-Y\) at the two endpoints of the allowed \(v\)-interval.

| \(\ell\) | \(v=u\) | \(v=8-\ell\) |
|---:|---:|---:|
| 0 | \(6,24,18\) | \(6,18,66\) |
| 1 | \(3,33,48\) | \(9,-15,90\) |
| 2 | \(0,36,84\) | \(12,-36,84\) |
| 3 | \(-3,33,120\) | \(15,-45,60\) |
| 4 | \(-6,24,150\) | \(18,-42,30\) |
| 5 | \(-9,9,168\) | \(21,-27,6\) |

For reproduction use \(\sum_{i=1}^{U-1}W_i=(\ell+2)(U-1)-\ell(\ell-1)/2\) and \(\sum_{i=1}^{U-1}iW_i=(\ell+2)U(U-1)/2-\ell(\ell-1)(\ell+1)/6\), followed by the sum of consecutive squares in \(R\). In the left column \(u\le6-\ell\) handles the negative quadratics. In the right column \(\ell=1,2,3,4\) have negative discriminants, and \(\ell=5\) forces \(u=1\), giving equality only at the upper endpoint. This small symbolic table does not use the native catalog, an extension sign table or a search.

Therefore \(2R+M\ge0\) in every true retained word, so the same sum is nonnegative globally. This contradicts both fixed directed margins being negative. The theorem uses two globally named candidate pairs, not a separate pair for each fiber.

### A real boundary: do not replace two candidates by the roots

Take \(a<u<w,\ a<v,\ b<y,z,\ c_1<c_2<c_3<c_4\), with \(w,v,b<c_1\) and \(y<c_4\), no other generating relations. This is exact width four and maximum incomparability degree nine. The roots have counts 510 versus 240, so the minority root comparison is \(8/25\), not balanced. The fixed heads have 420 versus 330, and are balanced. These counts can be obtained by insertion: the retained \(A/C\) word has 7 letters, its first 3 are private, and there are 3 choices for that initial word. The unconstrained head shuffles number \(9\cdot8\); disallowing \(y\) after the terminal \(c_4\) removes 9, with the leading-\(B\) sum \(18-1\) and leading-\(A\) sum \(8\cdot6+7\cdot5+6\cdot4=107\) per word. Thus the two root counts per word are \(63+107,63+17\). In the unrestricted lifted word the two head orders each have 145 lifts; only 5 excluded lifts have \(y<z\), leaving \(140\) per retained word in that direction out of \(250\).

The conclusion is an original-poset exit and does not assert that any particular archived width-four score stays nonnegative in each exterior word. In particular it cannot be attached to a native row solely because its marked core resembles a fork.
