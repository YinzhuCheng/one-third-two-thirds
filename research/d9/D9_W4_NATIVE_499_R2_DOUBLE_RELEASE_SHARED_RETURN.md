# Native width 4, §5.1 record #499 reference 2: signed double-release columns and a shared true 3-return

> **Dependency update:** [The symbolic sign replacement](./D9_W4_NATIVE_499_R2_PAPER_SIGN_REMOVAL_2026-12-11.md) proves the local bounds used below without a 5124-profile check. This note remains the original true-slot and 3-return derivation; its finite verifier is historical for r2.

**Result:** structured mixed (small five-length local column kernel plus a paper same-exterior repair), not a full source-cutoff scan or an all-paper claim. For each *fixed exterior linear extension*, the complete \(3(N_{54}+N_{78})-2N\) aggregate is at least **108**. Here \(N_{uv}\) counts the event \(u<v\). This note adds only native #499 reference 2; refs 3 and 8 were separately proved. Of the eight remaining when this task began, the true named scores have no further exact duplicate.

## Native source

Fresh read from Fathi v22 original archive `research-session-20261106-0758-fathi-v22-delta9-audit.zip`, member `.../Balanced_Pairs_Sequel/research/current/continuation_085/verification/degree_nine/singleton_two_leaf/independent/packet.json`, SHA-256 `31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1`; record `packet[0].records[499]` (zero-based). Core masks \((0,0,1,1,7,7,7,23,55)\). Ref 2 literally `012345687`, mode 0, `[[6,1],[15,1]]`. The colex incomparable pairs 6 and 15 are unordered 45 and 78. The literal has 4 before 5 and 8 before 7, so the paid arrows are actual \(5<4\) and \(7<8\). The new relations relative to #498 must keep \(4<7\), \(5<8\), **and \(4<8\)**. Label 6 has only core predecessors \(0,1,2\) and no core successors; 3 has just predecessor 0 and no core successors. Mode 0 is unconditional on exhausting the true pivot neighborhood; the argument never assumes exhaustion, swaps actual roofs, or reorders the exterior.

After colex decoding all unprocessed siblings other than r2, their paid sums are r1 \(5·21+43+4·54+6·65+4·76+3·87\); r4 \(43+64+2·56\); r5 \(4·64+4·56+78\); r6 \(53+3·45+3·87\); r7 \(53+2·45+78\); r9 \(54+46\); r10 \(46+78\). These are not certified here.

## Exact true columns

Fix the exterior order. Hold the true positions of actual \(0,1,2,3\) relative to one another and to that entire exterior. Shorthand \(s\) is the exterior gap (number of preceding exterior labels) of the latest actual \(0,1,2\). No roof can precede that latest mark. All five remaining labels have initial prefix intervals among the numbered insertion holes after that mark: lengths \(a,b,c,d,e\) for actual \(4,5,7,8,6\). If \(h_v\) is the number of exterior elements strictly before the first exterior successor, its length is \(h_v-s+1+\chi_v\), where \(\chi_v\) records whether actual 3 follows the latest base and is in an exterior gap \(\le h_v\). This is exact even for ties with actual 3: it marks the extra distinct hole beside 3. Since the selected core is an ideal, no exterior predecessor of a core label has been suppressed. Positive holes are guaranteed by feasibility of the induced retained word. Relations with exterior labels impose prefix cutoffs only.

The caps from D9 are \(h_3\le2,\ (h_4,h_5,h_7,h_8,h_6)\le(6,5,5,6,4)\); count each label's original incomparable neighbors within the core first. The true orders give \(a\le c\), \(a,b\le d\). Thus the safe relaxed five-length domain is
\[
1\le a\le c\le7,\quad 1\le b\le7,\quad \max(a,b)\le d\le8,\quad 1\le e\le6.
\]
No fictitious reduction of the actual cap 6 of 4 or 8 has been made.

Insert \(4<7\) in old holes \(0\le i<a,\ i\le j<c\), with exactly one true order if \(i=j\). The enlarged prefix lengths for \(5,8,6\) respectively are
\[
B=b+[i<b]+[j<b],\quad D=d+[i<d]+[j<d],\quad E=e+[i<e]+[j<e].
\]
Now put \(5<8\) in ranked holes \(r\le t\), with \(I=i+1\le t<D\) (the **real \(4<8\) release**), \(0\le r<\min(B,t+1)\). The other paid inequalities are \(5<4\) iff \(r\le i\), and \(7<8\) iff \(t\ge j+2\). Since 6 is truly independent of all four roofs, its number of actual positions is \(E+[r<E]+[t<E]\). When several labels share a prior hole, these are ranked insertion holes and both real incomparable orders are counted; the comparable same-hole orders 4<7 and 5<8 still each count once.

