'use client';

import Image from 'next/image';

const partners = [
    { name: 'Agence Lahdim Travel', type: 'Excursions Locales', logo: '📍' },
    { name: 'Meknès Events', type: 'Organisation d\'Événements', logo: '🎉' },
    { name: 'Restaurant Collier de la Colombe', type: 'Gastronomie Meknassie', logo: '🍽️' },
    { name: 'Coopérative Artisanale Ismaïlia', type: 'Artisanat Local', logo: '🎨' },
    { name: 'Transport El Menzeh', type: 'Transport Touristique', logo: '🚐' },
    { name: 'Dar Jamai Traiteur', type: 'Traiteur Traditionnel', logo: '👨‍🍳' },
];

export default function Partners() {
    return (
        <section className="section partners">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="section-title">Nos Partenaires Locaux à Meknès</h2>
                    <p className="text-gray-600 mt-2">Nous collaborons avec les meilleurs artisans et prestataires de la ville pour un service authentique.</p>
                </div>

                <div className="partners-grid">
                    {partners.map((partner, index) => (
                        <div key={index} className="partner-card">
                            <div className="partner-logo-placeholder">
                                {partner.logo}
                            </div>
                            <h3 className="partner-name">{partner.name}</h3>
                            <span className="partner-type">{partner.type}</span>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        .partners {
          padding: 4rem 0;
          background-color: #fcfcfc;
          border-top: 1px solid #eee;
        }
        
        .partners-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 2rem;
          justify-items: center;
        }

        .partner-card {
           display: flex;
           flex-direction: column;
           align-items: center;
           gap: 0.5rem;
           padding: 1.5rem;
           background: white;
           border-radius: 12px;
           width: 100%;
           transition: transform 0.2s, box-shadow 0.2s;
           border: 1px solid transparent;
        }

        .partner-card:hover {
           transform: translateY(-5px);
           box-shadow: 0 10px 20px rgba(0,0,0,0.05);
           border-color: #eee;
        }

        .partner-logo-placeholder {
            font-size: 2.5rem;
            width: 80px;
            height: 80px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: var(--color-light-gray);
            border-radius: 50%;
            margin-bottom: 0.5rem;
        }

        .partner-name {
            font-family: var(--font-heading);
            font-size: 1rem;
            font-weight: 600;
            color: var(--color-dark);
            text-align: center;
        }

        .partner-type {
            font-size: 0.8rem;
            color: var(--color-gray);
            text-transform: uppercase;
            letter-spacing: 0.5px;
            text-align: center;
        }
        
        .text-center { text-align: center; margin-bottom: 3rem; }
        .text-gray-600 { color: #666; }
      `}</style>
        </section>
    );
}
