import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingSection from './components/BookingSection';
import ClinicInfoGrid from './components/ClinicInfoGrid';
import ServicesSection from './components/ServicesSection';
import ApproachSection from './components/ApproachSection';
import FaqSection from './components/FaqSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar />
      <main>
        <Hero />
        <BookingSection />
        <ClinicInfoGrid />
        <ServicesSection />
        <ApproachSection />
        <FaqSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}
