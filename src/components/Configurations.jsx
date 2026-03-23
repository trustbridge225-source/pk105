import React from 'react';

const Configurations = ({ onOpenModal }) => {
  const configs = [
    {
      title: '3 BHK Premium',
      subtitle: 'Starting Variant',
      desc: 'Step into spacious, premium living with elegant layouts that feel open, calm, and private. It\'s the kind of luxury that fits daily life, yet still feels special.',
      price: 'Request Price',
      image: '/bedroom.png'
    },
    {
      title: '4 BHK Ultra Luxury',
      subtitle: 'Most Sought After',
      desc: 'Need more room to breathe? These larger homes bring extra privacy, bigger family spaces, and a stronger sense of exclusivity, without losing that quiet, luxury feel.',
      price: 'Request Price',
      image: '/living_room.png'
    },
    {
      title: 'Duplex Penthouse',
      subtitle: 'Featured Collection',
      desc: 'Two levels of pure statement living. Rare, expansive, and made for people who want the top-floor experience, with a sky-deck vibe that feels truly private.',
      price: 'Request Price',
      image: 'https://res.cloudinary.com/dkgo71mgz/image/upload/v1774079303/Prateek105Noida_d135ig.jpg'
    }
  ];

  return (
    <section id="floorplans" style={{ background: 'var(--bg-darker)', padding: '100px 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 className="serif" style={{ fontSize: '3rem', marginBottom: '20px' }}>
            Investment in <span className="gold-text">Luxury</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
            Choose Your Sanctuary. Every home at Prateek Canary is planned for spacious living, privacy, and a premium day-to-day feel.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
          {configs.map((conf, idx) => (
            <div key={idx} style={{
              display: 'flex',
              flexDirection: idx % 2 === 0 ? 'row' : 'row-reverse',
              alignItems: 'center',
              gap: '60px',
              background: '#0a0a0a',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.05)'
            }}>
              <div style={{ flex: '1' }}>
                <img src={conf.image} alt={conf.title} style={{
                  width: '100%',
                  height: '400px',
                  objectFit: 'cover',
                  display: 'block'
                }} />
              </div>
              
              <div style={{ flex: '1', padding: '40px' }}>
                <div style={{
                  color: 'var(--primary-color)',
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  fontSize: '0.8rem',
                  marginBottom: '10px',
                  fontWeight: '600'
                }}>
                  {conf.subtitle}
                </div>
                <h3 className="serif" style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
                  {conf.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '30px', fontSize: '1.1rem', lineHeight: '1.8' }}>
                  {conf.desc}
                </p>
                
                <div style={{ display: 'flex', gap: '20px' }}>
                  <button className="btn-primary" onClick={onOpenModal}>
                    {conf.price}
                  </button>
                  <button className="btn-outline" onClick={onOpenModal}>
                    Floor Plan
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Configurations;
