# Width four §5.1 #498 r10: a structured guard on five real hole lengths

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

No cutoff sign scan is used. This is a **structured finite** replacement for this exact original r10, not a pure-paper proof of the length-guard sign and not a whole-width result.
