# Seven retained marks are enough for four q7 D9 references

Four exact references (6a8963c7, f0d1fcd5, a83d2ef7, d928a67b) are excluded by the same fixed alternate 5:3:2:1 bank. These are not verifications of the four original weighted rows. Retain the seven-mark lower ideal with predecessor masks (0,0,1,1,3,7,7), and make the omitted roofs part of the literal exterior order. All omitted labels require mask 55. An original first outsider which does not require marked point 3 must meet its original mask threshold (119 or 247). Without requiring point 3 or containing mask 55, a seven-mark mask is at most 103. This establishes the gate-first/y-first dichotomy without reordering or resampling any completion.

**The new projection.** Keep JUST the seven-mark lower ideal 0..6 with masks (0,0,1,1,3,7,7); put every remaining distinguished mark into the actual outside. Write G={0,1,2,4,5} (55), y=3, z=6. For fixed original outside order split by every genuine interspersed order E′ of all omitted marks and outside letters. This is a disjoint splitting of original labelled words, not a uniform redraw. Interactions of omitted marks, e.g. requiring z or needing another omitted mark, are fully represented by the genuine E′ and its requirements on the seven marks, not discarded. May strip a suffix after all seven are forced. Hypotheses: degree cap 9, all E′ letters above 0; first E′ letter is above G or above y (empty E′ allowed). More generally a the q7 common-release analysis head-safe first outside mask can use that whole fixed-E′ proof directly. No distinguished common roof is necessary. No claim for arbitrary z-first E′. 

For gated first or empty E′, cut after the last G. Fix which among y,z occurred by the cut and the literal suffix. All score comparisons have one G endpoint, so the membership suffices. the q7 common-release analysis q7 common-release constants for the four groups are (2,5,41,56), all positive. For y-first, use the preceding q7 analysis q7 y-first with NO roofs in the fixed tape (r=0), with the following three essential degree and domain checks. (1) An early sequence means all E′ up to but not including the first cumulative mask containing G. G has exactly two maxima 4,5, so one of those is absent throughout the early part. Its internal incomparability count is respectively 4 or 3; every early outsider is incomparable with that same mark. Hence n≤6 despite no restriction on total proper length. (2) z now has just three internal incomparables 3,4,5. Thus for a z-free early prefix of length n there can be at most 6−n true additional z slots AFTER the first gated outsider (index the slot by its last passed letter, incomparable with z); this is the old K≤6−n at r=0. All core predecessors of z already in G. No extra slot if no gated outsider. An actual z-requiring early string has no such delayed slot. Cumulative requirements are monotone along fixed E′. (3) z-free early prefixes can now attain 5 or 6, even if l+c>4. This invalidates the old 31-proof; below is its replacement. Other kernels: the preceding q7 analysis 111 addendum coefficientwise works for all nonnegative parameters and K in [0,6]; its 15-only stem includes c=0. The 79→95 polynomial and Z correction there need only n≤6; a positive 79 or 95 requires z and gives K=0. If l=0 in a z-free 31 stem the omitted-z V=7, full F=106+95c+54 binom(c,2)>0. Thus the only new bound is the mixed 31 stem with l,c≥1. The strengthened 13/15 classification and restoring every discarded word of score≥4 need no roof at all: deleting a word with y<e<2 pays by [3<2]. Its surviving masks are the the preceding q7 analysis nested chains. These assertions invoke the explicit the preceding q7 analysis y-first coefficient kernels/addendum at r=0 only; in particular no combination of two unrelated fibre signs or symmetrized roof orientation.

**Uniform mixed 31 stem.** Notation as in the preceding q7 prefix-kernel derivation: a initial mask-13 copies followed by l−a copies of 15, then c copies of 31, then d of 95. For d=0 let F,V count actual full scores and z-omitted signed kernel respectively. With l,c≥1, V<0 (both the Bv and each Zv are strictly negative). Set K=6−l−c, now allowed to range from 0 to 4. It suffices to prove P=F+K V>0 for the smallest endpoint score. Write P=B4+(2−l−c)Bv + sum_{i=l−a}^{l−1}(Z4(i)+(2−l−c)Zv(i)). Here B4,Z4,Bv,Zv are algebraic identities in the preceding q7 analysis for F+4V and V on the seven-mark core, so unaffected by roof deletion; explicit code below reproduces them. Substitute l=1+4u,c=1+4v,a=l t. Polynomial extension by binomial sums is valid for integer counts (no physical interpolation assumptions); study on u,v≥0, u+v≤1, t∈[0,1]. Triangular Bernstein degree 4 in (u,v) times interval Bernstein degree 4 in t. Minimum coefficient 764/9 at multi-index (1,2;4), so P≥764/9. For d>0 use unchanged the preceding q7 analysis identity F(d)=F(0)+dR with R−V≥0: B part 27+54c+21l+24lc and Z part 6c(1+i); then if R<0 use d≤6−l−c, else d=0 bound. This also handles l=0 or c=0 via their above endpoint proofs rather than mixed Bernstein. Proof does not require a horizon-value endpoint table.

**Reproduction** (fixed symbolic coefficient identity; product notation / Python):
```python
import sympy as s
from math import comb,prod
l,c,t,u,v,i=s.symbols('l c t u v i');a=l*t
C=lambda z,k:s.prod(z-j for j in range(k))/s.factorial(k)
L=C(l,2);H=C(l,3);D=C(c,2);I=C(i,2)
B=134+173*l+138*L+48*H+95*c+54*D-129*l*c-32*l*D-16*L*c
V=7-3*l-28*l*c-8*L
Z=4+20*i+28*I+12*C(i,3)-40*c-44*i*c-8*D-8*i*D-4*I*c
Zv=-2-7*c-4*i-7*i*c-2*I
W=s.summation(Z+(2-l-c)*Zv,(i,l-a,l-1))
F=B+(2-l-c)*V+W
P=s.Poly(F.subs({l:1+4*u,c:1+4*v}).expand(),u,v,t);T=P.degree(t);N=max(x+y for x,y,z in P.monoms())
def f(z,k):return prod(z-j for j in range(k))
def m(I,J,K,N,T,uu=0,vv=0,ss=1,tt=0,rs=1):
 return sum(b*f(I,x)*f(J,y)*f(K,z)/f(N,x+y)/f(T,z) for (x,y,z),b in P.terms())
print(N,T,min((m(I,J,K,N,T),I,J,K) for I in range(N+1) for J in range(N+1-I) for K in range(T+1)))

```


## Limit of the projection

The generic roof-free statement does not transfer to q23. Adding only 4<6 gives masks (0,0,1,1,3,7,23), with a genuine exterior chain of seven elements whose retained predecessor masks are 13,13,13,31,31,63,63. The incomparable degree is nine. Exact literal counts are N=2735 and directional wins (1275,485,695,767), hence signed mass -124 for score 15[3<2]+9[4<3]+6[5<4]+3[6<5]-11. The base width is three. Four new mutually incomparable elements above every old point make width exactly four and scale every count by 4!, preserving the obstruction. This refutes the roof-free transfer condition, not an original q23 certificate or the conjecture. Keep a movable roof in the q23 proof to account for the missing positive stock.
