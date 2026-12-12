# W6 C01 deep same-wing pure pair: paper replacement for the original 352 keys

Fix six named windows \(C=01,\ X,Y,\) and three mixed names, a legal nondecreasing chain cut, and one fixed labeled path with weights \((5,6,6,6,5)\). Here \((X,Y)=(20,30),(20,40),(30,40)\). Use true complete-word counting throughout, including all permutations within a gap. Physical reflection reverses path and exterior roles together. This proof replaces the 70 old complete-type local minima on the existing 352-key bank; the source exclusions, including the withheld 160 all-shallow keys, are unchanged.

## True tapes and named proof rooms

C forces \(L_4<U_2\); X forces \(L_2<U_1\) for 20 and \(L_1<U_1\) for 30. Thus the only possible tapes are respectively the first three or all four of
\[
 0=\texttt{LLLLUUUU},\quad 1=\texttt{LLLULUUU},\quad
 2=\texttt{LLULLUUU},\quad 3=\texttt{LULLLUUU}.
\]
Every legal cut retains tape 0 and a prefix, since moving \(U_1\) rightward preserves every cut inequality. The physical dual has the reflected statement.

The three mixed labels, in the bank's exact mixed-type scope, fall in the following four support rooms, listed with names; duplicate types still retain distinct names. The broad support extensions need not themselves satisfy D9, since the linear inequalities are proved on the entire larger support.
* 0: \(K=22,\ L\in(11,21,31),\ R\in(11,12,13)\).
* 1: \(K\in(11,21),\ L\in(21,31),\ R\in(11,12,13)\).
* 2: \(L\in(21,31),\ A=12,\ B\in(12,13)\).
* 3: \(K=11,\ A\in(11,12),\ B=13\).

Actual 30 and 40 fill \(n_3+f_3+f_4\le2\), so in that case remove 31 from every list. The lists in parentheses are nested in written order. For X=20 take Y tier \((30,40)\); for X=30 keep Y=40 fixed. The active slot axes in low-bit-first order for the four rooms are \(Y,L,R;\ Y,L,K,R;\ Y,L,B;\ Y,A\) for X20 and \(L,R;\ K,R;\ B;\ A\) for X30.

## True moment and symbolic inequalities

On tape \(j\), give every actual named window \(ab\) the interval of integers \([\mathrm{pos}(L_{4-a}),\mathrm{pos}(U_{b+1})-1]\), with \(\mathrm{pos}(L_0)=0,\mathrm{pos}(U_5)=9\). For a nested list take its minimum interval as atom 0 and each successive set difference as atom 1 or 2. Choose one atom for each name (a singleton list has only atom 0). The simultaneous atom's \(Z\) is \(\sum_{\mathbf g}\prod_m n_m!\) over that atom's allowed gaps; \(M_{ij}\) uses the same summand times \(\mathrm{sgn}(g_j-g_i)\). Equivalently insert names in the displayed role order, multiplying by \(n_m+1\) at each insertion in gap \(m\). Empty atoms contribute zero. There is no deletion of a spectator factor. Replace each active label's single interval by \(I^0+uI^1+vI^2\), meaning a slot weight with \(0\le v\le u\le1\). Recombining the atom moments gives a common multilinear \((Z,M)\); ties have signed mean zero and retain their full factorial count.

Write \(d_i=M_{iY}\), \(r_{ij}=M_{ij}+d_i-d_j\). Below are the exact local comparisons, for each named role in the indicated domain:
* P: \(23Z-30d_C\ge0\) at separation; \(6Z-6d_C\ge0\) otherwise.
* O: \(d_i\ge0,\ d_C-d_i\ge0\) for all six roles.
* X: \(-r_{iX}\ge0\) for C and the three mixed names; \(r_{YX}=0\).
* C: \(c_jZ-r_{iC}\ge0\) for X and the three mixed names, \(c=(7/40,5/12,1/2,1/2)\).
* W: \(w_jZ-r_{Ci}\ge0\) for X and the three mixed names, \(w=(13/100,0,3/20,1/9)\).
* Q: \(q_jZ-\epsilon r_{Xi}-\alpha r_{ik}-\beta r_{kl}\ge0\) for each order \(i,k,l\) of the mixed names and \(\epsilon,\alpha,\beta\in\{0,1\}\), \(q=(1/4,47/100,9/10,5/6)\).
* Z: \(Z_0-D_jZ_j\ge0\) with \(D_1,D_2,D_3=4,12,50\), evaluated at the same symbolic tiers. All positive denominators are cleared for arithmetic below.

Here is a signed coefficient verification using only the displayed local linear forms. In each entry \(m:\ell\), expand the axes selected by mask \(m\) in the convex tier basis \((1-u,u-v,v)\) (one increment: \((1-u,u)\)). Equivalently, in each selected axis replace the atom by its corresponding prefix sum when extracting a coefficient of this convex basis. After collecting each remaining raw monomial, take the constant coefficient plus the sum of its negative nonconstant coefficients: each raw monomial is in \([0,1]\), so this bounds the coefficient below. The table gives a common lower floor \(\ell\) for each indicated named linear family and each coefficient of its selected convex basis. No entry fixes all live axes. In particular none tests the sign of a complete configuration or path. A dash means mass comparison unnecessary on tape 0.

