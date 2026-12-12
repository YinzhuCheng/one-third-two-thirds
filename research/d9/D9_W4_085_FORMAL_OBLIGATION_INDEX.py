"""D9 W4: Theorem 1.1 (085), v-first only. Formal finite-obligation index.
Usage: python w4_085_formal.py <pinned-archive.zip> [out.jsonl]
No claim of actual entrance realizability, sign verification, or paper credit.
"""
import sys, json, gzip, hashlib, itertools, collections, zipfile
z=zipfile.ZipFile(sys.argv[1])
def rd(s):
 paths=[x for x in z.namelist() if x.endswith('/'+s)]
 assert len(paths)==1
 bs=z.read(paths[0]); print(s,hashlib.sha256(bs).hexdigest())
 return bs
def read(s):return json.loads(rd('independent-remaining-audit/'+s))
def width(p):
 a=[0]
 for i,m in enumerate(p):
  assert m<1<<i
  a += [s|(1<<i) for s in a if not s&m]
 return max(s.bit_count() for s in a)
def encode(p,w):
 return tuple(sum(1<<w.index(x) for x in w if p[v]>>x&1) for v in w)
groups=collections.defaultdict(list)
def emit(f,key,src):groups[(f,key)].append(src)
for e in read('minima/coverage.json')['types']:
 if e['minima']!=3:continue
 p=[0]*3+e['parents']
 assert width(p)==e['max_width']
 if width(p)>4:continue
 n=0
 for w in itertools.permutations(range(len(p))):
  if any(p[v]>>x&1 and w.index(x)>w.index(v) for v in w for x in range(3)):continue
  emit("three_minima",encode(p,w),(e['id'],w));n+=1
 assert n==e['all_reference_orders'] and e['certified']
for refid,h,shapeid,gid,tier,t,p,W in json.loads(gzip.decompress(rd('independent-remaining-audit/stem/reference-index.json.gz'))):
 if width(p)<=3:emit('stem2',tuple(p),(refid,h,shapeid,gid,tier))
for fam,suf in [('three_leaf','singleton_three_leaf/three_leaf_certificates.json'),('two_chain','two_chain/length_two_certificates.json'),('v_first','singleton_two_leaf/independent/packet.json')]:
 d=json.loads(rd('continuation_085/verification/degree_nine/'+suf))
 if fam!='v_first':d=[dict(records=[(e['predecessors'],e['rows']) for e in d],start=[0]*5)]
 for ii,e in enumerate(d):
  for cid,(p,rows) in enumerate(e['records'],1):
   if width(p)>4:continue
   for ri,(w,m,terms) in enumerate(rows,1):
    if m==2:continue # phase change, not a sign test
    emit(fam,(ii,tuple(w.index(x) for x in range(len(e['start']))),encode(p,w),m),(ii,cid,ri,p,w,m,terms))
for e in read('small_lemmas/metadata.json'):
 for name,terms in e['rows']:emit('small',(e['name'],name),terms)
for s in ['two_chain/base_bruteforce.py','minima/four_deadlines.py']:
 rd('independent-remaining-audit/'+s);emit('singletons',s,s)
print('raw',sum(map(len,groups.values())),'keys',len(groups))
print(collections.Counter(f for f,k in groups))
assert (sum(map(len,groups.values())),len(groups))==(60238,52234)
if len(sys.argv)>2:
 with open(sys.argv[2],'w') as out:
  for (f,k),v in sorted(groups.items()):out.write(json.dumps(dict(family=f,key=k,sources=v),separators=(',',':'))+'\n')

