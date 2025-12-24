'use client';

import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import CurrencyConverter from './CurrencyConverter';

const quickLinks = [
  { href: '#le-riad', label: 'Le Riad' },
  { href: '#chambres', label: 'Chambres' },
  { href: '#experiences', label: 'Expériences' },
  { href: '#engagement', label: 'Engagement' },
  { href: '#contact', label: 'Contact' },
];

const promoCodes = [
  { code: 'WELCOME10', description: 'Réduction nouveaux clients' },
  { code: 'DIRECT15', description: 'Réservation directe' },
  { code: 'LONGSTAY20', description: 'Séjour +3 nuits' },
  { code: 'ROMANTIC25', description: 'Offre couples' },
];

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Logo & Description */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-text">Riad Felloussia</span>
              <span className="logo-subtitle">MEKNÈS</span>
            </div>
            <p className="footer-tagline">
              Hébergement d&apos;Exception & Art de Vivre
            </p>
            <p className="footer-description">
              Une oasis de sérénité au cœur de la Médina de Meknès.
              Vivez l&apos;authenticité marocaine dans un cadre alliant luxe, confort et tradition millénaire.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4 className="footer-heading">Navigation</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Promo Codes & Payments */}
          <div className="footer-promos">
            <h4 className="footer-heading">Modes de Paiement</h4>
            <ul className="payment-list">
              <li>✓ Virement Bancaire (MAD)</li>
              <li>✓ Espèces (Hôtel)</li>
              <li>✓ Chèque (Banques Marocaines)</li>
            </ul>

            <div style={{ marginTop: '2rem' }}>
              <h4 className="footer-heading">De Devises en MAD</h4>
              <CurrencyConverter />
            </div>
          </div>

          {/* Contact & Socials */}
          <div className="footer-contact">
            <h4 className="footer-heading">Contactez-nous</h4>
            <address>
              <p><MapPin size={16} /> Médina de Meknès, près de Place El Hedim</p>
              <p><MapPin size={16} style={{ visibility: 'hidden' }} /> À quelques pas de Bab Mansour</p>
              <p><Phone size={16} /> +212 5XX XX XX XX</p>
              <p><Mail size={16} /> contact@riad-felloussia.com</p>
            </address>

            <h4 className="footer-heading" style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>Suivez-nous</h4>
            <div className="social-links-grid">
              {/* Facebook */}
              <a href="https://facebook.com" aria-label="Facebook" className="social-icon fb">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
              </a>
              {/* Instagram */}
              <a href="https://instagram.com" aria-label="Instagram" className="social-icon inst">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              {/* LinkedIn */}
              <a href="https://linkedin.com" aria-label="LinkedIn" className="social-icon lin">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              {/* YouTube */}
              <a href="https://youtube.com" aria-label="YouTube" className="social-icon yt">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.58 5.4a2.8 2.8 0 00-1.98-1.98C17.85 3 12 3 12 3s-5.85 0-7.6.42a2.8 2.8 0 00-1.98 1.98A29.94 29.94 0 002 12a29.94 29.94 0 00.42 6.6 2.8 2.8 0 001.98 1.98C6.15 21 12 21 12 21s5.85 0 7.6-.42a2.8 2.8 0 001.98-1.98A29.94 29.94 0 0022 12a29.94 29.94 0 00-.42-6.6zM10 15V9l5.2 3-5.2 3z"></path></svg>
              </a>
              {/* WhatsApp */}
              <a href="https://whatsapp.com" aria-label="WhatsApp" className="social-icon wa">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              </a>
              {/* Twitter/X */}
              <a href="https://twitter.com" aria-label="Twitter" className="social-icon tw">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
              {/* TikTok */}
              <a href="https://tiktok.com" aria-label="TikTok" className="social-icon tt">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.65-1.62-1.12-1.61 2.75-4.97 4.41-8.1 4.51h-2.1c-2.45-.18-4.73-1.37-6.28-3.23C-1.87 7.14-.14 3.73 3.92 1.79c2.05-.98 4.43-.88 6.42.27v4.54c-2.27-1.31-5.37-.53-6.82 1.7-1.45 2.23-.74 5.28 1.57 6.64 2.31 1.36 5.4.52 6.67-1.8.8-1.45.69-3.23.69-4.88.02-2.73 0-5.46 0-8.2v-.04z" /></svg>
              </a>
              {/* Yahoo */}
              <a href="mailto:contact@yahoo.com" aria-label="Yahoo Mail" className="social-icon yahoo">
                <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Y!</span>
              </a>
              {/* Gmail */}
              <a href="mailto:contact@gmail.com" aria-label="Gmail" className="social-icon gmail">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" /></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>© 2025 Riad Felloussia Meknès. Tous droits réservés.</p>
          <div className="footer-legal">
            <Link href="#">Mentions légales</Link>
            <Link href="#">Politique de confidentialité</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--color-dark);
          color: white;
          padding: 4rem 0 2rem;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }

        .footer-logo {
          display: flex;
          flex-direction: column;
          margin-bottom: 1rem;
        }

        .logo-text {
          font-family: var(--font-brand);
          font-size: 1.8rem;
          font-weight: 700;
        }

        .logo-subtitle {
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          opacity: 0.7;
        }

        .footer-tagline {
          font-family: var(--font-heading);
          font-style: italic;
          color: var(--color-primary-light);
          margin-bottom: 1rem;
        }

        .footer-description {
          font-size: 0.9rem;
          opacity: 0.8;
          line-height: 1.6;
        }

        .footer-heading {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 500;
          margin-bottom: 1.25rem;
          color: white;
        }

        .footer-links ul,
        .footer-promos ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin-bottom: 0.75rem;
        }

        .footer-links a {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.3s ease;
        }

        .footer-links a:hover {
          color: var(--color-primary-light);
        }

        .promo-list li {
          display: flex;
          flex-direction: column;
          margin-bottom: 0.75rem;
        }

        .promo-code {
          font-family: monospace;
          background: var(--color-primary);
          color: white;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.75rem;
          display: inline-block;
          width: fit-content;
          margin-bottom: 0.25rem;
        }

        .promo-desc {
          font-size: 0.8rem;
          opacity: 0.7;
        }

        .payment-list {
           list-style: none;
           padding: 0;
           margin: 0;
        }
        
        .payment-list li {
           font-size: 0.85rem;
           color: rgba(255,255,255,0.7);
           margin-bottom: 0.35rem;
        }

        .footer-contact address {
          font-style: normal;
          opacity: 0.9;
          margin-bottom: 1rem;
        }

        .footer-contact p {
          margin-bottom: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.9rem;
        }

        .social-links-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 0.75rem;
        }

        .social-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          color: white;
          transition: all 0.3s ease;
        }
        
        .social-icon svg {
            width: 18px;
            height: 18px;
        }

        .social-icon:hover {
          transform: translateY(-3px);
          background: white;
        }
        
        /* Brand Colors on Hover */
        .social-icon.fb:hover { color: #1877F2; }
        .social-icon.inst:hover { color: #E4405F; }
        .social-icon.lin:hover { color: #0A66C2; }
        .social-icon.yt:hover { color: #FF0000; }
        .social-icon.wa:hover { color: #25D366; }
        .social-icon.tw:hover { color: #000000; }
        .social-icon.tt:hover { color: #000000; }
        .social-icon.yahoo:hover { color: #410093; }
        .social-icon.gmail:hover { color: #EA4335; }


        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 0.85rem;
          opacity: 0.7;
        }

        .footer-legal {
          display: flex;
          gap: 2rem;
        }

        .footer-legal a {
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
        }

        .footer-legal a:hover {
          color: white;
        }

        @media (max-width: 968px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
        }

        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }

          .footer-bottom {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
          
          .social-links-grid {
            display: flex;
            flex-wrap: wrap;
            justify-content: flex-start;
          }
        }
      `}</style>
    </footer>
  );
}

