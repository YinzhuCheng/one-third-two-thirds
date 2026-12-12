# Width six: independently reconstructed disjoint pure-paper lower bound

All IDs refer to the pinned `models_w6.tsv` from the audit archive, SHA-256 `f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae`. This is a new certified basis of **46,811 distinct keys** (97.2797%), not an estimate of the number of keys that intrinsically need a finite proof. It is not added to the earlier chronological tally. Some earlier accepted paper keys may lie outside this basis; no earlier proof is revoked. The complement of this basis is 1,309 keys, not a list of mathematical gaps. All cases of the source were independently covered by the previous complete proof system at least at the structured level.

## Disjoint priority order

Take the sets in the following order, subtracting earlier ones from each. Whole no-00 scope is checked by the referenced proof partition below. For the rows with exactly one true 00, the two-wing, low-high-count, and same-wing three-mixed hypotheses use actual labels and the original fixed path (not a half-profile or an averaged path).

| Source selector | Gross | Disjoint addition | Published mathematical basis |
| --- | ---: | ---: | --- |
| No actual 00 | 41138 | 41138 | Disjoint scope and source audit below |
| At least two actual 00 | 2262 | 2262 | [Exactly two](D9_W6_TWO_REAL_CENTERS_FULL_PAPER_TOPOLOGY_2026-12-10.md); [at least three](D9_TRUE_CENTRAL_ANCHOR_TOPOLOGY_THEOREM_W6_W10_2026-12-10.md) |
| Exactly one 00, both wings have a true pure depth at least two | 2186 | 2186 | [Two actual deep pure wings](D9_W6_SINGLE_REAL_CENTER_BOTH_PURE_EXTREMES_PAPER_2026-12-10.md) |
| Exactly one 00, at most one depth ≥3 among the remaining windows | 756 | 506 | [No high window](D9_W6_ONE_REAL_CENTER_LOW_DEPTH_TOPOLOGY_2026-12-10.md); [one actual high window](D9_W6_ONE_REAL_CENTER_ONE_MIXED_DEPTH_PAPER_2026-12-10.md) |
| Exactly one 00, three mixed, two pure windows on the same wing | 496 | 452 | [Same-wing three-mixed topology](D9_W6_REAL_CENTER_SAME_WING_TWO_PURE_PAPER_2026-12-11.md) |
| Exactly one 00, original 3,659-key paper floor (IDs below) | 491 | 247 | Previously verified original paper case selectors |
| Exactly one 00, actual unique opposite 01 and adjacent full mixed (IDs below) | 20 | 20 | [Audited centered endpoint proof](D9_W6_REAL_CENTER_SHALLOW_RIGHT_DEEP_LEFT_ADJACENT_FULL_PAPER_2026-12-12.md) |

No assertion about the entire split-wing three-mixed or four/five-mixed centered sectors is required for this bound. The evidence audit checked all mathematical hypotheses documented in the table; orientation for a physical reflection reverses the original named path. Role renaming never chooses a better path.

To reproduce, read `model` and `rows_lu` from the pinned tab-delimited source and interpret each pair in `rows_lu` as the window's two depths. A pure on one side has the opposite coordinate zero and its own strictly positive; a mixed window has both positive. Use every true 00 as a separate label. Use the table predicates on these labels to form the original-ID sets and union them (both reflections retain their given source IDs). The sorted LF original-ID digest of the complete basis is `4bfb71d537794423335bc921aa54695189ee86a4300ada06bc8a41956456855c`; the complement's digest is `80d7b6362b2d8e761ece2653810cd138d2e3d78699c24bc3918ad482297c0412`.

### Original 3,659-key floor: 491 with exactly one true center

Sorted decimal LF digest `8aa92e6230890764d884081aae57b0017902a1c5e4ff0e40e83e6668b10ad1df`.

