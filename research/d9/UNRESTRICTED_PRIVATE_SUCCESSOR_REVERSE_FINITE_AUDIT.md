# One private successor: reverse-majority audit (2026-12-15)

**Status:** cross-checked computer-assisted result for the specified unrestricted double-blocker geometry. Not a paper-only closure and not a D9 source-ledger upgrade. Source of the reverse argument: the contributed manuscript *private-successor-reverse.pdf* and its companion integer checker. This note records the independent audit and the proof dependency; it does not redistribute those attachments. The [forward-majority proof](UNRESTRICTED_DOUBLE_BLOCKER_ONE_PRIVATE_SUCCESSOR_FIXED_DIRECTION.md) remains a separate paper result.

## Original scope and falsified route

Use the same \(x,z,a,b,i,j,r,h,g,A,V,B,S\) and full predecessor/successor equalities from the linked forward theorem, with \(p=\Pr(x\prec z)>2/3\) and \(M=\Pr(a\prec b)<1/3\). The one-sided inclusion estimate gives \(R_a=\Pr(a\prec\max S)\le M^2\). The rotation splitting at \(i\prec x\) or \(x\prec i\prec a\) puts every \(x\prec a\) word into \(a\prec x\) with multiplicity at most two, hence \(X=\Pr(x\prec a)\le2/3\). There is no general reverse \(8p\) bound even with additive slack \(1/9\).

A completely specified control: take a chain \(t_1<\cdots<t_{100}\), a singleton \(v\), and the nine marked labels. Add
\[
t_{99}<i,\quad t_{100}<r,\quad t_{100},i<a,\quad j<b,\quad a<g,\quad
r,v<x,\quad r,i,j<z,\quad x,a,b<h
\]
and take transitive closure only. \(A\) is the long chain, \(V=\{v\}\), \(B=\varnothing\). Direct order-ideal DP gives \(Z=68407728\); counts for \(xz,ab,xa,xb,aj,bg,gh\) are respectively
\[
45635625,\ 3815838,\ 22671669,\ 2662034,\ 59817,\ 66970876,\ 43445546 .
\]
Here an event \(uv\) means \(u\prec v\), and \(R_a=\Pr(a\prec j)\). The proposed reverse score totals \(-23319447\); its amended numerator after multiplication by nine is \(-141467295\). All three old candidates \((a,b),(x,a),(x,b)\) fail, as does \((b,g)\); \((g,h)\) is balanced. This is a counterexample to the proposed route, not to the conjecture.

## Verified replacement and its bearing finite step

Cut after the last actual \(A\)-label (before the word if \(A=\varnothing\)). Write \(U_0=\Pr(r^-,b^+),V_0=\Pr(r^+,b^-),K=\Pr(r^+,b^+)\), \(W=\Pr(g\prec x\ \mathrm{or}\ g\prec b)\), \(F=16U_0+12K-4W-5\), \(J=80V_0+10K-60W-13\). If \(X\ge1/3\), select \((x,a)\). Otherwise select \((g,z)\) for \(W\ge1/3\); \((r,b)\) for \(W<1/3\) with \(F,J\ge0\); and \((g,h)\) for \(W<1/3\) with \(\min(F,J)<0\). These are global original-law counts, not a choice made per word.

The original-law reduction fixes the left word, exterior labels and the union of the remaining active slots. Right-side \(i,a\) have possibilities empty, \(a\), or \(i,a\); similarly \(j,b\), and both pairs cannot be empty because their predecessor union covers \(A\). Right-side \(r\) is optional, and \(x,z,h\) are always present. An early \(g\) is represented by a first-position marker; a \(g\) after some \(B\)-point comes after all active labels. Otherwise keep it active. The residual true restrictions are upper ranks for \(i,j\) and lower ranks for \(x,g\), plus the internal arcs and optional \(j<g\). This treatment retains the complete cutoff from any external \(g\) predecessor and the actual positions of every exterior successor. Each actual word has exactly one physical group.

An independent direct enumeration of each threshold group (filtering explicit legal permutations, not using the supplied four-dimensional prefix sums) reproduced **21,714** nonempty parameter groups, **8,534,892** counted parameter/permutation incidences, and the six signed minima **0, 6, 5, 1, 0, 0**. These are certificate groups, not distinct original posets. The six inequalities average with genuine original multiplicities. The inequalities for the first branch give \(1/3<\Pr(g\prec z)<2/3\); those for the second bound both directions of \((r,b)\) above \(1/3\). For the third, put \(G=\Pr(g\prec h)\). Swapping \(g,h\) when \(g\prec h\) and both \(x,b\) are before \(g\) proves \(G-W\le1-G\); the certificate supplies the lower bound. Thus the reverse case has a fixed balanced pair in the exact scope.

## Next mathematical obligation

Replace the six groupwise signed inequalities by a structural argument, or replace the switch thresholds by a direct structural fixed-pair theorem. The countercontrol rules out simply increasing the original reverse \(8p\) score by \(1/9\). No source grade changes.
