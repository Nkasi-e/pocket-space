import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_COUNT = 80
const STAR_COUNT = 1400

export function Background() {
  const meshRef = useRef<THREE.InstancedMesh>(null)

  const { positions, speeds } = useMemo(() => {
    const pos: THREE.Vector3[] = []
    const spd: number[] = []

    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      const x = (Math.random() - 0.5) * 40
      const y = Math.random() * 10 + 3
      const z = -Math.random() * 40 - 8

      pos.push(new THREE.Vector3(x, y, z))
      spd.push(0.2 + Math.random() * 0.4)
    }

    return { positions: pos, speeds: spd }
  }, [])

  useFrame((_, delta) => {
    if (!meshRef.current) return

    const dummy = new THREE.Object3D()

    const mesh = meshRef.current
    if (!mesh) return

    positions.forEach((p, i) => {
      p.y += speeds[i] * delta
      if (p.y > 18) {
        p.y = 3
      }

      const scale = 0.2 + (i % 3) * 0.05

      dummy.position.copy(p)
      dummy.rotation.y += delta * 0.3
      dummy.scale.setScalar(scale)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    })

    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined as never, undefined as never, PARTICLE_COUNT]}
    >
      <octahedronGeometry args={[0.5, 0]} />
      <meshStandardMaterial
        color="#38bdf8"
        emissive="#0ea5e9"
        emissiveIntensity={0.45}
        roughness={0.2}
        metalness={0.6}
      />
    </instancedMesh>
  )
}

export function StarField() {
  const meshRef = useRef<THREE.InstancedMesh>(null)

  const { positions, phases, speeds } = useMemo(() => {
    const pos: THREE.Vector3[] = []
    const phase: number[] = []
    const spd: number[] = []

    for (let i = 0; i < STAR_COUNT; i += 1) {
      const radius = 44 + Math.random() * 42
      const phi = Math.acos(2 * Math.random() - 1)
      const theta = Math.random() * Math.PI * 2

      const x = radius * Math.sin(phi) * Math.cos(theta)
      const y = radius * Math.sin(phi) * Math.sin(theta)
      const z = radius * Math.cos(phi)

      pos.push(new THREE.Vector3(x, y, z))
      phase.push(Math.random() * Math.PI * 2)
      spd.push(0.5 + Math.random() * 1)
    }

    return { positions: pos, phases: phase, speeds: spd }
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return

    const dummy = new THREE.Object3D()
    const time = state.clock.getElapsedTime()

    const mesh = meshRef.current
    if (!mesh) return

    positions.forEach((p, i) => {
      const twinkle =
        0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * speeds[i] + phases[i]))
      const scale = 0.09 + twinkle * 0.22

      dummy.position.copy(p)
      dummy.scale.setScalar(scale)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    })

    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined as never, undefined as never, STAR_COUNT]}
    >
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial
        color="#ffffff"
        transparent
        opacity={1}
      />
    </instancedMesh>
  )
}


