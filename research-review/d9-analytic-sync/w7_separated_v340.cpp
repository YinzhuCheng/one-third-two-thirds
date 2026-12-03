// Exact certificate for separated exterior words of a marked 7-antichain.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <limits>
#include <utility>
#include <vector>
using I=std::int64_t;
constexpr int M=128,N=7,E=6,all=M-1;
using Profile=std::pair<int,int>;
struct Exact { I total=0, minimum=std::numeric_limits<I>::max()/8; std::array<int,N> path{}; std::array<Profile,N> types{}; };
Exact check(const std::array<Profile,N>& types){
  I f[E+1][M]={}, b[E+1][M]={}, hit[N][N]={};
  auto allows=[&](int j,int i){return 3-types[i].first<=j && j<=3+types[i].second;};
  f[0][0]=1;
  // Each step appends the next literal exterior label or one specified mark.
  for(int j=0;j<=E;++j) for(int s=0;s<M;++s) {
    if(j<E) f[j+1][s]+=f[j][s];
    for(int i=0;i<N;++i) if(!(s>>i&1) && allows(j,i)) f[j][s|1<<i]+=f[j][s];
  }
  b[E][all]=1;
  for(int j=E;j>=0;--j) for(int s=all;s>=0;--s) {
    if(j<E) b[j][s]+=b[j+1][s];
    for(int i=0;i<N;++i) if(!(s>>i&1) && allows(j,i)) b[j][s]+=b[j][s|1<<i];
  }
  const I total=f[E][all];
  assert(total==b[0][0] && total>0 && total<=8648640);
  for(int j=0;j<=E;++j) for(int s=0;s<M;++s)
    for(int i=0;i<N;++i) if(!(s>>i&1) && allows(j,i)) {
      const I w=f[j][s]*b[j][s|1<<i];
      for(int k=0;k<N;++k) if(s>>k&1) hit[i][k]+=w; // label k before i
    }
  for(int i=0;i<N;++i) for(int j=i+1;j<N;++j) assert(hit[i][j]+hit[j][i]==total);
  const I inf=std::numeric_limits<I>::max()/8;
  I path[M][N]; int prev[M][N];
  for(int s=0;s<M;++s) for(int i=0;i<N;++i) path[s][i]=inf,prev[s][i]=-1;
  for(int i=0;i<N;++i) path[1<<i][i]=0;
  for(int s=1;s<M;++s) for(int i=0;i<N;++i) if(path[s][i]!=inf)
    for(int j=0;j<N;++j) if(!(s>>j&1)){
      const int t=s|1<<j;const I trial=path[s][i]+hit[i][j]; // backward to reference i -> j
      if(trial<path[t][j]) path[t][j]=trial,prev[t][j]=i;
    }
  int last=0;
  for(int i=1;i<N;++i) if(path[all][i]<path[all][last]) last=i;
  Exact ans{total,path[all][last],{},types};
  for(int s=all,i=N-1;i>=0;--i){
    ans.path[i]=last;const int p=prev[s][last];s^=1<<last;last=p;
  }
  return ans;
}

int main(){
  std::vector<Profile> positive;
  for(int sum=1;sum<=3;++sum) for(int l=0;l<=sum;++l) positive.push_back({l,sum-l});
  std::array<int,8> expected={1,9,45,165,495,1287,3003,6435};
  std::array<Profile,N> types{};
  Exact global;
  for(int k=0;k<=N;++k){
    int seen=0;Exact best;
    auto go=[&](auto&& self,int dep,int lower)->void {
      if(dep<k){
        for(int j=lower;j<(int)positive.size();++j){types[dep]=positive[j];self(self,dep+1,j);}
        return;
      }
      for(int i=k;i<N;++i) types[i]={0,0};
      const auto x=check(types);++seen;
      assert(x.minimum>2*x.total);
      if(!best.total || x.minimum*best.total < best.minimum*x.total) best=x;
    };
    go(go,0,0); assert(seen==expected[k]);
    if(!global.total || best.minimum*global.total<global.minimum*best.total) global=best;
    std::cout << "k=" << k << " profiles=" << seen << " min=" << best.minimum << "/" << best.total << "\n";
  }
  // Independent runnable check of the stated common extremal ratio.
  assert(global.minimum*70120==169948*global.total);
  std::cout << "Min-profile:";
  for(auto [l,u]:global.types)std::cout<<" ("<<l<<","<<u<<")";
  std::cout<<"\nMin-reference:";
  for(int i:global.path)std::cout<<" "<<i;
  std::cout<<"\n";
}
