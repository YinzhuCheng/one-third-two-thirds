# Width four §5.1 #498 r9: true chain-hole monotonicity

The [pinned native source](./D9_W4_NATIVE_498_R2_R6_R11_SHARED_TRUE_TWO_CHAIN_PAPER_2026-12-10.md) gives \(\texttt{012358467}\), original mode 0, \(\texttt{[[14,1]]}\), paying the single true comparison \(4<8\). Keep the original \(0,1,2,3,6\) scaffold and the actual exterior tape. All four returned labels are released after the latest of \(0,1,2\); the true chains are \(4<7\) and \(5<8\). Let \(a,b,c,d\) be the cardinalities of their actual prefix hole intervals, respectively. Any nonempty scaffold has \(1\le a\le c\le8\), \(1\le b\le d\le8\). This uses the true exterior caps at most 5 and the at most two extra holes from actual 3 and 6. Empty scaffolds count zero.

Choose the physical holes \(i,j\) for \(4,7\), where \(0\le i<a,\ i\le j<c\); a tie has the unique actual order \(4<7\). The new hole lengths of \(5,8\) are \(B=b+[i<b]+[j<b]\), \(D=d+[i<d]+[j<d]\). For \(5,8\) insert \(0\le r<B,\ r\le t<D\), a tie having true order \(5<8\). The signed score \(3[4<8]-1\) is \(+2\) if \(t\ge i+1\), and \(-1\) otherwise. Denote the full true scaffold sum by \(S(a,b,c,d)\).

## Adding an actual right-chain hole cannot reduce the full signed sum

First increase \(d\) by one with \(b\) fixed. For \(i<d\), the lengths \(D\) grow by at least one and each extra \(8\) hole occurs past actual 4; it adds at least \(2b\) for each actual \(j\). For \(i=d\), \(B=b\), and there are at least two extra holes: the first can lose \(b\), but the second pays \(2b\). For \(i>d\), \(B=b,\ D=d\) originally, and a single added hole costs at most \(b\). To bound the total when any \(i>d\) occurs, keep just \(i=0\) from the first group, \(i=d\) from the second, and allow every negative row until \(c-1\). The increment is at least
\[
 b\left(2c+(c-d)-\frac{(c-d-1)(c-d)}2\right)>0.
\]
In fact \(2\le c-d\le c-1\), and the expression in parentheses is minimized at \(c-d=c-1\) on this interval; its value there is \(3c-1-(c-2)(c-1)/2>0\) for \(3\le c\le8\). If no such negative row occurs, every increment is nonnegative.

Now increase \(b<d\) by one with \(d\) fixed. For \(i<b\), the first new \(5\) hole is \(r=B>i\), so it adds at least \(2(D-B)\ge2(d-b)\). Further holes in these rows are also nonnegative. For \(i=b\), the first two new holes are \(r=b,b+1\), since the actual 4 lies in old slot \(b\). Here \(D\ge d+1\). The first can lose at most 1 at \(t=b\) and earns at least \(2(d-b)\) from later 8 holes; the second earns at least \(2(d-b)\). Thus the row gains at least \(d-b\) for each actual \(j\). For \(i>b\), just the hole \(r=b\) is added, and the number of potentially negative 8 holes is at most \(d-b\): if \(i<d\) at most \(i-b+1\), and otherwise \(D=d\). The same displayed bound with \(d\) replaced by \(b\) and multiplier \(d-b\) pays the total. This proves both monotonicity statements without requiring individual hole scores to be nonnegative.

## Shortest right chain gives a positive common bound

First increasing \(d\) from 1 to its actual value at \(b=1\), then increasing \(b\) while \(b\le d\), shows \(S(a,b,c,d)\ge S(a,1,c,1)\). For \(b=d=1\), the score at \(i=j=0\) is 9. At \(i=0,j\ge1\) it is 3 each; at \(i\ge1\) it is \(-1\) each. Thus
\[
 S(a,1,c,1)
 =9+3(c-1)-\sum_{i=1}^{a-1}(c-i)
 \ \ge\ 3c+6-\frac{c(c-1)}2 \ \ge\ 2
\]
for \(1\le a\le c\le8\), with the last inequality by the two endpoints of a concave quadratic. Some genuine scaffolds always exist (take the marked base early); unusable ones are empty. Hence the original r9 is strictly paper-positive per true exterior tape. There is no return-cap cutoff scan and no use of the signed banks of another reference. The scope is exactly this original reference, not whole #498.
