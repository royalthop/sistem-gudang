const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Server Gudang Jalan 🚀");
});

app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});

app.get("/barang", (req, res) => {
  res.json([
    { nama: "Laptop", stok: 10 },
    { nama: "Mouse", stok: 50 }
  ]);
});