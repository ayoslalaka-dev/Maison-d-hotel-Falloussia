'use client';

import React from 'react';
import Image from 'next/image';

const spots = [
    {
        title: "Place El Hedim",
        category: "Cœur Historique",
        description: "L'esplanade vibrante où l'histoire de Meknès s'anime chaque soir.",
        image: "/meknes-place-el-hedim.jpg"
    },
    {
        title: "Bab Mansour",
        category: "Monumental",
        description: "La plus belle porte du Maroc, chef-d'œuvre de l'architecture ismaélienne.",
        image: "/meknes-bab-mansour.jpg"
    },
    {
        title: "Volubilis",
        category: "Patrimoine Mondial",
        description: "Ruines romaines majestueuses à quelques minutes du Riad.",
        image: "/volubilis-ruins.jpg"
    }
];

export default function MeknesAd() {
    return (
        <section className="section meknes-ad">
            <div className="container">
                <div className="ad-box">
                    <div className="ad-content">
                        <span className="ad-label">IMMERSION LOCALE</span>
                        <h2 className="ad-title">Meknès, un Joyau Impérial à Découvrir</h2>
                        <p className="ad-description">
                            Votre séjour au Riad Felloussia est la porte d&apos;entrée vers les trésors de la ville.
                            Laissez-vous guider par notre passion pour cette cité millénaire.
                        </p>

                        <div className="spots-carousel">
                            {spots.map((spot, index) => (
                                <div key={index} className="spot-card">
                                    <div className="spot-image">
                                        <Image src={spot.image} alt={spot.title} fill style={{ objectFit: 'cover' }} />
                                        <div className="spot-overlay">
                                            <span className="spot-cat">{spot.category}</span>
                                            <h3 className="spot-name">{spot.title}</h3>
                                        </div>
                                    </div>
                                    <p className="spot-desc">{spot.description}</p>
                                </div>
                            ))}
                        </div>

                        <div className="ad-footer">
                            <p>Organisez votre visite avec notre concierge</p>
                            <button className="btn btn-primary">Explorer la ville</button>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .meknes-ad {
                    padding: 5rem 0;
                    background: #fdfaf4;
                }

                .ad-box {
                    background: white;
                    border-radius: 24px;
                    padding: 3rem;
                    box-shadow: 0 30px 60px rgba(0,0,0,0.05);
                    border: 1px solid #f0e6d6;
                    position: relative;
                    overflow: hidden;
                }

                .ad-box::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 5px;
                    height: 100%;
                    background: var(--color-accent);
                }

                .ad-label {
                    font-size: 0.7rem;
                    letter-spacing: 0.2em;
                    color: var(--color-accent);
                    font-weight: 700;
                    text-transform: uppercase;
                    display: block;
                    margin-bottom: 1rem;
                }

                .ad-title {
                    font-family: var(--font-heading);
                    font-size: 2.5rem;
                    color: var(--color-dark);
                    margin-bottom: 1.5rem;
                }

                .ad-description {
                    font-size: 1.1rem;
                    color: var(--color-gray);
                    max-width: 700px;
                    line-height: 1.6;
                    margin-bottom: 3rem;
                }

                .spots-carousel {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 2rem;
                    margin-bottom: 3rem;
                }

                .spot-card {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }

                .spot-image {
                    position: relative;
                    height: 200px;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
                }

                .spot-overlay {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    padding: 1.5rem;
                    background: linear-gradient(transparent, rgba(0,0,0,0.8));
                    color: white;
                }

                .spot-cat {
                    font-size: 0.65rem;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                    opacity: 0.8;
                }

                .spot-name {
                    font-size: 1.2rem;
                    margin-top: 0.25rem;
                }

                .spot-desc {
                    font-size: 0.9rem;
                    color: var(--color-gray);
                    line-height: 1.5;
                }

                .ad-footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-top: 2rem;
                    border-top: 1px solid #eee;
                }

                .ad-footer p {
                    font-style: italic;
                    color: var(--color-gray);
                }

                @media (max-width: 968px) {
                    .spots-carousel {
                        grid-template-columns: 1fr;
                    }
                    .ad-footer {
                        flex-direction: column;
                        gap: 1.5rem;
                        text-align: center;
                    }
                    .ad-box {
                        padding: 2rem;
                    }
                }
            `}</style>
        </section>
    );
}
