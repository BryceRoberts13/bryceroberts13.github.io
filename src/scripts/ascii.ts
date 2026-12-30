// @ts-nocheck -- dense maths; the exported functions below carry the types
/**
 * The ASCII sculptures. Every object is a distance function, drawn into three
 * layers of text: waste wood, finished surface, accent colour. It runs at build
 * time for the first frame and in the browser for the rest.
 */
type Shape = (x: number, y: number, z: number) => number;
const {abs,max,min,sin,cos,atan2,PI,floor,round}=Math;
/* Math.hypot guards against overflow and is several times slower */
const hypot=(a: number,b: number,c=0)=>Math.sqrt(a*a+b*b+c*c);
/* Shapes are distance functions. M says which colour layer a point belongs to. */
let M=1;
const box=(x,y,z,a,b,c,r=0)=>{const p=abs(x)-a+r,q=abs(y)-b+r,s=abs(z)-c+r;return hypot(max(p,0),max(q,0),max(s,0))+min(max(p,q,s),0)-r};
const cap=(x: number,y: number,z: number,a: number[],b: number[],r: number)=>{const u=x-a[0],v=y-a[1],w=z-a[2],p=b[0]-a[0],q=b[1]-a[1],s=b[2]-a[2],h=max(0,min(1,(u*p+v*q+w*s)/(p*p+q*q+s*s)));return hypot(u-p*h,v-q*h,w-s*h)-r};
const link=(x,y,z)=>max(abs(hypot(x,max(abs(y)-.22,0))-.27),abs(z))-.09;
const N=[[0,.1,0],[.8,.5,.2],[-.7,.6,.4],[.6,-.6,-.4],[-.8,-.4,-.2],[0,.85,-.5],[-.1,-.8,.5]],E=[[0,1],[0,2],[0,3],[0,4],[1,5],[2,5],[3,6],[4,6],[1,3],[2,4]];
export const O: Record<string, Shape> = {
 cage(x,y,z){const f=max(box(x,y,z,.5,1.15,.5,.02),-box(x,y,z,.33,.92,2),-box(x,y,z,2,.92,.33)),b=hypot(x,y+.5,z)-.37;M=b<f?2:1;return min(f,b)},
 chain(x,y,z){const a=min(link(x,y-.72,z),link(x,y+.72,z)),b=link(z,y,x);M=b<a?2:1;return min(a,b)},
 whale(x,y,z){const t=max(0,min(1,(x+1)/2)),v=y+.12-.62*t*t*t,r=.44*min(1,Math.sqrt(t*7+.12))*Math.pow(1-t,.75)+.045,az=abs(z);
  const b=max((hypot(v,z)-r)*.62,abs(x)-1),f=box(x-.98-.42*az,v,z,.13,.045,.52,.04)*.8,g=box(x+.3-.4*(az-.4),v+.22+.5*(az-.4),az-.52,.14,.045,.26,.04)*.8;
  M=(abs(v+.12)<.022&&x<-.45)||hypot(x+.42,v+.02)<.05?2:1;return min(b,f,g)},
 airpods(x,y,z){const b=box(x,y,z,.85,.74,.4,.3),g=hypot(hypot(x+1.06,y-.2)-.17,z)-.05,s=hypot(x-.05,y+.02,(z-.4)*1.6)-.13,d=min(b,g,s);
  M=d===g||d===s||abs(y-.27)<.03||(abs(z)<.05&&sin(atan2(y,x)*22)>0)?2:1;return d},
 wallets(x,y,z){const a=abs(x),u=a*.86+z*.5,w=-a*.5+z*.86,d=box(u-.5,y,w,.52,.5,.06,.04);M=w>0&&[.22,-.02,-.26].some(k=>abs(y-k-.05*sin(u*11))<.035)?2:1;return d},
 belts(x,y,z){const r=hypot(x,z),s=(r-.3)/.18-atan2(z,x)/(2*PI),c=(s-round(s))*.18,b=max(abs(c)-.05,abs(y)-.24,r-.92,.26-r)*.6,k=max(box(x-.98,y,z,.05,.34,.3,.03),-box(x-.98,y,z,1,.22,.18));M=k<b?2:1;return min(b,k)},
 lobbying(x,y,z){let d=9,m=1;for(const[a,b]of E)d=min(d,cap(x,y,z,N[a],N[b],.025));N.forEach((n,i)=>{const s=hypot(x-n[0],y-n[1],z-n[2])-(i?.15:.25);if(s<d){d=s;m=i?1:2}});M=m;return d},
 rice(x,y,z){const i=max(-1.5,min(1.5,round(x/.46-.5)+.5)),k=max(-1,min(1,round(z/.44))),a=box(x-i*.46,y-.14,z-k*.44,.19,.14,.18,.06),b=box(x,y+.08,z,1,.07,.72,.04);M=a<b&&i===.5&&k===0?2:1;return min(a,b)},
 tools(x,y,z){const r=hypot(x,y),t=cos(atan2(y,x)*9)>0?.88:.7;M=r<.42?2:1;return max(r-t,abs(z)-.17,.22-r)*.6},
 song(x,y,z){const r=hypot(x,y),a=(atan2(y,x)/(2*PI)*5),q=(a-round(a))*2*PI/5,h=.23-hypot(r*cos(q)-.55,r*sin(q));M=r<.22?2:1;return max(r-.95,abs(z)-.09,h,.07-r)}};
