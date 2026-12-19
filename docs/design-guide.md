# Panduan Desain — Admin Batik Deden Tasikmalaya

Sumber nilai: `src/styles/index.css` dan `src/features/dashboard/chartTheme.js`. Kalau kode berubah, perbarui file ini.

## Warna yang dipakai

| Peran | Nama di kode | Hex | Dipakai untuk |
|---|---|---|---|
| Utama | `waters-700` | `#204654` | tombol utama, garis dan batang grafik |
| Utama (judul) | `waters-800` | `#183744` | judul, teks tombol terang |
| Aksen | `meadow-300` | `#caffa6` | tombol aksen ("Tambah pesanan") |
| Aksen musim | `meadow-400` | `#a6ec7a` | pita musim pada grafik (transparan) |
| Abu-abu teks | `muted` | `#587079` | teks keterangan dan angka sumbu grafik |
| Abu-abu garis | grid grafik | `#e5e7eb` | garis bantu grafik |

Warna pendukung:

| Nama di kode | Hex | Dipakai untuk |
|---|---|---|
| `ink` | `#1b2b31` | teks isi |
| `morning-50` | `#fcfdf6` | latar halaman |
| `glacier-100` | `#dcf2f9` | tombol lembut, kepala tabel, kilau loading |
| `glacier-500` | `#3d9bbd` | grafik daerah pelanggan |
| `danger` | `#9b2c2c` | pesan error dan tombol hapus |

Setiap grafik memakai maksimal 3 warna: satu warna utama, aksen musim, dan abu-abu (kontrak `api-notes` §5). Grafik daerah pelanggan memakai `#3d9bbd` sebagai warna utamanya.

## Font

| Font | Kelas | Dipakai untuk |
|---|---|---|
| Inter (400, 500, 600) | `font-sans` | teks isi, tombol, form, tabel |
| Cormorant Garamond (500, 600, 700) | `font-display` | judul (`h1`, `h2`, `h3`) |
| Italianno | `font-script` | hiasan bergaya tulisan tangan |

## Komponen dasar

| Komponen | File | Catatan |
|---|---|---|
| Tombol | `components/ui/Button.jsx` | variant `primary`, `accent`, `soft`, `ghost`, `danger`; tinggi minimal 44px; bentuk pil |
| Isian form | `components/ui/Field.jsx` | label, isian, lalu bantuan atau error di bawahnya |
| Kartu | kelas `.card` | sudut besar, latar putih transparan, bayangan tipis |
| Dialog | `components/ui/Modal.jsx` | dipakai untuk tambah, ubah, hapus, impor |
| Pesan | `components/ui/Alert.jsx` | tone `error`, `success`, `info` |
| Notifikasi singkat | `components/ui/Toast.jsx` | konfirmasi setelah aksi berhasil |
| Memuat, error, kosong | `components/ui/DataState.jsx`, `Skeleton.jsx` | satu pola untuk semua data dari server |
| Halaman tabel | `components/ui/Pager.jsx` | pindah halaman |
| Tabel | kelas `.data-table` | di layar kecil tiap baris menjadi kartu |

## Aturan umum

- Teks antarmuka berbahasa Indonesia, tanpa emoji.
- Ikon hanya dari `lucide-react`.
- Fokus keyboard selalu terlihat (garis tepi `waters-600`).
- Animasi kilau dimatikan bila pengguna memilih "kurangi gerakan".