```text
3061
3062
3063
3064
3065
3066
3067
3068
3069
3070
3071
3072
3073
3074
3075
3076
3077
3079
3080
3081
3083
3084
3086
3088
3089
3091
3092
3093
3095
3096
3098
3102
3103
3104
3106
3107
3109
3111
3121
3122
3123
3125
3126
3128
3130
3131
3133
3134
3136
3140
3141
3143
3145
3151
3152
3154
3158
3160
3166
3167
3168
3170
3171
3172
3174
3175
3177
3179
3180
3183
3184
3187
3194
3195
3198
3212
3213
3214
3217
3221
3222
3225
3232
3242
3243
3260
3261
3264
3265
3267
3290
3292
3299
3300
3320
3356
3365
3386
3401
3456
3457
3458
3460
3461
3463
3465
3466
3468
3469
3471
3475
3476
3478
3486
3487
3489
3493
3504
3507
3522
3523
3550
3565
3621
3622
3623
3625
3626
3627
3629
3630
3632
3634
3635
3638
3639
3642
3649
3650
3653
3667
3676
3677
3680
3687
3697
3716
3720
3754
3755
3820
3911
3920
3921
3924
3931
4109
4118
4139
4275
4561
4726
4781
4782
4783
4785
4786
4788
4790
4791
4793
4794
4796
4800
4801
4803
4811
4812
4814
4818
4848
4946
4947
4948
4950
4951
4953
4955
4956
4958
4959
4961
4965
4966
4968
4976
4977
4979
4983
4994
4997
5012
5013
5040
5132
5315
5441
5442
5443
5444
5445
5446
5447
5448
5449
5450
5451
5452
5453
5454
5455
5458
5459
5462
5469
5470
5473
5477
5487
5496
5497
5500
5507
5511
5517
5526
5536
5540
5574
5575
5640
5676
5731
5840
5938
6546
6766
7135
7405
7460
7569
7911
8131
8500
8912
9132
9501
9627
9628
9629
9630
9631
9632
9633
9634
9635
9636
9637
9638
9639
9640
9641
9642
9643
9644
9645
9646
9647
9648
9649
9650
9651
9652
9653
9655
9656
9657
9658
9659
9660
9661
9662
9663
9664
9665
9666
9667
9668
9669
9670
9671
9673
9674
9675
9676
9677
9678
9680
9682
9683
9684
9685
9686
9687
9688
9689
9690
9691
9692
9694
9695
9697
9701
9702
9704
9706
9707
9708
9710
9712
9713
9715
9719
9721
9722
9729
9730
9732
9733
9734
9742
9744
9748
9749
9757
9770
9776
9785
9791
9792
9793
9794
9795
9796
9797
9798
9799
9800
9801
9803
9804
9805
9806
9807
9808
9810
9814
9816
9821
9822
9831
9847
9848
9849
9850
9851
9852
9853
9854
9855
9856
9857
9859
9860
9862
9866
9867
9869
9871
9877
9878
9880
9884
9886
9895
9898
9913
9914
9941
9956
9962
9963
9965
9969
10027
10033
10042
10076
10160
10216
10217
10218
10219
10220
10221
10222
10223
10224
10225
10226
10228
10229
10230
10231
10232
10233
10235
10239
10241
10246
10247
10256
10281
10342
10343
10344
10345
10346
10347
10348
10349
10350
10351
10352
10354
10355
10357
10361
10362
10364
10366
10372
10373
10375
10379
10381
10390
10393
10408
10409
10436
10451
10528
10711
10901
11041
11251
11377
11378
11379
11380
11381
11382
11383
11384
11385
11386
11387
11389
11390
11391
11392
11393
11394
11396
11400
11402
11407
11408
11417
11442
```

### Center and adjacent full mixed: 20 original IDs

Sorted decimal LF digest `d12e7aa9787aed89efb95c35639ed004fd9072aebf85b7073e1165029bce2cfc`.

```text
4250
4267
4536
4553
4881
4883
4931
4934
5271
5273
5299
5301
5356
5359
6070
6087
6356
6373
7452
7738
```

## Audit details for the no-00 theorem scopes


Pinned original models_w6.tsv SHA f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae. Read metadata model, rows_lu, cuts in unique archive member /independent-remaining-audit/antichain/models_w6.tsv. IDs are original integers, SHA over ascending decimal LF. Mixed = both parameters positive; full = depth4. With no 00, the maximal-antichain entrance min(a)=min(b)=0 forces two nonempty pure wings. For structural predicates orient larger pure wing left and include physical reflection without identifying distinct original IDs.

All associated published paper results establish 28Z−3H>0 under all six actual lengths and eligible outer orders for each fixed original six-label path with weights 5,6,6,6,5. Older finite proofs must not substitute for the restorations cited below. This note builds a replacement lower bound by disjoint source scopes, not a chronological increment to a live numerator.

| Mixed number and pure split | Keys | Current paper sources |
|---|---:|---|
| zero, 3+3/4+2/5+1 |2654| D9_W6_ZERO_MIXED_PURE_WINGS_PAPER_2026-12-12.md |
| one, 4+1 |3994| Published 546 initial +206 earlier +3242 newer source partition; crosswalk “reconcile the remaining real dual-extreme single-mixed keys” |
| one, 3+2 |4946| Published 298 initial+944/712 no shallow pure+872 sole shallow pure in long wing+1444 true01 short wing+676 repeated long10; crosswalk closing same heading |
| two, 2+2 |5426|2197+2571+658 by 0,1,2 full |
| two, 3+1 |8926|3172+4378+1376 by 0,1,2 full |
| three, 2+1 |11104|3304 all shallow+7800 at least 1 full |
| four, 1+1 |4088|3008 full-bearing; 1080 all shallow=116 older all11+964 later; crosswalk “Screened four-mixed, full-depth scope: all pure-depth pairs are paper” and “Four shallow mixed windows: last five pure-depth pairs” |
| Total |41138| 9f96e07b177161f2c57f16ff134fac0e93923b71862e8fff44383f75659fde1e |

## Two mixed: pure 2+2 then 3+1

Pure pair shorthand 11 is two depth-one pure labels on one wing, not the mixed label 11. For 2+2 use the unordered pair of pure wings to prevent physical-dual double counting.

