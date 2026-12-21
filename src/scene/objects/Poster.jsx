import Part from './Part'
import { useStore } from '../../store'
import { usePhotoTexture } from './PhotoTexture'
// Bingkai foto di dinding: material MeshStandardMaterial dengan tekstur foto anggota kelompok.
export default function Poster() {
  const url = useStore((s) => s.env.photoUrl)
  const tex = usePhotoTexture(url)
  return (
    <group>
      <Part size={[1.7, 1.3, 0.04]} mat="black" />
      <mesh position={[0, 0.06, 0.022]}>
        <planeGeometry args={[1.5, 1.0]} />
        <meshStandardMaterial map={tex} roughness={0.6} />
      </mesh>
      <Part size={[1.5, 0.08, 0.01]} pos={[0, -0.52, 0.022]} mat="blue" cast={false} />
    </group>
  )
}
