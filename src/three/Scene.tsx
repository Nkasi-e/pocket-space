import { OrbitControls } from '@react-three/drei'
import { Room } from './Room'
import { ClickCameraRig } from './ClickCameraRig'
import { Background, StarField } from './Background'
import { OrbitingHalo } from './OrbitingHalo'
import {
  ROOM_ORDER,
  ROOM_X_OFFSET,
  type RoomId,
} from '../rooms/config'

type SceneProps = {
  onSelect: (id: RoomId) => void
  activeRoom: RoomId | null
}

function CorridorLights() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[4, 6, 4]}
        intensity={1.1}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight
        position={[0, 3, 2]}
        intensity={0.4}
        color="#60a5fa"
      />
      <pointLight
        position={[ROOM_X_OFFSET * 3, 3, 2]}
        intensity={0.4}
        color="#f97316"
      />
    </>
  )
}

export function Scene({ onSelect, activeRoom }: SceneProps) {
  return (
    <>
      <ClickCameraRig activeRoom={activeRoom} />
      <CorridorLights />

      <fog attach="fog" args={['#020617', 18, 70]} />
      <Background />
      <StarField />
      <OrbitingHalo />

      <mesh
        rotation-x={-Math.PI / 2}
        position={[(ROOM_ORDER.length - 1) * ROOM_X_OFFSET * 0.5, -0.01, 0]}
        receiveShadow
      >
        <planeGeometry
          args={[ROOM_ORDER.length * ROOM_X_OFFSET, 10]}
        />
        <meshStandardMaterial color="#020617" />
      </mesh>

      {ROOM_ORDER.map((roomId, index) => (
        <Room
          key={roomId}
          id={roomId}
          index={index}
          onSelect={onSelect}
          isActive={activeRoom === roomId}
        />
      ))}

      <OrbitControls
        makeDefault
        enablePan
        enableZoom
        autoRotate={activeRoom === null}
        autoRotateSpeed={0.35}
        minDistance={4}
        maxDistance={18}
        maxPolarAngle={Math.PI}
        minPolarAngle={0}
      />
    </>
  )
}

