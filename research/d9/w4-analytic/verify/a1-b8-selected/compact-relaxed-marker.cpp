#include <bits/stdc++.h>
using namespace std;
using ll=long long;
#ifndef HC
#define HC 3
#endif
constexpr int n=9+HC, M=(1<<n)-1, P=n*(n-1)/2;
using Row=array<ll,P+1>;
vector<pair<int,int>> pairs; int pi[n][n];
vector<int> base, O0={1};
vector<pair<vector<int>,vector<int>>> groups; map<string,vector<ll>> coeff;
string key_of(const vector<int>&O){int map[n];map[0]=0;map[1]=1;int k=2;for(int i:O)if(i>=2&&i<=8)map[i]=k++;k=9;for(int i:O)if(i>=9)map[i]=k++;string s;for(int x:O){if(!s.empty())s+=",";s+=to_string(map[x]);}return s;}
bool valid_prefix(const vector<int>& ms){
 int h=ms.size();
 for(int i=0;i<9;i++){int miss=0;for(int j=0;j<9;j++)if(i!=j&&!(base[i]>>j&1)&&!(base[j]>>i&1))miss++;for(auto m:ms)miss+=!(m>>i&1);if(miss>9)return false;}
 for(int m:ms)if(9-__builtin_popcount((unsigned)m)+h-1>9)return false;
 for(int s=1;s<(1<<h);s++){int c=__builtin_popcount((unsigned)s);if(c==1)continue;int U=0;for(int j=0;j<h;j++)if(s>>j&1)U|=ms[j];int free=511&~U;int need=5-c;
   for(int q=free;q;q=(q-1)&free)if(__builtin_popcount((unsigned)q)==need){bool anti=true;for(int i=0;i<9;i++)if(q>>i&1 && (base[i]&q)){anti=false;break;}if(anti)return false;}}
 return true;
}
void select_groups(vector<int> ms,const vector<int>& masks,int k){
 if(ms.size()==HC){groups.push_back({base,ms});return;}
 for(int i=k;i<(int)masks.size();i++){auto next=ms;next.push_back(masks[i]);if(valid_prefix(next))select_groups(next,masks,i);}
}
struct Edge {int dest,k;vector<int> p;};
struct Test {vector<int> order;string key;array<ll,P> a{};ll c=0,mx=LLONG_MIN;array<int,n> arg{};Row witness{};};
set<string> seen_orders;set<vector<int>> wanted;
struct Work {
 vector<Row> rows; struct RH {size_t operator()(const Row&r)const{size_t h=0;for(ll x:r)h=(h*1000003)^hash<ll>{}(x);return h;}}; unordered_set<Row,RH> seen_rows;
 vector<int>D,ideals;array<int,n> forced{};int ix[M+1],caps[n]{},bounds[n],lim[n],qz;
 vector<vector<Edge>> edges;vector<Test> tests;
 ll raw_rows=0, groupMax=LLONG_MIN;
 vector<ll> F,G; 
 void ins(vector<int> o,int mask){
  if((int)o.size()==n){Test t;t.order=o;t.key=key_of(o);auto co=coeff.count(t.key)?coeff.at(t.key):vector<ll>(P,1000000/P);int h=0;for(int p=0;p<n;p++)for(int q=p+1;q<n;q++){int a=o[p],b=o[q],idx=pi[min(a,b)][max(a,b)];ll w=co[h++];t.a[idx]+=(a<b?3:-3)*w;t.c+=(a<b?-2:1)*w;}tests.push_back(move(t));return;}
  for(int i=0;i<n;i++){if((mask>>i&1)||(D[i]&~mask)||(forced[i]&~mask))continue;if(i>=2&&i<=8&&__builtin_popcount((unsigned)D[i])>=2&&!(mask&1))continue;if(i>9&&D[i]==D[i-1]&&(mask>>(i-1)&1)==0)continue;auto next=o;next.push_back(i);ins(next,mask|1<<i);}
 }
 void count(){
  int L=*max_element(caps,caps+n), S=ideals.size(), SZ=(L+1)*S;F.assign(SZ,0);G.assign(SZ,0);F[0]=1;Row r{};
  // Exact alternate recurrence: a tail advance from j to j+1 is legal only
  // if each actual active name whose true cap has elapsed is already placed.
  // Thus live insertion edges need no time-specific cap check.
  array<int,32> need{};for(int i=0;i<n;i++)for(int j=caps[i]+1;j<=L;j++)need[j]|=1<<i;
  for(int j=0;j<=L;j++)for(int m=0;m<S;m++){int p=j*S+m;ll v=F[p];if(!v)continue;if(j<L&&!(need[j+1]&~ideals[m]))F[p+S]+=v;for(const auto&e:edges[m])F[j*S+e.dest]+=v;}
  G[L*S+S-1]=1;for(int j=L;j>=0;j--)for(int m=S-1;m>=0;m--){int p=j*S+m;if(j==L&&m==S-1)continue;if(need[j]&~ideals[m])continue;ll v=(j<L&&!(need[j+1]&~ideals[m]))?G[p+S]:0;for(const auto&e:edges[m])v+=G[j*S+e.dest];G[p]=v;}
  r[P]=F[L*S+S-1];if(!r[P])throw runtime_error("no real slots");
  for(int j=0;j<=L;j++)for(int m=0;m<S;m++){int p=j*S+m;ll v=F[p];if(!v)continue;for(const auto&e:edges[m]){ll w=v*G[j*S+e.dest];if(w)for(int l:e.p)r[l]+=w;}}
  raw_rows++;
  if(r[P]>1000000000000LL)throw runtime_error("count bound");
  if(seen_rows.insert(r).second)rows.push_back(r);
 }
 void rec(int i){if(i==n){count();return;}int lo=0;for(int j=0;j<i;j++)if(D[i]>>j&1)lo=max(lo,caps[j]);for(int x=lo;x<=lim[i];x++){caps[i]=x;rec(i+1);}}
 void run(vector<int>ms,int group){
  D=base;D.insert(D.end(),ms.begin(),ms.end());
  if(getenv("PAPER_ONLY")||getenv("ORIGINAL_ACTUAL")){
  int common=510;for(int m:ms)common&=m;
  if(__builtin_popcount((unsigned)common)>=6){cout<<"PAPER "<<group<<" commonD6\n";return;}
  int unions=0;
  for(int v=2;v<9;v++){
    int succ=0;for(int w=2;w<9;w++)if(D[w]>>v&1)succ++;int hi=8-succ;bool all=true;
    for(int c:ms){int actual=c&510,rc=__builtin_popcount((unsigned)actual);bool yes=3*hi<=2*(rc+1);
      for(int I=actual;I;I=(I-1)&actual){if(!(I>>v&1))continue;bool ideal=true;for(int w=1;w<9;w++)if((I>>w&1)&&(D[w]&510&~I))ideal=false;if(!ideal)continue;int rr=__builtin_popcount((unsigned)I),ss=0;for(int w=1;w<9;w++)if((I>>w&1)&&(D[w]>>v&1))ss++;if(rr<=3*ss+2){yes=true;break;}}
      if(!yes){all=false;break;}
    }
    if(all&&__builtin_popcount((unsigned)(D[v]&510))>=2){cout<<"PAPER "<<group<<" literalRankFloor\n";return;}
    if(all)unions|=(D[v]&510)|(1<<v);
  }
  if(__builtin_popcount((unsigned)unions)>=4){cout<<"PAPER "<<group<<" upperAnchorIdeal\n";return;}
  int head=0;for(int v=2;v<9;v++)head+=D[v]==2;bool high=true;for(int c:ms)high&=__builtin_popcount((unsigned)(c&510))>=5;
  if(head==1&&high&&getenv("ONE_HIGH")){cout<<"PAPER "<<group<<" candidateOneHigh\n";return;}
  int m=*max_element(ms.begin(),ms.end(),[](int a,int b){return pair{__builtin_popcount((unsigned)a),a}<pair{__builtin_popcount((unsigned)b),b};});
  if(getenv("PAPER_ONLY")){cout<<"NEED "<<group;for(int b:base)cout<<" "<<b;cout<<" "<<m<<"\n";return;}
  }
  for(int i=0;i<n;i++){int z=0;for(int k=0;k<n;k++)if(i!=k&&!(D[i]>>k&1)&&!(D[k]>>i&1))z++;bounds[i]=9-z;}bounds[0]=bounds[1]=0;
  fill(ix,ix+M+1,-1);for(int m=0;m<=M;m++){bool ok=true;for(int i=0;i<n;i++)if((m>>i&1)&&(D[i]&~m)){ok=false;break;}if(ok){ix[m]=ideals.size();ideals.push_back(m);}}
  edges.resize(ideals.size());for(int m:ideals)for(int i=0;i<n;i++)if(!(m>>i&1)&&!(D[i]&~m)){Edge e{ix[m|1<<i],i,{}};for(int j=0;j<i;j++)if(m>>j&1)e.p.push_back(pi[j][i]);edges[ix[m]].push_back(move(e));}
  if(getenv("ORIGINAL_ACTUAL")){for(int i=0;i<n;i++)lim[i]=(i==9||(D[9]>>i&1))?0:bounds[i];rec(2);}else{for(int i=0;i<n;i++)lim[i]=bounds[i];rec(2);}
  ll bad=0, skip=0, solved=0;
  array<ll,2*P> axis_max;axis_max.fill(LLONG_MIN);
  for(auto&r:rows)for(int j=0;j<P;j++){axis_max[2*j]=max(axis_max[2*j],3*r[j]-2*r[P]);axis_max[2*j+1]=max(axis_max[2*j+1],r[P]-3*r[j]);}
  map<array<int,4>,ll> pair_cache;
  // In a no-balance original strong global order, any incomparable directed pair with
  // max(3N−2Z)≤0 is impossible. Its opposite follows by the true strict tournament.
  // This can be enforced before any fixed O enumeration. Exact row maxima retained.
  cout<<"FORCED "<<group;
  for(int p=0;p<P;p++){auto [u,v]=pairs[p];if((D[u]>>v&1)||(D[v]>>u&1))continue;
    if(axis_max[2*p]<=0){forced[u]|=1<<v;cout<<" "<<u<<","<<v<<","<<axis_max[2*p];}
    if(axis_max[2*p+1]<=0){forced[v]|=1<<u;cout<<" "<<v<<","<<u<<","<<axis_max[2*p+1];}}
  cout<<"\n";
  if(!forced[1])ins(O0,2); // If b has forced predecessor, no genuine original root-majority O.

  for(auto&t:tests){
   // quotient only actual relabelings preserving roles and true order; include full predecessor masks in strong-order coordinates
   int inv[n];for(int i=0;i<n;i++)inv[t.order[i]]=i;
   string sig=t.key;for(int i=0;i<n;i++){int d=0;for(int k=0;k<n;k++)if(D[t.order[i]]>>k&1)d|=1<<inv[k];sig+=":"+to_string(d);}
   if(!seen_orders.insert(sig).second){skip++;continue;}
   struct Axis{int pos,idx,sgn;};vector<Axis> axes;int h=0;for(int p=0;p<n;p++)for(int q=p+1;q<n;q++){int a=t.order[p],b=t.order[q];if(!(D[a]>>b&1)&&!(D[b]>>a&1))axes.push_back({h,pi[min(a,b)][max(a,b)],a<b?1:-1});h++;}
   int A=axes.size(),R=rows.size();vector<ll> cert;ll mx=0;
   auto val=[&](const Row&r,int k)->ll{auto ax=axes[k];return ax.sgn==1?3*r[ax.idx]-2*r[P]:r[P]-3*r[ax.idx];};
   auto axcode=[&](int k){return 2*axes[k].idx+(axes[k].sgn==-1);};
   auto check=[&](const vector<ll>&c){vector<pair<int,ll>> terms;for(int k=0;k<A;k++)if(c[k])terms.push_back({k,c[k]});if(terms.size()==1){auto [k,w]=terms[0];return w*axis_max[axcode(k)];}
     if(terms.size()==2){auto [i,u]=terms[0];auto [j,v]=terms[1];int a=axcode(i),b=axcode(j);if(a>b){swap(a,b);swap(u,v);}array<int,4>sig={a,b,(int)u,(int)v};if(u<=3&&v<=3){auto found=pair_cache.find(sig);if(found!=pair_cache.end())return found->second;ll z=LLONG_MIN;for(const auto&r:rows){auto av=(a&1)?r[P]-3*r[a/2]:3*r[a/2]-2*r[P];auto bv=(b&1)?r[P]-3*r[b/2]:3*r[b/2]-2*r[P];z=max(z,u*av+v*bv);if(z>0){pair_cache[sig]=1;return 1LL;}}return pair_cache[sig]=z;}}
     ll z=LLONG_MIN;for(const auto&r:rows){ll x=0;for(auto[k,w]:terms)x+=w*val(r,k);z=max(z,x);if(z>0)return z;}return z;};
   for(int k=0;k<A&&cert.empty();k++){vector<ll>c(A);c[k]=1;if((mx=check(c))<=0)cert=c;}
   for(int k=0;k<A&&cert.empty();k++)for(int l=k+1;l<A&&cert.empty();l++)for(int p=1;p<=3&&cert.empty();p++)for(int q=1;q<=3&&cert.empty();q++){vector<ll>c(A);c[k]=p;c[l]=q;if((mx=check(c))<=0)cert=c;}
   double best=1e100;if(cert.empty()){
   vector<double>Y((size_t)A*R);for(int j=0;j<R;j++)for(int k=0;k<A;k++)Y[(size_t)j*A+k]=(double)val(rows[j],k)/rows[j][P];
   vector<double>a(A,1./A);vector<int> ids;vector<char> have(R);for(int j=0;j<min(24,R);j++){int l=j*R/min(24,R);ids.push_back(l);have[l]=1;}
   for(int it=0;it<1600&&cert.empty();it++){
    double maxsub=-1e100;int iw=0;for(int j:ids){double x=0;for(int k=0;k<A;k++)x+=a[k]*Y[(size_t)j*A+k];if(x>maxsub){maxsub=x;iw=j;}}
    if(it%35==0||maxsub<-.000001){double maxall=-1e100;int allw=0;for(int j=0;j<R;j++){double x=0;for(int k=0;k<A;k++)x+=a[k]*Y[(size_t)j*A+k];if(x>maxall){maxall=x;allw=j;}}best=min(best,maxall);
     if(maxall<-.000001||it%175==0){for(ll K:{10000LL,1000000LL}){vector<ll>c(A);for(int k=0;k<A;k++)c[k]=llround(a[k]*K);if(accumulate(c.begin(),c.end(),0LL)>0&&(mx=check(c))<=0){cert=c;break;}}}
     if(!have[allw]){have[allw]=1;ids.push_back(allw);iw=allw;}
    }
    if(!cert.empty())break;double z=0;for(int k=0;k<A;k++){a[k]*=exp(-.8*Y[(size_t)iw*A+k]/sqrt(it+5.));z+=a[k];}for(int k=0;k<A;k++)a[k]/=z;
   }
   }
   if(cert.empty()){bad++;cout<<"FAIL "<<group<<" base";for(int m:base)cout<<" "<<m;cout<<" masks";for(int m:ms)cout<<" "<<m;cout<<" order";for(int x:t.order)cout<<" "<<x;cout<<" best "<<best<<"\n"<<flush;}
   else {solved++;mx=check(cert);groupMax=max(groupMax,mx);vector<ll>C(P);for(int k=0;k<A;k++)C[axes[k].pos]=cert[k];cout<<"CERT "<<group<<" order";for(int v:t.order)cout<<" "<<v;cout<<" max "<<mx<<" weights";for(ll c:C)cout<<" "<<c;cout<<"\n";}
  }
  cout<<"GROUP "<<group<<" raw "<<raw_rows<<" unique "<<rows.size()<<" raworders "<<tests.size()<<" skipped "<<skip<<" solved "<<solved<<" bad "<<bad<<" max "<<(solved?groupMax:0)<<"\n"<<flush;
 }
};

