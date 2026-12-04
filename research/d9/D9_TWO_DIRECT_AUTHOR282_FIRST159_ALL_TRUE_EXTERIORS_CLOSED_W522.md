# Node 282, first gate 159: an all-exterior original-weight proof

Use the original marked ideal (Q=(0,0,1,1,7,7,23,23,39,119)), the true exhaustion of marks 0 and 1, maximum incomparable degree 9, and weight (-7+9[4<3]+12[6<7]) per original extension. The first exterior label has exact marked predecessor mask 159, i.e. demands 0,1,2,3,4,7. **For every genuine fixed exterior order, the signed sum over the original uniform-extension fibre is at least 1094.** No restriction on later masks, or requirement of a literal 511 or full gate, is imposed.

## True slots and the shared first-191 sum

After the first exterior label, let (D,A,B,C) be the counts of actual later labels before the first one testing mark 5,6,8,9 respectively, including all remaining labels in a count when that mark is never tested. All are nonnegative. Since (6<9) and (5<8,9), we have (A ≤  C) and (D ≤ min(B,C)). Marks 6,8,9 have internal incomparable degrees 4,5,3 and each misses the first exterior label. Because (Q) is an ideal, every earlier untesting label is incomparable with the mark. Hence (A ≤ min(4,C), B ≤ 3, C ≤ 5).

For a literal residual string (s), let Ψ(s) count weakly increasing, nonnegative integer slots, bounded by (D,A,B,C) at the corresponding marks. A slot is the count of later exterior labels before the mark. This gives a bijection for each fixed true exterior order, including equal slots: the order of the marked string and the original order of exterior labels are both retained. This also handles an empty later exterior and a mark never tested; no synthetic exterior is required. Ties and forced suffix labels do not produce extra multiplicity.

Remove mark 3 and split the reduced body on the first label. At cutoff (j) in the body on marks 4–9, the three backbones 012, 021, 102 have (j+3,j+3,j+2) restoration sites for 3, and each has (j+1-r_4) sites with (4<3), where (r_4) is the one-based body rank. Thus the raw contribution per body is (42j+67-27r_4) if (6<7), and (6j-29-27r_4) otherwise.

The true marked dependencies include (4<6,7), (5<8), and (4,5,6<9). This makes the shared sector precisely the one containing mark 5 by the first cutoff, with signed sum (F_{191}(A,B,C)) as in the [first-191 proof](https://github.com/YinzhuCheng/one-third-two-thirds/blob/da570cc09852c0c2eaf52376162797ad5f097415/research/d9/D9_TWO_DIRECT_AUTHOR282_FIRST191_ALL_TRUE_EXTERIORS_CLOSED_W522.md). This is reuse of a polynomial on the same numerical cap box, not reuse of an exterior relation or any conditioning on which root comes first.

* For (j=2), the extra prefix is 47 with signed coefficient −44. The true remaining orders are 5689, 5698, 5869, 6589, 6598 (5 before 8 and 9, and 6 before 9).
* For (j=3), the extra prefixes are 467 and 476, with signed coefficients +166 and −38. Both have the same residual orders 589 and 598.
* For (j ≥ 4), no first cutoff missing 5 is possible: the only eligible body marks while 5 is absent are 4,6,7.

The full score is therefore exactly
```text
F_{159}=F_{191}+128(Ψ(589)+Ψ(598))
 -44(Ψ(5689)+Ψ(5698)+Ψ(5869)+Ψ(6589)+Ψ(6598)).
```

## Uniform sign, without a profile sign table

The first-191 polynomial has the increasing lower envelope
```text
E(C)=6826+1970(C+1)+1565+509(C+2)-441,Ψ(69)|_{A=min(4,C)}.
```
It comes from enlarging the nonpositive (A)-terms, then reducing (B) to zero, justified by a one-step increase of at least (1228-196C>0). In particular (E(0)=10938, E(3)=14406, E(5)=14954). The two positive correction terms may be discarded.

For (C ≤ 3) all caps are at most 3; the sum of the five negative counts is at most (5 × binom(7,4)=175). The score is at least (10938-44 × 175=3238).

At (C=4), bound negative counts by the maximal caps ((D,A,B,C)=(3,4,3,4)). At (C=5) the analogous maximal caps are ((3,4,3,5)). For 5689 and 6589 the effective caps (taking rightward minima of literal caps) are ((3,3,3,C)), giving Σ over (t=0,1,2,3) of binom(t+2,2)(C-t+1), i.e. (20C-25). For 5698 and 6598 all effective caps are 3, giving 35 each. For 5869 the first kind gains the terms with third slot 4, an additional (10(C-3)). Thus the five counts sum to at most (70C-35). At (C=4) the score is at least (14406-44 × 245=3626); at (C=5) it is at least (14954-44 × 315=1094).

The first-cut coefficients, reuse of the old envelope, and the treatment of untested marks were independently reviewed. Independent exact arithmetic checks used only as diagnostics: retaining all true marked words and all ordered exterior labels reproduced the polynomial on the 185 admissible cap tuples. On the physical ((159,1023)) tape, ((N,H_{43},H_{67})=(2484,1470,1261)), score 10974. At maximal caps a physical tape is ((159,159,159,159,447,511,1023)), with ((23650,12192,5960)), score 15698. The uniform proof above does not depend on these checks.

This signs one exact leading gate in the original author row. Together with the existing first-191 and first-447 results it gives three covered leading gates, not all of node 282 and not a new independent proof-ledger entry.
