// D9 W6: fixed actual endpoints of signed true-slot atoms. No original path/model sign checks.
function compute(C,X,Y,geom,cuts,axes){const rooms=[[[22],X===30?[11,21]:[11,21,31],[11,12,13]],[[11,21],(X===30?[21]:[21,31]),[11,12,13]],[(X===30?[21]:[21,31]),[12],[12,13]],[[11],[11,12],[13]]];
function ranges(s,w){const L=[0],U=[];[...s].forEach((c,i)=>(c==="L"?L:U).push(i+1)); U.push(9);return Array.from({length:9},(_,i)=>i).filter(i=>i>=L[4-Math.floor(w/10)]&&i<U[w%10])}
function polys(w,room){const atom=[[C],[X],[Y],...room].map(lst=>lst.map((i,j)=>ranges(w,i).filter(g=>!j||!ranges(w,lst[j-1]).includes(g))));const out=[],cnt=Array(9).fill(0),g=[],ax=[];function mon(i,W,T,z){if(i===6){z[0]+=W;for(let k=0;k<6;k++)for(let l=0;l<6;l++)T[k][l]+=W*Math.sign(g[l]-g[k]);return;}for(const q of atom[i][ax[i]]){cnt[q]++;g[i]=q;mon(i+1,W*cnt[q],T,z);cnt[q]--}}function m(i){if(i===6){const T=Array.from({length:6},()=>Array(6).fill(0)),Z=[0];mon(0,1,T,Z);out.push({ax:ax.slice(3),Z:Z[0],T});return;}for(let j=0;j<atom[i].length;j++){ax[i]=j;m(i+1)}}m(0);return out}
const all=geom.map(w=>rooms.map(r=>polys(w,r)));
function score(A,s,t){
 const {T,Z}=A;
 const F=T.map((r,i)=>r.map((v,j)=>(i===t||j===s||i===j||(i===s&&j===t))?null:3*v*(i===s||j===t?5:6)));
 function P(A){const C=Array(6).fill(0);let U=0,R=0;
  for(const row of A){const v=row.flatMap((x,i)=>x===null?[]:[[x,i]]).sort((a,b)=>b[0]-a[0]);if(!v.length)continue;U+=v[0][0];R+=v[1][0];C[v[0][1]]=Math.max(C[v[0][1]],v[0][0]-v[1][0]);}
  return Math.min(U,R+C.reduce((x,y)=>x+y,0));
 }
 function upd(A){let u=A.map(row=>Math.max(...row.filter(x=>x!==null)));let v;const col=()=>A[0].map((_,j)=>Math.max(...A.flatMap((row,i)=>row[j]===null?[]:[row[j]-u[i]])));for(let i=0;i<6;i++){v=col();u=A.map(row=>row.flatMap((x,j)=>x===null?[]:[x-v[j]]).sort((a,b)=>b-a)[1]??-Infinity)}
v=col();return [...u,...v].filter(Number.isFinite).reduce((x,y)=>x+y,0);
}const Ft=F[0].map((_,i)=>F.map(row=>row[i])); const R=Math.min(P(F),P(Ft),upd(F),upd(Ft));
 return 28*Z-R;
}
function sum(atoms){const T=Array.from({length:6},()=>Array(6).fill(0));let Z=0;for(const a of atoms){Z+=a.Z; for(let i=0;i<6;i++)for(let j=0;j<6;j++)T[i][j]+=a.T[i][j]}return {Z,T}}const res=[];
for(let k=0;k<4;k++){
 const m=all[0][k], lengths=m.map(a=>a.ax).reduce((L,a)=>a.map((x,i)=>Math.max(L[i]||0,x)),[]),live=lengths.map((x,i)=>i).filter(i=>lengths[i]);const pp=[];
 {
 const sel=axes[k];
 if(sel.length>=live.length || sel.some(i=>!live.includes(i))) throw Error('Not a proper partial tier selection');
 const cases=m.map(a=>a.ax).filter(a=>a.every((x,i)=>sel.includes(i)||x===0));
 pp.push({sel,C:cases.map(v=>{
 const atoms=m.filter(a=>sel.every(i=>a.ax[i]===0)).map(a=>a.ax);
 const blocks=cuts.map(cut=>atoms.map(a=>sum(cut.flatMap(j=>all[j][k].filter(b=>b.ax.every((x,i)=>sel.includes(i)?x<=v[i]:x===a[i]))))));
 let best=Infinity,w;
 for(let s=0;s<6;s++)for(let t=0;t<6;t++)if(s!==t)for(let c=0;c<blocks.length;c++){
 const P=blocks[c].map(A=>score(A,s,t));const value=P[0]+P.slice(1).reduce((x,y)=>x+Math.min(0,y),0);
 if(value<best){best=value;w=[s,t,c,P]}
 }
 return [v,best,w]
 })})
 }res.push(pp)
}return res;
}

function shapes(C,X) {
  const w=[];
  function rec(p,l,u) {
    if(l===4&&u===4) w.push([p,[...p].flatMap((x,i)=>x==="U"?[[...p.slice(0,i)].filter(c=>c==="L").length]:[])]);
    if(l<4)rec(p+"L",l+1,u);
    if(u<4&&l>=4-X/10&&(u<C||l===4))rec(p+"U",l,u+1);
  }
  rec("",0,0);return [w.map(x=>x[0]),w.map(([,q])=>w.flatMap(([,r],i)=>r.every((y,k)=>y>=q[k])?[i]:[]))];
}
const tests=[
 [2,20,40,[[],[],[],[]],[162644,141070,235176,191808]],
 [4,10,20,[[],[],[],[]],[182906,157452,204864,185888]],
 [4,10,30,[[],[],[],[]],[154012,126084,179250,175520]],
 [4,10,40,[[],[],[],[]],[117258,93526,162030,149010]],
 [4,20,30,[[],[],[],[]],[99590,96632,165996,171456]],
 [4,20,40,[[1],[1],[],[]],[94944,54978,50598,99018]],
 [4,30,40,[[1],[0],[],[]],[10506,78156,26910,96870]]
];
for(const [C,X,Y,axes,expected] of tests){
 const [g,c]=shapes(C,X);
 const result=compute(C,X,Y,g,c,axes);
 const got=result.map((room,i)=>Math.min(...room.find(v=>String(v.sel)===String(axes[i])).C.map(x=>x[1])));
 if(JSON.stringify(got)!==JSON.stringify(expected)) throw Error("Local floor mismatch: "+JSON.stringify({C,X,Y,got,expected}));
 console.log([C,X,Y,got]);
}
