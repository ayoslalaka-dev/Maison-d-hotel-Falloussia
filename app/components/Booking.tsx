'use client';

import { useState } from 'react';
import { Calendar, Users, BedDouble, User, Mail, Phone, Loader2, CheckCircle2 } from 'lucide-react';

export default function Booking() {
    const [arrival, setArrival] = useState('');
    const [departure, setDeparture] = useState('');
    const [guests, setGuests] = useState(1);
    const [roomId, setRoomId] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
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
        <section id="booking" className="relative py-24 lg:py-32 bg-fixed bg-cover bg-center overflow-hidden" style={{ backgroundImage: "url('/patio-riad.jpg')" }}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" /> {/* Dark overlay with slight blur */}

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="text-center mb-12 sm:mb-16 space-y-4 animate-fade-in-up">
                    <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-serif tracking-widest text-[#D4AF37] uppercase shadow-sm">
                        Réserver
                    </span>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-white leading-tight drop-shadow-md">
                        Réservez votre <span className="italic text-[#D4AF37]">Parenthèse Enchantée</span>
                    </h2>
                    <p className="text-lg text-white/90 max-w-2xl mx-auto font-sans font-light leading-relaxed">
                        Offrez-vous un séjour d&apos;exception. Quelques clics suffisent pour garantir votre place dans notre oasis de paix.
                    </p>
                </div>

                <form className="max-w-5xl mx-auto bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-10 border border-white/20 shadow-2xl space-y-8" onSubmit={handleSubmit}>

                    {/* Stay Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="arrival" className="text-sm font-medium text-white/90 ml-1">Date d&apos;arrivée</label>
                            <div className="relative group">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 group-hover:text-[#D4AF37] transition-colors">
                                    <Calendar className="w-5 h-5" />
                                </div>
                                <input
                                    type="date"
                                    id="arrival"
                                    value={arrival}
                                    onChange={e => setArrival(e.target.value)}
                                    required
                                    className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all hover:bg-white/15"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="departure" className="text-sm font-medium text-white/90 ml-1">Date de départ</label>
                            <div className="relative group">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 group-hover:text-[#D4AF37] transition-colors">
                                    <Calendar className="w-5 h-5" />
                                </div>
                                <input
                                    type="date"
                                    id="departure"
                                    value={departure}
                                    onChange={e => setDeparture(e.target.value)}
                                    required
                                    className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all hover:bg-white/15"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="guests" className="text-sm font-medium text-white/90 ml-1">Invités</label>
                            <div className="relative group">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 group-hover:text-[#D4AF37] transition-colors">
                                    <Users className="w-5 h-5" />
                                </div>
                                <input
                                    type="number"
                                    id="guests"
                                    min={1}
                                    value={guests}
                                    onChange={e => setGuests(parseInt(e.target.value) || 1)}
                                    required
                                    className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all hover:bg-white/15"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Room Selection */}
                    <div className="space-y-2">
                        <label htmlFor="room" className="text-sm font-medium text-white/90 ml-1">Choisir une chambre</label>
                        <div className="relative group">
                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 group-hover:text-[#D4AF37] transition-colors">
                                <BedDouble className="w-5 h-5" />
                            </div>
                            <select
                                id="room"
                                value={roomId}
                                onChange={e => setRoomId(e.target.value)}
                                required
                                className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all hover:bg-white/15 appearance-none cursor-pointer"
                            >
                                <option value="" disabled className="text-gray-800">-- Sélectionner votre chambre --</option>
                                <option value="Suite Impériale" className="text-gray-800">Suite Impériale</option>
                                <option value="Chambre Zellige" className="text-gray-800">Chambre Zellige</option>
                                <option value="Chambre Andalouse" className="text-gray-800">Chambre Andalouse</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/60">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-white/10" />

                    {/* Personal Info Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-white/90 ml-1">Nom complet</label>
                            <div className="relative group">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 group-hover:text-[#D4AF37] transition-colors">
                                    <User className="w-5 h-5" />
                                </div>
                                <input
                                    type="text"
                                    id="name"
                                    placeholder="Votre nom"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    required
                                    className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all hover:bg-white/15"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-white/90 ml-1">Email</label>
                            <div className="relative group">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 group-hover:text-[#D4AF37] transition-colors">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="votre@email.com"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    required
                                    className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all hover:bg-white/15"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="phone" className="text-sm font-medium text-white/90 ml-1">Téléphone</label>
                            <div className="relative group">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 group-hover:text-[#D4AF37] transition-colors">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <input
                                    type="tel"
                                    id="phone"
                                    placeholder="+212 6..."
                                    value={phone}
                                    onChange={e => setPhone(e.target.value)}
                                    className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all hover:bg-white/15"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Submit Button & Note */}
                    <div className="pt-4 flex flex-col items-center space-y-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full md:w-auto px-10 py-4 bg-[#D4AF37] text-white font-serif tracking-wider uppercase text-sm md:text-base font-medium rounded-lg shadow-lg hover:shadow-[#D4AF37]/30 hover:-translate-y-1 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                {loading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        <span>Traitement...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Demander la réservation</span>
                                        <CheckCircle2 className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0" />
                                    </>
                                )}
                            </span>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                        </button>

                        <p className="text-xs text-white/60 text-center max-w-lg">
                            * Ceci est une demande de pré-réservation. Le règlement final s&apos;effectue en Dirhams Marocains (MAD) selon le taux de change en vigueur le jour du paiement.
                        </p>
                    </div>
                </form>
            </div>
        </section>
    );
}
