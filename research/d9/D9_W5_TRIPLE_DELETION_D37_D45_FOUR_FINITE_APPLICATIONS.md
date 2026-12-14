# Four width-five applications of the three-deletion theorem at true masks 37 and 45

Use the original uniform linear-extension law of the full poset. Write \(Z=|\mathcal L(P)|\) and \(\delta(p\prec q)=3N(p\prec q)-Z\). In both native cases the printed eight-point downset, in physical order \(a,b,u,v,c,R,W,S\), has masks \((0,0,1,1,2,5,13,s)\) with \(s=37\) or \(45\). Hence \(D(R)=\{a,u\}\) and \(D(W)=\{a,u,v\}\), while \(S\) actually requires \(R\), and does not require \(b\). The underlying conditions are the original D9 two-chain phase-0/mode-0 entrance, \(D(c)=\{b\}\), \(P\setminus\uparrow a=\{b,c\}\) (inclusive upper set), and the complete canonical \(K_c=P\setminus U_{\rm strict}(c)\) prefix with fixed first five names; mode 0 is not presumed terminal. Arbitrary actual unprinted points, edges and extension orders are included.

The [three-deletion theorem](D9_TWO_CHAIN_TRIPLE_DELETION_COLLISION_AND_REVERSE_RANKS.md), pinned at commit 829e06686071586f7588830fac72a68bbd6c8151 and blob c9bfc5c9adb63af3c2620dc4770f6e1cefbc94f6, needs that every retained \(Y\in K_c\setminus\{c\}\) with \(b<Y\) and \(Y\parallel u\) still has at least three predecessors after deleting \(b,u,c\). None of the displayed marks is a violating point. For a minimal unprinted violator its strict predecessors are \(a,b\) and at most one further name \(z\), since it avoids \(u\) and \(c\). If \(z>b\), it is itself an earlier violator; otherwise its only predecessor is \(a\), and the earlier canonical display of D5 forces such a mark to be displayed already, as \(u\) or \(v\). Thus any extra name here is \(v\), and the offending point with mask at most 11 is actually available before the printed D13. This violates the complete lexical minimum in the same canonical ideal. The theorem therefore applies under the whole original quantifier:
\[
2\delta(u\prec b)+\delta(c\prec R)>0.
\]
All four actual reference literals put \(b\prec u\) and \(R\prec c\), so these are two fixed original reverse comparisons. This is an alternate fixed bank, not an identity with the archived original colex weights.

## Frozen source and exact active-grade receipts

The exact freeze is the original Fathi v22 audit ZIP, SHA-256 `37ba683847007a7fe80a5682d079ccbccce82c1614487d4ebdd9bb672027cc0c`, original continuation_085 verification/degree_nine/two_chain/length_two_certificates.json SHA-256 `7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83`. Reading the original ZIP member and checking all 529 records / 1731 references gives exactly one alias for each tagged key:

| cid, reference, ordinal | Physical S mask; original literal | Original colex items | Tagged key/group compact JSON+LF SHA-256 |
| --- | --- | --- | --- |
| 110/r1, 344 | 37; 01235467 | [[1,5],[8,1],[9,6]] | 315d1214ee8b19126cee0b9c3d6dbc9cacf3804ebd6dcbfdb25b70e4b5baf71a / 2793ca5e8cce45acdd6c9a6988bad08046506af2a104f2ac1d2898e01524eba2 |
| 110/r2, 345 | 37; 01235476 | [[1,1],[8,1],[9,2],[15,1],[16,1]] | afe5b9aead4e3433e1c7b85306c1dcec7a7ec81dc8c4d6d47722e660542efa65 / ea58b736aa2a2d6793cddca470ccf129504a4a78c87cf5a97edca067f532dc66 |
| 112/r1, 354 | 45; 01235467 | [[1,4],[8,1],[9,5],[11,1],[15,1]] | 7c53882479167164de94542881efb12fd9884427e61161602fabe9e91e70cf6b / b194601527fb39b775dd4415284423e5f5e0854a6e4f1fc731ed4178c7173ae7 |
| 112/r2, 355 | 45; 01235476 | [[1,1],[9,1],[14,1],[15,1]] | 32fbd873f755f095e2f729c035915fdcd61b0d2ad4d4c420869365727328eef1 / 5c06f8d67325991eaf1dc31a1e3265e25183e6288d7fec990783a1189aac3027 |

Joint tag/group SHA-256 `a2a9f9e8aaf8ecc74e86bfe7d24a8e9e4cb4ce2ed8a785a6b3105378f469ea89` / `d7694ac4639d76da1880485eb770eaf292ff8cbe43155c5321142f8683cddcd8`. The common route tag is two_chain, phase 0, pivot-prefix (0,1,2,3,5), mode 0; the four normalized tails after (0,0,1,1,5,2) are (13,21), (21,13), (13,29), (29,13). These are **zero-based #109 and #111**, not the earlier accepted #110 (physical S=39), #112 (S=47), or any D15 application.

Prior active F ownership, as of the ledger at 128,702 paper keys:
- Ordinal 344 is V311 Small3 BIND line 132 (BIND.jsonl SHA-256 b8b44d580a6c13bee89e0907c828a695f7ca0d87f81b887e058355ee42139437), with exact small3-audit line 239 `344 423 15 0` (SHA-256 43b32ff753978f8304fe77bfabf11f0fedcf319dbc8cc9d206c72a26a6711047). The admitted grade bucket is [V311 Small3 Q8](D9_V311_V313_STRUCTURED_PROOF_GRADE_RECONCILIATION.md).
- Ordinals 345, 354, 355 are exact V315 Q8 held255, NEW_NATIVE_BINDS entries 57,62,63 (SHA-256 a78180e2973a5357ce39cab0bebf8657af06031e32739343d7a17778fb2d305c). The first two are in q8-90-audit lines 35,37; the third is q8-independent59 line 1, not held127. These are in the admitted [V315 structured route](D9_TWO_CHAIN_ARCHIVE_STRUCTURED_GRADE_RECONCILIATION.md).
- The [prior accepted-source anti-join framework](D9_W5_V314_THREE_REFERENCES_ACTIVE_F_ANTIJOIN.md) was redone on these four singleton tags, with the exact later source lists through ledger blob 30e481aa2091e2802fd1bce557da3fe22ef52474. In particular, the early original eight marks have no four-antichain, \(W\) truly misses \(R\), these are nonterminal and absent from the admitted archived rank-return and V311 A source lists. Physical S=37 and 45 miss the accepted S=39 and 47 two-head lists as well as all subsequent true D15 entries. The anti-join is route-wise rather than a recovered complete live binary set.

Four distinct full-source structured finite obligations are replaced by applications of **one existing theorem**. No added sign chart or cutoff search is used.
