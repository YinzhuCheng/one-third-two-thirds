# Native §5.1 #225 first reference: paper terminal two-insertion guard

Pinned original core (0,0,1,1,5,23,55,119), pivot v=3 and fixed set empty, native sole reference 01234567 mode1 literal [[1,1],[3,1]]. The reversed paid comparisons are \(u<b\) and \(v<u\), so score is \(S=3(U+VU)-2Z\). Real mode-1 exhaustion, as opposed to one arbitrary early-looking position, means every exterior point succeeds v on the original actual continuation. Thus \(h_v=q=0\) throughout its true tapes.

Fix a complete actual exterior order, delete b and v, and keep the real retained word \(a<u<x<y<f<g\) with actual successive exterior ranks \(n,i,j,k,l\) for \(u,x,y,f,g\). The true earliest outside core successor of b is y in the retained list; f,g cannot clip earlier. With \(d=h_b\), \(K(t)=\#\{n,i,j,k,l\le t\}\), set
\[
 V=1+K(0),\quad B=\min(2+d+K(d),4+j),\quad O=\min(V,B-1).
\]
These are the true gap counts of v and b and their overlap. Exact mass \(Z=BV+O\) includes both orders if v and b share a gap.

If n≥1, v precedes u on every lift, so (U+VU)/Z≥1. If n=0, \(2\le V\le6,\ B\ge3,\ O\ge2\), and actual slot counts give
\[
 U=(B-2)V+O-1,\quad VU=B+1,\quad
 (U+VU)/Z=1+(B-2V)/Z.
\]
If B=3, the actual formula for B requires d=0,K(0)=1, hence V=2 and the ratio is 7/8. If B≥4 then
\[
27(B-2V)+8Z\ge108-22V+8\min(3,V)\ge0 .
\]
Thus the true ratio is at least 19/27 and the raw score is at least Z/9 on every retained word. It yields raw at least 3: in the exceptional B=3 case it's 5; for B=4 use 12+O−2V≥3; for B≥5 use 15+O−V≥11.

A real terminal width-4 degree-7 control appends two incomparable exterior labels of full mask9, both above actual v and a. In either exterior order the all-early retained atom has B=4,V=6,O=3 and true (Z,U,VU,S)=(27,14,5,3). An independent whole ideal recurrence found (616,336,252,532). No artificial terminals are used. This is a paper replacement for the one pinned reference, not another width-four source-coverage claim.

True lost-terminal control: on the same core append full masks (3,3,771) instead. Two incomparable exterior points succeed a,b and a third succeeds them, but none succeeds v. Exact width 4 (antichain {u,v,E,F}), max incomparability degree 9, and counts (Z,U,VU,S)=(3228,1100,558,−1482). The shorter variant (3,3) has degree 8 and S=−366. Thus removing the actual terminal hypothesis does not just weaken a calculation: the same score genuinely becomes negative in D9, outside this source row.
