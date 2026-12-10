# True insertion: a common intersection-moment formula

## Lemma: pairwise incomparable reinsertions on any fixed true skeleton

Let J be a set of removed named labels, pairwise incomparable in the actual poset. Fix one actual extension of all remaining points (including the entire named exterior word). For each removed label i let \(G_i\) be its allowable holes of that skeleton: after every true predecessor and before every true successor. No equal-window or common-opening assumption is needed. Empty \(G_i\) gives zero extensions. For each hole assignment \(i\mapsto g_i\in G_i\), all within-hole orders are allowed, giving weight \(\prod_g m_g!\). If a mark \(x_i(g)\) records a property of label i's hole, then the exact marked sum is
\[
\boxed{\quad
\sum_{g_i\in G_i}\Big(\prod_g m_g!\Big)\prod_{i\in J}x_i(g_i)=
\sum_{\pi\in\operatorname{Part}(J)}
\prod_{B\in\pi} (|B|-1)!
 \left(\sum_{g\in\cap_{i\in B}G_i}\prod_{i\in B}x_i(g)\right).\quad}
\]
Proof: for a fixed hole assignment, \(\prod_g m_g!\) is also the number of permutations of J that preserve each hole class. Regroup by the blocks of the permutation's cycles. A cycle of size |B| has \((|B|-1)!\) possible directed cyclic orders, with every member using one common legal hole. Cycles sharing a hole are allowed; nothing requires their holes to be distinct. This sums the correct factorial; cycles themselves are an auxiliary count, not claimed to be the physical within-hole order.

With all marks one, the two-label formula is \(|G_i||G_j|+|G_i\cap G_j|\). For three labels it consists of the product of the three hole counts, one pair-intersection term times the third hole count for each pair, and \(2|G_1\cap G_2\cap G_3|\). To count a real event for one inserted label relative to the retained skeleton, put \(x_i(g)=1+y\,c_i(g)\) and extract the coefficient of y, where \(c_i(g)\) is the event indicator or signed score. This keeps the entire multiplicity for simultaneous insertions. If a signed score depends only on retained labels, the unmarked weight suffices. Events comparing two reinserted labels in the **same** hole are not functions of holes alone; they require their true internal orders. If removed labels are comparable, do not use the boxed formula unchanged: two equal holes then have a forced order and distinct holes can also be illegal.

The same identity is equivalently the independent exponential moment of \(\prod_i\sum_{g\in G_i}x_i(g)X_g\). Grouping by cycles exposes the precise common-gap corrections. This relates width-four literal insertion arithmetic to width-seven window-length moments without identifying their distinct feasibility assumptions, and explains why replacing all exterior moments by 1 loses a genuine reservoir.

## Native applications and exclusions

**Width four #352 r1 and r2.** On the same retained skeleton, the pair 4,8 is truly incomparable. The common mass is \(m_4m_8+b\) with \(b=|G_4\cap G_8|\). In r1 only 4 carries an incident mark, \(c(g)=[g\text{ before }3]+[g\text{ after }5]\), and its contribution is \(m_8\sum_{G_4}c+\sum_{G_4\cap G_8}c\). In r2 both inserted labels are silent, so the very same mass multiplies \([7<5]+2[6<7]-1\), after the common factor 3. Thus one exact kernel covers both actual original inequalities; positivity and source entrance remain different. The [native audit](D9_NESTED_CUTOFF_PATH_AND_COMMON_SIGNED_LEDGER_2026-12-10.md) gives strict raw r2 minimum 444 on the true canonical arm, 216 on the enlarged base-zero D9 cap box, and a genuine D10 loss of the h8 cutoff with raw −396. r1's physical D10 comparison instead loses the h7 cap. These are structural boundary checks, not D9 refutations.

**Width five #107 r2/r3.** Different parent routes, but after pinning the actual marked core, original score and mode, they have the same full named recurrence. Count as one proof and two source references. r7 differs; in particular 3 and 7 are actually comparable. Its same full-tape score is strictly positive with independently verified finite minimum 224, whereas on a real width-five D9 example deleting them and completing one retained block gives \((N,N_{32},N_{57},S)=(11,6,0,-4)\). Here 3<7 forces exactly one same-hole order and can exclude unequal-hole pairs. The whole same exterior tape gives (728,224). Thus neither the independent-insertion hypothesis nor positive-each-retained-word is available; keep the shared signed aggregation and look for a separate true release lemma if trying to eliminate its finite part. See [exact source roles](D9_W45_NATIVE_227_R1_AND_107_JOINT_SCORE_AUDIT_2026-12-10.md).

**Scope of absorption.** Fixed true holes and insertion dependence govern which proof can be reused, not just the literal scores or the width number. This lemma replaces repeated exact multiplicity derivations; it does not imply all signed scores are positive without verified repayment/bounds.
