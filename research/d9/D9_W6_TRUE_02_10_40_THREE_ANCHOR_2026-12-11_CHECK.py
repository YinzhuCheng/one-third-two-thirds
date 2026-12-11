from itertools import product, combinations_with_replacement
from math import factorial, prod
from collections import Counter
anchors=[(range(4,7),(3,4),range(5)),((5,6),(3,),range(4)),((6,),(3,),range(4))]
bands=[(3,4,5),(3,4,5),(3,4)]
types=[(1,1),(1,2),(1,3),(2,1),(2,2),(3,1)]
def allowed(a,b,s):
    return tuple(sorted(set(bands[s]+tuple(range(4-a,3))+tuple(range(6,5+b))+
                      ((5,) if s==2 and b>=2 else ()))))
def sign(x): return (x>0)-(x<0)
def tri(i,j,k): return sign(j-i)+sign(k-j)+sign(i-k)
def moment(a,b,k,sh):
    totals=[0]*4
    for s in range(k+1):
        if 5 in sh and s!=2:continue
        I=bands[s]
        for C,X,Y in product(*anchors[s]):
            n=Counter((C,X,Y)+sh);f=prod(factorial(w) for w in n.values())
            D=sum(n[g]+1 for g in I)
            for g in allowed(a,b,s):
                W=f*(n[g]+1)*prod(D+int(g in I)+j for j in range(2-len(sh)))
                nc=tri(C,g,X)+tri(C,g,Y)
                nx=-tri(C,g,X)+tri(X,g,Y)
                d=sum(sign(u-g) for u in (C,X,Y))
                for j,v in enumerate((W,W*nc,W*nx,W*d)):totals[j]+=v
    return totals
def is_ordinary(sh,a,b):
    if 1 in sh and a==3 or 7 in sh and b==3:return False
    if sh.count(1)>1 or sh.count(7)>1:return False
    l=sum(g<=2 for g in sh)+int(a>=2)
    r=sum(g>=6 for g in sh)+int(b>=2)
    return l<=2 and r<=2
def score(vals):
    Z,C,X,D=vals
    return 2*Z-5*max(abs(C),abs(X),abs(C+X)),21*Z+20*D,57*Z-100*D
def run():
    for a,b in types:
        groups=list(sh for t in range(3) for sh in combinations_with_replacement((1,2,6,7),t) if is_ordinary(sh,a,b))
        base=[]; deb=[[0,0,0] for _ in range(2)];mins=[[10**9]*3 for _ in range(3)]
        for k in range(3):
            for sh in groups:
                zz=moment(a,b,k,sh)
                lam=prod(factorial(v) for v in Counter(sh).values())
                assert all(v%lam==0 for v in zz)
                sc=score(zz)
                if sh:
                    for j,v in enumerate(sc): deb[len(sh)-1][j]=max(deb[len(sh)-1][j],-v)
                else: base.append(sc)
                mins[k][len(sh)]=min(mins[k][len(sh)],sc[0])
                print(f'{a}{b}',k,''.join(map(str,sh)) or 'B0',lam,*(v//lam for v in zz),*sc)
        print('summary',f'{a}{b}',list(map(min,zip(*base))),deb,mins)
if __name__=='__main__':run()
