import { useLayoutEffect, useRef } from 'react'
import { useStore } from '../store'
import { LAMPS } from './constants'

// Ambient + Directional (sinar matahari/bulan lewat jendela) + 4 Point Light lampu plafon.
export default function Lights() {
  const L = useStore((s) => s.lighting)
  const shadows = useStore((s) => s.env.shadows)
  const dir = useRef()
  useLayoutEffect(() => {
    const c = dir.current.shadow.camera
    Object.assign(c, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 35 })
    c.updateProjectionMatrix()
  }, [])
  return (
    <>
      <color attach="background" args={[L.bg]} />
      <ambientLight intensity={L.ambient.intensity} color={L.ambient.color} />
      <directionalLight ref={dir} position={[10, 9, 3]} intensity={L.dir.intensity} color={L.dir.color}
        castShadow={shadows} shadow-mapSize={[2048, 2048]} shadow-bias={-0.0006} />
      {LAMPS.map((p, i) => (
        <group key={i} position={p}>
          <pointLight intensity={L.point.intensity} color={L.point.color} distance={12} decay={2} />
          {/* panel lampu: terang mengikuti intensitas */}
          <mesh position={[0, 0.17, 0]}>
            <boxGeometry args={[1.2, 0.04, 0.35]} />
            <meshStandardMaterial color="#ffffff" emissive={L.point.color} emissiveIntensity={Math.min(3, Math.max(0.2, L.point.intensity / 12))} />
          </mesh>
        </group>
      ))}
    </>
  )
}
