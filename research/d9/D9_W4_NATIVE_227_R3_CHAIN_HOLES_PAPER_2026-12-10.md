# Width 4, native §5.1 #227 r3: a true-chain-hole paper guard

**Audit scope.** The pinned Fathi-v22 continuation_085 singleton/two-leaf packet (SHA-256 31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1), phase 0 record #227, third reference, gives core predecessor masks \((0,0,1,1,7,7,7,23)\), reference \(\texttt{01234756}\), mode 0 and paid entries \(\texttt{[[9,1],[11,1]]}\) decoding to \(6<5,\ 5<7\). No true-terminal hypothesis is used for this mode. Use the original native exterior-deadline setting: the core is an initial ideal and each fixed true exterior order supplies upper cutoffs, not extra core predecessors. The core has width four (antichain \(3,4,5,6\), chains \(0<2<4<7,\ 1<5,\ \{3\},\ \{6\}\)). The conclusion for each actual exterior tape, on this fixed score, is
\[
 S=3(N_{65}+N_{57})-2N\ge252 .
\]
No other rows are subsumed and the global native routing is not replaced.

## Keep the actual chain before inserting the two independent labels

Condition on the slots and order of \(0,1,2,3\) and the actual chain \(4<7\), inside the fixed exterior order. Labels 5 and 6 have exactly the same lower release after \(0,1,2\), no internal mutual relation, but distinct upper cutoffs. Their legal holes have a common first hole and form initial segments of lengths \(\beta,\gamma\). Each is at most nine: each label has four core incomparable points and therefore at most five exterior incomparable points, and at most three other retained core labels can occur after its lower release. For nonempty banks let \(d=\min(\beta,\gamma)\), and \(m\) be 5's count of holes before the actual letter 7. Then
\[
 N=\beta\gamma+d,\quad N_{65}=d(2\beta-d+1)/2,\quad N_{57}=m\gamma+\min(m,\gamma).
\]
The \(+d\) counts the genuine two orders in each common hole; before 7 the extra \(+\min(m,\gamma)\) is counted only if that common hole really lies before 7. This is a specialization of marked true-slot transfer.

If \(m=\beta\), \(N_{57}=N\) and the bank is positive. Otherwise both chain letters are present before 5's right cutoff and within its released region, so \(\beta\ge3,\ m\ge2\). The bank grows with \(m\); bound it below at \(m=2\). Write \(K(\beta,\gamma,m)=3(N_{65}+N_{57})-2N\). If \(\gamma\ge\beta\), the expression at \(m=2\) decreases in \(\gamma\), hence at \(\gamma=9\) it is at least \(3+(\beta-6)(3(\beta-6)-1)/2>0\) for integral \(\beta\). If \(\gamma\le\beta\), it is at least \(\gamma(11-\gamma)/2+3\min(2,\gamma)>0\). This is a pointwise sign on whole chain-hole banks, not on every word.

## Baseline banks and sharpness

Since all other banks are positive, retain all eight core orders on \(0,1,2,3\) entirely before the exterior, with both \(4,7\) also before exterior points. These are genuine full banks: only the orders of these six labels have been restricted; 5 and 6 still use all their true holes. Put \(x=h_5+3,\ y=h_6+3\in[3,8]\), where \(h_i\) counts initial exterior positions available before the first true successor. In five of the eight core orders 3 is not last, giving \(K(x,y,2)\). In the other three the chain can put 3 before 4, between 4 and 7, or after 7, all with lengths \(x+1,y+1\); the first two have \(m=3\) and the third \(m=2\). Hence the exact retained subtotal is
\[
 F=5K(x,y,2)+9K(x+1,y+1,2)+18(y+2).
\]
For \(y\le x\), this expression increases in \(x\) at fixed \(y\), so it suffices to set \(x=y\). For \(y\ge x\), it equals \(21x^2+2x+165+(84-28x)y\) and is bounded below by its value at \(y=8\):
\[
 F\ge252+21(x-5)^2-12(x-5)\ge252
\]
for integral \(x\). No search over actual hats is needed for the sign.

Sharp witness: append a true ordered five-point exterior chain whose masks on the original core are \(159,159,191,191,191\). All original labels other than 5 and 6 precede the entire tail, giving \(h_5=2,h_6=5\); the exhibited antichain still has four members, the old four-chain cover extends, and the maximum incomparable degree is nine (at 6). Independent ideal-prefix counts, adding each paid order as a true relation, give \((N,N_{65},N_{57})=(765,264,330)\). Its equality is about this native fixed score, not about admissibility of a global majority premise. The r1 and r3 scores are not related by universal pointwise dominance; the new proof replaces the r3 guard only.

## Fourth native reference: exact transport, not a second sign kernel

Fresh read of the same pinned packet confirms literal #227 r4 \(\texttt{01234765}\), mode 0, \(\texttt{[[9,1],[12,1]]}\), paying \(5<6,\ 6<7\) and scoring \(3(N_{56}+N_{67})-2N\). The physical transposition of the named 5 and 6 preserves the whole eight-label core and its real chain \(4<7\). Transport **all** exterior incidences and deadlines with the labels. For every true retained exterior word this directly carries its complete words to the r3 measure and carries its two marks exactly to \(6<5,\ 5<7\). This is not a swap in an unchanged arbitrary exterior poset. The paper r3 bound applies even if the transported naming is not canonical, because its bank proof required only actual D9 caps in the native initial-ideal setting. Neither row requires a terminal hypothesis.

Transporting the sharp witness gives exterior core masks \((159,159,223,223,223)\) and \(h_5=5,h_6=2\). An independent prefix count, adding each paid precedence separately, gives \((N,N_{56},N_{67})=(765,264,330)\), hence the same sharp 252. This adds one native covered reference, no new sign kernel; other #227 rows remain separate.
