import Part from './Part'
// Proyektor gantung plafon, lensa menghadap -Z (ke papan tulis).
export default function Projector() {
  return (
    <group>
      <Part shape="cyl" size={[0.02, 0.02, 0.3, 10]} pos={[0, 0.21, 0]} mat="metal" />
      <Part size={[0.4, 0.12, 0.3]} mat="plasticLight" />
      <Part shape="cyl" size={[0.05, 0.05, 0.08, 20]} pos={[0, 0, -0.19]} rot={[Math.PI / 2, 0, 0]} mat="black" />
      <Part size={[0.08, 0.01, 0.01]} pos={[0.14, 0.061, -0.1]} mat="led" cast={false} />
    </group>
  )
}
