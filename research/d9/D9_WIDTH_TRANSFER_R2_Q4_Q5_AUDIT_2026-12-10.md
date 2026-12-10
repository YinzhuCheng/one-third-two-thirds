# Width transfer round 2: independent audit of Q4 (endpoint blocks) and Q5 (split predecessors)

Proof statuses: Q4 structural reduction plus proof-bearing finite arithmetic; Q5 main ordered-cutoff conjecture is a small paper integral proof. Neither is a new whole-width theorem. The raw submissions and their scripts are not mirrored here.

## Q4: genuine endpoints repair the negative width-six single fiber

Fix the true path with endpoints 40,04, no 00, among the four middle labels marked occurrences of 10 and 01, and keep the same path in both literal exterior orders LLLLUUUU and LLLULUUU. In grouped wing coordinates fix the four actual middle wing positions, and pool all 16 actual extreme-label wing allocations (never pool different named middle allocations). Evaluate separated B and crossed A before any negative part.

A common weight explanation: fix a middle central/wing state x. Write C=1+n_4, L=\sum_{g<4}(n_g+1) and R=\sum_{g>4}(n_g+1). The relative endpoint masses after summing over wings, with the original common clear-denominator factor 16 set aside, are C(C+1), LC, CR, LR. Left and right wing groups are disjoint, but the central double insertion uses (n_4+2)!/n_4!, not a square. The two endpoints meet just one genuine weight-five edge each. The LL/central and right/central signed comparisons can therefore be inserted as actual single sums; in the crossed exterior order both endpoints, and every pure middle label, must stay out of the center. Thus the endpoint-pool formulas preserve the original integer counts, including true co-slot orders. A useful source of credit is that the terminal 04 can sometimes be placed before its preceding roof label within its own actual right wing; centralizing it or fixing it in the farthest right gap would miss that signed contribution.

Each remaining two variable middle depths appear multi-affinely in B and B+A after specifying their actual wing gaps and mixed/pure flags. The intervals are [1,3] for pure and [2,4] for mixed because the two extreme types already appear and cannot repeat. Middle slots 0 and 8 are excluded, and the marked 10,01 wing slots are 3,5. Evaluate four corners of each rectangle; there is no assumption of continuous monotonicity of normalized comparisons. A deliberately broader rectangle forgets further depth-gap compatibility and adjacent capacity, so its positive results suffice. The two ledger values hold simultaneously for every one of the 1728 enlarged position/flag patterns. Exchange-same-class naming was reduced, but no use of reflection was needed for our independent replay.

Independent computation enumerated the actual endpoint wing positions and all 64 named central/wing subsets directly, rather than using the collapsed endpoint formula. On 6912 corners, the minima by mixed count 0,1,2 for B were 604544,454880,271392; minima for min(B,B+A) were 460544,271520,3232. The last is attained by the true profile (40,10,01,22,13,04), fixed middle wings (3,5,6,7), B=271392 and A=−268160. Removing only the endpoint normalization factor 16 gives 202. Old individual-fiber obstruction for (40,21,10,01,22,04) remains genuine (B,A)=(-3988,-15552) on its specified wing vector; pooling endpoints repairs the stronger stage without changing the original cut sum. No statement is made about different placements of 40 or 04, additional exterior orders, or an all-paper proof of this envelope.

## Q5: split predecessors, ordered actual caps

In the exact six-variable slice \(a< B,C,\ A<c,\ B<d\), with all six variables in [0,1], put \(D=4-3([A<B]+[B<C])\). The two additional real predecessors after literal integration give \(w_c=\lambda+\min(c,\theta_c), w_d=\lambda+\min(d,\theta_d)\). For \(0<\theta_d\le\theta_c\le1,\lambda\ge0\), the weighted integral of D is strictly positive. This does not by itself establish a global balanced pair or applicability to a new source family.

Here is the proof interface. Condition on B=t and integrate a, A, C; the t-integrand for the fixed pair (c,d) is \(c\,t(1+t)-\tfrac32t(2-t)\min(t,c)\) for 0<t<d. Let K be its t-integral, let \(H(u,v)=\int_{c>u,d>v}K\), and \(M_c(u)=H(u,0), M_d(v)=H(0,v)\). Direct integration gives the following signs: \(H(0,0)=0,\ M_c(u)>0,\ M_c(u)+M_d(u)>0,\ H(u,v)>0\) for 0<v≤u<1, and \(H(u,v)+H(v,u)>0\) on the open square. For the first-order signs the numerators, after extracting positive factors, are \(u^3+5u(1-u)+5\) and \(15-5u+15u^2-3u^3\). For the last two signs write \(v=su\) in the ordered part, and \(u=sv\) in the symmetrized part. Divide out the corresponding \(u^2(1-u)/240\) or \(v^2(1-v)/240\), then put the large coordinate \(=1/(1+x)\), \(s=1/(1+y)\). The coefficient rows of the cleared two polynomials, in increasing powers of x (within each, increasing powers of y), are
\[
\begin{array}{c|rrrrrr}
 &\multicolumn{6}{c}{\text{ordered}}\\
0&0&50&140&180&90&18\\
1&50&230&540&600&300&60\\
2&40&260&580&600&300&60\\
3&15&75&150&150&75&15
\end{array}
\quad
\begin{array}{c|rrrrrr}
 &\multicolumn{6}{c}{\text{symmetrized}}\\
0&0&100&240&240&110&22\\
1&100&420&710&590&250&50\\
2&80&340&560&460&200&40\\
3&30&120&195&165&75&15
\end{array}.
\]
The displayed identities were independently checked by exact coefficient expansion. Each strict region has x>0.

Represent \(\min(c,\theta_c)\) using its interval of tail indicators. Match the common square for both caps up to \(\theta_d\) using the symmetric kernel, then charge the extra upper strip in c to the ordered positive kernel. The linear \(\lambda\) coefficient is similarly covered by \(M_c+M_d\) and \(M_c\) on extra c support; \(\lambda^2\) vanishes. This also proves the extension to finite nonnegative increment measures on the open unit interval when the d-side measure is **nonzero** and the c-side measure is its sum with a nonnegative increment supported above it. The weaker phrase "not both zero" is insufficient when \(\lambda=0\): a zero d-side measure gives zero weight. No general optimal cap criterion is accepted: the source's numerical boundary check cannot prove positivity of the constant term on the entire slope-nonnegative region. Nor do constant-term checks alone cover arbitrary additional source gates.

**Exact obstruction to extra d gates.** For \(\lambda=3,\theta_c=\theta_d=1\) and the extra real gate \(d\ge1/2\) alone, independent rational integration gives \(-2195/1032192\). This verifies that moving across widths requires pinning the actual residual gates of the full slice, not just finding one lower predecessor of each upper blocker.
