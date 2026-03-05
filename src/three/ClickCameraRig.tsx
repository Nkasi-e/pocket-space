import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { ROOM_ORDER, ROOM_X_OFFSET, type RoomId } from '../rooms/config'

type ClickCameraRigProps = {
  activeRoom: RoomId | null
}

const ANIMATION_DURATION = 0.8

export function ClickCameraRig({ activeRoom }: ClickCameraRigProps) {
  const { camera, controls } = useThree()
  const isAnimating = useRef(false)
  const startTime = useRef(0)
  const fromPosition = useRef(new THREE.Vector3())
  const toPosition = useRef(new THREE.Vector3())
  const fromTarget = useRef(new THREE.Vector3())
  const toTarget = useRef(new THREE.Vector3())

  useEffect(() => {
    if (!activeRoom) return

    const index = ROOM_ORDER.indexOf(activeRoom)
    const x = index * ROOM_X_OFFSET

    isAnimating.current = true
    startTime.current = performance.now()

    fromPosition.current.copy(camera.position)
    if (controls && 'target' in controls) {
      // @ts-expect-error drei controls target typing
      fromTarget.current.copy(controls.target)
    } else {
      fromTarget.current.set(0, 2, 0)
    }

    toPosition.current.set(x, 3.5, 11)
    toTarget.current.set(x, 2, -2.5)
  }, [activeRoom, camera, controls])

  useFrame(() => {
    if (!isAnimating.current) return

    const elapsed = (performance.now() - startTime.current) / 1000
    const t = Math.min(elapsed / ANIMATION_DURATION, 1)
    const eased = t * (2 - t)

    camera.position.lerpVectors(
      fromPosition.current,
      toPosition.current,
      eased,
    )

    if (controls && 'target' in controls) {
      // @ts-expect-error drei controls target typing
      controls.target.lerpVectors(fromTarget.current, toTarget.current, eased)
      // @ts-expect-error drei controls update typing
      controls.update()
    } else {
      camera.lookAt(toTarget.current)
    }

    if (t >= 1) {
      isAnimating.current = false
    }
  })

  return null
}

