# D9 private chain #363: two more ordered, exact two-hole proofs

These two independently audited extensions complement [the three earlier exact strata](D9_PRIVATE_363_THREE_EXACT_TWO_HOLE_ORDERS_W537.md). The first is exact 7→39, with a real first u cutoff and a separate second x cutoff. For 39→39, the second x condition is redundant only after fixing the true exterior order; no ambient edges are deleted. In particular, h_c counts the initial run before the first actual c-successor, not the total c-incomparable labels. Neither result covers remaining two-hole classes or changes the original ledger.

## W538: #363 h2 exact 7→39, first {a,b,u}, second {a,b,u,x}

Author proof. Strict positivity of the original two unit hits on each true E in this exact ordered stratum. First u-cut and second x-cut are genuinely different from W536's ab first. No reverse, other h2 support or source grade.

Source binding inherited from W513: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83. Native #363 zero-based, flag0, masks (0,0,1,1,2,5,13,77) on (a,b,u,v,c,x,p,q), reference 01235467, literal [[1,1],[9,1]], bank [u<b]+[c<x]. x requires a,u, roofs p,q both require a,u,v, q also needs p and only c among the other old retained marks needs b.

### True distinct lower gates and the first b cutoff

Fix actual E=(e,f,E') with h_c=2 and exact D_Q(e)={a,b,u}, D_Q(f)={a,b,u,x}. A genuine e<f is allowed, not assumed; it is already respected in the chosen true chronology. Q+e+f is an ideal. Because the first E' point, if any, is a genuine c successor, the four labels b,c,e,f must all occur before it. After temporarily erasing these four, fix the entire retained word including E'. Let k be the old early prefix length before first E', or all old marks if E' is empty. That prefix contains a,u,x, forced by x<f and u<x, so 3≤k≤6. Let r=rank_old(u)∈{2,3}, s=rank_old(x)>r; v need not be early.

Restore e/f after i/j old points with
r≤i≤j≤k, j≥s.
The first cutoff i≥r is a genuine u requirement, not the i≥1 strip of W536. The separate x requirement belongs to the second hole, so i need not reach s. Equal i,j means e then f. After the holes, the true b,c gaps are 0≤B≤C≤k+2, B≤i, b then c when tied. This last cutoff is b<e, making the true b<f automatic given E. The hits are B≥r and C<s+[i<s]; note that only e can precede x, whereas neither hole can precede u. Each choice is an actual original restoration, even when f really depends on e.

### Exact original factors, without taking the W536 unreduced strip

Use q=k−s, H=q+1, W=binom(q+2,2), M=k+3, T_z=zM−binom(z,2), G_z=M binom(z+1,2)−binom(z+1,3). For B≥s the old counts require i≥B, giving (M−B)binom(k−B+2,2) weights, with total L=3binom(q+4,4). For B<s the exact number of hole placements is W+H[s−max(r,B)], each multiplied by M−B for c's genuine positions. This includes i≥s triangle and r≤i<s true strip. Summing the capped linear factor gives the true original extension and missing-hit counts
N=L+WT_s+H(G_s−G_r),
D:=N−U=T_r[W+H(s−r)].
For the second hit, the triangle gives W binom(s+1,2), and for each strip i in {r,...,s−1}, C<s+1 allows exactly binom(s+2,2)−binom(s+1−i,2) (B,C) pairs. Therefore
X=W binom(s+1,2)+H Y_r, where Y_r=(s−r)binom(s+2,2)−binom(s+2−r,3).
In particular all weights include the actual e-before-x positions still permitted by i≥r.

Use S=N+3X−3D for the original raw. If x precedes v (including when v is late), then (r,s)=(2,3); roofs require v, so nothing can precede x except a,u. The closed expression above in basis (1,q,binom(q,2),binom(q,3),binom(q,4)) has coefficients (12,6,−6,3,3). It is at least 12 for 0≤q≤3, using binom(q,2)≤q. This covers k=3 as well as any true v-late word, with no borrowing.

If x's old rank is 4, then both u,v precede x. For (r,s)=(2,4) and (3,4), substitute the formulas above to obtain raw vectors (56,62,9,6,3) and (11,−7,−24,−3,3) in the same basis. Pair the two actual adjacent u/v orders after a, leaving all other ranks, the entire suffix and chosen E fixed. This is legal in the reduced old word because both have only a as predecessor and all retained successors are later. The two cohorts are restored independently with their own first actual rank r, so they need not have the same mass. The inverse is unique. The complete pair has vector (67,55,−15,3,6), at least 67 because q≤2 and binom(q,2)≤q/2. No donor is drawn from x-before-v or from the late-x case.

Lastly s≥5 implies q≤1. To compare the original r=2 and r=3 cohorts at the same k,s, their common i≥3 domain gives exactly 3(M−2) extra score for r=2 per (i,j), from B=2 newly hitting u<b. There are W+H(s−3) such (i,j). The additional strip i=2, j≥s in the r=2 cohort contributes H times its true raw at i=2, namely 3[(M−2)+3s]−2(3M−3)=9s−3M. Equivalently the total difference S_2−S_3 is
3(M−2)W+3H[s²+q s−4q−6]>0
for s≥5, q≥0. This check uses the additional strip's first-hit term, not only its c hits. For r=3 expand S=L+WP+HR around s=5+d:
P=12−4q+(16+q)d+2d²,
R=44−9q+(146/3−7q/2)d+(16+q/2)d²+(4/3)d³.
These follow from the exact factors N,D,X above and are positive for 0≤q≤1, d≥0. Thus the late-rank cohorts are individually positive, and every true E in the stated scope is partitioned into positive single cohorts or positive real pairs.

### Physical exact true control

On (a,b,u,v,c,x,p,q,e,f,T) take masks (0,0,1,1,2,5,13,77,7,F,1023), with F=39 for genuine e∥f or F=295=256+39 for genuine e<f. Both width4 Δ8, antichain {c,x,p,e}, chains (a,u,x,f),(v,p,q),(b,c,T),(e). On the chosen true E=(e,f,T), direct original label traversal gives (N,U,X)=(2007,847,816), raw +975 and 540 b-first, in both. The x-rank4 old a,v,u,x,p,q cohort is (315,99,102), raw −27; its unique original same-E a,u,v,x,p,q donor has (387,183,138), raw +189; together +162 respecting different true denominators. The x-before-v cohort in the same E is independently +15, so this pairing does not spend it. No statement on another h2 support is inferred.

---

## W539: #363 h2 exact 39→39, both {a,b,u,x}

Author proof for this exact ordered outside stratum. The original [u<b]+[c<x] bank has strict raw sign for each true E. This is not a theorem for every support containing x and not a grade, tally, or ledger update.

Inherited source binding: Fathi v22 verification/degree_nine/two_chain/length_two_certificates.json, SHA-256 7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83. Original #363 zero-based flag0, masks (0,0,1,1,2,5,13,77) on (a,b,u,v,c,x,p,q), reference 01235467, native literal [[1,1],[9,1]]. There is no bank relabeling.

### True relation choice and common-x original slot domain

Fix the actual E=(e,f,E') with h_c=2 and exact D_Q(e)=D_Q(f)={a,b,u,x}. There are precisely two actual e/f possibilities consistent with this E:

* If e<f is a genuine relation in the parent, the exterior word has already imposed it. The second hole may truly need e and also really needs the same old support, without adding any extra restriction beyond the actual chronology and the first x constraint.
* If e∥f in the parent, retain precisely the e-then-f words of this chosen E. The opposite actual E, if chosen, has its own proof by naming its first and second realized holes; its mass is never borrowed. Do not add the edge e<f to the parent.

There can be no genuine f<e in a legal actual e-then-f order. Q+e+f is an actual ideal, since an earlier outside predecessor for f can only be e. If E' is nonempty its first point truly succeeds c, so b,c,e,f all precede that first point. This does not require later letters of E' to succeed c.

Delete b,c,e,f temporarily and keep the complete remaining word and true suffix. Let k be the old prefix length before first E' or all old marks if E' is empty. x<e and u<x force the old a,u,x into it, hence 3≤k≤6. Write r,s for the old ranks of u,x. Here r=2 or3 (after a, only v could come before u), and s≥r+1. The actual e/f sites are after i/j old marks with exact s≤i≤j≤k, including e then f at a tie. Both holes really need x; the second constraint j≥s follows automatically from i≥s and j≥i. Likewise both need b, but b only has to be stopped immediately before the first hole: the actual b,c gap indices after restoring the holes satisfy 0≤B≤C≤k+2, B≤i, with b before c at equality. Both legal dependence possibilities above have this exact original counting domain. The hits are precisely B≥r and C<s, since no restored hole precedes x or u.

### Strict common-x factor by original word counts

Set q=k−s, W=binom(q+2,2), T_z=z(k+3)−binom(z,2). There are W ordered actual (i,j) choices. For B<r every real pair is allowed and c contributes k+3−B possible sites, so N−U=WT_r. With B between r and s−1 the same occupancy contributes W(T_s−T_r) first hits. With B≥s it contributes
sum_(B=s)^k (k+3−B)binom(k−B+2,2)=3binom(q+4,4)
by hockey-stick. For C<s, B≤C automatically satisfies B≤i, yielding X=W binom(s+1,2). These are full original counts for the fixed outside order, not probabilities on a uniformly drawn retained word.

Consequently S_r=3(U+X)−2N has the exact quotient
S_r/W=(q+4)(q+3)/4+(s−3r)(s+q+3)+s(s+2)+3binom(r,2).
For r=2 its s-dependent part grows with s≥3 for fixed q≥0. At s=3 the full quotient is [(q−2)(q−3)+6]/4≥3/2, using integral q. Thus every unused u-first cohort is strictly positive.

For r=3, the old prefix begins a,v,u. Swap the adjacent incomparable roots to a,u,v, leaving all other old positions, early set, true exterior and complete suffix unchanged; the old descendants of these roots are all later. This changes neither s nor any actual b,c,e,f placement. In particular the two identical true supports involving x still impose the same cuts. The actual pair has N and X unchanged, but the u-first member has W(k+1) additional u<b hits from B=2 with all k+1 allowed c slots per actual (i,j). This equality of weight comes from the exact common slot domain, not a supposed twin relation between the two holes or the two old roots. The inverse swap is unique.

The actual pair has
(S_2+S_3)/W=(q+4)(q+3)/2+4s²+(2q−5)s−15q−33,
which increases with s≥4 at fixed q. Since q≤2 here, at s=4 this is (q²−7q+34)/2≥12. Thus all original cohorts of this true E either pair with score at least 12W or remain positive alone, proving the asserted sign. The rank argument is the common-x mechanism of W535/W537 applied to a separately checked exact true two-x support, not a new scan.

### Physical controls for genuinely different incidences

Incomparable holes: masks (0,0,1,1,2,5,13,77,39,39,1023) on (a,b,u,v,c,x,p,q,e,f,T). Width4 via {c,p,e,f} and chains (a,u,x,e),(v,p,q),(b,c,T),(f). Exact degree maximum 8. For actual E=(e,f,T), complete original label enumeration gives (N,U,X)=(1119,539,312), raw +315, with 270 b-first words.

Comparable holes: use masks (0,0,1,1,2,5,13,77,39,295,1023,5) on the same list followed by t. Here f really needs e (295=256+39), t really needs a,u and is incomparable to c and T. Fix actual E=(e,f,T,t). There are still exactly two initial c holes, as T is the first real c successor and t is genuinely later in E; do not reinterpret this h_c=2 as a count of all c-incomparable outsiders. The true width is 4 via {c,x,p,t} and chains (a,u,x,e,f),(v,p,q),(b,c,T),(t). Exact maximum degree9. This E gives the same original (N,U,X), raw and b-first count; the appended t is after T in this actual exterior order and creates no earlier slot.

In either physical control, old a,v,u,x,p,q has (225,81,60), raw −27, while the same E a,u,v,x,p,q has (225,123,60), raw +99. The same-x original pair gives +72=12W. No other support or exterior mass enters either check.
