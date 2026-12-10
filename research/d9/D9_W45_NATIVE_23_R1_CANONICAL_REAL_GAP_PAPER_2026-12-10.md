# Native #23 r1: a paper proof using actual cutoff gaps

Scope: the original canonical native core p=(0,0,1,1,2,5,13), ref. 0123645, mode 0, paid 21+46. Raw score S=3(N21+N46)−2N. This is a shared native reference, not a width-five denominator. The original cap h4≤4 and the source’s real canonical choice are retained.

## Real canonical gate
Fix a complete actual exterior word. If h4>0, its first point E is not above 4, and is in the bounded ideal K. If 2 is not below E, then neither 5 nor 6 can be below E, and E has no exterior predecessor because it is first. Its mask is supported by {0,1,3}, hence ≤11 and cannot tie the mask 5 of old 5. After the fixed source prefix, choose E before old 5 if its mask is smaller, or choose old 5 and then E if its mask is larger. The last choice is before old 6 with mask 13 and strictly improves the canonical numbering. Thus h4>0 implies 2<E on each actual exterior word. This step is not a claim about formal cutoff vectors.

## Actual insertion formula
In each retained actual word delete only 1 and 4. They form a chain with no other core constraints. Number the gaps from zero. Let a,b be the numbers of gaps before their first actual exterior successor, or all gaps when such a successor is absent. Then a≤b. Insert 1 in gap i and 4 in gap j where 0≤i≤j<b and i<a; the equal gap has its one real order. Let t,u be the one-based retained ranks of 2,6. Then
\[
N=ab-\binom a2,\quad N_{21}=N-tb+\binom t2,\quad
N_{46}=C=\sum_{0\le j<\min(u,b)}\min(a,j+1).
\]
The formula for \(N_{21}\) is used only if \(t<a\). Substitution gives
\[
S_t=(a-3t)b-\binom a2+3\binom t2+3C.
\]

For h4>0, the real gate means t=2 or 3, a≥t+1, b≤h4+6≤10 and u≥4. Each t=3 word starts 032; swap the two actual labels to get 023 without changing any other rank or deadline. This is legal since 2 and3 have predecessor 0, no exterior letter is crossed, and both precede 5 or 6 whenever required. Inverse is unique. The two words have the same a,b,u. It is enough that every t=2 residual is positive and that each pair S2+S3 is positive.

If b≤u, all insertions pay 46 and S=N+3N21>0 individually. If a<u<b, then C=au−binom(a,2). For a≥4, S2≥(a−6)b+a²+5a+3>0 and the pair is at least (2a−15)b+2a²+10a+12≥14. These use b≤10 when its coefficient is negative and b≥a otherwise. If a=3, necessarily t=2 and u≥5: position 3 is an exterior deadline for 1, and 3 (the core predecessor of 6) must also precede 6. Hence S2≥36−3b≥6. Equality a=u is impossible since u marks a core label and a an exterior deadline or the endpoint. If u<a≤b with u<b, then C=binom(u+1,2)≥10. Now a≥5; S2≥(a−6)b−binom(a,2)+33>0 and S2+S3≥(2a−15)b−a(a−1)+72≥2: for a=5,6,7 use b≤10 where needed, and for a≥8 substitute b≥a. Thus all positive-h4 slices pass without finite verification.

If h4=0, first fix the late word and all early statuses. Both 1 and4 are early. If 6 is late, every extension pays 46 and S>0. Otherwise 0,2,3,6 are early; 5 may be early or late. Delete the actual chain and retain an early active list of length n=4 or5. Here t≤3 and u≥4; N=binom(n+2,2), N21=binom(n+2−t,2), N46=binom(u+1,2). Hence the integrated score within this retained early order is at least 9 if n=4 and at least 6 if n=5. All insertions occur before the true exterior tape or its empty endpoint. This also avoids assuming that h4=0 for a single tape is a source terminal condition.

Together the cases cover the original reference. Proof of the high slice uses a reversible common-backbone swap and actual deadlines, not transfer of a numerical minimum between the two retained words.