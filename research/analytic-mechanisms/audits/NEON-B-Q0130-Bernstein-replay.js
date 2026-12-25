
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

function audit1220(){
 let out={branch1:[],branch2:[],branch3:[]};
 let base=perm([0,1,2,4,5]).filter(p=>p.indexOf(0)<p.indexOf(1)&&p.indexOf(1)<p.indexOf(2)&&p.indexOf(4)<p.indexOf(5));
 for(let p of base){let P=moment(integrate_gt(raw1220([3,...p],true,true))),idx=[2,3,4,5,6],name=p.map(i=>"XYZWKL"[i]).join(""),arr=[];
 if(p[4]===5)arr.push(bernMax(P,idx,4,5));
 else if(p[3]===5){arr.push(bernMax(subst(P,6,c(0)),idx.slice(0,4),4,5));arr.push(bernMax(subst(P,6,sub(c(5),add(...idx.slice(0,4).map(v)))),idx.slice(0,4),4,5))}
 else arr.push(bernMax(P,idx,5,5));
 out.branch1.push({name,deg:deg(P),dim:dims(P),arr})}
 for(let p of base.filter(p=>p.indexOf(4)<p.indexOf(1))){let P=moment(integrate_gt(raw1220(p,false,true))),idx=[2,3,4,5],name=p.map(i=>"XYZWKL"[i]).join(""),arr=[];
 for(let j of [-1,...idx]){let Q=j===-1?P:shift(P,j);let vals=[];
 if(p[4]===5)vals.push(bernMax(Q,idx,4,4));
 else if(p[3]===5){vals.push(bernMax(subst(Q,5,c(0)),idx.slice(0,3),4,4));vals.push(bernMax(subst(Q,5,sub(c(5),add(...idx.slice(0,3).map(v)))),idx.slice(0,3),4,4))}
 else vals.push(bernMax(Q,idx,5,4));
 arr.push({j,vals})}
 out.branch2.push({name,deg:deg(P),dim:dims(P),arr})}
 for(let p0 of base.filter(p=>p.indexOf(1)<p.indexOf(4)))for(let i=1;i<=5;i++){let p=p0.slice();p.splice(i,0,3);let P=moment(integrate_gt(raw1220(p,true,true))),idx=[2,3,4,5,6],name=p.map(i=>"XYZWKL"[i]).join(""),B=[5,5,5,3,4,4][p[5]],B4=Math.min(B,[5,5,5,3,4,4][p[4]]),arr=[];
 if(B<=4)arr.push(bernMax(P,idx,B,5));else{arr.push(bernMax(subst(P,6,c(0)),idx.slice(0,4),B4,5));arr.push(bernMax(subst(P,6,sub(c(B),add(...idx.slice(0,4).map(v)))),idx.slice(0,4),B4,5))}
 out.branch3.push({name,B,B4,deg:deg(P),dim:dims(P),arr})}
 return out
}
function audit1216(){
 let out={simple:[],criticalWX:null,criticalXW:[]};
 let base=perm([0,1,2,3,4]).filter(p=>p.indexOf(0)<p.indexOf(1)&&p.indexOf(1)<p.indexOf(2));
 for(let m=1;m<=2;m++)for(let p of base){let P=moment(integrate_gt(raw1216(p,m))),idx=m===1?[2,3,4,5]:[2,3,4,5,6],name=p.map(i=>"XYZWK"[i]).join(""),B=p.slice(m===1?1:0).map((_,j)=>Math.min(...p.slice(j+(m===1?1:0)).map(i=>[7-m,7-m,7-m,5-m,6-m][i]))),R0=B.at(-1),R1=B.at(-2),arr=[];
 if(R0===R1)arr.push(bernMax(P,idx,R0,5));else{let last=idx.at(-1),ids=idx.slice(0,-1);arr.push(bernMax(subst(P,last,c(0)),ids,R1,5));arr.push(bernMax(subst(P,last,sub(c(R0),add(...ids.map(v)))),ids,R1,5))}
 out.simple.push({m,name,B,deg:deg(P),dim:dims(P),arr})}
 {let p=[3,0,4,1,2],P=moment(integrate_gt(raw1216(p,1))),rem=sub(c(6),sc(add(v(2),v(3)),5)),Q=multiSub(P,new Map([[2,sc(v(2),5)],[3,sc(v(3),5)],[4,mul(rem,v(4))],[5,mul(rem,v(5))]]));out.criticalWX={dims:dims(Q),max:bernTensor(Q,[[2,3],[4,5]],[7,3])}}
 {let p=[0,3,4,1,2],P=moment(integrate_gt(raw1216(p,1))),rects=[[0,1,0,1/4],[0,1,1/4,1/2],[1,2,0,1/4],[1,2,1/4,1/2],[0,2,1/2,1],[2,4,0,1/2],[2,4,1/2,1]];
 for(let end of [0,1]){let Q=subst(P,5,end?sub(c(6),add(v(2),v(3),v(4))):c(0));for(let [l,h,t0,t1]of rects){let a1=add(c(l),sc(v(2),h-l)),tau=add(c(R(Math.round(4*t0),4)),sc(v(3),Math.round(4*(t1-t0)),4)),a2=mul(sub(c(5),a1),tau),a3=mul(sub(c(6),add(a1,a2)),v(4)),R0=multiSub(Q,new Map([[2,a1],[3,a2],[4,a3]])),ds=dims(R0),D=[ds[2]+2,ds[3]+2,ds[4]+2];out.criticalXW.push({end,rect:[l,h,t0,t1],D,max:bernTensor(R0,[[2],[3],[4]],D)})}}}
 return out
}
const results={q1220:audit1220(),q1216:audit1216()};
if(typeof console!=="undefined")console.log(JSON.stringify(results,null,2));
