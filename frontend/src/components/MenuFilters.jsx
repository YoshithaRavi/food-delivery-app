import React from 'react';
import { Search } from 'lucide-react';
import './MenuFilters.css';

const MenuFilters = ({ searchTerm, setSearchTerm, category, setCategory }) => {
  const categories = ['All', 'Veg', 'Non-Veg'];

  return (
    <div className="menu-filters">
      <div className="search-wrapper">
        <Search className="search-icon" size={20} />
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search for food..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="category-filters">
        {categories.map(cat => (
          <button
            key={cat}
            className={`category-btn ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MenuFilters;