set<uint64_t> shapes;
int all=0,skip=0;
uint64_t canonical(const vector<int>&D){
 int k=D.size();vector<pair<int,int>> labels;for(int i=0;i<k;i++){int su=0;for(int j=0;j<k;j++)su+=(D[j]>>i)&1;labels.push_back({8*__builtin_popcount((unsigned)D[i])+su,i});}sort(labels.begin(),labels.end());
 vector<vector<int>> gr;for(int i=0;i<k;i++){if(i==0||labels[i].first!=labels[i-1].first)gr.push_back({});gr.back().push_back(labels[i].second);}
 vector<int> p;uint64_t ans=UINT64_MAX;
 function<void(int)>rec=[&](int h){if(h==(int)gr.size()){uint64_t sig=0;for(int i=0;i<k;i++)for(int j=0;j<k;j++)if(D[p[i]]>>p[j]&1)sig|=1ULL<<(7*i+j);ans=min(ans,sig);return;}auto&g=gr[h];do{p.insert(p.end(),g.begin(),g.end());rec(h+1);p.resize(p.size()-g.size());}while(next_permutation(g.begin(),g.end()));};rec(0);return ans;
}
void generate(vector<int> D){
 int k=D.size();if(k==7){uint64_t sig=canonical(D);if(!shapes.insert(sig).second)return;all++;if(count(D.begin(),D.end(),0)==1)skip++;
  base={0,0};for(int x:D)base.push_back(2|(x<<2));vector<int> masks;
  for(int d=3;d<512;d+=4){bool ok=true;for(int i=0;i<9;i++)if((d>>i&1)&&(base[i]&~d)){ok=false;break;}if(ok)masks.push_back(d);}select_groups({},masks,0);return;}
 for(int d=0;d<(1<<k);d++){bool ok=true;for(int i=0;i<k;i++)if((d>>i&1)&&(D[i]&~d))ok=false;if(!ok)continue;
  // a and any antichain of four B-tail labels impossible. All new antichain obstructions contain newest.
  int free=((1<<k)-1)&~d;for(int q=free;q;q=(q-1)&free)if(__builtin_popcount((unsigned)q)==3){bool anti=true;for(int i=0;i<k;i++)if(q>>i&1 && D[i]&q)anti=false;if(anti){ok=false;break;}}
  if(!ok)continue;auto next=D;next.push_back(d);generate(next);
 }
}
int main(int argc,char**argv){{ifstream f("w4_A1B8_wanted.txt");string line;while(getline(f,line)){istringstream ss(line);vector<int>v;int x;while(ss>>x)v.push_back(x);if(v.size()==10)wanted.insert(v);}}for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){pi[i][j]=pairs.size();pairs.emplace_back(i,j);}generate({});cout<<"B_SHAPES "<<all<<" UNIQUE_SECOND "<<skip<<"\nTOTAL "<<groups.size()<<"\n"<<flush;int st=argc>1?atoi(argv[1]):0,en=argc>2?atoi(argv[2]):groups.size();for(int i=st;i<min(en,(int)groups.size());i++){if(getenv("LIST_GROUPS")){cout<<"PROFILE "<<i;for(int v:groups[i].first)cout<<" "<<v;for(int v:groups[i].second)cout<<" "<<v;cout<<"\n";continue;}if(getenv("WANTED_ONLY")){auto v=groups[i].first;v.push_back(groups[i].second[0]);if(!wanted.count(v))continue;}Work w;base=groups[i].first;w.run(groups[i].second,i);} }
