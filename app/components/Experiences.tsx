'use client';

import Image from 'next/image';

interface Experience {
  id: number;
  icon: string;
  title: string;
  description: string;
  duration: string;
  image: string;
}

const experiences: Experience[] = [
  {
    id: 1,
    icon: '🍳',
    title: 'Atelier Cuisine Marocaine',
    description: 'Apprenez les secrets de la cuisine traditionnelle aux côtés de notre chef',
    duration: '3 heures',
    image: '/maroccan-cuisine.jpg',
  },
  {
    id: 2,
    icon: '🏛️',
    title: 'Visite Guidée de la Médina',
    description: 'Explorez les trésors cachés de Meknès avec nos guides locaux',
    duration: 'Demi-journée',
    image: '/maroccan-souk.jpg',
  },
  {
    id: 3,
    icon: '🏺',
    title: 'Excursion Volubilis',
    description: 'Découvrez les ruines romaines classées au patrimoine mondial',
    duration: 'Journée complète',
    image: '/volubilis-ruins.jpg',
  },
  {
    id: 4,
    icon: '🎵',
    title: 'Soirée Musicale & Thé',
    description: 'Laissez-vous envoûter par la musique andalouse et le rituel du thé',
    duration: 'Soirs',
    image: '/maroccan-tea.jpg',
  },
];

