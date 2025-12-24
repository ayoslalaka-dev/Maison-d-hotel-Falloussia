'use client';

import Image from 'next/image';

const crafts = [
    {
        title: 'Poterie & Céramique',
        description: 'Les artisans de Meknès excellent dans l\'art de la céramique et du zellige, aux motifs géométriques fascinants.',
        image: '/artisanat-poterie.jpg',
        tag: 'Savoir-faire ancestral'
    },
    {
        title: 'Dinanderie & Métal',
        description: 'Lanternes ciselées, plateaux en cuivre et objets décoratifs façonnés à la main dans les souks de la médina.',
        image: '/artisanat-metal.jpg',
        tag: 'Finesse & Précision'
    },
    {
        title: 'Tissage & Tapis',
        description: 'Des tapis berbères et citadins aux couleurs vibrantes, tissés avec passion selon des techniques séculaires.',
        image: '/artisanat-tapis.jpg',
        tag: 'Tradition Textile'
    },
    {
        title: 'Architecture & Zellige',
        description: 'L\'art du zellige et du plâtre sculpté, une symphonie géométrique qui orne les plus beaux palais.',
        image: '/artisanat-zellige.jpg',
        tag: 'Décor Architectural'
    }
];

export default function Artisanat() {
    return (
        <section id="artisanat" className="section artisanat">
            <div className="container">
                <div className="header-wrapper">
                    <span className="subtitle-badge">HÉRITAGE</span>
                    <h2 className="section-title">L'Artisanat de Meknès</h2>
                    <p className="section-intro">
                        Plongez au cœur des traditions vivantes. Meknès est une ville où chaque objet raconte une histoire,
                        façonnée par des mains expertes qui perpétuent un héritage millénaire.
                    </p>
                </div>

                <div className="crafts-gallery">
                    {crafts.map((craft, index) => (
                        <div key={index} className="craft-card">
                            <div className="craft-image-container">
                                <Image
                                    src={craft.image}
                                    alt={craft.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    className="craft-img"
                                />
                                <div className="craft-overlay">
                                    <span className="craft-tag">{craft.tag}</span>
                                </div>
                            </div>
                            <div className="craft-content">
                                <h3>{craft.title}</h3>
                                <p>{craft.description}</p>
                                <button className="btn-link" aria-label={`En savoir plus sur ${craft.title}`}>En savoir plus →</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        .artisanat {
            background-color: #fff;
            padding: 5rem 0;
        }

        .header-wrapper {
            text-align: center;
            max-width: 700px;
            margin: 0 auto 4rem;
        }

        .subtitle-badge {
            background: var(--color-sand);
            color: #8D6E63;
            padding: 0.25rem 0.75rem;
            border-radius: 20px;
            font-size: 0.75rem;
            font-weight: bold;
            letter-spacing: 1px;
            margin-bottom: 1rem;
            display: inline-block;
        }

        .section-intro {
            color: var(--color-gray);
            font-size: 1.05rem;
            line-height: 1.6;
        }

        .crafts-gallery {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 2.5rem;
        }

        .craft-card {
            background: white;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0,0,0,0.05);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            display: flex;
            flex-direction: column;
        }

        .craft-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 15px 40px rgba(0,0,0,0.1);
        }

        .craft-image-container {
            position: relative;
            height: 250px;
            width: 100%;
        }

        .craft-overlay {
            position: absolute;
            top: 1rem;
            left: 1rem;
            z-index: 2;
        }

        .craft-tag {
            background: rgba(255,255,255,0.9);
            padding: 0.35rem 0.8rem;
            border-radius: 6px;
            font-size: 0.75rem;
            font-weight: 600;
            color: var(--color-dark);
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .craft-content {
            padding: 1.5rem;
            flex: 1;
            display: flex;
            flex-direction: column;
        }

        .craft-content h3 {
            font-family: var(--font-heading);
            font-size: 1.25rem;
            color: var(--color-dark);
            margin-bottom: 0.75rem;
        }

        .craft-content p {
            font-size: 0.95rem;
            color: var(--color-gray);
            line-height: 1.5;
            margin-bottom: 1.5rem;
            flex: 1;
        }

        .btn-link {
            background: none;
            border: none;
            color: var(--color-primary);
            font-weight: 600;
            cursor: pointer;
            text-align: left;
            padding: 0;
            font-size: 0.9rem;
            transition: color 0.2s;
        }

        .btn-link:hover {
            color: #d97706; /* Darker amber */
        }
      `}</style>
        </section>
    );
}
