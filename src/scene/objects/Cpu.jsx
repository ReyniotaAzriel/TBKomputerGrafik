import Part from './Part'
// CPU casing tower: bodi hitam, strip biru, tombol power, LED. Panel depan di +Z.
export default function Cpu() {
  return (
    <group>
      <Part size={[0.2, 0.42, 0.45]} pos={[0, 0.21, 0]} mat="plastic" />
      <Part size={[0.14, 0.03, 0.005]} pos={[0, 0.34, 0.2275]} mat="blue" />
      <Part shape="cyl" size={[0.015, 0.015, 0.006, 16]} pos={[0, 0.27, 0.227]} rot={[Math.PI / 2, 0, 0]} mat="metal" />
      <Part size={[0.02, 0.008, 0.005]} pos={[0.05, 0.27, 0.2275]} mat="led" cast={false} />
    </group>
  )
}
