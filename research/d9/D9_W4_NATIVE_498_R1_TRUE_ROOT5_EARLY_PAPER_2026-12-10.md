# Width 4 #498 r1: the whole true h5=0 remainder

Keep the original #498 r1 true source and score (pivot3; actual arrows 21×3, 43, 54×2, 65×3, 76×2, 87×2, with signed score 3 times paid weight minus 13). Work on a fixed genuine exterior word with h3=0, h6,h7,h8>0 and h5=0. No restriction is imposed on h4. We prove that this entire true room has score at least 78.

## Separate old and new true skeletons

All actual words with mark 4 early are already covered by the [both-roots-early proof](./D9_W4_NATIVE_498_R1_BOTH_ROOTS_EARLY_PAPER_2026-12-10.md): it depends on actual 4 early, not on forbidding later slots for that name when considering other words. Its lower bounds are 526/227/159 for h=h6 equal to 1/2/at least 3. If 4 is late and 8 is early, then 7 is late by 4<7. This is exactly the actual early {5,8} and late 4<7 skeleton of the [h8=0 proof](./D9_W4_NATIVE_498_R1_H8_ZERO_PAPER_2026-12-10.md), whose t=2 argument uses only 8 early in this skeleton, and is positive.

It remains only to account for actual 4,7,8 all late (with 5 early). Since the true chain 4<7 holds, the late orders are 478,487,847. Retain every true literal order in a tied gap. In 478 write a≤k≤l for the actual exterior gaps of its three names. Put \(N=2+h+[a≤h]+[k≤h]+[l≤h]\) and \(A=\min(N,3+k)\). The exact score of this skeleton is
\[
 U=25N-66A+102.
\]
The true order 487 formed by swapping actual 7,8 in the same positions, when allowed, has score \(V=91N-66A'+138\) with \(A'=\min(N,4+l)\). To see these expressions directly, use the same actual insertion spine: after the final base 012, mark 3 has exactly M=2 holes because its cutoff is zero and only roof5 is early. Here L5=1, the possible 43 charge is zero because 4 is late, and \(\min(M,L7)=2\). In the two-insertion identity the subtotal reduces to \((36+11Q)N-66L7+108+6Q\). The values of Q are −1 for 478 and +5 for either other order. The fixed position of 7 gives L7=A or A′ respectively in 478 and 487. Any 847 left unpaired has positive score since L7≤N; the same holds for any unpaired 487.

Let q=h7≤5. Every true source 478 with l≤q has a uniquely identified admissible 487 companion: 8 goes earlier, 7 goes later after its actual predecessor 4 and stays within its cutoff. The two names are genuinely incomparable; all other named exterior slots are fixed. The pair has \(U+V\ge240-16N>0\) because \(N≤9\). Thus the only additional debit is 478 with \(l>q\).

## Charge only the residue

For an unpaired 478, \(1≤a≤k≤q<l≤5\). If k≤h, then \(N≥h+4\) and \(A≤3+k\), so its debt is at most \((66k-25h-4)_+\). If k>h, l>h, and using \(A≤N\) gives debt at most \(41h+21\) if a≤h and \((41h-20)_+\) otherwise. Count at most \(5-q\) values of l for each k and count the old a choices with their true 4≤7 ordering. This gives the single arithmetic envelope
\[
 (5-q)\sum_{k=1}^q\left\{
 \begin{array}{ll}
 k(66k-25h-4)_+,&k≤h,\\
 h(41h+21)+(k-h)(41h-20)_+,&k>h .
 \end{array}\right.
\]
For h=1,2,3,4 respectively its upper bounds over q≤5 are 448,872,998,978. At q=1 the h=2 bound improves to 48, and for h≥3 the envelope is zero. This is the sum of a fixed progression, not a classification by original word or cutoff key.

If h=1 the old room's 526 already pay the new debt. If q=1, the just-given sharper estimates and the old positive balances suffice. If h8≤q there is no additional debit. Finally suppose h≥2, q≥2, h8>q. In the old slice (actual 4 and 5 both early) take the paired two-late-roof skeletons (k,l)=(1,1),(1,2) from the earlier proof. These actual slots are allowed by both roof cutoffs. Their positive contributions were discarded in that lower bound; they were not needed to pay the old debit or counted in the all-early supplier. For both, N=5+h, and the sum of the true pair scores is \(356N-1536\): this is 956 at h=2 and at least 1312 for h≥3. Those two fixed true blocks alone pay all additional debt. This spends neither any old negative-room payment nor any amount in the disjoint three-late-roof slice. The minimum retained room margin is at least \(526-448=78\); the remaining cases have still more.

## Independent true width-four control

Use a real external chain with four successive predecessor masks 47,559,1583,3631, and a mark F with mask215, incomparable with that chain; take the true exterior word listing the chain first and F last. Its cutoffs are (0,0,0,0,4,0,4,4,5). The chain's incomparable core names are {4,6,7,8}, with 4<7; F's are {3,5,8}. Their common incomparable core set is {8}. Together with the core this establishes width exactly four; core mark8 has nine incomparables and direct counting gives maximum nine. F remains incomparable with the pivot, so h3=0 in this example is not source exhaustion.

Independent enumeration restricted to this one true exterior word gives score −69 for the 478 skeleton at a=k=l=3, and +495 for its legal 487 partner; at a=k=4,l=5 the source scores −160 and the late swap is genuinely forbidden. The whole word has 20,532 labeled completions and score 37,416. The control does not enter the paper inequalities.

This extends only the h5=0 true part of #498 r1. The other root cannot be handled by renaming labels: its true constraints and paid directions differ. No full-width coverage claim is inferred.
