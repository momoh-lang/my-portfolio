import React, { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/* ---------------------------------------------------------------
   Mouse — smoothed pointer in normalized device coordinates (-1..1)
   --------------------------------------------------------------- */
export function createMouse() {
  return { x: 0, y: 0, sx: 0, sy: 0 }
}

export function MouseRig({ mouse, enabled = true }) {
  useFrame((state, delta) => {
    if (!enabled) return
    const tX = (state.pointer.x * state.viewport.width) / 80
    const tY = (state.pointer.y * state.viewport.height) / 80
    mouse.x += (tX - mouse.x) * Math.min(1, delta * 3)
    mouse.y += (tY - mouse.y) * Math.min(1, delta * 3)
    mouse.sx = state.pointer.x
    mouse.sy = state.pointer.y
  })
  return null
}

/* ---------------------------------------------------------------
   Core — crystalline icosahedron with fresnel-ish gradient shading
   --------------------------------------------------------------- */
function Core({ mouse, scroll, reduced }) {
  const mesh = useRef()
  const mat = useRef()

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uCyan: { value: new THREE.Color('#79e6da') },
      uViolet: { value: new THREE.Color('#b7c4ff') },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) }
    }),
    []
  )

  useFrame((state, delta) => {
    if (!mesh.current) return
    const t = state.clock.elapsedTime
    uniforms.uTime.value = t
    uniforms.uScroll.value = scroll.current
    uniforms.uMouse.value.set(mouse.sx, mouse.sy)
    if (!reduced) {
      mesh.current.rotation.x = t * 0.08 + mouse.sy * 0.25
      mesh.current.rotation.y = t * 0.12 + mouse.sx * 0.35
      const breathe = 1 + Math.sin(t * 0.6) * 0.02
      mesh.current.scale.setScalar(breathe)
    }
  })

  return (
    <mesh ref={mesh} position={[2.35, 0.15, 0]}>
      <icosahedronGeometry args={[1.32, 8]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        transparent
        vertexShader={/* glsl */ `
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
        `}
        fragmentShader={/* glsl */ `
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
        `}
      />
    </mesh>
  )
}

/* ---------------------------------------------------------------
   Orbit ring — instanced tetrahedra circling the core
   --------------------------------------------------------------- */
function OrbitRing({ mouse, reduced }) {
  const group = useRef()
  const COUNT = 72
  const RADIUS = 2.9
  const seeds = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => ({
        a: (i / COUNT) * Math.PI * 2,
        tilt: (Math.random() - 0.5) * 0.7,
        r: RADIUS + (Math.random() - 0.5) * 1.2,
        y: (Math.random() - 0.5) * 1.6,
        sp: 0.14 + Math.random() * 0.22,
        s: 0.02 + Math.random() * 0.05
      })),
    []
  )
  const mesh = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((state) => {
    if (!mesh.current) return
    const t = state.clock.elapsedTime
    for (let i = 0; i < COUNT; i++) {
      const s = seeds[i]
      const a = s.a + (reduced ? 0 : t * s.sp)
      const x = Math.cos(a) * s.r
      const z = Math.sin(a) * s.r
      dummy.position.set(x, s.y + Math.sin(t * 0.7 + i) * (reduced ? 0 : 0.14), z)
      dummy.rotation.set(t * 0.5 + i, t * 0.3, 0)
      dummy.scale.setScalar(s.s * 3)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    }
    mesh.current.instanceMatrix.needsUpdate = true
    if (group.current) {
      group.current.rotation.z = reduced ? 0.25 : Math.sin(t * 0.12) * 0.14 + mouse.sx * 0.08
    }
  })

  return (
    <group ref={group} rotation={[0.35, 0, 0.25]} position={[2.35, 0.15, 0]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]}>
        <tetrahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#a8f4ec" transparent opacity={0.8} />
      </instancedMesh>
    </group>
  )
}

/* ---------------------------------------------------------------
   Dust — GPU shader particle field (soft additive points)
   --------------------------------------------------------------- */
function Dust({ count = 900 }) {
  const points = useRef()
  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const seeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2
      seeds[i] = Math.random()
    }
    return { positions, seeds }
  }, [count])

  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uSize: { value: 26 * window.devicePixelRatio } }),
    []
  )

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime
  })

  return (
    <points ref={points} position={[2, 0, -2]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader={/* glsl */ `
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
        `}
        fragmentShader={/* glsl */ `
          varying float vSeed;
          void main() {
            vec2 c = gl_PointCoord - 0.5;
            float d = 1.0 - smoothstep(0.0, 0.5, length(c));
            vec3 cyan = vec3(0.475, 0.902, 0.855);
            vec3 violet = vec3(0.718, 0.769, 1.0);
            vec3 col = mix(cyan, violet, vSeed);
            gl_FragColor = vec4(col, d * 0.55);
          }
        `}
      />
    </points>
  )
}

/* ---------------------------------------------------------------
   CameraRig — cinematic dolly responding to scroll + pointer
   --------------------------------------------------------------- */
function CameraRig({ scroll, mouse, reduced }) {
  const { camera } = useThree()
  useFrame((_, delta) => {
    const k = Math.min(1, delta * 3)
    const s = scroll.current
    const targetX = reduced ? 0 : mouse.sx * 0.6
    const targetY = reduced ? 0 : mouse.sy * 0.4
    camera.position.x += (targetX - camera.position.x) * k
    camera.position.y += (targetY + s * 0.4 - camera.position.y) * k
    const targetZ = 6.4 - s * 1.6
    camera.position.z += (targetZ - camera.position.z) * k
    camera.lookAt(2.0, 0, 0)
  })
  return null
}

/* ---------------------------------------------------------------
   HeroScene — composition root (fog, lights for any standard mats)
   --------------------------------------------------------------- */
export default function HeroScene({ scroll, reduced }) {
  const mouse = useMemo(createMouse, [])
  return (
    <>
      <color attach="background" args={['#050608']} />
      <fog attach="fog" args={['#050608', 8, 22]} />
      <MouseRig mouse={mouse} enabled={!reduced} />
      <CameraRig scroll={scroll} mouse={mouse} reduced={reduced} />
      <Core mouse={mouse} scroll={scroll} reduced={reduced} />
      <OrbitRing mouse={mouse} reduced={reduced} />
      <Dust count={900} />
      <ambientLight intensity={0.4} />
    </>
  )
}
