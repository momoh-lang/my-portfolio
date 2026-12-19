import{j as e,r as s}from"./index-Dbo7hJ2_.js";import{b as x,C as h,u as m,A as f,O as g,V as y,L as M}from"./react-three-fiber.esm-Drz96c-7.js";function j(){return s.useMemo(()=>{const r=[[.015,.98],[.1,.84],[.23,.67],[.38,.46],[.52,.22],[.62,-.02],[.67,-.26],[.63,-.5],[.48,-.72],[.26,-.86],[.02,-.9]].map(([t,o])=>new y(t,o));return new M(r,72)},[])}const w=`
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;
  void main() {
    vec3 p = position;
    // gentle wobble so the surface feels liquid
    p.x += sin(p.y * 5.0 + uTime * 1.1) * 0.012;
    p.z += cos(p.y * 4.0 + uTime * 0.9) * 0.012;
    vec4 world = modelMatrix * vec4(p, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = cameraPosition - world.xyz;
    vPos = p;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,A=`
  uniform float uTime;
  uniform float uActive;
  uniform vec3 uAqua;
  uniform vec3 uDeep;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;
  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vView);
    float fres = pow(1.0 - max(dot(N, V), 0.0), 2.2);
    float light = max(dot(N, normalize(vec3(-0.4, 0.8, 0.6))), 0.0);
    float inner = 0.5 + 0.5 * sin(vPos.y * 3.0 - uTime * (0.8 + uActive * 0.6));
    vec3 col = mix(uDeep, uAqua, 0.25 + light * 0.45 + inner * 0.12);
    col += uAqua * fres * 0.95;
    vec3 H = normalize(V + normalize(vec3(0.6, 1.0, 0.7)));
    float spec = pow(max(dot(N, H), 0.0), 70.0);
    col += vec3(1.0) * spec * (0.75 + uActive * 0.35);
    float alpha = 0.42 + fres * 0.5;
    gl_FragColor = vec4(col, alpha);
  }
`;function b({active:r,reduced:t}){const o=j(),i=s.useRef(),a=s.useMemo(()=>({uTime:{value:0},uActive:{value:0},uAqua:{value:new h("#8ff0e4")},uDeep:{value:new h("#3f73c9")}}),[]);return m(c=>{if(a.uTime.value=c.clock.elapsedTime,a.uActive.value+=((r?1:0)-a.uActive.value)*.06,!i.current)return;const l=c.clock.elapsedTime;t?i.current.rotation.y=.35:(i.current.position.y=Math.sin(l*.7)*.055,i.current.rotation.y=Math.sin(l*.35)*.28+c.pointer.x*.16,i.current.rotation.z=Math.sin(l*.45)*.03)}),e.jsxs("group",{ref:i,children:[e.jsx("mesh",{geometry:o,renderOrder:2,children:e.jsx("shaderMaterial",{uniforms:a,transparent:!0,depthWrite:!1,vertexShader:w,fragmentShader:A})}),e.jsxs("mesh",{position:[0,-.05,0],children:[e.jsx("sphereGeometry",{args:[.34,32,32]}),e.jsx("meshBasicMaterial",{color:"#c9fff8",transparent:!0,opacity:.5,blending:f,depthWrite:!1})]}),e.jsx("pointLight",{position:[0,0,0],color:"#9ffcf0",intensity:2.4,distance:4})]})}function z({active:r,reduced:t}){const o=s.useRef(),i=78,a=s.useMemo(()=>new g,[]),c=s.useMemo(()=>Array.from({length:i},()=>({radius:.78+Math.random()*.62,speed:(.08+Math.random()*.22)*(Math.random()>.5?1:-1),phase:Math.random()*Math.PI*2,y:(Math.random()-.5)*1.7,size:.006+Math.random()*.012})),[]);return m(l=>{if(!o.current)return;const p=l.clock.elapsedTime,v=r?1.5:1;for(let u=0;u<i;u++){const n=c[u],d=n.phase+(t?0:p*n.speed*v);a.position.set(Math.cos(d)*n.radius,n.y+Math.sin(p*.5+n.phase)*.09,Math.sin(d)*n.radius),a.scale.setScalar(n.size*(r?1.35:1)),a.updateMatrix(),o.current.setMatrixAt(u,a.matrix)}o.current.instanceMatrix.needsUpdate=!0}),e.jsxs("instancedMesh",{ref:o,args:[void 0,void 0,i],renderOrder:3,children:[e.jsx("sphereGeometry",{args:[1,8,8]}),e.jsx("meshBasicMaterial",{color:"#d8fffb",transparent:!0,opacity:.75,blending:f,depthWrite:!1})]})}function T({reduced:r}){const t=s.useRef(),o=s.useRef();return m(i=>{if(r)return;const a=i.clock.elapsedTime;t.current&&(t.current.rotation.z=a*.06),o.current&&(o.current.rotation.z=-a*.045)}),e.jsxs("group",{position:[0,-.06,0],children:[e.jsxs("mesh",{ref:t,rotation:[1.32,.2,0],children:[e.jsx("torusGeometry",{args:[.86,.0018,3,128]}),e.jsx("meshBasicMaterial",{color:"#b7fff4",transparent:!0,opacity:.35})]}),e.jsxs("mesh",{ref:o,rotation:[1.1,-.35,.4],children:[e.jsx("torusGeometry",{args:[1.06,.0014,3,128]}),e.jsx("meshBasicMaterial",{color:"#a9c4ff",transparent:!0,opacity:.22})]})]})}function P(){const r=s.useRef();return m(t=>{r.current&&(r.current.opacity=.22+Math.sin(t.clock.elapsedTime*.7)*.05)}),e.jsxs("mesh",{position:[0,-1.02,0],rotation:[-Math.PI/2,0,0],children:[e.jsx("circleGeometry",{args:[.95,48]}),e.jsx("meshBasicMaterial",{ref:r,color:"#79e6da",transparent:!0,opacity:.22,blending:f,depthWrite:!1})]})}function N({active:r=!1,reduced:t=!1}){return e.jsxs(x,{dpr:[1,1.75],gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},camera:{position:[0,.08,3.4],fov:38},style:{width:"100%",height:"100%"},"aria-hidden":"true",children:[e.jsx("ambientLight",{intensity:.5}),e.jsx("directionalLight",{position:[2,3,2],intensity:.8,color:"#ffffff"}),e.jsx(b,{active:r,reduced:t}),e.jsx(z,{active:r,reduced:t}),e.jsx(T,{reduced:t}),e.jsx(P,{})]})}export{N as default};
