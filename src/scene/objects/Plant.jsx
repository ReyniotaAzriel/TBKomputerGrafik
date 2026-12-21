import Part from './Part'
// Tanaman hias: pot silinder + tanah + 9 daun (elipsoid) yang tersebar melingkar.
export default function Plant() {
  return (
    <group>
      <Part shape="cyl" size={[0.2, 0.15, 0.3, 20]} pos={[0, 0.15, 0]} mat="pot" />
      <Part shape="cyl" size={[0.18, 0.18, 0.02, 20]} pos={[0, 0.3, 0]} mat="soil" />
      {Array.from({ length: 9 }, (_, i) => (
        <group key={i} rotation={[0, (i * 40 * Math.PI) / 180, 0]}>
          <Part shape="sph" size={[0.12, 12, 10]} pos={[0.14, 0.55 + (i % 3) * 0.18, 0]} rot={[0, 0, -0.45 - (i % 3) * 0.15]} scale={[0.6, 2.2, 0.3]} mat="leaf" />
        </group>
      ))}
    </group>
  )
}