- 2+2 zero full, 2197: crosswalk “Complete balanced-pure split”; actual shallow on both (192), on exactly one against twin (336) or distinct (480), on neither with two twins (207), one twin (578), none (404). Named TWO_SHALLOW_MIXED files DOUBLE_ANCHOR/DOUBLE_ANCHOR_EXTREME, RIGHT_TWINS_02_03, RIGHT_DISTINCT, OPPOSITE_TWINS_NO_ANCHOR, TWIN_DISTINCT_NO_SHALLOW_ANCHOR, BOTH_PURE_WINGS_DISTINCT.
- 2+2 one full, 2571: both shallow wings 288 (DOUBLE_SHALLOW_TWO_FULL_MIXED extension); exactly one shallow wing, actual pair 11/12/13/14 each 258 (TWIN_10_NONSHALLOW_RIGHT_ONE_FULL_MIXED including appended true pairs). No shallow: real twin20 first 463 and then real twin30 334 (NONSHALLOW_PURE_TWINS_ONE_FULL_MIXED); distinct with real20 412 (NONSHALLOW_DISTINCT_WINGS_ONE_FULL_MIXED); last (34,34) 42 (BOTH_34_ONE_FULL_MIXED). Independently verified cell counts: twin20 with 22/23/24/33/34 =51/102/102/104/104; remaining twin30 with 23/24/33/34 =104/104/42/84; distinct 23/23,23/24,23/34,24/24,24/34 =51/102/104/51/104.
- 2+2 two full, 658: both shallow 96 (DOUBLE_SHALLOW_TWO_FULL_MIXED), only one shallow 280 (DOUBLE_FULL_ONE_SHALLOW_PURE_WING). Otherwise exact disjoint cells (22,22)=18; (22,23)/(22,24)=72; (22,33)/(22,34)=40; (23,33)/(24,33)=40; (23,23)/(23,24)=54; (23,34)/(24,34)=40; (24,24)=18. These are the seven sequential “Dual-full mixed” proofs. The last gross 90 has earlier physical dual overlap 72 and only 18 novel cell members. No original dual-full cell (33,33),(33,34),(34,34).
- 3+1 zero full 3172 =2336 repeated (SAME_WING_REPEATED_PURE_TWO_SHALLOW_MIXED) +168/168/168/332 distinct left 10/20/30,10/20/40,10/30/40,20/30/40; crosswalk “Real repeated same-wing pure depth 2” states exhaustive scope.
- 3+1 one full 4378=252+756 triple10 or twin10 with different pure (TWO_REAL_10_ONE_FULL_MIXED); +1578 twin20 with third pure20–40 (three TWIN_20_THIRD_PURE_RIGHT* one-full files); +720 remaining actual left10/20 and third20–40 (TRUE_10_20_THIRD_PURE_ONE_FULL_MIXED); +1036 left10 or20,30,30/40 (DEEP_LEFT_10_OR_20_30_30_OR_40_ONE_FULL_MIXED).
- 3+1 double-full 1376 =600 twin20 +336 twin10 +156 distinct 10,20,30/40 +188 deeper 10/20,30,30/40 +84 actual10,20,20. Sequential crosswalk ends with “Exhaustion of no-00 three-plus-one double-full” and gives aggregate matching hash 2a2caccd….

## Three mixed: full screen and restored paper files

All shallow 3304: crosswalk concludes exact exhaustion under “Deep pure pairs with shallow mixed windows,” using all actual left pairs 11,12,13,14,22,23,24,33,34 (no full pure repeats), the twin proof with and without real mixed11 and distinct pure pair proofs.

|left two pure|C01|C02|C03|C04|
|---|---:|---:|---:|---:|
|10,10|88|132|176|220|
|10,20|88|132|176|220|
|10,30|88|132|176|220|
|10,40|88|132|176|220|
|20,20|132|240|356|472|
|20,30|132|240|356|472|
|20,40|132|240|356|472|
|30,30|88|170|260|350|
|30,40|88|170|260|350|
|Total|924|1588|2292|2996|

