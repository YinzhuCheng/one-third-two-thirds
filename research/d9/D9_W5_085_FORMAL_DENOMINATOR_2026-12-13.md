# D9 width-five formal obligation catalog for the frozen 085 v-first route

This is an auditable upper-envelope catalog of finite obligations of the pinned 085 Boundary Balance Theorem 1.1 route, not a census of actual width-five posets or proof that every retained route reaches width five. A source exposed core may have width 3 or 4 and admit an ambient width-five continuation. Keep source families distinct, retain original stage/fixed-label positions and modes 0/1, remove mode-2 phase changes only, and choose only the v-first alternative (do not duplicate b-first). The three-minima branch uses the full second layer; its exposed ideal cannot exceed width five. In the singleton-private-stem branch the true b is incomparable to the full true tail, hence the tail is of width at most four, and the independent index covers that full tail bank. ≥4 true minima selects four actual minima, so the original four-deadline obligation is unchanged for five actual minima. It is not a second five-minimum bank. Small lemmas and two-chain base use the exact same source entries. Sources checked against the pinned global structure audit (width4/5 minima split), the independent stem audit (full true width-at-most-four tail bank), and the already-published W4 normalizer.

Pinned archive: research-session-20261106-0758-fathi-v22-delta9-audit.zip, SHA256 37ba683847007a7fe80a5682d079ccbccce82c1614487d4ebdd9bb672027cc0c. The three tree member paths are continuation_085/verification/degree_nine/singleton_three_leaf/three_leaf_certificates.json (f3d601b864df01b408fce5778a633a9c5056931d276b20e3fd2e015dea6f34a5), continuation_085/verification/degree_nine/two_chain/length_two_certificates.json (7ed3cd6c7d23229bc6b4e0d700af356d83cdc21c8b69a901ee2f74f1191a3b83), and continuation_085/verification/degree_nine/singleton_two_leaf/independent/packet.json (31d4fd6c3c8b9f02ade216df030037978b8a71af3021be423246aa02c7a52fa1). Normalizer checks unique suffix before reading, so archive extraction paths are immaterial.

| Family | Raw | Formal |
|---|---:|---:|
|three_minima|138484|36607|
|stem2|88864|88864|
|v_first|3469|2608|
|three_leaf|174|162|
|two_chain|1731|1410|
|small|42|42|
|singletons/base|2|2|
|Total|232766|129695|

Full family/key/all-source-alias JSONL SHA256 acb27c6df89157dc952fbdc20ff6e9d188181da65bdcf42b438d918bbd3da46c. The actual same program with exposed width≤4 and stem width≤3 reproduces exactly W4's 60,238 raw / 52,234 normalized and SHA 277fbf6032807f788542e57c95555199a7b04ea7348173e58ea297f598c30d64. Alias order uses raw source insertion order within each key, as the original index. Exact full alias must be joined before crediting a proof slice.

## Independent replay

The second implementation reconstructed the index from the original source, independently checking prefix order, antichain width, canonical relabeling, and the all-alias list. It matched the width-four regression and the width-five catalog digest. The width-five count is a denominator for proof obligations of this particular route, not a count of finite posets of exact width five. A covered key must be supported by an independently audited proof whose hypotheses cover all of its relevant real continuations; matching a width-four key does not suffice. No pure-paper numerator is claimed here.