~~~text
x j k P O X C W Q Z
0 0 0 0:4014 0:1500 2:513 1:287 4:11721 1:1304 -
0 0 1 0:4111 0:1440 0:11 1:2147 8:28686 0:101 -
0 0 2 0:11763 0:1846 0:208 1:2318 4:12905 1:1470 -
0 0 3 0:15297 0:1560 0:698 0:3343 0:15278 0:364 -
0 1 0 0:0 0:450 0:116 1:420 4:109 1:5352 0:3567
0 1 1 0:0 0:400 0:129 1:405 8:140 2:2047 0:3217
0 1 2 0:0 0:550 0:211 0:2294 4:93 1:9144 0:4259
0 1 3 0:0 0:420 0:322 0:669 0:87 0:1436 0:3981
0 2 0 0:0 0:0 0:69 3:24 4:2 1:708 0:5412
0 2 1 0:0 0:0 0:39 1:1 8:461 1:12 0:4613
0 2 2 0:0 0:0 0:86 4:20 4:277 1:24 0:9583
0 2 3 0:0 0:0 0:84 1:0 0:368 0:240 0:9546
1 0 0 0:6304 0:1898 0:842 0:62470 1:31141 0:4647 -
1 0 1 0:6370 0:1796 0:664 0:56328 1:54666 0:4658 -
1 0 2 0:12386 0:2178 0:914 0:73174 0:30763 0:5199 -
1 0 3 0:15110 0:1776 0:1018 0:60090 0:33931 0:3263 -
1 1 0 0:0 0:610 0:426 0:501 1:259 0:58913 0:2396
1 1 1 0:0 0:540 0:356 0:480 1:306 0:54466 0:2210
1 1 2 0:0 0:660 0:492 0:4464 0:234 0:62326 0:2986
1 1 3 0:0 0:504 0:482 0:862 0:219 0:43837 0:2990
1 2 0 0:0 0:0 0:180 0:26 1:748 0:3606 0:320
1 2 1 0:0 0:0 0:156 0:36 1:1550 0:1554 0:650
1 2 2 0:0 0:0 0:240 0:100 0:896 0:2308 0:6682
1 2 3 0:0 0:0 0:168 0:224 0:1080 0:2448 0:8806
1 3 0 0:0 0:0 0:84 1:21 1:12 0:81 0:3898
1 3 1 0:0 0:0 0:72 1:18 1:120 0:54 0:4532
1 3 2 0:0 0:0 0:110 0:30 0:36 0:9 0:4101
1 3 3 0:0 0:0 0:84 0:84 0:72 0:297 0:3837
~~~

For example, X20/separation/room 0, for \(7Z-40r_{XC}\), fix only Y tier (mask 1); constants are 44,690 and 9,860 and sums of negative nonconstant coefficients are \(-784,-9,573\), giving lower bound 287. For \(13Z-100r_{CR}\) fix only R tier (mask 4); constants are 244,710,125,491,18,481 with negative sums \(0,0,-6760\), giving 11,721. These local signed inequalities and all table entries were independently reconstructed from true gap factorials.

## Fixed-path estimate and true-cut sum

The potential contribution is \(-5d_{\rm first}-d_{\rm second}+d_{\rm penultimate}+5d_{\rm last}\le6d_C\). All residuals incident to Y vanish. C can incur one actual incoming cost \(6c_jZ\) and one outgoing cost \(6w_jZ\), with absent edges not charged twice. The remaining positive edges admit a continuation within X and the three mixed names: delete nonpositive edges, note that no positive edge enters X, and concatenate the resulting disjoint positive chains with X's fragment first. Any added joins have selector zero in Q, hence the price is at most \(6q_jZ\) even though no added join is a scored edge of the original path. This proves \(H_j/Z_j\le(8,12,31/2,15)_j\). In the balance \(28Z-3H\), separation therefore contributes at least \(4Z_0\) and crossed debts cost at most \(8Z_1+(37/2)Z_2+17Z_3\). With Z, every true cut is strictly positive, uniformly at least \(71Z_0/600\) (and \(35Z_0/24\) for X20). The actual path does not vary with the tape.

## Source and grade

The exact old ID list is in the coverage crosswalk under the C01 deep pure-pair bank. It has 132/132/88 keys across the three named scopes (352 distinct), with physical dual included. Join to the pinned models_w6.tsv SHA-256 f8b556678f73c9a2cd93c409cf0253f16208f423d4149e369e7772865d92b1ae. Sorted decimal LF checksum of revised bank: ea0201d3275a7f3c634ff787bba44ea86db2e822b40dd50c65b3bcf6fcd99b05. The table uses explicit proper-subset symbolic envelopes rather than sign checks at full windows/cuts/path configurations. This is a replacement of a proof dependency on the unchanged source keys, not credit for every W6 model containing 01.
