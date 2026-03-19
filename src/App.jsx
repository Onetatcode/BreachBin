import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Arsenal from './pages/Arsenal';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#FFFCF5] text-gray-900 font-sans overflow-x-hidden selection:bg-purple-300">
        
        {/* PERSISTENT NAVBAR */}
        <nav className="flex items-center justify-between px-8 py-4 mx-4 mt-4 bg-white border-2 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <Link to="/" className="flex items-center gap-2 font-black text-xl tracking-tighter">
            <div className="w-8 h-8 bg-green-400 border-2 border-black rounded-md flex items-center justify-center"><span className="text-sm">🛡️</span></div>
            Breach<span className="text-purple-600">Bin</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6 font-semibold text-sm">
            <Link to="/" className="hover:text-purple-600 transition-colors">Home</Link>
            <Link to="/arsenal" className="px-4 py-2 bg-purple-500 text-white border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-transform">Arsenal</Link>
            <Link to="/tips" className="hover:text-purple-600 transition-colors">Tips</Link>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-sm font-bold bg-pink-400 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-transform">
              Premium
            </button>
          </div>
        </nav>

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