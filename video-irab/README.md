# Nahwu — I‘rab

Episode edukasi berdasarkan audio dan naskah yang diberikan pemilik. Proyek terpisah; video lama tidak diubah.

- 1080×1920, 30 FPS; 2376 frame (79.2 s).
- Narasi asli dikonversi ke MP3 mono 96 kb/s tanpa mengubah isi atau tempo. Tanpa musik tambahan.
- Poppins dan Scheherazade New melalui @remotion/google-fonts.
- Waktu subtitle dirancang dari jeda waveform, sehingga merupakan perkiraan (bukan hasil forced alignment).
- Render: `npm ci && npm run typecheck && npm run build`.

GitHub Actions `Render Irab Video` menghasilkan video dan lembar preview.