const sph=(x,y,z,r)=>hypot(x,y,z)-r,tor=(x,y,z,R,r)=>hypot(hypot(x,y)-R,z)-r,ell=(x,y,z,a,b,c)=>(hypot(x/a,y/b,z/c)-1)*min(a,b,c),ring=(n,R,o=0)=>Array.from({length:n},(_,i)=>[R*sin((i+o)*2*PI/n),R*cos((i+o)*2*PI/n)]);
const CL=ring(12,.72),AN=ring(16,.84,.3),BAR=[.5,1.1,.35,.8,1.5,.65,1.25,.45,.95,1.4],CO=[[0,0],...ring(6,.66)],CP=[[0,.1],[.2,-.1],[-.2,.05],[.6,.4],[.7,.2],[-.55,.4],[-.6,.2],[.05,.7],[.5,-.4],[-.45,-.45]],CH=[[.3,3],[1,4.4],[2.1,5.2],[5.8,2.6],[.8,2.4],[3.6,6],[1.6,3.9]].map(c=>c.map(a=>[.84*cos(a),.84*sin(a),0]));
/* one small object per monthly puzzle */
Object.assign(O,{
 p01(x,y,z){let a=max(hypot(x,y)-.95,abs(z)-.07);for(const c of CL)a=min(a,sph(x-c[0],y-c[1],z-.08,.09));a=min(a,cap(x,y,z,[0,0,.12],[.3,.2,.12],.04));const b=ell(x,y-.72,z-.14,.2,.25,.17);M=b<a?2:1;return min(a,b)*.9},
 p02(x,y,z){const q=v=>max(0,min(3,round(v/.56+1.5))),i=q(x),j=q(y),u=x-(i-1.5)*.56,v=y-(j-1.5)*.56,g=max(min(hypot(u,z),hypot(v,z))-.025,max(abs(x),abs(y))-.95);let b=9;for(const c of[[0,1],[2,0],[1,1]])b=min(b,sph(x-(c[0]-1.5)*.56,y-(c[1]-1.5)*.56,z,.2));M=b<g?2:1;return min(g,b)},
 p03(x,y,z){let d=9,m=1;BAR.forEach((h,i)=>{const s=box(x-(i-4.5)*.2,y+.85-h/2,z,.075,h/2,.16,.02);if(s<d){d=s;m=[1,3,6].includes(i)?2:1}});M=m;return d},
 p04(x,y,z){let a=9,b=9;for(const c of CO)a=min(a,max(hypot(x-c[0],z-c[1])-.31,abs(y)-.05));for(const c of CP)b=min(b,sph(x-c[0],y-.09,z-c[1],.08));M=b<a?2:1;return min(a,b)*.9},
 p05(x,y,z){const a=tor(x+.42,y,z,.45,.085),b=tor(x-.12,z,y,.45,.085),c=tor(x-.68,y+.05,z,.34,.085);M=b<a&&b<c?2:1;return min(a,b,c)},
 p06(x,y,z){const a=tor(x,y,z,.88,.06);let d=9,m=1;CH.forEach((c,i)=>{const s=cap(x,y,z,c[0],c[1],.032);if(s<d){d=s;m=i==3||i==5?2:1}});M=d<a?m:1;return min(a,d)},
 p07(x,y,z){const q=v=>max(-1.5,min(1.5,round(v/.42-.5)+.5)),i=q(x),j=q(y),k=q(z);M=i==1.5&&j==1.5&&k==1.5||i==-.5&&j==1.5&&k==.5||i==.5&&j==-.5&&k==1.5?2:1;return box(x-i*.42,y-j*.42,z-k*.42,.18,.18,.18,.03)*.8},
 p08(x,y,z){let a=box(x,y+.35,z,.9,.06,.9,.03);for(const c of[[-1,-1],[1,-1],[-1,1]])a=min(a,cap(x-c[0]*.58,y,z-c[1]*.58,[0,-.3,0],[0,.12,0],.09),sph(x-c[0]*.58,y-.28,z-c[1]*.58,.18));const b=tor(x-.58,z-.58,y+.27,.17,.06);M=b<a?2:1;return min(a,b)},
 p09(x,y,z){const i=max(-1,min(1,round(x/.42))),j=max(-1.5,min(1.5,round(y/.42-.5)+.5)),k=box(x-i*.42,y-j*.42,z-.14,.15,.15,.1,.04),a=box(x,y,z,.68,.92,.09,.06);M=k<a&&i&&(j==1.5||j==-.5)?2:1;return min(a,k)*.9},
 p10(x,y,z){const a=sph(x+.36,y,z,.62),b=sph(x-.36,y,z,.62);M=abs(a-b)<.07?2:1;return min(a,b)},
 p11(x,y,z){const a=min(sph(x+.55,y+.2,z*1.02,.4),cap(x,y,z,[-.55,.15,0],[-.48,.42,0],.035)),h=max(0,1-abs(sph(x-.35,y+.24,z,.38)-sph(x-.35,y-.28,z,.2))/.35),b=min(min(sph(x-.35,y+.24,z,.38),sph(x-.35,y-.28,z,.2))-h*h*.09,cap(x,y,z,[.35,.4,0],[.42,.68,0],.035)),c=min(ell(x+.1,y+.46,z-.5,.23,.16,.16),ell(x-.78,y+.46,z-.42,.16,.16,.2));M=c<a&&c<b?2:1;return min(a,b,c)*.85},
 p12(x,y,z){const a=tor(x,z,y,.84,.045);let d=9,m=1;AN.forEach((c,i)=>{const s=sph(x-c[0],y-.07,z-c[1],.115);if(s<d){d=s;m=i==3?2:1}});M=d<a?m:1;return min(a,d)}});

