
const N=7, key=a=>a.join(","), parse=k=>k.split(",").map(Number);
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a||1n}
function R(a,b=1){if(Array.isArray(a))return a;a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
function ra(a,b){return R(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function rm(a,b){return R(a[0]*b[0],a[1]*b[1])}
const zero=R(0),one=R(1), cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],str=a=>a[0]+(a[1]===1n?"":"/"+a[1]),num=a=>Number(a[0])/Number(a[1]);
function c(x){return new Map([[key(Array(N).fill(0)),R(x)]])}
function v(i){let a=Array(N).fill(0);a[i]=1;return new Map([[key(a),one]])}
function add(...ps){let r=new Map;for(let p of ps)for(let [k,x]of p)r.set(k,ra(r.get(k)||zero,x));return new Map([...r].filter(([k,x])=>x[0]))}
function sc(p,x,y=1){let a=R(x,y);return new Map([...p].map(([k,z])=>[k,rm(z,a)]))}
function sub(p,q){return add(p,sc(q,-1))}
function mul(...ps){let r=c(1);for(let p of ps){let z=new Map;for(let [k,x]of r)for(let [l,y]of p){let a=parse(k),b=parse(l),m=key(a.map((v,i)=>v+b[i]));z.set(m,ra(z.get(m)||zero,rm(x,y)))}r=new Map([...z].filter(([k,x])=>x[0]))}return r}
const pow=(p,n)=>mul(...Array(n).fill(p));
function integ(poly,a,b){return add(...poly.map((p,i)=>sc(mul(p,sub(pow(b,i+1),pow(a,i+1))),1,i+1)))}
function product(a,b){let q=Array(a.length+b.length-1).fill(null).map(()=>c(0));for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)q[i+j]=add(q[i+j],mul(a[i],b[j]));return q}
function fac(i){let r=1n;for(let j=2;j<=i;j++)r*=BigInt(j);return r}
function integrate_gt(P){let Q=new Map;for(let [k,x]of P){let a=parse(k),y=rm(x,R(fac(a[0])*fac(a[1])));a[0]=a[1]=0;let l=key(a);Q.set(l,ra(Q.get(l)||zero,y))}return Q}
function moment(P){let Q=c(0);for(let [k,x]of P){let a=parse(k),R0=c(x);for(let i=2;i<N;i++)for(let j=0;j<a[i];j++)R0=mul(R0,add(v(i),c(j)));Q=add(Q,R0)}return Q}
function subst(P,i,Q){let R0=c(0);for(let [k,x]of P){let a=parse(k),d=a[i];a[i]=0;R0=add(R0,mul(new Map([[key(a),x]]),pow(Q,d)))}return R0}
function shift(P,i,k=1){return subst(P,i,add(v(i),c(k)))}
function deg(P){return Math.max(...[...P.keys()].map(k=>parse(k).reduce((a,b)=>a+b)))}
function dims(P){let a=Array(N).fill(0);for(let [k,x]of P)for(let [i,d]of parse(k).entries())a[i]=Math.max(a[i],d);return a}
function perm(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[x,...p]))}
function comps(D,k){if(k===1)return [[D]];let a=[];for(let i=0;i<=D;i++)for(let q of comps(D-i,k-1))a.push([i,...q]);return a}
function falling(n,k){let a=1n;for(let i=0;i<k;i++){if(n-i<=0)return 0n;a*=BigInt(n-i)}return a}
function bernMax(P,idx,R0,D){let max=null,at;let terms=[...P].map(([k,x])=>{let a=parse(k),d=a.reduce((a,b)=>a+b);if(a.some((z,i)=>z&&!idx.includes(i)))throw Error("bad idx");if(d>D)throw Error("deg");return [idx.map(i=>a[i]),rm(x,R(BigInt(R0)**BigInt(d),falling(D,d)))]});for(let beta of comps(D,idx.length+1)){let val=zero;for(let [nu,x]of terms){let w=1n;for(let j=0;j<nu.length;j++)w*=falling(beta[j+1],nu[j]);if(w)val=ra(val,rm(x,R(w)))}if(max===null||cmp(val,max)>0){max=val;at=beta}}return [str(max),num(max),at]}
function raw1220(order,withW,firstG){
 let g=v(0),t=v(1),T=add(g,t),cap=[],sum=g;
 for(let [i,j]of order.entries()){if(i||!firstG)sum=add(sum,v(2+i-(firstG?1:0)));cap[j]=sum}
 let [X,Y,Z,W,K,L]=cap;let C=add(mul(X,Y,Z),sc(mul(X,pow(Y,2)),-1,2),sc(mul(Z,pow(X,2)),-1,2),sc(pow(X,3),1,6));
 let F=add(mul(T,K,L),sc(mul(add(K,L),pow(g,2)),-1,2),sc(pow(g,3),1,3)),D=sub(mul(T,L),sc(pow(g,2),1,2)),DK=add(mul(T,pow(K,2)),sc(mul(K,pow(g,2)),-1),sc(pow(g,3),1,3));
 let fx=[sub(mul(Y,Z),sc(pow(Y,2),1,2)),sc(Z,-1),c(R(1,2))], Fx=[c(0),...fx.map((p,i)=>sc(p,1,i+1))], A=integ(product([mul(K,L),sc(add(K,L),-1),c(1)],Fx),c(0),g);
 let bp=[c(0),mul(t,L),sc(L,1,2),c(R(-1,6))],Bg=add(...bp.map((p,i)=>mul(p,pow(g,i))));
 let B0=sub(mul(C,Bg),integ(product([c(0),Z,c(-1)],[sub(Bg,bp[0]),...bp.slice(1).map(p=>sc(p,-1))]),c(0),g));
 let h=order.indexOf(0)<order.indexOf(4)?X:K,h2=order.indexOf(1)<order.indexOf(4)?Y:K;
 let I=s=>add(mul(C,s),sc(mul(Z,pow(s,3)),-1,6),sc(pow(s,4),1,12));
 let I2=s=>add(mul(C,s),sc(mul(X,Z,pow(s,2)),-1,2),sc(mul(pow(X,2),Z,s),1,2),sc(mul(X,pow(s,3)),1,6),sc(mul(pow(X,3),s),-1,6));
 let B=add(B0,mul(D,add(sub(I(h),I(g)),sub(I2(h2),I2(h)))));
 let N0=add(sc(mul(Z,pow(g,2)),1,6),sc(pow(g,3),-1,12));
 let P=add(sc(mul(F,C),11),sc(A,-12),sc(mul(F,N0),-3),sc(B,-9),sc(mul(C,DK),-9,2));
 return withW?mul(W,P):P
}

