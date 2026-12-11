# Paper theorem: C03 right-tail transfer with actual left-bearing mixes

**Independent review passed.** All 14 grouped template rows agree with the true moment calculation. Proof-grade credit is tracked separately in the original-key ledger. This extends [the right-only theorem](./D9_W6_TRUE_03_20_30_RIGHT_ONLY_TRANSFER_2026-12-11.md) from actual \(C=03,X=20,Y=30\) with no left-bearing mixed names to the remaining three-mixed scope. Same true D9 capacity, true ten cut downsets, true factorial, fixed named six-point path with end weights five, and physical dual. Use the identical true-interval insertion moments and the same second-maximum row/head price (or transpose). All moments for one named block are summed over the whole genuine retained cut before using any price.

Hold one complete actual interval on the relevant side; a real \(31\) contributes only one optional \(F=[1]\) to its actual \(21\) interval \(L=I_{21}\). There can be at most one \(F\). Do not split the right \(13\) into two competing priced pieces here. Write \(B=I_{11}, R_j=I_{1j}, K=I_{22}\), each computed from the actual tape. No fixed numeric slot can be carried over if the interval changes.

* Exactly one left-bearing mixed label and no \(22\), with true \(11\): keep \(B,L,R_j\) and optional \(B,F,R_j\) (\(j=1,2,3\)).
* Exactly one left-bearing mixed label and no \(22\) or \(11\): the two right names are \(12,12\) or \(12,13\), by actual capacity. Keep \(L,R_2,R_j\) and optional \(F,R_2,R_j\) for \(j=2,3\). In particular the whole \(R_3\) must be present before the price; splitting \(T=I_{13}\setminus I_{12}\) in this branch independently can give a conservative true-atom budget below zero even when the original fixed-path inequality is safe.
* Exactly two left-bearing and no \(22\): keep \(L,L,R_j\) and optional \(L,F,R_j\). The shared true \(L\) interval is not \(B\).
* True \(22\): its whole interval \(K\) stays a single actual label. If the remaining left-assigned label is \(11\), use \(K,B,R_j\); otherwise use \(K,L,R_j\) and optional \(K,F,R_j\). The remaining labels can always be assigned in this way since \(22\) already occupies one capacity on each side.

Each base reserve plus the nonpositive part of the optional \(F\) reserve is positive. The small coefficient register below gives, for each group and genuine cut, the ordered reserve pair (or sole reserve). It is obtained from \(28Z-P_3-6R_3\) using the shared price described in the right-only theorem. The minimum is 3387, in the actual no-11 case \(31,12,13\) on the widest downset. These bounds are for the same original path under all blocks, not paths selected independently.

