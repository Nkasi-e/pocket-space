import { Float, Text } from '@react-three/drei'
import {
  ROOM_TITLES,
  ROOM_X_OFFSET,
  type RoomId,
} from '../rooms/config'
import { ROOM_CONTENT } from '../rooms/content'
import { LaunchPad } from './LaunchPad'
import { OrbitingPlanets } from './OrbitingPlanets'
import { StarCluster } from './StarCluster'
import { GalaxyPortal } from './GalaxyPortal'

const CARD_FONT = 'https://cdn.jsdelivr.net/npm/@fontsource/space-grotesk@5.0.0/files/space-grotesk-latin-600-normal.woff'

type RoomProps = {
  id: RoomId
  index: number
  onSelect: (id: RoomId) => void
  isActive: boolean
}

export function Room({ id, index, onSelect, isActive }: RoomProps) {
  const x = index * ROOM_X_OFFSET
  const content = ROOM_CONTENT[id]
  const accent = content.accent

  return (
    <group position={[x, 0, 0]} scale={isActive ? 1.02 : 1}>
      <mesh receiveShadow rotation-x={-Math.PI / 2}>
        <planeGeometry args={[6, 6]} />
        <meshStandardMaterial color="#161623" />
      </mesh>

      <mesh position={[0, 2, -3]} receiveShadow castShadow>
        <boxGeometry args={[6, 4, 0.2]} />
        <meshStandardMaterial color={isActive ? '#111827' : '#1f2937'} />
      </mesh>

      <Text
        position={[0, 3.2, -2.6]}
        font={CARD_FONT}
        fontSize={0.5}
        color="white"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.02}
        outlineWidth={0.02}
        outlineColor="#0f172a"
      >
        {ROOM_TITLES[id]}
      </Text>

      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.4}>
        <mesh
          position={[0, 1.6, -2.5]}
          castShadow
          onClick={(e) => {
            e.stopPropagation()
            onSelect(id)
          }}
        >
          <boxGeometry args={[3, 1.8, 0.2]} />
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={isActive ? 0.35 : 0.15}
            metalness={0.25}
            roughness={0.45}
          />
        </mesh>
      </Float>

      <Text
        position={[0, 1.88, -2.34]}
        font={CARD_FONT}
        fontSize={0.26}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.015}
        outlineWidth={0.015}
        outlineColor="#0f172a"
      >
        {ROOM_TITLES[id]}
      </Text>
      <Text
        position={[0, 1.56, -2.34]}
        font={CARD_FONT}
        fontSize={0.13}
        color={accent}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.01}
        outlineWidth={0.01}
        outlineColor="#0f172a"
      >
        {isActive ? 'Now exploring' : content.tag}
      </Text>

      {id === 'launch' && <LaunchPad />}

      {id === 'planets' && <OrbitingPlanets />}

      {id === 'stars' && <StarCluster />}

      {id === 'beyond' && <GalaxyPortal />}

    </group>
  )
}

