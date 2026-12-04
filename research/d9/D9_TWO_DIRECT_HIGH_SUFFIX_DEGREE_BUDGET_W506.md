# Degree budgets for actual high exterior suffixes in the paired two-successor bank

Let (P) be a finite poset whose incomparability graph has maximum degree at most nine. Its labelled ideal (Q={0,…,10}) has strict predecessor masks

```text
(0,0,1,1,7,7,23,39,119,503,503),
```
where bit (i) denotes mark (i). We use the original bank (2[2<1]+[5<4]) with target one. In a labelled linear extension (L) write

```text
ρ(L)=3((2[2<1]_L+[5<4]_L-1)).
```
Strict positivity of the sum of (ρ) over an actual conditional fibre gives the original strict inequality in that fibre.

The gate of an exterior point is its strict predecessor set within (Q), also written as a mask. Fix a literal linear extension (E) of the induced exterior poset. The results below are for the original extensions that induce this particular (E); all their weights are one. They apply to the original ambient poset whenever every actual (E) has one of the specified forms.

**Theorem.** The conditional sum of (ρ) is strictly positive in either case:

1. The initial exterior segment consists of one or more gates 31, and the remaining nonempty segment consists of gates in ({511,1023,1535,2047}).
2. The initial exterior segment consists of gates 31 or 95, with both present and 31 first, and the remaining nonempty segment consists of gates in ({511,1023,1535,2047}).

Write C(n,k) for a binomial coefficient. Here gate 31 requires precisely marks (0,1,2,3,4); gate 95 adds mark 6. Each of the four high gates requires precisely (0,…,8) and a specified subset of ({9,10}). There is no assertion about other exterior orders, other masks, or completeness for this pair of source references.

## Literal cuts and original multiplicities

Call ((4,5,6,7,8,9,10)) the body labels, without presupposing their order. After the five-prefix on (4,…,8), either terminal order of the two labelled marks (9,10) is possible inside (Q). Fix a genuine terminal order and the full, weakly increasing cut vector of the high exterior points: a cut is the number of body labels before that point. Let (t) be its first entry. Then (5 ≤ t ≤ 7). Whether a terminal order is allowed is determined by the actual gates and cuts: each demanded terminal must have body rank at most its demanding cut. For a permitted order, this decision is independent of the ordering of (4,…,8). A forbidden order contributes no words. Equal cut values never introduce a factorial: the labels in each cut keep their actual order in (E).

Let (s) be the body cut of the first medium exterior point. That point requires the four roots (0,1,2,3) and mark 4. All body labels require (0,1,2). Temporarily delete the roots and then restore them. In the three possible orders (012,021,102), mark 3 has respectively (s+3,s+3,s+2) actual placements, after 0 and before first exterior. Thus each fixed eligible labelled body and exterior cut vector has

```text
N_s=3s+8,     H_{21,s}=s+3,
```
so its original signed sum is (-3s-6) for (4<5) and (6s+18) for (5<4). This retains the true denominator (N_s) on the second comparison. In particular a short first cut can bias the favourable body mass.

## Case 1: all medium gates are 31

If the medium segment has length (a), mark 7 misses all (a) points and already has four incomparable marks in (Q); hence (a ≤ 5). The permissible first cut is (r_4 ≤ s ≤ t), where (r_i) is body rank. The remaining ordered medium points can be placed in

```text
W_s=C(a+t-s-1,a-1)
```
ways. There are five unfavourable five-prefixes starting with 4, and the four favourable prefixes have mark 4 at rank two (three prefixes) or rank three (one). The per-tail signed coefficients are therefore (R_1=-45, R_2=30, R_s=9s+42) for (s ≥ 3).

For fixed (a,t), normalise the test sum (Σ_s R_sW_s) by (W_1). The sole negative coefficient is the constant (-45); each positive weight ratio is a product of ((t-j)/(a+t-j-1)), decreasing in (a) and increasing in (t), for (1 ≤ j<s). New terms at greater (t) are positive. Thus the sign for (a ≤ 4) is verified by ((a,t)=(4,5)), with signed sum (114). At (a=5), the genuine sums at (t=5,6,7) are respectively (-588,546,3780). These are four sign-bearing arithmetic evaluations.

