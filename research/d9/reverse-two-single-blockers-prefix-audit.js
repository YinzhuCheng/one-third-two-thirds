
"use strict";
const report={models:0,words:0,fibres:0,incidences:0,minLower:Infinity,minUpper:Infinity,upperZero:0};
for (const iSide of ["","a","ia"])
for (const jSide of ["","b","jb"])
for (const eLive of [false,true])
for (const zLive of [false,true]) {
  const iLive=iSide==="ia", jLive=jSide==="jb";
  if ((iLive&&!eLive)||((iLive||jLive)&&!zLive)) continue;
  for (const jExtra of jLive ? (eLive ? ["","jg","je"] : ["","jg"]) : [""]) {
    const labels="xhcg"+iSide+jSide+(eLive?"e":"")+(zLive?"z":"");
    const edges=["xh","hc"];
    if(iSide)edges.push("ag","ah");
    if(jSide)edges.push("bh");
    if(eLive)edges.push("eg");
    if(zLive)edges.push("zc");
    if(iLive)edges.push("ia","ie","iz");
    if(jLive)edges.push("jb","jz");
    if(jExtra)edges.push(jExtra);
    const n=labels.length,b=n+1, size=b**4,tab=[new Int32Array(size),new Int32Array(size),new Int32Array(size)];
    const ix=(i,j,e,c)=>((i*b+j)*b+e)*b+c;
    function enumerate(remaining,word) {
      if(!remaining.length){
        const r=Object.fromEntries([...labels].map(v=>[v,word.indexOf(v)+1]));
        const at=v=>r[v]??0;
        const y=+(at("x")<at("e")),gg=+(at("g")<at("h")),x=+(at("x")<at("a")),m=+(at("a")<at("b"));
        const k=ix(at("i"),at("j"),at("e"),b-at("c"));
        tab[0][k]++;tab[1][k]+=3*y+12*gg-5;tab[2][k]+=12+3*x+m-20*y;
        report.words++;return;
      }
      for(const v of remaining)if(!edges.some(([u,w])=>w===v&&remaining.includes(u)))
        enumerate(remaining.replace(v,""),word+v);
    }
    enumerate(labels,""); report.models++;
    for(const step of [1,b,b*b,b*b*b])for(let k=0;k<size;k++)if(Math.floor(k/step)%b>0)for(const a of tab)a[k]+=a[k-step];
    for(let i=1;i<=(iLive?n:1);i++)for(let j=1;j<=(jLive?n:1);j++)for(let e=1;e<=(eLive?n:1);e++)for(let c=1;c<=n;c++){
      const k=ix(i,j,e,b-c),N=tab[0][k],L=tab[1][k],H=tab[2][k];
      if(!N)continue;
      if(7*L<N||H<0)throw Error(JSON.stringify({labels,edges,i,j,e,c,N,L,H}));
      report.fibres++;report.incidences+=N;report.minLower=Math.min(report.minLower,L);
      report.minUpper=Math.min(report.minUpper,H);report.upperZero+=+(H===0);
    }
  }
}
console.log(JSON.stringify(report));
