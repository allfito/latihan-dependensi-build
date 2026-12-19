# Studi Kasus 1 — Dependency Hell: Dokumen Keputusan

## Skenario
Service A membutuhkan libX@1.x, Service B membutuhkan libX@2.x (breaking change),
keduanya harus berjalan di satu server.

## Identifikasi Konflik
- Service A: `npm ls libX` -> libX@1.4.0
- Service B: `npm ls libX` -> libX@2.1.0
- Satu runtime Node.js hanya memiliki satu resolved tree -> tidak bisa memenuhi keduanya.

## Strategi yang Dipilih: Isolasi Container (rekomendasi)
Setiap service memiliki Dockerfile & container sendiri:
- Service A: Dockerfile sendiri, npm ci, libX@1.x terkunci lockfile.
- Service B: Dockerfile sendiri, npm ci, libX@2.x terkunci lockfile.
- Tidak ada node_modules bersama -> konflik resolusi hilang.

## Alternatif yang Dipertimbangkan
| Strategi | Kelebihan | Kekurangan |
|---|---|---|
| Isolasi container | Bebas konflik versi, deploy mandiri | Image lebih banyak, memori lebih besar |
| npm workspaces (monorepo) | Satu repo, berbagi kode mudah | Constraint versi tetap harus dijaga |
| Dependency resolution (resolutions/BOM) | Tetap satu runtime | Versi dipaksa seragam -> risiko regresi |

## Keputusan & Trade-off
Isolasi container dipilih: konflik dependensi hilang sepenuhnya, biaya resource
tambahan (2 image kecil) dapat ditoleransi. Bukti: Dockerfile multi-stage pada
repo ini + package-lock.json ter-commit.
