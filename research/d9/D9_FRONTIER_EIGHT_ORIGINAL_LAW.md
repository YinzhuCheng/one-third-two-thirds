# A D9 frontier of size eight forces a balanced pair

**Independent mathematical review complete.** The conclusion uses the original uniform linear-extension law and does not assume a majority prefix. It is structural coverage, not a reassignment of any directory grade.

Let \(I\) be a true ideal, \(F=\min(P-I)\), and \(S=P-(I\cup F)\). More generally than D9, suppose there are seven points of \(F\) each incomparable with at most two labels outside \(F\). Then \(P\) has a balanced pair.

For a selected \(i\in F\), let \(L_i=I-D(i)\) and \(R_i=S-U(i)\). These are precisely its incomparable points on the two sides: a point of \(I\) is not above \(i\) because \(I\) is an ideal, and no \(S\) point precedes a member of the frontier. Thus \(D(i)=I-L_i,\ U(i)=S-R_i\), and \(|L_i|+|R_i|\le2\). Among the seven, choose three with the same \(|L_i|\in\{0,1,2\}\), independently of the extension.

## Equal past or equal future

If \(|L_i|=0\), the three have identical predecessor set. For two of them \(i,j\), consider a word \(i\prec j\). The labels strictly between them which are successors of \(i\) lie in \(U(i)-U(j)\). At the positions of \(i\), these intervening private successors in their actual order, and \(j\), cycle the labels so that \(j\) comes first, then \(i\), then those successors in the same order. This gives a legal word: moved private successors cannot cross a real successor not moved in the interval (it would itself be a private successor), and motion of the head labels respects their common past. The original word is recovered by specifying how many private successors moved; in the new word they are the first that many private successors after \(i\). Thus
\[
\Pr(i\prec j)\le (1+|U(i)-U(j)|)\Pr(j\prec i).
\]
If two \(R\)-sets of the three intersect, each corresponding set difference has size at most one and that pair is balanced. Otherwise the three \(R\)-sets are pairwise disjoint. Any label of \(S\) needs at least two of the three, so holding the last chosen label, their positions and the exterior word fixed permits swapping their first two. With \(t_i\) the probability that \(i\) is last among the three, their signed pair differences \(d_{ij}=2\Pr(i\prec j)-1\) equal \(t_j-t_i\). The same rotation gives both direction ratios at most three; hence the largest difference between the three \(t_i\)'s is at most \(1/2\). Two adjacent values differ by at most \(1/4\), producing a fixed pair in \([3/8,5/8]\). If \(|L_i|=2\), all three share the entire future and the same proof is applied with the order reversed.

## One omitted predecessor

In the remaining class \(L_i=\{\ell_i\}\) and \(|R_i|\le1\). If two \(L\)'s agree or two \(R\)'s agree, they have equal past or future respectively, and the other direction has at most one differing label on each side, so the preceding rotation yields balance. Assume the singletons \(L_i\) are distinct and the \(R_i\)'s are distinct (possibly one empty).

Define \(E_i=[i\prec\ell_i]\). On \(E_i\), the other two selected labels both wait for \(\ell_i\), so \(i\) is first of the three and \(\ell_i\) is last in \(I\). No \(S\) label can appear before the second selected label, since every \(S\) label waits for at least two of the three. Swap \(i,\ell_i\). This crosses only unselected members of \(F\) within their interval; any such member that needs \(\ell_i\) can only benefit from moving \(\ell_i\) earlier. Now all of \(I\) precedes the selected labels. A second legal image is obtained by also swapping the first two selected labels (again no intervening \(S\) label is crossed). Both images avoid every \(E\). From an image, its last \(I\) label \(\ell_i\) determines \(i\), and the rank 1 or 2 of \(i\) among the three determines which inverse to apply. Consequently
\[
\Pr(\cup_i E_i)\le1/3.
\]
Similarly, if \(R_i=\{s_i\}\), set \(W_i=[s_i\prec i]\), and otherwise let \(W_i\) be empty. Reverse the preceding construction: \(s_i\) waits for the other two selected labels and is the first \(S\)-label on \(W_i\). Before \(i\) there can be no other \(S\) label, since it would require \(i\). Swap \(s_i,i\), with or without also swapping the last two selected labels. Targets avoid all \(W\); the first \(S\) label identifies \(i\), whose final or penultimate chosen rank identifies the inverse. This dual argument needs the true side relations, not an assumption that \(F\) is a full frontier for the dual ideal. It gives \(\Pr(\cup_i W_i)\le1/3\).

Finally, trying to swap \(i\prec j\) fails only if the interval includes the omitted predecessor \(\ell_i\) or the omitted successor \(s_j\) (if any). Thus \(d_{ij}\le\Pr(E_i)+\Pr(W_j)\). In a no-balance situation, label the three by strict majority order; a strict \(2/3\) cycle on three labels is impossible, since a word can realize at most two of its three orientations. Summing two consecutive edges gives
\[
2/3<d_{12}+d_{23}
\le\Pr(\cup E_i)+\Pr(\cup W_i)\le2/3.
\]
This proves the criterion with a fixed pair, without any choices made within individual extensions.

## Consequence for width

Under D9 a frontier of size at least eight uses at least seven incomparability places per member, so it satisfies the criterion. Every maximum antichain \(H\) is the full frontier after the ideal \(\bigcup_{h\in H}D(h)\): all of \(H\) is eligible and no frontier is larger than the width. Therefore **D9 posets of width at least eight have a balanced pair**, or equivalently every D9 counterexample has width at most seven. Nothing here assumes the same bounds when the degree cap is removed; in particular this is not an unconditional width-eight theorem.
