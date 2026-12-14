# A genuine two-successor continuation where the one-successor bank fails

This counterexample concerns a **specified fixed score**, not the balanced-pair conjecture and not a counterexample to the one-successor theorem. It is a true width-four, degree-at-most-nine continuation of the original phase-0/mode-0 cid1106/r1 reference.

In the original order of the eleven marked labels, take the full strict predecessor masks
\[
(0,0,1,1,7,7,23,39,87,503,1015).
\]
The next nine labels, in order, have full masks
\[
(11,2059,2047,6159,22543,55327,121343,252415,514559).
\]
Use zero-based bits. Add four mutually incomparable labels above all twenty previous ones, each with predecessor mask \(1048575=2^{20}-1\). This is an actual ordinal top antichain; it adds no new incomparable neighbor to an earlier label. A chain cover of the lower part, in zero-based labels, is
\[
(0,2,4,6,8,9,10,13),\quad (1,5,7,17,18),\quad
(3,11,12,14,15,16,19).
\]
Thus the glued poset has exact width four. The lower part has maximum incomparability degree nine by its complete strict masks; the four top labels have degree three. Every added label is truly above \(v\), so the original saturated \(K_v\) is preserved.

The lower marks have \(u=2,v=3,r=4,s=5\). With \(N\) the total number of actual extensions and \(N_E\) the count satisfying event \(E\), exact counts are
\[
(N,N_{u<b},N_{v<u},N_{s<r},N_{b\text{ first}})
=(27680400,8624160,12445920,10944864,7808400).
\]
These counts can be reproduced by the ideal recurrence summing over the newly available minimal point at each step. For each event, adjoin its ordered pair before running the recurrence; the top antichain multiplies every relevant count by \(4!=24\). Both the mask closure and these counts were independently recomputed. In particular b is a strict minority first point. With \(\delta_E=3N_E-N\),
\[
\frac{13}{2}\delta_{u<b}+\delta_{v<u}+\frac25\delta_{s<r}
=-\frac{162216}{5}<0.
\]

The new allowed geometry has two real z-successors and three weak ordinary labels. The first two of those weak labels are genuinely H-free, while the last truly requires r. The z-needing exception is incomparable with both B labels. Thus a single extra allowed normal can defeat this same score globally, not merely in a conditional estimate. The actual comparison \(v\prec u\) nevertheless has probability \(12445920/27680400\) and is balanced in this very poset. No original-source coverage is changed by this example.
