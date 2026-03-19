import React, { useState } from 'react';
// IMPORTANT: Ensure this path is correct based on your folder structure!
import arsenalData from '../data/arsenal.json'; 

function Arsenal() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Safety Check: If JSON is empty or undefined, use empty array
  const tools = arsenalData || []; 

  // Dynamic Categories
  const uniqueCategories = ['All', ...new Set(tools.map(tool => tool.category))];

  // Filtering Logic
  const filteredTools = tools.filter(tool => {
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          tool.desc.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto mt-12 px-6 flex flex-col md:flex-row gap-8 pb-24">
      
      {/* SIDEBAR */}
      <aside className="w-full md:w-64">
        <div className="bg-white border-2 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_black] sticky top-8">
          <h2 className="text-xl font-black mb-4">Categories</h2>
          <div className="flex flex-col gap-2">
            {uniqueCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`w-full text-left px-4 py-2 font-bold rounded-lg border-2 border-black transition-all ${
                    activeCategory === cat ? 'bg-purple-500 text-white shadow-[2px_2px_0px_0px_black]' : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-black">{activeCategory} <span className="text-gray-400 text-xl">({filteredTools.length})</span></h1>
          <input 
            type="text" 
            placeholder="Search arsenal..." 
            className="border-2 border-black rounded-full px-6 py-2 shadow-[3px_3px_0px_0px_black]"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map(tool => (
            <div key={tool.id} className="bg-white border-2 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_black] hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-black mb-2">{tool.name}</h3>
              <p className="text-sm text-gray-500 mb-4">{tool.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {tool.tags.map(t => <span key={t} className="px-2 py-0.5 bg-yellow-100 border border-black rounded text-[10px] font-bold">{t}</span>)}
              </div>
              <a href={tool.link} target="_blank" className="block w-full text-center bg-green-400 border-2 border-black rounded-xl py-2 font-black shadow-[2px_2px_0px_0px_black]">Launch ↗</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Arsenal;