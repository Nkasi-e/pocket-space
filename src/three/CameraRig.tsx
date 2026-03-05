import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { ROOM_ORDER, ROOM_X_OFFSET, type RoomId } from '../rooms/config'

type CameraRigProps = {
  activeRoom: RoomId | null
}

export function CameraRig({ activeRoom }: CameraRigProps) {
  const { camera } = useThree()
  const targetPosition = useRef(
    new THREE.Vector3(0, 4, 14),
  )
  const targetLookAt = useRef(
    new THREE.Vector3(
      ((ROOM_ORDER.length - 1) * ROOM_X_OFFSET) / 2,
      2,
      0,
    ),
  )

  useEffect(() => {
    if (!activeRoom) {
      targetPosition.current.set(0, 4, 14)
      targetLookAt.current.set(
        ((ROOM_ORDER.length - 1) * ROOM_X_OFFSET) / 2,
        2,
        0,
      )
      return
    }

    const index = ROOM_ORDER.indexOf(activeRoom)
    const x = index * ROOM_X_OFFSET

    targetPosition.current.set(x, 3.5, 11)
    targetLookAt.current.set(x, 2, -2.5)
  }, [activeRoom])

  useFrame((state, delta) => {
    const t = 1 - Math.pow(0.08, delta * 60)
    camera.position.lerp(targetPosition.current, t)
    camera.lookAt(targetLookAt.current)

    const time = state.clock.getElapsedTime()
    camera.position.y += Math.sin(time * 0.5) * 0.002
  })

  return null
}

