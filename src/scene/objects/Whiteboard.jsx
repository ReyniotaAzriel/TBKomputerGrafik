import Part from './Part'
export default function Whiteboard() {
  return (
    <group>
      <Part size={[4.2, 1.3, 0.05]} mat="metal" />
      <Part size={[4.0, 1.1, 0.03]} pos={[0, 0, 0.02]} mat="board" />
      <Part size={[1.4, 0.03, 0.08]} pos={[0, -0.66, 0.05]} mat="metal" />
      {/* spidol */}
      <Part shape="cyl" size={[0.01, 0.01, 0.12, 8]} pos={[-0.3, -0.63, 0.06]} rot={[0, 0, Math.PI / 2]} mat="blue" />
      <Part shape="cyl" size={[0.01, 0.01, 0.12, 8]} pos={[0.1, -0.63, 0.06]} rot={[0, 0, Math.PI / 2]} mat="black" />
    </group>
  )
}
