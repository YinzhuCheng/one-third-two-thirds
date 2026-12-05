# Candidate: author559 first31 and two actual root spacers, any later genuine gates

Original Q=(0,0,1,1,7,7,23,39,119,503,503), true marked ideal, Δ≤9, native support above0/1 (and 3 by saturation), score −7+12[2<1]+6[5<4]+3[8<7]. Fix actual E with first literal31 and second in {11,15,31}. Either it ends after second, or third actually tests neither5 nor6, hence is also in {11,15,31}. No restriction on subsequent actual gates. Disjoint from real third-tests5 or third-tests6. This is a finite signed coefficient/envelope proof, not an analytic de-table.

Let a,d,b,c denote the last genuine placement gaps of marked5,6,7,8, measured in actual E (cap=number of actual earlier outside points before first tester, or |E| if none). With at least three exterior labels, 3≤a≤b≤5 and 3≤d≤6, max(a,d)≤c≤7. Upper bounds follow from original internal incomparable degrees 4 for7, 3 for6, 2 for8, e.g. all outside points preceding the first test of 7 truly miss and are incomparable with 7; no external point is below a Q point. Note b may be greater or smaller than c. Terminal caps independently ≤7; both must be ≥max(b,c) because both old terminals succeed the entire body. In a fixed true terminal orientation, let p=min of their caps, q=cap of second terminal. The first terminal at gap L=0..p admits q−L+1 actual gaps for the second, including ties retaining the actual orientation. No conditional normalization.

For L≥1, neither terminal precedes first31. The nine old body words are 45678,45687,45768,46578,46587,54678,54687,54768,57468. For each, weak gaps g_i up to L obey that word and individual caps (4,5,6,7,8)=(0,a,d,b,c); let j be their number at gap0. The original three root backbones restore mark3 in j+3,j+3,j+2 slots, only 021 hitting [2<1]. Hence each weak assignment gives raw 12(j+3)+(6[5<4]+3[8<7]−7)(3j+8). If L=0, first terminal is genuinely before first31. Both terminal marks are incomparable with 3, so with second terminal also at0, j=7 gives whole body sum210; with second at positive gap, j=6 gives sum192. Exact L0 mass is 210+192q, not 174(q+1). The missing correction is 36+18q.

Here is the explicit finite integer coefficient recurrence (no exterior shapes or suffix schedules enumerated). For b=3,4,5, initialize M_b(L)=+∞ for 1≤L≤7, and set M_b(0)=174 only for baseline notation. For each integer a from3 through b, d from3 through6, c from max(a,d) through7, and each L=1..7:
  z=0
  for w in the nine words:
    recurse(i=0,last=0,j=0)
    recurse(i,last,j):
      if i==5: z += 12*(j+3)+(6*(index(5)<index(4))+3*(index(8)<index(7))−7)*(3*j+8)
      else: for g from last through min(L,cap[w[i]]): recurse(i+1,g,j+(g==0))
  M_b(L)=min(M_b(L),z).
There are 79 parameter triples (a,d,c) over the three b classes. Rows L=0..7:
b3: 174,463,801,1025,32,−1048,−2215,−3382.
b4: 174,463,801,1025,893,−1142,−3372,−5602.
b5: 174,463,801,1025,893,84,−3479,−7042.
These are coefficient minima in a relaxed abstract domain, not new physical signs; each row is attained throughout by (a,d,c)=(b,6,7). No symbolic monotonicity in a,d,c is claimed.

Original raw in that orientation is bounded below by G_b(p,q)=Σ_{L≤p}(q−L+1)M_b(L)+36+18q with b≤p≤q≤7. Affine in q, so use q=p or7. For q=7, increments in p have the sign of M_b(p); the row changes sign at most once from positive to negative. For q=p, increments are Σ_{L≤p} M_b(L)+18 when passing from p−1 to p; the cumulative sum first rises and then falls, starts positive, and can change sign only once from positive to negative. Thus the minimum is at p=b or7 in both branches. Exact endpoint triples (G(b,b),G(b,7),G(7,7)) are (4802,14726,3898),(8176,18298,2526),(11634,18550,4550), respectively. Each orientation contributes ≥2526; whole E ≥5052. If E ends after second, all non4 body and terminal caps are2. The same nine-word weak-gap recurrence, including actual terminal placements, gives exact per orientation N3892/raw2321, total N7784/raw4642.

Sharp physical chain: append (31,2079,6175,14367,30911,63679,129279), actual literal (31,31,31,31,191,191,255), Δ9, actual (a,d,b,c,p,q)=(4,6,4,7,7,7) both orientations. Direct labelled whole-parent exact recurrence gives N248628/raw5052; actual L7 raw−5602 per orientation, genuinely rescued by earlier weighted reservoir. Same fixture is the independent exchange-rotation cut example, though this proof conditions on a different partition and does not use that lemma. The exact extra +324 from real root3 terminal slots agrees with the whole-parent replay. Pending nonauthor; no publication/source-count/grade action.
