from functools import cache
from itertools import combinations
from fractions import Fraction
D=15
ALL=(1<<D)-1
MARK=tuple(range(5,10))
CASES={
 'unique_7140':([0,1,3,7,15,0,7,7,31,31,103,1127,3583,7679,15871],7140,(4,7),3990),
 'unique_1374':([0,1,3,7,15,0,7,31,31,31,639,1663,3967,8063,16255],1374,(4,5),540)
}
def census(a):
 for i in range(D):
  assert not (a[i]>>i&1)
  assert all(not(a[j]&~a[i]) for j in range(D) if a[i]>>j&1)
 def cmp(i,j):return (a[i]>>j&1) or (a[j]>>i&1)
 degree=max(sum(not cmp(i,j) for j in range(D) if i!=j) for i in range(D))
 assert degree<=9 and all(not cmp(i,j) for i,j in combinations(MARK,2))
 for A in combinations(range(D),6):assert any(cmp(i,j) for i,j in combinations(A,2))
 maximums=[A for A in combinations(range(D),5) if all(not cmp(i,j) for i,j in combinations(A,2))]
 @cache
 def nexts(s):return tuple(i for i in range(D) if not (s>>i&1) and not(a[i]&~s))
 @cache
 def backward(s):
  return sum(backward(s|1<<i) for i in nexts(s)) if s!=ALL else 1
 p={0:1}; H=[[0]*D for _ in range(D)]
 for s in range(ALL):
  z=p.get(s,0)
  if not z:continue
  for j in nexts(s):
   next=s|1<<j;p[next]=p.get(next,0)+z
   cnt=z*backward(next)
   for i in range(D):
    if s>>i&1:H[i][j]+=cnt
 N=backward(0)
 assert N==p[ALL] and all(H[i][j]+H[j][i]==N for i,j in combinations(range(D),2))
 balanced=[(i,j,H[i][j]) for i,j in combinations(range(D),2)
           if not cmp(i,j) and N<=3*H[i][j]<=2*N]
 return degree,maximums,N,H,balanced

for name,(a,want_N,(i,j),want_hit) in CASES.items():
 degree,As,N,H,balanced=census(a)
 assert As==[MARK] and N==want_N and (i,j,want_hit) in balanced
 assert all(3*H[i][j]<N or 3*H[i][j]>2*N for i,j in combinations(MARK,2))
 print(name,"width",5,"Delta",degree,"N",N,"marked forward",
       [H[i][j] for i,j in combinations(MARK,2)],"outside balanced",i,j,Fraction(want_hit,N))
