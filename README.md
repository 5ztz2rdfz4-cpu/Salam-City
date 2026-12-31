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
| `js/tambah3.js` | Balai polis dan bomba timur, taska, pejabat pos, kebun komuniti, astaka tasik, kolam takungan banjir, bonggol jalan |
| `js/labu.js`, `data/labu.json` | Kawasan sebenar di sekeliling bandar: muka bumi, jalan, bangunan dan tasik Labu, Nilai, Seremban, Salak Tinggi |
| `js/hujan.js` | Hujan dan percikan air |
| `img/langit/`, `img/tek/` | Foto langit dan permukaan jalan, konkrit, rumput |
| `js/lapangan.js`, `js/litar.js`, `js/teknologi.js`, `js/zoo.js` | Airport, litar, taman teknologi, taman keluarga |
| `js/lanskap.js`, `js/cabut.js` | Taman, laman rumput dan semakan pokok atas jalan |
| `js/templat.js`, `js/templat2.js` | Benda berulang: rumah, kedai, kereta, kapal terbang |
| `js/bahan.js`, `js/ayat.js`, `js/logo.js` | Bahan, tekstur, ayat dan logo |
| `js/paparan.js`, `js/dunia.js`, `js/langit.js`, `js/sinema.js`, `js/cahaya.js`, `js/dekat.js` | Kamera, trafik, cahaya siang, senja dan malam |
| `js/render.js` | Senarai gambar render |
| `img/render/` | Gambar galeri, diambil daripada paparan 3D |
| `tools/` | Gambar galeri, eksport model dan render Blender |

## Render semula

Gambar galeri diambil terus daripada paparan 3D. Perlu Node dengan Playwright, dan Python dengan `Pillow`.

```
python3 -c "import sys,json;sys.path.insert(0,'tools');from pandangan import PANDANGAN as P;print(json.dumps(P))" > pandangan.json
node tools/galeri.cjs pandangan.json jpg masjid gerbang
python3 tools/gambar.py jpg img/render
```

Render dengan Blender Cycles juga boleh, tetapi tanpa orang ramai yang bergerak dan kawasan Labu. Perlu `bpy`, `numpy` dan `OpenEXR`: `tools/eksport.cjs`, `tools/render.py`, `tools/warna.py`, kemudian `tools/gambar.py`.

Sudut kamera ada dalam `tools/pandangan.py`.

## Sumber luar

- Peta sekeliling: © [penyumbang OpenStreetMap](https://www.openstreetmap.org/copyright) dan [Overture Maps Foundation](https://overturemaps.org), lesen ODbL. `data/labu.json` ialah pangkalan data terbitan di bawah lesen yang sama, dijana oleh `tools/labu.py`.
- Ketinggian tanah: Terrain Tiles di AWS Open Data (SRTM dan lain-lain).
- Foto langit dan permukaan: [Poly Haven](https://polyhaven.com), CC0. Langit: kloofendal_48d_partly_cloudy, belfast_sunset, qwantani_moonrise, overcast_soil. Permukaan: clean_asphalt, leafy_grass, brushed_concrete.
- Bunyi: lihat `bunyi/SUMBER.md`.

## Nota

Ini visual konsep, bukan pelan ukur atau pelan kelulusan. Unit model ialah meter. Logo ialah logo rasmi syarikat. Lesen three.js dan fon ada dalam `vendor/`.
