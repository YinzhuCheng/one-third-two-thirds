# Width six: transfer true 02 to 03 for right-only mixed windows

Fix genuine \(C=03,X=20,Y=30\) and three named right-only mixed windows among \(11,12,13\), with full D9 capacity. Fix one original labeled directed path with weights \(5,6,6,6,5\). We prove positive reserve for all its true cuts and the physical dual, with no change of real path by exterior order.

The old comparison with \(C=02\) added a compulsory \(L_4<U_3\). Here the real upper end is \(U_4\), so only \(L_4<U_4\) follows; \(X=20\) still forces \(L_2<U_1\). There are ten outer tape orders:
`LLLLUUUU`, `LLLULUUU`, `LLLUULUU`, `LLLUUULU`, `LLULLUUU`, `LLULULUU`, `LLULUULU`, `LLUULLUU`, `LLUULULU`, `LLUUULLU`.
The effective cuts are \(2\le q_1\le q_2\le q_3\le q_4=4\). In every retained tape use the true slot interval from the position of \(L_{4-a}\) to one before \(U_{b+1}\). In particular the extra \(03\) slot 7 can tie a real \(13\) slot, and on newly admitted tapes the right shell need not be a single slot. D9 right-bearing capacity at most two forces an actual \(11\). Its true empty interval discards a tape only when it actually occurs. Seven tapes can have mass for this family.

## Price and structural repair

Use the same exact factorial mass and fixed-path price as [the 02/20/30 proof](./D9_W6_TRUE_02_20_30_SIX_CUTS_2026-12-11.md): \(d_i=(M_{iC}+M_{iX}+M_{iY})/3\); the true endpoint potential has coefficients \(5,1,-1,-5\); for \(3E\) use the second-maximum row price with the premium paid only once per actual column, or its transpose. Define the reserve for any true block as \(28Z-P_3-6R_3\) with the same path and one common signed matrix across all retained tapes. The moment arithmetic is the actual interval insertion formula, preserving equal-slot factorials. These row/column bounds include a zero-price missing edge, not an extra counted edge.

Let \(B=I_{11}, R=I_{12}\setminus I_{11}, T=I_{13}\setminus I_{12}\), separately in each actual tape. One label stays an actual \(11\). If the other names are at most \(12\), the feasible atoms have \(0,1,2\) right shifts, bounded by \(B^3,\ B^2R\) twice, and \(BRR\) once. If there is an actual \(13\), it is unique. Use \(B^3\) and the two \(13\)-alone shifts \(B^2R,B^2T\). If an actual \(12\) also occurs, add exactly ONE block \(B,R,I_{13}\) with the last label on its whole actual interval, BEFORE taking any endpoint or row/column price. This combines the states where 12 is right and 13 is central, on its own right shell, or on its farther shell, without repeating a charge. All candidate whole paths are the same putative path within all those blocks.

The following exact integer coefficient table gives the five block reserves from these actual intervals. Last two columns simultaneously cover the case with no \(13\) and the case with an actual \(13\), omitting only optional negative charges. These are cofactor evaluations for the five named proof atoms, not a sign check on original profile keys.

| effective cut | base B³ | B²R | B²T | BRR | B,R,I13 | no 13 | with 13 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2224 | 136874 | -31102 | -41658 | -10784 | -31575 | 63886 | 32539 |
| 2234 | 136874 | -31102 | -41658 | -10784 | -31575 | 63886 | 32539 |
| 2244 | 138164 | -30566 | -41822 | -9240 | -30931 | 67792 | 34845 |
| 2334 | 136874 | -31102 | -41658 | -10784 | -31575 | 63886 | 32539 |
| 2344 | 138164 | -30566 | -41822 | -9240 | -30931 | 67792 | 34845 |
| 2444 | 140744 | -25026 | -37386 | -8028 | -25747 | 82664 | 52585 |
| 3334 | 140288 | -27940 | -38556 | -8156 | -25098 | 76252 | 48694 |
| 3344 | 141284 | -27238 | -38930 | -6824 | -26057 | 79984 | 49059 |
| 3444 | 143276 | -22548 | -34980 | -6908 | -21898 | 91272 | 63850 |
| 4444 | 151858 | -10930 | -21214 | -4184 | -9175 | 125814 | 110539 |

Thus \(28Z-3H\ge32539\) in the common integer scale for all source cuts in this scope. The physical dual moves the actual pure labels to \(30,02,03\) and reverses the fixed path. The result does not claim other mixed types.

## Failure boundary of the old sufficient price

The previously used two-anchor price is not monotone under adding the right tail. On the actual cut \(2224\) with named windows \(03,11,12,13,20,30\), direct true moment calculation gives \(Z=33597\). For the old doubled potential based on \(X,Y\) only, the doubled endpoint cap is \(352986\); the six doubled incoming maxima sum to \(46036\). Then \(56Z-3(352986+6\cdot46036)=-6174\). This diagnoses the old sufficient bound, not the actual path inequality. The fix above keeps the new \(C\)-tail in the same true matrix and merges the selected \(12\)-right/whole-\(13\) block before taking prices.
