import Part from './Part'
const BOARDS = [0.03, 0.46, 0.9, 1.34, 1.77]
const MATS = ['blue', 'white', 'darkGrey', 'grey']
// Item (buku/kotak) dibuat deterministik agar tidak berubah tiap render.
const ITEMS = BOARDS.slice(0, 4).flatMap((y, s) => [0, 1, 2, 3, 4].map((i) => {
  const h = 0.22 + (((s * 5 + i) * 37) % 14) / 100
  return { x: -0.48 + i * 0.22, y: y + 0.015 + h / 2, w: 0.12 + ((i * 7) % 5) / 100, h, mat: MATS[(s + i) % 4], k: `${s}-${i}` }
}))
export default function Shelf() {
  return (
    <group>
      <Part size={[0.03, 1.8, 0.4]} pos={[-0.585, 0.9, 0]} mat="darkGrey" />
      <Part size={[0.03, 1.8, 0.4]} pos={[0.585, 0.9, 0]} mat="darkGrey" />
      <Part size={[1.2, 1.8, 0.01]} pos={[0, 0.9, -0.195]} mat="grey" />
      {BOARDS.map((y) => <Part key={y} size={[1.2, 0.03, 0.4]} pos={[0, y, 0]} mat="darkGrey" />)}
      {ITEMS.map((it) => <Part key={it.k} size={[it.w, it.h, 0.28]} pos={[it.x, it.y, 0]} mat={it.mat} />)}
    </group>
  )
}
