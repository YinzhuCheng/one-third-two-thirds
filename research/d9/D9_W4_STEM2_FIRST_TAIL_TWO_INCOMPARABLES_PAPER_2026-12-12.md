# A paper first-tail rank bound for the true two-label private stem

**Scope.** Use the 085 singleton minority entrance of the D9 proof. There are two actual minima, the minority private ideal is the singleton \(\{b\}\), the opposite private ideal \(A=P\smallsetminus\uparrow b\) has at most nine labels, and it begins with the two forced private labels \(a_1<a_2\). The remaining private tail is \(H\). Assume no balanced pair. Use the actual strict two-thirds reference order, not a reference chosen after conditioning. On \(A\cup\{b\}\) it is \(a_1,a_2,b,x,\ldots\), where \(x\) is the first actual tail label in that order. Crucially, \(b\) precedes every tail label in this fixed majority reference. This is the paper entry lemma of the pinned 085 source (singleton_stem/rank_lemma.md), which includes the \(|A|=9\) argument ruling out one exceptional tail label before \(b\). The fixed comparisons therefore give \(\Pr(b<a_2)<1/3\) and \(\Pr(b<x)>2/3\).

**First-tail gate.** Suppose the true tail has at most two labels incomparable with \(x\). This is a condition on the actual induced tail poset, not on the number of possible exterior positions.

Delete \(b\) from an originally uniform full extension, and use the induced law on complete retained words. It is generally not uniform. Conditional on that word, the \(n=t+1\) actual legal insertions of \(b\) are uniform, where \(t\) counts the initial letters in \(A\). Indeed, all non-private letters are above \(b\), so the cut for its insertions is just before the first such letter. We have \(1\le n\le10\). Let \(r\) be the number of tail labels before \(x\) in the retained word. Every tail label comparable with \(x\) is after it in the actual poset, since \(x\) is first in the fixed reference. Hence \(0\le r\le2\) and \(\mathbb E r<2/3\): each of the at most two remaining reversals against \(x\) has original probability below \(1/3\), and deleting \(b\) preserves that event exactly under the induced law.

The true conditional probabilities at private ranks 2 and \(3+r\) are
\[
 q=\min(1,2/n), \qquad p=\min(1,(3+r)/n).
\]
They remain under the same original law. The following pointwise bound suffices without any exterior cutoff table:
\[
 40p\le -2+70q+7r .
\]
For \(n\le2\), both probabilities are one. For \(3\le n\le3+r\), it follows from \((42-7r)n\le(42-7r)(3+r)=140-7(r-1)(r-2)\le140\). For \(n\ge3+r\), it is equivalent to \(40(3+r)\le140+(7r-2)n\). If \(r\ge1\) the right side is minimal at \(n=3+r\), already proved. If \(r=0\), it is at least \(140-2\cdot10=120\). Taking the original-weight expectation gives \(\Pr(b<x)<13/20<2/3\), a contradiction. The argument is symbolic and has no proof-bearing finite verification.

## Reproducible source join

In the [frozen width-four formal ledger](D9_W4_085_FORMAL_OBLIGATION_LEDGER_2026-12-12.md), the source family is stem2. The naturally labeled predecessor masks encode the true tail in its original candidate-reference order, so \(x\) is position zero. With \(h\) tail labels, the test is \(h-1-\#\{\text{tail masks containing bit zero}\}\le2\). In numeric tuple order (commas between mask values, LF after every key), the exact screened digest is ffd85ca500ba17b2a5105f650f7985b8b7b2293aa3be2d288d09c8f669f5b64e.

| h | one incomparable | two incomparable |
|---|---:|---:|
| 4 | 13 | 13 |
| 5 | 82 | 99 |
| 6 | 710 | 945 |
| 7 | 7904 | 11086 |
| Total | 8709 | 12143 |

The 20,852 keys are all singleton aliases, disjoint from the earlier v-first paper keys. Their finite **membership** computation only tracks progress; it never verifies any sign in the paper proof. This is not coverage of every exact width-four poset, of every stem tail, or of the first-tail \(k\ge3\) regime.
