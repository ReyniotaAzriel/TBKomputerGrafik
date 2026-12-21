import Part from './Part'
// Keyboard: bodi plastik + 4 baris tuts + spacebar.
export default function Keyboard() {
  return (
    <group>
      <Part size={[0.44, 0.02, 0.15]} pos={[0, 0.01, 0]} mat="plastic" />
      {[-0.05, -0.017, 0.017].map((z, i) => <Part key={i} size={[0.4, 0.012, 0.025]} pos={[0, 0.026, z]} mat="black" />)}
      <Part size={[0.18, 0.012, 0.025]} pos={[0, 0.026, 0.05]} mat="plasticLight" />
    </group>
  )
}
