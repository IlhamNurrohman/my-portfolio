# Ilham Nurrohman — Portfolio

Portfolio pribadi untuk menampilkan pengalaman, keahlian, dan proyek pengembangan web.

**Website:** [ilhamnurrohman.github.io/my-portfolio](https://ilhamnurrohman.github.io/my-portfolio/)

## Teknologi

- Next.js App Router dengan static export
- React dan TypeScript
- Ant Design dan Framer Motion
- React Three Fiber untuk elemen 3D
- GitHub Pages untuk hosting

## Menjalankan secara lokal

```bash
npm ci
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Untuk membuat static build lokal:

```bash
npm run build
```

Hasil build tersedia di direktori `out/`.

## Fitur

- Portofolio proyek dengan halaman detail dan galeri gambar
- Dukungan bahasa Indonesia dan Inggris
- Tema terang dan gelap
- CV dengan layout Executive Gutter dan ATS, serta unduhan PDF
- Tampilan responsif untuk ponsel dan desktop

## Deploy ke GitHub Pages

Workflow [Deploy portfolio to GitHub Pages](.github/workflows/deploy-pages.yml) membuat static build dan menerbitkannya setiap ada push ke branch `main`. Workflow juga bisa dijalankan manual dari tab **Actions**.

Untuk mengaktifkan Pages pertama kali, buka **Settings → Pages** pada repository, lalu pilih **GitHub Actions** sebagai source di bagian **Build and deployment**. Setelah itu, jalankan ulang workflow deploy bila run sebelumnya gagal.

URL project site mengikuti nama repository:

```text
https://ilhamnurrohman.github.io/my-portfolio/
```
