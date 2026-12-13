# Width four: a swap in the saturated v-first ideal with marked W

## Statement

Let Q={a,b,u,v,W}∪R be a true ideal of a width-four, degree-nine poset P, where R has six elements. The only minimal elements are a,b, with D(u)=D(v)={a} and D(W)={a,b}. Every element of R is above b,u and incomparable with v. The genuine least element r of R is incomparable with W. The fixed majority reference has a,b,u,v,r,W in these first six positions. Other relations involving W, including its successors in R, are not discarded.

The nine actual elements incomparable with v are b,u,W, and all six elements of R. Because Q is an ideal, every exterior element is therefore above v. On the original uniform linear-extension distribution,
[
2N(v\prec u)+N(r\prec v)\ge |\mathcal L(P)|.
]
Thus u before v and v before r cannot both be strict two-thirds majority comparisons.

## Proof

For each original extension with u before v before r, exchange the positions of u and v. Both still follow their common predecessor a and are before all of R, since r is its least element. They are also before every exterior element, which was after the original v. Neither has any relation with b or W. The new word is therefore a legal extension, retains the order of all other elements, and satisfies v before u before r. The swap is injective, with inverse given by the same swap.

Consider the fixed extension score 2[v before u]+[r before v]−1. Since u is truly below r, the score is −1 on u before v before r, +1 on v before u before r, and 0 on u before r before v. The injection pays every negative term. No computer-assisted inequality is used.

A general form is useful: if x is below z, y is incomparable with both, D(y) is a subset of D(x), and every strict successor of x that is not a strict successor of y is at or above z, then swapping x,y in the words x before y before z is legal and yields the same inequality with (x,y,z) in place of (u,v,r). This uses actual successor containment, not the rank of a point in a sampled word.

## Original source attachment

The actual phase-0, mode-0 saturated group contains 70 normalized keys and 91 full literal aliases of the 80-key marked-W family. In every accepted alias the named least r is the fifth element of the fixed reference, W is its sixth element (regardless of W's canonical raw name), and the two scored edges oppose the original reference. The remaining 10 keys do not have a least R element in the indicated position and are not covered here. The two less saturated size classes are not credited.

Independent full-source replay verified zero overlap at the original-alias and normalized-key levels against the previous 645-key, 830-alias v-first paper union.

* Increment key SHA-256: `cd980b34f60b0fe0c3dd3e8e30bb0440a823515dba98f31b8049968f4057d1e0`.
* Increment raw literal-string alias SHA-256: `daecaaa59f7a3b309f24da2cbd356cd8bb21f29159823e0f1f11f8f0affa84de`.
* Updated v-first paper union: 715 keys, 921 aliases; key SHA-256 `49dadf72e23b0339a3b3ff573e76d230c545be57d9de8e4793e61cc0026e941e`; alias SHA-256 `db558514e9d9b03d5c59d33033f7b7bee9e7586647919c78652376b31cb5762f`.

The width-four paper count is now 49,184/52,234 formal obligations.
