# D9: true pre-fence 7 tester after a root-only block, cumulative447
Original author282 Q=(0,0,1,1,7,7,23,23,39,119), actual lower ideal, every exterior above0,1, Δ≤9; full original raw −7+9[4<3]+12[6<7], with no root-start conditioning. Select early3 sector (3 before first true exterior). Fix genuine E: m≥1 actual root-only gates (no tests of marks4…9), then exactly one actual t whose cumulative marked support is447; the next actual exterior is a genuine cumulative511-or-full fence. Following real labels arbitrary. Thus t is a genuinely pre-fence tester of marked7 and marked8, not an instance of previous no-test7 theorem. Initial literal supports lie in {3,7,11,15}; in selected sector their effective cumulative masks are h repeats of 11 followed by r repeats of15, with m=h+r. Here h counts the initial actual labels before first effective test2 among root-only block, h=m if none. Mark7 and8 each allow at most four genuine misses, so m≤4. Because actual t itself must test 0,1,2,4,5,7,8 and may test3, its **literal** mask is 439 or447, not necessarily447. If leading literal3 or7 and t439 both missed3 then real degree forbids that joint combination; no such physical profile is assumed. All proof directions use fixed actual E and actual original weights.

Overlap with independently signed first15 root-only → literal447: h=0, first literal15 and t literal447 can overlap; not re-claimed as new. Additional hypotheses here allowing original exact new groups are: h≥1 initial effective11 (e.g. first actual11 or literal3 early3 sector), selected early3 from literal7 instead of first actual15, and real t=439 (not 447) with preceding actual root-only history making cumulative447. No arbitrary pre-fence nonroot gate is inserted.

## Ordered root-gap convolution removes every root-only support profile
In full early9 sector (9 before fence), all Q and these m+1 pre-fence actual labels precede fence, whose suffix restores uniquely. At each real late9 gap, Q−{9} and these same pre-fence labels precede fence; uniquely restore that real gap and suffix, without equating early/late weights. For any actual word use body marks4,…,9 (early) or4,…,8 (late), actual r4 one-based rank, and body cut n of t. First test2 at t itself if r=0, otherwise at a particular actual root-only label; write j its body cut. The three genuine backbones 012,021,102 restore marked3 and h ordered earlier root-only labels in legal weak gaps; actual first cut root pack has N_h(j)=3 binom(j+h+1,h)+2 binom(j+h,h)+3 binom(j+h+1,h+1) and H_h(j)=3 binom(j−r4+h+1,h+1) hits of 4<3. Binomial zero if upper<lower. These follow by summing the 3-slot lower gap2 multiplicity3, lower gap3 multiplicity5 and later multiplicity3 in the three true backbones. The literal e may be root3-free in original P but selection forces real early3, so actual restored words remain exactly the chosen sector. No conditioning on which of 0,1 starts.

For r≥1, at given true j,n the remaining r−1 root-only labels after first test2 have binom(n−j+r−1,r−1) weak actual cut choices; all ties retain typed order. Vandermonde therefore gives their aggregate count and hit count directly:
  N̄(n)=N_m(n)−A_r(n), with A_r(n)=3 binom(n+r,r−1);
  H̄(n)=H_m(n).
Indeed the ordinary unshifted binomial terms convolve exactly; in the first count term shift j→j+1 and subtract omitted j+1=0 value binom(n+r,r−1); scored terms only start at j≥r4 and convolve with no correction. For r=0, just use j=n, A_0=0. This is original exact count across real body cuts, not normalized or multiplied globally.

## Terminal moment comparison, same original actual late gap
Since t tests4,5,7,8, body cut n is 4,5 or6. For n≤5 in early, 9 cannot precede t (would additionally require6 and all six body marks), and must be last (if any other mark missing at t it is6 required before9). Thus the early n4/5 terms exactly pair to one late-slot score S; early-only n6 moment is D. True whole original selected E is D+(1+ℓ)S, where ℓ=# genuine late9 gaps in the actual E. Mark9 internal degree3 and first m+1 true gates omit9; hence ℓ≤5−m, since each allowed late gap counts one actual post-fence non-testing label before9. If fence actually tests9, ℓ=0. No fictitious multiplicity.

At n4, six true body orders are all bad 7<6, rank4 frequencies (3,2,1) at r4=1,2,3. At n5 all20 bodies, good and bad each (6,3,1). At n6 all40 bodies, good (16,8,2), bad (9,4,1). These follow deleting7, using true shorter skeletons 4568,4586,4658,5468,5486,5846 and full 45689,45698,45869,46589,46598,54689,54698,54869,58469, then inserting7 after4. Since raw per body=(5 or −7)N̄+9H̄ and N̄ independent of r4, the net coefficients of N̄ for n4/5/6 are −42,−20,+32. Let S_m,D_m use r=0. For any actual r>0, at the same true ℓ total comparison to that scalar baseline gives
  (1+ℓ)(42A_r(4)+20A_r(5))−32A_r(6) ≥ (16/7)A_r(5)>0,
since A_r(4)/A_r(5)=6/(r+5)≥2/3 and A_r(6)/A_r(5)=(r+6)/7≤10/7. This is a comparison of coefficient baselines at common ℓ, **not** assertion that another ambient root-block parent is equivalent.

Only four scalar m endpoints (not a support table), obtained from the three rank-frequency moments and N_m,H_m above:
|m|S_m|D_m|ℓ cap|uniform raw lower|
|--:|--:|--:|--:|--:|
|1|3033|23749|4|26782|
|2|3192|64072|3|67264|
|3|−716|147621|2|145473|
|4|−13530|304932|1|277872|
Lower is D_m+S_m+(5−m)min(0,S_m). This proves original selected E signs, even with genuine negative late slots. All literal tester7 and fence orders retained, no support-profile sweep or old common no-test7 envelope.

## Physical nonoverlapping controls
- Actual first15×4 then **literal439**, then511, closed append (15,1039,3087,7183,439,32255), real selected E in this order, Δ9 original degrees (1,3,2,9,7,8,9,9,9,9,7,7,7,7,7,1). Actual t lacks true3 and is incomparable with all earlier four exterior labels requiring3. Still its genuine cumulative support is447. Exact original labelled DFS early N129528/raw+291978 and one actual late N32088/raw−1434; whole +290544. Thus not an ambient literal447 substitution or old first15 statement.
- Actual first11×3 then447 then511 twice, closed append (11,1035,3083,7615,15871,32255), degrees (1,3,5,8,6,7,8,8,8,9,7,7,7,2,1,1). Early N63848/+146905 and two separate actual late slots each N17528/−716, whole sharp m3 +145473. Initial root2 genuinely first demanded at t. Overall sharp +26782 is physically attained with actual append (11,1471,4095), literal E=(11,447,1023), N7238 and no actual late.

Independent audit verified the original root multiplicities and physical literal439 and literal447 controls. The early3 guard and scope distinction from the older literal447 proof remain in force. No whole-node grade or source count changes.