export default function Experiences() {
  return (
    <section id="experiences" className="section experiences">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title section-title-center">Expériences & Culture</h2>
          <p className="section-subtitle">
            Des moments uniques pour découvrir la richesse culturelle de Meknès
            et vivre des expériences inoubliables
          </p>
        </div>

        <div className="experiences-grid">
          {/* Left Image */}
          <div className="experiences-image img-frame" style={{ position: 'relative', height: '450px' }}>
            <Image
              src="/meknes-bab-mansour.jpg"
              alt="Bab Mansour, Meknès"
              fill
              style={{ objectFit: 'cover' }}
            />
            <div className="image-overlay-text">
              <p style={{ fontStyle: 'italic', color: 'white', zIndex: 2, position: 'relative', textAlign: 'center', padding: '1rem' }}>
                &quot;L'histoire au pas de votre porte&quot;
              </p>
            </div>
          </div>

          {/* Right List */}
          <div className="experiences-list">
            {experiences.map((exp) => (
              <div key={exp.id} className="experience-item">
                <div className="experience-image-min">
                  <Image src={exp.image} alt={exp.title} width={80} height={80} style={{ objectFit: 'cover', borderRadius: '4px' }} />
                </div>
                <div className="experience-content">
                  <div className="experience-header">
                    <h3 className="experience-title">{exp.title}</h3>
                    <span className="experience-duration">{exp.duration}</span>
                  </div>
                  <p className="experience-description">{exp.description}</p>
                </div>
              </div>
            ))}

            <button className="btn btn-primary experiences-cta">
              Découvrir toutes les expériences →
            </button>
          </div>
        </div>

        {/* Reviews Section styled as Screenshots */}
        <div className="reviews-gallery mt-16">
          <h3 className="text-center mb-8" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--color-dark)' }}>
            Ce que nos visiteurs disent de nous
          </h3>

          <div className="reviews-grid">
            {/* TripAdvisor Review */}
            <div className="review-card tripadvisor">
              <div className="review-header">
                <div className="review-source">
                  <span className="source-icon">🟢</span> TripAdvisor
                </div>
                <div className="review-rating">●●●●●</div>
              </div>
              <p className="review-title">"Un séjour magique au cœur de Meknès"</p>
              <p className="review-text">
                Nous avons passé 3 nuits inoubliables. L'accueil est chaleureux, le personnel aux petits soins et le petit-déjeuner sur la terrasse est un pur bonheur. Merci pour tout !
              </p>
              <div className="review-author">
                <span className="author-name">Marie L.</span>
                <span className="review-date">Octobre 2024</span>
              </div>
            </div>

            {/* Booking.com Review */}
            <div className="review-card booking">
              <div className="review-header">
                <div className="review-source">
                  <span className="source-icon">🔵</span> Booking.com
                </div>
                <div className="review-score">9.8</div>
              </div>
              <p className="review-title">Exceptionnel</p>
              <p className="review-text">
                Riad magnifique, très bien situé près de la place El Hedim. La chambre était spacieuse et très propre. Le dîner marocain préparé sur place était délicieux.
              </p>
              <div className="review-author">
                <span className="author-name">Thomas K.</span>
                <span className="review-date">Septembre 2024</span>
              </div>
            </div>

            {/* Google Review */}
            <div className="review-card google">
              <div className="review-header">
                <div className="review-source">
                  <span className="source-icon">G</span> Google Avis
                </div>
                <div className="review-stars">★★★★★</div>
              </div>
              <p className="review-text">
                Une perle rare ! L'architecture est sublime et l'atmosphère très apaisante. C'est le meilleur endroit pour séjourner à Meknès. Je recommande vivement l'excursion à Volubilis organisée par le Riad.
              </p>
              <div className="review-author">
                <span className="author-name">Sarah B.</span>
                <span className="review-date">Il y a un mois</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .experiences {
          background: var(--color-light-gray);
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

        .experiences-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 3rem;
          align-items: start;
        }

        .experiences-image {
          border-radius: 8px;
          overflow: hidden;
        }

        .experiences-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .experience-item {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          background: white;
          border-radius: 8px;
          transition: var(--transition-base);
        }

        .experience-item:hover {
          box-shadow: var(--shadow-card);
          transform: translateX(8px);
        }

        .experience-icon {
          font-size: 1.5rem;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-sand);
          border-radius: 8px;
          flex-shrink: 0;
        }

        .experience-content {
          flex: 1;
        }

        .experience-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 0.25rem;
        }

        .experience-title {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 500;
          margin: 0;
        }

        .experience-duration {
          font-size: 0.85rem;
          color: var(--color-primary);
          font-weight: 500;
        }

        .experience-description {
          font-size: 0.9rem;
          color: var(--color-gray);
          margin: 0;
        }

        .experiences-cta {
          margin-top: 1rem;
          align-self: flex-start;
        }

        /* Reviews Gallery Styles */
        .mt-16 { margin-top: 4rem; }
        .mb-8 { margin-bottom: 2rem; }
        .text-center { text-align: center; }

        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .review-card {
          background: white;
          padding: 1.5rem;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
          display: flex;
          flex-direction: column;
          gap: 1rem;
          border: 1px solid #eee;
          transition: transform 0.2s;
        }
        
        .review-card:hover {
           transform: translateY(-5px);
           box-shadow: 0 10px 15px rgba(0,0,0,0.1);
        }

        /* TripAdvisor Style */
        .tripadvisor .review-header {
           border-bottom: 1px solid #eee;
           padding-bottom: 0.5rem;
        }
        .tripadvisor .source-icon { color: #00AA6C; font-size: 1.2rem; }
        .tripadvisor .review-rating { color: #00AA6C; letter-spacing: 2px; font-size: 0.8rem; }
        
        /* Booking Style */
        .booking .review-score { 
           background: #003580; 
           color: white; 
           padding: 0.25rem 0.5rem; 
           border-radius: 6px; 
           font-weight: bold; 
        }
        .booking .source-icon { color: #003580; }

        /* Google Style */
        .google .review-stars { color: #fbbf24; letter-spacing: 2px; }
        .google .source-icon { 
           color: #EA4335; 
           font-weight: bold; 
           background: #eee; 
           width: 24px; 
           height: 24px; 
           display: inline-flex; 
           align-items: center; 
           justify-content: center; 
           border-radius: 50%;
           font-size: 0.8rem;
        }

        .review-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 500;
          font-size: 0.9rem;
          color: #555;
        }

        .review-text {
          font-size: 0.95rem;
          line-height: 1.5;
          color: #444;
          font-style: italic;
          flex: 1;
        }
        
        .review-title {
           font-weight: bold;
           color: var(--color-dark);
           margin-bottom: -0.5rem;
        }

        .review-author {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: #888;
          margin-top: auto;
          border-top: 1px solid #f5f5f5;
          padding-top: 0.75rem;
        }

        .author-name {
           font-weight: 600;
           color: var(--color-dark);
        }

        @media (max-width: 968px) {
          .experiences-grid {
            grid-template-columns: 1fr;
          }

          .experiences-image {
            order: -1;
          }
        }
      `}</style>
    </section>
  );
}
