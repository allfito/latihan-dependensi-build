# Studi Kasus 3 — Dependensi Usang & Rentan: Rencana Perbaikan

## Skenario
npm audit melaporkan 12 vulnerability (3 critical); tim panik ingin
`npm audit fix --force` langsung ke main.

## Langkah 1 — Klasifikasi (temuan nyata pada repo ini)
| # | Paket | Severity | Jenis | Versi rentan | Versi aman |
|---|---|---|---|---|---|
| 1 | express | high | direct | <=4.22.2 | 4.22.3 |
| 2 | lodash | high | direct (latihan) | <=4.17.23 | 4.18.1 |
| 3 | body-parser | high | transitive | <=1.20.8 | via express 4.22.3 |
| 4 | path-to-regexp | high | transitive | <=0.1.12 | via express 4.22.3 |
| 5 | qs | moderate | transitive | <=6.16.0 | via express 4.22.3 |
| 6 | cookie | low | transitive | <0.7.0 | via express 4.22.3 |
| 7 | send | low | transitive | <0.19.0 | via express 4.22.3 |
| 8 | serve-static | low | transitive | <=1.16.0 | via express 4.22.3 |

Total: 8 vulnerability (3 low, 1 moderate, 4 high) — tanpa critical.

## Langkah 2 — Prioritas
Critical/high dulu; pisahkan direct vs transitive (perbaikan transitive cukup
dengan update direct dependency ke versi aman).

## Langkah 3-5 — Perbaikan Bertahap (dikerjakan di branch main repo latihan)
1. `npm audit fix` (non-breaking) -> tidak berdaya: semua versi di-pin exact
   (perbaikan di luar range yang dinyatakan).
2. `npm audit fix --force` -> express 4.18.2 -> 4.22.3, lodash 4.17.15 -> 4.18.1
   (tetap major 4, bukan breaking change) -> 0 vulnerabilities.
3. Kunci ulang exact (`--save-exact`) agar tetap deterministik.
4. Verifikasi: npm run build + npm test lulus sebelum commit.

## Langkah 6 — Pencegahan
Aktifkan Dependabot (.github/dependabot.yml) agar update keamanan tidak menumpuk.

## Langkah 7 — Dokumentasi
Catatan ini + commit "fix: bump pinned dependencies to patched versions after
audit" + bukti npm audit bersih pada transkrip Latihan 4.
