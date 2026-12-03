// Independent original width-5 small-fork exact boundary certificates.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <utility>
#include <vector>
using I=std::int64_t;
constexpr int d=5,n=5,ml=64,ms=32,allS=31,allL=63,U=6,siz=8*U*ms;
using P=std::array<std::pair<int,int>,n>;
using C=std::array<int,d>;
struct Res{bool A,L,U,cross,fork;};
int pc(int x){return __builtin_popcount((unsigned)x);}
struct Lower{
 std::vector<int> ideals;
 std::array<int,ml> index,allowed;
 int maxima=0, fork=0;
 Lower(int p){
  fork=p;index.fill(-1);allowed.fill(0);
  int pred[6];for(int i=0;i<6;i++)pred[i]=(1<<i)-1;
  pred[p+1]^=1<<p;
  for(int s=0;s<ml;s++){
   bool valid=true;for(int i=0;i<6;i++)if((s>>i&1)&&(pred[i]&~s))valid=false;
   if(!valid)continue;
   index[s]=ideals.size();ideals.push_back(s);
   for(int i=0;i<6;i++)if(!(s>>i&1)&&!(pred[i]&~s))allowed[s]|=1<<i;
  }
  assert(ideals.size()==8);
  for(int i=0;i<6;i++){bool maximal=true;for(int j=0;j<6;j++)if(pred[j]>>i&1)maximal=false;if(maximal)maxima|=1<<i;}
 }
};
Res score(const Lower& A,const P& p,const C& c) {
 I F[siz]={},B[siz]={},H[n][n]={},left[6][n]={},right[n]={}, cross[6]={}, fork=0;
 int need[d]={},allow[8][U]={};
 for(int i=0;i<n;++i){
  const auto [x,y]=p[i];
  for(int u=d-y;u<d;++u)need[u]|=1<<i;
  for(int g=0;g<8;g++)if(!(x&~A.ideals[g]))for(int u=0;u<=d-y;++u)allow[g][u]|=1<<i;
 }
 auto idx=[](int g,int u,int s){return (g*U+u)*ms+s;};
 auto choices=[&](int g,int u,int s,auto &&emit){
  const int L=A.ideals[g];int rem=A.allowed[L];
  while(rem){const int b=rem&-rem;emit(idx(A.index[L|b],u,s),-1);rem^=b;}
  if(u<d && !(c[u]&~L) && (s&need[u])==need[u])emit(idx(g,u+1,s),-1);
  int x=allow[g][u]&~s;
  while(x){const int bit=x&-x,i=__builtin_ctz((unsigned)bit);emit(idx(g,u,s|bit),i);x^=bit;}
 };
 B[siz-1]=1;
 for(int g=7;g>=0;--g)for(int u=d;u>=0;--u)for(int s=allS;s>=0;--s){
  const int z=idx(g,u,s);choices(g,u,s,[&](int j,int){B[z]+=B[j];});
 }
 F[0]=1;
 for(int g=0;g<8;++g)for(int u=0;u<=d;++u)for(int s=0;s<ms;++s){
  const int z=idx(g,u,s);if(!F[z])continue;
  choices(g,u,s,[&](int j,int i){
   F[j]+=F[z];if(!B[j])return; const I w=F[z]*B[j];
   if(i<0){
     const int ng=j/(U*ms),nu=(j/ms)%U,old=A.ideals[g];
     if(u==0&&nu==1){int x=A.maxima&old;while(x){int b=x&-x;cross[__builtin_ctz((unsigned)b)]+=w;x^=b;}}
     if(ng!=g && (old>>A.fork&1) && ((A.ideals[ng]&~old)>> (A.fork+1)&1))fork+=w;
     return;
   }
   int ext=A.maxima&A.ideals[g];
   while(ext){const int bit=ext&-ext;left[__builtin_ctz((unsigned)bit)][i]+=w;ext^=bit;}
   if(u==0)right[i]+=w;
   for(int h=0;h<n;++h)if(s>>h&1)H[i][h]+=w;
  });
 }
 const I N=F[siz-1];assert(N>0&&N==B[0]);
 auto balanced=[&](I h){return N<=3*h&&3*h<=2*N;};
 bool inner=false,L=false,U1=false;
 for(int i=0;i<n;++i){
  int ext=A.maxima&~p[i].first;
  while(ext){const int bit=ext&-ext;if(balanced(left[__builtin_ctz((unsigned)bit)][i]))L=true;ext^=bit;}
  if(p[i].second<d&&balanced(right[i]))U1=true;
  for(int j=i+1;j<n;++j){assert(H[i][j]+H[j][i]==N);if(balanced(H[i][j]))inner=true;}
 }
 bool X=false;int m=A.maxima&~c[0];while(m){int b=m&-m;if(balanced(cross[__builtin_ctz((unsigned)b)]))X=true;m^=b;}
 return {inner,L,U1,X,balanced(fork)};
}
bool easy(const P& p){
 for(int i=0;i<n;++i)for(int j=i+1;j<n;++j){
  const auto [a,b]=p[i];const auto [x,y]=p[j];
  if(b==y&&pc(a&~x)<=1&&pc(x&~a)<=1)return true;
  if(a==x&&std::abs(b-y)<=1)return true;
 } return false;
}
int main(){
 for(int p=0;p<5;++p){
  const Lower L(p);
  std::vector<std::pair<int,int>> types;
  for(int x:L.ideals)for(int y=0;y<=d;++y)if(pc(x)+y>=6)types.emplace_back(x,y);
  std::vector<C> cuts;C c{};
  auto genC=[&](auto&& self,int at,int prev)->void{
   if(at==d){cuts.push_back(c);return;}
   for(int x:L.ideals)if(!(prev&~x)){c[at]=x;self(self,at+1,x);}
  };genC(genC,0,0);
  P t{};int profiles=0,blocks=0,bad=0,lo=0,up=0,both=0,none=0,recoverCross=0,recoverFork=0,unresolved=0;
  auto go=[&](auto&& self,int at,int start,int lower,bool upper)->void{
   if(at<n){
    for(int h=start;h<(int)types.size();h++){
     t[at]=types[h];self(self,at+1,h,lower|t[at].first,upper||t[at].second==d);
    }return;
   }
   if(lower!=allL||!upper||easy(t))return;
   profiles++;
   C floor{};for(auto [x,y]:t)for(int u=d-y;u<d;++u)floor[u]|=x;
   for(const auto &c:cuts){
    bool legal=true;for(int i=0;i<d;++i)if(floor[i]&~c[i])legal=false;if(!legal)continue;
    ++blocks;const auto r=score(L,t,c);if(r.A)continue;
    ++bad;lo+=r.L;up+=r.U;both+=r.L&&r.U;none+=!r.L&&!r.U;
    if(!r.L&&!r.U){
      recoverCross+=r.cross;recoverFork+=r.fork;
      if(r.cross||r.fork)continue;
      ++unresolved;
      std::cout<<"possible failure p="<<p<<" types:";for(auto [x,y]:t)std::cout<<" ("<<x<<","<<y<<")";std::cout<<" cross:";for(auto x:c)std::cout<<" "<<x;std::cout<<"\n";
    }
   }
  };go(go,0,0,0,false);
  std::cout<<"p="<<p<<" profiles "<<profiles<<" cases "<<blocks<<" bad "<<bad<<" L "<<lo<<" U "<<up<<" both "<<both<<" neither "<<none<<" cross "<<recoverCross<<" fork "<<recoverFork<<" unresolved "<<unresolved<<"\n";
  if(p==0)assert(profiles==4334&&blocks==35922&&bad==3277&&lo==3235&&up==3235&&both==3193&&none==0);
 }
}
