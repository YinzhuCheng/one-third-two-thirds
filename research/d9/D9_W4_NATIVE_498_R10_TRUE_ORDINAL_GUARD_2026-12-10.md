# Width four §5.1 #498 r10: paper proof by true ordinal extension

The [native r10 reference](./D9_W4_NATIVE_498_R2_R6_R11_SHARED_TRUE_TWO_CHAIN_PAPER_2026-12-10.md) is \(\texttt{012364578}\), original mode 0, \(\texttt{[[6,1],[8,1]]}\), with fixed score \(3([5<4]+[4<6])-2\). Fix the actual exterior tape and the literal placements of \(0,1,2,3\), including actual shared-gap orders. The true marked chains to insert are \(4<7,5<8\); 6 is independent of them and all these names follow \(0,1,2\). Call their genuine physical window lengths \(a,b,c,d,e\) for \(4,5,7,8,6\) after the latest base. Each is a prefix of the ordered real hole list to its exterior deadline. Ignore empty accounts. Actual D9 gives \(1\le a\le c\le7,\ 1\le b\le d\le7,\ 1\le e\le6\) (exterior caps at most 5 for the roofs and 4 for 6, and the at most one extra hole from actual 3).

First put \(4<7\) in actual slots \(i\le j\), \(i<a,j<c\), with their unique real order at a tie. On that scaffold put
\[
 B=b+[i<b]+[j<b],\quad D=d+[i<d]+[j<d],\quad
 E=e+[i<e]+[j<e],\quad X=i+1,\quad I=\min(E,X).
\]
Return the other chain \(5<8\) in real slots \(r\le t,\ r<B,t<D\). The number of true completions by 6, and the number of those before 4, respectively, are
\[
 M=E+[r<E]+[t<E],\qquad U=I+[r<I]+[t<I].
\]
Hence the exact score of this physical placement is
\[
 M(1+3[r<X])-3U.
\]
This is a single signed identity, not separate worst bounds for \(5<4\) and \(4<6\). It preserves every literal same-slot order; 6 is free to fall before, between or after the returned pair precisely as its real slot permits.

## Shared finite ordinal check

There are \(28^2\cdot6=4704\) allowed **length tuples**, not exterior tapes, native references or source cutoff vectors. The guard sums the displayed identity before testing its sign. For \(e=1,\ldots,6\) the row minima are \(45,60,75,90,105,120\), each attained at \(a=b=c=d=1\). These values are valid for all genuine nonempty scaffolds by inclusion in the certified length region. There is always a genuine nonempty all-early scaffold in the marked ideal, so the native tape is strict. The arithmetic is independently checked against the following literal subset recurrence: each step inserts one of the five actual marks within its allocated physical hole prefix, and a boundary can be crossed only after all marks whose prefix ends there have been placed. No original exterior uncertainty is resolved by the check.

~~~python
from itertools import product

def rank_sum(a,b,c,d,e):
    n = s = 0
    for i in range(a):
        for j in range(i,c):
            B,D,E=(v+int(i<v)+int(j<v) for v in (b,d,e))
            X,I=i+1,min(E,i+1)
            for r in range(B):
                for t in range(r,D):
                    M=E+int(r<E)+int(t<E)
                    U=I+int(r<I)+int(t<I)
                    n+=M
                    s+=M*(1+3*int(r<X))-3*U
    return n,s

def literal(a,b,c,d,e):
    # indices 0,1,2,3,4 stand for actual 4,5,7,8,6.
    hats=(a,b,c,d,e)
    pred=(0,0,1,2,0)
    mass=[0]*32
    hits=[0]*32
    mass[0]=1
    for g in range(7):
        due=sum(1<<i for i in range(5) if hats[i]==g+1)
        for S in range(31):
            for i in range(5):
                bit=1<<i
                if g>=hats[i] or (S&bit) or (pred[i]&~S): continue
                add=int(i==0 and bool(S&2)) + int(i==4 and bool(S&1))
                mass[S|bit]+=mass[S]
                hits[S|bit]+=hits[S]+add*mass[S]
        for S in range(31):
            if (S&due)!=due:
                mass[S]=hits[S]=0
    return mass[31],3*hits[31]-2*mass[31]

for e in range(1,7):
    bounds=[]
    for a,b in product(range(1,8),repeat=2):
        for c,d in product(range(a,8),range(b,8)):
            q=rank_sum(a,b,c,d,e)
            assert q==literal(a,b,c,d,e)
            bounds.append(q[1])
    assert min(bounds)==30+15*e
~~~

**Historical finite checkpoint.** No cutoff sign scan is used at this step. This was a **structured finite** replacement for this exact original r10, not a pure-paper proof of the length-guard sign and not a whole-width result.


## Paper replacement: actual 6 has one genuine insertion hole

This is the real ordinal parameter \(e=1\), not an assertion about the source cutoff \(h_6=0\). Keep the original mode-0 reference and signed score. For each true fixed 7 slot \(j\), sum over its actual initial segment \(0\le i\le\min(j,a-1)\) for 4. Write \(Q(B,D)=BD-B(B-1)/2=\sum_{r=0}^{B-1}(D-r)\), with \(B\le D\le9\).