- All equal-left cases: C01_EQUAL_LEFT_WINDOWS_MULTI_SPILL (220) + TRUE_REPEAT_PURE_ANCHORS_NINE_FAMILIES §paper-replacement-for-family-11 (88); C02_EQUAL_LEFT_WINDOWS_TRUE_SPILL (542), C03_EQUAL_LEFT_WINDOWS (792), C04_EQUAL_LEFT_WINDOWS (1042). Exact source last three hashes agree b52c228…/334655e…/16e9b48….
- C01 10/20 D9_W6_SHARED_SLOT_TRUNCATION_AND_SAME_WING_PRICE_2026-12-11.md §§13–14 partition by actual 11. 10/30,10/40 D9_W6_THREE_MIXED_TRUE_30_40_COHERENT_ROW_PAPER_2026-12-11.md, both whole families independently accepted; dual cuts; real double11 included. For 20/30,20/40,30/40 use D9_W6_TRUE_C01_DEEP_PURE_PARTIAL_TENSOR_PAPER_2026-12-12.md, **restores 352 formerly finite complete-type minima**, not the historical net-head draft. Explicit 352/352 same exact source IDs SHA ea0201d3….
- C02 10/20,10/30,10/40 use D9_W6_TRUE_02_10_20_THREE_PREFIX_COHERENT_EDGE_PAPER_2026-12-11.md, D9_W6_TRUE_02_10_30_SHARED_C_HEAD_DRAFT_2026-12-11.md (uniform expansion repair), D9_W6_TRUE_02_10_40_THREE_ANCHOR_2026-12-11.md; all three actual cuts, arbitrary real mixeds. 20/30 use D9_W6_TRUE_02_20_30_SIX_CUTS_2026-12-11.md with corrected shared-left shell argument for actual 13: exact 240/240 IDs and SHA22a6153d…. 20/40 use D9_W6_C02_X20_Y40_CLIPPED_COMPARISON_PAPER_2026-12-12.md, matching 240-key SHA49d1f312…. 30/40 use 02/20/30 file's appendix “paper-replacement-for-the-screened-c02x30y40-depth-four-bank”; **not** the older audited-transfer appendix reclassified finite. Exact 170/170 (actual22:92; actual13 with no22:78), SHA352cd6b2….
- C03 10/20,10/30,10/40: true22 use 03/10/Y four-prefix file's “actual-k22-a-common-rate-eight-separation-bound-and-three-true-shortened-tapes”; no22 use D9_W6_TRUE_03_10_Y_NO22_FOUR_PREFIX_PAPER_2026-12-12.md. Their explicit lists reparse 216+312=528 disjoint, exact SHA6e06541e5bd1ef6604cd5d842ece812f6a708a04bed10979340b5abe3253db30. 20/30 use RIGHT_ONLY_TRANSFER (incl. 13 upgrade) + LEFT_MIXED_TRANSFER_DRAFT (incl. corrected 22/11 seam), exact explicit 28+328=356, SHA7e1b8e0e…. 20/40 use RIGHT_ONLY_ENDPOINT plus the five independently audited signed replacements in LEFT_MIXED_ENDPOINT_DRAFT, **not** original downgraded complete-type appendix; reparse disjoint 28+14+42+72+104+96 exactly356, SHA341ea09c…. 30/40 use D9_W6_C03_X30_Y40_NET_HEADS_DRAFT_2026-12-11.md (all20 actual cuts, real net heads), explicit260 exact SHAe03f1ff3….
- C04 10/20,10/30,10/40 D9_W6_C04_X10_REAL_C_ELIMINATION_PAPER_2026-12-12.md, 220 each (older60 for Y20 already inside the whole theorem). 20/30 and20/40 use C04_X20_WITH_L3_BEFORE_U1_PAPER then C04_X20_ALL_EXTERIOR_ORDERS_PAPER, each220+252 by first-cut sectors. 30/40 analog C04_X30_WITH_L3_BEFORE_U1 then ALL_EXTERIOR_ORDERS, 110+120+120; q1 is the written orientation parameter before reflection.

No cell remains finite after replacing the stale grade references and reading complete stated mathematical domains. The 72 previously withheld real-double-11 keys have since been rejoined to the existing proofs in the crosswalk. Do not add 41,138 to an old cumulative numerator; rebuild disjointly with the separately audited centered domains.

