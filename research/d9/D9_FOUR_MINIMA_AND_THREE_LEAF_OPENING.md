# D9: four minima and the three-leaf opening

**Claim.** In a finite poset of maximum incomparability degree nine, let four distinct prescribed elements be minimal. Fix any reference order of the four. Under the uniform linear-extension law, the sum of the three adjacent reverse probabilities is strictly greater than one. This proof needs no deadline-sign table. The bound used here is weaker numerically than $141/140$; strictness above one suffices.

## The four-minimum estimate

Fix any exterior order realized by a linear extension. Let $h_i$ count the exterior points before the first genuine successor of minimum $i$, or the entire exterior if there is no successor. Each of these points is incomparable to $i$. The other three prescribed minima are also incomparable to it, so $0\le h_i\le6$. In the original order polytope, write the exterior coordinates as $0<t_1<\cdots<t_E<t_{E+1}=1$. Conditional on these coordinates, the marked minima are independently uniform on $[0,t_{h_i+1}]$. The marginal volume of these coordinates is tilted by $\prod_i t_{h_i+1}$, not constant.

Put $r_j=t_j/t_{j+1}$. After the tilt, these variables are independent: the Jacobian gives $r_j^{j-1}$ and the volume factor gives $r_j^{m_j}$, where $m_j$ is the number of marked indices with $h_i+1\le j$. Thus $\mathbb E r_j=(j+m_j)/(j+m_j+1)$. Sorting the four caps and writing $h_{(i)}$ for the $i$th, the signed forward bias for consecutive cap ranks $i,i+1$ is
$$
d_i=\frac{h_{(i+1)}-h_{(i)}}{h_{(i+1)}+i+1}.
$$
Here signed forward bias is twice the forward probability minus one. For a strictly increasing cap pair it is one minus the mean ratio of their coordinate lengths. The formula telescopes since $m_j=i$ across the corresponding gaps; a tied cap gives zero. For any two ranks $i<j$, the exact signed forward bias is $1-\prod_{k=i}^{j-1}(1-d_k)$.

Now follow the three edges of the fixed reference, using their signed forward biases. An upward edge contributes at most the sum of the rank atoms it crosses. If two upward edges overlap, the path must go up, down, then up; with four distinct ranks their overlap is at most the middle atom. The intervening downward edge crosses it and subtracts at least that atom. This bounds every fixed reference sum by $d_1+d_2+d_3$, without reselecting the reference per exterior.

Subtract the smallest cap from all four caps, which weakly increases the bound, and raise the largest to six. With $p,q$ the resulting middle caps and $t=q+3$, AM–GM gives
$$
\frac{p}{p+2}+\frac{q-p}{q+3}+\frac{6-q}{10}
\le \frac{29}{10}-\left(\frac{t}{10}+\frac1t+2\sqrt{2/t}\right).
$$
On putting $s=\sqrt{2/t}$, the bracket is the convex function $G(s)=1/(5s^2)+s^2/2+2s$. At $s_0=27/50$, $G(s_0)>191/100$ and $|G'(s_0)|<1/1000$. The tangent therefore gives $G(s)>1909/1000>19/10$ for the relevant $0<s\le1$. The total signed forward bias is less than one. Its three adjacent reverse probabilities sum to more than one. Averaging uses the true exterior law. Ranking a uniform point in the order polytope gives the uniform extension law, since its extension simplices have equal volume.

## The native opening and the surviving direction

In the singleton-minority, one-point-private-stem three-leaf entry, $a$ is below all elements except $b$. The leaves $u,v,w$, together with $b$, are genuine minima in $P-a$. Every extension of $P-a$ has one preimage beginning with $a$, and exactly one extra preimage when it begins with $b$ (insert $a$ immediately after $b$). Use the fixed bank of adjacent reverse comparisons on the hypothetical majority reference for $b,u,v,w$. The first preimage class has expectation greater than one by the four-minimum estimate. If $b$ is not the first among the four in the reference, every extra preimage hits the inverse comparison of $b$ with its immediate reference predecessor. The extra class therefore has expectation at least one. The original weighted mean is strictly above one, contrary to each of the three reverse probabilities being below $1/3$.

This replaces the original opening test for $aubvw$, $auvbw$, and $auvwb$, across the 978 initial cutoff profiles (three comparisons per reference bank). The profile count is $6\cdot7^3-5\cdot6^3$: the cutoff for $b$ is at most five, those for the leaves at most six, and at least one is zero. The reference $abuvw$ still enters the original $w$-pivot path. The proof therefore does not replace the continuation tree or increase its 174-row ledger. For an entry with at least four genuine private leaves, the same fixed four private minima instead persist in both preimage classes, so no forced $b$-hit is needed.
