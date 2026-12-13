# Width four: canonical naming restores the fixed swap below saturation

## Setting and result

Take a genuine canonical phase-0, v-first ideal Q={a,b,u,v,W}∪R of size nine or ten. The complete strict predecessor sets of u and v are {a}; W has predecessor set {a,b}. Every element of R is above b,u and incomparable with v. Let r be the actual minimum of R, and require that the original reference restricted to Q has u before v before r. In the accepted source the actual phase-start names a,b,u,v are fixed, the raw canonical next name is W (index 4), and r is the next raw name (index 5). The following raw marked upper element at index 6 has r among its predecessors, as well as a,b,u, so its predecessor mask is at least 39.

We prove the same fixed inequality as in the [saturated swap](D9_W4_V_FIRST_MARKED_W_SATURATED_70_SWAP_PAPER_2026-12-13.md), without assuming that the number of actual points incomparable with v has reached nine in Q.

## Canonical exclusion

The source minimizes the full sequence of actual strict predecessor masks of all labels in the first phase pivot neighborhood with phase-start labels fixed. It minimizes over legal topological namings, not over majority references. We only compare different namings of the **same original poset**, including its full list of actual pivot-incomparable elements.

Suppose an exterior point X is incomparable with v and is not above r. Choose such an exterior point minimal in the true partial order (not the point first in a sampled word). It has no exterior predecessor: an exterior predecessor cannot be below v by idealhood; if it were above v or above r, so would X be; otherwise it would belong to the same set, contradicting minimality. Nor does X have any marked predecessor in R, since every R element is at or above r. The whole strict predecessor set of this minimal exceptional point X therefore lies among a,b,u,W, so its raw mask under the first six canonical names is at most 23. Insert X at raw index 6 before the marked upper element, keeping the first six names fixed and every other original relative label order. This is legal: all predecessors of X occur before the insertion; moving X earlier cannot cross a successor in the wrong direction. The first changed mask is at most 23 instead of at least 39. That contradicts canonical choice.

Hence every exterior point incomparable with v is genuinely above r. Since no exterior point can be below the ideal element v, each exterior point is above v or above r.

## Fixed two-event conclusion

In an original extension with u before v before r, all marked R elements and all exterior elements occur after the original v, by the order properties just proved. Swap the two labels u,v. They retain their common complete predecessor a, and neither is comparable with b or W. No actual successor is crossed by the later moves. The map injects the negative words for weight 2[v before u]+[r before v]−1 into its positive words. The only other words have score zero since u is below r. Thus 2N(v before u)+N(r before v) is at least the total number of original extensions. The same two comparisons exclude the fixed majority reference.

This proof treats every legal continuation of these **canonical** entrances. It does not refute the true geometric counterexample to the swap inequality under arbitrary noncanonical choice of Q. In particular, exterior points incomparable to v have not been discarded because of a mode flag: they are ruled out as obstructions by the actual naming rule.

## Exact source coverage

Pinned archive: `research-session-20261106-0758-fathi-v22-delta9-audit.zip`. Canonical naming rule: `continuation_085/verification/degree_nine/singleton_two_leaf/independent/PROOF.md`, lines 11, 13, 17; compare `canonical(p,kept)` in the adjacent verifier. Naming uses the predecessor masks, not the reference. The source audit checks the full mask of r (7 on all size-ten aliases and 24 size-nine aliases; 23 on the three remaining size-nine aliases), actual leastness, and the original reference direction on every alias.

| Marked ideal size | Canonical keys | Literal aliases | Normalized-key SHA-256 | Alias SHA-256 |
|---|---:|---:|---|---|
| 9 | 19 | 27 | fd387df729c7e9a4a109c1f6988d2aec664d26d593474a8a7c93c69f992f3936 | 4a44c4be955a23cdde17ecd804fa32cd4b7e5e70b0ed065b6953f319c7cecf53 |
| 10 | 80 | 104 | d225e0f0a07ce6d1b842a6529d1ce5808649dc440adaeef777155cf6ffcf7491 | 3c5c7736f457a4b2683b6ff81643c22cee63f368276e945c5341013d648de8b1 |
| Joint | 99 | 131 | ec63b188901bcc85fb117f40aa01a3b299643aeb66106f0f9284510a9973dbb0 | c59cd4c3cf4b34d43d9b56c6d5704eae49162101a7e5f29eec55e261af544fd5 |
| New active v-first paper union | 814 | 1052 | d7198c96e5833db7a57d64ba309cbed30f39fdcabcf16c81ff78afaa864669ea | 2eafdc03a073bfc659f138d0fbba4cc5a2810e6debdc707006ab44f3a73468ff |

Both key and alias intersections with the old 715/921 paper union and the saturated non-least 10/15 are empty. Source classification is finite accounting; the proof of the fixed inequality for every compatible continuation is symbolic.
