import React, { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * The water-drop character: a small, magical drop of water made of glass,
 * light and orbiting particles. It is a character, not a planet — keep the
 * silhouette teardrop-shaped and the scene small and intimate.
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
    float alpha = 0.42 + fres * 0.5;
    gl_FragColor = vec4(col, alpha);
  }
`

function Drop({ active, reduced }) {
  const geometry = useDropGeometry()
  const group = useRef()
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uActive: { value: 0 },
      uAqua: { value: new THREE.Color('#8ff0e4') },
      uDeep: { value: new THREE.Color('#3f73c9') }
    }),
    []
  )

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime
    uniforms.uActive.value += ((active ? 1 : 0) - uniforms.uActive.value) * 0.06
    if (!group.current) return
    const t = state.clock.elapsedTime
    if (!reduced) {
      group.current.position.y = Math.sin(t * 0.7) * 0.055
      group.current.rotation.y = Math.sin(t * 0.35) * 0.28 + state.pointer.x * 0.16
      group.current.rotation.z = Math.sin(t * 0.45) * 0.03
    } else {
      group.current.rotation.y = 0.35
    }
  })

  return (
    <group ref={group}>
      <mesh geometry={geometry} renderOrder={2}>
        <shaderMaterial
          uniforms={uniforms}
          transparent
          depthWrite={false}
          vertexShader={dropVertex}
          fragmentShader={dropFragment}
        />
      </mesh>

      {/* liquid nucleus */}
      <mesh position={[0, -0.05, 0]}>
        <sphereGeometry args={[0.34, 32, 32]} />
        <meshBasicMaterial color="#c9fff8" transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* core light source inside the drop */}
      <pointLight position={[0, 0, 0]} color="#9ffcf0" intensity={2.4} distance={4} />
    </group>
  )
}

function OrbitingParticles({ active, reduced }) {
  const mesh = useRef()
  const COUNT = 78
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const seeds = useMemo(
    () =>
      Array.from({ length: COUNT }, () => ({
        radius: 0.78 + Math.random() * 0.62,
        speed: (0.08 + Math.random() * 0.22) * (Math.random() > 0.5 ? 1 : -1),
        phase: Math.random() * Math.PI * 2,
        y: (Math.random() - 0.5) * 1.7,
        size: 0.006 + Math.random() * 0.012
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
      dummy.scale.setScalar(s.size * (active ? 1.35 : 1))
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    }
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]} renderOrder={3}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#d8fffb" transparent opacity={0.75} blending={THREE.AdditiveBlending} depthWrite={false} />
    </instancedMesh>
  )
}

function OrbitRings({ reduced }) {
  const ringA = useRef()
  const ringB = useRef()
  useFrame((state) => {
    if (reduced) return
    const t = state.clock.elapsedTime
    if (ringA.current) ringA.current.rotation.z = t * 0.06
    if (ringB.current) ringB.current.rotation.z = -t * 0.045
  })
  return (
    <group position={[0, -0.06, 0]}>
      <mesh ref={ringA} rotation={[1.32, 0.2, 0]}>
        <torusGeometry args={[0.86, 0.0018, 3, 128]} />
        <meshBasicMaterial color="#b7fff4" transparent opacity={0.35} />
      </mesh>
      <mesh ref={ringB} rotation={[1.1, -0.35, 0.4]}>
        <torusGeometry args={[1.06, 0.0014, 3, 128]} />
        <meshBasicMaterial color="#a9c4ff" transparent opacity={0.22} />
      </mesh>
    </group>
  )
}

function GroundGlow() {
  const mat = useRef()
  useFrame((state) => {
    if (mat.current) mat.current.opacity = 0.22 + Math.sin(state.clock.elapsedTime * 0.7) * 0.05
  })
  return (
    <mesh position={[0, -1.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.95, 48]} />
      <meshBasicMaterial ref={mat} color="#79e6da" transparent opacity={0.22} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  )
}

export default function RainDropScene({ active = false, reduced = false }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0.08, 3.4], fov: 38 }}
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 3, 2]} intensity={0.8} color="#ffffff" />
      <Drop active={active} reduced={reduced} />
      <OrbitingParticles active={active} reduced={reduced} />
      <OrbitRings reduced={reduced} />
      <GroundGlow />
    </Canvas>
  )
}
