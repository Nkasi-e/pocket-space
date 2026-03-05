import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function GalaxyPortal() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!groupRef.current) return
    groupRef.current.rotation.z += delta * 0.25
  })

  return (
    <group position={[-1.4, 1, -1]} ref={groupRef}>
      {/* Core */}
      <mesh>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial
          color="#e5e7eb"
          emissive="#facc15"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Swirling arms */}
      {Array.from({ length: 3 }).map((_, index) => (
        <mesh
          // eslint-disable-next-line react/no-array-index-key
          key={index}
          rotation={[Math.PI / 2, 0, (index * Math.PI * 2) / 3]}
        >
          <ringGeometry args={[0.4, 0.9, 48, 1, 0, Math.PI * 1.1]} />
          <meshBasicMaterial
            color="#f97316"
            transparent
            opacity={0.35}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  )
}

