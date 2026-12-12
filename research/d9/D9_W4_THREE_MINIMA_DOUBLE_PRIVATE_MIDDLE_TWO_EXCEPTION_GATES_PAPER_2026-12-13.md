# Late true double-private, c between d and e: complete one/two-extra layer gate

Assume genuine D9 with exactly three true minima a,b,c. The complete second layer \(L=\min(P\setminus\{a,b,c\})\) has two genuine points d,e with full strict predecessor set \(\{a\}\). The fixed original reference on these marks is \(a,b,d,c,e\). In addition, exactly one second-layer member x outside \(\{d,e\}\) is not above b, and its actual strict predecessor set is \(\{c\}\) or \(\{a,c\}\). There are two subgates: either every other member of \(L\setminus\{d,e\}\) lies above c, or exactly one additional such name y is not above c, with actual strict predecessor set \(\{b\}\) or \(\{a,b\}\). All remaining layer names are genuinely above b,c. No hypothesis on the reference order of x or y beyond actual poset relations. These are the native gate shapes, not a source count.

In the first subgate we prove the same fixed inverse sum \(\Pr(d<b)+\Pr(c<d)+\Pr(e<c)\ge1\). In the second, the same three edges, now with one fixed set of weights, satisfy
\[
\Pr(d<b)+5\Pr(c<d)+4\Pr(e<c)>10/3.
\]
In either case the fixed original majority comparisons \(b\to d\to c\to e\) cannot all be strictly >2/3. The weights are selected by the actual presence of y in P, never by a retained word, realized external rank, or the reference position of y. In particular it does not matter whether the original reference has y before or after c.

## Real domains

In the y-absent case retain the complement of \(a,b,c,d,e\). The true mark domain is \(a\in[0,A],b\in[0,B],c\in[0,C],d\in[a,D],e\in[a,E]\) with actual first successor cutoffs (or endpoint 1). There are no missing retained predecessors. If \(\xi\) is the first retained coordinate, then \(\min(C,D,E)=\xi\): every retained point lies above d, e, or a genuine second-layer predecessor above c. Unlike the earlier common-b,c argument this need not imply \(\min(B,D,E)=\xi\). The argument below makes the exact scope of that asymmetry explicit.

If y is present, retain the complement of \(a,b,c,d,e,y\) with its genuine order and mark y's real cutoff by \(Y\). The only added constraints are \(b\le y\le Y\) and, in the shared-type case, \(a\le y\). Every retained point lies above d,e,y or above c, hence now
\[
\min(C,D,E,Y)=\xi,\qquad B\le Y.
\]
The genuine retained simplex is integrated with its original completions; nothing makes the retained words equally likely. Actual D9 ranks are in the previous six-mark theorem's scope: B≤6, C≤5, D,E≤6, Y≤6 private or 7 shared. In the five-mark case bounds B,C≤6 and D,E≤7 hold. Absent successor endpoint 1 has actual end rank \(M+1\) for M retained labels; if none all cutoffs equal 1.

## y absent: reuse the existing signed Beta guard with only its necessary premise

Conditional on a=t, \(b,c\) are independent root uniforms and \(d,e\) are independent uniforms with the same lower endpoint t, using their true common weight. The inverse sum minus one is \(\Pr(d<b\mid t)-\Pr(d<c\mid t)+\Pr(e<c\mid t)\). It is pointwise nonnegative if \(B\ge C\), by uniform monotonicity; also if \(E\le D\), by same-lower-endpoint monotonicity. For the only remaining hard order \(B<C,\ D<E\), the identity \(\min(C,D,E)=\xi\) forces \(A=D=\xi\): C cannot be first because B is smaller; E cannot be first because D is smaller. Thus **exactly** the hard-domain ratio proof of the [earlier no-exception c-middle theorem](D9_W4_THREE_MINIMA_DOUBLE_PRIVATE_MIDDLE_SHARED_SECOND_LAYER_PAPER_2026-12-12.md) applies unchanged from that point. For clarity, if \(E\le B\) the kernel is nonnegative by the actual inequality \(2C-(E+t)\ge (C-B)(D+t)/B\). For \(E>B\) the raw signed integral in that proof is
\[
P(E)=\frac{D^2}{2}\left[(B-C)\left(\frac23 ED-\frac14 D^2\right)+B\left(\frac12 C^2-\frac13 CD+\frac1{12}D^2-\frac12(C-E)_+^2\right)\right].
\]
If \(B<E<C\), the true Beta fraction between B and C has constant mean conditional on the independent outer Gamma block sizes, and the concavity chord reduces this to E=B and E=C. If \(E\ge C\) use the true independent later Gamma increment. With \(i=r_B-1,\ j=r_C-r_B,\ k=r_E-r_C\), the only possibly negative-free-part of \(24\mathbb E[P]\) is \(12[30+4j-4jk-j(j-1)]\); the rest is the explicitly nonnegative \(504i+144ij+312\binom i2+24i\binom j2+48\binom i2 j+72\binom i3\). Since \(i+j+k\le6\), the first bracket is at least \((j-3)(3j-10)\ge0\) for integer j. This reproduces the whole hard bound and explains why the b-cover premise from the earlier source gate is unnecessary here.