## Case 2: both 31 and 95 in the medium prefix

Let (a) count the points before the first true 95, and (b) the number of medium points from that first 95 onward. In the actual fixed (E), a later 31 already follows the first 95, so the effective cut constraints are those for (31^a95^b); this is not a modification of the ambient order. Mark 7 again gives (a+b ≤ 5). Let (v) be the first 95 cut. For each actual body order the exact conditions and multiplicity are

```text
r_4 ≤ s ≤ v ≤ t,     r_6 ≤ v,    
C(a+v-s-1,a-1)C(b+t-v-1,b-1).
```
The nine five-prefixes have ((r_4,r_6,[5<4])) equal to ((1,2,0),(1,3,0),(1,4,0),(2,3,1),(2,4,1),(3,4,1)) with respective multiplicities (2,2,1,2,1,1). For reproducibility, they are (45678,45687,45768,46578,46587,54678,54687,54768,57468). Multiplying each binomial product by the corresponding original root raw above and summing over (s,v) gives the following sign-bearing finite table, per actual terminal order and high cut vector.

| ((a,b)) | (t=5) | (t=6) | (t=7) |
|---|---:|---:|---:|
| (1,1) | 297 | 612 | 1032 |
| (1,2) | 279 | 891 | 1923 |
| (1,3) | 123 | 1014 | 2937 |
| (1,4) | −213 | 801 | 3738 |
| (2,1) | 339 | 999 | 2079 |
| (2,2) | 141 | 1140 | 3219 |
| (2,3) | −309 | 831 | 4050 |
| (3,1) | 129 | 1149 | 3249 |
| (3,2) | −426 | 723 | 3972 |
| (4,1) | −528 | 606 | 3840 |

## Paying the early high cuts by actual degree

In either case, a negative vector is possible only at (t=5) and with exactly five medium exterior points. Fix one literal terminal orientation and call its later terminal (z) (body rank 7). Inside (Q), (z) is incomparable with 3 and with the other terminal. It also misses all five medium points. Any high point placed before (z) must be incomparable with it: it cannot be a successor of (z), and cannot be a predecessor of a mark because (Q) is an ideal. Hence at most two high cuts are below seven. A vector starting at five can therefore have only one of the forms with first entry 5, second entry 5, 6 or 7 if present, and all later entries 7. The gate restrictions may remove some; there are at most three actual negative vectors.

The all-7 vector is always lawful for this same (E) and same terminal orientation. Its signed stock is (3780) in the all-31 exception and at least (3738) in the mixed exception. It covers the corresponding total debt of at most `3×588` or `3×528`. All (t=6) raw sums are independently positive. This payment is entirely within the original fixed exterior order and the same labelled terminal orientation. Summing actual disjoint raw masses proves the theorem.

## Two reproducible physical controls

Append the exterior predecessor masks below to the displayed (Q), in order. They are transitively closed and make the exterior a chain. Both parents have width three: use the marked chains ((0,2,4,6,8,9)) and ((1,5,7,10)), together with 3 followed by the exterior chain; the antichain ({1,2,3}) attains three. Computing the incomparable degrees directly from the masks gives maximum nine.

| Exterior predecessor masks | (N) | Hits (2<1) | Hits (5<4) | (Σρ) |
|---|---:|---:|---:|---:|
| (31,2079,6175,14367,30751,63999,129535) | 257824 | 91966 | 75964 | 6216 |
| (31,2079,6175,14367,30815,63999,129535) | 251296 | 89614 | 74380 | 6936 |

To reproduce these controls, start a count of one at the empty ideal. For each legal next label, add the predecessor state's count and directional totals to the new ideal; also add the count to a directional total when its desired first label is inserted and its second label is still absent. At the final ideal evaluate (3(2H_{21}+H_{54}-N)). The controls are not used for the sign proof.
