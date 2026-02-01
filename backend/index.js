const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let currentWallet = "";

// data transaksi
let transaksi = [
  {
    id: 1,
    dari: "0xAAA111",
    ke: "0xBBB222",
    jumlah: "0.01 ETH",
  },
];

// terima wallet
app.post("/api/wallet", (req, res) => {
  const { address } = req.body;
  currentWallet = address;

  res.json({
    message: "Wallet diterima",
    address,
  });
});

// ambil transaksi
app.get("/api/transaksi", (req, res) => {
  res.json({
    wallet: currentWallet,
    transaksi,
  });
});

// SIMULASI kirim transaksi
app.post("/api/transaksi", (req, res) => {
  const { ke, jumlah } = req.body;

  if (!ke || !jumlah) {
    return res.status(400).json({ message: "Data tidak lengkap" });
  }

  const newTx = {
    id: transaksi.length + 1,
    dari: currentWallet,
    ke,
    jumlah: `${jumlah} ETH`,
  };

  transaksi.push(newTx);

  console.log("Transaksi baru:", newTx);

  res.json({
    message: "Transaksi berhasil (simulasi)",
    transaksi: newTx,
  });
});

app.listen(5000, () => {
  console.log("Server backend berjalan di http://localhost:5000");
});
