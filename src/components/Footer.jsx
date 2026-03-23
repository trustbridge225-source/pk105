import React from 'react';

const Footer = ({ onOpenModal }) => {
  return (
    <footer style={{ background: '#050505', color: '#fff', borderTop: '1px solid rgba(212, 175, 55, 0.1)', padding: '60px 0 20px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '60px' }}>
          <div>
            <h3 className="serif gold-text" style={{ fontSize: '1.8rem', marginBottom: '20px' }}>PRATEEK CANARY</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '0.95rem' }}>
              Sector 150, Noida.<br />
              An address that defines prestige, offering 3/4 BHK premium residences & duplex penthouses.
            </p>
          </div>
          
          <div>
            <h4 style={{ fontSize: '1.2rem', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '10px' }}><a href="#about" style={{ color: 'var(--text-muted)' }}>About Project</a></li>
              <li style={{ marginBottom: '10px' }}><a href="#amenities" style={{ color: 'var(--text-muted)' }}>Amenities</a></li>
              <li style={{ marginBottom: '10px' }}><a href="#floorplans" style={{ color: 'var(--text-muted)' }}>Floor Plans</a></li>
              <li style={{ marginBottom: '10px' }}><a href="#location" style={{ color: 'var(--text-muted)' }}>Location Map</a></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ fontSize: '1.2rem', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', color: 'var(--text-muted)' }}>
              <a href="tel:+919654886622" style={{ color: 'var(--primary-color)', fontSize: '1.2rem', fontWeight: 'bold' }}>+91 73039 75006</a>
              <button className="btn-primary" onClick={onOpenModal} style={{ alignSelf: 'flex-start', padding: '10px 24px' }}>
                Request Callback
              </button>
            </div>
          </div>
        </div>
        
        <div style={{ 
          borderTop: '1px solid rgba(255,255,255,0.05)', 
          paddingTop: '30px', 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
          color: 'rgba(255,255,255,0.4)',
          fontSize: '0.85rem'
        }}>
          <div>
            &copy; Copyright 2026, all rights reserved with Prateek Group.
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#">T&C</a>
            <a href="#">Disclaimer</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