function raw1216(order,m){
 let g=v(0),t=v(1),cap=[],sum=g;for(let [i,j]of order.entries()){if(i||m===2)sum=add(sum,v(2+i-(m===1?1:0)));cap[j]=sum}let [X,Y,Z,W,K]=cap;
 let C=add(mul(X,Y,Z),sc(mul(X,pow(Y,2)),-1,2),sc(mul(Z,pow(X,2)),-1,2),sc(pow(X,3),1,6));
 let H=m===1?[c(1)]:[g,c(-1)],q=c(0),Lm=add(mul(t,pow(g,m-1)),integ(H,q,g)),F=add(mul(t,pow(g,m-1),K),integ(product(H,[K,c(-1)]),q,g)),G=mul(F,C,W);
 let fx=[sub(mul(Y,Z),sc(pow(Y,2),1,2)),sc(Z,-1),c(R(1,2))],Fx=[c(0),...fx.map((p,i)=>sc(p,1,i+1))],A=integ(product(product(H,[K,c(-1)]),Fx),q,g);
 let u=order.indexOf(3)<order.indexOf(4)?W:K;
 let plus=sub(mul(W,F),sc(add(mul(t,pow(g,m-1),pow(W,2)),integ(product(H,[pow(W,2),sc(W,-2),c(1)]),q,g)),1,2));
 plus=add(plus,sc(mul(Lm,pow(sub(W,u),2)),1,2));
 let n=order.indexOf(0)<order.indexOf(3)?X:W,Mx=sub(mul(n,C),integ(product(fx,[n,c(-1)]),q,n));
 let h1=order.indexOf(0)<order.indexOf(4)?X:K,h2=order.indexOf(1)<order.indexOf(4)?Y:K,fy1=[c(0),Z,c(-1)],fy2=[mul(X,Z),sc(X,-1)];
 let Qy=add(mul(Lm,integ(product(fy1,[K,c(-1)]),q,h1)),mul(Lm,integ(product(fy2,[K,c(-1)]),h1,h2)));
 let gp=[g,c(-1)],hp=[c(1)];for(let i=0;i<m+1;i++)hp=product(hp,gp);
 Qy=sub(Qy,sc(integ(product(fy1,hp),q,g),1,m*(m+1)));
 return add(G,sc(mul(W,A),-6),sc(mul(C,plus),15),sc(mul(F,Mx),-15),sc(mul(W,Qy),-12))
}

