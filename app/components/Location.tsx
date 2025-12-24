'use client';

import Image from 'next/image';
import { useState } from 'react';
import WeatherWidget from './WeatherWidget';

export default function Location() {
  // Riad Felloussia precise coordinates and URL
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3304.800049405628!2d-5.567033284784381!3d33.89365618064973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda044d623b2abfb%3A0xcccec914b94498a!2sRiad%20Felloussia%20Meknes!5e0!3m2!1sfr!2sma!4v1703341462000!5m2!1sfr!2sma";
  const googleMapsLink = "https://www.google.com/maps/place/Riad+Felloussia+Meknes/@33.8936562,-5.5648446,17z/data=!3m1!4b1!4m9!3m8!1s0xda044d623b2abfb:0xcccec914b94498a!5m2!4m1!1i2!8m2!3d33.8936562!4d-5.5648446!16s%2Fg%2F1tdymkmy";

  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    message: ''
  });
  const [status, setStatus] = useState<null | 'loading' | 'success' | 'error'>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ nom: '', prenom: '', email: '', telephone: '', message: '' });
        alert('Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.');
      } else {
        setStatus('error');
        alert("Une erreur s'est produite lors de l'envoi du message.");
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      alert("Erreur de connexion. Veuillez réessayer.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <section id="localisation" className="section location">
      <div className="container">
        <div className="section-header">
          <span className="section-label">DÉCOUVERTE</span>
          <h2 className="section-title section-title-center">Situation & Localisation</h2>
          <p className="section-subtitle">
            Au cœur de la médina historique, le point de départ idéal pour explorer Meknès.
          </p>
        </div>

        <div className="location-grid">
          {/* Left Column: Maps & Visuals */}
          <div className="left-column">
            {/* Main Static Map */}
            <div className="static-map-container">
              <Image
                src="/location-map-static.jpg"
                alt="Plan de situation Riad Felloussia"
                width={600}
                height={400}
                className="static-map-image"
              />
              <div className="map-caption">Plan d'accès simplifié</div>
            </div>

            {/* Address Card with Rating */}
            <div className="location-card mt-4 address-highlight">
              <div className="rating-badge">
                <span className="stars">★★★★☆</span>
                <span className="score">8.5/10</span>
              </div>
              <p className="rating-text">
                "Situé dans le quartier le plus apprécié de Meknès, cet établissement affiche l'excellente note de 8,5 pour sa situation géographique."
              </p>

              <div className="divider"></div>

              <div className="address-block">
                <div className="location-icon">📍</div>
                <div>
                  <h3>Adresse précise</h3>
                  <p>23 Derb Hammam Jdid, Bab Aissi<br />Médina de Meknès, 50000, Maroc</p>
                </div>
              </div>

              <a
                href={googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-outline-primary mt-2"
              >
                Itinéraire Google Maps →
              </a>
            </div>

            {/* Interactive Map (Smaller) */}
            <div className="interactive-map-container mt-4">
              <h4 className="map-title">Carte Interactive</h4>
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="250"
                style={{ border: 0, borderRadius: '8px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Riad Felloussia"
              ></iframe>
            </div>
          </div>

          {/* Right Column: Description & Contact */}
          <div className="right-column">

            {/* Weather Widget */}
            <WeatherWidget />

            {/* Detailed Description */}
            <div className="description-blocks">
              <div className="desc-block">
                <div className="desc-icon">🏙️</div>
                <div className="desc-content">
                  <h3>Situation dans la ville</h3>
                  <p>
                    Le riad est implanté au cœur de la vieille médina historique de Meknès,
                    dans une ruelle typique aux abords de la place principale.
                    Il se trouve à quelques pas des sites emblématiques :
                  </p>
                  <ul>
                    <li><strong>Bab Mansour :</strong> grande porte monumentale de la médina</li>
                    <li><strong>Place El Hedim :</strong> centre vivant de Meknès</li>
                    <li><strong>Musée de Meknès :</strong> et autres lieux culturels</li>
                  </ul>
                </div>
              </div>

              <div className="desc-block">
                <div className="desc-icon">🏡</div>
                <div className="desc-content">
                  <h3>Environnement immédiat</h3>
                  <p>
                    Vous serez plongé dans le labyrinthe de ruelles anciennes, typiques des médinas marocaines,
                    avec souks, cafés et maisons traditionnelles. C’est une zone pédestre, animée le jour,
                    qui reflète l’ambiance culturelle et locale de Meknès.
                  </p>
                </div>
              </div>

              <div className="desc-block">
                <div className="desc-icon">🌆</div>
                <div className="desc-content">
                  <h3>Accès et points de repère</h3>
                  <p>
                    Le riad est facile d’accès à pied depuis la place El Hedim et Bab Mansour,
                    ce qui en fait une base idéale pour explorer les ruelles historiques,
                    les monuments et boutiques de la médina sans grand besoin de transport.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-card mt-6">
              <h3>Contactez-nous</h3>
              <p className="contact-intro">Une question ? Nous sommes à votre écoute.</p>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="nom">Nom</label>
                    <input
                      type="text"
                      id="nom"
                      className="form-input"
                      value={formData.nom}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="prenom">Prénom</label>
                    <input
                      type="text"
                      id="prenom"
                      className="form-input"
                      value={formData.prenom}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Téléphone</label>
                  <input
                    type="tel"
                    id="telephone"
                    className="form-input"
                    value={formData.telephone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={3}
                    className="form-input"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-full" disabled={status === 'loading'}>
                  {status === 'loading' ? 'Envoi...' : 'Envoyer le message'}
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>

      <style jsx>{`
        .location {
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

        .location-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: start;
        }

        /* Images */
        .static-map-container {
           border-radius: 12px;
           overflow: hidden;
           box-shadow: var(--shadow-card);
           position: relative;
        }
        
        .static-map-image {
           width: 100%;
           height: auto;
           display: block;
        }
        
        .map-caption {
           position: absolute;
           bottom: 0;
           left: 0;
           right: 0;
           background: rgba(0,0,0,0.6);
           color: white;
           padding: 0.5rem;
           text-align: center;
           font-size: 0.85rem;
        }

        .mt-4 { margin-top: 1.5rem; }
        .mt-6 { margin-top: 2.5rem; }
        .w-full { width: 100%; }

        /* Address Highlight Card */
        .address-highlight {
           background: #fff;
           border: 1px solid var(--color-primary-light);
        }
        
        .rating-badge {
           display: flex;
           align-items: center;
           gap: 0.5rem;
           margin-bottom: 0.5rem;
        }
        
        .stars { color: #fbbf24; font-size: 1.1rem; }
        .score { 
           background: var(--color-primary); 
           color: white; 
           padding: 0.2rem 0.5rem; 
           border-radius: 4px; 
           font-weight: bold; 
           font-size: 0.9rem;
        }
        
        .rating-text {
           font-style: italic;
           font-size: 0.9rem;
           color: #555;
        }

        .divider {
           height: 1px;
           background: #eee;
           margin: 1rem 0;
        }
        
        .address-block {
           display: flex;
           gap: 1rem;
           align-items: flex-start;
        }

        /* Description Blocks */
        .description-blocks {
           display: flex;
           flex-direction: column;
           gap: 1.5rem;
        }
        
        .desc-block {
           display: flex;
           gap: 1rem;
           align-items: flex-start;
        }
        
        .desc-icon {
           font-size: 1.5rem;
           background: var(--color-light-gray);
           width: 40px;
           height: 40px;
           display: flex;
           align-items: center;
           justify-content: center;
           border-radius: 50%;
           flex-shrink: 0;
        }
        
        .desc-content h3 {
           font-family: var(--font-heading);
           font-size: 1.1rem;
           margin-bottom: 0.5rem;
           color: var(--color-dark);
        }
        
        .desc-content p {
           font-size: 0.95rem;
           color: var(--color-gray);
           line-height: 1.6;
           margin-bottom: 0.5rem;
        }
        
        .desc-content ul {
           list-style: disc;
           padding-left: 1.25rem;
           margin-top: 0.5rem;
           color: var(--color-gray);
           font-size: 0.9rem;
        }

        /* Shared Styles */
        .location-card, .contact-form-card {
          background: var(--color-light-gray);
          padding: 1.5rem;
          border-radius: 12px;
          transition: var(--transition-base);
        }

        .contact-form-card {
           background: white;
           border: 1px solid rgba(0,0,0,0.05);
           box-shadow: var(--shadow-sm);
        }

        .location-icon {
          font-size: 1.5rem;
        }

        .contact-intro {
           font-size: 0.9rem;
           color: var(--color-gray);
           margin-bottom: 1.5rem;
        }
        
        /* Form Styles */
        .contact-form {
           display: flex;
           flex-direction: column;
           gap: 1rem;
        }
        
        .form-row {
           display: flex;
           gap: 1rem;
        }
        
        .form-row .form-group {
           flex: 1;
        }
        
        .form-group {
           display: flex;
           flex-direction: column;
           gap: 0.25rem;
        }
        
        .form-group label {
           font-size: 0.85rem;
           font-weight: 500;
           color: var(--color-dark);
        }
        
        .form-input {
           padding: 0.75rem;
           border: 1px solid #ddd;
           border-radius: 6px;
           font-family: inherit;
           width: 100%;
           transition: border-color 0.2s;
        }
        
        .form-input:focus {
           outline: none;
           border-color: var(--color-primary);
        }
        
        .btn-outline-primary {
           border: 1px solid var(--color-primary);
           color: var(--color-primary);
           background: transparent;
           padding: 0.5rem 1rem;
           border-radius: 6px;
           text-decoration: none;
           display: inline-block;
           font-size: 0.9rem;
           transition: all 0.2s;
           text-align: center;
        }
        
        .btn-outline-primary:hover {
           background: var(--color-primary);
           color: white;
        }
        
        .map-title {
           font-size: 1rem;
           margin-bottom: 0.5rem;
           color: var(--color-gray);
        }

        @media (max-width: 968px) {
          .location-grid {
            grid-template-columns: 1fr;
          }
           .form-row {
              flex-direction: column;
           }
        }
      `}</style>
    </section>
  );
}