## Full source hash directory
```text
(0, 0, 5, 1) 872 284fb85118a16c2582b445ad894bf05bd820d8e6718aeea4259fd8365b9655e8
(0, 0, 4, 2) 1200 7bad3895d76b600d137ad60924735422f398056c0be99330bb733d389e5fbfc9
(0, 1, 4, 1) 3994 e9a0c18efcd03befc24bd883c4fd49572b23e4be97ac43d2d6ee023600d4f61b
(0, 0, 3, 3) 582 575110ab27bebe6c9feb4d5b1f89c787ae51e30159171a0b1c3f4a7f4aa9d770
(0, 1, 3, 2) 4946 df9e52a99d11cf775ee84aecb66ae5a850a388fae387302ceb2da18959bde478
(0, 2, 3, 1) 8926 714f56ab87048addbe496fa838478d3a9585b3145517aed50f4dca2da7a628e3
  0 3172 ed1df363b556dbca60f68be858b8b51f633f825310c4e50772eb543e5a470be2
  1 4378 a5b251e52e2bcbfd1d33ce5e98cde24df30c8f84d1279fb0caf2bcaa7d1d5f3a
  2 1376 2a2caccd0daac72f683d752480111c4ebf7f867c35cf5d8e272bc51837412731
(0, 2, 2, 2) 5426 6a0865ad2c67c3591ca06f420d0511cbffc3e3b67372cb128c187869acea13b3
  0 2197 cab82a0e6a56e4d0934a8b7287983f836967704e6df8a88a3612f139c130bae8
  1 2571 ef63fb9e1129703d14b80132932b3e8ccaa899a769fa22ad481985c6e6a11c57
  2 658 3c0f4b15f68da6ffd7f3e17d10c4b975ece49680378cb34ca79156894ea6fb14
(0, 3, 2, 1) 11104 466e2c5e8a885d6212cfefd504c5dfea768be3cf162fa202f029686a4fb93b29
  0 3304 21547ce683142861fc0e496bb9516a460fd902a43868f9b8380d8e465a67a235
  1 5174 1d021091696d32aac74f9e34a252cb0cd6289a77fe967954e2cf7c0afc863f22
  2 2316 157d8126793df91df71cb21deb03e4e38f9d2e716b8ebf60185df2c42cfb03fd
  3 310 69db096738394f84b6f96d9947609c73ffc63a8ade3cba582ec0ec3c4e2e8029
(0, 4, 1, 1) 4088 2b48cf1d135ed68167dddc1e66ebf03b05bea842ebc78e9ae56791f2a935c47a
  0 1080 9fd3b51ec22eb817037a5817e62d2f296ec1f44e75466ce9b7a12d982553ffc2
  1 1928 062eaa2acfaf5fdd72db5e9ebbce2bfebeb8e3e680e38925e91a3e010cf770e3
  2 964 407f83c49b1999dab2c3fe12257fd97d054b853967f15f1bf11dab1feef14336
  3 116 3c984fbfc1d80aa03e78b59df3e1331ad5c9c59bb25b5bc8ae71c1f5d9edf14d
(1, 1) 1 88 1dbe4d85de792c475792144d4de65c96dafd36f41da50519f7b76069c216d003
(1, 2) 1 88 8a99c7a4ac60eac459d5aea836e07566671bee25e2752f38658ebee8dba80714
(1, 3) 1 88 efe8709866be622295ef3fe1f625f31ad2fef106f6f989700babcf56578c6e6f
(1, 4) 1 88 0412d15e9b9ed5845e829d67e2b6e37edd47f091898ddfd8fdab5aa56e73b9f9
(2, 2) 1 132 7b45d8b6d0e6e9623c3221ae951a4dfc7daccd90e5354821f3a2b59e19dd1d21
(2, 3) 1 132 16fee59626c5e1883fb0481e413dc1fa434df7fb6fa85c23425ef0a62dee159a
(2, 4) 1 132 8c1fc3fe0e910e2d38215fb42b63ca36beb2302f3f155ad2b6ad5240c71241a9
(3, 3) 1 88 adf07cb2c3e27eb2650205e79fca93b7d53c1dfe39c4e5a443b1f1f69c5116c6
(3, 4) 1 88 fcdae1ca142014c4035e6ccbe9589fd583bb06120d7be122dcaa6e1f8cf87baf
(1, 1) 2 132 c22730e0d11035ea0f7a663d38f897a8cd40104d98b65d180dfbf9dd3f7ce3e7
(1, 2) 2 132 c8a0d6ff2e9556835ef2b11b8afb739a1e81c6d156d3e01be5e00b1cc7225d11
(1, 3) 2 132 9fe3b0ffd472d9a2a7199b622707a1eb2a0dabe9c1d8c1b74d5808b1baa28512
(1, 4) 2 132 6047c661f9f34865df4869aa725935139423fc25f17e6b3d7078ba957cab48fa
(2, 2) 2 240 76e7b12e1f21746b5d65840316af20d741ef2d5a97bfd9c3bf34f47eaf2b0506
(2, 3) 2 240 22a6153d5ab6fd7eb01b35779dc2e100bf59f222a4506fc1d59bfe7ff197b02d
(2, 4) 2 240 49d1f3120e8f1a1c3d6a4cf5b5f54b3d8f4a1d6e74ef5574bab1581467922c96
(3, 3) 2 170 6572295e7b888a7fae8a00810f2810bce1520c3499f724a9000bacf6922b5139
(3, 4) 2 170 352cd6b2f703e637c015b95f55f186c266eb0e4f3d34ee111b73fc2276d431f1
(1, 1) 3 176 765b51929ccc84ff166bffd259063918118eb19e9ff1ffd78195caee4acf4a48
(1, 2) 3 176 62aef7d8ba482b15864e7fd756f1e4643729616ba68bcb658323f1f4e9006a75
(1, 3) 3 176 ea2f36734a67c3dd064a093799f77977768f4dbd84f58599bb29cd5a08c6a9e6
(1, 4) 3 176 89f869745d034e5fb8bdeb56262ef16911f658d88168afe3bd5c53a4ba6642ec
(2, 2) 3 356 a8cf32b60c1afce94060f163cdf2bb6cf9c7ef59b6be297b768af12b55496a26
(2, 3) 3 356 7e1b8e0e37ac0d73737518b0308d8cbb298b1d2caba35bca7de10cfc9353c72a
(2, 4) 3 356 341ea09cdcc9852c0d1b75597786335873ac201fdc7fbc7605fca370ab1e7ae1
(3, 3) 3 260 e22bdad3a021820cda4279004dcb71681a3d7a992d8c75b9f1491e634ea9d6bb
(3, 4) 3 260 e03f1ff32b0d41a09d9d3c51d8a26743814a14ba584afaac722b592a6fad1e91
(1, 1) 4 220 08448f8eca8f040d4ee343a690692dd54337308950bfa00f3c3fa05c650d6449
(1, 2) 4 220 69bbd913a0ca9a4c2ee8f39ebdf457251aefa2a4a11c244f10ec44e2a8fc5f64
(1, 3) 4 220 53ee2287b28ab35c3a309c78c92771773712b4a0a2f0e334abfc00073f43e88d
(1, 4) 4 220 b6279b195844c19fe84ea649bfa9553ee0b0273ba2862178248a337823570fa1
(2, 2) 4 472 794a1d240af8f777ef3426b1b8f4c7effd88a44c1213329f17232a17f7b2183f
(2, 3) 4 472 a65d4f29733ffdb7c6a644d8476e88bffcdbfe97bd9c5b59a5d63613c1698d5b
(2, 4) 4 472 50ed75c56df53acfea4d59b9306a0df77e928fc371b8076ee4d476bc0f3db3e4
(3, 3) 4 350 554a696374a63a4620754a59042294bf8d125bb3545943e78707c438ff76ab98
(3, 4) 4 350 b76ba6bef6daeef1df300818501d8efdc9f6549458ca5681e2de571385f6eef5

```

