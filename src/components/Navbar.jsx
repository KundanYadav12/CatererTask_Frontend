import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar glass fade-in" style={{
      padding: '1rem 2rem',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '2rem',
      borderRadius: '0 0 var(--radius) var(--radius)'
    }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
        <span style={{ color: 'var(--accent)' }}>Caterers</span>NearMe
      </div>
      <div style={{ display: 'flex', gap: '2rem' }}>
        <a href="#" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: '500' }}>Home</a>
        <a href="#/caterers" style={{ textDecoration: 'none', color: 'var(--primary)', fontWeight: '600' }}>Explore</a>
        <a href="#" style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: '500' }}>About</a>
      </div>
    </nav>
  );
};

export default Navbar;
