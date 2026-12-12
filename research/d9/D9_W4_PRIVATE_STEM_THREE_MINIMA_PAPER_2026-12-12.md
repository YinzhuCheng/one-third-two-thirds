# A short first-step proof for a private two-element stem with three rivals

The proof uses the waiting principle described by Wu and Peng in §5.4 and the classical Fishburn inequality. It does not require a computational sign check. The counting, inequalities, and original entrance hypotheses were independently checked.

## Statement

Let \(P\) be finite, \(b\) minimal, \(A=P\setminus\uparrow b\). Suppose \(A\) has the form \(a_1<a_2<H\), i.e. both stem elements precede every point of \(H\), and \(H\) has exactly three minimal elements \(X,Y,Z\). No condition is imposed on other relations between \(A\) and the strict successors of \(b\). Use \(\prec\) for order in a uniformly random **full** linear extension. The inequalities
\[
 \Pr(a_2\prec b)>2/3,\quad
 \Pr(b\prec X)>2/3,\quad
 \Pr(X\prec Y),\Pr(X\prec Z),\Pr(Y\prec Z)>2/3
\]
cannot all hold. In particular, if the original no-balanced-pair majority order has \(a_2,b,X,Y,Z\) in this relative order, this entrance is impossible. The rival names are chosen by the original majority order, never by a sampled extension. This does not assert that an arbitrarily preselected pair is balanced without the majority assumptions. In the chain-plus-isolate residual \(B=\mathrm{Inc}_H(X)=\{u<v\}\sqcup\{z_0\}\), the other two minima are \(u,z_0\) (the incomparable set is an ideal since \(X\) is minimal). Neither the rest of \(B\) nor D9 is used.

## The only outside inequality

Write \(e(R)\) for the number of extensions of a poset \(R\). For distinct minima \(i,j\) of a finite \(n\)-element \(R\),
\[
 (n-1)e(R)e(R-i-j)\ge n e(R-i)e(R-j).
\]
This is the volume form of Fishburn's inequality for the filters \(R-i,R-j\), recorded explicitly in [Wu & Peng, v2.0.0, Lemma 2.2, (2.3), pp. 4–5](https://zenodo.org/records/25075894); see also [Long, Lemma 2.4](https://hexagonmath.org/pdf/2612.00793v1). Classical reference: P. C. Fishburn, *A correlational inequality for linear extensions of a poset*, Order 1 (1984), 127–137. Only the weaker constant 1 in place of \(n/(n-1)\) is needed.

For completeness, on the uniform order polytope of \(R\) the events \(T_i,T_j\le h\) are positively correlated by FKG (the polytope is closed under coordinatewise min and max; apply lattice FKG to a grid and pass to the limit). The individual probabilities are \(hn e(R-i)/e(R)+O(h^2)\) and its \(j\) counterpart. The joint probability is \(h^2n(n-1)e(R-i-j)/e(R)+O(h^3)\), since either order of these two minima is possible. Compare leading terms. Consequently the probability of a specific available element being next cannot decrease when a different available element is removed. Iterating applies after any feasible prefix avoiding that element.

## 1. What is conditioned, and what is not

Write \(s=\Pr(a_2\prec b)>2/3\), \(\lambda=(1-s)/s<1/2\). On this event the initial word is exactly \(a_1a_2\): no strict successor of \(b\) can precede \(b\). The remaining order is uniform on \(Q=P-\{a_1,a_2\}\), with minima \(b,X,Y,Z\). Write \(d=(B,x,y,z)\) for their next-letter probabilities in that order, \(t=y+z\), \(B+x+t=1\). For distinct minima write
\[
 d_{ij}=e(Q-i-j)/e(Q)=d_i d_j+\varepsilon_{ij}.
\]
This is the probability of the particular first two letters \(ij\), not both orders together. The deletion inequality and disjointness of second letters give
\[
 \varepsilon_{ij}=\varepsilon_{ji}\ge0,\qquad
 \sum_{j\ne i}\varepsilon_{ij}\le d_i^2. \tag{1}
\]
Only the four original minima enter this sum; later eligible points need no independent parameters.

The three exact prefixes \(a_1a_2b,a_1ba_2,ba_1a_2\) have identical sets of completions and each has mass \(sB\). The last two are in \(b\prec a_2\), so \(2B\le\lambda<1/2\). The **remaining** mass with \(b\prec a_2\) is \(s(\lambda-2B)\). It permits intervening outside points and is not identified with either of the two equal-mass prefixes. On this remainder stop just when \(a_2\) appears. Membership in the remainder is determined by the prefix at this stopping time. None of \(X,Y,Z\) has yet appeared; after deleting the stem the consumed letters form an ideal of \(Q\). Each residual suffix is conditionally uniform, hence the next probability of \(j\in\{X,Y,Z\}\) is at least \(d_j\). The same bound holds over all prefixes ending at the first appearance of \(a_2\), including those in \(a_2\prec b\). Thus \(y,z<1/3\) by the minority events \(Y\prec X,Z\prec X\).

