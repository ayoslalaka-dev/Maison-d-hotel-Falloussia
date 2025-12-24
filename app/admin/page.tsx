'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, verify against API. Here we simulate for demo purposes since we haven't seeded admin user.
        if (username === 'admin' && password === 'admin123') {
            localStorage.setItem('admin_auth', 'true');
            router.push('/admin/dashboard');
        } else {
            alert('Identifiants incorrects');
        }
    };

    return (
        <div className="admin-login-container">
            <div className="login-card">
                <h2>Administration</h2>
                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>Utilisateur</label>
                        <input
                            type="text"
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            className="form-input"
                        />
                    </div>
                    <div className="form-group">
                        <label>Mot de passe</label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            className="form-input"
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-full mt-4">Se connecter</button>
                </form>
            </div>

            <style jsx>{`
                .admin-login-container {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: #f5f5f5;
                }
                .login-card {
                    background: white;
                    padding: 2rem;
                    border-radius: 12px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                    width: 100%;
                    max-width: 400px;
                }
                h2 {
                    text-align: center;
                    margin-bottom: 1.5rem;
                    color: var(--color-dark);
                }
                .form-group {
                    margin-bottom: 1rem;
                }
                .form-input {
                    width: 100%;
                    padding: 0.75rem;
                    border: 1px solid #ddd;
                    border-radius: 6px;
                }
                .w-full { width: 100%; }
                .mt-4 { margin-top: 1rem; }
            `}</style>
        </div>
    );
}
