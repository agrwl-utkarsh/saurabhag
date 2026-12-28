import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClinicInfoGrid from './components/ClinicInfoGrid';
import ServicesSection from './components/ServicesSection';
import MapAndBookingSection from './components/MapAndBookingSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import BackgroundCurves from './components/BackgroundCurves';

export default function App() {
  return (
    <div className="relative min-h-screen bg-white text-[#111827] overflow-x-hidden">
      <BackgroundCurves />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <ClinicInfoGrid />
        <ServicesSection />
        <MapAndBookingSection />
        <FaqSection />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
