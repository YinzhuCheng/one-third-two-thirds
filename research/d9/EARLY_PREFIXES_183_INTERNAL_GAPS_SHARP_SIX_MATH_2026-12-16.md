# Original-law 183 internal gaps: exact short-end test and the sharp threshold six

Mathematical note, 2026-12-16. This is about an **unnormalized difference of
the original scores** in one fixed exterior word. It is not a new scoring
row, an absolute positivity theorem for arbitrary \(H\), a D9 catalogue
promotion, or a retirement of all §7.41 dependencies.

## 1. Original model, score and disjoint physical gaps

Use the ten-label true lower ideal \(Q\) with one-based predecessor masks
\[
 (0,0,1,1,7,3,31,23,95,127).
\]
Bit \(j-1\) denotes label \(j\). For a complete extension \(\omega\), let
\(f(j)\) be its true one-based position. Use the original scaled score for the
first row of [Early prefixes and conditional insertion, §13.4](https://hexagonmath.org/pdf/2612.02085v1#page=36):
\[
 K=-1362762542+\sum_{j=1}^{10}\alpha_j f(j)
       +3000\sum_{j=5}^{10} v_j [j\prec j-1],
\]
where \(\alpha_7=-9803250,\ \alpha_{10}=38736000\), every other
\(\alpha_j=486000\), and
\((v_5,\ldots,v_{10})=(112705,429996,335782,24479,10267,72399)\).
Superscripts on support masks below count *consecutive actual exterior
labels*, not multiplicities of indistinguishable extensions.

Fix the full legal exterior word and keep its true order. We write its
successive supports \(D(a)\cap Q\) as masks. The part in question has form
\[
 H\,183^x\,191^r\,255^d\,M^s\,T,\qquad M\in\{511,767\}.
 \tag{1}
\]
Here \(x\ge1,\ r,d,s\ge0\). Every actual early support in \(H\) is contained
in 183 and is a true ideal in \(Q\). The anchor \(T\) and any subsequent
fixed exterior tail occur after all ten core points (one may take \(T\)
to wait all ten). Fixing the tail leaves no rank ambiguity. No restriction
on exterior relations is needed beyond consistency with the fixed word
and the stated complete core supports. Given the full exterior projection,
the legal gaps of a core label are precisely those before its first true
exterior successor, intersected with the internal core relations; \(Q\)
is a true lower ideal. Thus summing these completions with multiplicity
one computes the original score sum, even when the exterior word was not
itself a true chain. For examples we take a true exterior chain through
\(T\), with cumulative core supports as shown.

Write \(S\) for this complete score sum. Giving each of the \(x\) displayed
183 labels the further predecessor 4 changes its support to 191 and
deletes precisely the extensions with the first such label before 4.
Let \(g_1,\ldots,g_x\) be these fixed labels in exterior order. Partition the
deleted words by the unique \(k\) with exactly \(k\) of these labels before
4. In the \(k\)th part \(g_k\prec4\prec g_{k+1}\), or \(g_x\prec4\)
when \(k=x\). Within this part changing the later \(x-k\) supports to 191
is **an exact representation of the same words**, not a second restriction
or a second source of positive score. Denote by \(\Delta_{A,183}(V)\) the
sum in the fixed group \(A\,183\,V\,T\) with the specified 183 label
strictly before 4. Then
\[
 S(H183^x191^r255^dM^s)-S(H191^{x+r}255^dM^s)
 =\sum_{k=1}^x
    \Delta_{H183^{k-1},183}(191^{x-k+r}255^dM^s).
 \tag{2}
\]
No word occurs twice in (2). This is an identity of true complete original
words with their original positions, not a comparison of normalized laws.

## 2. One specified cut: exact two-number prefix state

At a 183 label constrained to precede 4, the core ideal is **exactly**
183: the label waits \(1,2,3,5,6,8\), and none of \(7,9,10\) may precede
4. The next core label is necessarily 4. Let \(m\) be the number of
prefixes through this designated label, and \(b\) the sum of their original
scores if followed by the bare core suffix \(4,7,9,10\) and then \(T\).
Here \(m>0\) on the stated domain: the core ideal 183 may be placed before
the fixed early labels, whose supports are all contained in it. More
generally an empty artificial slice should not be divided by \(m\), nor
read as a strictly positive slice.

Let \(e=486000,\ f=38736000,\ w=29418750\), and
\(\gamma=178947000\). The constant \(w=\alpha_7+\alpha_9+\alpha_{10}\)
is the rank shift caused by one outer label before 7, once 4 is present.
Swapping the bare final order \(9,10\) to \(10,9\) changes the indicated
comparison by \(3000v_{10}\) and the rank term by \(e-f\); this is
\(\gamma\). Internal comparisons besides this last comparison are already
fixed or determined by the prefix, and the 4 position is not moved.

Suppose \(L\) of the later 191 labels are mandatory, and set
\(k_0=L+z\) for \(z\ge0\) extra 191 labels. After 4, let \(i\) of these
\(k_0\) labels precede 7, where \(0\le i\le k_0\). The remaining
\(k_0-i\) labels 191 and all \(d\) labels 255 can appear before or after
9 and 10, in their fixed exterior order. The number of gaps before the
first final marker (or before \(T\) if \(s=0\)) is
\[
 h=k_0+d-i+1 .
\]
Both core labels before the final markers give \(h(h+1)\) fillings:
two orientations in each of \(\binom{h+1}{2}\) weakly ordered pairs of
gaps, including the two genuine orders for a common gap. Another
\(hs\) fillings allow a single label to be late. In direction 511 this
label is 10 and in direction 767 it is 9. These are all fillings.
They automatically preserve complete true supports, as 191 requires 4
but not 7, 255 additionally requires 7, and 511/767 require 9/10
respectively. The original denominator in this \(i\) group is
\(m\,h(h+1+s)\).

For both labels early, the mean position shifts from the \(h-1\) labels
before the first final marker are \((h-1)/2\) for each of 9 and 10.
This follows by the reflection of the two-gap order and the two genuine
orientations. Half of the early fillings have final comparison \(10\prec9\).
In a late-10 filling its extra rank shift relative to that early mean is
\((h+s)/2\); the early label still has mean \((h-1)/2\) and the last
comparison reward is lost. In a late-9 filling the analogous extra rank
shift is \((h+s)/2\), and the last comparison reward is gained. Thus the
actual conditional increment at fixed \(i\) is
\[
\begin{aligned}
 \phi_{511}(i)&=wi+\frac{e+f}{2}(h-1)+\frac{\gamma}{2}
       +\frac{s\{f(h+s)-\gamma\}}{2(h+1+s)},\\
 \phi_{767}(i)&=wi+\frac{e+f}{2}(h-1)+\frac{\gamma}{2}
       +\frac{s\{e(h+s)+\gamma\}}{2(h+1+s)}.
\end{aligned}\tag{3}
\]
Let \(\Phi_M(k_0,d,s)\) be the mean of these increments with true
weights \(h(h+1+s)\). In particular
\[
 \Delta_{H,183}(191^{L+z}255^dM^s)
 = m\!\sum_{i=0}^{k_0}h(h+1+s)\left(b/m+\Phi_M(k_0,d,s)\right).
 \tag{4}
\]
Different prefixes have the same filling counts on this one cut, but their
true scores were summed in \(b\); there is no equal weighting of different
cut groups.

### Sharp minimization of the mean

Let \(\beta=w-(e+f)/2=9807750\). Formula (3) for 511 yields
\[
 \Phi_{511}
 =\frac{\gamma}{2}+\frac{e+f}{2}(k_0+d)+\beta\,\mathbb E(i)
      +\frac{fs}{2}
      -\frac{(\gamma+f)s}{2}\mathbb E\!\left(\frac1{h+1+s}\right).
 \tag{5}
\]
Both expectations use the weights in (4). On increasing \(d\) or
\(k_0\), the weight ratio for each old \(i\) is
\((h+1)(h+2+s)/(h(h+1+s))\), increasing with \(i\). In the second
case there is also a new maximal \(i\). Hence \(\mathbb E(i)\) cannot
decrease. In terms of \(h\), the range is the full integer interval
\([d+1,d+k_0+1]\) with weight \(h(h+1+s)\) depending on \(h\) alone.
Increasing \(k_0\) adds a larger \(h\); increasing \(d\) drops the
lowest \(h\) and adds a larger one, with all overlaps keeping their
old relative weights. Hence the last expectation in (5) cannot increase.
The leading linear term increases, so 511 is worst at \(k_0=L,d=0\)
for each fixed \(s\). For 767 the last term in (3) is nonnegative;
as \(s\) grows its base weights \(h(h+1+s)\) favor smaller \(h\),
thus larger \(i\). The baseline mean is therefore no better at \(s=0\)
than at any positive \(s\), and at zero the common formula again
minimizes at \(k_0=L,d=0\).

At \(k_0=L,d=0\), the separate means of \(i\) with weights \(h(h+1)\)
and \(h\) are \(L/4\) and \(L/3\), by summing \(h=1,\ldots,L+1\)
and \(i=L+1-h\). The ratio of these weight sums is \(D=2(L+3)/3\).
Set \(A_L=89473500+22062937.5L\). Substitution gives
\[
 \Phi_{511}(L,0,s)=A_L+\frac{fs}{2}
        +\frac{s}{D+s}\left(\frac{\beta L}{12}-\frac{\gamma+f}{2}\right).
 \tag{6}
\]
If the parenthesis is nonnegative this increases with \(s\). Otherwise
the increment from \(s\) to \(s+1\) is increasing with \(s\), and for
\(s\ge1\) the negative term in the increment has size at most
\(108841500/6\), since \(D/((D+1)(D+2))\le1/6\) for \(D\ge2\).
The increment is thus at least \(1227750>0\) for \(s\ge1\).
Only the **actual** final-marker lengths 0 and 1 enter the least mean:
\[
\boxed{
 c_L=\min\left(A_L,\
 A_L+19368000+\frac{817312.5L-108841500}{1+2(L+3)/3}\right).
 }\tag{7}
\]
The shorter choice \(s=0\) is the minimum for \(L\ge4\); \(s=1,M=511\)
for \(L\le3\). One may double all half-integer constants. Exact values
for the first seven lengths are
\[
\begin{array}{c|rrrrrrr}
 L&0&1&2&3&4&5&6\\ \hline
 c_L&72561000&1115876250/11&3333910500/26&153752400&
 177725250&199788187.5&221851125 .
\end{array}
\]

**One-cut theorem.** All the sums (4) are strictly positive for all
\(z,d,s\ge0,\ M\in\{511,767\}\) if and only if \(b+c_Lm>0\),
in the true unbounded suffix model. Necessity is attained by the minimizing
actual suffix, using the positive denominator in (4). In any bounded
domain, including a D9 truncation where that suffix is not available,
the bound remains sufficient; necessity is not asserted there without
the admissible minimizing suffix.

## 3. Multigap criterion and sharp six in the unbounded domain

Use \((m,b)\) at the first specified 183 label. If 4 is still absent when
the \(k\)th label appears, no additional core point could have appeared
between the first and this label, as all other core points are after 4.
Consequently
\[
 m_k=m,\qquad b_k=b+(k-1)\,29904750m ,
 \tag{8}
\]
where \(29904750=\alpha_4+\alpha_7+\alpha_9+\alpha_{10}\).
Its forced 191 length in (2) is \(L=x-k\). From (7),
\(c_{L+1}-c_L\le28882296<29904750\): use the first five values above
and the linear formula thereafter. Thus among the individual cuts the
first has the least guarantee. The exact condition that **every
individual cut sum** be strictly positive for every admissible
unbounded continuation of its indicated form is
\[
 b+c_{x-1}m>0 .
 \tag{9}
\]
This is not a claim that (9) is necessary for the positivity of the
*sum* when an individual cut may be negative.

### Uniform prefix lower bound with arbitrary early supports

Put \(t=|H|\). The six present core labels \(1,2,3,5,6,8\) have ordinary
rank weights and the sum of their ranks is at least 21. In the bare
continuation the ranks of \(4,7,9,10\) are \(t+8,t+9,t+10,t+11\).
The only variable comparison term is \(I_6=[6\prec5]\); \(I_5,I_8\)
are 1 and the other three are 0. Thus
\[
 b/m\ \ge\ -594389792+29904750t+1289988000\,\Pr(6\prec5).
 \tag{10}
\]
The probability is the true prefix-completion probability, with uniform
weight on complete prefixes in this one cut.

For a self-contained bound on this probability, delete 6 and pin all
remaining prefix labels. Let \(u_0,v_0\) count its actual insertions
before and after 5. Then \(v_0\le t+2\) (only 8 and the early labels
can lie between 5 and the current 183 label); if \(v_0>0\) the gap
immediately before 5 is legal. If \(u_0=1\) and \(v_0>0\), the last
of \(1,2\) is immediately before 5, else a second before-5 gap would
be legal. The last is 2, since \(1\prec3\prec5\). Move 2 immediately
before 1 or before 3 in the bone. The moves respect all original supports,
as 2 is minimal and merely moves earlier. Each new bone has \(u_0\ge2\)
and the same \(v_0\): 3 separates the release from 5 and any old valid
after-5 gap remains unchanged. The two companion families are disjoint
by the relative order of 1 and 2; both can be inverted uniquely by
restoring 2 immediately before 5. Thus each triple has at least five
before-5 fillings and at most \(3(t+2)\) after-5 fillings. All other
bones have at worst \(2/(t+4)\) before-5 fraction, or fraction 1 if
\(v_0=0\). Under true completion weights,
\[
 \Pr(6\prec5)\ge \frac5{3t+11}.
\]
Consequently (10) is bounded below by
\(-594389792+29904750t+6449940000/(3t+11)\).
Its adjacent differences increase strictly because the reciprocal part
has increasing adjacent differences; the minimum integer is \(t=5\),
giving a value \(>-197000000\). This is the same prefix mechanism as the
previous [true 191 base](https://github.com/YinzhuCheng/one-third-two-thirds/blob/c3e11e2c24cbfa689df743beaf6139bb2aac664a/research/d9/EARLY_PREFIXES_55_183_UNBOUNDED_CONDITIONAL_191_TWO_STAGE_MATH_2026-12-16.md);
no cutoff verification is used.

Now \(x\ge6\) gives \(c_{x-1}\ge c_5=199788187.5\), so (9) holds with
margin at least \(2788187.5m\). This proves strict positivity of every
actual cut and of the total tightening difference (2). Six is sharp
even for the total. With \(H=23^5\) and \(r=d=s=0\), the first-cut
prefix state is \(m=156,\ b=-30356832552\). The full scores are:
\[
\begin{array}{c|r|r|r|r|r}
 x &N(183^x)&S(183^x)&N(191^x)&S(191^x)&\text{difference}\\ \hline
 5&830676&80223948286608&808836&80455373235888&-231424949280\\
 6&1081500&113823933027000&1042188&113311504270104&512428756896
\end{array}
\]
The common prefix \(23^5\) and anchor \(T\) are suppressed in the table.
For \(x=5\) the five disjoint cuts, ordered by forced \(L=0,1,2,3,4\),
have counts \(312,1248,3120,6240,10920\) and respective scores
\(4523194896,\ 8306197584,\ -3700961040,\ -56334832080,\
-184218548640\). Their sum is the true whole tightening difference,
not just a negative slice. The \(x=5\) model has maximum incomparable
degree 15, so this is sharpness in the unbounded true model, **not**
a D9 negative model.

## 4. No waiting for 5 without 6: all positive lengths

Assume now no actual early label in \(H\) waits for 5 without also waiting
for 6. Among ideal supports contained in 183, the excluded masks are
23 and 151, since waiting for 5 forces \(1,2,3\), and 8 may or may not
also be required. Any marker that waits for 8 waits for 5 by the complete
true predecessor relation \(5<8\).

Here is a stronger original-weight bound for (10). Delete \(5,6,8\) from
each true prefix through the current 183 label, and fix a bone in the
remaining \(1,2,3,H\) and the terminal marked label. Cut immediately
after the last of \(1,2,3\). If any earlier marked label in the bone
waits for 6, all its legal fillings have \(6\prec5\); set these aside
as entirely favorable. On the other bones let \(\ell\) be the number
of genuine slots for 6 that precede the cut, and \(A_0\) the number
of fillings of \(5,8\) when 6 is pinned immediately after the cut.
An early 6 is possible exactly after its predecessors \(1,2\);
pinning it in any of the \(\ell\) early slots retains exactly
\(A_0\) fillings. Indeed 5 cannot precede the cut, 8 waits for 5,
no before-cut outer label waits for 6, and all after-cut requirements
on 6 are already satisfied.

Let \(A\) count after-cut fillings in which 6 is first of the three.
If \(d_0\) actual labels after the cut precede the first requirement
of 6, moving an assigned first 6 back to the cut and keeping the
two other assigned labels injects each of its \(d_0+1\) possible
bone-gap classes into the \(A_0\) fillings. Thus
\[
 A\le(d_0+1)A_0\le(t+1)A_0 .
\]
In any nonfirst-6 filling, the three labels have order \(5,6,8\)
or \(5,8,6\). Assign \(6,5,8\) to the same three physical positions.
Prior to the old 6 no exterior label waits for 6, hence by hypothesis
none waits for 5 and by transitivity none waits for 8. There is no
loss of true exterior legality through the moved interval; after the
interval all three labels have appeared. All their core relations
hold and 6 has moved after the cut to the old position of 5. Each
resulting first-6 word has at most two inverse fillings, one for
each distinct original order. Thus these bad words number at most
\(2A\).

It remains to control bones with \(\ell=0\) on their **actual \(A_0\)
weights**. Such a bone has \(1\prec3\prec2\). Move 2 to immediately
before 1 or immediately before 3, leaving all exterior letters in
place relative to one another. Both bones are legal and have
\(\ell\ge1\): their new cut is 3, and no pre-cut label waits for 6.
In the source bone an \(A_0\) filling has the 6 position immediately
after the old 2 and then 5 and 8 after the cut. For each image bone
pin 6 immediately after the new 3 and preserve 5 and 8 relative to
the unchanged skeleton without 2. This is legal and injects the old
\(A_0\) fillings into the new ones. To invert for a fixed source bone,
restore 2 at its original stem position, before any 5,8 from the
coalesced old cut gap, and pin 6 at its old cut. This restores the
sole gap that could have merged when deleting 2; no 5 or 8 occupied
its before-2 sub-gap. Thus it is **not** necessary to assume the
\(A_0\) weights equal. Both image families are disjoint by the 1/2
order. An image bone has at most \(t+1\) source bones, corresponding
to positions restoring 2 after 3 and before the final marked label.

Let \(Z_0,Z_+\) be the sums of \(A_0\) over the \(\ell=0\) and
\(\ell>0\) bones not set aside, \(Z=Z_0+Z_+\), and \(E\) the total
of early-6 fillings on these bones. The preceding weighted argument
gives \(2Z_0\le(t+1)Z_+\) and \(E\ge Z_+\), so \(E\ge2Z/(t+3)\).
With \(A\) now summed over the same bones, the actual favorable
fraction is at least \((E+A)/(E+3A)\). This ratio increases with \(E\)
and decreases with \(A\), and \(A\le(t+1)Z\). Adding back fully
favorable bones cannot hurt; if there are no other bones the fraction
is one. We conclude
\[
 \Pr(6\prec5)\ge
 \frac{(t+1)(t+3)+2}{3(t+1)(t+3)+2}.
 \tag{11}
\]
This is a bound on the original weighted fraction, not on a uniform
average of bone probabilities.

In (10), using (11), the floors of the lower bounds for \(t=0,1,2,3\)
are \(-8031611,-68335812,-67988888,-51436515\). For \(t\ge4\)
one may use \(1/3\) in (11): the resulting affine bound is increasing
and already exceeds \(-72561000\) at \(t=4\). It follows that
\(b+c_0m>0\), so all \(x>0\) give strict positivity of every cut
and of the true difference (2). For calibrations at \(x=2,M=511,s=1\)
and \(r=d=0\):
\[
\begin{array}{c|r|r|r|r|r}
 H&N_{\rm old}&S_{\rm old}&N_{\rm tightened}&S_{\rm tightened}&\Delta\\\hline
 39&11982&1520535711756&11646&1405024169868&115511541888\\
 5,7,39,55&352623&47034585838584&349319&45984333169352&1050252669232
\end{array}
\]
The second line is the corrected exact count/sum; its maximum
incomparable degree is 11 and it serves as an unbounded-domain
calibration only.

## 5. Exact D9 controls and how to reproduce the small checks

First, with \(H=(23)\), \(x=2,r=d=0\), the whole tightening
difference and the first internal cut both reverse sign:
\[
\begin{array}{c|r|r|r|r|r|r|r}
 V&N_{\rm old}&S_{\rm old}&N_{\rm tightened}&S_{\rm tightened}&
        \mathrm{difference}&N_{\rm first\ cut}&S_{\rm first\ cut}\\ \hline
 \varnothing&12234&130796501172&11954&128072388932&
 2724112240&224&1827976592\\
 511&15140&133675290620&14748&134346957084&
 -671666464&308&-595219936
\end{array}
\]
Both original models have maximum incomparable degree eight.

Second, let \(X(V)\) be the cut with 4 between the first and
second 55 in the original word \(55^4VT\). Count it as
\(\Delta_{\varnothing,55}(63^3V)\), i.e. require 4 after the first
and before all the later 55 labels; a later 55 gains precisely bit 8.
Let \(Y(V)=\Delta_{(23,23),183}(191V)\) from
\(23,23,183,183,V,T\), again with 4 in the internal cut. The
original full chain-support models, before conditioning on the cut,
all have degree at most nine:
\[
\begin{array}{c|r|r|r|r|r}
 V&N(X)&X&N(Y)&Y&6X+221Y\\\hline
 \varnothing&3000&896327701500&408&-17465076636&1518184272444\\
 511&3670&1097320243360&561&-29676733062&25363453458\\
 511^2&4340&1324265905220&714&-35961781488&-1958277528\\
 511^3&5010&1577164687080&867&-36320221914&1436219079486
\end{array}
\]
This weighted combination of **two actual groups** is not claimed to
be a single poset or probability. It disproves a solitary 511 test
for such combinations with differing remaining lengths. It does not
decide whether the tests \(511,511^2\) suffice for all such mixtures.

All numeric controls here can be reproduced without a legacy verifier
by the following ideal recurrence. Start at state \((J,j)=(\varnothing,0)\)
with count 1 and sum equal to the constant term of \(K\). A core move
adds \(i\notin J\) with \(D(i)\subseteq J\), taking state
\((J\cup\{i\},j)\). At rank \(|J|+j+1\) add to its per-word score
\(\alpha_i(|J|+j+1)+3000v_i[i-1\notin J]\), where the indicator term
is used only for \(5\le i\le10\). An exterior move takes
\((J,j+1)\) if the actual support of exterior label \(j+1\) is
contained in \(J\), and adds no score. On each edge send the count and
the accumulated sum plus count times the score increment. Sum all
incoming transitions. Impose 4 absent/present on the indicated exterior
moves for a cut, or impose core mask 183 when taking the designated
mark and force \(4,7,9,10\) afterward for the bare prefix state.
The fixed terminal exterior label waits all ten and is appended with
no score increment. The proof of the uniform results is the analytic
counting in Sections 2–4; these recurrence checks are calibrations.

## 6. Relation to the existing proof paths

For the [§7.41 C entrance in the original-law addendum](https://github.com/YinzhuCheng/one-third-two-thirds/blob/research/d9-analytic-sync/research/d9/EARLY_PREFIXES_ORIGINAL_LAW_EQ16_ADDENDUM_2026-12-15.md#L3234-L3259)
(the source copy used for this reading had blob f5d51168e0edce36a085e3eec3984d6ecb04eeec), the applicable
early axes \(5,7,39,55\), \(2,3,7,39,55\), \(2,3,35,39,55\)
avoid waiting for 5 before waiting for 6. Their source heads are
\(132658,213658,216358\), each with late choice 511 or 767.
These six positive-length paths overlap the earlier proof bridge and
are not six additional rows. The other two early heads with an allowed
23 run inherit the structural argument on its length-zero face, and
the unbounded \(x\ge6\) theorem applies to their genuine positive
lengths with no restriction on the actual 23/151 run. This new statement
concerns mathematical scope, not additional catalogue acceptance.

To infer **absolute** positivity from (2) one still uses the accepted
\(191\) base in the appropriate original source domain; no positive
amount from that base is used in the tightening difference itself.
No claim is made that the old exact length-increment constants are
reproduced, that all short-length 23/151 families are covered, that
§7.41 is free of its other fixed integer dependencies, or that the
first-row 360/360 coverage or any D9 statistic has changed.

## 7. Follow-on: the exact whole tightening test (negative cuts allowed)

Sections 2–3 characterize positivity **of each individual cut**.
For the sum of all the disjoint cuts, there is a sharper, still
one-test criterion. This section uses the same homogeneous block of
\(x\) fixed 183 labels as (1)–(2), the same actual first-cut state
\((m,b)\), and the same unbounded family \(191^r255^dM^s\), with
\(M\in\{511,767\}\). Nothing here changes the source or proof-grade
boundary in Section 6.

Put \(n=x+r\). In the \(k\)th cut let \(i\) count the subsequent 191
labels before 7, including the later old 183 labels already represented
as 191 in that cut. Then
\[
 \ell=k+i,\qquad 1\le\ell\le n,\qquad
 1\le k\le a_\ell:=\min(x,\ell),\qquad h=n+d-\ell+1 .
\]
All these \((k,i)\) are genuine and disjoint parts of the same
deleted set. With \(w=29418750,\ e=486000,\ f=38736000\) as above,
the shifts depending on \(k,i\) in (3) and (8) combine as
\[
 (k-1)(w+e)+wi=w(\ell-1)+e(k-1).
\]
At fixed \(\ell\) each \(k\) has the same actual count \(m h(h+1+s)\)
and the same remaining two-label rank and orientation contribution
in (3). Hence the whole conditional denominator is
\(m\sum_{\ell=1}^{n}a_\ell h(h+1+s)\). In the mean for this amount
one must replace \(wi\) in (3) by
\(w(\ell-1)+e(a_\ell-1)/2\) and use the true weights
\[
 a_\ell h(h+1+s).
 \tag{12}
\]
This calculation weights all early and late cuts by their actual numbers.
It does not assume that each cut contributes nonnegatively.

**Monotonicity in \(r,d\).** At fixed \(\ell\), the ratio of new to old
weights when either \(r\) or \(d\)
increases by one is
\[
 \frac{(h+1)(h+2+s)}{h(h+1+s)},
\]
which is nondecreasing in \(\ell\). Only increasing \(r\) adds a new
largest \(\ell\). Thus the \(\ell\)-law shifts to the right in either
case. The \(h\)-law shifts to the right as well, for a different reason:
in \(h\)-coordinates the weight is
\(\min(x,n+d+1-h)\,h(h+1+s)\) on \([d+1,d+n]\).
On the overlap after either increment, its ratio is
\(\min(x,u+1)/\min(x,u)\) with \(u=n+d+1-h\), nondecreasing in \(h\).
Increasing \(r\) adds a new highest \(h\); increasing \(d\) removes
the lowest \(h\) and adds a higher one. The stated distribution shifts
follow from these likelihood ratios with endpoint additions/removals.
In particular both expectation claims apply to the *same* true
weight (12), not to separately normalized families.

For 511, (5) now takes the whole-cut mean form
\[
 \Phi^{\rm all}_{511}=
 \frac{\gamma}{2}+\frac{e+f}{2}(n+d-1)
 +\mathbb E\!\left[\beta(\ell-1)+e(a_\ell-1)/2\right]
 +\frac{fs}{2}
 -\frac{(\gamma+f)s}{2}\,
       \mathbb E\!\left[\frac1{h+1+s}\right],
 \tag{13}
\]
where \(\beta=w-(e+f)/2>0\). The middle expectation cannot decrease
under either increment, and the last expectation cannot increase.
Thus for each \(s\), 511 minimizes in \(r,d\) at zero. For 767, the
additional term in (3) is nonnegative; increasing \(s\) favors smaller
\(h\), hence larger \(\ell\), so the base mean is at least its value
at \(s=0\). At zero the common base is minimized at \(r=d=0\) by
the same argument. This proves the reductions over all nonnegative
\(r,d\).

**Exact final-axis minimum.** At \(r=d=0\), \(a_\ell=\ell\) and
\(h=x-\ell+1\). Vandermonde gives the two weights and moments
\[
\begin{aligned}
 N_0&=\sum_{\ell=1}^x \ell h(h+1)=2\binom{x+3}{4},
 &\quad \mathbb E_0(\ell-1)&=\frac{2(x-1)}5,\\
 N_1&=\sum_{\ell=1}^x \ell h=\binom{x+2}{3},
 & \mathbb E_1(\ell-1)&=\frac{x-1}{2}.
\end{aligned}
\]
For example the corresponding moment numerators are
\(4\binom{x+3}{5}\) and \(2\binom{x+2}{4}\), by multiplying
\(\ell\) by \(\ell-1\) in the same convolution. Let
\[
 A_x=89473500+23631300(x-1),\quad D_x=(x+3)/2,\quad
 B_x=1005075(x-1)-108841500 .
\]
At these values of \(r,d\), direct substitution in (13) yields
\[
 \Phi^{\rm all}_{511}=A_x+19368000s+\frac{sB_x}{D_x+s}.
\]
For \(B_x\ge0\) this increases in \(s\). If \(B_x<0\), then for
\(s\ge1\) the increment is at least \(19368000-108841500/6
=1227750>0\), using \(D_x\ge2\) just as in Section 2. Thus the
exact least mean is
\[
 \boxed{C_x=\min_{s=0,1}
        \left(A_x+19368000s+\frac{sB_x}{D_x+s}\right).}
 \tag{14}
\]
The choice \(s=1,M=511\) minimizes for \(1\le x\le5\), and the
empty final axis minimizes for \(x\ge6\): the sign of the difference
\(s=1\) minus \(s=0\) is the sign of \(10689075x-61426575\).
The unnormalized sum in (2) equals its strictly positive denominator
times \(b/m+\Phi^{\rm all}_M\). Therefore
\[
 \boxed{\text{the whole tightening difference in (2) is \(>0\)
 for every such unbounded continuation}\quad
   \Longleftrightarrow\quad b+C_xm>0.}
 \tag{15}
\]
Necessity uses the actual minimizing continuation. Over a restricted
class such as D9, (15)'s right side suffices, but necessity is not
asserted unless that continuation is simultaneously admissible.
Using (10) with arbitrary \(H\) and \(C_6=207630000\), this is a
larger six-block margin for the total, whereas Section 3's margin
still applies to every individual cut. The five-block negative
whole control in Section 3 remains, so the integer threshold is
unchanged.

**True strict separation.** Take the original exterior chain through
\(T\) with \(H=23^3,\ x=5\). The actual first-cut state is \(m=80\)
and \(b=-14472223360\), so \(b/m=-180902792\).
It fails the first-cut test with \(c_4=177725250\), but passes
the whole test with \(C_5=182402460\). For the empty continuation
the direct original counts are
\[
 \begin{array}{c|r|r}
 &N&S\\\hline
 H183^5&250864&13331909862712\\
 H191^5&239664&13297235693112
 \end{array}
\]
and the five disjoint original cuts are:
\[
 \begin{array}{c|r|r}
 k&N&S\\\hline
 1&5600&-17794235200\\
 2&3200&14925665600\\
 3&1600&20009732800\\
 4&640&13022653120\\
 5&160&4510353280
 \end{array}
\]
The first cut really is negative, while the total is \(34674169600\).
This comparison does not mix different posets or different exterior
words. Its original maximum incomparable degree is 13, so the
separation is stated in the unbounded true domain, not asserted as
a D9 separation. In view of (15), the total remains positive even
if one inserts the minimizing final-marker continuation.

**Nonhomogeneous precision boundary.** Do not reuse (12) by simply
merging early and late appearances of 8 in a block mixing 55 and 183.
For a true example take the complete exterior chain \(55,183,T\)
with \(T\) after all of \(Q\); the original maximum degree is seven.
In the cut \(g_1\prec4\prec g_2\), where \(g_1,g_2\) are the two
specified markers, the first-marker prefix can have ideal 55
(8 not yet present, eight prefixes) or ideal 183 (8 present,
11 prefixes). Split by \(i=[g_2\prec7]\). Actual suffix filling
counts per prefix are
\[
 \begin{array}{c|rr}
 &i=0&i=1\\\hline
 8\text{ present}&6&2\\
 8\text{ absent}&24&4
 \end{array}
\]
Indeed when \(i=0\) an early 8 leaves two gaps for 9 and 10;
a late 8 either precedes 7 with two orders relative to 4
(\(2\cdot6\)), or follows 7 and splits the first of the two
gaps, giving \(3\cdot4\) further fillings. When \(i=1\), 9 and 10
occur after 7 and have two possible orders; a late 8 can take
either order with 4 before \(g_2\), while an early 8 cannot be
placed again. The numbers and supports can equivalently be checked
by the recurrence in Section 5. The factor for late prefixes
relative to early ones is 4 versus 2, so weighting a prefix by
an \(\ell\)-independent factor cannot reproduce both groups.
At least this true release information must be carried beyond the
homogeneous state. This example does not decide a more refined
short-test conjecture for nonhomogeneous blocks.
