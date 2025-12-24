'use client';

import Image from 'next/image';

const rooms = [
  {
    id: 1,
    name: 'Suite Impériale',
    size: '45 m²',
    price: 110,
    description: 'Vivez comme un sultan dans notre suite majestueuse, un écrin de luxe royal inspiré des plus grands palais de Meknès.',
    image: '/chambre-imperiale.jpg',
  },
  {
    id: 2,
    name: 'Chambre Zellige',
    size: '30 m²',
    price: 120,
    description: "Un chef-d'œuvre d'artisanat où le confort moderne rencontre la finesse géométrique du zellige traditionnel.",
    image: '/chambre-zellige.jpg',
  },
  {
    id: 3,
    name: 'Chambre Andalouse',
    size: '28 m²',
    price: 95,
    description: "Laissez-vous envoûter par l'élégance poétique d'Andalousie, une chambre baignée de lumière et de charme.",
    image: '/chambre-andalouse.jpg',
  },
];

export default function Chambres() {
  return (
    <section id="chambres" className="section chambres">
      <div className="container">
        <div className="section-header">
          <span className="section-label">NOS HÉBERGEMENTS</span>
          <h2 className="section-title section-title-center">Chambres & Suites</h2>
          <p className="section-subtitle">
            Chaque chambre est une invitation au voyage, où l&apos;artisanat traditionnel
            rencontre le confort moderne
          </p>
        </div>

        <div className="rooms-grid">
          {rooms.map((room) => (
            <div key={room.id} className="room-card card">
              <div className="room-image">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  style={{ objectFit: 'cover' }}
                />
                <span className="price-badge">À partir de {room.price}€</span>
              </div>
              <div className="room-content">
                <div className="room-header">
                  <h3 className="room-name">{room.name}</h3>
                  <span className="room-size">{room.size}</span>
                </div>
                <p className="room-description">{room.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .chambres {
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

        .rooms-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .room-card {
          border-radius: 12px;
          overflow: hidden;
        }

        .room-image {
          position: relative;
          height: 280px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px 8px 0 0;
        }

        .room-placeholder {
          color: white;
          font-family: var(--font-heading);
          font-size: 1.1rem;
        }

        .price-badge {
          position: absolute;
          bottom: 1rem;
          left: 1rem;
        }

        .room-content {
          padding: 1.5rem;
        }

        .room-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 0.75rem;
        }

        .room-name {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 500;
          margin: 0;
        }

        .room-size {
          font-size: 0.9rem;
          color: var(--color-gray);
        }

        .room-description {
          font-size: 0.9rem;
          color: var(--color-gray);
          margin: 0;
          line-height: 1.6;
        }

        @media (max-width: 968px) {
          .rooms-grid {
            grid-template-columns: 1fr;
            max-width: 400px;
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
}
