const test = require("node:test");
const assert = require("node:assert");

const { tambah } = require("../index.js");

test("tambah(2, 3) harus 5", () => {
  assert.strictEqual(tambah(2, 3), 5);
});

test("tambah(-1, 1) harus 0", () => {
  assert.strictEqual(tambah(-1, 1), 0);
});
