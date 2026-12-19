import React from 'react'
import { Canvas } from '@react-three/fiber'
import HeroScene from './HeroScene.jsx'

/** Own chunk: three.js only loads when the hero mounts (never on a failed WebGL check). */
export default function HeroCanvas({ scroll, reduced }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      camera={{ position: [0, 0, 6.4], fov: 42 }}
    >
      <HeroScene scroll={scroll} reduced={reduced} />
    </Canvas>
  )
}
