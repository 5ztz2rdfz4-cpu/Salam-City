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
| `js/pelan.js`, `js/tempat.js` | Pelan induk: jalan, zon, senarai tempat dan sudut kamera |
| `js/bangunan.js`, `js/ragam.js`, `js/sivik.js`, `js/komersial.js` | Bangunan, showroom, Salam Central, Majlis Bandaraya |
| `js/kawad.js` | Persiaran Merdeka: tetamu di beranda Balai, penonton, lintasan udara, helikopter, dan hari biasa |
| `js/arak.js` | Perarakan 5 km yang bergerak: laluan, semua kontinjen, pancaragam dan meriam |
| `js/himpunan.js` | Himpunan Palestin dengan kawalan simpang, dan majlis maulid & selawat dengan bazar sunnah |
| `js/manusia.js` | Bentuk manusia: kepala, muka, badan, lengan, topi dan tudung untuk semua orang dalam bandar |
| `js/ramai.js` | Orang ramai pada GPU: langkah kawad, dram, asap meriam, asap warna, lampu telefon |
| `js/tambah.js`, `js/tambah2.js` | Loji, agro, KTM, depoh, SSF, pusat ilmu, Institut Memandu, Seri Cempaka, Salam Residence, skrin iklan |
| `js/lapangan.js`, `js/litar.js`, `js/teknologi.js`, `js/zoo.js` | Airport, litar, taman teknologi, taman keluarga |
| `js/lanskap.js`, `js/cabut.js` | Taman, laman rumput dan semakan pokok atas jalan |
| `js/templat.js`, `js/templat2.js` | Benda berulang: rumah, kedai, kereta, kapal terbang |
| `js/bahan.js`, `js/ayat.js`, `js/logo.js` | Bahan, tekstur, ayat dan logo |
| `js/paparan.js`, `js/dunia.js`, `js/langit.js`, `js/sinema.js`, `js/cahaya.js`, `js/dekat.js` | Kamera, trafik, cahaya siang, senja dan malam |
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
