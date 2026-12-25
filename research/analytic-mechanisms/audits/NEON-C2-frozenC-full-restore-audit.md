# Neon C2 independent frozen-C′ audit (structured finite, NOT strict)
Second C2 return (2026-12-25). Audit verified exact finite signs, corrected raw extrema and structural domain, conditional angle. No full strict source retirement.

## Actual guard and cap domain
Real A={a}, B root b, h,g actual B heads, three followers f1,f2,f3 above both. Actual common minimum c sole zero, d sole h-exclusive, other C-min wait both. Actual original q0 a→h, h→g and after-both c,d orientations. Fixed scores J1=4S_ah+S_dc for d→c, J2=4S_hg+2S_gc+S_cd for c→d; genuine directions fixed globally. Freeze complete actual C′=C\{c,d} internal word. Since all true C′ names above a,b and none below B-private/c/d (C minima), all 5 B nonroots and c,d can be restored into common-left actual slots before real first C′ successor, retaining exact actual relations; a before b or post-b first slot. Marks h,g,f1,f2,f3,c,d (0..6), a (7). True constraints h,g<f1..3, h<d, actual F-shape internal edges, a<c,d when post-b.

Caps [I,J,F1,F2,F3,H,K]. c incomparable 5 B nonroots+d⇒H≤4; d incomparable g,three followers,c⇒K≤5; h<d/f⇒I≤min(K,F), g incomparable a,h,c,d⇒J≤min(6,F). F cap upper based on a,c,d and fellow incomparables: tag13 [5,5,5], no internal F edges; tag30 [6,6,5], f1<f2; tag36 [7,6,6], f1<f2,f3; tag52 [6,6,7], f1,f2<f3; tag41 [7,7,7], full f1<f2<f3. Actual monotonic caps along all those edges. Correct true Owner OR H=1 OR K=1 (forces I1) OR I=J=1: first C′ descends c/d or waits both heads. Empty C′ all caps1. Author printed implication inside OR (typo); used correct computational OR recovered by counts. Quotient only actual F automorphisms: tag13 sorted all three F caps, tag36 sorted upper pair, tag52 sorted lower pair. h/g not interchangeable due d support. Counts exact 1344,4032,2436,3528,4063 (tag13,30,36,52,41), total15403. These are relaxed necessary integer cap envelopes, NOT 15403 proven realizable actual geoms. E.g. tag13 three incomparable followers plus c,d is real five-antichain, so true W4 one-zero/exclusive guard vacuous. Tag41 followers chain not part of original 1280 nine shapes.

## Independent replay exact discrete DP
For each cap tuple and pre-/post-b case, states placed mask and last used slot 1..7. Starting mask0,last1,count1; append any actual available minimal not yet placed into any new slot≥last and≤its cap. Within same gap labels' permutations counted individually, not collapsed. Each resulting restored order unique; no artificial equal weight. Pre case a precedes b; post includes a with cap1 and actual a<c,d. Maintain count C plus weighted positive indicator numerators P,Q. On appending h when a already present (or pre case) add12 to P; appending c if d present add3. On appending g if h present add12 to Q; c if g present add6; d if c present add3. Final J1=P−10C, J2=Q−14C. All exact small integer range; aggregate pre and post. Ratio extrema compare cross products; raw separately.
Replay pseudocode (literal):
    for shape in five:
      for F1,F2,F3 within shape caps:
        if violation(actual monotone relation or automorphism sort): continue
        for H=1..4,K=1..5,I=1..min(K,F1,F2,F3),J=1..min(6,F1,F2,F3):
          if not (H==1 or K==1 or I==J==1): continue
          for post in [false,true]:
            cap=[I,J,F1,F2,F3,H,K]+([1] if post else [])
            D[0]=D[1]=D[5]=0; D[2]=D[3]=D[4]={0,1}; D[6]={0}
            add actual follower relations to D; if post: D[7]=empty,D[5]+=7,D[6]+=7
            C[0,1]=1; P,Q zero
            for mask in increasing integer order:
              for v available minimal with D[v] subset mask:
                p=(12 if v==0 and (not post or 7 in mask) else 0)+(3 if v==5 and 6 in mask else 0)
                q=(12 if v==1 and 0 in mask else 0)+(6 if v==5 and 1 in mask else 0)+(3 if v==6 and 5 in mask else 0)
                for old=1..7,new=old..cap[v]:
                  C[mask+2^v,new]+=C[mask,old]
                  P[mask+2^v,new]+=P[mask,old]+p*C[mask,old]
                  Q[mask+2^v,new]+=Q[mask,old]+q*C[mask,old]
            sum final C,P,Q over last slot; J1=P−10C,J2=Q−14C
          combine pre/post; assert J1<0,J2<0