## 2. Two opportunities after an unrelated first step

For a minority comparison \(j\prec i\) among the four minima put
\[
 T_k(i,j)=d_{kj}+d_j(d_k-d_{ki}-d_{kj})
 =d_j d_k(2-d_i-d_j)+(1-d_j)\varepsilon_{kj}-d_j\varepsilon_{ki}
\]
for each other initial minimum \(k\). Conditional on the prefix \(a_1a_2\), the first term \(d_{kj}\) counts the immediate word \(kj\). After \(k\), if the next letter is neither \(i\) nor \(j\), we count the chance of \(j\) immediately after that second letter, at least \(d_j\) by deletion. These histories are disjoint even if the second letter is newly available.

For \(i=b,j=X\), dividing probabilities by \(s\) gives
\[
 X_0:= x(1+t+t^2)+(1-x)(\varepsilon_{xy}+\varepsilon_{xz})
             -x(\varepsilon_{by}+\varepsilon_{bz})
 = x+T_Y(b,X)+T_Z(b,X)<(1+\lambda)/3<1/2. \tag{2}
\]
For \(i,j\) both rivals, let \(k\) be the third rival. The term \(T_b(i,j)\) transports to the other two equal prefixes via the identical continuation; the remainder contributes at least \((\lambda-2B)d_j\). Hence
\[
 d_j+T_k(i,j)+3T_b(i,j)+(\lambda-2B)d_j<(1+\lambda)/3.
\]
As \(d_j<1/3\), replacing \(\lambda\) on both sides by \(1/2\) preserves the strict inequality. If \(d_i=I,d_j=J,d_k=K\), the new left side is
\[
 J[3/2+B+3B^2+(1+4B)K+K^2]+
 (1-J)\varepsilon_{kj}-J\varepsilon_{ki}
 +3(1-J)\varepsilon_{bj}-3J\varepsilon_{bi}.
\]
By (1), \(3J(B^2-\varepsilon_{bi})\ge0\). Discard it and \((1-J)\varepsilon_{kj}\) to get
\[
 J[3/2+B+(1+4B)K+K^2]+3(1-J)\varepsilon_{bj}-J\varepsilon_{ki}<1/2. \tag{3}
\]
The three uses of (3) are \(i,j,k=(X,Y,Z),(Y,Z,X),(X,Z,Y)\).

## 3. A small interval for the first probabilities

From (2), \(x<1/2\) by its disjoint-history form, and
\[
 1/2>x(1+t+t^2-B^2)\ge x[1+(3/4-x)+(3/4-x)^2-1/16].
\]
The right side has derivative \(9/4-5x+3x^2>0\) for \(0\le x\le1/2\), and at \(1/3\) equals \(55/108>1/2\). Thus \(x<1/3\) and \(t>2/3-B>5/12\).

