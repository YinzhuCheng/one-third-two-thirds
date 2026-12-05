# Complete analytical replacement for native original mode-0 row cae43809

**Result.** For the actual marked ideal Q=(0,0,1,1,3,7,23,55,183), keep Δ≤9 and require that each outside element truly has marked predecessor 0 and at least one of 1,2,3. For every genuine complete exterior order E, the sum over all its original labelled completions of the unchanged score
`−23+12[2<1]+24[3<2]+24[4<3]+9[7<6]`
is positive. Summing the genuine E gives positivity of the original score in the whole parent. This replaces the sign-bearing exterior cutoff-profile recursion of [the complete W520 fallback](https://github.com/YinzhuCheng/one-third-two-thirds/blob/c17a8181bcf4d921c6fbdb30233bd9ef9f81c27c/research/d9/D9_TWO_DIRECT_CAE43809_COMPLETE_ORIGINAL_WEIGHT_W520.md) with proof by structural gates, fixed original prefix moments, and uniform endpoint inequalities. Some exact finite arithmetic for fixed marked coefficients survives; the proof requires no changing-cutoff profile sign sweep. The original computational fallback remains intact for audit.

**Original source.** [Previously checked v22 source binding](https://github.com/YinzhuCheng/one-third-two-thirds/blob/dcae9686721dc67d2480c7ac0a935c4da58ed3f3/research/d9/D9_TWO_DIRECT_CAE43809_ORIGINAL_WEIGHT_CROSSWALK_W520.md): independent marked-3-first stage-zero record 362, row 0, mode 0, exact reference `012345678`, no exhausted fixed pivot, SHA key `cae43809347d12f0eebdb995d6bd89a309babcfe35ae6a602cdf6f2f57c0f349`. This is one original row, not author130 with the same masks, and no new source-ledger record. The original a-majority predicate is an ambient entry condition, not conditioning original completions on a first. The new proof uses only the stated actual geometric hypotheses.

## Every actual first literal, plus the empty exterior

A first literal is the exact strict marked predecessor ideal of the first outside element in its actual E. Down-set closure and the stated source support rule yield these disjoint cases, exhausting the 27 nonempty first keys:
| Actual first literal | Number | Proof |
|---|---:|---|
| 19,23,27,31,55,63,87,95,119,127,183,191,247,255,439,447,503,511 | 18 | [first truly requires 4; split its true 3 requirement](https://github.com/YinzhuCheng/one-third-two-thirds/blob/4653b2ebd07d403ed2eb355e6ba47462dedb906a/research/d9/D9_TWO_DIRECT_CAE43809_ALL_FIRST_TESTS4_COMPLEMENT.md) |
| 9,11 | 2 | [true three-slot envelope](https://github.com/YinzhuCheng/one-third-two-thirds/blob/4a8c1719673292100046dfe4399c7df54c580763/research/d9/D9_TWO_DIRECT_CAE43809_FIRST9_11_TRUE_THREE_GAP_ENVELOPE.md) |
| 13,15 | 2 | [actual shared 5 deadline and 6/8 tie](https://github.com/YinzhuCheng/one-third-two-thirds/blob/39f40aba5a060913b2f3114a8e23c7c56a5bcd51/research/d9/D9_TWO_DIRECT_CAE43809_FIRST13_15_TRUE_8_TIE.md) |
| 39 | 1 | [two restored labels in a real common tape](https://github.com/YinzhuCheng/one-third-two-thirds/blob/b76a4ae6b0650d445e4899d758b16068ed960560/research/d9/D9_TWO_DIRECT_CAE43809_FIRST39_TRUE_TWO_RESTORES.md) |
| 47 | 1 | [true gap reserve](https://github.com/YinzhuCheng/one-third-two-thirds/blob/a0baa161f923872a9890169a9b75f75866527a75/research/d9/D9_TWO_DIRECT_CAE43809_FIRST47_TRUE_GAP_RESERVE.md) |
| 3,5,7 | 3 | exact refinement below |

Empty E is separate: 221 original marked words, raw +1295. Keeping one exact ideal per first-literal category is a bookkeeping choice, not a separate source certificate. Source-literal enumeration and admission were independently audited.

## Exhaustive refinement of literal first3/5/7

If there is no actual outsider waiting for mark 3, its internal incomparable degree 7 implies at most two outside elements in the whole actual E. [The fixed earlier-cut kernel](https://github.com/YinzhuCheng/one-third-two-thirds/blob/850dd471e1e49bf21aca38160a6404d851b9067d/research/d9/D9_TWO_DIRECT_CAE43809_FIRST3_5_7_NO_3_TESTER_FIXED_KERNEL.md) covers every such order without scanning candidate second supports.

Otherwise let F be the actual first tester of mark 3. The same degree budget forces h, the number of older actual exterior labels, to be 1 or 2. Let G be the union of actual marked predecessor sets through F; not necessarily F's own literal support. By true ideal closure the exact possibilities for each h are:
- first3: 11,15,27,31,47,63,95,127,191,255,447,511;
- first5: 13,15,31,47,63,95,127,191,255,447,511;
- first7: 15,31,47,63,95,127,191,255,447,511.

Indeed G contains the first true requirements and mark3, and is a marked ideal. These possible marked unions can be realized as nested literal chains by repeating the first support h times then adjoining G, with physical Δ≤9. This last realization is not a claim about each particular example satisfying a separate ambient majority predicate.

| Cumulative G before crossing the real F | Exact coverage |
|---|---|
| 63,127,191,255,447,511 | [both 4 and 5 already tested, h=1 and 2](https://github.com/YinzhuCheng/one-third-two-thirds/blob/79e8c3cf61b7465cf73c1507c19f22e61a515c1f/research/d9/D9_TWO_DIRECT_CAE43809_FIRST3_5_7_ACTUAL_3_CUT_TESTS_4_5.md) |
| 27,31,95 | [4 already tested but not 5, h=1 and 2](https://github.com/YinzhuCheng/one-third-two-thirds/blob/5e4eacdfe30b1ff4e9a06d400200fd4e2e352ad5/research/d9/D9_TWO_DIRECT_CAE43809_FIRST3_5_7_ACTUAL_3_CUT_REQUIRE4_NOT5.md) |
| 47 | [5 already tested but not 4, h=1 and 2](https://github.com/YinzhuCheng/one-third-two-thirds/blob/8e404cbfe01d77ecd9576adc9dc00f327cd29b60/research/d9/D9_TWO_DIRECT_CAE43809_FIRST3_5_7_ACTUAL_3_CUT_G47.md) |
| 11 | [actual first3, h=1 and 2](https://github.com/YinzhuCheng/one-third-two-thirds/blob/3dccef7802aeb13aa867e3a624cf04ee14bf5dfb/research/d9/D9_TWO_DIRECT_CAE43809_FIRST3_5_7_ACTUAL_3_CUT_G11.md) |
| 13 | actual first5: [F second](https://github.com/YinzhuCheng/one-third-two-thirds/blob/c215bc9ef115ccf0079b5b874d32d9c3333ca387/research/d9/D9_TWO_DIRECT_CAE43809_G13_TRUE_3_TESTER_SECOND.md) and [F third](https://github.com/YinzhuCheng/one-third-two-thirds/blob/8c5c0d050dc89d15b702dddb8d747d0c441e805c/research/d9/D9_TWO_DIRECT_CAE43809_G13_TRUE_3_TESTER_THIRD.md) |
| 15 | [F second, including the original thin +344 direction](https://github.com/YinzhuCheng/one-third-two-thirds/blob/dcf2d97690733c1ca617bc27ab1da32988de9b8b/research/d9/D9_TWO_DIRECT_CAE43809_FIRST3_5_7_G15_TRUE_3_TESTER_SECOND.md) and [F third](https://github.com/YinzhuCheng/one-third-two-thirds/blob/88770fbac08728581ac4c07053e6773f07997af6/research/d9/D9_TWO_DIRECT_CAE43809_G15_TRUE_3_TESTER_THIRD.md) |

The preceding refinements have empty residual anti-join against the three first-literal lists for both h values. Each proof uses the same true exterior order and original word weights; no equal weighting of actual E or newly imposed exterior comparison is used. They were independently checked including physical signed controls. In the final G13/F-second proof the four scalar a endpoint values can also be omitted: its appended uniform Bernstein argument certifies the full interval. For original comparison weights 4,8,8,3 the asserted positivity is exactly the weighted sum of backward comparison probabilities exceeding 23/3, contrary to all four being below 1/3. This whole-row upgrade covers 27/27 legal nonempty first supports and the separate empty E, not the entire two-direct branch or all D9.