export const TILT: Record<string, number> = {p04:.8,p08:.6,p12:.62,p01:.15,p02:.2,p03:.3,p05:.35,p06:.15,p07:.5,p09:.25,p10:.2,p11:.3,rice:.75,belts:.6,films:.3,whale:.3},ZOOM: Record<string, number> = {p07:1.3,p04:1.1,p08:1.15,p12:1.02,p11:1.08,p10:1.08,cage:1.42,woodworking:1.35,chain:1.62,whale:1.5,films:1.3,rice:1.16,wallets:1.22,airpods:1.15,belts:1.12},YAW: Record<string, number> = {p01:.35,p02:.3,p03:.45,p05:.4,p06:.35,p08:.5,p09:.4,p10:.3,p11:.25,p12:.3,wallets:.3,tools:.4,song:.4,airpods:.45,films:.35};
const noise=(a,b,c)=>{const n=sin(a*127.1+b*311.7+c*74.7)*43758.5;return n-floor(n)};
/* Draws one object into three text layers: waste wood, finished surface, accent. */
export function draw(map: Shape, C: number, R: number, yaw: number, pitch: number, zoom: number, light = false, k = 0, block?: number[] | null, chips?: Map<number, string>): string[] {
 const cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch),r=[cy,0,-sy],u=[-sy*sp,cp,-cy*sp],f=[-sy*cp,-sp,-cy*cp],L=[0,1,2].map(i=>-.52*r[i]+.62*u[i]-.59*f[i]);
 let rough=false;
 const d=(x,y,z)=>{const t=map(x,y,z);rough=false;if(!block)return t;const w=max(box(x,y,z,...block),t-k-noise(floor(x*8),floor(y*8),floor(z*8))*min(.1,k*.5));if(w<t-.004||t>.03)rough=true;return min(t,w)};
 const out=['','',''],ramp=' .:-=+*#%@';
 for(let j=0;j<R;j++){const v=-(j+.5-R/2)/(R/2)*zoom;for(let i=0;i<C;i++){const h=(i+.5-C/2)*.6/(R/2)*zoom;
  let ox=r[0]*h+u[0]*v-f[0]*3,oy=r[1]*h+u[1]*v-f[1]*3,oz=r[2]*h+u[2]*v-f[2]*3,t=1,ch=' ',l=1,hit=false;
  for(let n=0;n<56&&t<5;n++){const q=d(ox+f[0]*t,oy+f[1]*t,oz+f[2]*t);if(q<.012){hit=true;break}t+=max(q*.8,.012)}
  if(hit){l=rough?0:M;const x=ox+f[0]*t,y=oy+f[1]*t,z=oz+f[2]*t,e=.02,a=d(x+e,y-e,z-e),b=d(x-e,y-e,z+e),c=d(x-e,y+e,z-e),g=d(x+e,y+e,z+e),nx=a-b-c+g,ny=-a-b+c+g,nz=-a+b-c+g,m=hypot(nx,ny,nz)||1;
   let s=.2+.85*max(0,(nx*L[0]+ny*L[1]+nz*L[2])/m);if(block!==undefined)s+=.09*sin(hypot(x*1.1+.3,z-.2)*30+y*1.7+sin(y*5)*.8);if(light)s=1.12-s;ch=ramp[max(1,min(9,round(s*9)))]}
  if(!hit&&chips){const p=chips.get(j*C+i);if(p){ch=p;l=0}}
  for(let q=0;q<3;q++)out[q]+=q===l?ch:' '}
  out[0]+='\n';out[1]+='\n';out[2]+='\n'}
 return out}

/** One small object, `cols` characters wide. */
export function thumb(shape: string, cols: number, yaw = YAW[shape] ?? .62, light = false) {
  return draw(O[shape], cols, round(cols * .55), yaw, TILT[shape] ?? .38, ZOOM[shape] || 1.05, light);
}
