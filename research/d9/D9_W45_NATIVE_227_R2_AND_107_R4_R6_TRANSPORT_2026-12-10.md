# Two native batches: reuse the same true outer-word proof

## Width four §5.1 #227 references 1 and 2

Against the pinned Fathi v22 singleton-two-leaf packet, reference 2 is 01234675, mode 0, literal colex [[4,1],[11,3],[12,1]]. On the same labeled core with predecessor masks (0,0,1,1,7,7,7,23) it pays \(x<v,\ y<g,\ g<f\) with weights \(1,3,1\). The native first reference pays \(x<v,\ g<y,\ f<g\) with weights \(1,1,3\). The original signed score is three times paid counts minus \(5N\).

The map is the transposition of the actual structural twins \(y,f\), transporting all their exterior incidences and both deadlines, not just the cashing directions. It preserves the core, pivot \(v\), genuine constraint \(x<g\), fixed true exterior order, native mode and the applicability of the old guard (the cap for each twin is five). Each complete extension is recovered uniquely; hence reference 2 has the same sharp \(S\ge180\) as reference 1. This is paper transport from the signed finite base guard, not a removal of its finite calculation.

Independent predecessor-mask counting for exterior chains (each mask is the core predecessor set) gives:

| masks | \(N,N_{xv},N_{yg},N_{gf}\) | \(S_2\) |
|---|---|---:|
| 223,479,991,2015,4063 | 495,240,160,165 | 180 |
| 191,447,959,1983,4031 (untransported) | 495,240,330,335 | 2220 |
| 215,479,991,2015,4063 (first exterior point incomparable to \(v\)) | 585,330,184,195 | 306 |

## Width five #107 references 4–6

Three actual mode-0 references, 01237546 / 01235467 / 01235476, all have colex [[1,1],[9,1]] and pay \(S=3(N_{21}+N_{45})-2N\). Deleting the canonical label 7 in each case gives #23 ref. 6 (0123546); mode 1 of the parent does not make these children terminal. There is one common score proof, not three separate estimates.

Core masks are \(p=(0,0,1,1,2,5,13,13)\). In particular \(1<7\) is absent, unlike #108 (mask 15 instead of 13). On any fixed exterior word, all exterior elements are above the core ideal wherever comparable, so each named core element has a genuine maximum gap \(h_i\). Caps from D9 are \((7,3,6,5,3,4,5,5)\), and \(h_j\le h_i\) for every \(j\in p_i\). No condition \(h_0=0\) is used.

Common finite guard: for each such cap, run the recurrence on \((k,M)\), number of exterior letters already emitted and set of core labels emitted. Start with \(N=1\) at \((0,\varnothing)\) and zero event counts. Emit \(i\notin M\) iff \(p_i\subseteq M\) and \(k\le h_i\); add the incoming mass to the first event count if \(i=1\) and \(2\in M\), or to the second if \(i=5\) and \(4\in M\). Emit the next exterior letter iff every deadline expiring at \(k\) has been met. Append the original remaining exterior suffix uniquely after the last relevant cutoff. Sum mass and both events on identical paths.

Independent exact runs reproduce 16,940 signatures, \(\sum N=405828176\), \(\sum S=379185686\), sharp \(S=332\) at \(h=(0,0,0,0,3,0,0,0)\) with \(N=686\), and \(S/N\ge305/4904\). With exterior antichain masks (239,239,239,255,255) and fixed identity tape, the example is true width 5, degree 9, and has \((N,N_{21},N_{45})=(686,372,196)\). The wider guard is finite; it is not a per-path or per-reference proof.

Two limits on further transport:

* The true width-five, degree-eight structure with exterior masks (19,19,205) has tape (10,8,9) with \(h_7=0<h_1=1\); all paid labels and deadlines must come from #107, not #108.
* Even when 6 and 7 share their actual opening and deadline, swapping their local placements alone cannot make every retained-word block positive. On the true width-five, degree-nine chain tape with masks (15,303,815), keep the spine (0,3,2,8,5,6,7,9,10) after removing 1 and 4. The named insertions give \((N,N_{21},N_{45})=(34,7,14)\), \(S=-5\), and swapping 6 and 7 leaves another \(-5\). The complete same tape nevertheless gives \((5656,2516,1932)\), \(S=2032\). This is a genuine failure of that local guard, not a violation of the common tape inequality.

These replacements cover the listed original references only. The shared principles are full-incidence transport (including real deadlines) and one true exterior-word proof for identical signed objectives on identical cores.
