# D9 two-successor: the complete physical gate alphabet of the marked ideal

**Theorem.** Let a finite poset of width 4 or 5 and maximum incomparability degree at most 9 have the actual labelled order ideal Q on 0 through 10 with closed predecessor masks
`(0,0,1,1,7,7,23,39,119,503,503)`.
For every genuine order of the exterior, the original signed word total
`6 H(2<1) + 3 H(5<4) - 3 N`
is strictly positive. Here (N) counts original labelled linear extensions conditioned on that actual exterior order. For the proof we may fix, in addition, either actual order of the two terminal labels 9 and 10, and obtain strict positivity on each such conditional family.

There is no exterior-gate alphabet hypothesis left for this marked ideal. This is a theorem for this exact labelled Q and score, not for all marked ideals or for all of D9. It uses finite coefficient checks on short rank profiles, not a census of original certificate rows.

## 1. All physically possible exterior supports

Mark 3 has exactly nine marked incomparables; its only comparable marked point other than itself is its actual predecessor 0. As Q is an ideal, no exterior label is below 3. The degree bound therefore forces every exterior label to have 3, and hence 0, as predecessors. A genuine strict marked predecessor set is closed in Q. Listing closed sets containing 3 gives precisely the following seventeen masks:
`9,11,13,15,31,47,63,95,127,175,191,255,383,511,1023,1535,2047`.

The standard thirteen nonterminal masks other than 9 are treated in the [cumulative-requirement proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/32e301b8d2c765836ecdc7b1416b5061bf78ca51/research/d9/D9_TWO_DIRECT_FULL_THIRTEEN_LITERAL_GATE_ALPHABET_W517.md). That proof keeps every real labelled exterior position and true cut. In particular, when no terminal masks have yet occurred, a later gate that adds no marked requirement cannot change the conditioned word set.

## 2. Strip only an actually forced terminal suffix

Fix the actual exterior order E and the genuine terminal order, and call the earlier terminal (T_1) and the later one (T_2). A literal gate requiring (T_2) also requires the whole of Q in this conditional family: it explicitly requires root 3, and (T_1<T_2) is already satisfied in the chosen terminal orientation. All its later exterior labels in E also occur after every marked point. From the first such gate onwards, remove the whole exterior suffix. It can be uniquely restored in its fixed real order after all marks. This correspondence is one-to-one and preserves all actual comparison counts. Removing only the gate and ignoring the forced-after-Q requirement on later exterior labels would not have this property.

Every retained exterior label misses (T_2), which has exactly two marked incomparables (3 and the other terminal). Hence the original degree bounds the retained exterior length by 7. Gates requiring only (T_1) may remain and may repeat; each is an effective B at its exact cut with the extra whole-packet constraint that its cut is at least 6. At smaller cuts it has no original words; at cuts 6 or 7 it has no effect on the internal order of the five early body marks. This retains the original score, the original budget for marks missing 7, and every all-7 donor. It also retains the two short-C donors in the thirteen-mask proof: a real terminal gate cannot be in a source run tied at cut 4, and its valid cut 6 or 7 is not moved.

This reduces the problem to retained real exterior length at most 7, the nonterminal masks and the stated whole-packet cutoff restrictions. Reinsert the actual suffix at the end of the proof.

## 3. The initial chain of literal 9

A literal 9 waits for exactly 0,3 among Q. It already misses nine marked points, so it is genuinely comparable with every exterior point. The literal 9 labels therefore form a true chain that precedes all other exterior labels: a gate with a larger marked predecessor set cannot lie below a literal 9. Thus, if present, the literal 9 labels form an initial run in E. If absent, apply the thirteen-mask sign proof with the valid terminal filters of §2.

Suppose there are (m\ge1) initial literal 9 labels and then (k) consecutive literal 11 labels before the first gate requiring 2 (or before the body cutoff being considered). Let (h\ge m+k) be the number of true low labels before the first active requirement increment, or before the anchor if there is no active increment. With an active increment use its body cut (j); otherwise take (j=d), the true anchor cut or 7 when absent. The body orders and their active rank tests are unchanged from the thirteen-mask proof.