```
one11_1 [["2224",132568,-62844],["2234",132568,-62844],["2244",136088,-59592],["2334",132568,-62844],["2344",136088,-59592],["2444",143128,-53088],["3334",142040,-58708],["3344",144692,-55768],["3444",149996,-49888],["4444",166184,-31252]]
two_1 [["2224",117480,-88910],["2234",117480,-88910],["2244",124680,-83182],["2334",117480,-88910],["2344",124680,-83182],["2444",140904,-71726],["3334",144926,-79438],["3344",150416,-74668],["3444",160568,-65128],["4444",188876,-40438]]
hyb_1 [["2224",150407,-103928],["2234",150407,-103928],["2244",157795,-98204],["2334",150407,-103928],["2344",157795,-98204],["2444",175619,-83216],["3334",177326,-93332],["3344",181995,-88542],["3444",192890,-75938],["4444",214655,-47042]]
hybB_1 [["2224",149006],["2234",149006],["2244",152190],["2334",149006],["2344",152190],["2444",162470],["3334",155892],["3344",158458],["3444",166956],["4444",185682]]
one11_2 [["2224",111485,-87130],["2234",111485,-87130],["2244",120591,-82530],["2334",111485,-87130],["2344",120591,-82530],["2444",146861,-69498],["3334",127662,-80450],["3344",135101,-76354],["3444",156590,-64938],["4444",178031,-41228]]
two_2 [["2224",147288,-119920],["2234",147288,-119920],["2244",159952,-111438],["2334",150584,-117168],["2344",162404,-109224],["2444",189704,-88180],["3334",176390,-101908],["3344",184696,-95508],["3444",203464,-79214],["4444",235864,-49222]]
hyb_2 [["2224",159717,-152194],["2234",159717,-152194],["2244",175424,-141116],["2334",167273,-146258],["2344",181401,-136186],["2444",224925,-103062],["3334",200148,-127042],["3344",209795,-118982],["3444",239720,-93088],["4444",268629,-55486]]
hybB_2 [["2224",142857],["2234",142857],["2244",152519],["2334",142857],["2344",152519],["2444",183761],["3334",160966],["3344",168765],["3444",193938],["4444",213493]]
one11_3 [["2224",121430,-108736],["2234",121430,-108736],["2244",131862,-99884],["2334",121430,-108736],["2344",131862,-99884],["2444",150002,-82884],["3334",142336,-100128],["3344",150242,-92340],["3444",163560,-77380],["4444",185730,-47656]]
two_3 [["2224",206100,-145456],["2234",207320,-144270],["2244",219440,-130274],["2334",212200,-139526],["2344",222520,-127110],["2444",244456,-100782],["3334",252658,-118842],["3344",256832,-109620],["3444",267696,-90004],["4444",283728,-54442]]
hyb_3 [["2224",222582,-185672],["2234",223761,-183770],["2244",239876,-163024],["2334",231727,-172002],["2344",245335,-155804],["2444",296193,-113754],["3334",276774,-145062],["3344",290807,-132978],["3444",320910,-101456],["4444",330465,-61082]]
hybB_3 [["2224",150047],["2234",150047],["2244",160145],["2334",150047],["2344",160145],["2444",176715],["3334",173428],["3344",180795],["3444",191854],["4444",215155]]
one_no11_12 [["2224",163890,-112652],["2234",163890,-112652],["2244",173934,-105408],["2334",167126,-110268],["2344",176644,-103336],["2444",208938,-79016],["3334",189280,-99908],["3344",196416,-93912],["3444",219690,-73664],["4444",232192,-45824]]
one_no11_13 [["2224",149443,-146056],["2234",149443,-146056],["2244",167644,-131794],["2334",154913,-142136],["2344",171777,-128746],["2444",211765,-95184],["3334",186336,-127224],["3344",198575,-115962],["3444",226986,-88256],["4444",241575,-53864]]
```


Independent review of the tight genuine widest cut \(2224\): \(L,R_2,R_3\) gives \((Z,P_3,R_3)=(43647,684773,64650)\), reserve 149443; the true optional \(F,R_2,R_3\) gives \((7068,175180,28130)\), reserve \(-146056\). The combined reserve is 3387. The tape \(\texttt{LLUULLUU}\) has empty \(I_{11}\) but contributes genuinely in this no-11 case; the admitted final tape with no \(I_{11}\) or \(I_{12}\) also has nonzero support for other actual families. The program-free price proof simply uses one predecessor and one successor per named vertex, with no selected matching or alternative path.


### Uniform repair for the 22/11 right-tier seam

For the old hybB_1/2/3 rows, fix actual \(K=I_{22}\) and an actual \(B=I_{11}\). The third actual right interval is \(B\), \(B\sqcup R\), or \(B\sqcup R\sqcup T\), with \(R=I_{12}\setminus B,\ T=I_{13}\setminus I_{12}\), all per true tape. Price its actual disjoint support atoms separately after computing each full six-name factorial matrix, with the same original fixed path and second-maximum dual (or transpose) and shared potential. Exact true-slot coefficients for \(K,B,B\), \(K,B,R\), \(K,B,T\) are respectively
\[
(185682,-18726,-8498,-2566,-6670,-1782,-858,0,0,0),\\
(-10821,-14627,-18655,-4309,-5369,-3747,-801,0,0,0),\\
(-31446,-21058,-8402,-6180,-5710,-2030,-1624,0,0,0).
\]
These are restored from the actual intervals and repeated-slot factorials, and were independently verified by named-slot insertion. Since every genuine cut contains separation, the mandatory first block yields at least 146,582, and any optional increment costs at most 58,329 and 76,450, respectively. The shared lower reserve is 11,803. This proves the whole seam without the three old complete-type signs and without checking any actual cut sum. Other rows use their existing mandatory 21 base and genuinely optional single shared left shell F. No original key is counted again.
