export const TEINTE={pierre:[.922,.91,.882],pierre3:[.52,.505,.475],nuit:[.115,.11,.105],ia:[.612,.769,1],humain:[1,.722,.42],oui:[.64,.827,.569],non:[1,.53,.45],carte:[.776,.702,1],ram:[.498,.769,.702],ssd:[.525,.505,.475]},FX={aucun:0,flux:1,frise:2,semaine:3,jauge:4};const c=9,x=`#version 300 es
precision highp float;
layout(location=0) in vec2 q;
layout(location=1) in vec4 a0; layout(location=2) in vec4 a1; layout(location=3) in float a2;
layout(location=4) in vec4 b0; layout(location=5) in vec4 b1; layout(location=6) in float b2;
layout(location=7) in vec3 g;
uniform vec2 V; uniform float T, t, dA, dB, eA, eB, pA, pB, amp, R;
uniform vec4 M; uniform vec3 C;
out vec3 c; out vec2 u; out float n;
float lisse(float x){ x=clamp(x,0.,1.); return x*x*(3.-2.*x); }
void fx(float e, float p, inout vec4 o, inout vec4 k){
  if(e<.5) return;
  if(e<1.5){
    if(k.w>1.5){
      float s=fract(o.w+T*.11), vif=lisse((p-.18)*12.)*(1.-lisse((p-.78)*12.)), h=k.w-2., L=o.z;
      o.y+=(.35+.65*sin(s*3.14159))*(h-.5)*R*1.1; o.x+=s*L;
      o.z=R*.052*lisse(s*8.)*lisse((1.-s)*8.)*vif;
      k.rgb=mix(vec3(1.,.722,.42),vec3(.612,.769,1.),lisse((p-.46)*10.));
    } else if(k.w>.5){ k.rgb*=mix(vec3(1.,.722,.42),vec3(.612,.769,1.),lisse((p-.46)*10.)); }
    else if(k.w<-.5){ k.rgb*=1.-.72*lisse((p-.78)*12.); }
    return;
  }
  if(e<2.5){
    float f=p<.3? .1+lisse(p/.26)*.92 : p<.62? mix(1.02,.44,lisse((p-.34)/.2)) : mix(.44,1.02,lisse((p-.66)/.08));
    float on=step(o.w,f), bord=1.-smoothstep(.0,.03,abs(o.w-f));
    k.rgb=mix(k.rgb*.13,k.rgb,on); k.rgb+=bord*.35*step(.5,k.w)*step(f,1.);
    o.z*=mix(.72,1.,on);
    if(k.w>1.5) k.rgb=mix(k.rgb,vec3(1.,.722,.42),lisse((p-.62)*14.)*on);
    return;
  }
  if(e<3.5){
    float f=p*1.04, fait=step(o.w,f), bord=1.-smoothstep(0.,.012,abs(o.w-f));
    if(k.w>.5) k.rgb=mix(k.rgb*.75,vec3(.64,.827,.569),fait);
    k.rgb+=bord*.4;
    return;
  }
  if(k.w>2.5){ float g=lisse((p-.9)/.09); o.y-=R*(1.-g); k.rgb=mix(vec3(.922,.91,.882),k.rgb,lisse((p-.88)/.05)); }
  float f=p*1.05, on=step(o.w,f), bord=on*(1.-smoothstep(0.,.07,f-o.w));
  if(k.w>.5){ vec3 plein=mix(vec3(.612,.769,1.),k.rgb,lisse((p-.93)*16.)); k.rgb=mix(vec3(.13,.125,.12),plein,on)+bord*.3*step(p,.94); o.z*=mix(.8,1.,on); }
}
void main(){
  vec4 A=a0,B=b0,Ac=a1,Bc=b1;
  fx(eA,pA,A,Ac); fx(eB,pB,B,Bc);
  A.y+=dA; B.y+=dB;
  float d=mix(a2,b2,.6), l=clamp(t*1.7-d*.7,0.,1.);
  l=l<.5?4.*l*l*l:1.-pow(-2.*l+2.,3.)/2.;
  float mi=4.*l*(1.-l), an=g.x*6.2832;
  vec2 p=mix(A.xy,B.xy,l)+vec2(cos(an),sin(an))*mi*amp*(.2+g.y);
  float s=mix(A.z,B.z,l)*(1.-.25*mi), r=mi*(g.z-.5)*5.;
  vec3 k=mix(Ac.rgb,Bc.rgb,l);
  if(M.w>.001){
    vec2 v=p-M.xy; float e=length(v), f=max(0.,1.-e/M.z)*M.w;
    p+=v/(e+1.)*f*M.z*.42; r+=f*(g.z-.5)*3.; s*=1.-f*.25;
    float lum=max(k.r,max(k.g,k.b)); k=mix(k,C*min(1.,lum*.9+f*.35),smoothstep(.04,.3,f));
  }
  float co=cos(r), si=sin(r); vec2 z=q*max(s,0.)*.5; z=vec2(z.x*co-z.y*si,z.x*si+z.y*co);
  gl_Position=s<.35?vec4(2.,2.,2.,1.):vec4((p+z)/V*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  c=k; u=q; n=max(s,1.);
}`,g=`#version 300 es
precision mediump float; in vec3 c; in vec2 u; in float n; out vec4 o;
void main(){ vec2 d=abs(u)*n*.5-(n*.5-n*.1); float r=length(max(d,0.))+min(max(d.x,d.y),0.)-n*.1; float a=clamp(.5-r*UR,0.,1.); o=vec4(c*a,a); }`;export const alea=(f,i=0)=>{const e=Math.sin(f*127.1+i*311.7)*43758.5453;return e-Math.floor(e)};export function bruit(f,i){const e=Math.floor(f),t=Math.floor(i),l=f-e,r=i-t,a=n=>n*n*(3-2*n),o=(n,m,s)=>n+(m-n)*s;return o(o(alea(e,t),alea(e+1,t),a(l)),o(alea(e,t+1),alea(e+1,t+1),a(l)),a(r))}const p=(f,i)=>i?p(i,f%i):f;export class Cibles{constructor(i){this.n=i,this.i=0,this.d=new Float32Array(i*c)}pose(i,e,t,l,r=0,a=0,o=null){this.i>=this.n||(this.d.set([i,e,t,r,l[0],l[1],l[2],a,o??alea(this.i,7)],this.i*c),this.i++)}fin(i,e){const t=Math.max(1,this.i),l=this.n;for(let o=this.i;o<l;o++){const n=Math.floor(alea(o,3)*t)*c;this.d.set([this.d[n]||i/2,this.d[n+1]||e/2,0,0,.3,.3,.3,0,alea(o,7)],o*c)}const r=new Float32Array(this.d.length);let a=1597;for(;p(a,l)!==1;)a++;for(let o=0;o<l;o++)r.set(this.d.subarray(o*c,o*c+c),o*a%l*c);return this.d=r,this}}export class Mosaique{constructor(i,e){this.c=i,this.n=e;const t=this.gl=i.getContext("webgl2",{alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:"low-power"});if(!t)throw new Error("webgl2");this.ratio=Math.min(2,devicePixelRatio||1);const l=(s,h)=>{const u=t.createShader(s);if(t.shaderSource(u,h),t.compileShader(u),!t.getShaderParameter(u,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(u));return u},r=t.createProgram();if(t.attachShader(r,l(t.VERTEX_SHADER,x)),t.attachShader(r,l(t.FRAGMENT_SHADER,g.replace("UR",this.ratio.toFixed(2)))),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(r));t.useProgram(r),this.u={};for(const s of["V","T","t","dA","dB","eA","eB","pA","pB","amp","R","M","C"])this.u[s]=t.getUniformLocation(r,s);t.bindVertexArray(t.createVertexArray());const a=s=>{const h=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,h),t.bufferData(t.ARRAY_BUFFER,s,t.DYNAMIC_DRAW),h};a(new Float32Array([-1,-1,1,-1,-1,1,1,1])),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);const o=new Float32Array(e*c),n=(s,h)=>{t.bindBuffer(t.ARRAY_BUFFER,s),[[h,4,0],[h+1,4,16],[h+2,1,32]].forEach(([u,A,b])=>{t.enableVertexAttribArray(u),t.vertexAttribPointer(u,A,t.FLOAT,!1,c*4,b),t.vertexAttribDivisor(u,1)})};this.bA=a(o),this.bB=a(o),n(this.bA,1),n(this.bB,4);const m=new Float32Array(e*3);for(let s=0;s<e*3;s++)m[s]=alea(s,11);a(m),t.enableVertexAttribArray(7),t.vertexAttribPointer(7,3,t.FLOAT,!1,0,0),t.vertexAttribDivisor(7,1),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),this.main=[0,0,1,0],this.teinte=TEINTE.ia}taille(i,e){this.w=i,this.h=e,this.c.width=Math.round(i*this.ratio),this.c.height=Math.round(e*this.ratio),this.gl.viewport(0,0,this.c.width,this.c.height)}charge(i,e){const t=this.gl;i!==this.A&&(t.bindBuffer(t.ARRAY_BUFFER,this.bA),t.bufferSubData(t.ARRAY_BUFFER,0,i),this.A=i),e!==this.B&&(t.bindBuffer(t.ARRAY_BUFFER,this.bB),t.bufferSubData(t.ARRAY_BUFFER,0,e),this.B=e)}vide(){this.gl.clearColor(0,0,0,0),this.gl.clear(this.gl.COLOR_BUFFER_BIT)}dessine(i){const{gl:e,u:t}=this;this.vide(),e.uniform2f(t.V,this.w,this.h),e.uniform1f(t.T,i.temps),e.uniform1f(t.t,i.t),e.uniform1f(t.dA,i.dA),e.uniform1f(t.dB,i.dB),e.uniform1f(t.eA,i.eA),e.uniform1f(t.eB,i.eB),e.uniform1f(t.pA,i.pA),e.uniform1f(t.pB,i.pB),e.uniform1f(t.amp,Math.min(this.w,this.h)*.16),e.uniform1f(t.R,i.R||100),e.uniform4f(t.M,...this.main),e.uniform3f(t.C,...this.teinte),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,this.n)}}export function pose2d(f,i,e,t,l){const r=Math.min(2,devicePixelRatio||1),a=f.getContext("2d");f.width=e*r,f.height=t*r,a.scale(r,r);for(let o=0;o<i.length;o+=c){const n=i[o+2],m=i[o+7];if(n<.35||l===FX.flux&&m>1.5)continue;const s=[i[o+4],i[o+5],i[o+6]];l===FX.flux&&m>.5&&(s[0]*=.612,s[1]*=.769),a.fillStyle=`rgb(${s.map(h=>Math.round(h*255))})`,a.fillRect(i[o]-n/2,i[o+1]-n/2,n,n)}}
