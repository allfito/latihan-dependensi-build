const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

/** Menjumlahkan dua angka. */
function tambah(a, b) {
  return a + b;
}

app.get("/", (req, res) => {
  res.json({
    message: "Latihan Pertemuan 13 - Standar Pengelolaan Dependensi dan Build",
    hasil: tambah(2, 3),
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
}

module.exports = { app, tambah };
