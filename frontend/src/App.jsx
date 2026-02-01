import { useState } from "react";
import "./App.css";

function App() {
  const [address, setAddress] = useState("");
  const [transaksi, setTransaksi] = useState([]);
  const [ke, setKe] = useState("");
  const [jumlah, setJumlah] = useState("");

  const connectWallet = async () => {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    const walletAddress = accounts[0];
    setAddress(walletAddress);

    await fetch("http://localhost:5000/api/wallet", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address: walletAddress }),
    });

    const res = await fetch("http://localhost:5000/api/transaksi");
    const data = await res.json();
    setTransaksi(data.transaksi);
  };

  const kirimTransaksi = async () => {
    await fetch("http://localhost:5000/api/transaksi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ke, jumlah }),
    });

    const res = await fetch("http://localhost:5000/api/transaksi");
    const data = await res.json();
    setTransaksi(data.transaksi);

    setKe("");
    setJumlah("");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Web3 Wallet App</h1>
        <p className="subtitle">UAS Pemrograman Web</p>

        <button className="btn" onClick={connectWallet}>
          Connect Wallet
        </button>

        {address && (
          <>
            <p className="status">Status: Terhubung</p>
            <p className="address">Address: {address}</p>

            <h2>Kirim Transaksi (Simulasi)</h2>

            <input
              type="text"
              placeholder="Alamat tujuan"
              value={ke}
              onChange={(e) => setKe(e.target.value)}
              className="input"
            />

            <input
              type="number"
              placeholder="Jumlah ETH"
              value={jumlah}
              onChange={(e) => setJumlah(e.target.value)}
              className="input"
            />

            <button className="btn" onClick={kirimTransaksi}>
              Kirim Transaksi
            </button>

            <h2>Daftar Transaksi</h2>

            {transaksi.map((t) => (
              <div className="item" key={t.id}>
                <p><b>Dari:</b> {t.dari}</p>
                <p><b>Ke:</b> {t.ke}</p>
                <p className="amount">{t.jumlah}</p>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