## Two additional reviewed one-center scopes

Neither relies on the historical split-wing three-mixed or four/five-mixed summary. Use the previous certified set first, then apply these predicates to the pinned original keys, removing anything already present:

- [Actual coordinate depths at most two](D9_W6_ONE_REAL_CENTER_BOUNDED_WING_DIRECTED_TOPOLOGY_PAPER_2026-12-10.md): with one true 00, all five other windows have both coordinates at most two. The paper uses a global directed incidence bound and the inequality that among two consecutive edges in the residual three-label segment at least one is cheap. The mathematical scope does **not** inherit the narrower high-count restriction used to claim old net source credit. Gross 561, new to this basis 86, digest `2e11e7d47346b4ef0675f7f96f36fa9c84933e4161ad858b3ac8227e49b4cd46`.
- [A true long and a true balanced mixed window](D9_W6_ONE_REAL_CENTER_LONG_AND_BALANCED_MIXED_PAPER_2026-12-11.md): one actual 00, actual 31 paired with 12/21/22, and three lows from 10,01,11,20,02 without both actual 20 and 02, including physical reflection. Gross 180, new to this basis 96, digest `b5cb9db81515cda0a88ee62192a76c11104723579477ee14480eccbead19ac7a`.

The expanded disjoint paper basis is **46,993/48,120 (97.66%)**, sorted-LF digest `3b4fa0a192c3a1993edf2bd6fe435365df29568dd0b7ce10acc916c6bfe3034b`. Its complement has 1,127 keys, digest `82ed119a54781dde7858aaf6f4b3348e652d7e2b338239097e4949670d0f7ae7`, which are unclassified by this basis, not necessarily all awaiting a paper proof.

## Explicit proof of centered four/five mixed, and two centered high-span branches

Add after the 46,993-key basis above:

- [Centered four or five mixed windows](D9_W6_ONE_TRUE_CENTER_FOUR_FIVE_MIXED_DIRECTED_RESIDUAL_PAPER_2026-12-12.md): true single 00 with at least four actual mixed windows. Fixed genuine path, directed residual proof, independently audited. Gross 306; 188 outside the prior basis (sorted decimal LF digest `277014474256dfe48cb688fa6716b6e3ad0a150fa15d03edc4c86680d60c8a2d`). These 188 already appeared as historical paper credit, but the full math is now available and neither uses the old count nor requires finding its missing old proof body.
- [True opposite 01 and one or two mixed windows](D9_W6_TRUE_CENTER_SHORT_01_SHARED_CONTINUOUS_COFAC_PAPER_2026-12-12.md): 160 originals in the 2+1-pure branch and 100 in the 3+1-pure branch specified there. The previous finite layer is replaced by fixed Gamma-shape polynomial coefficient positivity on the whole continuous geometric domains. This computation does not enumerate complete legal window profiles. The disjoint 260 join digest is `8ae05ffa3ba796235d31f5aead059c8edd592bf9c3bb644a7b512327ac49a292`.

Expanded disjoint paper basis: **47,441/48,120 (98.59%)**, sorted decimal LF digest `cd2bd5301f68534f2cfdb5dc238a30fdd5ff4ead9037bb12d2e4482ae0907c60`. Remaining outside this explicit basis: 679, digest `b80e50ae7e71d026bab5d4e7eb54084eebdf7876099cdfe73fe3de712be16f1d`. The latter number is not certified as the number of mathematical gaps.

## Exact later rejoin of 114 prior paper keys

Apply each following structural selector only after removing the 47,441 basis. Reflect physically, with the same actual named path reversed, not by merging original IDs. Four sets are pairwise disjoint. They are precisely the corresponding 114 historical explicit old IDs, not new inequalities. Whole SHA 50b70dd8030ec00510209b61139d6e5e39f2fa27d2a6a4d5c8c041834458a201.

