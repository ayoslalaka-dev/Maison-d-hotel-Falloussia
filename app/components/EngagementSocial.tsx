'use client';

import Image from 'next/image';

const initiatives = [
  {
    id: 1,
    icon: '🌙',
    title: 'Iftars Solidaires',
    description: 'Chaque Ramadan, nous ouvrons nos portes aux plus démunis pour partager le repas du soir',
  },
  {
    id: 2,
    icon: '📚',
    title: 'Bourses Étudiantes',
    description: 'Soutien aux jeunes étudiants de la région pour poursuivre leurs études',
  },
  {
    id: 3,
    icon: '🏺',
    title: 'Artisans Locaux',
    description: 'Partenariats avec les artisans de la médina pour préserver les savoir-faire',
  },
  {
    id: 4,
    icon: '❤️',
    title: 'Actions Communautaires',
    description: "Notre équipe s'implique régulièrement dans la vie du quartier",
  },
];

const stats = [
  { number: '500+', label: 'Repas offerts' },
  { number: '15', label: 'Bourses accordées' },
  { number: '12', label: 'Artisans partenaires' },
];

export default function EngagementSocial() {
  return (
    <section id="engagement" className="section engagement">
      <div className="container">
        <div className="section-header">
          <span className="section-label">NOTRE CŒUR</span>
          <h2 className="section-title section-title-center">Engagement Social</h2>
          <p className="section-subtitle">
            Le Riad Felloussia est plus qu&apos;une maison d&apos;hôtes. C&apos;est un lieu de partage
            où l&apos;hospitalité va au-delà des murs
          </p>
        </div>

        <div className="engagement-grid">
          {/* Left Image with Stats */}
          <div className="engagement-media">
            <div className="engagement-image img-frame" style={{ position: 'relative', height: '350px' }}>
              <Image
                src="/engagement-social.png"
                alt="Repas solidaire au Riad Felloussia"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>

            {/* Stats Bar */}
            <div className="stats-bar">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Grid of Initiatives */}
          <div className="initiatives-grid">
            {initiatives.map((item) => (
              <div key={item.id} className="initiative-card">
                <div className="initiative-icon">{item.icon}</div>
                <h3 className="initiative-title">{item.title}</h3>
                <p className="initiative-description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .engagement {
          background: white;
        }

        .section-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .section-subtitle {
          max-width: 600px;
          margin: 0 auto;
          color: var(--color-gray);
          font-size: 1rem;
        }

        .engagement-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: start;
        }

        .engagement-media {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .engagement-image {
          border-radius: 8px 8px 0 0;
          overflow: hidden;
        }

        .stats-bar {
          display: flex;
          justify-content: space-around;
          background: var(--color-dark);
          color: white;
          padding: 1.5rem;
          border-radius: 0 0 8px 8px;
        }

        .stat-item {
          text-align: center;
        }

        .stat-number {
          font-family: var(--font-heading);
          font-size: 1.75rem;
          font-weight: 600;
          display: block;
          color: white;
        }

        .stat-label {
          font-size: 0.75rem;
          opacity: 0.8;
          color: white;
        }

        .initiatives-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .initiative-card {
          padding: 1.5rem;
          background: var(--color-light-gray);
          border-radius: 8px;
          transition: var(--transition-base);
        }

        .initiative-card:hover {
          box-shadow: var(--shadow-card);
          transform: translateY(-4px);
        }

        .initiative-icon {
          font-size: 1.75rem;
          margin-bottom: 0.75rem;
        }

        .initiative-title {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 500;
          margin-bottom: 0.5rem;
        }

        .initiative-description {
          font-size: 0.85rem;
          color: var(--color-gray);
          margin: 0;
          line-height: 1.5;
        }

        @media (max-width: 968px) {
          .engagement-grid {
            grid-template-columns: 1fr;
          }

          .initiatives-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
