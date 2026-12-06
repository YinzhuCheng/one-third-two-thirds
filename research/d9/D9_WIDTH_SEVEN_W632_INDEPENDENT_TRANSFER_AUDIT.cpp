// Independent width-seven audit. Input per row: original key, three cuts, then seven (ell,u) pairs.
// Outputs extension count and minimum six-edge backward numerator over fixed mark references.
// Finite verification only. This file includes no source-bank records or collaborator materials.
#include <array>
#include <vector>
#include <iostream>
#include <algorithm>
using namespace std;
using ll=long long;
constexpr int n=13,K=1<<n, M=K-1;
int main(){
 int id,q[3],l[7],u[7];
 while(cin>>id>>q[0]>>q[1]>>q[2]){
   for(int i=0;i<7;i++)cin>>l[i]>>u[i];
   int pre[n]={};
   for(int i=1;i<3;i++){pre[i]|=1<<(i-1);pre[i+3]|=1<<(i+2);}
   for(int j=0;j<3;j++)if(q[j])pre[3+j]|=(1<<q[j])-1;
   for(int i=0;i<7;i++){if(l[i]<3)pre[6+i]|=(1<<(3-l[i]))-1;if(u[i]<3)pre[3+u[i]]|=1<<(6+i);}
   auto av=[&](int s,int j){return !(s>>j&1)&&((s&pre[j])==pre[j]);};
   ll f[K]={}, b[K]={}, w[7][7]={};f[0]=b[M]=1;
   for(int s=0;s<M;s++)if(f[s])for(int j=0;j<n;j++)if(av(s,j))f[s|1<<j]+=f[s];
   for(int s=M-1;s>=0;s--)if(f[s])for(int j=0;j<n;j++)if(av(s,j))b[s]+=b[s|1<<j];
   if(f[M]!=b[0])return 2;
   for(int s=0;s<M;s++)if(f[s])for(int j=6;j<n;j++)if(av(s,j)){
     ll h=f[s]*b[s|1<<j];
     for(int i=6;i<n;i++)if(i!=j&&!(s>>i&1))w[i-6][j-6]+=h;
   }
   ll d[128][7]; for(auto & row:d)fill(row,row+7,1LL<<60);
   for(int i=0;i<7;i++)d[1<<i][i]=0;
   for(int s=1;s<128;s++)for(int i=0;i<7;i++)if(s>>i&1)for(int j=0;j<7;j++)if(!(s>>j&1))d[s|1<<j][j]=min(d[s|1<<j][j],d[s][i]+w[i][j]);
   cout<<id<<" "<<f[M]<<" "<<*min_element(d[127],d[127]+7)<<"\n";
 }
}
