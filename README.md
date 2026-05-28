# My Personal Notes App

Aplikasi Catatan Pribadi berbasis React untuk proyek akhir Dicoding. Aplikasi ini dibuat dari starter project yang disediakan dan menyelesaikan kebutuhan Basic, Skilled, dan Advanced pada rubrik penilaian tanpa menambahkan framework UI lain.

Data catatan dikelola di state React selama aplikasi berjalan. Aplikasi belum menggunakan penyimpanan permanen, sehingga perubahan akan kembali ke data awal ketika halaman dimuat ulang.

## Fitur

- Menampilkan data catatan awal dari utilitas `getInitialData`.
- Menambahkan catatan baru melalui form terkontrol.
- Menghapus catatan dengan pembaruan state langsung.
- Mengarsipkan dan memindahkan kembali catatan dari arsip.
- Memisahkan daftar `Catatan Aktif` dan `Arsip` beserta jumlah itemnya.
- Mencari catatan berdasarkan judul atau isi secara case-insensitive.
- Menyorot kata kunci pencarian pada judul dan isi catatan menggunakan elemen `<mark>`.
- Mengelompokkan catatan berdasarkan bulan dan tahun pembuatan.
- Membatasi judul sampai 50 karakter melalui controlled state dan atribut input.
- Menolak submit apabila judul hanya berisi spasi.
- Menolak submit apabila isi catatan kurang dari 10 karakter.
- Menyediakan empty state yang konsisten untuk daftar kosong.

## Kesesuaian Review Mandiri

- Penguasaan array function: aplikasi menggunakan `map`, `filter`, `reduce`, dan `sort` untuk mengolah daftar catatan.
- Reusable component: aksi catatan menggunakan komponen `NoteActionButton`.
- State dan event management: state utama berada di `App.jsx`, sementara event dari form, pencarian, hapus, dan arsip dikirim melalui handler.
- Controlled form: input judul, isi catatan, dan pencarian dikontrol oleh state React.

## Alur Penggunaan

1. Tulis judul catatan pada input judul.
2. Tulis isi catatan dengan minimal 10 karakter.
3. Tekan tombol `Buat` untuk menambahkan catatan baru ke daftar aktif.
4. Gunakan kolom pencarian untuk memfilter catatan berdasarkan judul atau isi.
5. Gunakan tombol `Arsipkan` untuk memindahkan catatan aktif ke arsip.
6. Gunakan tombol `Pindahkan` untuk mengembalikan catatan arsip ke daftar aktif.
7. Gunakan tombol `Delete` untuk menghapus catatan.

## Validasi Form

- Judul wajib diisi, tidak boleh hanya berisi spasi, dan dibatasi sampai 50 karakter.
- Counter sisa karakter judul diperbarui secara langsung.
- Isi catatan wajib diisi dengan minimal 10 karakter.
- Pesan error ditampilkan ketika judul atau isi catatan belum memenuhi validasi.
- Form akan dikosongkan kembali setelah catatan berhasil dibuat.

## Teknologi

- React
- React DOM
- Vite
- ESLint

## Kebutuhan Sistem

- Node.js versi 18 atau lebih baru.
- npm untuk instalasi dependency dan menjalankan script proyek.

## Struktur Utama

```text
src/
  components/
    App.jsx
    NoteActionButton.jsx
    NoteInput.jsx
    NoteItem.jsx
    NoteSearch.jsx
    NotesList.jsx
  styles/
    style.css
  utils/
    index.js
  index.jsx
```

## Komponen

`App.jsx` mengelola state utama aplikasi, termasuk daftar catatan, pencarian, penambahan, penghapusan, arsip, pemisahan catatan aktif dan arsip, serta pengurutan berdasarkan tanggal terbaru.

`NoteInput.jsx` berisi form terkontrol untuk membuat catatan baru, validasi panjang isi, dan penghitung sisa karakter judul.

`NoteSearch.jsx` berisi input pencarian yang mengirimkan kata kunci ke state utama.

`NotesList.jsx` merender daftar catatan, empty state, dan pengelompokan catatan per bulan-tahun.

`NoteItem.jsx` menampilkan satu catatan, format tanggal, highlight pencarian, serta aksi catatan.

`NoteActionButton.jsx` adalah komponen tombol reusable untuk aksi hapus dan arsip.

## Manajemen State

State utama berada di `App.jsx` agar alur data tetap satu arah. Komponen anak menerima data dan handler melalui props, lalu mengirimkan event perubahan ke `App.jsx`.

Operasi array yang digunakan:

- `map` untuk merender daftar catatan dan toggle status arsip.
- `filter` untuk menghapus catatan, memisahkan catatan aktif dan arsip, serta menerapkan pencarian.
- `reduce` untuk mengelompokkan catatan berdasarkan kombinasi bulan dan tahun.
- `sort` untuk menampilkan catatan terbaru terlebih dahulu.

## Data-testid

Atribut `data-testid` dari starter project tetap dipertahankan agar kompatibel dengan pengujian otomatis. Atribut tambahan untuk fitur pencarian, arsip, counter karakter, dan grouping juga tersedia sesuai kebutuhan rubrik Skilled dan Advanced.

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Setelah server berjalan, buka URL yang ditampilkan oleh Vite di terminal.

Untuk melihat hasil build produksi secara lokal:

```bash
npm run build
npm run serve
```

## Script

| Script | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan development server Vite. |
| `npm run build` | Membuat build produksi. |
| `npm run serve` | Menjalankan preview hasil build. |

## Linting

```bash
npx eslint src
```

## Catatan Pengumpulan

- Proyek ini menggunakan React dan `react-dom`.
- Kode tidak diminify secara manual.
- Berkas yang dihasilkan otomatis oleh instalasi dependency atau proses build tidak perlu disertakan saat membuat ZIP pengumpulan.
- Instruksi proyek digunakan sebagai acuan pengerjaan, tetapi tidak perlu dijelaskan ulang di README ini.

## Status Verifikasi

Pemeriksaan terakhir:

```bash
npm run build
npx eslint src
```

Keduanya berhasil dijalankan setelah dependency proyek tersedia.
