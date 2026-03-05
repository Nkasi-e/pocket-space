import { useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'

type DraggableProjectProps = {
  initialPosition: [number, number, number]
  color: string
}

export function DraggableProject({
  initialPosition,
  color,
}: DraggableProjectProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const isDragging = useRef(false)
  const dragPlane = useRef(
    new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
  )
  const dragPoint = useRef(new THREE.Vector3())
  const targetPosition = useRef(
    new THREE.Vector3(...initialPosition),
  )

  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    isDragging.current = true
  }

  const handlePointerUp = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    isDragging.current = false
  }

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    if (!isDragging.current) return
    event.stopPropagation()

    if (event.ray.intersectPlane(dragPlane.current, dragPoint.current)) {
      targetPosition.current.set(
        dragPoint.current.x,
        initialPosition[1],
        dragPoint.current.z,
      )
    }
  }

  useFrame((_, delta) => {
    if (!meshRef.current) return

    meshRef.current.position.lerp(
      targetPosition.current,
      isDragging.current ? 0.35 : 0.08,
    )

    if (!isDragging.current) {
      meshRef.current.rotation.y += delta * 0.8
    }
  })

  return (
    <mesh
      ref={meshRef}
      castShadow
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onPointerMove={handlePointerMove}
    >
      <boxGeometry args={[0.7, 0.7, 0.7]} />
      <meshStandardMaterial
        color={color}
        metalness={0.35}
        roughness={0.4}
      />
    </mesh>
  )
}

