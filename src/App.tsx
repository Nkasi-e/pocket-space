import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import './App.css'
import { Scene } from './three/Scene'
import { Overlay } from './ui/Overlay'
import type { RoomId } from './rooms/config'

function App() {
  const [activeRoom, setActiveRoom] = useState<RoomId | null>(null)

  return (
    <div className="app-root">
      <Canvas
        shadows
        camera={{ position: [0, 4, 10], fov: 50 }}
        style={{ width: '100vw', height: '100vh', background: '#020617' }}
      >
        <Scene onSelect={setActiveRoom} activeRoom={activeRoom} />
      </Canvas>
      <Overlay
        activeRoom={activeRoom}
        onSelectRoom={setActiveRoom}
      />
    </div>
  )
}

export default App
