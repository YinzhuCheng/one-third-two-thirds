# D9 serial right-arm gate and cumulative release profiles

Status: one whole original-weight analytic private-chain source (#112), nine separate exclusions of exact references by fixed alternate weights, and a scoped D30 release criterion. This is not a pure proof of all D9.

## Private chain, original 3:2 score

The seven-mark predecessor masks are (0,0,1,1,2,5,13), under labels a,b,x,y,c,T,S in that order. The retained arms satisfy x<T, y<S, x<S. We score 9[y<x]+6[T<S]-5 on literal extensions. Fix the actual exterior order and the actual backbone containing a,b,c and the exterior. Slot ties are ordered, not quotiented.

The conditional shuffle sum is a degree-four polynomial on each deadline-order chamber. The two endpoint changes bound the signed sum without introducing a new probability law: the S window can shrink to its earlier endpoint because its net increment is nonnegative; in the adverse x-initial case the T window can grow formally to its endpoint because every new last-T slot contributes a nonpositive total. When the actual x horizon is positive, the quartic has a positive Bernstein lower bound on its continuous chambers. In the x-initial case count the actual ordered ranks of b,c by how many are before the common y/S deadline. Their joint multiplicities give one piecewise sextic, positive over the full continuous relaxation (minimum Bernstein coefficient 56/5). No true cutoff-vector sign table enters the proof; original weights are preserved.

## Serial arm counting and signed monotonicity
## Counting kernel
Retain the true physical external order E and freeze an actual word consisting of E,a,b,c. All E after a; b<c and the two are unrelated to the arms. Use numbers A,B,C,D of true slot choices after a up to the first exterior successor of x,T,y,S, respectively. If h_i counts exterior letters before that successor (or all E), a count is 1+h_i+# {b,c after a but before the deadline}. By native internal degree, h_T,h_y≤5, h_S≤6, h_b,h_c≤4. A≤B≤8, A≤D≤9, C≤D, C≤8; internal comparabilities enforce these. The only constraints on the inserted arms beyond deadlines are x<T, y<S, x<S. For shuffle order xTyS,xyTS,xyST,ySxT,yxST,yxTS its score coefficient is 1,1,−5,0,4,10, with ySxT forbidden. L(A,B,C,D) is sum of those scores times genuine weak slot-vector counts, with every same-gap order literal. A composition formula for mass F of one shuffle w: u_i=min(t_{w_j}:j≥i), and sum over compositions of 4, sign (−1)^(4−number_of_blocks) times product over consecutive blocks of binom(u_start,block_size). This is inclusion-exclusion on descents in independently bounded slots. Thus L is a degree≤4 polynomial on each weak ordering chamber.
## First monotonicity: increasing D is safe, even if individual new words lose
Assume D≥max(A,C), B≤8. If D≥B, increasing D permits only S as last point, score at least 1. If d=D<B, count the new words with S in gap d+1. For each actual x gap i from 1 to A, there are (C−i+1)_+ choices of y with x<y and min(i,C) with y<x (on a tie both orders). In either case T has B−d choices after S. Before S it has d+2−i+[x<y] choices (includes true between-label tie positions). Therefore the added signed sum at i is
G_i=(C−i+1)_+ (6d+3−i−5B) + min(i,C)(6d+20−10i+4B).
If i>C, B>d≥i makes the surviving term positive. If i≤C, minimize first over d by replacing d with C (nonnegative slope), then use linearity in B on [C,8]. At B=C both brackets are positive. At B=8 get 6C²−31C−37+(88−C)i−9i², concave in i∈[1,C]. At i=1 this is 2(3C−7)(C−3)≥0 for positive integer C; at i=C it is 5C−37+C(52−4C)>0 for C≤7: gives 16 when C=1, otherwise ≥29C−37. Thus D can be decreased to max(A,C) as a lower bound on the true unnormalized score.

## Uniform initial-x calculation
 
Set u=min(y,k), v=min(y,b). Its total reduced score is EXACTLY the following polynomial on each ordering chamber:
 
P=sum_{i=1}^3 L(i,i+5,i+y)
 +u [L(2,8,y+3)+L(1,7,y+2)]
 +(k-u)[L(2,8,y+2)+L(1,7,y+1)]
 +(vu-v(v-1)/2)L(1,8,y+3)
 +(k-u)v L(1,8,y+2)
 +((b-v)(k-v)-(b-v)(b-v-1)/2)L(1,8,y+1).
 
The first term is s=0. The next two count the 2 required orderings for r=0 and positive s on the early/late sides of y. For 1≤r≤s, both early means 1≤r≤v with u-r+1 choices for s. Exactly one early means 1≤r≤v and s>u. Both late gives b-v possible ranks for r after v; whenever b>v, v=y, so there are k-r+1 choices of s. These three possibilities give the three quadratic multiplicities displayed. Notice that this equality incorporates correlations from both endpoints without pessimistically admitting absent negative s rows. Each signed count uses actual fixed E originally; the endpoint replacements bound it from below without claiming to preserve individual word scores.
 
Extend P continuously piecewise to 0≤b≤k≤4, 0≤y≤5. All L terms have A≤C≤B (for y>4 the unused early/late combinations with k<u+1 likewise have A≤C≤B). Each is a polynomial of degree ≤4 by weakly increasing four-slot counting; hence P is degree ≤6 on each of the three order chambers with y≤4. For y≥4 take the triangle b≤k times unit interval; triangulate by ordering the three unit coordinates y-4,b/4,k/4. There u=k,v=b. No integer cap-cell scans. Standard simplex Bernstein bound: for a multiset of 6 vertices, coefficient equals sum_{I subset [6], nonempty} (-1)^|I| |I|^6 P(mean_I) / 6!, using degree-6 homogenization. The minimum of these coefficients bounds P below everywhere. With the vertices in code order, split only a longest edge if the initial convex hull does not sign. Exact result: minimal coefficient 56/5 on the entire union of the accepted nine simplices. Ordered low-y chambers in order y≤b≤k, b≤y≤k, b≤k≤y give minima 80 (4 leaves, depth 3), 56/5 (1 leaf), 156 (1 leaf); high-y prisms all three simplices ≥1276. Therefore P≥56/5>0 continuously. This is algebraic certification over full-dimensional continua, not endpoint interpolation on the six allowed integer y. No bank change.
 
Exact self-contained JavaScript body below; run as a function. L computes 24 e^4 times actual L(a/e,b/e,c/e), by integer falling-factorial recursion. H computes 48 e^6 times P, with y,b,k arguments scaled by e. In polarization vertices scaled by 8 (up to 3 midpoints), hence common final denominator 48*8^6*720. Coordinate comparison ties in selection are deterministic.
 
```js
const w=[[0,1,2,3,1],[0,2,1,3,1],[0,2,3,1,-5],[2,0,3,1,4],[2,0,1,3,10]];function C(n,k){let s=1n;for(let i=1;i<=k;i++)s=s*BigInt(n-i+1)/BigInt(i);return s}
function L(a,b,c,e){let t=[a,b,c,c],out=0n;for(let p of w){let h=p.slice(0,4).map((_,i)=>p.slice(i,4).map(j=>t[j]).reduce((x,y)=>x<y?x:y)),f=[1n];for(let j=1;j<=4;j++){let z=0n;for(let r=1;r<=j;r++){let g=1n;for(let k=0;k<r;k++)g*=h[j-r]-BigInt(k)*e;z+=(r%2?1n:-1n)*C(j,r)*g*f[j-r]}f.push(z)}out+=BigInt(p[4])*f[4]}return out}
function H(y,b,k,e){const min=(a,b)=>a<b?a:b,u=min(y,k),v=min(y,b),h=(a,b,c)=>L(a*e,b*e,c,e);return 2n*e*e*[1n,2n,3n].reduce((s,i)=>s+h(i,i+5n,i*e+y),0n)+2n*e*u*(h(2n,8n,y+3n*e)+h(1n,7n,y+2n*e))+2n*e*(k-u)*(h(2n,8n,y+2n*e)+h(1n,7n,y+e))+(2n*v*u-v*(v-e))*h(1n,8n,y+3n*e)+2n*(k-u)*v*h(1n,8n,y+2n*e)+(2n*(b-v)*(k-v)-(b-v)*(b-v-e))*h(1n,8n,y+e)}
function check(vs){let cache=new Map;function A(c){let z=c.join(),s=c.reduce((a,b)=>a+b,0);if(!s)return 0n;if(!cache.has(z)){let a=[0,1,2].map(i=>BigInt(vs.reduce((t,v,j)=>t+c[j]*v[i]*8,0)));cache.set(z,H(...a,BigInt(8*s)))}return cache.get(z)}let low=null;for(let i=0;i<=6;i++)for(let j=0;j<=6-i;j++)for(let k=0;k<=6-i-j;k++){let l=6-i-j-k,z=0n;for(let a=0;a<=i;a++)for(let b=0;b<=j;b++)for(let c=0;c<=k;c++)for(let d=0;d<=l;d++)z+=((a+b+c+d)%2?-1n:1n)*C(i,a)*C(j,b)*C(k,c)*C(l,d)*A([a,b,c,d]);if(low===null||z<low)low=z}return low}
let stats=[];let den=48n*8n**6n*720n;for(let hi of [false,true])for(let p of [[0,1,2],[1,0,2],[1,2,0]]){let vs=[0,1,2,3].map(i=>[0,1,2].map(j=>j===0&&hi?4+(p.indexOf(j)>=i?1:0):p.indexOf(j)>=i?4:0));let stk=[[vs,0]],l=null,n=0,dep=0;while(stk.length){let [v,d]=stk.pop(),z=check(v);if(z>=den){if(l===null||z<l)l=z;dep=Math.max(dep,d);n++;continue}if(d>=3)throw Error('depth');let max=-1,a,b;for(let i=0;i<4;i++)for(let j=0;j<i;j++){let ds=v[i].reduce((t,x,h)=>t+(x-v[j][h])**2,0);if(ds>max){max=ds;a=i;b=j}}let m=v[a].map((x,i)=>(x+v[b][i])/2);for(let h of [a,b])stk.push([v.map((x,i)=>i===h?m:x),d+1])}stats.push([hi,p,l.toString(),den.toString(),n,dep])}return stats
```


The original-weight private roster adds only #112. The same proof also excludes literal references #110, #111, #286, #287, #310, #311, #330, #331 and #334 with a *fixed alternate* 3:2 witness; these nine are not original-weight verifications. When the core is seven marks of an eight-mark source, the omitted mark lies above a and has no retained successor. Condition on its actual position as part of the exterior, without reweighting.

## D30: finite release interface, arbitrary exterior length

For the distinct D30 nine-mark core and the fixed 5:3:2:1 alternate, record for each exterior letter the cumulative union of marked predecessors along its true exterior order. A labelled core word has a release profile: for each possible union, the largest rank of any required mark. If one profile is no later than another coordinatewise, the identical list of true gap positions transfers from the latter to the former. Equal profiles have exactly the same placement multiplicity.

An exact fixed-core transport for 24 cumulative union types (excluding bitmasks 13 and 15) discharges all 688 negative head units using 980 positive units, with residual 292. It handles any actual exterior length and any order meeting that sufficient condition. For either excluded type, the downset where its release rank is at most four has signed mass -56, so the coordinatewise transport criterion cannot include even one of these two types universally. That obstruction concerns this transport, not the actual whole-exterior sign or the conjecture. The D30 native source itself remains open for a whole analytic substitute.
