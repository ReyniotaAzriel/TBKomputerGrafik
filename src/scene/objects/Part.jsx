import { mats } from '../materials'
// Primitif dasar: satu mesh (box / cylinder / sphere) dengan material bersama.
export default function Part({ shape = 'box', size, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], mat = 'grey', cast = true }) {
  return (
    <mesh position={pos} rotation={rot} scale={scale} material={mats[mat]} castShadow={cast} receiveShadow>
      {shape === 'box' && <boxGeometry args={size} />}
      {shape === 'cyl' && <cylinderGeometry args={size} />}
      {shape === 'sph' && <sphereGeometry args={size} />}
    </mesh>
  )
}
