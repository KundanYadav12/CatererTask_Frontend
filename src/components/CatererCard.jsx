import React from 'react';
import { Star, MapPin, Utensils, IndianRupee } from 'lucide-react';

const CatererCard = ({ caterer }) => {
  return (
    <div className="card fade-in" style={{
      backgroundColor: 'var(--bg-card)',
      borderRadius: 'var(--radius)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-10px)';
      e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'var(--shadow)';
    }}>
      <div style={{
        height: '180px',
        background: `linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)`,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '2rem',
        fontWeight: 'bold'
      }}>
        {caterer.name.charAt(0)}
        <div style={{
          position: 'absolute',
          bottom: '10px',
          right: '10px',
          backgroundColor: 'rgba(0,0,0,0.6)',
          padding: '2px 8px',
          borderRadius: '20px',
          fontSize: '0.8rem',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <Star size={12} fill="#fbbf24" color="#fbbf24" /> {caterer.rating}
        </div>
      </div>
      
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{caterer.name}</h3>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.8rem' }}>
          <MapPin size={14} /> {caterer.location}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1rem' }}>
          {caterer.cuisines.map((cuisine, idx) => (
            <span key={idx} style={{
              fontSize: '0.75rem',
              backgroundColor: '#f1f5f9',
              color: 'var(--text-muted)',
              padding: '2px 10px',
              borderRadius: '12px',
              border: '1px solid var(--border)'
            }}>
              {cuisine}
            </span>
          ))}
        </div>

        <div style={{ 
          marginTop: 'auto', 
          borderTop: '1px solid var(--border)', 
          paddingTop: '1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <Utensils size={14} /> starting from
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center' }}>
            <IndianRupee size={18} /> {caterer.pricePerPlate}
            <span style={{ fontSize: '0.8rem', fontWeight: '400', color: 'var(--text-muted)', marginLeft: '4px' }}>/plate</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CatererCard;
