# Rupiah Naik — konten project Samarinda

Konten seputar penguatan rupiah per 4 Desember 2026, plus intro/outro logo Rumah Kaca.

## Isi
- `landing-page/index.html` — landing page "Rupiah Naik, tapi Belum Aman" (HTML tunggal, CSS inline).
- `video/out/` — video hasil render:
  - `Rupiah Naik 4 Des 2026.mp4` (30 detik, 9:16)
  - `Rumah Kaca Intro/Outro.mp4` (16:9) dan versi `Vertical` (9:16)
- `video/` — source Remotion (React) untuk merender ulang.

## Render ulang video
```bash
cd video
npm install
npx remotion render src/index.ts RupiahNaik "out/Rupiah Naik 4 Des 2026.mp4"
npx remotion render src/index.ts Intro "out/Rumah Kaca Intro.mp4"
```
Composition lain: `Outro`, `IntroVertical`, `OutroVertical`. Preview: `npx remotion studio src/index.ts`.

## Sumber data
Bloomberg (kurs spot penutupan 4 Des 2026), JISDOR Bank Indonesia. Informasi, bukan saran investasi.

## Lisensi aset
Font Montserrat (SIL Open Font License). Efek suara dibuat sendiri dalam kode.
