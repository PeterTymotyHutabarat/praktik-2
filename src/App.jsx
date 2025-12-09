import React, { useState, useEffect } from 'react';
import './App.css';
import ProductCard from "./compponents/ProductCard.jsx";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTime, setActiveTime] = useState(0);
  const [totalActiveTime, setTotalActiveTime] = useState(0);
  const [intervalId, setIntervalId] = useState(null);

  const userData = {
    name: "Peter Tymoty Hutabarat",
    nim: "4233550021",
    class: "PSIK 23C",
    major: "Ilmu Komputer",
    joinDate: "2025-10-16"
  };

  const handleLoginToggle = () => {
    if (!isLoggedIn) {
      setIsLoggedIn(true);
      const id = setInterval(() => {
        setActiveTime(prev => prev + 1);
        setTotalActiveTime(prev => prev + 1);
      }, 1000);
      setIntervalId(id);
    } else {
      setIsLoggedIn(false);
      clearInterval(intervalId);
      setActiveTime(0);
    }
  };

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h} jam ${m} menit ${s} detik`;
  };

  useEffect(() => {
    return () => clearInterval(intervalId);
  }, [intervalId]);

  return (
    <div className="App" style={{ display: 'flex', gap: '30px', padding: '20px', fontFamily: 'Arial' }}>
      {/* Bagian kiri: Info Mahasiswa */}
      <div style={{ flex: 1 }}>
        <h1>Demo JSX dan Rendering</h1>
        <button onClick={handleLoginToggle}>
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>

        {isLoggedIn && (
          <div style={{
            marginTop: '20px',
            padding: '15px',
            borderRadius: '8px',
            backgroundColor: '#d4edda',
            border: '2px solid #36c86b'
          }}>
            <h2>Informasi Mahasiswa</h2>
            <p><strong>Nama:</strong> {userData.name}</p>
            <p><strong>NIM:</strong> {userData.nim}</p>
            <p><strong>Kelas:</strong> {userData.class}</p>
            <p><strong>Prodi:</strong> {userData.major}</p>
            <p><strong>Tanggal Bergabung:</strong> {userData.joinDate}</p>
            <p><strong>Waktu Aktif Sekarang:</strong> {formatTime(activeTime)}</p>
            <p><strong>Total Waktu Aktif:</strong> {formatTime(totalActiveTime)}</p>
          </div>
        )}

        <div style={{
          marginTop: '15px',
          padding: '10px',
          borderRadius: '5px',
          backgroundColor: isLoggedIn ? '#d4edda' : '#f8d7da',
          border: `2px solid ${isLoggedIn ? '#36c86b' : '#f56c6b'}`
        }}>
          <p>Status: {isLoggedIn ? '✅ Berhasil Login' : '❌ Belum Login'}</p>
        </div>
      </div>

      {/* Bagian kanan: Produk */}
      <div style={{ flex: 1 }}>
        <h2>Daftar Produk</h2>
        <ProductCard name="Laptop Asus ROG" price={18000000} isAvailable={true} />
        <ProductCard name="Keyboard Logitech" price={650000} isAvailable={false} />
        <ProductCard name="Monitor Samsung 24”" price={2100000} isAvailable={true} />
      </div>
    </div>
  );
}

export default App;