At \(i=j=0\), \(E=3,I=1\); the contribution from \(r=0\) is \(10D+9\), while \(r=1,2\) give \(2D\) and higher \(r\) give zero. This row is exactly \(12D+9=12d+33\ge45\). For \(i=0<j\) one has \(E=2,I=1\). The \(r=0\) subtotal is \(6D+5\), \(r=1\) gives one, and higher \(r\) give \(-(D-r)\); thus the row is \(8D+5-Q(B,D)\).

For \(i\ge1\), \(E=I=1\), and the true extra care at the first hole adds \(D+1\) to the total mass and to the mass with \(r<i+1\). Hence the exact row is
\[
 D+1+3Q(\min(B,i+1),D)-2Q(B,D).
\]
It is positive when \(i\ge b\), because \(B=b\le i+1\). In the remaining initial segment \(i<b\), \(B,D\) are constant at fixed \(j\). For \(i\ge3\), if \(B>i+1\), the row is at least \(13D-17-D(D+1)>0\) for \(5\le D\le9\); otherwise the row is positive directly. Thus we need only the three initial prefixes through \(i=0,1,2\) as applicable. Using \(Q(B,D)\le D(D+1)/2\), these are at least
\[
 8D+5-\tfrac12D(D+1)>0,\quad
 15D+3-\tfrac32D(D+1)\ge3,\quad
 25D-5-\tfrac52D(D+1)\ge-5 .
\]
These inequalities are concave quadratics on \(2\le D\le9\). A present \(j=1\) uses just the first two cases and gives at least 3. At most five true later \(j\)'s each owe at most five, covered once by the mandatory \(j=0\) reserve on the very same exterior. Thus a nonempty tape has at least 23 (or at least 45 when only \(j=0\) occurs). All tied orders here are actual orders on the stipulated chain. This removes the \(28^2=784\) length obligations with \(e=1\); 3,920 remain finite for \(e\ge2\) at this checkpoint. These are not width-four keys.


## Paper replacement for every other genuine length of 6

Fix the same actual exterior and native base. Treat the first \(e\) positions of 6 as an ordinal prefix in the actual holes, in order to compare with the first \(e+1\). This is a proof operation on the true-slot formula, not a change of the original poset, tape, terms paid, or type of any mark. At fixed \(i,j\) the terms \(B,D,X=i+1\) do not change. If \('\) indicates the longer prefix, then \(E'-E=1+[i=e]+[j=e]\). The effect in each returning \((r,t)\) is exactly
\[
 (1+3[r<X])\,\Delta M-3\Delta U
\]
with the real same-hole indicators in \(M,U\).

* If \(i<e\), the quantity \(I=X\) stays fixed; all new \(M\) terms have positive multiplier and there is no loss. In particular the actual \(i=0\) row, at any fixed \(j\), gains at least \(4D_0\) just from its actual choices \(r=0,t=0,\ldots,D_0-1\). Here \(D_0\ge2\).
* If \(i=e\), the real increase in \(U\) is \(1+[r=e]+[t=e]\), while the increase in \(M\) is at least \(2+[r=e]+[t=e]\). A term with \(r<X\) gains at least 5; a term with \(r\ge X\) can lose at most 1 (then \(\Delta U=1\)). Thus the row gains at least \(6Q(\min(B,X),D)-Q(B,D)\ge0\), using \(X\ge2\) and \(B\le D\le9\). When \(B>X\), the latter follows from \(6(2D-1)-D(D+1)/2>0\).
* If \(i\ge e+1\), both increases equal \(1+[r=e]+[t=e]\). Each added same-hole indicator has positive sign: \(r=e\) or \(t=e\), with \(r\le t\), gives \(r<X\). For \(i\ge3\) the base increase is at least \(3Q(\min(B,X),D)-2Q(B,D)\ge0\), since if \(B>X\ge4\) it is at least \(-D^2+11D-18\ge0\) on \(5\le D\le9\). Otherwise every term is positive.

Only \(e=1,i=2\) can lose. If \(B\le3\) it does not. Otherwise its base change is at least \(-D^2+8D-9\). The two same-hole additions \(r=1\) and \(t=1\) occur respectively \(D-1\) and two times, with the actual \((1,1)\) using both independent additions, so the total increase is at least \(-D^2+9D-8\ge-8\) on \(4\le D\le9\). A fixed actual \(j\) prefix containing \(i=2\) contains \(i=0\) as well because the true 4 slot set is an initial interval. The gain \(4D_0\ge8\) on that fixed \(j\) pays the one exceptional decrease once. No gain from a different actual exterior or different \(j\) is drawn.

Thus the sum for every fixed true 7 position, and hence the native score on the true exterior, is weakly increasing with \(e\) in the genuine length range. Its \(e=1\) base is strictly positive by the preceding paper argument. The entire original \(r10\) is paper; the remaining 3,920 old tuples do not have to be checked. The archival finite verifier above is a diagnostic and not a proof premise. Fixed references \(r1,r7\) and their shared kernel are unaffected.
