import{r as l,j as a,u as d,a as M,V as y,C as h,O as S,A as j}from"./index-B32mXBWx.js";function b(){return{x:0,y:0,sx:0,sy:0}}function w({mouse:e,enabled:r=!0}){return d((o,t)=>{if(!r)return;const u=o.pointer.x*o.viewport.width/80,n=o.pointer.y*o.viewport.height/80;e.x+=(u-e.x)*Math.min(1,t*3),e.y+=(n-e.y)*Math.min(1,t*3),e.sx=o.pointer.x,e.sy=o.pointer.y}),null}function z({mouse:e,scroll:r,reduced:o}){const t=l.useRef(),u=l.useRef(),n=l.useMemo(()=>({uTime:{value:0},uCyan:{value:new h("#7ce7ff")},uViolet:{value:new h("#a78bfa")},uScroll:{value:0},uMouse:{value:new y(0,0)}}),[]);return d((s,i)=>{if(!t.current)return;const m=s.clock.elapsedTime;if(n.uTime.value=m,n.uScroll.value=r.current,n.uMouse.value.set(e.sx,e.sy),!o){t.current.rotation.x=m*.08+e.sy*.25,t.current.rotation.y=m*.12+e.sx*.35;const c=1+Math.sin(m*.6)*.02;t.current.scale.setScalar(c)}}),a.jsxs("mesh",{ref:t,position:[1.6,.1,0],children:[a.jsx("icosahedronGeometry",{args:[1.55,8]}),a.jsx("shaderMaterial",{ref:u,uniforms:n,transparent:!0,vertexShader:`
          uniform float uTime;
          uniform float uScroll;
          varying vec3 vNormal;
          varying vec3 vView;
          varying float vNoise;
          // cheap trigonometric noise displacement
          float bump(vec3 p, float t) {
            return sin(p.x * 2.1 + t) * sin(p.y * 2.3 + t * 0.8) * sin(p.z * 2.0 + t * 1.2);
          }
          void main() {
            vNormal = normalize(normalMatrix * normal);
            float amp = 0.12 + uScroll * 0.10;
            float d = bump(position, uTime * 0.45) * amp;
            vec3 displaced = position + normal * d;
            vNoise = d;
            vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
            vView = -mv.xyz;
            gl_Position = projectionMatrix * mv;
          }
        `,fragmentShader:`
          uniform vec3 uCyan;
          uniform vec3 uViolet;
          uniform float uScroll;
          uniform vec2 uMouse;
          varying vec3 vNormal;
          varying vec3 vView;
          varying float vNoise;
          void main() {
            vec3 N = normalize(vNormal);
            vec3 V = normalize(vView);
            float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);
            float light = dot(N, normalize(vec3(0.4, 0.7, 0.6))) * 0.5 + 0.5;
            vec3 base = mix(uCyan, uViolet, smoothstep(-0.5, 0.5, N.y + vNoise * 3.0));
            vec3 col = base * (0.16 + light * 0.5) + base * fresnel * 1.35;
            // subtle mouse-lit sheen
            float sheen = pow(max(dot(N, normalize(vec3(uMouse.x, uMouse.y, 0.8))), 0.0), 6.0);
            col += base * sheen * 0.25;
            float alpha = 0.5 + fresnel * 0.5;
            gl_FragColor = vec4(col, alpha);
          }
        `})]})}function N({mouse:e,reduced:r}){const o=l.useRef(),t=72,u=2.9,n=l.useMemo(()=>Array.from({length:t},(m,c)=>({a:c/t*Math.PI*2,tilt:(Math.random()-.5)*.7,r:u+(Math.random()-.5)*1.2,y:(Math.random()-.5)*1.6,sp:.14+Math.random()*.22,s:.02+Math.random()*.05})),[]),s=l.useRef(),i=l.useMemo(()=>new S,[]);return d(m=>{if(!s.current)return;const c=m.clock.elapsedTime;for(let v=0;v<t;v++){const f=n[v],p=f.a+(r?0:c*f.sp),x=Math.cos(p)*f.r,g=Math.sin(p)*f.r;i.position.set(x,f.y+Math.sin(c*.7+v)*(r?0:.14),g),i.rotation.set(c*.5+v,c*.3,0),i.scale.setScalar(f.s*3),i.updateMatrix(),s.current.setMatrixAt(v,i.matrix)}s.current.instanceMatrix.needsUpdate=!0,o.current&&(o.current.rotation.z=r?.25:Math.sin(c*.12)*.14+e.sx*.08)}),a.jsx("group",{ref:o,rotation:[.35,0,.25],position:[1.6,.1,0],children:a.jsxs("instancedMesh",{ref:s,args:[void 0,void 0,t],children:[a.jsx("tetrahedronGeometry",{args:[1,0]}),a.jsx("meshBasicMaterial",{color:"#9ad8ff",transparent:!0,opacity:.85})]})})}function T({count:e=900}){const r=l.useRef(),{positions:o,seeds:t}=l.useMemo(()=>{const n=new Float32Array(e*3),s=new Float32Array(e);for(let i=0;i<e;i++)n[i*3]=(Math.random()-.5)*26,n[i*3+1]=(Math.random()-.5)*16,n[i*3+2]=(Math.random()-.5)*14-2,s[i]=Math.random();return{positions:n,seeds:s}},[e]),u=l.useMemo(()=>({uTime:{value:0},uSize:{value:26*window.devicePixelRatio}}),[]);return d(n=>{u.uTime.value=n.clock.elapsedTime}),a.jsxs("points",{ref:r,position:[2,0,-2],children:[a.jsxs("bufferGeometry",{children:[a.jsx("bufferAttribute",{attach:"attributes-position",args:[o,3]}),a.jsx("bufferAttribute",{attach:"attributes-aSeed",args:[t,1]})]}),a.jsx("shaderMaterial",{uniforms:u,transparent:!0,depthWrite:!1,blending:j,vertexShader:`
          uniform float uTime;
          uniform float uSize;
          attribute float aSeed;
          varying float vSeed;
          void main() {
            vSeed = aSeed;
            vec3 p = position;
            p.y += sin(uTime * 0.25 + aSeed * 20.0) * 0.5;
            p.x += cos(uTime * 0.18 + aSeed * 14.0) * 0.4;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_PointSize = uSize * aSeed / -mv.z;
            gl_Position = projectionMatrix * mv;
          }
        `,fragmentShader:`
          varying float vSeed;
          void main() {
            vec2 c = gl_PointCoord - 0.5;
            float d = 1.0 - smoothstep(0.0, 0.5, length(c));
            vec3 cyan = vec3(0.486, 0.906, 1.0);
            vec3 violet = vec3(0.655, 0.545, 0.98);
            vec3 col = mix(cyan, violet, vSeed);
            gl_FragColor = vec4(col, d * 0.55);
          }
        `})]})}function V({scroll:e,mouse:r,reduced:o}){const{camera:t}=M();return d((u,n)=>{const s=Math.min(1,n*3),i=e.current,m=o?0:r.sx*.6,c=o?0:r.sy*.4;t.position.x+=(m-t.position.x)*s,t.position.y+=(c+i*.4-t.position.y)*s;const v=6.4-i*1.6;t.position.z+=(v-t.position.z)*s,t.lookAt(1.2,0,0)}),null}function R({scroll:e,reduced:r}){const o=l.useMemo(b,[]);return a.jsxs(a.Fragment,{children:[a.jsx("color",{attach:"background",args:["#050608"]}),a.jsx("fog",{attach:"fog",args:["#050608",8,22]}),a.jsx(w,{mouse:o,enabled:!r}),a.jsx(V,{scroll:e,mouse:o,reduced:r}),a.jsx(z,{mouse:o,scroll:e,reduced:r}),a.jsx(N,{mouse:o,reduced:r}),a.jsx(T,{count:900}),a.jsx("ambientLight",{intensity:.4})]})}export{w as MouseRig,b as createMouse,R as default};
