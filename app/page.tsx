import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LeRiad from './components/LeRiad';
import Chambres from './components/Chambres';
import Experiences from './components/Experiences';
import EngagementSocial from './components/EngagementSocial';
import Location from './components/Location';
import Footer from './components/Footer';
import Booking from './components/Booking';
import ChatWidget from './components/ChatWidget';
import Avis from './components/Avis';
import Partners from './components/Partners';
import Artisanat from './components/Artisanat';
import MeknesAd from './components/MeknesAd';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LeRiad />
        <Chambres />
        <Experiences />
        <EngagementSocial />
        <Artisanat />
        <MeknesAd />
        <Location />
        <Avis />
        <Booking />
        <Partners />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}

