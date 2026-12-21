import Part from './Part'
// Mouse (elipsoid plastik) di atas mousepad biru.
export default function Mouse() {
  return (
    <group>
      <Part size={[0.22, 0.004, 0.18]} pos={[0, 0.002, 0]} mat="blue" cast={false} />
      <Part shape="sph" size={[0.03, 16, 12]} pos={[0, 0.02, 0]} scale={[1, 0.55, 1.6]} mat="plastic" />
    </group>
  )
}
