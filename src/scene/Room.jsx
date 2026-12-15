import { useEffect } from 'react'
import { useStore } from '../store'
import { mats } from './materials'
import { ROOM } from './constants'

// Dinding berupa plane satu sisi (terlihat dari dalam saja) sehingga kamera bisa orbit dari luar tanpa terhalang.
function Wall({ w, h, pos, rot = [0, 0, 0], mat = 'wall' }) {
  return <mesh position={pos} rotation={rot} material={mats[mat]} receiveShadow><planeGeometry args={[w, h]} /></mesh>
}

export default function Room() {
  const { wallColor, floorTint } = useStore((s) => s.env)
  // warna dinding & tint lantai diatur dari tab Environment
  useEffect(() => { mats.wall.color.set(wallColor) }, [wallColor])
  useEffect(() => { mats.tile.color.set(floorTint) }, [floorTint])
  const { w, d, h } = ROOM
  const H = Math.PI / 2
  return (
    <group>
      <mesh rotation={[-H, 0, 0]} material={mats.tile} receiveShadow><planeGeometry args={[w, d]} /></mesh>
      <mesh position={[0, h, 0]} rotation={[H, 0, 0]} material={mats.white}><planeGeometry args={[w, d]} /></mesh>
      <Wall w={w} h={h} pos={[0, h / 2, -d / 2]} mat="accent" />
      <Wall w={w} h={h} pos={[0, h / 2, d / 2]} rot={[0, Math.PI, 0]} />
      <Wall w={d} h={h} pos={[-w / 2, h / 2, 0]} rot={[0, H, 0]} />
      {/* dinding kanan dengan lubang jendela (z -1.6..1.6, y 0.95..2.65) */}
      <group position={[w / 2, 0, 0]} rotation={[0, -H, 0]}>
        <Wall w={d} h={0.95} pos={[0, 0.475, 0]} />
        <Wall w={d} h={0.75} pos={[0, 3.025, 0]} />
        <Wall w={5.4} h={1.7} pos={[-4.3, 1.8, 0]} />
        <Wall w={5.4} h={1.7} pos={[4.3, 1.8, 0]} />
      </group>
      {/* panggung pengajar */}
      <mesh position={[0, 0.075, -5.8]} material={mats.grey} castShadow receiveShadow><boxGeometry args={[6, 0.15, 2.2]} /></mesh>
      <mesh position={[0, 0.16, -4.72]} material={mats.blue}><boxGeometry args={[6, 0.02, 0.04]} /></mesh>
    </group>
  )
}
