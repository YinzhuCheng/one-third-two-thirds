# Author282 exact first3→11, adverse F₇<F₆: one true earliest 5 reserve

Author proof for the complementary exact actual-clock stratum, by a bounded original-weight scalar envelope (not table-free). Given native Q=(0,0,1,1,7,7,23,23,39,119), true marked ideal, Δ≤9, true all outsiders above 0,1, retain bank −7+9[4<3]+12[6<7]. Fix actual exterior E whose first/second literal masks are 3={0,1} and 11={0,1,3}; require first genuine F₇<F₆. Neither tester is changed. This is not a recurrence over original prefix/ideal profiles or an alternate bank.

## Exact reconstruction allowing real root 2 and mark 5 to move

Delete actual 2,3,4,5,6,7,9 and hold the actual whole base consisting of 0,1,8 and literal E. The original roots 0,1 are the first two of that base in either order. Let \(m=1\) if 0 is first (then 2 and 3 may use the gap before 1), and \(m=0\) otherwise. Define exterior clocks \(f_a\) as the ordinal of the first true tester of a, or the exterior end date q+1 if there is no such tester. B is truly the second outside date and is F₃. From actual prerequisites and physical degree,
\[
3\le f_2\le f_4\le f_7\le5,\qquad f_7<f_6\le6,\qquad f_6\le f_9\le7.
\]
Before each actual clock the exterior labels are true incomparables to that mark (the marked ideal excludes genuine predecessors). True internal incomparable counts for 7,6,9 are 5,4,3. Likewise 8 has at most four actual preceding visible outsiders; put \(g_8=\#\{E\text{ before }8\}\le4\). These assertions also apply at an end gap.

Restore one actual placement of 5 into this base. Its gap relative to the exterior is \(g_5\); it must precede 8 and the first true tester of 5 (hence also F₉). Thus \(0\le g_5\le\min(g_8,f_9-1)\). In a tied exterior gap the true 5<8 order is unique. The actual earliest possible 5 gap \(g_5=0\), after both held roots and before 8 and every outsider, is always available: 2 can be placed first, and neither early outside tester requires 5. To calculate debt only, it is safe to include every g₅ in the bound above even when an earlier genuine 5 tester stops it: such absent positions will be charged only if negative, never as stock. No such cap is left out for the reserved g₅=0.

After fixing this 5, relative to the held root count, set \(\tau(a)=a+[g_5<a]+[g_8<a]\), the old rank of exterior date a (end rank one beyond the tape if a=q+1). The old rank of 5 is \(p=g_5+1\). Put
\[
b=\tau(2),\quad (u,c,d,n,t)=(\tau(f_2)-1,\tau(f_4)-1,\tau(f_7)-1,\tau(f_6)-1,\tau(f_9)-1).
\]
Restore origins 2,4,6,7,9 in old gaps i,j,k,l,z respectively:
\[
-m\le i\le\min(u,p-1),\quad \max(0,i)\le j\le c,\quad
j\le k\le n,\quad j\le l\le d,\quad \max(p,k)\le z\le t.
\]
This is the full exact law: 2 before 5 and4, 4 before 6,7, and 9 after 5,6. A tie at i,j orders 2 before 4; shared earlier ancestor ties similarly force their one true order. Remaining actual labeled triple multiplicity (P,G) for 6,7,9, with G the number satisfying 6<7, is:
- k<l: P=G=2 when z=l (7/9 freely ordered), otherwise P=G=1.
- k=l: (P,G)=(3,2) when z=k, otherwise (2,1).
- k>l: (P,G)=(1,0).
Then put \(v=[k<b]+[l<b]+[z<b]\). Exactly \(b+m+[i<b]+[j<b]+v\) actual 3 stations are legal, and \([j<b](b-j+v)\) hit [4<3]. All remaining marked labels are counted precisely once, including same-gap order, and the original contribution to the fixed-g₅ raw \(R_g\) is
\[
(12G-7P)(b+m+[i<b]+[j<b]+v)+9P[j<b](b-j+v).
\]
This is a concrete same-E operation on actual positions, not a distribution over hypothetical cap vectors.

## A disjoint earliest-5 envelope and real clock reduction

On each fixed retained literal E, root order and 8 position, use the **one** genuine whole g₅=0 packet and charge all possible negative other packets once:
\[
\mathcal E=R_0+\sum_{1\le g\le\min(g_8,f_9-1)}\min(0,R_g).
\]
Absent or actually positive 5 placements can only improve the original raw against this bound. There is no shared stock across different retained bases, and no transfer between the two whole orientations by equalization.

At fixed other data with a given f₉, enlarging cutoff f₆ to \(\min(6,f_9)\) weakens each scalar \(R_g\). To prove this, any added 6 rank k is beyond d, so 7<6 and 9 is after F₃. All new restorations preserve every earlier 2,4,7 choice; z follows 6 and at most contributes a later station, with no ties except its true order after 6. If j≥b then [4<3] has zero hits. If j<b then i<b and \(v=[l<b]\le1\); the exact 3 hit fraction among these new terms is at most \((b+v)/(b+2+v)\le5/7\), because b≤4. Their original signed rate −7+9 times that fraction is negative. Thus every additional genuine k slot diminishes raw and the same monotonicity holds for the clipped envelope. This is an artificial *numerical lower bound* only; it does not impose a new cutoff on the true exterior. The remaining original clock ranges reduce to 250 small scalar envelopes (date f₉∈{4,…,7}, all other live coordinates listed below). Neither the exterior labels nor an actual extension's order is enumerated.

Exact self-contained scalar check, with usual inclusive integer loop bounds:
~~~text
for f7 in 3..5:
  for f2 in 3..f7:
    for f4 in f2..f7:
      for g8 in 0..4, m in 0..1, f9 in (f7+1)..7:
        f6 = min(6,f9); lower = 0
        for g5 in 0..min(g8,f9-1):
          rank(a) = a + (g5<a) + (g8<a)
          b = rank(2); p = g5+1
          u,c,d,n,t = [rank(a)-1 for a in (f2,f4,f7,f6,f9)]
          R = 0
          for i=-m..min(u,p-1), j=max(0,i)..c, k=j..n,l=j..d,z=max(p,k)..t:
            P,G = (1,0) if k>l else
                  (2,2) if k<l and z==l else
                  (1,1) if k<l else
                  (3,2) if z==k else (2,1)
            v = (k<b) + (l<b) + (z<b)
            R += (12*G-7*P)*(b+m+(i<b)+(j<b)+v) + 9*P*(j<b)*(b-j+v)
          lower += R if g5==0 else min(0,R)
        assert lower > 0
~~~

By f₇=3,4,5 the numbers of scalar endpoint envelopes are 40,90,120 and minima +4935,+9042,+20560. The tight f₇3/f₂3/f₄3/f₆6/f₉7/g₈4/m1 has exact coefficients \(R_g=(12798,11139,-2085,-2861,-2917)\): the one true earliest packet pays all three possible debts without using the second positive packet. In fact the proof is fully disjoint even if certain such mathematical extra debt positions do not occur in the parent. Every real base has strictly positive original total. This closes adverse exact first3→11 on the author side (hybrid scalar arithmetic).

## True obstruction to holding 5 even after moving 2 and 4

One small real parent uses exact literal E=(3,11,159) as a genuine chain; absolute closed masks after Q are (3,1035,3231). Width5 Δ9; true first 7 tester is the third point, and 6 has no tester, so adverse holds. For the actual base with 0 then1 and 8 after the third label, restoring all 2,3,4,6,7,9 at each real placement of 5 gives literal (N,H43,H67,raw) by g₅=0,1,2,3:
 (3124,1584,1612,+11732), (3519,1659,1719,+10926), (2240,668,983,+2128), (990,357,290,−237).
The last packet really includes both 6/7 orientations and all 2/4 slots, so moving 2 and4 alone on that held-5 tape is not enough. The earliest 5 donor exists in the same E, and not from a different side order. Whole true original parent raw +229550 (direct labelled replay, N56653).

## Independent verification

Independently passed: both labeled and scalar replays agree. Scope is exactly the adverse clock for literal first3→11; the previously verified favorable proof together with this proves that literal prefix only. No original source tallies are changed.
