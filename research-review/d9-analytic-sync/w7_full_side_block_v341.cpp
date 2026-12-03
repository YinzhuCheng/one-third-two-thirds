// Exact width-seven fixed-side-order block exact certificate.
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
void count(int E,const std::array<Profile,N>& types,I &total,I (&hit)[N][N]){
  I f[7][M]={}, b[7][M]={};
  auto allows=[&](int j,int i){return types[i].first<=j && j<=types[i].second;};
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
  total=f[E][all];
  assert(total==b[0][0] && total<=8648640);
  for(int j=0;j<=E;++j) for(int s=0;s<M;++s)
    for(int i=0;i<N;++i) if(!(s>>i&1) && allows(j,i)) {
      const I w=f[j][s]*b[j][s|1<<i];
      for(int k=0;k<N;++k) if(s>>k&1) hit[i][k]+=w; // label k before i
    }
  for(int i=0;i<N;++i) for(int j=i+1;j<N;++j) assert(hit[i][j]+hit[j][i]==total);
}
Exact minimum_path(I total,const I (&hit)[N][N]){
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
  Exact ans{total,path[all][last],{},{}};
  for(int s=all,i=N-1;i>=0;--i){
    ans.path[i]=last;const int p=prev[s][last];s^=1<<last;last=p;
  }
  return ans;
}



struct Tape{ std::array<int,4> l{},u{},lowerBeforeUpper{}; };
int main() {
  std::vector<Tape> tapes;
  for(int L=0;L<64;++L) if(__builtin_popcount((unsigned)L)==3) {
    Tape t;int a=0,b=0;
    for(int z=0;z<6;++z) {
      if(L>>z&1) t.l[++a]=z+1;
      else { t.u[++b]=z+1; t.lowerBeforeUpper[b]=a; }
    }
    tapes.push_back(t);
  }
  assert(tapes.size()==20);
  std::vector<std::array<int,4>> cross;
  for(int a=0;a<=3;++a)for(int b=a;b<=3;++b)for(int c=b;c<=3;++c)cross.push_back({0,a,b,c});
  assert(cross.size()==20);
  std::vector<Profile> profile;
  for(int x=0;x<=3;++x)for(int y=0;y<=3;++y)if(x+y>=3)profile.emplace_back(x,y);
  assert(profile.size()==10);
  std::array<Profile,N> t{};
  Exact global; std::array<int,4> minCross{};
  int patterns=0, blocks=0, failures=0, noWords=0;
  auto roll=[&](auto&& self,int j,int start,bool lastL,bool firstU)->void {
    if(j<N) {
      for(int i=start;i<(int)profile.size();++i) {
        t[j]=profile[i];
        self(self,j+1,i,lastL||t[j].first==3,firstU||t[j].second==3);
      }
      return;
    }
    if(!lastL||!firstU)return;
    patterns++;
    I total[20]={},H[20][N][N]={};
    for(int e=0;e<20;++e) {
      const auto &T=tapes[e];
      std::array<Profile,N> q{};
      for(int i=0;i<N;++i) {
        const auto [x,y]=t[i];
        q[i]={x?T.l[x]:0,y?T.u[4-y]-1:6};
      }
      count(6,q,total[e],H[e]);
    }
    for(const auto &C:cross) {
      I T=0,B[N][N]={};
      for(int e=0;e<20;++e) {
        const auto &d=tapes[e].lowerBeforeUpper;
        if(d[1]<C[1]||d[2]<C[2]||d[3]<C[3])continue;
        T+=total[e];for(int i=0;i<N;++i)for(int j=0;j<N;++j)B[i][j]+=H[e][i][j];
      }
      if(!T){++noWords;continue;}
      const auto x=minimum_path(T,B);++blocks;
      if(x.minimum<=2*T)++failures;
      if(!global.total||x.minimum*global.total<global.minimum*T) {
        global=x;global.types=t;minCross=C;
      }
    }
  };
  roll(roll,0,0,false,false);
  assert(patterns==9892 && blocks==197840 && noWords==0 && failures==0);
  assert(global.minimum*240520==553830*global.total);
  std::cout<<"profiles="<<patterns<<" blocks="<<blocks<<" zero="<<noWords<<" failures="<<failures<<"\n";
  std::cout<<"global "<<global.minimum<<"/"<<global.total<<"\n";
  for(auto [x,y]:global.types)std::cout<<" ("<<x<<","<<y<<")";std::cout<<"\n";
  for(int v:minCross)std::cout<<" "<<v;std::cout<<"\n";
  for(int v:global.path)std::cout<<" "<<v;std::cout<<"\n";
}
