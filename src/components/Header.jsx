import React from 'react';
import { Link } from 'react-router-dom';

function Header({ isDark, setIsDark }) {
  return (
    <nav className="flex items-center justify-between px-8 py-4 mx-4 mt-4 bg-white dark:bg-gray-900 border-2 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)]">
      <Link to="/" className="flex items-center gap-2 font-black text-xl tracking-tighter text-gray-900 dark:text-white">
        <div className="w-8 h-8 bg-green-400 border-2 border-black rounded-md flex items-center justify-center"><span className="text-sm">🛡️</span></div>
        Breach<span className="text-purple-600 dark:text-purple-400">Bin</span>
      </Link>
      
      <div className="hidden md:flex items-center gap-6 font-semibold text-sm text-gray-900 dark:text-gray-100">
        <Link to="/" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Home</Link>
        <Link to="/arsenal" className="px-4 py-2 bg-purple-500 text-white border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-transform dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.1)]">Arsenal</Link>
        <Link to="/tips" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Tips</Link>
      </div>
      
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setIsDark(!isDark)}
          className="px-4 py-2 text-sm font-bold bg-yellow-400 dark:bg-gray-700 text-gray-900 dark:text-yellow-400 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.1)] hover:-translate-y-0.5 transition-transform"
        >
          {isDark ? '☀️ Light' : '🌙 Dark'}
        </button>
        <button className="px-4 py-2 text-sm font-bold bg-pink-400 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-transform dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.1)]">
          Premium
        </button>
      </div>
    </nav>
  );
}

export default Header;
