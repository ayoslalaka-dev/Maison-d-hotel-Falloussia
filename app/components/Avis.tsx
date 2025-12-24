"use client";

import { useState } from "react";

interface Review {
    id: number;
    name: string;
    rating: number;
    comment: string;
    date: string;
}

const initialReviews: Review[] = [
    { id: 1, name: "Marie L.", rating: 5, comment: "Un séjour inoubliable ! Le patio est magnifique et l'accueil exceptionnel.", date: "12 Déc 2024" },
    { id: 2, name: "Thomas B.", rating: 4, comment: "Très beau riad bien placé. Les ateliers de cuisine sont à faire !", date: "05 Nov 2024" },
];

export default function Avis() {
    const [reviews, setReviews] = useState<Review[]>(initialReviews);
    const [formData, setFormData] = useState({ name: "", email: "", rating: 5, comment: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulation d'envoi d'API et confirmation email
        setTimeout(() => {
            setMessage("Merci ! Un lien de confirmation a été envoyé à votre email. Votre avis sera publié après validation.");
            setIsSubmitting(false);
            setFormData({ name: "", email: "", rating: 5, comment: "" });
        }, 1500);
    };

    return (
        <section id="avis" className="section avis-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-label">TÉMOIGNAGES</span>
                    <h2 className="section-title section-title-center">Avis de nos voyageurs</h2>
                    <p className="section-subtitle">Découvrez les expériences vécues au Riad Felloussia.</p>
                </div>

                <div className="avis-grid">
                    {/* Liste des avis */}
                    <div className="reviews-list">
                        {reviews.map((r) => (
                            <div key={r.id} className="review-card card">
                                <div className="review-header">
                                    <span className="review-name">{r.name}</span>
                                    <span className="review-stars" aria-label={`${r.rating} étoiles sur 5`}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
                                </div>
                                <p className="review-comment">"{r.comment}"</p>
                                <span className="review-date">{r.date}</span>
                            </div>
                        ))}
                    </div>

                    {/* Formulaire */}
                    <div className="review-form-container card">
                        <h3>Laissez un avis</h3>
                        <p className="security-note">⚠️ Pour garantir l'authenticité des avis, un lien de confirmation vous sera envoyé par email.</p>
                        {message ? (
                            <div className="success-message">{message}</div>
                        ) : (
                            <form className="review-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label>Nom complet</label>
                                    <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label>Email (pour confirmation)</label>
                                    <input type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label>Note</label>
                                    <select value={formData.rating} onChange={e => setFormData({ ...formData, rating: parseInt(e.target.value) })}>
                                        <option value="5">5 Étoiles - Excellent</option>
                                        <option value="4">4 Étoiles - Très bien</option>
                                        <option value="3">3 Étoiles - Moyen</option>
                                        <option value="2">2 Étoiles - Déçu</option>
                                        <option value="1">1 Étoile - Mauvais</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Votre commentaire</label>
                                    <textarea rows={4} value={formData.comment} onChange={e => setFormData({ ...formData, comment: e.target.value })} required></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                                    {isSubmitting ? "Envoi..." : "Envoyer mon avis"}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>

            <style jsx>{`
        .avis-section { background: white; }
        .avis-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 3rem; margin-top: 2rem; }
        .reviews-list { display: flex; flex-direction: column; gap: 1.5rem; }
        .review-card { padding: 1.5rem; background: var(--color-light-gray); }
        .review-header { display: flex; justify-content: space-between; margin-bottom: 0.5rem; }
        .review-name { font-weight: 600; color: var(--color-dark); }
        .review-stars { color: #f1c40f; }
        .review-comment { font-style: italic; color: var(--color-gray); margin-bottom: 0.5rem; }
        .review-date { font-size: 0.8rem; opacity: 0.7; }
        
        .review-form-container { padding: 2rem; background: var(--color-cream); position: sticky; top: 100px; }
        .review-form-container h3 { margin-bottom: 1rem; }
        .security-note { font-size: 0.8rem; color: #c0392b; margin-bottom: 1.5rem; line-height: 1.4; }
        .form-group { margin-bottom: 1rem; }
        .form-group label { display: block; margin-bottom: 0.25rem; font-size: 0.9rem; font-weight: 600; }
        .form-group input, .form-group select, .form-group textarea {
          width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 4px; font-family: var(--font-body);
        }
        .success-message { padding: 1rem; background: #d4edda; color: #155724; border-radius: 4px; border: 1px solid #c3e6cb; }

        @media (max-width: 968px) {
          .avis-grid { grid-template-columns: 1fr; }
          .review-form-container { position: relative; top: 0; }
        }
      `}</style>
        </section>
    );
}
