'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="hero">
      {/* Background Image/Video Overlay */}
      <div className="hero-overlay"></div>
      <div className="video-container">
        <iframe
          src="https://www.youtube.com/embed/-QEfehgc3yE?autoplay=1&mute=1&loop=1&playlist=-QEfehgc3yE&controls=0&showinfo=0&rel=0"
          title="Riad Felloussia Video"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          className="video-iframe"
        ></iframe>
      </div>
      <Image
        src="/hero-bg.jpg"
        alt="Patio du Riad Falloussia"
        fill
        style={{ objectFit: 'cover', opacity: 0.1 }}
        priority
      />

      {/* Content */}
      <div className="hero-content">
        <div className="hero-star animate-fade-scale">✦</div>

        <h1 className="hero-title animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Riad Felloussia Meknès
        </h1>

        <p className="hero-tagline animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          Une Oasis de Sérénité & d&apos;Élégance Impériale
        </p>

        <p className="hero-description animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          Découvrez l&apos;art de vivre marocain dans sa forme la plus pure. Le Riad Felloussia vous invite à une immersion totale entre luxe, tradition et hospitalité légendaire au cœur de la Médina de Meknès.
        </p>

        <div className="hero-buttons animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <Link href="#reserver" className="btn btn-primary hero-btn">
            Réserver maintenant
          </Link>
          <Link href="#le-riad" className="btn btn-outline-light hero-btn">
            Découvrir le Riad
          </Link>
        </div>

        {/* Feature Icons */}
        <div className="hero-features">
          <div className="hero-feature">
            <span className="feature-icon">🖐️</span>
            <span className="feature-label">KHMISSA</span>
          </div>
          <div className="hero-feature">
            <span className="feature-icon">🏺</span>
            <span className="feature-label">ARTISANAT</span>
          </div>
          <div className="hero-feature">
            <span className="feature-icon">🏛️</span>
            <span className="feature-label">PATRIMOINE</span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="scroll-line"></div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 0;
        }

        .hero-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .video-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .video-iframe {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100vw;
          height: 56.25vw; /* 16:9 ratio */
          min-height: 100vh;
          min-width: 177.77vh; /* 16:9 ratio */
          transform: translate(-50%, -50%);
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            to bottom,
            rgba(44, 24, 16, 0.4) 0%,
            rgba(44, 24, 16, 0.6) 50%,
            rgba(44, 24, 16, 0.8) 100%
          );
          z-index: 1;
        }



        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          color: white;
          padding: 2rem;
          max-width: 800px;
        }

        .hero-star {
          font-size: 1.5rem;
          color: var(--color-primary);
          margin-bottom: 1rem;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .hero-title {
          font-family: var(--font-brand);
          font-size: 5.5rem; /* Increased size for impact */
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: white;
          letter-spacing: 0.02em;
          text-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }

        .hero-tagline {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-style: italic;
          color: var(--color-primary-light);
          margin-bottom: 1rem;
        }

        .hero-description {
          font-size: 1.1rem;
          opacity: 0.9;
          margin-bottom: 2.5rem;
          line-height: 1.6;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }

        .hero-btn {
          min-width: 180px;
        }

        .hero-features {
          display: flex;
          gap: 3rem;
          justify-content: center;
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
        }

        .hero-feature {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .feature-icon {
          font-size: 1.5rem;
        }

        .feature-label {
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          opacity: 0.9;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
        }

        .scroll-line {
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, white, transparent);
          animation: scrollPulse 1.5s infinite;
        }

        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(0.8); }
          50% { opacity: 1; transform: scaleY(1); }
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          
          .hero-tagline {
            font-size: 1.2rem;
          }

          .hero-features {
            gap: 1.5rem;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </section>
  );
}
