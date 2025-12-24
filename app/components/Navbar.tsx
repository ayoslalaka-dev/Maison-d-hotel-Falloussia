'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import NotificationCenter from './NotificationCenter';

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '#le-riad', label: 'Le Riad' },
  { href: '#chambres', label: 'Chambres' },
  { href: '#experiences', label: 'Expériences' },
  { href: '#engagement', label: 'Engagement' },
  { href: '#contact', label: 'Contact' },
];

const flags = [
  { code: 'MA', flag: '🇲🇦', name: 'Maroc' },
  { code: 'ES', flag: '🇪🇸', name: 'Espagne' },
  { code: 'FR', flag: '🇫🇷', name: 'France' },
  { code: 'DE', flag: '🇩🇪', name: 'Allemagne' },
  { code: 'PT', flag: '🇵🇹', name: 'Portugal' },
  { code: 'IT', flag: '🇮🇹', name: 'Italie' },
  { code: 'NL', flag: '🇳🇱', name: 'Hollande' },
  { code: 'SE', flag: '🇸🇪', name: 'Suède' },
  { code: 'JP', flag: '🇯🇵', name: 'Tokyo' },
  { code: 'US', flag: '🇺🇸', name: 'USA' },
  { code: 'KR', flag: '🇰🇷', name: 'Corée' },
  { code: 'GB', flag: '🇬🇧', name: 'Britania' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      {/* Top Bar with Flags */}
      <div className={`top-bar ${scrolled ? 'hidden' : ''}`}>
        <div className="container top-bar-inner">
          <div className="flags-scroller">
            {flags.map((flag) => (
              <span key={flag.code} title={flag.name} aria-label={flag.name} className="flag-icon">{flag.flag}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="navbar-container">
        {/* Logo */}
        <Link href="/" className="navbar-logo animate-slide-right">
          <span className="logo-text">Riad Felloussia</span>
          <span className="logo-subtitle">MEKNÈS</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar-nav">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link animate-fade-in-up"
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA & Notifications */}
        <div className="navbar-actions animate-fade-scale" style={{ animationDelay: '0.6s' }}>
          <NotificationCenter isScrolled={scrolled} />
          <Link href="#reserver" className="btn btn-primary navbar-cta">
            Réserver
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger ${isOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
        <nav className="mobile-nav">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="#reserver" className="btn btn-primary mobile-cta">
            Réserver maintenant
          </Link>
        </nav>
      </div>

      <style jsx>{`
        .navbar {
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: transparent;
          background color:white;
          transition: background 0.3s ease, padding 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .navbar.scrolled {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
        }
        
        /* Top Bar Styles */
        .top-bar {
            background: rgba(253, 253, 253, 0.98);
            border-bottom: 1px solid rgba(255,255,255,0.1);
            padding: 0.25rem 0;
            transition: all 0.3s ease;
        }
        
        .top-bar.hidden {
            display: none;
            color : white;
        }
        
        .top-bar-inner {
            display: flex;
            justify-content: flex-end; /* Align flags to right */;
  
        }
        
        .flags-scroller {
            display: flex;
            gap: 1rem;
            overflow-x: auto;
            scrollbar-width: none;
            padding: 0 0.5rem;
        }
        
        .flags-scroller::-webkit-scrollbar {
            display: none;
        }
        
        .flag-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 26px; /* Small square size */
            height: 26px;
            font-size: 1rem; /* Adjusted emoji size */
            background: rgba(2, 46, 3, 0.91); /* Semi-transparent box */
            color:white;
            border: 1px solid rgba(215, 33, 33, 0.2);
            border-radius: 4px; /* Slight rounding */
            cursor: default;
            transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        
        .flag-icon:hover {
            transform: translateY(-2px);
            background: rgba(255, 255, 255, 0.4);
            border-color: rgba(22, 69, 3, 0.8);
            box-shadow: 0 4px 6px rgba(0,0,0,0.15);
            z-index: 10;
        }

        .navbar-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1rem 1.5rem;
          background-color:white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        .navbar-logo {
          display: flex;
          flex-direction: column;
          text-decoration: none;
          color: white;
        }
        
        .navbar.scrolled .navbar-logo .logo-text,
        .navbar.scrolled .navbar-logo .logo-subtitle {
             color: var(--color-dark);
        }
        
        .navbar.scrolled .nav-link {
             color: var(--color-dark);
        }
        
        .navbar.scrolled .nav-link::after {
             background: var(--color-primary);
        }
        
        .navbar.scrolled .hamburger {
             background: var(--color-dark);
        }
        .navbar.scrolled .hamburger::before,
        .navbar.scrolled .hamburger::after {
             background: var(--color-dark);
        }

        .logo-text {
          font-family: var(--font-brand);
          font-size: 1.8rem; /* Slightly larger for this font */
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .logo-subtitle {
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          opacity: 0.8;
        }

        .navbar-nav {
          display: flex;
          gap: 2rem;
        }

        .nav-link {
          color: white;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 400;
          padding: 0.5rem 0;
          position: relative;
          transition: opacity 0.3s ease;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background: white;
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .navbar-cta {
          padding: 0.6rem 1.5rem;
          font-size: 0.85rem;
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
        }

        .hamburger {
          display: block;
          width: 24px;
          height: 2px;
          background: white;
          position: relative;
          transition: background 0.3s ease;
        }

        .hamburger::before,
        .hamburger::after {
          content: '';
          position: absolute;
          width: 24px;
          height: 2px;
          background: white;
          transition: transform 0.3s ease;
        }

        .hamburger::before {
          top: -7px;
        }

        .hamburger::after {
          bottom: -7px;
        }

        .hamburger.open {
          background: transparent;
        }

        .hamburger.open::before {
          transform: rotate(45deg) translate(5px, 5px);
          background: white !important; /* Always white when menu open */
        }

        .hamburger.open::after {
          transform: rotate(-45deg) translate(5px, -5px);
          background: white !important;
        }

        .mobile-menu {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(44, 24, 16, 0.98);
          padding: 2rem;
          transform: translateX(100%);
          transition: transform 0.3s ease;
          z-index: 999;
          justify-content: center;
          align-items: center;
        }

        .mobile-menu.active {
          transform: translateX(0);
          display: flex;
        }

        .mobile-nav {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          text-align: center;
        }

        .mobile-nav-link {
          color: white;
          text-decoration: none;
          font-size: 1.5rem;
          font-family: var(--font-heading);
        }

        .mobile-cta {
          margin-top: 1rem;
          text-align: center;
        }

        @media (max-width: 968px) {
          .navbar-nav,
          .navbar-cta {
            display: none;
          }

          .mobile-menu-btn {
            display: block;
            z-index: 1001; /* Above mobile menu */
          }
        }
      `}</style>
    </header>
  );
}
