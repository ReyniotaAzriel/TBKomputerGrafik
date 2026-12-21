import Part from './Part'
export default function Door() {
  return (
    <group>
      <Part size={[1.0, 2.1, 0.05]} pos={[0, 1.05, 0]} mat="door" />
      <Part size={[1.2, 0.08, 0.08]} pos={[0, 2.14, 0]} mat="metal" />
      <Part size={[0.08, 2.2, 0.08]} pos={[-0.58, 1.1, 0]} mat="metal" />
      <Part size={[0.08, 2.2, 0.08]} pos={[0.58, 1.1, 0]} mat="metal" />
      <Part size={[0.2, 0.6, 0.01]} pos={[0, 1.55, 0.03]} mat="glass" cast={false} />
      <Part shape="cyl" size={[0.015, 0.015, 0.12, 10]} pos={[0.38, 1.0, 0.07]} rot={[Math.PI / 2, 0, 0]} mat="metal" />
    </group>
  )
}
