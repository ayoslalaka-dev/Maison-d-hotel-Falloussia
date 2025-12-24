'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
    const router = useRouter();
    const [stats, setStats] = useState<any>(null);

    useEffect(() => {
        const isAuth = localStorage.getItem('admin_auth');
        if (!isAuth) {
            router.push('/admin');
        } else {
            fetchStats();
        }
    }, [router]);

    const fetchStats = async () => {
        try {
            const res = await fetch('/api/admin/stats');
            const data = await res.json();
            if (data.success) {
                setStats(data.stats);
            }
        } catch (error) {
            console.error(error);
        }
    };

    if (!stats) return <div className="p-8">Chargement...</div>;

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Tableau de Bord - Riad Felloussia</h1>
                <button
                    onClick={() => { localStorage.removeItem('admin_auth'); router.push('/admin'); }}
                    className="btn btn-sm btn-outline"
                >Déconnexion</button>
            </header>

            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Réservations Totales</h3>
                    <div className="stat-value">{stats.totalBookings}</div>
                </div>
                <div className="stat-card pending">
                    <h3>En Attente</h3>
                    <div className="stat-value">{stats.pendingBookings}</div>
                    <p className="stat-sub">Nécessite action</p>
                </div>
                <div className="stat-card">
                    <h3>Chambres Occupées</h3>
                    <div className="stat-value">{stats.occupiedRooms}</div>
                </div>
                <div className="stat-card">
                    <h3>Visiteurs (Total)</h3>
                    {/* Sum of guests from bookings would be better, but count is ok for now */}
                    <div className="stat-value">{stats.confirmedBookings}</div>
                </div>
            </div>

            <div className="recent-section">
                <h2>Réservations Récentes</h2>
                <div className="table-responsive">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Client</th>
                                <th>Arrivée</th>
                                <th>Départ</th>
                                <th>Chambre</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats.recentBookings.map((booking: any) => (
                                <tr key={booking.id}>
                                    <td>
                                        <div className="font-bold">{booking.name}</div>
                                        <div className="text-sm text-gray">{booking.email}</div>
                                    </td>
                                    <td>{new Date(booking.arrival).toLocaleDateString()}</td>
                                    <td>{new Date(booking.departure).toLocaleDateString()}</td>
                                    <td>{booking.roomId}</td>
                                    <td>
                                        <span className={`status-badge ${booking.status.toLowerCase()}`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <style jsx>{`
                .dashboard-container {
                    padding: 2rem;
                    background: #f8f9fa;
                    min-height: 100vh;
                }
                .dashboard-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 2rem;
                }
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 1.5rem;
                    margin-bottom: 3rem;
                }
                .stat-card {
                    background: white;
                    padding: 1.5rem;
                    border-radius: 12px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
                }
                .stat-card.pending {
                    border-left: 4px solid #fbbf24;
                }
                .stat-value {
                    font-size: 2rem;
                    font-weight: bold;
                    color: var(--color-primary);
                    margin-top: 0.5rem;
                }
                .stat-sub {
                    font-size: 0.8rem;
                    color: #fbbf24;
                }
                .recent-section {
                    background: white;
                    padding: 1.5rem;
                    border-radius: 12px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
                }
                .table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 1rem;
                }
                .table th, .table td {
                    padding: 1rem;
                    text-align: left;
                    border-bottom: 1px solid #eee;
                }
                .status-badge {
                    padding: 0.25rem 0.5rem;
                    border-radius: 12px;
                    font-size: 0.75rem;
                    font-weight: bold;
                }
                .status-badge.pending { background: #fef3c7; color: #92400e; }
                .status-badge.confirmed { background: #dcfce7; color: #166534; }
                .text-sm { font-size: 0.85rem; }
                .text-gray { color: #666; }
            `}</style>
        </div>
    );
}
