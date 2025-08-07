import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Checkout from './pages/Checkout';
import { BrowserRouter as Router, Route, Routes, Navigate, Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <h1>Trang Chủ</h1>
      <p>Chào mừng đến với ứng dụng của bạn.</p>
      
      {/* Dòng mới: Thêm một Link để đi đến trang Checkout */}
      <Link to="/checkout">
        <button style={{ padding: '10px 15px', cursor: 'pointer' }}>
          Đi đến trang Checkout
        </button>
      </Link>
    </div>
  );
};

function App() {
  return (
    <Router>
      <div>
        <nav style={{ padding: '10px', backgroundColor: '#f0f0f0' }}>
          <Link to="/" style={{ marginRight: '15px' }}>Trang Chủ</Link>
          <Link to="/checkout">Checkout</Link>
        </nav>
        
        <hr />

        <div style={{ padding: '20px' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App
