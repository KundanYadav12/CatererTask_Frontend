import React from 'react';
import { Search, Filter } from 'lucide-react';

const SearchFilter = ({ searchTerm, setSearchTerm, maxPrice, setMaxPrice }) => {
  return (
    <div className="glass" style={{
      padding: '1.5rem',
      borderRadius: 'var(--radius)',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '2rem',
      alignItems: 'center',
      marginBottom: '2.5rem',
      boxShadow: 'var(--shadow)'
    }}>
      <div style={{ flex: 1, minWidth: '250px', position: 'relative' }}>
        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
        <input 
          type="text" 
          placeholder="Search caterers by name..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 12px 12px 40px',
            borderRadius: '10px',
            border: '1px solid var(--border)',
            fontSize: '1rem',
            outline: 'none',
            transition: 'border-color 0.2s'
          }}
          onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
          onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
        />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '250px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
          <Filter size={18} /> Max Price: <span style={{ fontWeight: '600', color: 'var(--primary)' }}>₹{maxPrice}</span>
        </div>
        <input 
          type="range" 
          min="0" 
          max="2000" 
          step="50"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          style={{
            flex: 1,
            accentColor: 'var(--primary)',
            cursor: 'pointer'
          }}
        />
      </div>
    </div>
  );
};

export default SearchFilter;
