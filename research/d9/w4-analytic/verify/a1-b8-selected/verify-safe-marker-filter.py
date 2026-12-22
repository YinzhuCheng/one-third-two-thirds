"""Validate true-role selected-marker membership against regenerated numeric receipts.

The full eight numeric receipt logs are not included. This filter does not prove
a bound by itself. It independently checks transport of actual recorded failures.
"""
from pathlib import Path
import gzip,re,sys

def key(D,O):
    inv={v:i for i,v in enumerate(O)}
    rem={v:2+i for i,v in enumerate(x for x in O if 2<=x<=8)}
    rem.update({0:0,1:1,9:9})
    return tuple(rem[v] for v in O),tuple(sum(1<<inv[j] for j in range(10) if D[v]>>j&1) for v in O)

def orders(D,F,O=(1,),m=2):
    if m==1023:
        yield O
        return
    for v in range(10):
        if m>>v&1 or D[v]&~m or F[v]&~m: continue
        if 2<=v<=8 and D[v].bit_count()>=2 and not m&1: continue
        yield from orders(D,F,O+(v,),m|1<<v)

def rows(file):
    return {tuple(map(int,l.split())) for l in Path(file).read_text().splitlines()}

original=[f'w4_A1B8_compact_{st}{i}.txt.gz' for st in ('first','next') for i in range(4)]
force,groups,bad,n_bad={},{},set(),0
for path in sys.argv[1:] or original:
    lines=gzip.open(path,'rt') if path.endswith('.gz') else open(path)
    with lines:
        for l in lines:
            if l.startswith('FORCED '):
                _,gid,*axs=l.split();gid=int(gid);assert gid not in force
                F=[0]*10
                for z in axs:
                    u,v,mx=map(int,z.split(','));assert mx<=0;F[u]|=1<<v
                force[gid]=F
            if l.startswith('GROUP '):
                gid=int(l.split()[1]);assert gid not in groups;groups[gid]=path
            if l.startswith('FAIL '):
                m=re.match(r'FAIL \d+ base (.*?) masks (.*?) order (.*?) best ',l)
                assert m is not None
                D=list(map(int,(m[1]+' '+m[2]).split()));O=list(map(int,m[3].split()))
                bad.add(key(D,O));n_bad+=1
assert set(groups)==set(force)
P={}
for l in Path('w4_A1B8_profiles1.txt').read_text().splitlines():
    if l.startswith('PROFILE '):
        _,g,*D=l.split();P[int(g)]=tuple(map(int,D))
wanted=rows('w4_A1B8_wanted_first5000.txt')
safe=rows('w4_A1B8_safe_first5000.txt')
assert {P[g] for g in groups}==wanted
new={P[g] for g in groups if force[g][1] or all(key(P[g],O) not in bad for O in orders(P[g],force[g]))}
assert (len(groups),len(new),len(bad),n_bad)==(5000,4986,14,14)
assert new==safe
print('5000 attempted, 14 original proposal role failures, 4986 safe, zero physical-mask differences')
