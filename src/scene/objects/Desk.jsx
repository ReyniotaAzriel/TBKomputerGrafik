import Part from './Part'
// Meja: permukaan atas di y=0.75 (material kayu), 4 kaki logam, panel belakang.
export default function Desk({ w = 1.4, d = 0.7 }) {
  const x = w / 2 - 0.05, z = d / 2 - 0.05
  return (
    <group>
      <Part size={[w, 0.05, d]} pos={[0, 0.725, 0]} mat="wood" />
      {[[-x, -z], [x, -z], [-x, z], [x, z]].map(([a, b], i) => <Part key={i} size={[0.05, 0.7, 0.05]} pos={[a, 0.35, b]} mat="metal" />)}
      <Part size={[w - 0.1, 0.4, 0.02]} pos={[0, 0.5, -z]} mat="darkGrey" />
    </group>
  )
}
