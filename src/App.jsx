import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Amenities from './components/Amenities';
import Configurations from './components/Configurations';
import Footer from './components/Footer';
import Modal from './components/Modal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Open modal on first load
  useEffect(() => {
    // Add a small delay so user sees the page first before the modal appears
    const timer = setTimeout(() => {
      setIsModalOpen(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      <Navbar onOpenModal={handleOpenModal} />
      <Hero onOpenModal={handleOpenModal} />
      
      {/* About / Video Section placeholder */}
      <section id="about" style={{ padding: '100px 20px', background: 'var(--bg-light)', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 className="serif" style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
            An Address That Defines <span className="gold-text">Prestige</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '40px' }}>
            What if your mornings started with wide, uninterrupted green views, not noise and clutter? That is the everyday at Prateek Canary. It is a super-luxury address in Sector 150, Noida, planned for people who want space, privacy, and a stronger sense of calm.
          </p>
        </div>
      </section>

      <Amenities onOpenModal={handleOpenModal} />
      <Configurations onOpenModal={handleOpenModal} />
      <Footer onOpenModal={handleOpenModal} />
      
      <Modal isOpen={isModalOpen} onClose={handleCloseModal} />
      
      {/* Floating Call Button for mobile/desktop */}
      <a href="tel:+917303975006" style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        background: 'var(--primary-color)',
        color: '#000',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '24px',
        boxShadow: '0 4px 20px rgba(212, 175, 55, 0.4)',
        zIndex: 99,
        animation: 'pulseGold 2s infinite'
      }}>
        &#9742;
      </a>
    </>
  );
}

export default App;