function multiSub(P,qs){let R0=c(0);for(let [k,x]of P){let a=parse(k);let factors=[c(x)];for(let i=0;i<N;i++)if(a[i])factors.push(pow(qs.get(i)||v(i),a[i]));R0=add(R0,mul(...factors))}return R0}
function bernTensor(P,groups,D){let terms=[...P].map(([k,x])=>{let a=parse(k);let z=x;for(let j=0;j<groups.length;j++){let d=groups[j].reduce((s,i)=>s+a[i],0);if(d>D[j])throw Error("degree");z=rm(z,R(1,falling(D[j],d)))}return [groups.map(g=>g.map(i=>a[i])),z]});let bb=groups.map((g,j)=>comps(D[j],g.length+1)),max=null,at;
 function rec(j,b){if(j===groups.length){let val=zero;for(let [nu,x]of terms){let z=1n;for(let k=0;k<b.length;k++)for(let i=0;i<nu[k].length;i++)z*=falling(b[k][i+1],nu[k][i]);if(z)val=ra(val,rm(x,R(z)))}if(max===null||cmp(val,max)>0){max=val;at=b};return}for(let q of bb[j])rec(j+1,[...b,q])}rec(0,[]);return [str(max),num(max),at]}

function MfromCaps(X,Y,Z,K,L,h,h2){
 let g=v(0),t=v(1),T=add(g,t),C=add(mul(X,Y,Z),sc(mul(X,pow(Y,2)),-1,2),sc(mul(Z,pow(X,2)),-1,2),sc(pow(X,3),1,6));
 let F=add(mul(T,K,L),sc(mul(add(K,L),pow(g,2)),-1,2),sc(pow(g,3),1,3)),D=sub(mul(T,L),sc(pow(g,2),1,2)),DK=add(mul(T,pow(K,2)),sc(mul(K,pow(g,2)),-1),sc(pow(g,3),1,3));
 let fx=[sub(mul(Y,Z),sc(pow(Y,2),1,2)),sc(Z,-1),c(R(1,2))], Fx=[c(0),...fx.map((p,i)=>sc(p,1,i+1))], A=integ(product([mul(K,L),sc(add(K,L),-1),c(1)],Fx),c(0),g);
 let bp=[c(0),mul(t,L),sc(L,1,2),c(R(-1,6))],Bg=add(...bp.map((p,i)=>mul(p,pow(g,i))));
 let B0=sub(mul(C,Bg),integ(product([c(0),Z,c(-1)],[sub(Bg,bp[0]),...bp.slice(1).map(p=>sc(p,-1))]),c(0),g));
 let I=s=>add(mul(C,s),sc(mul(Z,pow(s,3)),-1,6),sc(pow(s,4),1,12));
 let I2=s=>add(mul(C,s),sc(mul(X,Z,pow(s,2)),-1,2),sc(mul(pow(X,2),Z,s),1,2),sc(mul(X,pow(s,3)),1,6),sc(mul(pow(X,3),s),-1,6));
 let B=add(B0,mul(D,add(sub(I(h),I(g)),sub(I2(h2),I2(h)))));
 let N0=add(sc(mul(Z,pow(g,2)),1,6),sc(pow(g,3),-1,12));
 return add(sc(mul(F,C),11),sc(A,-12),sc(mul(F,N0),-3),sc(B,-9),sc(mul(C,DK),-9,2))
}
function regionM(j,withg){let g=v(0),X,Y,Z,K,L,h,h2;
 if(j===0){K=add(g,v(2));L=add(K,v(3));X=add(K,v(4));Y=add(X,v(5));Z=add(Y,v(6));h=h2=K}
 if(j===1){X=add(g,v(2));K=add(X,v(3));L=add(K,v(4));Y=add(K,v(5));Z=add(Y,v(6));h=X;h2=K}
 if(j===2){X=add(g,v(2));Y=add(X,v(3));K=add(Y,v(4));L=add(K,v(5));Z=add(Y,v(6));h=X;h2=Y}
 let P=MfromCaps(X,Y,Z,K,L,h,h2);return integrate_gt(withg?mul(g,P):P)}
