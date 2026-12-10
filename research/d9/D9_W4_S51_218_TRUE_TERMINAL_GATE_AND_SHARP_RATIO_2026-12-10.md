# Width-four source #218: the actual terminal gate bears weight

Native §5.1 fixed prefix empty, pivot v (native 3), source #218 of the independent two-leaf packet. Core a,b,u,v,x,y,f,g masks (0,0,1,1,5,21,53,119), sole ref. 01234567, mode 1, one paid direction u<b. The source's test is weak 3N(u<b)−N≥0: a strict majority failure hypothesis gives the contradiction. It invokes mode 1 only when the marked ideal Q has reached the actual bounded ideal K by exhausting all v-incomparables. Thus every unmarked label lies above v, and the true v cap is zero in **every** exterior word. One conditional exterior word with h_v=0 does not imply this source gate.

## Shared true prefix proof
Let d=h_b≤3, q=h_v=0, a's cap 0, and keep the actual named caps H_u≤H_x≤Y≤F≤7 and F≤G≤8. The six old incomparables of b force d≤3; the real y,f each have two, and g exactly one (v), so the latter bounds are actual D9. The real orientation f<g is fixed. Only real g, not f, requires b, so only g truncates the legal b slot. For actual rank slots n≤i≤j≤k≤l of u,x,y,f,g write K(s)=#{n,i,j,k,l≤s}. Exact named insertion kernel:
```
B=min(2+d+K(d),6+l), V=1+K(0), O=min(B−1,V).
Z=BV+O,
U=(B−2−n)_+ V+(O−1−n)_+.
```
The O term retains a true double order, not a fractional tie. Keep d shared across actual x/u prefixes, take the minimum at each prefix, and sum. For l>3 the l term is constant (K(d) unaffected; g clip inactive). For fixed F the prefix is affine in G after the early range; take the two endpoints by concavity of the lower envelope. After splitting F<max(Y,3) vs F≥max(Y,3), with G=F or G=8 the late prefix is quadratic. The three integer Bernstein controls for an interval of integer length L are Q(0), Q(0)+L[Q(1)−Q(0)]/2, Q(L), as in the common finite #216 and #217 proof. Independent control re-evaluation gives:
```
Y              0      1      2      3      4      5      6      7
3U−Z          43    108    203    322    448    550    496    360
2403U−841Z 32803  81468 150563 233002 312088 338776 121336      0
```
These are finite common prefix controls, not full roof enumeration and not a purely symbolic guarantee.

## Sharp terminal example and actual D9 lost-gate negative example
Append these external predecessor masks to the above core, then take the transitive closure; both resulting posets have width exactly four and maximum incomparable degree exactly nine.
- Terminal append (11,11,11,1792,2048,4096,8192,16448). No unmarked v-incomparable label. The six true exterior words each have (Z,U)=(7209,2523), total (43254,15138). Hence the guaranteed ratio 841/2403 is attained, and the weak original score is 2160.
- Nonterminal append (3,264,264,264,3584,4096,8192,16448). Exactly one genuine unmarked v-incomparable point remains. Direct exact counts (Z,U)=(70242,20742), literal mode-1 score **−8016**. This is an actual D9 counterexample to applying the terminal scoring row after dropping its true eligibility condition, not to the original route or existence of a balanced pair.

Both fixture counts were reproduced independently by ideal DP, including exact width/degree and v eligibility. This closes only the stated terminal source reference, not arbitrary extensions of the same eight-label core.