Set \(U=\min(B,t+1)\), \(J=\min(U,i+1)\), \(V=E+[t<E]\). The exact whole-column score is
\[
(3[t\ge j+2]-2)(VU+\min(U,E))+3(VJ+\min(J,E)).
\]
The signed balance \(S(a,b,c,d,e)\) sums this over \(i,j,t\). In particular, the two paid comparisons and silent 6 are always accounted for on the same words, not maximized separately.

## Local finite residue (5124 five-length boxes, not original cutoff tapes)

The only nonpositive boxes of the above formula are \(a=1,b=d\) with the following possibilities:

| \(b=d\) | \(c\) | \(e\) | exact score |
|---:|---:|---:|---:|
|1|6|6|0|
|2|6|4–6|\(20-5e\)|
|1|7|2–6|\(3-2e\)|
|2|7|2–6|\(8-9e\)|
|3|7|3–6|\(39-15e\)|

There are 18 such boxes; the remaining 5106 have minimum 1. On the length domain with all five coordinates \(\ge2\), the minimum is 50. Relevant return banks satisfy:
- \(S(2,2,6,2,e)\ge70\), and \(S(2,2,7,2,e)=48+e\), for \(2\le e\le6\).
- \(S(2,3,c,3,e)\ge134\) for \(c=6,7,\ 2\le e\le6\); at \(e=6\) the same minimum is 171.
- \(S(2,4,c,4,e)\ge290\) for \(c=6,7,\ 2\le e\le6\).

The runnable below verifies both the column formula against independent direct insertion count and these finite obligations. This is the only load-bearing finite stage.

## Shared actual-3 repair

Within the same exterior and same retained actual order/positions of \(0,1,2\), take every nonpositive source with \(a=1,b=d,c\ge6\). The equality \(b=d\) implies actual \(h_5=h_8\): the integer function \(h\mapsto h-s+1+\chi(h)\) is strictly increasing. The equality \(a=1\) implies \(h_4=s\) and \(\chi_4=0\).

