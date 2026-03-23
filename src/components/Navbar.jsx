import React from 'react';
import logo from '../assets/pklg.png';

const Navbar = ({ onOpenModal }) => {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px 40px',
      background: 'rgba(10, 10, 10, 0.9)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 2px 20px rgba(0,0,0,0.5)',
      zIndex: 100,
      borderBottom: '1px solid rgba(212, 175, 55, 0.2)'
    }}>
      <div className="logo serif gold-text" style={{ fontSize: '1.8rem', fontWeight: 700, letterSpacing: '2px' }}>
        <img src={logo} alt="Logo" style={{ height: '40px', marginRight: '10px' }} />
      </div>
      
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        <a href="#about" style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>About</a>
        <a href="#amenities" style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Amenities</a>
        <a href="#floorplans" style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Floor Plans</a>
        <a href="#location" style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Location</a>
        
        <a href="tel:+919654886622" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px', 
          color: 'var(--primary-color)' 
        }}>
          <span>&#9742;</span> +91 73039 75006
        </a>
        
        <button className="btn-primary" onClick={onOpenModal}>
          Enquire Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
