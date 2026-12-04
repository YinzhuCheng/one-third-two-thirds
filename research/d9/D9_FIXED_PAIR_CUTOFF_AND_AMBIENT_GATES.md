# D9 supplement: a sharp fixed-pair cutoff test for the three-minimum long stem

## Statement

In the native singleton-minority branch, let a1<a2 be the two-point stem and let b be the singleton minority. The three true tail minima x,y,z each have complete predecessor set {a1,a2}. Let C be the genuine common exterior; every member of C follows b. The native all-high entry requires s=P(b<a2)<1/3 and P(b<w)>2/3 for each tail label w, under the original uniform extension law. We assume maximum incomparability degree nine.

Choose a pair i,j from x,y,z once for the original poset. Delete b,x,y,z and fix any genuine ordering of all remaining labels. Only use nonempty subfibres where a2<b. The four restored marks then share the same release just after a2. Let t be the first actual outside successor rank of b in the remaining suffix, let u≤v be the corresponding ranks of i,j in their sorted order, and let k be the third root's rank. If necessary append a universal top as sentinel; this preserves every original linear extension bijectively. Each chosen root has at most six incomparable suffix labels before its first successor, since the other two roots and b already use three incomparable neighbors. Thus v≤7.

The conditional pair win sum is at most one if v≤t. For u≤t≤v the sharp criterion **uniform in k** is

```
(u+2)(v+3) ≤ (t+2)(t+3).
```

If the same fixed pair passes in every genuine late subfibre, its original win sum is at most 2s+(1−s)=1+s<4/3. This contradicts native all-high. The early part is pooled by its true original mass, not bounded separately in each exterior word.

## Proof of the cutoff test

On a genuine fixed suffix, take increasing uniform coordinates T_1<T_2<…, and condition the four chosen priorities to lie before their respective stops. Because each true label order has the same simplex volume, the induced law on the legal linear extensions is uniform. The suffix density is tilted by the product of its four stopper coordinates. The adjacent ratios T_l/T_(l+1) are independent and have means (l+c_l)/(l+c_l+1), where c_l is the number of stops at or before l. This follows by changing variables to the adjacent ratios and the final coordinate; each stopper factor contributes one power to every subsequent ratio.

Write R(a,d)=E[T_a/T_d] for the product of those means over a≤l<d. If u≤t≤v, the chosen late wins are R(u,t)/2 and 1−R(t,v)/2. Thus their sum is at most one exactly when R(u,t)≤R(t,v). As the third stop k moves from u to t, the numerator ratio decreases while its denominator ratio is fixed. As k moves from t to v, the numerator is fixed and the denominator ratio decreases. The maximal quotient therefore comes from k≤u or k≥v. At the two endpoints, respectively, the inequalities are

```
(u+2)(v+3) ≤ (t+2)(t+3)
(u+1)(v+2) ≤ (t+1)(t+2).
```

The first allows v−t at most (t−u)(t+3)/(u+2). The second allows at least that much, since (t+2)(u+2)−(t+3)(u+1)=t−u+1. Hence the first is the sharp uniform test; k=u witnesses failure if it fails. If v≤t, both late wins are at most one half directly. Finally, in the actual cohort b<a2, b beats both selected roots, producing the stated 1+s bound with the original masses.

## Weaker ambient routing condition

For every minimal common point e, require at least one of:

1. e genuinely follows both selected roots; or
2. e genuinely follows two distinct nonminimal private tail labels, each of which genuinely follows at least one selected root.

The same selected pair is used for all e, but the two private prerequisites may vary with e. Other private labels need not follow either selected root. In case 1 both selected caps are at most t. In case 2 the earlier of the two supported prerequisites appears by suffix rank t−2, so u≤t−2 and t≥3. Since v≤7,
`(u+2)(v+3)≤10t≤(t+2)(t+3)`; the last difference is (t−2)(t−3). It is not valid to replace either condition by a predicate about the private masks alone.

## Genuine mixed-gate control

Let the private tail be x,y,z,u1,u2,r,s with y<u1<u2 and x<r<s. The four common labels e1,e2,e3,e4 respectively have requirements (b,x,y), (b,u2), (b,s,z), (e3), in addition to transitive consequences. The pair x,y works: e1 has both roots, e2 has u1,u2, and e3 has r,s. The true width is four and the maximum incomparability degree is nine. Exact original counts are 55,532 extensions, 13,416 with b<a2, and 26,220 / 27,320 / 38,292 with b before x / y / z. On the genuine suffix e1,r,s,u1,u2,e2,e3,e4, the original two selected win probabilities are 11/16, the third is 7/8, and the local early mass is 3/8. The older 2:2:1 pointwise check gives 29/8>10/3 here. The new fixed late pair still signs, handling this base without deleting or reweighting it.

The proof and physical control were independently checked. This supplement adds a sharp analytic mechanism and an ambient sufficient guard, **not an increment of the V415 residue or literal ledger**. V415's 8,253 seven-tail uncovered references do not record which real common exteriors satisfy this guard. [V415 baseline](https://github.com/YinzhuCheng/one-third-two-thirds/blob/e5c2ebf3ee63569985476656428e416bda7828d4/research/d9/D9_ANALYTIC_V415_ONE_SINGLE_PARENT_JOINT_POOL.md).
