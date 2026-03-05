import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const SATELLITES = 7

export function OrbitingHalo() {
  const haloRef = useRef<THREE.Group>(null)
  const satellitesRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (haloRef.current) {
      haloRef.current.rotation.y += delta * 0.16
      haloRef.current.rotation.z =
        Math.sin(state.clock.getElapsedTime() * 0.22) * 0.08
    }

    if (satellitesRef.current) {
      satellitesRef.current.children.forEach((child, i) => {
        const t = state.clock.getElapsedTime() * (0.35 + i * 0.02)
        const radius = 4.8 + (i % 2) * 1.2

        child.position.x = Math.cos(t + i) * radius
        child.position.z = Math.sin(t + i) * radius
        child.position.y = Math.sin(t * 1.8 + i) * 0.5
      })
    }
  })

  return (
    <group position={[12, 8, -20]}>
      <group ref={haloRef}>
        <mesh rotation-x={Math.PI / 2}>
          <torusGeometry args={[5.8, 0.08, 32, 180]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#8b5cf6"
            emissiveIntensity={0.6}
            transparent
            opacity={0.65}
          />
        </mesh>
        <mesh rotation={[Math.PI / 3.2, 0.4, 0.2]}>
          <torusGeometry args={[4.2, 0.06, 28, 160]} />
          <meshStandardMaterial
            color="#67e8f9"
            emissive="#22d3ee"
            emissiveIntensity={0.5}
            transparent
            opacity={0.52}
          />
        </mesh>
      </group>

      <group ref={satellitesRef}>
        {Array.from({ length: SATELLITES }).map((_, i) => (
          <mesh key={i}>
            <icosahedronGeometry args={[0.16 + (i % 3) * 0.03, 0]} />
            <meshStandardMaterial
              color="#f8fafc"
              emissive="#ffffff"
              emissiveIntensity={0.75}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

