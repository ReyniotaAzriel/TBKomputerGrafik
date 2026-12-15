import * as THREE from 'three'
// Membuat tekstur prosedural dengan canvas (tanpa file gambar eksternal)
function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h
  draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.anisotropy = 8
  if (repeat) t.repeat.set(...repeat)
  return t
}
// Keramik: 2x2 ubin dengan nat (grout)
const tileTex = canvasTex(512, 512, (g, w, h) => {
  const s = w / 2
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#dde2e8' : '#eef1f5'; g.fillRect(i * s, j * s, s, s) }
  g.strokeStyle = '#9aa3ad'; g.lineWidth = 5
  for (let i = 0; i <= 2; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke() }
}, [10, 11.7])
// Kayu: serat acak
const woodTex = canvasTex(512, 256, (g, w, h) => {
  g.fillStyle = '#b98a5a'; g.fillRect(0, 0, w, h)
  for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(90,55,25,${0.08 + (i * 37 % 10) / 80})`; g.lineWidth = 1 + (i % 3); const y = (i * 53) % h; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * .3, y + 6, w * .6, y - 6, w, y + 3); g.stroke() }
})

const std = (o) => new THREE.MeshStandardMaterial(o)
// Material dipakai bersama (shared) agar performa baik
export const mats = {
  tile: std({ map: tileTex, roughness: 0.25, metalness: 0.05 }),
  wood: std({ map: woodTex, roughness: 0.6 }),
  wall: std({ color: '#f1f5f9', roughness: 0.95 }),
  accent: std({ color: '#1d4ed8', roughness: 0.9 }),
  white: std({ color: '#f8fafc', roughness: 0.5 }),
  grey: std({ color: '#6b7280', roughness: 0.7 }),
  darkGrey: std({ color: '#374151', roughness: 0.6 }),
  black: std({ color: '#0b0d12', roughness: 0.35, metalness: 0.2 }),
  plastic: std({ color: '#1f2937', roughness: 0.45 }),
  plasticLight: std({ color: '#e5e7eb', roughness: 0.4 }),
  fabric: std({ color: '#2563eb', roughness: 1 }),
  leather: std({ color: '#111827', roughness: 0.55 }),
  metal: std({ color: '#9ca3af', roughness: 0.3, metalness: 0.9 }),
  glass: std({ color: '#bfdbfe', roughness: 0.05, transparent: true, opacity: 0.22, depthWrite: false }),
  screen: std({ color: '#0b1b3a', emissive: '#3b82f6', emissiveIntensity: 0.9, roughness: 0.2 }),
  led: std({ color: '#38bdf8', emissive: '#38bdf8', emissiveIntensity: 2 }),
  board: std({ color: '#ffffff', roughness: 0.25 }),
  door: std({ color: '#475569', roughness: 0.55 }),
  leaf: std({ color: '#16a34a', roughness: 0.8 }),
  pot: std({ color: '#e2e8f0', roughness: 0.6 }),
  soil: std({ color: '#3b2f2a', roughness: 1 }),
  blue: std({ color: '#3b82f6', roughness: 0.7 }),
}
