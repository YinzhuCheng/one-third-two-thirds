# D9 V349 — all 21 two-positive-window classes in a width-six slice

## Paper result
Start from a finite original width-six poset with max incomparability degree nine, a genuine maximum antichain, and a genuine pair of lower/upper side orders. Exactly two selected marks have positive lower windows and positive upper cutoffs; the four other marks have lower window zero. Because each selected mark already misses five other marks, its two genuine exterior windows have combined size at most four. The complete list has 11 directed unequal-lower choices and 10 equal-lower choices after label naming. All 21 have both a proof and nonauthor review.

- **18 cases** keep the same five equal-weight backward comparisons relative to a fixed actual reference. Their paper proofs give a strictly larger original conditional sum than 5/3, retaining true phase sizes and upper cutoffs. The minimum of the separately proved positive excesses is 2603/26320.
- **3 saturated cases** do not need a five-edge bound. Equal actual windows use all nine possible original incomparable labels, forcing identical true predecessor and successor sets; original transposition gives probability exactly 1/2.

The first actual upper point must have an original marked predecessor. With both special cutoffs positive, that predecessor is ordinary and has lower window zero, forcing it after all lower points and before the first true upper. This is the guard behind the paper early/late counts. Do not use a synthetic side shuffle lacking the guard, replace the original phase weights with equal averaging, or claim coverage of all width-six geometries. V342's full width-six finite proof is a separate result; the native m9 source ledger is unchanged.

The full signed crosswalk, assembly audit, and individual proof/audit dossiers are in `proofs/`.

## Separate scoped results
- Width-four penultimate connected three-label double-defect position (one true chain pair and a third point incomparable to both): independent finite exact coverage of 847,692 guarded blocks. The 18 residual blocks all have true cross-side balance. In 12 of them, neither exact defect pair suffices for the candidate test; this is not a conjecture counterexample.
- Width-five actual four-lower-label bottom fork: with no empty supports, zero/one/two distinct singleton supports use original paper proofs (duplicate support remains a separate case). With one empty support, the one-singleton and opposite-root two-singleton subtypes use tiny finite certificates, both for arbitrary true upper size. Repeated same-root singletons and the remainder of the four-lower-label family are not claimed here.

Replay the specific finite results with the scripts under `replay/` and compare to the matching expected files. The width-six packet is paper; replays are not a proof dependency for its 21-row result.


# Width six: exhaustive 21-row crosswalk for two lower-positive, two upper-positive specials

**Scope.** In a finite original \(P\) with width 6 and maximum incomparability degree \(\Delta_\parallel\le9\), fix a maximum six-antichain \(A\) and a pair of genuine orders of its original lower and upper exterior sets \(L,U\). The two special members a,b have positive retained visible lower windows \(p\le q\) and positive upper cutoffs \(\alpha,\beta\), respectively; each of the other four marked O has lower window0. The O may have arbitrary upper cutoffs within the physical budget. For equal lower windows order the two upper-cutoff labels by convention \(\alpha\le\beta\) (this is a naming convention, not an automorphism claim). If \(p<q\), the upper cutoffs remain directed: exchanging the caps without exchanging lower lengths generally changes the true conditional law. These are exactly the 21 possible combinations in this **restricted** geometry. This is neither a pure whole-width-six claim nor a native-certificate count.

## Feasibility and retained first-true-upper guard

An exterior label cannot be below one kind of mark and above another; that would compare two marks. Since A is maximum, all exterior labels belong to exactly one of original L and U. The five other antichain labels are original incomparables to each special, and their visible lower and upper windows are disjoint sets of original incomparable labels (adding the two true side orders only adds comparisons; unique forced extreme padding is comparable). Thus \(p+\alpha\le4,\ q+\beta\le4\). With positive upper cutoffs, \(p,q\in\{1,2,3\}\). The unequal pairs (1,2),(1,3),(2,3) give \(3\cdot2=6,\ 3\cdot1=3,\ 2\cdot1=2\) directed choices; equal lengths 1,2,3 give \(\binom42=6,\ \binom32=3,\ \binom22=1\) unordered upper pairs. Each legal row is physically nonempty (original controls in the linked author dossiers). In all, unequal 11 + equal10 = **21**. All off-list parameter choices violate at least one special's true incomparable budget after the specified normalization; e.g. (1,3;1,2) would give the longer mark 10.

