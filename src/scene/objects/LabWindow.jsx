import Part from './Part'
// Jendela 3.2 x 1.7 m; cocok dengan lubang di dinding kanan (lihat Room.jsx). Tidak membuat bayangan agar sinar matahari masuk.
export default function LabWindow() {
  return (
    <group>
      <Part size={[3.4, 0.1, 0.1]} pos={[0, 0.85, 0]} mat="white" cast={false} />
      <Part size={[3.4, 0.1, 0.1]} pos={[0, -0.85, 0]} mat="white" cast={false} />
      <Part size={[0.1, 1.8, 0.1]} pos={[-1.65, 0, 0]} mat="white" cast={false} />
      <Part size={[0.1, 1.8, 0.1]} pos={[1.65, 0, 0]} mat="white" cast={false} />
      <Part size={[0.04, 1.7, 0.04]} pos={[0, 0, 0]} mat="white" cast={false} />
      <Part size={[3.2, 0.04, 0.04]} pos={[0, 0, 0]} mat="white" cast={false} />
      <Part size={[3.2, 1.7, 0.01]} pos={[0, 0, 0]} mat="glass" cast={false} />
      <Part size={[3.4, 0.05, 0.25]} pos={[0, -0.875, 0.08]} mat="white" cast={false} />
    </group>
  )
}