1. **24**, SHA 9bd4a2ad7348222c29eef1c59e33aa1494983a1f6f9d0a14f99586fbdc0c6c43. D9_W6_SHARED_SLOT_TRUNCATION_AND_SAME_WING_PRICE_2026-12-11.md §5 (A shared-right-slot deletion: one real mixed window). True 00, any one mixed, four pure same wing: exactly one pure L30/40 and three actual pure low10/20. Whole q4444 fixed named path (5,6,6,6,5), bound H/Z≤37167/4100. Earlier §4's source restriction is not a restriction of §5 mathematics.
   3186,3189,3197,3200,3641,3644,3652,3655,5461,5464,5472,5475,9745,9747,9773,9775,10079,10081,10163,10165,11044,11046,11254,11256.
2. **70**, SHA 6c8ebf4e02677a1ec63c8eb3dd5f66dedc70d1626c0067b3b2e0ccec7e780f1c. Same file §§1–4 and §6. Reflect to the actual single pure wing on the left. Three pure same wing: exactly one L30/40 and two low10/20. Two mixed labels A21 or31, B11/12/13. A31 is original theorem, A21 is its independently re-priced §6, not automatic truncation. Three explicit old cohorts 36+22+12, exact structural equality after current subtraction.
   3291,3302,3305,3309,3312,3357,3358,3368,3371,3375,3378,3746,3747,3757,3760,3764,3767,3812,3813,3823,3826,3830,3833,5566,5567,5577,5580,5584,5587,5632,5633,5643,5646,5650,5653,9714,9716,9725,9750,9752,9758,9761,9778,9780,9786,9789,9964,9966,9972,9975,10084,10086,10092,10095,10168,10170,10176,10179,10719,10721,10727,10730,11049,11051,11057,11060,11259,11261,11267,11270.
3. **8**, SHA d5780851721e6408c94663f9a22876307c0e9bb2cb5450c07b057bbd0ba7fc2d. D9_W6_OPPOSITE_LONG_MIXED_SHALLOW_REAL_CENTER_PAPER.md inclusive body/appendix “Extension when all three ordinary marks are actually pure on one side.” True mixed31/13 and real00, other three all from {10,01,11}, or all from {10,20} with actual20, or dual. q4444 with every original path. Mapping after exact basis leaves six same-wing pure and two split-wing; eight listed exactly.
   3234,3433,3689,4758,5509,9774,10164,11255.
4. **12**, SHA 7831b3f53e25d0ed0ab6fc6321a1b7172d7bb2b2189102a24e4d50680bc103f1. D9_W6_REAL_CENTER_OPPOSITE_LONG_SPLIT_LOW_PURE_PAPER_2026-12-11.md (four) and D9_W6_REAL_CENTER_OPPOSITE_LONG_SPLIT_PURE_30_40_PAPER_2026-12-11.md (eight). Actual 31/13+00, actual short opposite 01, remaining pure pair 20 with10/20 (low) or 30/40 with10/20 (deep), and actual dual. Whole same path and true q4444. No adjacent-full or two-deep-pure credit duplicated.
   3888,4252,4538,4873,4885,4888,5263,5275,5278,5708,6072,6358.

The four cited source sets were reconstructed from their original authorized mathematical scopes and exactly matched the prior lists. None is in the earlier 47,441-key basis, so the disjoint verified paper lower bound is now **47,555/48,120 (98.83%)**, with sorted decimal LF digest `213f85ca0fedd6c3427cef514c1198414feae792a17fc1da7899f219e5eb5f9c`. The 565 outside this basis have digest `7c882a0c6ab0859c2f419600e6a75792572f74be3f64e41a52dde6bce1e26dac`. This does not call them all unproved; in particular 145 have a historical pure-paper statement for three mixed windows with both pure wings, but that statement's original proof body is not located here and we do not rely upon it in this basis.

## Completing the zero-mixed class even with a real center

The [true pure-wing overlap proof](D9_W6_ONE_TRUE_CENTER_ALL_PURE_SHALLOW_WING_PAPER_2026-12-12.md) covers the only 22 zero-mixed originals outside the previous 47,555 basis; all have one genuine 00 and a genuine pure wing entirely of depth one. The actual common-shell collision lowers the within-wing residue to (1/7) despite the other true pure factors; the path proof bounds the real number and weights of right-to-left transitions instead of ordering the path by depth. Exact 22 sorted original digest `284b450de4e8277a7a977b9a4c36d21300872d9c77231797d9589e11704214d3`. The conservative lower bound becomes **47,577/48,120 (98.87%)**, digest `54c504cd30d1e8c8023a496031489efafb053020770bebc67ddcf0b4c7027bae`. The complement has 543 originals, digest `4f97c50ddae189bc27f76fb8c6554f315f064504e3f2ec9022b3e5b767c9b726`.

## A complete proof for the historical three-mixed split-pure wing scope