## y present: old six-mark moment plus one genuine first-cutoff case

Where \(\min(B,D,E)=\xi\), the [already proved single-y six-mark signed calculation](D9_W4_THREE_MINIMA_MIDDLE_SINGLE_REAL_X_AFTER_C_PAPER_2026-12-12.md) for \(1,5,4\) applies **as a conditional true moment**: it uses just the exact marked domain, \(A\le D,E,\ B\le Y\) (plus \(A\le Y\) shared), the listed rank caps, and those literal minimum identities. Its scored edges are \(b,d,c,e\) only. The earlier source group had c before y, but the proof never uses that reference direction, and its sign is unchanged here. This accounts for all its ordinary cutoff cases without double counting. If \(\min(B,D,E)>\xi\), then \(Y\ge B>\xi\) and the new identity forces \(C=\xi\). Thus only a genuine **C-first case** remains.

On this new C-first case, the actual portion \(a>C\) pays already because \(c<d\) is certain; its inverse cost has weight 5. It suffices to integrate the remaining piece with \(A=C=\xi\). Rescale all lengths by \(C\), so this first length is 1, write \(D=1+\delta,E=1+\eta\) with \(\delta,\eta\ge0\), and put \(L_0=B(Y-B/2)\ge1/2\). Fix a=t, now \(0\le t\le1\); the exact b,y measure is
\[
L_\epsilon(t)=L_0-\epsilon t^2/2,\qquad \epsilon=[\text{shared y}].
\]
Indeed b cutoff B and y cutoff Y are both at least 1; the shared extra constraint \(t\le y\) merely removes the true triangle \(0\le b\le y<t\).

Let \(N_{db}\) be the true raw numerator of the original event \(d<b\) on this piece. For that event \(y>b>d\ge t\), hence it has the same signed measure in both types (the genuine shared extra inequality is automatic). Restrict the d integration for this positive numerator to \(s=d\in[t,1]\). Its b,y factor is \((B-s)(Y-(B+s)/2)\), which is at least \(L_0(1-s)^2\): after division by \(L_0\) the factor splits as \((1-s/B)(1-s/(2Y-B))\), and both denominators are at least 1. Therefore
\[
3N_{db}\ge L_0\int_0^1(E-t)(1-t)^3\,dt .
\tag{*}
\]
This inequality uses the same genuine raw measure throughout, not a normalization by a different case.

With \(r=1-t\), from the conditional c,d/e measures the rest of the signed \(3([d<b]+5[c<d]+4[e<c])-10\) integral is exactly
\[
\int_0^1 L_\epsilon(1-r)
 \bigl(5(\delta+r)(\eta+r)-\tfrac{15}{2}(\eta+r)r^2+6(\delta+r)r^2\bigr)\,dr .
\]
The terms with \(\delta\) are all nonnegative. The remaining expression in parentheses is \(5r^2-\tfrac32r^3+\eta(5r-\tfrac{15}{2}r^2)\). The part with no \(\eta\) is strictly positive on a real interval. For the \(\eta\) terms, the integrals \(\int_0^1(5r-\tfrac{15}{2}r^2)dr=0\) and \(\int_0^1(1-r)^2(5r-\tfrac{15}{2}r^2)dr=1/6\) leave exactly \(-\epsilon\eta/12\). The **same** positive numerator (*) supplies \(L_0\eta/4\) in addition to its positive \(L_0\int_0^1r^4dr\), so \((L_0/4-\epsilon/12)\eta\ge0\) since \(L_0\ge1/2\). Thus the new C-first piece pays pointwise after exact marked integration, even without using the rank caps in this piece. No actual exterior cutoff signs are tested.

Summing all disjoint true regions gives strict \(1,5,4\) for the y-present gate, and the previous exact Gamma ratio yields the non-strict unit bound sufficient for strict-majority contradiction in the y-absent gate. This closes the full specified \(a,b,d,c,e\) source-shaped mathematical gate, independently of the source replay below. The proof absorbs the earlier common-no-y theorem in a wider C-only scope and the earlier after-c six-mark theorem as a conditional moment, rather than introducing per-y-position price systems.

## Original reference and audited coverage

The exact remaining source gate has two genuine a-private points, the fixed projection `abdce`, and exactly one extra second-layer name outside the actual upper set of b, with real parents `{c}` or `{a,c}`. It splits into 28 complete keys with no extra name outside the upper set of c, and 36 complete keys with a distinct y of parents `{b}` or `{a,b}`. In the latter group y is earlier than c in 12 complete keys and later in 24. The same three fixed edges (with weights 1,5,4 only in the y-present class) cover both; no separate arm is added. Under independent original alias replay, **64 entire keys / 164 aliases** are disjoint from the previous 4,434 verified three-minima keys. Sorted numeric tuple-comma-LF SHA-256: `9bf1aedeea169c0b3abe61874b804080d7524e40e91e5ef444260163521afcec`. No prescribed original reference is inferred from a conditioned exterior order.
