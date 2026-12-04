# D9 author node 559: first 31, arbitrary second and third, full-body tail

Use the complete original node-559 comparison weights
`-7+12[2<1]+6[5<4]+3[8<7]`
on Q=(0,0,1,1,7,7,23,39,119,503,503). The real exterior support must contain 0, 1 and 3 as in the [original full-law scope](D9_TWO_DIRECT_AUTHOR559_EXHAUSTED_B_COMPLETE_ORIGINAL_W521.md). Fix any actual exterior order starting with literal 31, followed by any actual second and third from the 15 eligible supports. All subsequent actual labels, if any, must have one of the full-body/terminal supports 511, 1023, 1535, 2047. The arguments hold separately for each literal order of 9 and 10 and each actual later cutoff vector. These are sign bounds using small finite weighted word arithmetic, not a claim about unrestricted fourth gates or arithmetic-free full node559 replacement.

## Original cuts and weights

The genuine orders of labels 4–8 are
`45678,45687,45768,46578,46587,54678,54687,54768,57468`.
Append the true orientation of terminals 9,10. Fix every actual cut of the outer labels following the first three, and write D for the first such cut in the body followed by terminals; D≥5, or take D=7 if there is no later label. For a body w, let r4 be the rank of 4. The three true exterior cuts j,d,c meet r4≤j≤d≤c≤D. The literal second/third masks must be subsets of the original marked prefix at d/c, respectively, including any actual terminal they test. The first gate requires roots 0,1,2,3 and mark 4; the 012,021,102 root backbones admit j+3,j+3,j+2 real slots for mark 3, of which exactly j+3 give 2<1. At the exact j,d,c the original contribution is

`12(j+3)+(6[5<4]+3[8<7]-7)(3j+8)`.

Each labeled exterior cut list, including a tie at a cut, appears once. No symmetry averaging across literal terminal orders, exterior labels, or different later vectors is used.

## Uniform sign for all choices

The following small calculation uses exactly the nine marked body words. For nonfull second masks the only possible negative early-column contributions are bounded by the listed combined liability; the same fixed vector's column c=5 supplies the stated stock whenever there is an early liability. If the third is terminal-testing, it cannot permit any of these early columns and admits only genuinely positive late columns.

| Exact second masks | Max total early debt | Common c=5 stock | Uniform lower bound where a genuine vector is nonempty |
| --- | ---: | ---: | ---: |
| 11,15,31 | 350 | 801 | 451 |
| 47,63 | 188 | 939 | 751 |
| 95 | 255 | 784 | 529 |
| 127 | 188 | 843 | 655 |
| 175,191 | 19 | 444 | 425 |
| 255 | 61 | 402 | 341 |
| 383 | 0 | 813 | 813 |
| 511 | 0 | 463 | 463 |
| 1023,1535 | 0 | not always legal | 655 |
| 2047 | 0 | not legal | 865 |

The first four rows were obtained separately in the [inherited-second](D9_TWO_DIRECT_AUTHOR559_FIRST31_INHERITED_SECOND_ARBITRARY_THIRD_W520.md), [rank-five second](D9_TWO_DIRECT_AUTHOR559_FIRST31_47OR63_ARBITRARY_THIRD_W520.md), and [rank-six second](D9_TWO_DIRECT_AUTHOR559_FIRST31_95OR127_ARBITRARY_THIRD_W520.md) calculations. For 175/191, rank 7 forces 5; the sole c=4 negative contribution is −19. A genuine third requiring 6 can remove the c=3 positive row without altering the c=5 donor. For 255 and 383, the only c=4 options are d=4. They select complementary prefix sets {4,5,6,7} and {4,5,6,8}, with original raw −61 and +350 respectively. The third can reject the whole corresponding c=4 contribution if it genuinely requires the missing mark; it never forces a negative patch in the 383 class. All c≥5 nonterminal tests are automatically met, and the subsequent increments are +655 and +865. The full-body second masks instead force d≥5, impose a precise actual terminal cutoff if named, and the sum over j at fixed d is already positive (+463/+655/+865 for d=5,6,7); any legal c with the real third test then preserves that positive group.

Independent replay: form the nine true body words from Q; for each of the 15×15 literal mask pairs, each terminal orientation and each D=5,6,7, loop weak cuts j,d,c with the exact mask checks above, skip truly empty vectors, and sum the original raw. It reproduces the quoted uniform lower bounds. Physical Δ9 width-5 examples with actual closed appends (31,175,255), (31,255,15), and (31,383,191) distinguish loss of positive c=3, survival of the −61 debt, and loss of positive c=4, respectively. No change in any original source count.
