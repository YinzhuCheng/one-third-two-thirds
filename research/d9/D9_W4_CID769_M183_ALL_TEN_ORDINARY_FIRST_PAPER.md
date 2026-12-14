# M183: ordinary-first extensions for all ten genuine roof ideals

**Scope.** Width four, D9, native 085 phase 0/mode 0 cid769/r1, original 0123456789, the true ten-point ideal (0,0,1,1,7,7,23,23,39,87) and the double-B M183 setup of [the earlier analytic subfamily](D9_W4_CID769_M183_CSTAR_M_Z_WITHOUT_6_9_RANK_DIFFERENCES.md). The single special point C* actually waits for z, is incomparable to X2, and can have any actual roof predecessor ideal \(I\) compatible with this. Its t0/t1 relation to X1 may be either. The ten ideals are \(\{s,z\}\), and the nine ideals formed by adding \(r\) and independently taking prefixes of \(6<9\) and \(7<M\). The ordinary continuation keeps every actual relation and actual successor window.

For any fixed actual exterior word starting with an ordinary point, use the original count and
\[
F=8\delta(u\prec b)+\delta(v\prec u)+\delta(s\prec r)+\tfrac3{20}\delta(9\prec z).
\]
Every such fiber has positive \(F\), analytically. This does not address every special-first fiber (\(k=0\)), nor an entire cid769 source item.

## Replace a cutoff vector by the second actual exterior point

Let \(O_1\) be first and \(Y\) the next actual exterior point (possibly C*). Either C* requires z or two ordinary points cannot both omit z, whose fixed incomparability count is eight. Thus both s,z are out at \(Y\). The actual first point's roof ideal is \(A\). Fix the physical gap \(b\) of \(Y\) and all later physical gaps and actual order; \(O_1\) alone still moves. The six roof words \(\tau\) after removing \(s,z\) start with \(r\) and interleave \(6<9,7<M\). Put \(h=\operatorname{rank}_\tau M,\ p=\operatorname{rank}_\tau9,\ d=\max\operatorname{rank}_\tau(A\setminus\{s,z\})\), with empty max zero. Insert \(s,z\) after \(i,j\) elements of \(\tau\), with \(0\le j\le b-2\), \(0\le i\le\min(j,h-1)\). For fixed \(\tau\), the legal suffix depends only on the actual roof sets \(\{s,z\}\cup\tau_{\le l-2}\) in its occupied gaps \(l\ge b\), not on \(i,j\).

If \(\epsilon=0,1,2\) means respectively neither s,z, s only, or both in \(A\), the first point's release is \(\max(q_d,\lambda_\epsilon)\), where \(q_d=d+[i<d]+[j<d]\) for \(d>0\), \(q_0=0\), and \(\lambda=(0,i+1,j+2)\). The exact score in units \(20F\) is
\[
\Phi_{\epsilon;b,h,p}(d)=\sum_{i,j}\sum_{m=\max(q_d,\lambda_\epsilon)}^b
\{20g(m)+(-23+60[i=0]+9[j\ge p])Z_m\}.
\]
Here \(Z_m=(m+2)(m^2+9m+14)/2\) and \(g(m)=-(m+2)(m-3)(m-8)/2\) are the earlier true double-B head counts. At \(m=b\) only the order \(O_1,Y\) is counted. In t1 the order \(X_1<X_2<O_1<C^*\) already holds.

Use the [exact three release bands](D9_W4_CID769_M183_CSTAR_M_Z_WITHOUT_6_9_RANK_DIFFERENCES.md#ordinary-point-first-direct-prefix-sums-not-assignments) as \(d\mapsto d+1\). Remove the first band if \(\epsilon\ge1\), the second too if \(\epsilon=2\). A lower bound on any rank interval is the starting value minus the sum of positive band removals. For a combined sum of two layers take the positive part *after* adding the two differences at the same \(d\).

## Genuine layer pairings

- For \(b=2,3,4\), the minimum lower bounds over \(\epsilon\), with \(d\in[0,b-2]\), are \(2424,5655,6735\). For \(b=5\), the actual visible roof sets are \(rsz69,\ rsz7M,\ rsz67\). The first two are individually at least \(17724,12420\), respectively; each compatible word in the last set owes at most \(1111\).
- The \(b=6\) class missing M has three genuine words \((h,p)=(5,3),(5,4),(5,4)\), giving joint lower bound \(18804-2\cdot432=17940\). A \(b=5\) source missing both 9 and M has \(O_1,Y\) incomparable to 9; its seven fixed incomparable names leave only those two places, so 9 must precede the third exterior point, or enter before the true terminal. Move 9 ahead of \(Y\), keeping M's order relative to every actual exterior name. The compatible \(b=6\) receiver is missing M, and has at most four source words (two orders of 6/7, two orders of 9/M). The two moves preserve all actual predecessor tests; they do not presume the same physical gap for M. Net at least \(17940-4\cdot1111=13496\) per receiving M cut.
- The \(b=6\) class missing 9 also forces 9 before the third exterior point or the terminal. Hence there is only one actual late exterior arrangement for it at a fixed word. Its three roof words are \((4,5),(4,5),(3,5)\). They share all retained actual roof sets; if the class is legal it pairs with the unique \(b=7\) class of that actual word. This seven-roof layer is not used for any missing-M receiver. For each of those three words take \(\Phi_{\epsilon;6,h,5}+\Phi_{\epsilon;7,h,5}\) at the same \(d\); the other three seven-roof terms are \((5,4),(5,4),(5,3)\).

For reproducibility, the last band calculation gives:
| First real ideal A | Seven-roof alone | Combined with six-roof missing 9 |
|---|---:|---:|
| no s, d=0 | 60624 | 37524 |
| no s, only r | 63120 | 38548 |
| no s, nonroot rank | 6008 | 11466 |
| s present, z absent | 39252 | 46976 |
| z present | 41900 | 68524 |

The bounds follow with rank lower endpoint 2 in the third row and 0 in the last two rows. Upper endpoint is \(5\) for seven alone, and \(4\) for each combined \((h,5)\) term. In the combined third row \(9\notin A,\ s\notin A\) also exclude M, permitting upper endpoint 4 in the remaining \((5,3)\) term. For example the tight third-row combined contributions in the displayed multiplicities are \(35614+2(-6007)+2(-42772)+73410=11466\). This is why separate worst-case early and late bounds do not suffice.

An actual legal ordinary-first word always realizes the all-seven-before-\(Y\) completion, so there is positive total weight. No category chooses its weights by exterior order; the arithmetic is a short evaluation of the band sums, not a sign scan over feasible deadline vectors. Independently checked for all ten ideals and both t modes. The separate finite certificate for special-first extensions remains in force except where a more specific paper proof already applies.