The [actual split-wing proof](D9_W6_ONE_TRUE_CENTER_THREE_MIXED_SPLIT_PURE_WINGS_PAPER_2026-12-12.md) supplies an independently reviewable argument for every one-center source window family with three mixed labels and two pure labels on opposite wings. The true angular Gamma coefficients preserve the opposite inverse pure chord, all named factors, and actual endpoint weights. On every original fixed path H≤9.28Z, with reserve at least 0.16Z. Gross 480; 145 outside the immediately previous explicit paper basis, sorted LF digest `72c77ef6a3c6f8fe87530bb8ef4dee4e05b01c16af6985f7253abd88f87317d0`. These had old list credit, so this is a completed mathematical dependency in the present audit, not another chronological old-score increment.

The audited disjoint basis becomes **47,722/48,120 (99.17%)**, with sorted LF digest `e36e75be6b07969f27da12e84b953589252d46913e10844a9d9f1a1a59d9d3b2`. Its complement has 398 originals, digest `c9bc8e2f2d5fb2b673fe7048ad0adaa97021711f83d98b2c4e4b35de70617a81`. This exhausts all three-or-more-mixed originals even with an actual center, without using the summary-only history.

## Entire centered same-wing three-pure two-mixed class

The [true same-wing endpoint proof](D9_W6_ONE_TRUE_CENTER_THREE_SAME_WING_PURE_TWO_MIXED_PAPER_2026-12-12.md) covers all full/shallow mixed choices in this genuine profile. On the actual terminal edge, the cross-wing component cancels exactly with its own endpoint-potential component, under the same complete six-window measure. Independent review confirms (Hle8.97Z), reserve at least (1.09Z), through fixed symbolic local shapes over continuous domains rather than original profile sign checks. The 206 new-to-basis originals have sorted LF digest `31c5faa7e70cc4f996dc20f97e881983886a8bbed7c910968acfe772f854fa5b`.

Updated disjoint basis: **47,928/48,120 (99.60%)**, sorted LF digest `39dd0dcc7870cecab4981db0a571fa7a56023db2f58a1bcfaac779145ff6ee50`. Its complement is exactly 192, sorted LF digest `7572041a1879f29b0148250c4edf859d866cd6b4eb12cfa133edc6e508be156a`, all with exactly one genuine 00. By true noncentral structure this complement has 122 with a single mixed label (60 pure split 2+2, 20 split 3+1, 42 all four pure on one wing) and 70 with two mixed labels (pure split 2+1). This is the complement of the verified basis, not yet a claim that no alternative paper proofs exist.

### True central window: last two-mixed subfamily, +70 original keys

The [signed angular guard](D9_W6_ONE_TRUE_CENTER_TWIN10_RIGHT_DEEP_TWO_MIXED_PAPER_2026-12-12.md) preserves the actual sole deep opposite pure window, both pure 10 twins and both mixed windows in the same true density. The independently audited paper bound is H ≤ 6.53Z. The 70 original keys are disjoint from the preceding 47,928 (2 with right 02, 34 with 03, 34 with 04); sorted LF SHA-256 `fb8efae8d051f2c47949a5f0435fdf00900ca77885ea0dea7d456aba2d5f6291`.

**Current disjoint basis: 47,998/48,120 (99.75%).** Sorted LF SHA-256 `0e0ed8fe52aaeb6c5522fd8d0f3da19b5744bb9d0596924d49a368c79ad352d5`. All 122 outside this basis have one real central and exactly one mixed window (sorted LF SHA-256 `ccbbedffc2d4648d08a448c4901b68f5fb9e8faa88aa786b1f162bf5b03158f5`). This does not assert these already certified keys are mathematically open.

### True central window: final one-mixed shallow-wing subfamily, +122

The [one-mixed shallow-wing theorem](D9_W6_ONE_TRUE_CENTER_ONE_MIXED_SHALLOW_WING_PAPER_2026-12-12.md) proves H ≤ 9.31Z (strict reserve 0.07Z) for either orientation and any fixed real path. The proof was independently checked, including the all-pure-on-one-wing case, where no nonexistent opposite pure endpoint credit can be used.

Independent original-key verification against the pinned `models_w6.tsv` (raw SHA-256 `f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae`): exactly one true 00, exactly one truly mixed window, and at least one pure wing of maximum depth ≤1 (empty pure wing has depth zero). The theorem covers 510 original keys; 388 were already in the preceding 47,998. The exact complement consists of 60 for pure split 2+2, 20 for 3+1, and 42 for 4+0, all with actual cuts (4,4,4,4). Physical reflection reorients the same path and does not identify original IDs.

**Final disjoint coverage: 48,120/48,120 original keys (100%).** The last 122 and the preceding 47,998 are disjoint and their union equals the pinned source's distinct IDs. All IDs in increasing numerical order, decimal one per line with trailing LF: SHA-256 `054b98c3ae0fce748fea98781a4071402b88602f7f2655cdd5493b9d71d4872b`. The database and the union check are for coverage auditing; the signs in the per-family proofs are not established by running through those keys. The scope is the original D9 width-six bank, with the existing outer reduction retained.
