'use client';

import React, { useState, useEffect } from 'react';
import { Bell, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

interface Notification {
    id: string;
    title: string;
    message: string;
    type: 'success' | 'info' | 'warning';
    time: string;
}

export default function NotificationCenter() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [hasNew, setHasNew] = useState(false);

    // Simulate "Real-time" WebSocket notifications
    useEffect(() => {
        const timer = setTimeout(() => {
            const newNotif: Notification = {
                id: Date.now().toString(),
                title: 'Nouvelle Réservation',
                message: 'Une nouvelle demande pour la Suite Impériale vient d\'arriver.',
                type: 'success',
                time: 'À l\'instant'
            };
            setNotifications(prev => [newNotif, ...prev]);
            setHasNew(true);

            // Notification sound simulation (visual only here)
        }, 8000); // Trigger after 8 seconds to show the effect

        return () => clearTimeout(timer);
    }, []);

    const clearNotifications = () => {
        setNotifications([]);
        setHasNew(false);
    };

    const removeNotification = (id: string) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    return (
        <div className="notification-center">
            <button
                className={`notif-trigger ${hasNew ? 'pulse' : ''}`}
                onClick={() => { setIsOpen(!isOpen); setHasNew(false); }}
                aria-label="Notifications"
            >
                <Bell size={20} />
                {hasNew && <span className="notif-badge"></span>}
            </button>

            {isOpen && (
                <div className="notif-panel">
                    <div className="notif-header">
                        <h3>Notifications Centre</h3>
                        <button onClick={clearNotifications} className="clear-btn">Tout effacer</button>
                    </div>
                    <div className="notif-list">
                        {notifications.length === 0 ? (
                            <div className="notif-empty">Aucune nouvelle notification</div>
                        ) : (
                            notifications.map(n => (
                                <div key={n.id} className={`notif-item ${n.type}`}>
                                    <div className="notif-icon">
                                        {n.type === 'success' && <CheckCircle size={16} />}
                                        {n.type === 'info' && <Info size={16} />}
                                        {n.type === 'warning' && <AlertTriangle size={16} />}
                                    </div>
                                    <div className="notif-content">
                                        <p className="notif-title">{n.title}</p>
                                        <p className="notif-msg">{n.message}</p>
                                        <span className="notif-time">{n.time}</span>
                                    </div>
                                    <button onClick={() => removeNotification(n.id)} className="notif-close">
                                        <X size={14} />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}

            <style jsx>{`
                .notification-center {
                    position: fixed;
                    top: 1.5rem;
                    right: 6rem; /* Shifted to avoid overlap with other elements if any */
                    z-index: 1100;
                }

                .notif-trigger {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    color: white;
                    width: 45px;
                    height: 45px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    position: relative;
                }

                .scrolled .notif-trigger {
                    color: var(--color-dark);
                    background: rgba(0, 0, 0, 0.05);
                    border-color: rgba(0, 0, 0, 0.1);
                }

                .notif-trigger:hover {
                    background: var(--color-primary);
                    color: white;
                    transform: translateY(-2px);
                }

                .notif-badge {
                    position: absolute;
                    top: 10px;
                    right: 10px;
                    width: 10px;
                    height: 10px;
                    background: #ff4757;
                    border: 2px solid white;
                    border-radius: 50%;
                }

                .pulse {
                    animation: pulse-ring 1.25s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
                }

                @keyframes pulse-ring {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.1); box-shadow: 0 0 15px rgba(255, 71, 87, 0.4); }
                    100% { transform: scale(1); }
                }

                .notif-panel {
                    position: absolute;
                    top: 60px;
                    right: 0;
                    width: 320px;
                    background: white;
                    border-radius: 16px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.15);
                    border: 1px solid #f0f0f0;
                    overflow: hidden;
                    animation: slideDown 0.3s ease;
                }

                @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .notif-header {
                    padding: 1.25rem;
                    background: #fdfdfd;
                    border-bottom: 1px solid #f0f0f0;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .notif-header h3 {
                    font-family: var(--font-heading);
                    font-size: 1rem;
                    margin: 0;
                    color: var(--color-dark);
                }

                .clear-btn {
                    background: none;
                    border: none;
                    color: var(--color-primary);
                    font-size: 0.75rem;
                    font-weight: 600;
                    cursor: pointer;
                }

                .notif-list {
                    max-height: 400px;
                    overflow-y: auto;
                }

                .notif-empty {
                    padding: 2rem;
                    text-align: center;
                    color: #888;
                    font-size: 0.9rem;
                }

                .notif-item {
                    padding: 1rem 1.25rem;
                    display: flex;
                    gap: 1rem;
                    border-bottom: 1px solid #f9f9f9;
                    position: relative;
                    transition: background 0.2s;
                }

                .notif-item:hover {
                    background: #f9f9fb;
                }

                .notif-icon {
                    width: 32px;
                    height: 32px;
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }

                .success .notif-icon { background: #e6fffa; color: #38b2ac; }
                .info .notif-icon { background: #ebf8ff; color: #4299e1; }
                .warning .notif-icon { background: #fffaf0; color: #ed8936; }

                .notif-content {
                    flex: 1;
                }

                .notif-title {
                    font-weight: 700;
                    font-size: 0.85rem;
                    margin: 0 0 0.25rem 0;
                    color: #2d3748;
                }

                .notif-msg {
                    font-size: 0.8rem;
                    color: #718096;
                    margin: 0 0 0.5rem 0;
                    line-height: 1.4;
                }

                .notif-time {
                    font-size: 0.7rem;
                    color: #a0aec0;
                }

                .notif-close {
                    background: none;
                    border: none;
                    color: #cbd5e0;
                    cursor: pointer;
                    padding: 0.25rem;
                }

                .notif-close:hover {
                    color: #a0aec0;
                }

                @media (max-width: 768px) {
                    .notification-center {
                        top: 1rem;
                        right: 4.5rem;
                    }
                    .notif-panel {
                        right: -4.5rem;
                        width: 290px;
                    }
                }
            `}</style>
        </div>
    );
}
