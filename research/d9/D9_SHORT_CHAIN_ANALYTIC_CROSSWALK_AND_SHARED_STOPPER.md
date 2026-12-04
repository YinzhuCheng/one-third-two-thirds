# D9 short-chain analytic crosswalk and the shared-stopper rule

## What is covered

- **Three immediate leaves, three-point minority chain:** nine of the ten original entrance banks now have independently checked analytic replacements. Only `abuvwcd: vu ub wv cw` remains. The proofs keep the original comparisons and work on each actual exterior ordering.
- **Three immediate leaves, two-point minority chain:** these are four different entrance banks, with a different leaf cutoff cap. The corresponding `abuvcw: vu cv wc` has an analytic replacement; the other three are not included here.
- **Two immediate leaves, three-point minority chain:** this is a different later branch. The additional label $w$ is above $u$, not a third immediate leaf. The parent whose $d,w$ successor complements agree needs the one fixed comparison $d<w$; the 630-profile sign table for this parent is replaced below. The 2,082 and 945 parent families and the upstream routing requirements are separate.
- **Four-point minority chain:** both original two-comparison inequalities now have independently checked analytic replacements across real exterior orders. Completion of these two signs does not prove the full D9 dispatch.
- **Width-three singleton-leaf branch:** all fourteen enlarged types of $(1,3)$ are analytically excluded within their original reference routing. Thirteen retain the original comparison. The exceptional type uses a single fixed alternate $5\Pr(s<t)+\Pr(t<v)\ge2$, not the original five banks. This does not include the separately counted ninety-eight old-domain types.

### Three-point chain entrance banks

| Reference | Fixed reverse comparisons | Status |
| --- | --- | --- |
| abuvwcd | vu, ub, wv, cw | Remaining |
| abuvcwd | vu, cv, wc | Analytic |
| abuvcdw | cv, wd | Analytic |
| abucvwd | cu, wv, vc | Analytic |
| abucvdw | cu, wd | Analytic |
| abucdvw | wv, vd | Analytic |
| abcuvwd | ba, vu, uc, wv | Analytic |
| abcuvdw | ba, wd | Analytic |
| abcudvw | ba, wv, vd | Analytic |
| abcduvw | ba, ud | Analytic |

These entrance numbers do not amend any continuation-tree ledger.

## Paper proof for the shared stopper

Use the native marked order $a<u<w,\ a<v,\ b<c<d$ with no cross-relations between these two private pieces. In every actual exterior word take $h_a=0$, $\min(h_b,h_v,h_w)=0$, and $h_d=h_w\le5$, as supplied by the parent routing. These imply $P(d<w)>1/3$ under the original uniform linear-extension law.

Fix an actual skeleton consisting of the exterior and $a,u,v$. Before the common stopper let there be $K$ available skeleton gaps, and let $l$ count the gaps before $u$, which cannot contain $w$. Then $3\le K\le9$ and $2\le l<K$. Inserting the chain $b,c,d$ into weakly increasing skeletal gaps $i\le j\le k$ contributes exactly
$$
N_w=K-l+[i>l]+[j>l]+[k>l],\qquad
H_w=K-\max(k,l+1)+1 .
$$
Here $N_w$ is the number of genuine places for $w$ and $H_w$ counts the ones with $d<w$, including the allowed same-gap place after $d$. The score $3H_w-N_w$ decreases in the weak triple. The uniform weak-triple lattice is log-supermodular, and so is its restriction $i\le4$. Imposing the genuine upper cutoffs for $b,c$, a decreasing event, can only raise the average score by FKG. For two actual skeletons with identical genuine chain grids the same argument applies to the sum of their scores.

On the full grid the mean of $N_w$ is $(K-l)(1+3/K)$. The mean of $H_w$ is $(K+3)/4-\binom{l+3}{4}/\binom{K+2}{3}$, by summing the number of triples with $k\le g$ over $g=l+1,\dots,K$. The mean score per suffix gap is increasing in $l$. At $l=2$ the mean is $(K+3)(8-K)/(4K)-90/[K(K+1)(K+2)]$; it is positive up to $K=7$. At $K=8,9$ the full-grid raw totals at $l=2$ are $-15,-70$, while at $l=3$ they are $+120,+120$.

Only the two $l=2$ cases need repair. Then $h_w\ne0$. If $h_v=0$, the skeleton $a,u,v$ before the first exterior label pairs with $a,v,u$ in exactly the same positions. This genuine swap changes $l$ from two to three, preserves $K$ and the genuine chain caps, and has a unique inverse. The joint unrestricted score is positive, so conditioning on the common true grid also gives positive joint score. Otherwise $h_b=0$; the first exterior label is at most fourth in the skeleton, so $i\le4$. The removed triples $i\ge5$ all have $N_w=K+1$ and have mean $H_w=(K-1)/4$. Removing their score leaves totals $+60,+70$, still before conditioning on the actual caps. Sum these genuine skeleton groups with their actual multiplicities and then over the genuine exterior law. No per-profile sign check is used.
