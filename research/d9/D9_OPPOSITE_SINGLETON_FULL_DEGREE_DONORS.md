# D9: the full-degree two-slot compensation theorem

This is a conditional analytic replacement in the singleton-minority two-stem branch, not a proof of all D9 and not a promotion of any source certificate. It uses one fixed pair of tail roots, not a pair chosen separately in each exterior order.

## Setting and score

Let the minority minimum be (b), and let the other side have a private ideal beginning with two genuine ordinal stem points. After conditioning on (b) after the second stem, the four marks (b,x,y,z) share a release; (x,y,z) are the three true tail minima. The remaining true word gives a cap for each mark at its first real successor, with a last sentinel if necessary. Use (t,k,u,v) for the caps of (b,x,y,z); selected caps are at most seven by the degree-nine budget. The fixed (y,z) score is the actual number of extensions minus the two hits for (b<y) and (b<z), with ties in slots counted by their legal label orders. See the [fixed-pair cutoff lemma](https://github.com/YinzhuCheng/one-third-two-thirds/blob/cf3816e19d851aca134cb52f23174afaf6bb70ef/research/d9/D9_FIXED_PAIR_CUTOFF_AND_AMBIENT_GATES.md).

## A true packet and its two legal donor slots

Author extension of W421, no new archive row. Same real singleton-minority two-stem entry; fixed selected roots y,z, each with exactly one genuine singleton-root payload. In a true t=2 base with prefix p,e, require p to be the true unique nonminimal private predecessor of the first common e. If e succeeds both selected roots then this base already passes. Otherwise assume p succeeds y and e misses z (mirror permitted), and let r be the unique singleton-root z payload. As in W421, deleting the fixed true r gives packets with r in every actual position after e and in the two distinct true donor slots just before and just after p. The donor is always truly legal and has t=3 and selected cutoffs 1,2. The published score here is the original raw late score N(1−pair sum).

Let m be the maximum actual v=stop(z) among this packet’s r-after-e positions. If no such positions the packet has no obligations. D9 gives m≤7. The W421 slot argument gives at most 8−m positions at v=m. Further, **for every** s<m, there is at most one position at v=s. Fix a position attaining m. Its existence means the r-deleted tape has no true first other z roof before index m: if an old roof were earlier, inserting r after it would leave its index unchanged and inserting r earlier would make r itself a roof at smaller index. Thus v=s<m occurs only if r itself occupies that single literal index. This strengthens neighboring cap exclusion without changing any original weights.

When x<p, k=1 in the debt slots and the exact debts at v=4,5,6,7 are 1,4,7,10 (from R(1,2)=3/4, R(2,v)=5/(v+3), and N=8(v+3)). For m=4/5/6/7 combined debt bounds are 4/13/19/22 respectively. The post-p donor scores 13 and the pre-p donor scores 22 (its k=2 since p, a true x successor, is now at index two and r misses x), i.e. 35 stock if needed. When x∥p, all debt slots k≥2, and the strongest raw debt at v=5,6,7 over k∈[2,7] is 10,20,30. At v=7 the exact debt for k=2…7 is 4k+2, via R ratio telescoping; v≤6 values are in W421. Thus for m=5/6/7 total debt bounds are 30/50/60. Both donors have k≥3 and each scores 5(k+3)≥30, covering even worst m=7 with no residual credit needed. The remaining nearby stop values sign individually. This removes any J condition on this t=2 p,e geometry under the genuine D9 cap, including the largest three/four excess holes. No claim outside degree nine.

Global disjointness across actual first common points and either mirror: each reserved donor still has the actual same first common label e, whose unique true nonminimal private predecessor p is fixed by P. A debt direction additionally specifies selected y<p<e and true z∥e or the reverse. These two original relations are mutually exclusive across mirror directions. Hence the true donor identifies direction, r, and its unique deletion base. No t=3 donor may be spent again elsewhere. This reasoning does not transfer to a model in which p is merely the first private letter but not a fixed true prerequisite.

One sufficient genuine ambient assembly with no literal ledger assignment: require all private nonminimal labels to succeed at least one of y,z; require each true minimal C label e either to succeed both selected roots, or to have at least one true nonminimal private predecessor. For t=1 the second alternative cannot occur, so both selected stops are at most t. For t=2 in the second alternative the sole prefix p is a true unique such predecessor, and the new full budget result applies when e misses a selected root. For t≥3, the first retained nonminimal private point is above one selected root, so u=1, and the audited fixed-pair D9 bound gives nonnegative individual late score. The t=3 donor portion of this last stock is reserved once, as above. If C is absent, then a true terminal sentinel gives t one larger than number of actual private payloads; in the opposite-singleton class this is at least 3 and likewise passes. Summing the genuine late raw masses and restoring the original early cohort gives the fixed pair total ≤1+Pr(b<a2)<4/3, excluding the no-balance all-high entry within the stated original ambient guard. No general claim when (x) has an x-only singleton payload (it can defeat the private pair coverage), or when a minimal common roof misses both tests.

## Coefficient and scope checks

The raw values may be reproduced by inserting the four labelled marks in every weakly increasing sequence of actual allowed gaps for each relative mark order. Rows (k=1,dots,7) for ((t,u)=(2,1)), columns (v=1,dots,7):

```text
6 5 2 -1 -4 -7 -10
10 10 6 2 -2 -6 -10
12 12 6 1 -4 -9 -14
14 14 7 0 -6 -12 -18
16 16 8 0 -8 -15 -22
18 18 9 0 -9 -18 -26
20 20 10 0 -10 -20 -30
```

For ((t,u,v)=(3,1,2)) or ((3,2,1)), the scores for (k=1,dots,7) are (13,22,30,35,40,45,50). These evaluations check the rank formulas and bounds in the proof. The degree count bounds the multiplicity of the largest stop; restoring both actual slots is what makes the estimate cover all D9 stops, including the tight debt of 60. Original multiplicities, the selected pair, and the comparison directions are unchanged.

The private tail masks identify a candidate pair but do not record the actual common point's predecessors. The ambient tests in the theorem must be proved separately before claiming any original source-reference coverage.
