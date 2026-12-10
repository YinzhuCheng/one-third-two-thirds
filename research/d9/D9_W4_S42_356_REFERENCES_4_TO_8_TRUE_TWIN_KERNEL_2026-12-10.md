# Width four, §4.2 source node #356, references 4–8

Source-local analytic replacement, not an outer reduction of all width four. Keep the native nine-point core predecessor masks (0,0,1,1,2,7,15,39,39), the real canonical gate min(h4,h5,h6)=0, and caps (0,6,6,3,2,6,5,5,5). Mode 0 throughout. Here h_i counts the number of exterior letters that can precede i before its first real successor in the fixed exterior word, not an arbitrary mark ordering.

| Reference | Paid native directions | Score | Certified minimum |
|---|---|---|---:|
| 4 | 53,45,74,68,87 | 3Σ−5N | 824 |
| 5 | 32,43,54 (identical to ref. 2 on every complete word) | 3Σ−3N | 492 |
| 6 | 48 | 3N48−N | 506 |
| 7 | 45,64,86,78 | 3Σ−4N | 259 |
| 8 | 48 (identical to ref. 6 on every complete word) | 3N48−N | 506 |

The duplicates have been independently re-decoded from the native missing pairs and do not count as new mechanisms. Each direction is opposite to its order in the original reference.

## Shared exact seven-label kernel

Place the seven active labels 0–6 on their true exterior slots and use an actual legal active order. The actual labels 7 and 8 both release immediately after 5. In this same active word let the allowed insertion gaps be prefixes of respective lengths m,n, and let a=min(m,n). Then Z=mn+a. For an active point i write L_i for the number of post-release gaps strictly before i. The needed exact comparisons are:
```
N74 = min(m,L4)n + min(a,L4)
N68 = m(n−L6)_+ + (a−L6)_+
N48 = m(n−L4)_+ + (a−L4)_+
N87 = a(m+1)−a(a+1)/2
N86 = Z−N68,  N78 = Z−N87.
```
The extra term at equal gaps retains the two true same-gap orders. Do not sort m and n: the directed score still names the twin. Add the active (fixed-word) comparisons once using Z. After weighting, each seven-point coefficient is an exact integer of the same original fiber, not the sum of independent edge bounds.

To reproduce the local envelope: enumerate the 87 linear extensions w of the seven-point active core by inserting an eligible minimum. For each w, assign weakly increasing exterior slots g_i along w, respecting the caps and with at least one of g4,g5,g6 zero. For the 431 distinct active-slot signatures keep the 36 pairs of true ordered twin deadlines in 0…5. With r_i=g_i+pos_w(i) in zero-based rank, the gap count at deadline T is zero if T<g5, otherwise T+#{active i:g_i≤T}−r_5. Use m=b(h7), n=b(h8), L_i=(r_i−r_5)_+. Sum the shared active coefficients over prefix cutoff coordinates. An independent alternate check over 4,641 monotone capped effective hats (no external poset scan) gives the following minima for refs. 4,6,7: h4=0: 824,706,259; h5=0: 824,506,259; h6=0: 824,506,259. The original seven-active prefix and true named equations are the reusable finite proof.

## Negative layers and paper replacements

- Ref. 4 is sharp on the bare node (N,53,45,74,68,87)=(668,252,248,210,344,334). A D9 exterior chain E1<…<E5 with 3,4,7<E1 and 8<E3 gives score 928, including a genuine negative slot layer −93. Keeping 7 and 8 named and moving 6 early gives a +198 donor layer.
- Ref. 6 admits a paper good-cutoff branch: if h4≤h8 every 8<4 word can exchange those labels legally. On the all-early core there are 248 more positive words without reverse preimages; N≥668 gives score ≥706. The three remaining cutoff pairs (h4,h8)=(1,0),(2,0),(2,1) use the small common finite kernel. A genuine width-four D9 sharp example has E1<E2 both above 6,7,8 and incomparable to 4; (N,N48)=(868,458), score 506. Its late layers contribute −100 each. On each of the 100 same named early skeletons, putting 4 immediately before 5 gives +2 and pays the two −1 late copies without reusing a donor.
- Ref. 7: all-early active scores at true deadlines a=h7+1,b=h8+1 are the following closed two-branch quadratic, of minimum 259 at (6,2):
```
a>=b: (39−105b)a+(261/2)b(b+1)−9b+520
a<=b: (156a+96)b+195a−(261/2)a(a+1)+520.
```
The h6=0 arm permits a signed same-slot payment; the other arms still rely on the common finite envelope. A physical sharp D9 example adds E1<…<E5, with all 0…6 below E1, 8<E2, and 7 incomparable to the whole external chain. Exactly (N,45,64,86,78)=(2306,1088,742,724,607); score 259 and degree 7 (incomparability count) equals 9. A genuine −105 layer at 7@2,8@1 is payable on disjoint early skeletons by moving 7 early while holding the real slot of 8 fixed; the whole donor layer is +252 and is not assumed to pay every late source.

This leaves refs. 9–11 for this particular source node. Other nodes and the original-width coverage remain separate.
