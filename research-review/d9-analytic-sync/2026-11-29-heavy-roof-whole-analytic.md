# D9 analytic milestone: three heavyweight roof certificates

Three existing strict entries now have complete analytic replacements. The audited pure count increases from 2,024 to **2,027**, while the strict index remains **3,466 / 3,469**. The other three records are separately accounted for by equality witnesses. This is progress on the original two-successor certificate branch, not a pure proof of all D9.

The entries are bbead87c3b713e3d540868ae38a78f5a0054d16856cc60699602b8af34438e58, 519a38e6c814ce526e56d0fa5dbb3203885220c9cf58e681255fce24b408fe6c, and 9cc31fc8f43b541b3565292daf6aaeb013e4703a645a189136da4e73249611df. Their terminal score has weight 2 on the first comparison and 1 on the second.

For a fixed exterior, count literal terminal slots starting at the later of the two gate ranks. The weighted terminal mean is worst when the comparison path follows longest, middle, shortest. Keep one actual middle-window length across every gate rank. Use the initial-gate reserve only once. With terminal deficit δ relative to 3/2, put L=1/2+3δ. For positive gate rank q and L≤27/11 the gross debit is bounded by
```text
L [9 binom(q+2,3) + 3 binom(q+2,4)]
+ 3 binom(q+1,2) (8L−9)_+
+ q (11L−12)_+
+ q(q+1)(q+3)(L−3/2)_+ .
```
Here the first term is strict misordering of the comparison roots, the next two terms are the only potentially costly initial tied-root types, and the last term comes from counting tied positive root ranks and applying a same-rank swap injection. Counting these mechanisms replaces the earlier sign-bearing finite head tables.

Shortest literal length one has no delayed gate; length two is a two-block insertion argument. Lengths three through five reduce the joint liability to K−Jx−W/x with the same medium window x, bounded by AM–GM. Length six uses monotonicity and a direct bound; length seven has equal caps, where a Vandermonde convolution sums the liability. The positive-pivot branch forces both gates initial. These scopes cover every original exterior for each of the three terminal orientations. No sign-bearing computation or summing over different exterior orders is used.

Other results in this round are scoped and do not change whole-entry counts: an initial-pair sector for c13, a triangle/rectangle donor criterion for 8f9e, a pointwise loss-witness clipping rule for 42052d, last-two-rank pooling for 7d0c8b, and a concave endpoint bound for 9693b1b8.