All actual true guards included, with spurious relaxed envelopes harmless for structured finite signs.

### Exact extrema independently reproduced
Normalized J1 worst:
13 [1,5,5,5,5,4,1], Z36852,J1−7512;
30 [1,5,6,6,5,4,1], Z23617,J1−3490;
36 [1,6,6,6,6,4,1], Z18480,J1−1920;
52 [1,6,6,6,7,4,1], Z24676,J1−1336;
41 [1,6,7,7,7,4,1], Z13343,J1−350.
Author raw maxima column mislabeled: first four raw max −2730/−1365/−910/−910 at all caps1 (Z1560/780/520/520); tag41 raw max−350 at listed angle. All-one angle Z260,J1−455 is tag41 only, other shapes multiples as above.
J2 normalized max−19/68 at [1,1,1,1,1,1,5] each shape; exact Z/J2 respectively 2856/−798,1428/−399,952/−266,952/−266,476/−133; also raw maxima there. Thus author ratio correct but same Z/J2 for all shapes false.
Also verified I=1 even removing owner OR: extra H≥2,K≥2,J≥2 cap rows counts420/1260/840/1260/1500 all J1 negative. Worst normalized extras corner [1,maxJ,Fmax,4,2] gives −35220/73704,−19889/47234,−13920/36960,−16100/49352,−7951/26686 respectively. This is relaxed diagnostic.

## Conditional rank W_avg when I=K=1
h,d pinned first. Freeze exact actual B placement β including first e B names (h included), r=h's real position r∈{1,2}; M=H−1+#actual B slots2..H number c later gaps. For d insertion after s B in first slot (s=r..e):
- pre-a: contributes Z=M+e+2, Nah same, Ndc=M+e−s+1.
- post-a: choose a after i B (i=0..s), contributes Z=M+e+2−i, Nah same iff i<r, Ndc=M+e+1−s.
All same-slot orders literal. Then J1=12Nah+3Ndc−10Z. e≥2 implies g first (if any follower first, g required; if just two labels, other g), swapping h/g in frozen B word preserves all actual constraints and joins r1/r2 exactly, because both first and both heads same followers; d not restored yet. Sum polynomials and average pair gives exact intercept/slope:
e1 (1,3); e2 (−2,7/2); e3 (−59/2,−3/2); e4 (−99,−27/2); e5 (−455/2,−65/2). Author formula correct.

At tag41 corner [1,6,7,7,7,4,1] f-chain, e1 g later in slots2..6 and all f weak after g, n=Σ_{t=2}^6 binom(10−t,3)=125. For e≥2 h/g first and e−2 prefix f first, n=2 binom(10−e,5−e) gives112,42,12,2. For e1, Σ Mc=125·3+252, latter 111 g occurrences in slots2..4 (56+35+20) plus f chain expected counts by slot symmetry t2:84,t3:42,t4:15. For e≥2, Mc avg3+(5−e)/2 since weak occupancy symmetric slots2..7. Raw W contributions 2006+1540−1491−1755−650=−350 exact. This is ONE signed cap angle plus general W_avg formula, NOT pure proof across full I=K1 region.

Monotonic diagnostic: for I=K1, check each legal single-coordinate increase of J,F1..F3,H. Across all five shapes, normalized J1/Z is nondecreasing with no diagnostic violations. Raw J1 is NOT nondecreasing (e.g. tag41 all caps1 Z260,J1−455; raise F3 to2 gives Z419,J1−653). Numbers of raw-decrease edges by tags13/30/36/52/41 =574,1934,834,1306,1257. This distinguishes author's proposed mass/monotone sign argument from raw-score extremum. W_avg depends jointly e and Mc; one-coordinate order or Pa<h monotonic alone does not imply exact joint dominance required. No analytic cap monotonic proof for full J1, no analytic J2 proof supplied. Therefore both scores exact structured finite on genuine original guard via relaxed cap enclosure, after independent validation and correct source mapping; do not upgrade strict paper or count whole 1280 source based on this alone.