Among the (h) weak low cuts up to (j), let (z) be the initial number at cut zero. If (z=0), both scored roots are early. There are
({j+h-1\choose h}) tuples and the sum of their first cuts is that number plus ({j+h-1\choose h+1}). Apply the ordinary original root scores from the thirteen-mask proof with these sums.

If (z>0), put
[
 \ell_1=\min(m,z),\qquad
 \ell_2=\ell_1+\min(k,\max(0,z-m)).
]
These are true late-gap counts for roots 1 and 2 if the first non-9 is 11. If the first non-9 is 13, the formula with (k=0) retains the equal-cut part only; each additional word where 1 is still late after a true 13 is favorable, since 2 is then already before 1. Other first non-9 gates force both roots. The factor for (z<h) is ({j+h-z-1\choose h-z}); the all-zero tuple has factor 1, including (j=0).

For these actual zero-cut root lifts, early 0,3 are forced. With 1,2 both early there are 8 words and 3 hits of 2<1. With only 1 late, there are (2\ell_1) additional words, all hits; with only 2 late there are (3\ell_2) words, no hits. These are counts of true placements after the first gate, so 2 still follows its genuine predecessor 0. With both late, count the two legal orders when they share a gap. Altogether the root totals are
[
 N_0=8+2\ell_1+3\ell_2+\ell_1\ell_2+\min(\ell_1,\ell_2),\qquad
 H_0=3+2\ell_1+\sum_{r=1}^{\ell_2}\max(0,\ell_1-r+1).
]
The per-body coefficient is (6H_0-3N_0) when adverse, (6H_0) when favorable. This is an exact count on the retained root lifts, and a lower bound when additional favorable late-1 lifts were dropped after a true 13. No doubtful (203) order was counted: mark 2 requires 0.

## 4. The continuation uses the same donor

Use these literal-9 root coefficients in the 42 active-increment patterns of the thirteen-mask proof. The genuine low-slot binomials between active cuts and its nine possible body words are unchanged. Every literal 9 truly misses 7 and both terminals, so none of the degree budgets has been relaxed. In a fixed real E and terminal orientation, the true all-7 suffix packet satisfies all retained terminal tests. A suffix packet beginning at (d<7) has at most ({7-d+r-1\choose r-1}) inverse possibilities at that cutoff, where (r=7-t) is the original bound on the number of suffix labels after (t) pre-anchor exterior points.

The companion recurrence gives 1224 medium profiles, 668 C profiles, and 722 no-anchor profiles at maximal (t=7) for the new case. The least all-7 stock remaining after paying all possible genuine liabilities is +645 for medium profiles and +645 for C profiles; the no-anchor minimum at (t=7) is +28,809. These checks use exact integer cut coefficients, not an enumeration of all original words for all parents. In these new profiles no additional short-C donor is needed. In the old profiles, the two short-C exceptions remain valid by §2.

Every retained conditional total is therefore strictly positive. Reinserting the uniquely forced exterior suffix preserves it. This proves the theorem on the original actual E.

## Two original checks

* In a genuine poset with appended closed masks `(9,2059,6527,6335)`, an actual initial (9,11,C,A) order with the two low cuts zero and (C,A=(4,5)), terminal order (9<10), has 57 words and raw −6. A per-cut positivity claim would be false.
* Appending the true closed masks `(9,2079,7679,2143,23551,65535)` gives a width-four, degree-nine parent and true exterior tape `9,31,1535,95,1023,2047`. The two actual terminal orders give original totals (N=5085), raw (+2295) and (N=12465), raw (+5595). The first projection retains the first two exterior labels, the second retains the first four, with exact equality of the original hit counts. This replays both the literal-9 and terminal reductions on one physical example.

All comparisons throughout keep their original weights. The theorem says nothing about the other labelled ideals that still occur in D9.

