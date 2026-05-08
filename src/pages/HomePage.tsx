import Navbar from '../components/Navbar';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Services from '../sections/Services';
import Specialties from '../sections/Specialties';
import Emergency from '../sections/Emergency';
import Technology from '../sections/Technology';
import Stats from '../sections/Stats';
import Team from '../sections/Team';
import Testimonials from '../sections/Testimonials';
import Faq from '../sections/Faq';
import Contact from '../sections/Contact';
import Footer from '../sections/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-800 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Specialties />
        <Emergency />
        <Technology />
        <Stats />
        <Team />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
