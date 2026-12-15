import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useStore } from '../store'
import { VIEWS } from './constants'

// Animasi halus kamera menuju preset (Front / Top / Reset)
export default function CameraRig() {
  const controls = useThree((s) => s.controls)
  const camera = useThree((s) => s.camera)
  const cmd = useStore((s) => s.cameraCmd)
  const goal = useRef(null)
  useEffect(() => { if (cmd) goal.current = VIEWS[cmd.name] }, [cmd])
  useFrame((_, dt) => {
    const g = goal.current
    if (!g || !controls) return
    const k = 1 - Math.pow(0.0005, dt)
    camera.position.lerp(g.pos, k)
    controls.target.lerp(g.target, k)
    controls.update()
    if (camera.position.distanceTo(g.pos) < 0.03 && controls.target.distanceTo(g.target) < 0.03) goal.current = null
  })
  return null
}
