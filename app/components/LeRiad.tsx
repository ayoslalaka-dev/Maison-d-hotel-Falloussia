'use client';

import Image from 'next/image';

export default function LeRiad() {
  return (
    <section id="le-riad" className="section le-riad">
      <div className="container">
        <div className="riad-grid">
          {/* Image */}
          <div className="riad-image-wrapper">
            <div className="riad-image img-frame" style={{ position: 'relative', height: '500px' }}>
              <Image
                src="/entree-riad.jpg"
                alt="Entrée du Riad Falloussia"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>

          {/* Content */}
          <div className="riad-content">
            <h2 className="section-title">Le Riad</h2>

            <h3 className="riad-subtitle">
              Un héritage familial au cœur de Meknès
            </h3>

            <p className="riad-description">
              Nichée dans la médina historique de Meknès, le Riad Felloussia incarne
              l&apos;essence même de l&apos;hospitalité marocaine authentique. À deux pas de la célèbre
              place El Hedim et de la majestueuse porte Bab Mansour, notre demeure
              ancestrale est une invitation au voyage et à la détente, offrant une vue imprenable sur les trésors de la cité impériale.
            </p>

            <div className="riad-features">
              <div className="icon-box">
                <div className="icon-box-icon">📍</div>
                <div className="icon-box-content">
                  <h4>Emplacement Privilégié</h4>
                  <p>Au cœur de la Médina, près du Palais Royal, du golf, du musée Dar Jamaï et de la Medersa Bou Inania</p>
                </div>
              </div>

              <div className="icon-box">
                <div className="icon-box-icon">🏛️</div>
                <div className="icon-box-content">
                  <h4>Architecture Authentique</h4>
                  <p>Patio central avec jardin et fontaine, respectant la tradition des riads marocains</p>
                </div>
              </div>

              <div className="icon-box">
                <div className="icon-box-icon">🛏️</div>
                <div className="icon-box-content">
                  <h4>4 Suites d&apos;Exception</h4>
                  <p>Suites richement décorées, spacieuses et modernes avec salon privé et salle de bain privative</p>
                </div>
              </div>

              <div className="icon-box">
                <div className="icon-box-icon">👁️</div>
                <div className="icon-box-content">
                  <h4>Vue Imprenable</h4>
                  <p>Magnifique vue sur la place El Hedim et la porte Bab Mansour depuis notre terrasse</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="info-grid">
          {/* ... existing cards ... */}
        </div>

        {/* Interior Gallery */}
        <div className="riad-gallery">
          <h3 className="gallery-title">L&apos;art de vivre au Riad</h3>
          <div className="gallery-grid">
            <div className="gallery-item">
              <Image src="/riad-interieur-1.jpg" alt="Intérieur Riad 1" fill style={{ objectFit: 'cover', borderRadius: '8px' }} />
            </div>
            <div className="gallery-item">
              <Image src="/riad-interieur-2.jpg" alt="Intérieur Riad 2" fill style={{ objectFit: 'cover', borderRadius: '8px' }} />
            </div>
            <div className="gallery-item">
              <Image src="/riad-interieur-3.jpg" alt="Intérieur Riad 3" fill style={{ objectFit: 'cover', borderRadius: '8px' }} />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* ... existing styles ... */
        .riad-gallery {
          margin-top: 4rem;
        }
        .gallery-title {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          text-align: center;
          margin-bottom: 2rem;
          color: var(--color-dark);
        }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        .gallery-item {
          position: relative;
          height: 300px;
          overflow: hidden;
          transition: transform 0.3s ease;
        }
        .gallery-item:hover {
          transform: scale(1.02);
        }
        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: 1fr;
          }
        }
        .le-riad {
          background: var(--color-light-gray);
        }

        .riad-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          margin-bottom: 4rem;
        }

        .riad-image-wrapper {
          position: relative;
        }

        .riad-image {
          position: relative;
          overflow: hidden;
        }

        .riad-subtitle {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 500;
          color: var(--color-dark);
          margin-bottom: 1.5rem;
        }

        .riad-description {
          font-size: 1rem;
          line-height: 1.8;
          color: var(--color-gray);
          margin-bottom: 2rem;
        }

        .riad-features {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .icon-box-content h4 {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 500;
          margin-bottom: 0.25rem;
        }

        .icon-box-content p {
          font-size: 0.9rem;
          color: var(--color-gray);
          margin: 0;
        }

        /* Info Cards */
        .info-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .info-card {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: var(--shadow-card);
          transition: var(--transition-base);
        }

        .info-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-hover);
        }

        .info-icon {
          font-size: 2rem;
          margin-bottom: 1rem;
        }

        .info-card h4 {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 500;
          margin-bottom: 1rem;
          color: var(--color-dark);
        }

        .info-card ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .info-card li {
          font-size: 0.9rem;
          color: var(--color-gray);
          padding: 0.5rem 0;
          border-bottom: 1px solid var(--color-sand);
          position: relative;
          padding-left: 1rem;
        }

        .info-card li:last-child {
          border-bottom: none;
        }

        .info-card li::before {
          content: '•';
          color: var(--color-primary);
          position: absolute;
          left: 0;
          font-weight: bold;
        }

        @media (max-width: 968px) {
          .riad-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .riad-image-wrapper {
            order: -1;
          }

          .info-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
