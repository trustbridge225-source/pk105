import React from 'react';

const Amenities = ({ onOpenModal }) => {
  const cards = [
    {
      title: 'Panoramic Green Views',
      desc: 'Open Green Vistas That Make Every Day Feel Lighter.',
      icon: '🌿'
    },
    {
      title: 'Private Party Deck',
      desc: 'Your Own Sky-High Space To Host, Celebrate, Or Simply Unwind.',
      icon: '🥂'
    },
    {
      title: 'World-Class Clubhouse',
      desc: 'Wellness, Recreation, And Social Spaces Built For Comfort And Class.',
      icon: '🏛️'
    },
    {
      title: 'Low-Density Living',
      desc: 'Just 664 Homes In 12.55 Acres, So You Get Real Breathing Room.',
      icon: '🏡'
    }
  ];

  return (
    <section id="amenities" className="section container" style={{ padding: '120px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h2 className="serif" style={{ fontSize: '3rem', marginBottom: '20px' }}>
          What Makes It Feel <span className="gold-text">Super Luxurious?</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
          At Prateek Canary, luxury isn't something you read on a brochure. You feel it the moment you enter, and you keep noticing it in the small details that shape your everyday.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '40px',
        marginBottom: '60px'
      }}>
        {cards.map((card, idx) => (
          <div key={idx} style={{
            background: 'linear-gradient(145deg, #111111, #080808)',
            padding: '40px 30px',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
            transition: 'transform 0.4s ease, box-shadow 0.4s ease',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-10px)';
            e.currentTarget.style.boxShadow = '0 15px 40px rgba(212, 175, 55, 0.1)';
            e.currentTarget.style.border = '1px solid rgba(212, 175, 55, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
            e.currentTarget.style.border = '1px solid rgba(255, 255, 255, 0.05)';
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '20px', color: 'var(--primary-color)' }}>
              {card.icon}
            </div>
            <h3 className="serif" style={{ fontSize: '1.4rem', marginBottom: '15px', color: '#fff' }}>
              {card.title}
            </h3>
            <p style={{ color: '#aaa', lineHeight: '1.7', fontSize: '0.95rem' }}>
              {card.desc}
            </p>
          </div>
        ))}
      </div>
      
      <div style={{ textAlign: 'center' }}>
        <button className="btn-outline" onClick={onOpenModal} style={{ padding: '15px 40px', fontSize: '1.1rem' }}>
          Download Features List
        </button>
      </div>
    </section>
  );
};

export default Amenities;
