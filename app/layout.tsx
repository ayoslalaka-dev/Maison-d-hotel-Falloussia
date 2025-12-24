import type { Metadata } from "next";
import { Playfair_Display, Lato, Aref_Ruqaa } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const aref = Aref_Ruqaa({
  variable: "--font-arabic",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Riad Felloussia Meknès | Hébergement de Luxe & Charme Authentique",
  description: "Réservez votre séjour au Riad Felloussia, l'un des meilleurs Riads de Meknès. Une oasis de paix authentique au cœur de la Médina, alliant luxe moderne et tradition marocaine. Profitez de nos chambres élégantes, de notre cuisine raffinée et d'une hospitalité inoubliable.",
  keywords: [
    "Riad Felloussia Meknès",
    "Riad Meknes",
    "Meilleur Riad Meknes",
    "Hébergement Médina Meknes",
    "Maison d'hôtes Meknes",
    "Luxury Riad Morocco",
    "Séjour authentique Meknes",
    "Booking Riad Meknes",
    "Riad Felloussia booking",
    "Vacances Meknes",
    "Tradition marocaine Meknes",
    "Riad de charme Meknes"
  ].join(", "),
  authors: [{ name: "Riad Felloussia" }],
  viewport: "width=device-width, initial-scale=1",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "Riad Felloussia Meknès | L'âme authentique de la Médina",
    description: "Vivez une expérience unique au Riad Felloussia. Luxe, tradition et sérénité au cœur de Meknès. Réservez votre chambre maintenant pour un séjour inoubliable.",
    url: "https://riadfelloussia.com", // Replace with actual domain if known, otherwise leave as placeholder or omit
    siteName: "Riad Felloussia",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg", // Ensure this exists or suggest adding it
        width: 1200,
        height: 630,
        alt: "Riad Felloussia Meknès",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Riad Felloussia Meknès | Hébergement d'exception",
    description: "Découvrez le charme authentique de Meknès au Riad Felloussia. Luxe et tradition vous attendent.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://riadfelloussia.com",
  }
};

import PageLoader from "./components/PageLoader";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${playfair.variable} ${lato.variable} ${aref.variable}`}>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
