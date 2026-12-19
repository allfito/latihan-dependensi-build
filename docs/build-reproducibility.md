# Studi Kasus 2 — Build Tidak Reproducible: Laporan Diagnosis

## Gejala
Build di laptop developer sukses, di CI gagal dengan error "module not found".

## Diagnosis 5 Langkah (urut)
| # | Langkah | Perintah | Temuan pada proyek bermasalah | Status repo ini |
|---|---|---|---|---|
| 1 | Cek lockfile | git ls-files \| grep lock | package-lock.json tidak di-commit | ter-commit |
| 2 | Cek perintah install | grep "npm ci" ci.yml | CI memakai npm install | memakai npm ci |
| 3 | Cek versi Node | cat .nvmrc | tidak ada .nvmrc / CI tidak membaca | ada, dibaca via node-version-file |
| 4 | Cek cache CI | grep "cache:" ci.yml | cache key tidak berbasis lockfile | cache: npm (berbasis lockfile) |
| 5 | Cek environment | grep "process.env" index.js | variabel env memengaruhi build tanpa default | PORT punya default |

## Akar Masalah
Lockfile tidak ter-commit + CI memakai npm install -> resolusi transitive
dependency berbeda antar mesin -> "module not found" di CI.

## Perbaikan Standar yang Diterapkan
1. Commit package-lock.json (tidak di-gitignore).
2. npm install -> npm ci di CI.
3. .nvmrc + node-version-file di actions/setup-node.
4. Cache key berbasis lockfile (cache: npm).
5. Variabel environment diberi nilai default.

## Bukti Pipeline Hijau
Lihat bagian Latihan 6 pada transkrip (run Actions hijau, 4 job success).
