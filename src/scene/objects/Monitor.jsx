import Part from './Part'
// Monitor 3D asli (bukan gambar): alas, leher, panel hitam, dan layar emissive biru di sisi +Z.
export default function Monitor() {
  return (
    <group>
      <Part shape="cyl" size={[0.12, 0.14, 0.02, 24]} pos={[0, 0.01, 0]} mat="black" />
      <Part size={[0.05, 0.22, 0.03]} pos={[0, 0.12, 0]} mat="black" />
      <Part size={[0.62, 0.37, 0.03]} pos={[0, 0.39, 0]} mat="black" />
      <Part size={[0.58, 0.33, 0.005]} pos={[0, 0.39, 0.0175]} mat="screen" cast={false} />
    </group>
  )
}
