import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PLANETS = [
  { radius: 0.3, orbit: 1.1, speed: 0.8, color: '#fde68a' }, // Mercury / Venus blend
  { radius: 0.34, orbit: 1.7, speed: 0.6, color: '#60a5fa' }, // Earth-ish
  { radius: 0.28, orbit: 2.3, speed: 0.5, color: '#f97316' }, // Mars-ish
  { radius: 0.55, orbit: 3.2, speed: 0.35, color: '#facc15' }, // Gas giant
]

export function OrbitingPlanets() {
  const sunRef = useRef<THREE.Mesh>(null)
  const planetsRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    if (sunRef.current) {
      sunRef.current.rotation.y += 0.15
    }

    if (planetsRef.current) {
      planetsRef.current.children.forEach((child, index) => {
        const config = PLANETS[index]
        const angle = t * config.speed + index

        child.position.set(
          Math.cos(angle) * config.orbit,
          0.2 + Math.sin(t * 0.8 + index) * 0.05,
          Math.sin(angle) * config.orbit,
        )
        child.rotation.y += 0.4
      })
    }
  })

  return (
    <group position={[-1.2, 0.9, -1]}>
      {/* Sun */}
      <mesh ref={sunRef}>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={0.9}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Orbits as thin glowing rings */}
      {PLANETS.map((planet) => (
        <mesh key={planet.orbit} rotation-x={Math.PI / 2}>
          <ringGeometry
            args={[planet.orbit - 0.01, planet.orbit + 0.01, 64]}
          />
          <meshBasicMaterial
            color="#e5e7eb"
            transparent
            opacity={0.2}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {/* Planets */}
      <group ref={planetsRef}>
        {PLANETS.map((planet, index) => (
          <mesh key={planet.color + index}>
            <sphereGeometry args={[planet.radius, 24, 24]} />
            <meshStandardMaterial
              color={planet.color}
              roughness={0.4}
              metalness={0.2}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

