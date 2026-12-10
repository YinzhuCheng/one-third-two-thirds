# Width 4, §4.2 #352 ref. 2: signed chain insertion on the original canonical route

**Scope.** Fathi v22, two_chain/length_two_certificates.json, #352 reference 2: predecessor masks (0,0,1,1,2,7,15,15,79), word 012345768, mode 0, colex [[12,1],[13,2]]. The actual score is \(S=3(N_{75}+2N_{67}-N)\) on one fixed genuine exterior word. We prove the sharp \(S\ge444\) on the native canonical route. The enlarged ungated box remains a separate finite result (minimum 216).

Write \(h_i\) for the maximum gap allowed by the exterior word. Use the true caps (0,6,6,5,2,4,6,5,6), \(h_6\le h_8\), \(h_3\le\min(h_6,h_7)\), and the native first-exterior gate \(h_4>0\Rightarrow h_6=0\) or \(h_7=0\). For the gate, if the first exterior letter avoids 4 and 7, an edge from 8 to it already implies an edge from 6. Otherwise it is eligible at the last canonical insertion when it is in K, with predecessor mask at least 79 on the relevant retained labels; the mask cannot reach 79 without 6.

**Comparable insertion kernel.** Keep the real six-label spine in the exterior word. Labels 6 and 7 have a common opening after the last of 0–3; 8 additionally requires 6. Let \(u\) count holes through the deadline of 7; let \(v,w\) be the additional counts to the deadlines of 6 and then 8; let \(C\) count the initial \(u\) holes before 5. With \(z=v+w,\ m=u+z,\ D=v(v+2w+1)\), summing the signed score in units of \(S/3\) gives
\[
F(u,v,w,C)=\binom{u+2}{3}-uD/2+C\{u(u+2z+1)/2+D/2+m+1\}.
\]
Indeed for the actual holes \(i\le k\) of the chain \(6<8\), the score summed over placements of 7 is
\(C-u+2(H_7-i)_++[i\le H_7](1+[i<5])+[k\le H_7](1+[k<5])\), with hole indices starting at the common opening. The bracket \(i<5\) compares the hole to the retained label 5. The last two terms are precisely the tied-hole placements. They retain all three positions of 7 if 6 and 8 share its hole. This is the comparable extension of the insertion idea, not an application of the incomparable formula to 6 and 8.

**Bounding the native cases.**

1. If \(h_6\le h_7\), swap 6 and 7 in each negative word \(5<7<6\); the image has score at least +1. The all-gap-zero part is invariant and independently contributes 541 in units of \(S/3\).
2. If \(h_7=0\), late 5 contributes nonnegatively. For early 5 minimize at \(h_6=h_8=H\) since adding placements with late 6 adds only nonpositive scores. For early 4 the remaining sum is \(541+132H-51\binom{H+1}{2}\ge262\). For each late slot \(x=1,2\) of 4 it is \(83+24(H+[x\le H])-11(\binom{H+1}{2}+(H+1)[x\le H])\ge-57\), checking concave endpoints on either side of \(x\). The three coefficients in each expression come from both 6 and 8 early, only 6 early, and both late. To obtain them, use the eight orders of 0–3 (1 inserted in 023 or 032); 5 either follows all four or precedes the last 3 in the three orders ending in 3. For early roof sets of size \(n\), the ordinary and special multiplicities for insertion of early 4 are \(28+8n\) and \(12+3n\); if 4 is late they are 8 and 3. Thus the total is at least \(262-114=148\).
3. Otherwise the native gate forces \(h_4=0\). For \(C\ge1\), \(F\) is positive: \(m\le9\), \(D\le(m-u)(m-u+1)\), and the lower bound with \(C=1\) is concave in \(m\), with positive endpoints at \(m=u,9\); at 9 it is \((-u^3+30u^2-134u+165)/3\), positive for \(1\le u\le9\). Only orders with 5 before 3 can therefore contribute negatively.

   For late 5, remove 3 temporarily and reinsert it in its true holes. Contributions before 5 are positive; afterwards \(F_0(u)=F(u,v,w,0)\) has \(F_0(u)/u=(u+1)(u+2)/6-D/2\), decreasing along the insertion holes. The worst deadline for 3 is therefore either zero or \(h_7\). At the latter, the negative tail, if present, runs over \(u=1,\ldots,t\) with \(t+z\le6\). There are at least two preceding payments of at least \(F(t+1,v,w,1)\): if there are two holes after all of 0,1,2 before 5 they give \(C=1,2\); otherwise the last of 0,1,2 immediately precedes 5 and is a late 2, with two eligible insertion holes at/before 2. Minimizing the resulting sum at fixed \(z\) sets \(w=0\). Concavity in \(t+z\) reduces it to \(t+z=t\) (positive) or 6, where it equals \(32-26t+27\binom t2+8\binom t3-5\binom t4>0\).

   For early 5 and early 3, the multiplicities of (number \(n\) of spine labels after the last of 0–3, \(C\)) are \((2,2):8,(2,1):8,(1,1):12,(0,0):9,(1,0):3\), from the same eight core orders. With \(t=h_7\) they contribute \(F(t+1+n,v,w,C)\). Each late slot of 3 adds nine orders times \(F_0(u)\) with \(u=t,t-1,\ldots\). The sign transition leaves \(h_3=0\) or \(h_3=t\). Again minimize at \(w=0\), then at \(z=0\) or \(z=6-t\) by concavity. At \(z=0\) the bound is 541. At \(z=6-t\) the two endpoints are
\[
262+199t+480\binom t2-80\binom t3,\qquad
262+73t+507\binom t2+28\binom t3-45\binom t4.
\]
Both are at least 262 for \(0\le t\le5\), by \(\binom t3\le\binom t2\) and \(\binom t4\le\binom t2/2\).

Combining gives \(S\ge3\cdot148=444\) without a proof-bearing table. For sharpness the exterior letters form a chain, with core masks (175,175,191,191,191,191). Direct original-prefix counting gives \((N,N_{75},N_{67})=(6344,2740,1876)\); width four follows from the chain cover \((0,2,5,E_1,\ldots,E_6),(1,4),(3,6,8),(7)\) and the antichain \(\{4,5,7,8\}\); degree nine is attained. Appending a seventh exterior letter with core mask 255 increases only the cutoff of 8; the counts become \((7540,3248,2080)\), so \(S=-396\) in D10, not D9.

**Dependency:** this removes the cutoff scan for this actual reference route only. It does not remove the canonical-prefix requirement, the broader ungated finite certificate, or any other reference of #352. The kernel and endpoint-sign method are reusable wherever a comparable inserted pair shares the genuine opening with the scored label.
