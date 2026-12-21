import { useEffect, useMemo, useState } from 'react'
import * as THREE from 'three'
// Placeholder foto kelompok (digambar dengan canvas) - tampil jika foto asli belum ada.
function makePlaceholder() {
  const c = document.createElement('canvas'); c.width = 900; c.height = 600
  const g = c.getContext('2d')
  const grad = g.createLinearGradient(0, 0, 900, 600); grad.addColorStop(0, '#1e3a8a'); grad.addColorStop(1, '#0ea5e9')
  g.fillStyle = grad; g.fillRect(0, 0, 900, 600)
  g.fillStyle = 'rgba(255,255,255,0.85)'
  ;[160, 330, 500, 670, 840].forEach((x, i) => { const y = 330 + (i % 2) * 20; g.beginPath(); g.arc(x - 40, y - 60, 48, 0, 7); g.fill(); g.fillRect(x - 100, y - 5, 120, 160) })
  g.fillStyle = '#fff'; g.textAlign = 'center'
  g.font = 'bold 64px sans-serif'; g.fillText('FOTO KELOMPOK', 450, 110)
  g.font = '28px sans-serif'; g.fillText('Ganti lewat tab Environment atau public/photos/group.jpg', 450, 160)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  return t
}
// Hook: memuat foto dari url; jika gagal / kosong tetap memakai placeholder.
export function usePhotoTexture(url) {
  const ph = useMemo(makePlaceholder, [])
  const [tex, setTex] = useState(ph)
  useEffect(() => {
    setTex(ph)
    if (!url) return
    let dead = false
    new THREE.TextureLoader().load(url, (t) => { if (dead) return; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; setTex(t) }, undefined, () => {})
    return () => { dead = true }
  }, [url, ph])
  return tex
}
