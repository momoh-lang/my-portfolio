import{r as l,j as t}from"./index-DY3niFUQ.js";import{u as p,a as M,V as y,C as h,O as j,A as S,b}from"./react-three-fiber.esm-C_Mp2J3w.js";function w(){return{x:0,y:0,sx:0,sy:0}}function z({mouse:e,enabled:r=!0}){return p((a,o)=>{if(!r)return;const u=a.pointer.x*a.viewport.width/80,n=a.pointer.y*a.viewport.height/80;e.x+=(u-e.x)*Math.min(1,o*3),e.y+=(n-e.y)*Math.min(1,o*3),e.sx=a.pointer.x,e.sy=a.pointer.y}),null}function N({mouse:e,scroll:r,reduced:a}){const o=l.useRef(),u=l.useRef(),n=l.useMemo(()=>({uTime:{value:0},uCyan:{value:new h("#79e6da")},uViolet:{value:new h("#b7c4ff")},uScroll:{value:0},uMouse:{value:new y(0,0)}}),[]);return p((s,i)=>{if(!o.current)return;const m=s.clock.elapsedTime;if(n.uTime.value=m,n.uScroll.value=r.current,n.uMouse.value.set(e.sx,e.sy),!a){o.current.rotation.x=m*.08+e.sy*.25,o.current.rotation.y=m*.12+e.sx*.35;const c=1+Math.sin(m*.6)*.02;o.current.scale.setScalar(c)}}),t.jsxs("mesh",{ref:o,position:[2.35,.15,0],children:[t.jsx("icosahedronGeometry",{args:[1.32,8]}),t.jsx("shaderMaterial",{ref:u,uniforms:n,transparent:!0,vertexShader:`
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
        `})]})}function T({mouse:e,reduced:r}){const a=l.useRef(),o=72,u=2.9,n=l.useMemo(()=>Array.from({length:o},(m,c)=>({a:c/o*Math.PI*2,tilt:(Math.random()-.5)*.7,r:u+(Math.random()-.5)*1.2,y:(Math.random()-.5)*1.6,sp:.14+Math.random()*.22,s:.02+Math.random()*.05})),[]),s=l.useRef(),i=l.useMemo(()=>new j,[]);return p(m=>{if(!s.current)return;const c=m.clock.elapsedTime;for(let v=0;v<o;v++){const f=n[v],d=f.a+(r?0:c*f.sp),x=Math.cos(d)*f.r,g=Math.sin(d)*f.r;i.position.set(x,f.y+Math.sin(c*.7+v)*(r?0:.14),g),i.rotation.set(c*.5+v,c*.3,0),i.scale.setScalar(f.s*3),i.updateMatrix(),s.current.setMatrixAt(v,i.matrix)}s.current.instanceMatrix.needsUpdate=!0,a.current&&(a.current.rotation.z=r?.25:Math.sin(c*.12)*.14+e.sx*.08)}),t.jsx("group",{ref:a,rotation:[.35,0,.25],position:[2.35,.15,0],children:t.jsxs("instancedMesh",{ref:s,args:[void 0,void 0,o],children:[t.jsx("tetrahedronGeometry",{args:[1,0]}),t.jsx("meshBasicMaterial",{color:"#a8f4ec",transparent:!0,opacity:.8})]})})}function C({count:e=900}){const r=l.useRef(),{positions:a,seeds:o}=l.useMemo(()=>{const n=new Float32Array(e*3),s=new Float32Array(e);for(let i=0;i<e;i++)n[i*3]=(Math.random()-.5)*26,n[i*3+1]=(Math.random()-.5)*16,n[i*3+2]=(Math.random()-.5)*14-2,s[i]=Math.random();return{positions:n,seeds:s}},[e]),u=l.useMemo(()=>({uTime:{value:0},uSize:{value:26*window.devicePixelRatio}}),[]);return p(n=>{u.uTime.value=n.clock.elapsedTime}),t.jsxs("points",{ref:r,position:[2,0,-2],children:[t.jsxs("bufferGeometry",{children:[t.jsx("bufferAttribute",{attach:"attributes-position",args:[a,3]}),t.jsx("bufferAttribute",{attach:"attributes-aSeed",args:[o,1]})]}),t.jsx("shaderMaterial",{uniforms:u,transparent:!0,depthWrite:!1,blending:S,vertexShader:`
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
            vec3 cyan = vec3(0.475, 0.902, 0.855);
            vec3 violet = vec3(0.718, 0.769, 1.0);
            vec3 col = mix(cyan, violet, vSeed);
            gl_FragColor = vec4(col, d * 0.55);
          }
        `})]})}function V({scroll:e,mouse:r,reduced:a}){const{camera:o}=M();return p((u,n)=>{const s=Math.min(1,n*3),i=e.current,m=a?0:r.sx*.6,c=a?0:r.sy*.4;o.position.x+=(m-o.position.x)*s,o.position.y+=(c+i*.4-o.position.y)*s;const v=6.4-i*1.6;o.position.z+=(v-o.position.z)*s,o.lookAt(2,0,0)}),null}function R({scroll:e,reduced:r}){const a=l.useMemo(w,[]);return t.jsxs(t.Fragment,{children:[t.jsx("color",{attach:"background",args:["#050608"]}),t.jsx("fog",{attach:"fog",args:["#050608",8,22]}),t.jsx(z,{mouse:a,enabled:!r}),t.jsx(V,{scroll:e,mouse:a,reduced:r}),t.jsx(N,{mouse:a,scroll:e,reduced:r}),t.jsx(T,{mouse:a,reduced:r}),t.jsx(C,{count:900}),t.jsx("ambientLight",{intensity:.4})]})}function P({scroll:e,reduced:r}){return t.jsx(b,{dpr:[1,1.75],gl:{antialias:!0,powerPreference:"high-performance",alpha:!1},camera:{position:[0,0,6.4],fov:42},children:t.jsx(R,{scroll:e,reduced:r})})}export{P as default};
