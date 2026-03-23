import React from 'react';

const Hero = ({ onOpenModal }) => {
  return (
    <section style={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.8)), url("https://res.cloudinary.com/dkgo71mgz/image/upload/v1774079303/Prateek105Noida_d135ig.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      textAlign: 'center',
      padding: '0 20px'
    }}>
      <div style={{
        maxWidth: '800px',
        animation: 'fadeIn 1.5s ease-out'
      }}>
        <h2 className="gold-text" style={{ textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '20px', fontSize: '1rem' }}>
          Sector 150, Noida
        </h2>
        
        <h1 className="serif" style={{ fontSize: '4.5rem', lineHeight: '1.2', marginBottom: '30px' }}>
          Where Life Sings<br />
          <span className="gold-text" style={{ fontStyle: 'italic' }}>With Luxury</span>
        </h1>
        
        <p style={{ fontSize: '1.2rem', marginBottom: '40px', color: '#e0e0e0', lineHeight: '1.8' }}>
          An Address That Defines Prestige.<br />
          Thoughtfully designed 3/4 BHK Flats & Duplex Penthouses in a low-density 12.55-acre estate.
        </p>
        
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <button className="btn-primary" onClick={onOpenModal} style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
            Get Price List
          </button>
          <button className="btn-outline" onClick={onOpenModal} style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
            Download Brochure
          </button>
        </div>
      </div>

      <div style={{
        position: 'absolute',
        bottom: '40px',
        left: '50%',
        transform: 'translateX(-50%)',
        animation: 'fadeIn 2s ease-out infinite alternate',
        color: 'var(--primary-color)'
      }}>
        &#x2193; Scroll to explore
      </div>
    </section>
  );
};

export default Hero;