Place genuine 3 in the real hole **immediately after the latest 012 in that very exterior gap \(s\)**, still after 0. If it was later than the latest 012, it already lay no earlier than exterior gap \(s\) and its actual deadline permits the return. If it was earlier, \(\chi_7=0\), and \(c\ge6\) plus actual \(h_7\le5\) forces \(s=0\), again legal. No third location exists: if 3 were already after latest 012 within gap \(s\), then \(a\ge2\). This preserves exterior authority and all actual relations; all five dependent hole counts now accrue their real extra slot beside 3, so they increase by 0 or 1, and in particular \(a'=2,\ b'=d'\in\{2,3,4\}\), \(c'\in\{6,7\}\), \(2\le e'\le6\).

There is one return per fixed retained \(012\)+exterior tape and no sharing with another tape or any source (\(a'=2\)). The inverse carries the same true fixed \(012\) positions and exterior. At most two old 3 positions are after 0 but before latest 012 in gap 0 when eligible; at most two are later exterior gaps, since \(h_3\le2\), and each such gap contains only its one possible place for the retained 3. Count all the negative source balances together before charging the donor.

- If \(b'=2\), then \(h_5=h_8=s\). Any source has \(b=d=1\) (its 3 is not after latest 012 in gap \(s\)). Earlier positions cannot be negative: \(c\le6,e\le5\). When \(c'=6\) even late sources are nonnegative; if \(c'=7\), each of at most two actual late sources owes at most \(2e'-3\), and the donor leaves at least \(48+e'-2(2e'-3)=54-3e'\ge36\).
- If \(b'=3\), earlier sources have \(c\le6,e\le5,b=2\), so they owe at most 5 each. At most two late positions owe at most 37 each if \(e'\le5\), or 51 each if \(e'=6\). The net reserve is at least \(134-10-74=50\), or \(171-10-102=59\), respectively.
- If \(b'=4\), even the four-source bound \(4\cdot51\) leaves \(290-204\ge86\).

Every fixed true exterior and every feasible retained \(012\) tape therefore has nonnegative combined score after consistently paying its own negative positions of actual 3. For the three actual orders 012, 021, 102 with all three early in exterior gap 0, there is always the genuine after-latest 3 scaffold. All its five lengths are at least 2, so if there is no charge it supplies at least 50, and if charged it leaves at least 36. These three tapes are disjoint and yield a complete score of at least 108. This argument only uses physical true caps from D9, not the particular width-four first-exterior disjunction. In particular a prior tempting shortcut, "all b=d>=2 nonpositive are excluded because 3 is late and a width gate applies," is not a valid general argument: 3 can be **earlier** than the latest base. The repair explicitly handles that case without any mode1 assumption.

## Genuine native negative/donor, two source slots on one exterior

Take the actual core above and append exterior chain on labels 9..13 with **full predecessor masks** \((311,823,1855,3903,8063)\). Because first exterior includes real 8 it cannot lexicographically displace that last native ideal selection. Transitive incomparability degrees are \((1,3,2,9,3,4,9,9,3,3,3,2,2,1)\); \(0<2<4<7\), \(1<5<8<9<10<11<12<13\), and singletons 3,6 cover by four chains, and actual {3,4,5,6} is an antichain. This is exact width 4 and degree 9. Both first exterior labels are genuinely incomparable with 3, so this is **nonterminal**. True h is \((0,0,0,2,0,0,4,5,0)\).

For fixed actual 012 in that order and all early, actual 3 in either gap 1 or gap 2 has \((N,N_{54},N_{78},S)=(168,79,30,-9)\) and same lengths \((1,1,7,1,6)\). The real after-012 gap-0 donor has \((642,296,150,+54)\), lengths \((2,2,7,2,6)\), and pays both sources with 36 remaining. Complete original exterior tape gives \((3599,1672,765,+113)\). The DP tallies can be reproduced by adding true conditioning edges to mark the desired retained order, then recursing over downsets, counting 54 when 4 is appended after 5 and 78 when 8 is appended after 7.

## Small verifier

```python
from itertools import product
def Z(a,b,c,d,e):
    score=full=0
    for i in range(a):
      for j in range(i,c):
        B=b+(i<b)+(j<b)
        D=d+(i<d)+(j<d)
        E=e+(i<e)+(j<e)
        for t in range(i+1,D):
          U=min(B,t+1); J=min(U,i+1); V=E+(t<E)
          score+=(3*(t>=j+2)-2)*(V*U+min(U,E))+3*(V*J+min(J,E))
          for r in range(U):
            for z in range(E+(r<E)+(t<E)):
              full += 3*((r<=i)+(t>=j+2))-2
    assert score==full
    return score
def expected(a,b,c,d,e):
    if a!=1 or b!=d:return None
    if c==6 and b==1 and e==6:return 0
    if c==6 and b==2 and e>=4:return 20-5*e
    if c==7 and b==1 and e>=2:return 3-2*e
    if c==7 and b==2 and e>=2:return 8-9*e
    if c==7 and b==3 and e>=3:return 39-15*e
guards=[]
for a,b,c,d,e in product(range(1,8),range(1,8),range(1,8),range(1,9),range(1,7)):
    if not(a<=c and max(a,b)<=d):continue
    val=Z(a,b,c,d,e); v=expected(a,b,c,d,e)
    assert (val>0) if v is None else (val==v)
    guards.append(((a,b,c,d,e),val))
assert len(guards)==5124 and sum(v<=0 for _,v in guards)==18
assert min(v for _,v in guards if v>0)==1
assert min(v for p,v in guards if min(p)>=2)==50
for e in range(2,7):
    assert Z(2,2,6,2,e)>=70 and Z(2,2,7,2,e)==48+e
    for c in (6,7):
        assert Z(2,3,c,3,e)>=(171 if e==6 else 134)
        assert Z(2,4,c,4,e)>=290
```


## Why the previous #498 same-score proof does not transfer directly

It is legitimate to drop the *single inner edge* \(4<8\) as an auxiliary extension model while keeping each actual exterior incidence unchanged; do not claim the enlarged object is the canonical #498 source. Every word newly restored by that deletion has \(5<8<4<7\), hence pays \(54\) but not \(78\), and contributes exactly \(+1\). Thus the precise identity on each retained tape is \(S_{499}=S_{\mathrm{drop}(4<8)}-\#\{8<4\}_{\mathrm{drop}(4<8)}\). The new release removes only positive words. This accounts for the distinct negative signatures and explains why the prior true signed roofs cannot be used unchanged.