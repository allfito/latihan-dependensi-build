const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

/** Menjumlahkan dua angka. */
function tambah(a, b) {
  return a + b
  // sengaja rusak: kurung kurawal tidak ditutup untuk menguji pipeline

app.get("/", (req, res) => {
  res.json({ message: "rusak" });
});

module.exports = { app, tambah };