**Never drop the true first-upper guard.** The first actual \(y_0\in U\) must have some marked predecessor in the original P, and cannot have either positive-cutoff special as predecessor. An ordinary O does precede it, and lower window zero in the true L fibre means \(X<O_i<y_0\), with X the last true lower point. So ordinary \(t=\min_O d_O=0\), and \(r=\#U\) before X is truly zero. A relaxed synthetic shuffle might lack a predecessor mark at the first upper; it is not in scope and cannot contribute donor weight or a counterexample. A forced comparable extreme dummy is not such a spurious upper label. Keep this guard when using the common prefix/suffix template \(1,p,q,p(q+1)\) (both-early \(a<b\) has \(p(p+1)/2\), confirmed for the equal-window cases by direct count), with original unshifted late tails \(\{\alpha,\beta\},\{\beta\},\{\alpha\},\varnothing\).

## Evidence status by row

Each paper number is the **positive excess above \(5/3\)** on the fixed-reference original five equal-weight backwards sum, with every actual phase retained; it is not a threshold for an individual phase. The three twin rows use an original automorphism and give an original balanced pair directly, without claiming a separate five-edge bound. Author filenames below are relative to the research-note directory. Evidence is a snapshot of V348 and subsequently confirmed exact nonauthor dossiers; a pending review is distinct from a missing proof.

| Lower pair | Upper pair | Certified paper excess or original-pair mechanism | Frozen dossier | Independent status |
|---|---|---:|---|---|
|(1,1)|(1,1)|48869/215880| `d9-w342-width6-lower11-upper11-and13-paper.md` | PASS; `d9-w342-width6-lower11-upper11-and13-paper-independent-audit.md` |
|(1,1)|(1,2)|11197/52500| `d9-w342-width6-lower11-upper12-and22-paper.md` | PASS; `d9-w345-width6-lower11-upper12-and22-independent.md` |
|(1,1)|(1,3)|3581/17664| `d9-w342-width6-lower11-upper11-and13-paper.md` | PASS; `d9-w342-width6-lower11-upper11-and13-paper-independent-audit.md` |
|(1,1)|(2,2)|3373/16716| `d9-w342-width6-lower11-upper12-and22-paper.md` | PASS; `d9-w345-width6-lower11-upper12-and22-independent.md` |
|(1,1)|(2,3)|4283/22488| `d9-w342-width6-lower11-upper23-paper.md` | PASS; `d9-w342-width6-lower11-upper23-independent-audit.md` |
|(1,1)|(3,3)|original twins| `d9-w342-width6-lower11-upper33-saturated-true-twins.md` | PASS; `d9-width6-three-saturated-equal-window-root-audit.md` |
|(1,2)|(1,1)|7523/41370| `d9-w342-width6-lower12-upper11-paper.md` | PASS; `d9-w344-width6-lower12-upper11-independent.md` |
|(1,2)|(1,2)|17971/98280| `d9-w342-width6-lower12-upper12-paper.md` | PASS; `d9-w345-width6-lower12-upper12-independent.md` |
|(1,2)|(2,1)|3373/20244| `d9-w342-width6-lower12-upper21-paper.md` | PASS; `d9-w342-width6-lower12-upper21-independent-audit.md` |
|(1,2)|(2,2)|4075/25032| `d9-w342-width6-lower12-upper22-and31-paper.md` | PASS; `d9-w342-width6-lower12-upper22-and31-independent-audit.md` |
|(1,2)|(3,1)|26/171| `d9-w342-width6-lower12-upper22-and31-paper.md` | PASS; `d9-w342-width6-lower12-upper22-and31-independent-audit.md` |
|(1,2)|(3,2)|637/4224| `d9-w342-width6-lower12-upper32-and-lower13-upper31-paper.md` | PASS; `d9-w345-width6-lower12upper32-lower13upper31-independent.md` |
|(1,3)|(1,1)|41407/280560| `d9-w342-width6-lower13-upper11-paper.md` | PASS; `d9-w342-width6-lower13-upper11-independent-audit.md` |
|(1,3)|(2,1)|9041/68964| `d9-w342-width6-lower13-upper21-paper.md` | PASS; `d9-w342-width6-lower13-upper21-independent-audit.md` |
|(1,3)|(3,1)|861/7792| `d9-w342-width6-lower12-upper32-and-lower13-upper31-paper.md` | PASS; `d9-w345-width6-lower12upper32-lower13upper31-independent.md` |
|(2,2)|(1,1)|6823/48720| `d9-w342-width6-lower22-upper11-paper.md` | PASS; `d9-w345-width6-lower22-upper11-independent.md` |
|(2,2)|(1,2)|1031/7728| `d9-w342-width6-lower22-upper12-paper.md` | PASS; `d9-w345-width6-lower22-upper12-independent.md` |
|(2,2)|(2,2)|original twins| `d9-w342-width6-lower22-upper22-saturated-true-twins.md` | PASS; `d9-width6-three-saturated-equal-window-root-audit.md` |
|(2,3)|(1,1)|11749/110180| `d9-w342-width6-lower23-upper11-and21-paper.md` | PASS; `d9-w342-width6-lower23-upper11-and21-independent-audit.md` |
|(2,3)|(2,1)|2603/26320| `d9-w342-width6-lower23-upper11-and21-paper.md` | PASS; `d9-w342-width6-lower23-upper11-and21-independent-audit.md` |
|(3,3)|(1,1)|original twins| `d9-w342-width6-lower33-upper11-saturated-true-twins.md` | PASS; `d9-width6-three-saturated-equal-window-root-audit.md` |

**Status totals:** 18 frozen paper rows, all independently signed in exact separate notes, plus 3 physically realized independently checked genuine saturation cases. No missing author proof. V346 contains the three independently signed first-paper rows, with the reverse (1,2;2,1) independent after pack; see d9-epoch2-v346.md through d9-epoch2-v348.md and subsequent lead-confirmed audit. Each PASS is bound to the indicated separate nonauthor note, not a new release declaration. Smallest recorded five-edge excess among the 18 paper rows is \(2603/26320\) for (2,3;2,1), which has passed the separate audit linked in its row. All 21 rows have exact nonauthor evidence. The final independent pair (1,1;1,2)/(1,1;2,2) is bound to the newly completed d9-w345-width6-lower11-upper12-and22-independent.md; no audit or proof is missing from this restricted slice.

**Same original saturation proof for the three twin rows** \((1,1;3,3)\), \((2,2;2,2)\), \((3,3;1,1)\): fixed equal true profiles expose the identical \(p\) actual terminal L labels and \(4-p\) actual initial U labels, in addition to the five other marked labels. These are all original incomparables, so degree9 is exhausted; no original hidden/trimmed label can distinguish the specials. All remaining original L lie below both and remaining original U above both. Thus original strict predecessors and successors are identical, and transposition pairs all original full linear extensions. The new (3,3;1,1) dossier contains a true width6 Δ9 13-label nonempty witness and no phase table. The general saturation guard is independently established with the separate finite width6 theorem in V342; the separate `d9-width6-three-saturated-equal-window-root-audit.md` checks all three rows and physical scopes specifically. Do not confuse it with equal but slack profiles, where conditional equality can coexist with unequal original predecessor sets or original same-pair non-half probabilities.

**Boundary of the result:** V342's full width6 exact guarded finite theorem is separate. The present paper fixed-order packet only applies to two lower-positive marks both with upper-positive cutoffs, and four lower-zero marks. Other cross-block combinations require their own original-weight comparison argument. Keep every real side-order block and its original count before averaging; no universal pure width-six conclusion is implied. These 21 rows must not be counted as native Fathi certificate occurrences.
