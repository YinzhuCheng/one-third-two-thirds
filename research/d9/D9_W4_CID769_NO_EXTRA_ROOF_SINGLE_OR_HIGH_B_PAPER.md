# No extra roof: sole B and higher B with two genuine special points

Use the native D9 exact-width-four cid769/r1 entrance on the displayed ten true labels \((0,0,1,1,7,7,23,23,39,87)\), and assume the actual canonical \(K_v\) is exhausted by these labels. Thus there is no additional \(v\)-incomparable roof. This paper covers \(k=0,1,3,4\), where \(k\) is the actual number of exterior labels incomparable to \(u\), and also covers the case that all B labels genuinely miss \(b\). The \(k=2\) cases with a real early B successor of \(b\) and two specials are not asserted. Use the fixed original inverses \(U=u\prec b,V=v\prec u\) and original extension law.

All exterior labels now actually wait for \(v\). The six old roofs form a true ideal with the head, so any B label is incomparable to every old roof. The roof antichain forces the B labels into a real chain of length at most 4 (for \(7,z\), five old fixed misses plus B). When \(k>0\), the last B label is incomparable to the six roofs and \(u\), allowing up to **two** genuine ordinary points incomparable to it; call them special points. The true B predecessors of every such special point are a real initial segment of length at most \(k-1\). A special genuinely needs at least two roofs by the old width-four antichains, hence waits for \(b\). When all B labels miss \(b\), the last B label is also incomparable to \(b\), leaving at most one special. Use \(U\) in this case and at \(k=0\): true words with \(b\) before all ordinary points have the [same factorial \(U\)-centered heads](D9_W4_CID769_M183_ZERO_TO_THREE_B_JOINT_INSERTION.md), positive \(1\) at zero B prefix, positive \(e+1\) at prefix \(e>0\), and zero late term, with every actual special prefix counted. Any excluded original word with an ordinary before \(b\) has true \(u<\text{ordinary}<b\), a positive \(U\) hit.

## Sole B, truly above b

Its complete mask is 11. Use original price \(53/5:1\). The independently checked [conditioned max-gap recovery](D9_W4_CID769_SOLE_B_D11_ANY_SINGLE_EXTRA_ROOF_PAPER.md) gives the ordinary-first proof even for two actual later specials: fifth exterior gap is at six or terminal six, fourth has already genuinely seen 7 and \(z\), and when the first exterior is normal \(X\) already precedes every later chronological exterior label. The original signed baseline \(1106\) in the four-variable case and its true cutoff acceptance are unchanged.

If a true special \(C_1\) comes first, let \(n\) be its actual roof gap and \(m\le6\) the first genuine normal gap or terminal. The same signed formula \(g(n)\) counts the \(X<C_1\) side. If \(C_1<X\), there are \(m-n+1\) true slots through the first normal, plus **one** additional chronological side if a second actual special \(C_2\) comes before that normal (terminal included). Both specials are really incomparable to \(X\), and all four heads are already before the first special. Thus every additional same-gap side has the same genuine increment \(53/5+4-3n\), including a chronological tie of the two specials or a special with the first normal. The exact signed score is \(g(n)+(m-n+1+\varepsilon)(14.6-3n)\), with \(\varepsilon=0,1\) the actual occurrence of this second special on that side. For \(2\le n\le4\) it is strictly positive; at \(n=5,6\) the worst possible scores are \(15.6,6.6\). This closes all one-B cases with no extra roof.

## Three or four B: group by the actual prefix at the second special

Take \(V\) alone for \(k=3,4\) when a B point genuinely requires \(b\). Ordinary-first and one-special-first use the [universal one-special factorial bound](D9_W4_CID769_ONE_EXTRA_ROOF_COMMON_B_CHAIN_PAPER.md), whose head arithmetic only needs \(m\le7,n\ge2\); any later specials here are after the first true normal and hence after the entire B chain. The head law is the same with six roofs.

Now suppose two specials precede the first normal, or terminal. Keep their real chronological order \(C_1,C_2\), their roof gaps \(n_1\le n_2\le m\le6\), and their genuine required B prefixes \(t_1,t_2\le k-1\). In the signed count one may use the \(q=1\) coefficients: larger actual \(q\) only increases each early \(V\) coefficient, with the negative late coefficient unchanged. Write \(H_p(s,n,t)\) for the exact single-special signed score with chain length \(p\), upper gap \(s\), special gap \(n\), and required prefix \(t\). At \(q=1\) the ordinary-first score is
\[
 F_p(s)=\left(4-\frac{3s}{p+1}\right)\binom{s+p}{p}
      +6\binom{s+p}{p-1},
\]
where out-of-range binomials are zero. From the actual early and late prefix counts,
\[
 H_p(s,n,t)=F_p(s+1)+3\binom{s-n+p+1}{p+1}
   -\sum_{i<t}C_i(n)\binom{s-n+p-i}{p-i}
\]
with the same signed low-prefix coefficients \(C_0,C_1,C_2\) as in the cited one-special proof. In particular \(H_p(s,n,p)=F_p(n)\): all \(p\) chain labels are genuinely before that special.

Fix \(p\), the actual prefix length before the literal second special. The earlier true count is \(H_p(n_2,n_1,t_1)\) and its same-law number of later chain placements is \(\binom{m-n_2+k-p}{k-p}\). Sum their product for \(p\ge\max(t_1,t_2)\). This exactly represents the true same-gap sides before and after \(C_2\). If \(t_2\le t_1\), its prerequisite is redundant and the second special adds one genuine post-first-special gap; the result is exactly the positive signature \(H_k(m+1,n_1,t_1)\), where \(m+1\le7\). Otherwise, start from that signature and remove only those true terms with \(p=t_1,\ldots,t_2-1\).

For \(k=3\) a removed \(p=0\) term is negative, \(H_0=4-3n_1\). The only possible positive debit is \(p=1\). With \(t_1=0\), its head is
\[
14-\tfrac12n_1-\tfrac32 n_1^2+(4-3n_1)(n_2-n_1),
\]
positive only at \(n_1=2\), at most 7. With \(t_1=1\), it is \(10+\tfrac52n_1-\tfrac32n_1^2\), positive only at 2 or 3, with values 9 or 4. In just those cases the baseline \(H_3(m+1,n_1,t_1)\) has at least \(3\binom{m-n_1+5}{4}\) of positive reserve: \(F_3(m+2)\ge0\), and requiring \(t_1=1\) increases the score here. Put \(w=m-n_1\). The debit is at most \(9\binom{w+2}{2}\), strictly smaller than the reserve \(3\binom{w+5}{4}\ge15\binom{w+2}{2}\).

For \(k=4\), the five fixed incomparable points at each of \(7,z\) plus four B labels force both genuine specials to wait for \(7,z\), hence also \(r,s\); thus \(n_1\ge4\). The removed terms at \(p=0,1\) are nonpositive. Only \(p=2\) could give a positive debit. Its head is maximal at \(t_1=2\), since \(C_0,C_1<0\), and then equals \(F_2(n_1)\le36\). Its true later multiplier is at most \(\binom42\), so debit is at most 216. The baseline \(H_4(m+1,n_1,t_1)\) is at least \(F_4(m+2)-36\binom{m-n_1+3}{2}\ge804-360=444\), by the cited explicit coefficients, since \(n_1\ge4\) and \(m\le6\). This pays all removed positive mass on the same original word.

All heads, the actual second-special factor and the signed subtraction were independently checked. This is not a claim on the entire \(k=2\) regime or a grade update to cid769.
