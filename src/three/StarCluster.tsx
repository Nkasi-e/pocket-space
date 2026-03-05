import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const SMALL_STAR_COUNT = 48
const LARGE_STAR_COUNT = 5

type StarData = {
  position: THREE.Vector3
  phase: number
  speed: number
  baseScale: number
  color: string
}

export function StarCluster() {
  const groupRef = useRef<THREE.Group>(null)
  const instancedRef = useRef<THREE.InstancedMesh>(null)
  const largeStarRefs = useRef<(THREE.Mesh | null)[]>(new Array(LARGE_STAR_COUNT).fill(null))

  const smallStars = useMemo(() => {
    const out: { position: THREE.Vector3; phase: number; speed: number; baseScale: number }[] = []
    for (let i = 0; i < SMALL_STAR_COUNT; i += 1) {
      const r = 0.35 + Math.random() * 0.85
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      out.push({
        position: new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        ),
        phase: Math.random() * Math.PI * 2,
        speed: 1.2 + Math.random() * 1.8,
        baseScale: 0.04 + Math.random() * 0.06,
      })
    }
    return out
  }, [])

  const largeStars = useMemo((): StarData[] => {
    const colors = ['#ffffff', '#fef3c7', '#bfdbfe', '#fde68a', '#e0e7ff']
    const out: StarData[] = []
    for (let i = 0; i < LARGE_STAR_COUNT; i += 1) {
      const r = 0.25 + Math.random() * 0.6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      out.push({
        position: new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        ),
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 1.2,
        baseScale: 0.12 + Math.random() * 0.1,
        color: colors[i % colors.length],
      })
    }
    return out
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    if (groupRef.current) {
      groupRef.current.rotation.y += 0.012
      groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.2
    }

    const dummy = new THREE.Object3D()

    if (instancedRef.current) {
      const mesh = instancedRef.current
      smallStars.forEach((star, i) => {
        const twinkle = 0.5 + 0.5 * Math.sin(t * star.speed + star.phase)
        const scale = star.baseScale * (0.6 + twinkle * 0.8)
        dummy.position.copy(star.position)
        dummy.scale.setScalar(scale)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
      })
      mesh.instanceMatrix.needsUpdate = true
    }

    largeStarRefs.current.forEach((mesh, i) => {
      if (!mesh || i >= largeStars.length) return
      const star = largeStars[i]
      const twinkle = 0.4 + 0.6 * Math.sin(t * star.speed + star.phase)
      const scale = star.baseScale * (0.7 + twinkle * 0.6)
      mesh.scale.setScalar(scale)
      const mat = mesh.material as THREE.MeshStandardMaterial
      if (mat && mat.emissiveIntensity !== undefined) {
        mat.emissiveIntensity = 0.5 + twinkle * 0.9
      }
    })
  })

  return (
    <group position={[-1.4, 0.8, -1]} ref={groupRef}>
      <instancedMesh
        ref={instancedRef}
        args={[undefined as never, undefined as never, SMALL_STAR_COUNT]}
      >
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </instancedMesh>

      {largeStars.map((star, i) => (
        <mesh
          key={i}
          position={star.position}
          ref={(el) => {
            largeStarRefs.current[i] = el
          }}
        >
          <sphereGeometry args={[1, 20, 20]} />
          <meshStandardMaterial
            color={star.color}
            emissive={star.color}
            emissiveIntensity={0.8}
            roughness={0.2}
            metalness={0.1}
          />
        </mesh>
      ))}
    </group>
  )
}
