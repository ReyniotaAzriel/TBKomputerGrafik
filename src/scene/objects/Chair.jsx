import Part from './Part'
// Kursi putar: menghadap -Z (sandaran di +Z). Dudukan kain biru, tiang & kaki bintang 5 beroda.
export default function Chair() {
  return (
    <group>
      <Part size={[0.46, 0.07, 0.46]} pos={[0, 0.46, 0]} mat="fabric" />
      <Part size={[0.44, 0.42, 0.06]} pos={[0, 0.74, 0.22]} rot={[0.1, 0, 0]} mat="fabric" />
      <Part shape="cyl" size={[0.025, 0.025, 0.4, 12]} pos={[0, 0.25, 0]} mat="metal" />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i * 72 * Math.PI) / 180
        return (
          <group key={i}>
            <Part size={[0.28, 0.03, 0.04]} pos={[Math.cos(a) * 0.14, 0.06, Math.sin(a) * 0.14]} rot={[0, -a, 0]} mat="leather" />
            <Part shape="sph" size={[0.03, 10, 8]} pos={[Math.cos(a) * 0.27, 0.03, Math.sin(a) * 0.27]} mat="black" />
          </group>
        )
      })}
    </group>
  )
}
