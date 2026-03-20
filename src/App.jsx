import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Arsenal from './pages/Arsenal';

function App() {
  // --- DARK MODE LOGIC ---
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <Router>
      <div className="min-h-screen bg-[#FFFCF5] dark:bg-gray-950 text-gray-900 dark:text-white font-sans overflow-x-hidden selection:bg-purple-300 dark:selection:bg-purple-600">
        
        {/* PERSISTENT HEADER WITH DARK MODE TOGGLE */}
        <Header isDark={isDark} setIsDark={setIsDark} />

        {/* PAGE CONTENT ROUTER */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/arsenal" element={<Arsenal />} />
        </Routes>
        
      </div>
    </Router>
  );
}

export default App;