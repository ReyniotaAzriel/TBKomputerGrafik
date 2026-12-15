import * as THREE from 'three'
// Ukuran ruangan (meter): lebar X=12, kedalaman Z=14, tinggi Y=3.4. Depan (papan tulis) ada di z=-7.
export const ROOM = { w: 12, d: 14, h: 3.4 }
// Posisi kamera preset (dipakai tombol Front / Top / Reset)
export const VIEWS = {
  reset: { pos: new THREE.Vector3(5.2, 3.0, 6.4), target: new THREE.Vector3(0, 1, -1) },
  front: { pos: new THREE.Vector3(0, 2.0, 6.5), target: new THREE.Vector3(0, 1.3, -5) },
  top: { pos: new THREE.Vector3(0, 18, 0.01), target: new THREE.Vector3(0, 0, 0) },
}
// Batas area target kamera agar tidak bisa keluar jauh dari laboratorium
export const TARGET_MIN = new THREE.Vector3(-6, 0, -7)
export const TARGET_MAX = new THREE.Vector3(6, 3.4, 7)
// Posisi lampu plafon
export const LAMPS = [[-3, 3.2, -1.2], [3, 3.2, -1.2], [-3, 3.2, 3], [3, 3.2, 3]]
