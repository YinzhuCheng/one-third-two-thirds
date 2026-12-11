# True-center price with two opposite long windows and split pure windows

For the real window family \(00,A=31,B=13,Q=01,20,P\), \(P\in\{10,20\}\), and its physical reflection, retain all six factors, the exact same-gap factorial multiplicities, and any fixed real path of weights \(5,6,6,6,5\). The true \(00\) forces separation. The uniform bound is \(H/Z\le2043/220\), hence \(28Z-3H\ge31Z/220\).

## Genuine pair moments and competing path positions

Put \(d_i=M_{i,00}/Z\) and \(E_{ij}=M_{ij}/Z-d_i+d_j\). Write \(x_i,y_j\) for successive left and right gaps from the center \(z\). The [opposite-long central transfer argument](D9_W6_OPPOSITE_LONG_MIXED_SHALLOW_REAL_CENTER_PAPER.md#the-opposite-mixed-window-improves-the-central-potential) applies to the real leftover factors: the true \(13\) cofactor supplies the stronger far-left \(7/3\) transfer for \(31\); the actual \(20\) supplies the far-right \(5/2\) transfer for \(13\). Neither argument requires the other remaining factors to be pure-left; replacement by \(z\) only uses that they contain \(z\). The nearest left term for \(31\) uses the ordinary factor two. Thus the potential ranges are
\[
d_A\in[-1/3,19/33],\quad d_B\in[-6/11,1/3],\quad d_Q\in[-1/3,0],\quad
d_P,d_{20}\in[0,1/2],\quad d_{00}=0.
\]

Fix the pair whose residual is being evaluated. Its cofactor is \(z\) times all three other genuine nonanchor windows. For differing outer slots \(g,h\), let \(K(g,h)\) be the corresponding bilinear exact moment. The beta replacement on the actual lengths gives \(K(g,z),K(z,h)\ge2K(g,h)\) and \(K(z,z)\ge6K(g,h)\). For a positive support \(S\) left after exchanging the shared square, let \(n=|S|\) and let \(r,s\) be the largest row and column multiplicities. The true denominator contains four disjoint pieces: \(S\), its row projection paired with \(z\), its column projection paired with \(z\), and the double-central slot. These alone give a factor \(1+2/r+2/s+6/n\) times the sum of positive moments.

- \(B\to A\): the surviving positive support is the three-by-three right/left square except \((y_1,x_1)\), which cancels in the shared square. Thus \(n=8,r=s=3\), giving \(12/37\).
- \(B\to P\) or \(20\): the complete right-to-pure-left rectangle has at most six slots, with degrees at most two and three. This gives \(3/11\).
- \(Q\to A\) or \(B\): the row \(y_1\) has three positive terms: \(x_1,x_2,x_3\) for \(A\), or \(x_1,y_2,y_3\) for \(B\), giving \(3/17\). For a left pure target it has at most two terms and gives \(1/7\).
- \(A\to B\): positive supports \((x_2,x_1),(x_3,x_1),(y_1,y_2),(y_1,y_3)\) give \(2/9\). For \(A\to P\) or \(20\), the support fits either a row/column of length three or a two-by-two rectangle, also at most \(2/9\).
- A left pure source has no positive residue to \(A\). To \(B\) or the other pure label there is at most one positive slot pair, so \(1/11\) suffices. To \(Q\), all nonanchor sources have nonpositive residue. Edges incident to \(00\) have zero residue.

Choose out/in prices \((\alpha_i,\beta_i)\) equal to \((1/10,9/50),(3/20,13/100),(1/20,0),(0,1/8),(0,0)\) for \(A,B,Q,\text{each left pure},00\), respectively. The directed bounds imply \(E_{ij}\le\alpha_i+\beta_j\). The common incidence budget is \(6\sum_i(\alpha_i+\beta_i)=129/25\). Adding the true endpoint-weight corrections gives the extras
\[
5d_1-\alpha_1-6\beta_1,\quad d_2-\beta_2,\quad
-d_5-\alpha_5,\quad -5d_6-6\alpha_6-\beta_6
\]
at positions \(1,2,5,6\). The first two are bounded by \(7/4\) and \(19/33-9/50\). If \(B\) is last, position five cannot be \(B\); use \(1/3-1/20\) there and \(30/11-103/100\) at the end. Otherwise the final two extras are at most \((6/11-3/20)+(5/3-3/10)\), smaller than the \(B\)-last bound. This gives the stated \(2043/220\) on the same true path; a matching calculation is unnecessary.

## Source join

The two actual multisets and their physical reflections hit four q4444 rows of the pinned 48,120-row source: **3888, 4873, 5263, 5708** (sorted decimal IDs with LF SHA-256 \(\texttt{dda02616565f45f47a343fd7d747af201b57ef70a57b858ff675baa80a5865b1}\)). Both exact window types obey the original multiplicity conditions. The old 3,659-key exclusion set is disjoint. Later credited center families were checked by actual signatures: two pure/three mixed, opposite-long all-shallow or pure-on-one-wing, both actual pure wings deep, exactly one high, and long/medium or bounded-wing are all disjoint. No score was read from the original directory to make this source join. New conservative credit is four, not a claim about other split-pure depths.
