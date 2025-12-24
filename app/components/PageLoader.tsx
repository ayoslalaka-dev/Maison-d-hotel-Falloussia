'use client';

import { useEffect, useState } from 'react';

export default function PageLoader() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Hide loader once the window is fully loaded
        const handleLoad = () => {
            setTimeout(() => {
                setLoading(false);
            }, 1000); // Small buffer for smoothness
        };

        if (document.readyState === 'complete') {
            handleLoad();
        } else {
            window.addEventListener('load', handleLoad);
            return () => window.removeEventListener('load', handleLoad);
        }
    }, []);

    return (
        <div id="page-loader" className={loading ? '' : 'hidden'}>
            <div className="loader-content">
                <div className="loader-image-wrapper">
                    <img
                        src="/maroon-castle.png"
                        alt="Riad Felloussia Logo"
                        className="loader-castle-img"
                    />
                </div>
                <div className="loader-logo">Riad Felloussia</div>
                <div className="loader-line"></div>
            </div>
            <style jsx>{`
        #page-loader {
          pointer-events: ${loading ? 'all' : 'none'};
        }
        .loader-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        }
        .loader-image-wrapper {
            width: 120px;
            height: 120px;
            margin-bottom: 1.5rem;
            border-radius: 50%;
            overflow: hidden;
            border: 2px solid var(--color-primary-light);
            box-shadow: 0 0 20px rgba(44, 94, 80, 0.3);
            animation: castlePulse 2s infinite ease-in-out;
        }
        .loader-castle-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        @keyframes castlePulse {
            0%, 100% { transform: scale(1); opacity: 0.9; }
            50% { transform: scale(1.05); opacity: 1; }
        }
      `}</style>
        </div>
    );
}
