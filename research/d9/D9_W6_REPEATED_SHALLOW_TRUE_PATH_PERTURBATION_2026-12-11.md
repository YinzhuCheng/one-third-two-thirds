# Width six: one genuine 11 perturbing the repeated shallow path

Take six actual windows \(A=a0,\ X_1,X_2,X_3=10,\ D=11,\ B=0b\), with \(2\le a,b\le4\), or their physical dual. For every true cut and every fixed named path, under the full six-window measure and weights \((5,6,6,6,5)\),
\[
 H/Z\le 2140/231=28/3-16/231.
\]
The same path lemma also covers the projected case of four genuine identical \(X\)'s. Identifying two scores in the proof is formal only; a physical 11, its window length, and its fixed path position are never altered.

## True moments and one fixed-path lemma

Write \(T(i,j)\) for the unnormalized signed pair count (positive when \(i\) precedes \(j\)). Repeated types \(X\) have identical rows off the repeated set (and zero comparisons within it) by swapping their actual names. Set
\[
 p=T(A,X),\quad q=T(X,B),\quad r=T(A,B),\quad
 d=T(X,D),\quad c=T(A,D)-p,\quad e=q-T(D,B).
\]
The actual windows are coordered \(A\le X\le D\le B\) by both endpoints. Thus \(0\le p,q\le r\le Z\), from stochastic dominance on every chart and under the same exterior law. Given the outer gap lengths, \(D\)'s uniform law is the mixture of the \(X\) law and the right extra interval \(\delta=(U_1,U_2)\); conditionally the tail's mixing probability is exactly the signed comparison \(X\to D\). Since \(A\) lies before the entire tail, \(0\le c\le d\). Moving \(D\)'s mass from \(X\) to the tail can decrease its signed comparison with \(B\) by at most 2 per unit, so \(0\le e\le2d\). If the tail interval is coordered before \(B\), its signed comparison with \(B\) is nonnegative and this sharpens to \(e\le d\). All statements survive averaging with the actual six-window weights.

Under these hypotheses the fixed scoring path satisfies
\[
 H\le\max\{6Z+6\max(c,d,e),\ 5(p+q)+6d\}.
\]
Indeed project \(D\)'s scoring row to the \(X\) row, preserving the norm \(Z\), the same path, and all other comparisons. If \(A,B\) are nonadjacent and not both endpoints, each interior exceptional label has two repeated-type neighbors and contributions cancel except for a weight change at most one. An endpoint costs at most \(5Z\), so the projected score is at most \(6Z\). If an adjacent edge is forward \(A\to B\), both flanks are nonpositive. If reverse \(B\to A\), two flanks cost at most \(6(p+q-r)\le6Z\), and one flank at most \(6\max(p,q)-5r\). Restoring \(D\)'s true comparisons increases its incoming edge and decreases its outgoing edge, at rates among \(c,d,e\); hence it adds at most \(6\max(c,d,e)\). The same is true if the endpoints are \(B,A\), whose projected score is negative. For forward endpoints \(A,B\), projection gives \(5(p+q)\); if \(D\) is directly after \(A\) its correction is \(5c-6d\le0\), if directly before \(B\) the correction is \(6d-5e\le6d\), and otherwise its equal-weight repeated neighbors cancel. This is the claimed bound.

## The actual interval tail

The true 10 forces \(L_3<U_1\); all surviving exterior words have the form \(LLL U^j L U^{4-j}\), \(0\le j\le b\). Any actual cut retains a subset of these words. Use independent unit exponentials for true gaps and integrate factorial moments on each chart. The \(A\) window adds \(\alpha=a-1\le3\) left gaps to \(X\); these are disjoint from \(X,D,B\). The signed comparison \(A\to X\) is the extra-left fraction of \(A\), so its numerator integrates that extra length against \(X^3DB\). Each extra left gap contributes its first moment against a product independent of it. Multiplication by \(X\) instead contributes at least 4 times that product's factorial integral, since \(X^3\) allocates three gap powers there and at least one gap is available. Hence \(p\le3Z/7\), under each chart and their actual mixture.

For \(d\), its numerator and complement use the same \(A X^3 B\) mass, multiplied respectively by \(\delta\) and \(X\).

- **\(j=0\):** \(X\) covers two gaps. Multiplication by \(X\) contributes at least 5 times the factorial integral of \(AX^3B\). The gap \(\delta\) is used only by \(B\); multiplying by \(\delta\) contributes that integral plus the one with \(B\) omitted (the extra unit in the second moment). The latter is at most one third of the former because \(B\) covers at least three gaps. Thus \(d/Z\le (4/3)/(5+4/3)=4/19\), and \(e/Z\le8/19\).
- **\(j=1\):** \(X\) is a single gap and \(B\) covers \(\beta=b\) gaps, sharing exactly one of the two gaps of \(\delta\), none with \(A,X\). Thus the two exact moments are \(d=(24+6\alpha)(2\beta+1)\), \(Z-d=\beta(120+24\alpha)\). Their ratio \(d/Z\) is increasing in \(\alpha\), decreasing in \(\beta\), so is at most \(35/99\) at \(\alpha=3,\beta=2\). The tail is coordered before \(B\), giving \(e\le d\).
- **\(j\ge2\):** \(\delta\) is a single gap unused by \(A,X,B\); replacing it by the single \(X\) gap gains a factorial factor at least 4. Thus \(d/Z\le1/5\); \(e\le d\) by actual side order.

Therefore \(p\le3Z/7,\ d\le35Z/99,\ \max(c,d,e)\le8Z/19\) on the true sum. Substitute \(q\le Z\) and obtain \(\max(162/19,2140/231)=2140/231\). Reflect the physical gaps and fixed path together for the dual. No cut or path sign scan is part of the proof.

## Source accounting

On the original 48,120-row width-six directory (unpacked models_w6.tsv SHA-256 f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae), the two multisets match 36 genuine cut keys apiece. Six actual \(20,02\) pairs are already paper by the all-cut two-opposite-deep family in the [original 872-key paper list](D9_W6_PROOF_GRADE_COVERAGE_2026-12-10.md): repeated-10 IDs 53112, 53113, 53114; repeated-01 IDs 11861, 11862, 11863. This is not merely the overlap with the later two-deep separated upgrade. The remaining 66 are disjoint from the other historical paper list and current named routes (no 00, no two equal deep wings, no three coordinate-deep marks and no 31/13 shoulders).

| Repeated | Cut | New source keys |
|---|---|---|
|10|3333|111373,111388,111398|
|10|3334|83106,83118,83126,111374,111389,111399|
|10|3344|53121,53127,83107,83119,83127,111375,111390,111400|
|10|3444|53122,53128,83108,83120,83128,111376,111391,111401|
|10|4444|53123,53129,83109,83121,83129,111377,111392,111402|
|01|0444|11868,12010,12138|
|01|1444|11864,11869,12006,12011,12134,12139|
|01|2444|11865,11870,12003,12007,12012,12131,12135,12140|
|01|3444|11866,11871,12004,12008,12013,12132,12136,12141|
|01|4444|11867,11872,12005,12009,12014,12133,12137,12142|

This net credit is disjoint from the separately proved one-real-00 mixture, whose aggregate reconciliation is not included here.
