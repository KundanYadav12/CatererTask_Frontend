import React, { useState, useEffect } from 'react';
import { fetchCaterers } from '../services/api';
import Navbar from '../components/Navbar';
import CatererCard from '../components/CatererCard';
import SearchFilter from '../components/SearchFilter';
import { Loader2 } from 'lucide-react';

const Caterers = () => {
  const [caterers, setCaterers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [maxPrice, setMaxPrice] = useState(2000);

  useEffect(() => {
    const loadCaterers = async () => {
      setLoading(true);
      try {
        const data = await fetchCaterers({ 
          name: searchTerm, 
          maxPrice: maxPrice 
        });
        setCaterers(data);
      } catch (error) {
        console.error('Failed to fetch caterers');
      } finally {
        setLoading(false);
      }
    };

    // Debounce search
    const timeoutId = setTimeout(loadCaterers, 300);
    return () => clearTimeout(timeoutId);
  }, [searchTerm, maxPrice]);

  return (
    <div className="container">
      <Navbar />
      
      <header className="fade-in">
        <h1 className="title">Find Your Perfect Caterer</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '600px' }}>
          Explore the best catering services for your events. Search by name and filter by your budget.
        </p>
      </header>

      <SearchFilter 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        maxPrice={maxPrice} 
        setMaxPrice={setMaxPrice} 
      />

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
          <Loader2 className="animate-spin" style={{ color: 'var(--primary)' }} size={48} />
        </div>
      ) : (
        <>
          {caterers.length > 0 ? (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '2rem'
            }}>
              {caterers.map(caterer => (
                <CatererCard key={caterer.id} caterer={caterer} />
              ))}
            </div>
          ) : (
            <div className="glass fade-in" style={{ padding: '4rem', textAlign: 'center', borderRadius: 'var(--radius)' }}>
              <h2 style={{ color: 'var(--text-muted)' }}>No caterers found matching your criteria.</h2>
              <button 
                onClick={() => { setSearchTerm(''); setMaxPrice(2000); }}
                style={{ 
                  marginTop: '1rem', 
                  padding: '0.8rem 1.5rem', 
                  backgroundColor: 'var(--primary)', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '8px', 
                  cursor: 'pointer' 
                }}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </>
      )}

      {/* Global CSS for spinner animation */}
      <style>{`
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Caterers;
