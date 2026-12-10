# Width seven: named blocker witnessing in the saturated no-center branch

In an actual maximum antichain of a D9 width-seven poset, fix true exterior side orders, not an interleaving. With no visible 00 and exactly one depth-one label, saturation makes the two actual 11 labels have opposing hidden one-unit allocations under the no-balanced-pair assumption. Write their actual lower and upper incomparable sets as
```
x: ({L1,α},{R1});   y: ({L1},{R1,β}).
```
Use central-outward indexing; α precedes L1 in the fixed lower side order and β is after R1 in the upper order. The two saturated one-wing witnesses can be chosen as
```
z: ({L1,L2,γ}, ∅);  w: (∅, {R1,R2,δ}).
```
For example if the deep left type 30 is absent, the two 20 labels saturate the opposite hidden assignments, one of them supplies the full true lower set above. This last selection is a necessary constraint of the no-balance branch, not a property of an arbitrary assignment of hidden allowances. The proof below starts with this real configuration and the standard single-blocker inequality.

If α≠γ then |B(x,z)|≤1 and α<z; a lack of balance forces Pr(x<z)<1/3. Let E={x<α}. Swapping x and α in an original full extension in E is legal without fixing any fiber: every actual predecessor of α must be on the lower side, precede α in the fixed true side order, and hence cannot be L1 (the only other lower incomparable to x). So it already is below x. Every true successor of x is upper and therefore above z, since z has no upper incomparable, hence follows α. All constraints of the remaining labels are unchanged. The map is injective into {x<z} without E, so Pr(E)<1/6. The dual argument when β≠δ gives Pr(F)<1/6 for F={β<y}. The opposite x/y order has no blocker and the forward order exchanges iff neither E nor F occurs, so 2Pr(y<x)=1−Pr(E∪F)>2/3. Thus the no-balanced-pair assumption is impossible in the nonsharing branch. The witness criterion is more general than the visible named type if an alternative actual witness offers the same blocker and successor restrictions.

## True shared-blocker countercontrol
Use five lower and five upper exterior points, each side an antichain, all lowers before all uppers. Set actual incomparable sets on seven marks p,w,x,y,z,q,t as follows:
```
        lower   upper
p       4       12
w       ∅       124
x       15      1
y       1       14
z       125     ∅
q       12      5
t       145     ∅
```
Take lower side order L5,L4,L3,L2,L1 and upper order R1,…,R5. This physical poset has width seven and maximum incomparable degree nine. The visible windows are 02,02,11,11,20,20,10; both equalities α=γ=L5 and β=δ=R4 really occur. Independent ideal count: overall N=213573804, N(x<y)=118146552, so x,y are balanced in this fixture. Thus neither side's sharing can be discarded by a claim that simultaneous sharing is impossible. It does not refute the conjecture for shared cases; deciding a signed upper bound on Pr(E∪F) or locating actual alternative witnesses remains open.

The original nonsharing fixture and proof were independently checked as well. The localized pair arguments use original uniform extensions, not majority after conditioning on the side orders.
