// Source-free exact certified guarded bank for all width-six, max degree nine.
// A block fixes the two literal side orders but keeps their actual interleavings.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <limits>
#include <utility>
#include <vector>
using I=std::int64_t;
constexpr int d=4,n=6,m=64,all=63,k=(d+1)*(d+1),sz=k*m;
constexpr I W[5]={18,21,22,21,18};
using P=std::array<std::pair<int,int>,n>;
int idx(int l,int u,int s){return ((d+1)*l+u)*m+s;}
std::pair<I,I> count(const P& p,const std::array<int,d>& c) {
  I F[sz]={},B[sz]={},H[n][n]={};
  int need[d]={}, place[k]={};
  for(int i=0;i<n;++i) {
    const auto [x,y]=p[i];
    for(int u=d-y;u<d;++u)need[u]|=1<<i;
    for(int l=x;l<=d;++l)for(int u=0;u<=d-y;++u)place[(d+1)*l+u]|=1<<i;
  }
  auto choices=[&](int l,int u,int s,auto &&emit){
    if(l<d)emit(idx(l+1,u,s),-1);
    if(u<d && c[u]<=l && (s&need[u])==need[u]) emit(idx(l,u+1,s),-1);
    int x=place[(d+1)*l+u]&~s;
    while(x){const int bit=x&-x, i=__builtin_ctz((unsigned)bit);emit(idx(l,u,s|bit),i);x^=bit;}
  };
  B[sz-1]=1;
  for(int l=d;l>=0;--l)for(int u=d;u>=0;--u)for(int s=all;s>=0;--s){
    const int z=idx(l,u,s);
    choices(l,u,s,[&](int q,int){B[z]+=B[q];});
  }
  F[0]=1;
  for(int l=0;l<=d;++l)for(int u=0;u<=d;++u)for(int s=0;s<m;++s){
    const int z=idx(l,u,s);
    if(!F[z])continue;
    choices(l,u,s,[&](int q,int i){
      F[q]+=F[z];if(i<0||!B[q])return;
      for(int j=0;j<n;++j)if(s>>j&1)H[i][j]+=F[z]*B[q];
    });
  }
  const I N=F[sz-1];assert(N>0 && N==B[0]);
  for(int i=0;i<n;++i)for(int j=i+1;j<n;++j)assert(H[i][j]+H[j][i]==N);
  I D[m][n],inf=I(1)<<57;
  for(int i=0;i<m;++i)for(int j=0;j<n;++j)D[i][j]=inf;
  for(int i=0;i<n;++i)D[1<<i][i]=0;
  for(int s=1;s<m;++s)for(int i=0;i<n;++i)if(D[s][i]!=inf)
    for(int j=0;j<n;++j)if(!(s>>j&1))D[s|1<<j][j]=std::min(D[s|1<<j][j],D[s][i]+W[__builtin_popcount((unsigned)s)-1]*H[i][j]);
  return {N,*std::min_element(D[all],D[all]+n)};
}
int main(){
  std::vector<std::pair<int,int>> types;for(int x=0;x<=d;++x)for(int y=0;y<=d;++y)if(x+y>=d)types.emplace_back(x,y);
  std::vector<std::array<int,d>> paths;
  for(int a=0;a<=d;++a)for(int b=a;b<=d;++b)for(int c=b;c<=d;++c)for(int e=c;e<=d;++e)paths.push_back({a,b,c,e});
  P p{};
  int profiles=0,cases=0; I bestS=0,bestN=0; P bt{}; std::array<int,d> bc{};
  auto go=[&](auto&& self,int j,int z,bool L,bool U)->void {
    if(j<n){for(int i=z;i<(int)types.size();++i){p[j]=types[i];self(self,j+1,i,L||p[j].first==d,U||p[j].second==d);}return;}
    if(!L||!U)return;
    std::array<int,d> floor{};int hits[d+1][d+1]={};bool twin=false,corner=false;
    for(auto [x,y]:p){if(++hits[x][y]>=2&&x+y==d)twin=true;for(int u=d-y;u<d;++u)floor[u]=std::max(floor[u],x);}
    for(auto [x,y]:p)if(x+y==d+1&&x>0&&y>0&&hits[x-1][y]&&hits[x][y-1])corner=true;
    if(twin||corner)return;
    ++profiles;
    for(auto c:paths){
      bool ok=true;for(int i=0;i<d;++i)if(c[i]<floor[i])ok=false;if(!ok)continue;
      cases++;const auto [N,S]=count(p,c);
      assert(3*S>100*N);
      if(!bestN||S*bestN<bestS*N)bestS=S,bestN=N,bt=p,bc=c;
    }
  };
  go(go,0,0,false,false);
  assert(profiles==18794 && cases==66915);
  assert(bestS*52050==1742732*bestN);
  std::cout<<profiles<<" guarded profiles "<<cases<<" canonical blocks\n"<<bestS<<"/"<<100*bestN<<" slack "<<3*bestS-100*bestN<<" :";
  for(auto [x,y]:bt)std::cout<<" "<<x<<y;
  std::cout<<" c ";for(int x:bc)std::cout<<x;std::cout<<"\n";
}
