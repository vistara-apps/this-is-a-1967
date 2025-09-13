import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import Models from './pages/Models';

function App() {
  const [userRole, setUserRole] = useState('consumer'); // 'consumer' or 'provider'

  return (
    <Router>
      <div className="min-h-screen bg-bg">
        <Header userRole={userRole} setUserRole={setUserRole} />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard userRole={userRole} />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/models" element={<Models />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;