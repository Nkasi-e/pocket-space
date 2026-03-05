import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const SCALE = 1.55

export function LaunchPad() {
  const rocketRef = useRef<THREE.Group>(null)
  const glowRef = useRef<THREE.Mesh>(null)
  const smokeRefs = useRef<(THREE.Mesh | null)[]>([null, null, null])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    if (rocketRef.current) {
      rocketRef.current.position.y = 0.28 * SCALE + Math.sin(t * 1.4) * 0.08
      rocketRef.current.rotation.x = Math.sin(t * 0.8) * 0.04
      rocketRef.current.rotation.z = Math.cos(t * 0.7) * 0.04
    }

    if (glowRef.current) {
      const s = 0.9 + Math.sin(t * 3) * 0.18
      glowRef.current.scale.set(s, s, s)
    }

    smokeRefs.current.forEach((mesh, i) => {
      if (!mesh) return
      const phase = (t * 1.2 + i * 2.1) % 4
      const rise = phase * 0.4
      const expand = 0.5 + phase * 0.35
      const fade = Math.max(0, 1 - phase / 3.2)
      mesh.position.y = -0.15 * SCALE - rise
      mesh.scale.set(expand, 0.6 + rise * 0.5, expand)
      const mat = mesh.material as THREE.MeshBasicMaterial
      if (mat.opacity !== undefined) mat.opacity = 0.5 * fade
    })
  })

  return (
    <group position={[-1.4, 0.6, -1]} scale={SCALE}>
      {/* Pad */}
      <mesh rotation-x={-Math.PI / 2}>
        <cylinderGeometry args={[0.6, 0.6, 0.12, 24]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>

      {/* Engine glow */}
      <mesh ref={glowRef} position={[0, 0.06, 0]}>
        <circleGeometry args={[0.32, 24]} />
        <meshBasicMaterial
          color="#f97316"
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Smoke plumes */}
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            smokeRefs.current[i] = el
          }}
          position={[(i - 1) * 0.1, -0.15, 0]}
          rotation-x={Math.PI / 2}
        >
          <coneGeometry args={[0.28, 0.65, 20]} />
          <meshBasicMaterial
            color="#cbd5e1"
            transparent
            opacity={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {/* Rocket */}
      <group ref={rocketRef} position={[0, 0.18, 0]}>
        <mesh>
          <cylinderGeometry args={[0.12, 0.16, 0.6, 24]} />
          <meshStandardMaterial color="#e5e7eb" metalness={0.3} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.38, 0]}>
          <coneGeometry args={[0.16, 0.28, 24]} />
          <meshStandardMaterial color="#38bdf8" />
        </mesh>
        {/* Fins */}
        <mesh position={[0, -0.18, 0.12]} rotation-x={Math.PI / 2}>
          <boxGeometry args={[0.02, 0.22, 0.16]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0.12, -0.18, 0]} rotation-z={Math.PI / 2}>
          <boxGeometry args={[0.02, 0.22, 0.16]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0, -0.18, -0.12]} rotation-x={-Math.PI / 2}>
          <boxGeometry args={[0.02, 0.22, 0.16]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
      </group>
    </group>
  )
}