function coef(P,i,j){let Q=new Map;for(let[k,x]of P){let a=parse(k);if(a[i]!==j)continue;a[i]=0;Q.set(key(a),x)}return Q}
function bymulti(P,vs,es){for(let i=0;i<vs.length;i++)P=coef(P,vs[i],es[i]);return P}
function fmt(P,idx){return Object.fromEntries([...P].map(([k,x])=>[idx.map(i=>parse(k)[i]).join(","),str(x)]))}
function sign(P){return {pos:[...P.values()].filter(x=>x[0]>0n).length,neg:[...P.values()].filter(x=>x[0]<0n).length,constant:str(P.get(key(Array(N).fill(0)))||zero)}}
function degreeIn(P,i){return Math.max(...[...P.keys()].map(k=>parse(k)[i]))}

function auditB2Region0(){
 let M=regionM(0,true),k=v(2),ell=v(3),r=v(4),y=v(5),z=v(6),U=[c(1),add(r,y,z),add(sc(pow(add(r,y),2),1,2),mul(add(r,y),z)),add(sc(pow(r,3),1,6),sc(mul(pow(r,2),y),1,2),sc(mul(pow(r,2),z),1,2),sc(mul(r,pow(y,2)),1,2),mul(r,y,z))];
 let C=[bymulti(M,[4,5,6],[0,0,0]),bymulti(M,[4,5,6],[0,0,1]),bymulti(M,[4,5,6],[0,1,1]),bymulti(M,[4,5,6],[1,1,1])];
 let diff=sign(sub(M,add(...C.map((p,i)=>mul(p,U[i]))))),M0=regionM(0,false),out=[];
 for(let i=0;i<4;i++){let A=coef(C[i],3,1),B=coef(C[i],3,0),Ae=moment(A),Be=moment(B),Q=add(Be,mul(sub(c(4+i),k),Ae));out.push({i,A:fmt(A,[2]),B:fmt(B,[2]),Ae:fmt(Ae,[2]),Be:fmt(Be,[2]),Q:fmt(Q,[2]),signQ:sign(Q)})}
 return {diff,out,at0:fmt(subst(M,2,c(0)),[3,4,5,6]),at0NoG:fmt(subst(M0,2,c(0)),[3,4,5,6])}
}
function auditB2Region1(){
 let gM=regionM(1,true),M=regionM(1,false),r2=v(5),z=v(6),V=[c(1),add(r2,z),add(sc(pow(r2,2),1,2),mul(r2,z))],out=[];
 function getC(P){return [bymulti(P,[5,6],[0,0]),bymulti(P,[5,6],[0,1]),bymulti(P,[5,6],[1,1])]}
 let C=getC(gM),D=getC(M),diffs=[sign(sub(gM,add(...C.map((p,i)=>mul(p,V[i]))))),sign(sub(M,add(...D.map((p,i)=>mul(p,V[i])))))];
 for(let i=0;i<3;i++){let A=moment(coef(C[i],4,1)),B=moment(coef(C[i],4,0)),Q=add(B,mul(sub(c(4+i),add(v(2),v(3))),A));out.push({i,A:sign(A),B:sign(B),Q:sign(Q),Qp:fmt(Q,[2,3])})}
 let out2=[];for(let i=0;i<3;i++){let A=moment(coef(subst(D[i],2,c(0)),4,1)),B=moment(coef(subst(D[i],2,c(0)),4,0)),L=sub(c(4+i),v(3));for(let type of ["priv","share_r1","share_post"]){let aa=type==="share_r1"?shift(A,3):A,bbb=type==="share_r1"?shift(B,3):B,L0=type==="share_post"?add(L,c(1)):L,Q=add(bbb,mul(L0,aa));out2.push({i,type,A:sign(aa),B:sign(bbb),Q:sign(Q),Qp:fmt(Q,[3])})}}
 return {diffs,out,out2}
}
function auditB2Region2a(){
 let P=regionM(2,true),Q=multiSub(P,new Map([[3,c(0)]])),orig=multiSub(P,new Map([[2,add(v(2),v(3))],[3,c(0)]])),D=sub(orig,P),corr=c(0),bad=[];
 for(let[k,x]of D)if(x[0]<0n){let a=parse(k),u=a[2],w=a[3],val=rm(rm(R(-1),x),R(BigInt(u)**BigInt(u)*BigInt(w)**BigInt(w),BigInt(u+w)**BigInt(u+w)));a[2]=u+w;a[3]=0;corr=add(corr,new Map([[key(a),val]]));bad.push({exp:k,coef:str(x)})}
 let U=add(Q,corr),A=moment(coef(U,6,0)),B=moment(coef(U,6,1)),arr=[];
 for(let [name,P0]of [["z0",A],["z1",B],["z1R+1",shift(B,4)],["z1U+1",shift(B,5)]]){
 let end=subst(P0,5,sub(c(4),add(v(2),v(4)))),coU=coef(P0,5,1),f0=coef(end,4,0),f1=coef(end,4,1),f2=coef(end,4,2),disc=sub(pow(f1,2),sc(mul(f0,f2),4));
 arr.push({name,degU:degreeIn(P0,5),signU:sign(coU),u:fmt(coU,[2,4]),end:sign(end),degR:degreeIn(end,4),c2:fmt(f2,[2]),disc:fmt(disc,[2])})}
 return {bad,corr:fmt(corr,[2,4,5,6]),Dsign:sign(D),arr}
}
function auditB2Region2b(){
 let gM=multiSub(regionM(2,true),new Map([[2,c(0)],[3,v(2)]])),M=multiSub(regionM(2,false),new Map([[2,c(0)],[3,v(2)]]));
 let G0=moment(coef(gM,6,0)),G1=moment(coef(gM,6,1)),M0=moment(coef(M,6,0)),M1=moment(coef(M,6,1));
 function chol(P,name){let U0=coef(P,5,1),end=subst(P,5,sub(c(4),add(v(2),v(4)))),c0=coef(end,4,0),c1=coef(end,4,1),c2=coef(end,4,2),D=sub(pow(c1,2),sc(mul(c0,c2),4));return {name,degU:degreeIn(P,5),signU:sign(U0),degR:degreeIn(end,4),c2:fmt(c2,[2]),disc:fmt(D,[2]),end:sign(end)}}
 let arr=[];for(let [name,P]of [["M0",M0],["M1",M1]])for(let j of [-1,2,4,5])arr.push(chol(j===-1?P:shift(P,j),name+":"+j));
 for(let base of [4,5])for(let j of [2,4,5])arr.push(chol(add(shift(G1,base),sc(shift(shift(M1,base),j),4)),"combo:"+base+":"+j));
 return arr
}
function auditB21216(){
 let out=[];
 for(let p of [[0,3,4,1,2],[3,0,4,1,2]]){let M=moment(integrate_gt(raw1216(p,1))),P0=bymulti(M,[4,5],[0,0]),P1=bymulti(M,[4,5],[0,1]),C0=bymulti(M,[4,5],[2,0]),V=add(v(4),v(5)),Q=add(P0,mul(P1,V),mul(C0,v(4),add(sc(V,2),sc(v(4),-1),c(1))));
 let end2=multiSub(M,new Map([[4,sub(c(6),add(v(2),v(3)))],[5,c(0)]])),E1=subst(P0,3,sub(v(3),v(2))),E2=subst(end2,3,sub(v(3),v(2))),disc=[];
 if(p[0]===0)for(let E of [E1,E2]){let f0=coef(E,2,0),f1=coef(E,2,1),f2=coef(E,2,2),D=sub(pow(f1,2),sc(mul(f0,f2),4));disc.push({f0:fmt(f0,[3]),f1:fmt(f1,[3]),f2:fmt(f2,[3]),D:fmt(D,[3]),shifted:fmt(subst(D,3,add(v(3),c(R(3,2)))),[3])})}
 out.push({name:p.map(i=>"XYZWK"[i]).join(""),diff:sign(sub(M,Q)),C:fmt(C0,[2,3]),P0:fmt(P0,[2,3]),E2:fmt(end2,[2,3]),disc})
 }return out
}
const result={region0:auditB2Region0(),region1:auditB2Region1(),region2a:auditB2Region2a(),region2b:auditB2Region2b(),orders1216:auditB21216()};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
