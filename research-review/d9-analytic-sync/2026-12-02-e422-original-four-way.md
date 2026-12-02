# e4229847: original four comparisons, with the upper mark restored

The native masks (0,0,1,1,3,5,23,55) and reference 01243567 have the original bank
`4[b<a]+4[y<c]+[c<x]+3[w<y]`,
on a,b,x,y,c,w,d,R in that order. The signed score is three times this bank minus 12. This whole proof uses these original weights, not a three-comparison substitute.

Fix the original exterior order E. Let U,V,D,H be the cutoffs of y,w,d,R. Hold each of the actual R insertions s=0,…,H in turn, treating it as part of an enlarged exterior while counting all original completions. R requires c and x, so their initial ranks in the original or enlarged exterior agree. If y can be positive in the enlarged exterior, the first outsider lacks y. Were it also to lack c or x, it could not be R; as a real pivot-incomparable outsider it would have original marked predecessor mask at most 39 or 19, below the canonically chosen final mark R's 55. Thus c-positive words have y initial and original score at least zero. If c is initial and x positive, y is initial, and w,d follow x. Each literal held word has five actual head restorations on a,b,y,c, with two b<a and three y<c, restoring +15 total under the native bank. These scopes do not spend any initial-c/x stock.

When c,x are initial fix each projected d rank as well. The new y,w,d horizons are u=U+[s≤U], v=min(V,s), k=D+[s≤D]. Let A,B count positive placements y<w and w<y, including both true tie orders. Exact signed head counts give G(u,v)=114+30u−21v−30A+15B for d initial. For d at positive rank j use Y=u+[j≤u], W=v+[j≤v], and F(Y,W)=105+15Y+9W−30A+15B. These formulas follow from five fixed head types (both initial, only y late, only w late, both late each way) and count the genuine ordered free slots.

If U or V vanishes, at least one of each projected pair u,v vanishes, and each head sum is positive, with G≥9. Otherwise the first original outsider lacks y and w; if it also lacked d, its marked mask would be at most 23 and precede R's 55 in the native naming. Thus D=0. At s=0 this gives stock 279+45U from d's two genuine ranks. All other s have d initially. On actual integer v≥1 the signed G is decreasing in v, so lower-bound by v=min(5,s). Up to s=U the terms are positive; later terms decrease, so the entire prefix attains its lower extremum at the end of the first positive block or at H=7. Actual incomparable degrees give 1≤U≤3 and H≤7. The sum at H=7 is
`−15U³/2+180U²−1035U/2+552`.
Its four Bernstein coefficients on [1,3] are 207,87,177,417, hence strict throughout. This is a uniform polynomial bound, not a cutoff-profile scan.

The same true E pays all its late R positions through actual early positions. No cross-exterior pooling or pointwise choice of score occurs. The two real controls that disprove all three-comparison fixed alternatives now have exact original scores +207 and +177. The new proof covers the original whole reference with the same weights; it does not claim any alternative three-comparison proof.