For \(w=\max(y,z)\), use (3) with \(i=X\), \(J=w,\ K=t-w\), and \(\varepsilon_{ki}\le K^2\):
\[
 g(w):= w[3/2+B+(1+4B)(t-w)]<1/2 .
\]
This is increasing on \([0,1/3]\), since \(g'(w)\ge3/2-2(2/3)>0\). If \(B\le1/12\), then \(t>7/12\), and \(g(t/2)\ge (7/24)(3/2+7/24)>1/2\), impossible. Hence \(1/12<B<1/4\). At \(w=1/4\) the bracket exceeds
\[
 3/2+B+(1+4B)(5/12-B)=23/12+(5/3)B-4B^2>2;
\]
the last expression is concave and at the two endpoints equals \(73/36\) and \(25/12\), respectively. Therefore \(w<1/4\), so \(5/12<t<1/2\) and \(x>1/4\).

## 4. Joint cancellation and the final concave cubic

Add twice (2) to (3) for \((X,Y,Z)\) and \((Y,Z,X)\). The four remaining error coefficients, in order \(\varepsilon_{xy},\varepsilon_{xz},\varepsilon_{by},\varepsilon_{bz}\), are
\[
 2(1-x)-z,\quad 2(1-x)-y,\quad 3(1-y)-2x,\quad 3(1-z)-2x.
\]
All are positive, hence
\[
 F=2x(1+t+t^2)+t(3/2+B)+yz(1+4B+z)+zx(1+4B+x)<2.
\]
Hold \(t\) fixed, set \(y=t-z,\ B=1-x-t\). With \(D=1+4B\),
\[
 \partial_zF=(y-z+x)D+2yz-z^2+x^2>0,
 \qquad
 \partial_xF=2(1+t+t^2)-t-4yz+z(D-2x)>0.
\]
These remain positive as \(z\) is decreased to \(t-1/4\) and \(x\) to \(3/4-t\): throughout, \(1/4\le x\le1/3\), \(0<y,z\le1/4\), \(D\ge1\). At these lower endpoints \(y=B=1/4\), so
\[
 F-2\ge -t^3-4t^2+\frac{73}{16}t-\frac98 .
\]
This cubic is concave and takes values \(1/108,1/32\) at \(5/12,1/2\). This contradicts \(F<2\).

## Source and scope

[Wu–Peng v2.0.0](https://zenodo.org/records/25075894), 11 Dec 2026, §5.4 and Lemma 6.1, Theorem 7.3; [versioned repository](https://github.com/zxcipo753/poset-one-third-two-thirds-width-four-above-eleven-thirty-fifths/tree/v2.0.0). The archived `width4_certificate.json.gz` contains a 59-term quadratic entry at `three_rivals_short` → `2/0,1,0,3,3,3`. The authors’ manuscript is CC BY 4.0; code and certificates MIT. I inspected the exact matching entry and proof framework but did not run their verifier. The proof above does not invoke that entry or the authors’ final theorem. Unlike an arbitrary four-minimum frontier, the private stem fixes all three rival predecessor sets to the same two-element chain. This is the specific reason the clean three-prefix decomposition applies.

## Optional extensions for separate review

Suppose \(A=S\oplus H\) is an ordinal sum with \(|S|=m\ge2\), not necessarily a chain, and \(\Pr(S\text{ entirely before }b)=s>2/3\). Conditional on that event the initial word is an extension of \(S\); each choice leaves the same uniform \(Q=P-S\). For every internal order of \(S\), inserting \(b\) in its \(m+1\) positions before the same continuation gives \(m+1\) equal copies of the first-\(b\) branch of \(Q\). The rest is stopped when all \(S\) is consumed. Thus \(mB\le\lambda\), and the modified expression above (3) differs from the two-stem expression by \((m-2)(T_b-Bd_j)\ge0\), since \(T_b\ge d_{bj}\ge Bd_j\). Nothing else changes. A greatest element of \(S\) preceding \(b\) by strict majority \(>2/3\) ensures the required simultaneous event. Mere individual majorities for an arbitrary ideal do not.

One or two true rivals can be handled by setting the missing trailing rivals' probabilities, pair probabilities and errors equal to zero. In (3) with \(j\) absent the entire expression is zero, so the strict upper bound is automatic. When \(j\) exists, \(i\) exists by the trailing convention; an absent \(k\) has zero contribution. Two or fewer rivals then contradict the same inequalities (indeed \(t>5/12\) already conflicts with \(y,z<1/3\) and at most one nonzero). For no rivals the probability \(s\) of completing \(S\) before \(b\) is at most \(1/(m+1)\) by the equal prefix argument.


## Appendix: application to the original width-four branch

The original singleton-minority branch with a two-element private stem gives a₁ preceding b in the fixed two-thirds order. If a retained word has n legal slots for b, the conditional probabilities of b preceding a₁ and a₂ are min(1,1/n) and min(1,2/n). The latter is at most twice the former, so in the absence of a balanced pair it too is below one third. The paper entrance lemma of the pinned v22 source (singleton_stem/rank_lemma.md) places b before every tail label in the fixed two-thirds order. This includes the largest private ideal, with nine labels. Width four implies at most three minimal tail elements, since these elements and b form an antichain. Each of the still uncredited formal stem obligations has exactly three such elements, so the proposition discharges the entire residual bank without changing its reference order.

The frozen index has 43,495 stem keys, all with singleton source aliases: 24,083 have three tail minima and 19,412 have two. The five already credited disjoint subsets total 29,994; their independent membership counts and digests agree with the prior ledger. The uncredited complement consists of 13,501 keys, all with three actual tail minima. The SHA-256 of the sorted comma-separated predecessor-mask tuples, one LF-terminated tuple per line, is `c88bc6fc9365d0ea6ba4bfa63e2a80157f4a11564f7a8bf9ab9ace7b6a318a32`. Stem coverage is now 43,495/43,495 using this proof together with the existing proofs. This is not a claim about the other width-four entrances or a count of actual posets.
