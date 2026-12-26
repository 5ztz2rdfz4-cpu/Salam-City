# Salam City

Model 3D konsep Salam City di Labu, Negeri Sembilan. Satu model yang sama dipakai untuk page interaktif dan gambar render.

## Buka page

Page ini guna modul JavaScript, jadi buka melalui pelayan web, bukan terus dari fail:

```
python3 -m http.server 8123
```

Kemudian buka `http://localhost:8123`.

## Isi repo

| Laluan | Fungsi |
| --- | --- |
| `index.html` | Page: peta tempat, 3D, render, galeri |
| `js/pelan.js` | Pelan induk: jalan, zon, senarai tempat |
| `js/bangunan.js`, `js/ragam.js` | Bangunan dan variasi reka bentuk |
| `js/templat.js` | Benda berulang: rumah, kedai, kereta, kapal terbang |
| `js/bahan.js` | Bahan dan tekstur |
| `js/paparan.js`, `js/dunia.js`, `js/langit.js` | Kamera, trafik, cahaya siang, senja dan malam |
| `js/render.js` | Senarai gambar render |
| `img/render/` | Gambar akhir daripada Blender Cycles |
| `tools/` | Eksport model dan render |

## Render semula

Perlu Node dengan Playwright, dan Python dengan `bpy`, `numpy`, `Pillow` dan `OpenEXR`.

```
node tools/eksport.cjs eksport
python3 tools/render.py eksport exr --v masjid,gerbang --w 1600 --h 900 --spp 24
python3 tools/warna.py exr jpg
python3 tools/gambar.py jpg img/render
```

Sudut kamera ada dalam `tools/pandangan.py`.

## Nota

Ini visual konsep, bukan pelan ukur atau pelan kelulusan. Unit model ialah meter. Logo ialah logo rasmi syarikat. Lesen three.js dan fon ada dalam `vendor/`.
