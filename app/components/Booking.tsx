'use client';

import { useState } from 'react';

export default function Booking() {
    const [arrival, setArrival] = useState('');
    const [departure, setDeparture] = useState('');
    const [guests, setGuests] = useState(1);
    const [roomId, setRoomId] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');

    // UI steps state for multi-step form feel if needed, but let's keep it simple grid for now
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const bookingData = {
            arrival,
            departure,
            guests,
            roomId,
            name,
            email,
            phone
        };

        try {
            const res = await fetch('/api/booking', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bookingData)
            });

            if (res.ok) {
                alert('Réservation envoyée ! Nous vous contacterons bientôt pour confirmer.');
                // Reset form
                setArrival('');
                setDeparture('');
                setGuests(1);
                setRoomId('');
                setName('');
                setEmail('');
                setPhone('');
            } else {
                alert('Erreur lors de la réservation. Veuillez réessayer ou nous contacter.');
            }
        } catch (error) {
            console.error('Submission error:', error);
            alert('Erreur technique. Veuillez vérifier votre connexion.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="booking" className="section booking-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-label">RÉSERVER</span>
                    <h2 className="section-title section-title-center">Réservez votre Parenthèse Enchantée</h2>
                    <p className="section-subtitle">
                        Offrez-vous un séjour d&apos;exception. Quelques clics suffisent pour garantir votre place dans notre oasis de paix.
                    </p>
                </div>

                <form className="booking-form" onSubmit={handleSubmit}>
                    <div className="form-grid-3">
                        <div className="form-group">
                            <label htmlFor="arrival">Date d'arrivée</label>
                            <input type="date" id="arrival" value={arrival} onChange={e => setArrival(e.target.value)} required className="form-input" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="departure">Date de départ</label>
                            <input type="date" id="departure" value={departure} onChange={e => setDeparture(e.target.value)} required className="form-input" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="guests">Invités</label>
                            <input type="number" id="guests" min={1} value={guests} onChange={e => setGuests(parseInt(e.target.value) || 1)} required className="form-input" />
                        </div>
                    </div>

                    <div className="form-group mb-4">
                        <label htmlFor="room">Choisir une chambre</label>
                        <select id="room" value={roomId} onChange={e => setRoomId(e.target.value)} required className="form-input arrow-down">
                            <option value="" disabled>-- Sélectionner votre chambre --</option>
                            <option value="Suite Impériale">Suite Impériale</option>
                            <option value="Chambre Zellige">Chambre Zellige</option>
                            <option value="Chambre Andalouse">Chambre Andalouse</option>
                        </select>
                    </div>

                    <div className="personal-info-grid">
                        <div className="form-group">
                            <label htmlFor="name">Nom complet</label>
                            <input type="text" id="name" placeholder="Votre nom" value={name} onChange={e => setName(e.target.value)} required className="form-input" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" placeholder="votre@email.com" value={email} onChange={e => setEmail(e.target.value)} required className="form-input" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Téléphone</label>
                            <input type="tel" id="phone" placeholder="+212 6..." value={phone} onChange={e => setPhone(e.target.value)} className="form-input" />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary booking-btn w-full mt-6" disabled={loading}>
                        {loading ? 'Traitement...' : 'Demander la réservation'}
                    </button>
                    <p className="note-text">
                        * Ceci est une demande de pré-réservation. Le règlement final s&apos;effectue en Dirhams Marocains (MAD) selon le taux de change en vigueur le jour du paiement.
                    </p>
                </form>
            </div>

            <style jsx>{`
                .booking-section {
                    background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('/riad-patio.jpg'); /* Fallback or existing image */
                    background-size: cover;
                    background-attachment: fixed;
                    color: white;
                    padding: 5rem 0;
                }
                
                .section-title, .section-subtitle, .section-label {
                    color: white;
                }
                
                .section-subtitle {
                    opacity: 0.9;
                }

                .booking-form {
                    background: rgba(255,255,255,0.1);
                    backdrop-filter: blur(10px);
                    padding: 2rem;
                    border-radius: 12px;
                    border: 1px solid rgba(255,255,255,0.2);
                    max-width: 800px;
                    margin: 0 auto;
                }

                .form-grid-3 {
                    display: grid;
                    grid-template-columns: 1fr 1fr 1fr;
                    gap: 1.5rem;
                    margin-bottom: 1.5rem;
                }

                .personal-info-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr 1fr;
                    gap: 1.5rem;
                }

                .form-group {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }

                label {
                    font-size: 0.9rem;
                    font-weight: 500;
                    color: rgba(255,255,255,0.9);
                }

                .form-input {
                    padding: 0.8rem;
                    border: 1px solid rgba(255,255,255,0.3);
                    border-radius: 6px;
                    background: rgba(255,255,255,0.9);
                    font-family: inherit;
                    color: #333;
                }
                
                .form-input:focus {
                    outline: none;
                    background: white;
                    border-color: var(--color-primary);
                }

                .mb-4 { margin-bottom: 1.5rem; }
                .mt-6 { margin-top: 2rem; }
                .w-full { width: 100%; }

                .booking-btn {
                    font-size: 1.1rem;
                    padding: 1rem;
                    border: none;
                }
                
                .note-text {
                    text-align: center;
                    font-size: 0.8rem;
                    opacity: 0.7;
                    margin-top: 1rem;
                }

                @media (max-width: 768px) {
                    .form-grid-3, .personal-info-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </section>
    );
}
