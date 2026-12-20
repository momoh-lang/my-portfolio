import React, { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * The water-drop character: a glass drop of water with a living face.
 * Keep the teardrop silhouette. The eyes, brows and mouth sit inside the
 * glass, so the drop looks like a small creature rather than a planet.
 *
 * `talk` is a mutable ref from Story:
 *   { speaking: boolean, pulse: number (0..1, decays), line: number }
 * The mouth is driven by it, so speech and face stay in step.
 */

function useDropGeometry() {
  return useMemo(() => {
    const profile = [
      [0.015, 0.98],
      [0.1, 0.84],
      [0.23, 0.67],
      [0.38, 0.46],
      [0.52, 0.22],
      [0.62, -0.02],
      [0.67, -0.26],
      [0.63, -0.5],
      [0.48, -0.72],
      [0.26, -0.86],
      [0.02, -0.9]
    ].map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(profile, 72)
  }, [])
}

const dropVertex = /* glsl */ `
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
`

const dropFragment = /* glsl */ `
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
    float alpha = 0.34 + fres * 0.5;
    gl_FragColor = vec4(col, alpha);
  }
`

function Eye({ side, groupRef, irisRef, look }) {
  return (
    <group ref={groupRef} position={[side * 0.185, 0.06, 0.02]}>
      {/* sclera: a soft glass bead */}
      <mesh scale={[0.112, 0.138, 0.05]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#eafffb" emissive="#a9f7ec" emissiveIntensity={0.5} roughness={0.2} metalness={0} />
      </mesh>
      {/* iris + pupil, moved by the pointer */}
      <group ref={irisRef} position={[0, 0, 0.045]}>
        <mesh scale={[0.05, 0.058, 0.028]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial color="#073039" />
        </mesh>
        <mesh position={[0.014, 0.018, 0.028]} scale={0.012}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>
      {/* a small upper lid line keeps the blink readable */}
      <mesh position={[0, 0.105, 0.018]} rotation={[0, 0, 0]} scale={[0.1, 0.008, 0.012]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#bff7ef" transparent opacity={0.55} />
      </mesh>
    </group>
  )
}

function Drop({ active, reduced, talk, pointer }) {
  const geometry = useDropGeometry()
  const head = useRef()
  const eyeL = useRef()
  const eyeR = useRef()
  const irisL = useRef()
  const irisR = useRef()
  const browL = useRef()
  const browR = useRef()
  const mouth = useRef()
  const glow = useRef()

  const state = useRef({
    mouth: 0,
    lookX: 0,
    lookY: 0,
    blinkAt: 1.6,
    blinkStart: -1,
    nod: 0,
    lastLine: -1
  })

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uActive: { value: 0 },
      uAqua: { value: new THREE.Color('#8ff0e4') },
      uDeep: { value: new THREE.Color('#3f73c9') }
    }),
    []
  )

  useFrame((s, delta) => {
    const t = s.clock.elapsedTime
    const d = Math.min(delta, 0.05)
    const speech = talk?.current || {}
    uniforms.uTime.value = t
    uniforms.uActive.value += ((active ? 1 : 0) - uniforms.uActive.value) * 0.06
    const st = state.current
    if (!head.current) return

    /* --- look: canvas pointer first, page pointer second ---------- */
    const px = pointer.current?.x ?? s.pointer.x
    const py = pointer.current?.y ?? s.pointer.y
    const targetX = THREE.MathUtils.clamp(px, -1, 1)
    const targetY = THREE.MathUtils.clamp(py, -1, 1)
    st.lookX += (targetX - st.lookX) * Math.min(1, d * 3.4)
    st.lookY += (targetY - st.lookY) * Math.min(1, d * 3.4)

    /* --- body: breath, bob, lean, nod ----------------------------- */
    const breathe = reduced ? 1 : 1 + Math.sin(t * 1.55) * 0.008
    const speaking = !!speech.speaking
    const pulse = Number.isFinite(speech.pulse) ? speech.pulse : 0
    if (speech.line !== st.lastLine) {
      st.lastLine = speech.line
      st.nod = 1
    }
    st.nod = Math.max(0, st.nod - d * 1.6)
    const nodEase = Math.sin(st.nod * Math.PI)

    head.current.position.y = (reduced ? 0 : Math.sin(t * 0.7) * 0.05) - nodEase * 0.035
    head.current.rotation.y = (reduced ? 0 : Math.sin(t * 0.35) * 0.16) + st.lookX * 0.2
    head.current.rotation.x = -st.lookY * 0.1 + nodEase * 0.06
    head.current.rotation.z = (reduced ? 0 : Math.sin(t * 0.45) * 0.025) + st.lookX * 0.03
    head.current.scale.set(1 / Math.sqrt(breathe), breathe, 1 / Math.sqrt(breathe))

    /* --- blink ---------------------------------------------------- */
    if (t > st.blinkAt) {
      st.blinkStart = t
      st.blinkAt = t + 2.2 + Math.random() * 3.6
    }
    let lid = 1
    if (st.blinkStart >= 0) {
      const p = (t - st.blinkStart) / 0.17
      if (p >= 1) st.blinkStart = -1
      else lid = 1 - Math.sin(p * Math.PI)
    }
    const lidScale = Math.max(0.06, lid)
    if (eyeL.current) eyeL.current.scale.y = lidScale
    if (eyeR.current) eyeR.current.scale.y = lidScale

    /* --- eyes follow the visitor --------------------------------- */
    const ex = st.lookX * 0.03
    const ey = -st.lookY * 0.024
    if (irisL.current) irisL.current.position.set(ex, ey, 0.045)
    if (irisR.current) irisR.current.position.set(ex, ey, 0.045)

    /* --- mouth: driven by speech pulses -------------------------- */
    const syllable = speaking ? 0.5 + 0.5 * Math.sin(t * 10.5 + Math.sin(t * 2.3) * 2) : 0
    const target = speaking ? 0.12 + syllable * (0.5 + 0.5 * pulse) * 0.95 : 0.02
    st.mouth += (target - st.mouth) * Math.min(1, d * (speaking ? 18 : 10))
    if (mouth.current) {
      mouth.current.scale.set(0.1, 0.02 + st.mouth * 0.075, 0.02)
      mouth.current.position.y = -0.17 - st.mouth * 0.012
    }

    /* --- brows: lift with the voice, settle when quiet ----------- */
    const browLift = (speaking ? 0.012 + st.mouth * 0.03 : 0) + Math.sin(t * 0.9) * 0.004
    if (browL.current) browL.current.position.y = 0.255 + browLift
    if (browR.current) browR.current.position.y = 0.255 + browLift

    /* --- inner glow breathes with the voice ----------------------- */
    if (glow.current) glow.current.material.opacity = 0.22 + st.mouth * 0.12
  })

  return (
    <group ref={head}>
      <mesh geometry={geometry} renderOrder={4}>
        <shaderMaterial
          uniforms={uniforms}
          transparent
          depthWrite={false}
          vertexShader={dropVertex}
          fragmentShader={dropFragment}
        />
      </mesh>

      {/* soft light inside the drop, not a second sphere */}
      <mesh ref={glow} position={[0, -0.06, 0]} scale={0.24} renderOrder={0}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color="#c9fff8" transparent opacity={0.24} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* face inside the glass */}
      <group position={[0, 0.04, 0.44]}>
        <Eye side={-1} groupRef={eyeL} irisRef={irisL} />
        <Eye side={1} groupRef={eyeR} irisRef={irisR} />

        <mesh ref={browL} position={[-0.185, 0.255, 0.03]} rotation={[0, 0, 0.14]} scale={[0.095, 0.011, 0.012]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#c9fff8" transparent opacity={0.8} />
        </mesh>
        <mesh ref={browR} position={[0.185, 0.255, 0.03]} rotation={[0, 0, -0.14]} scale={[0.095, 0.011, 0.012]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#c9fff8" transparent opacity={0.8} />
        </mesh>

        <group ref={mouth} position={[0, -0.17, 0.03]} scale={[0.1, 0.02, 0.02]}>
          <mesh position={[0, 0, -0.01]}>
            <circleGeometry args={[1.04, 32]} />
            <meshBasicMaterial color="#062830" />
          </mesh>
          <mesh>
            <torusGeometry args={[1, 0.22, 8, 36]} />
            <meshBasicMaterial color="#cbfff8" transparent opacity={0.9} />
          </mesh>
        </group>
      </group>

      <pointLight position={[0, 0, 0.3]} color="#9ffcf0" intensity={2.1} distance={4} />
    </group>
  )
}

function OrbitingParticles({ active, reduced }) {
  const mesh = useRef()
  const COUNT = 62
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const seeds = useMemo(
    () =>
      Array.from({ length: COUNT }, () => ({
        radius: 0.86 + Math.random() * 0.5,
        speed: (0.08 + Math.random() * 0.22) * (Math.random() > 0.5 ? 1 : -1),
        phase: Math.random() * Math.PI * 2,
        y: (Math.random() - 0.5) * 1.6,
        size: 0.006 + Math.random() * 0.011
      })),
    []
  )

  useFrame((state) => {
    if (!mesh.current) return
    const t = state.clock.elapsedTime
    const boost = active ? 1.5 : 1
    for (let i = 0; i < COUNT; i++) {
      const s = seeds[i]
      const a = s.phase + (reduced ? 0 : t * s.speed * boost)
      dummy.position.set(Math.cos(a) * s.radius, s.y + Math.sin(t * 0.5 + s.phase) * 0.09, Math.sin(a) * s.radius)
      dummy.scale.setScalar(s.size * (active ? 1.3 : 1))
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    }
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]} renderOrder={5}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#d8fffb" transparent opacity={0.7} blending={THREE.AdditiveBlending} depthWrite={false} />
    </instancedMesh>
  )
}

function GroundGlow() {
  const mat = useRef()
  useFrame((state) => {
    if (mat.current) mat.current.opacity = 0.14 + Math.sin(state.clock.elapsedTime * 0.7) * 0.04
  })
  return (
    <mesh position={[0, -1.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.95, 48]} />
      <meshBasicMaterial ref={mat} color="#79e6da" transparent opacity={0.2} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  )
}

export default function RainDropScene({ active = false, reduced = false, talk, speaking = false }) {
  const pointer = useRef({ x: 0, y: 0 })

  /* Look follows the visitor across the whole page, not only the canvas */
  useEffect(() => {
    if (typeof window === 'undefined') return
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0.1, 3.3], fov: 38 }}
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[2, 3, 2]} intensity={0.85} color="#ffffff" />
      <directionalLight position={[-2, 1, 1.5]} intensity={0.35} color="#b7c4ff" />
      <Drop active={active || speaking} reduced={reduced} talk={talk} pointer={pointer} />
      <OrbitingParticles active={active} reduced={reduced} />
      <GroundGlow />
    </Canvas>
  )
}
