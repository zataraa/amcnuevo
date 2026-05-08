import Navbar from '../components/Navbar';
import Footer from '../sections/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import DoctorsHero from '../sections/doctors/DoctorsHero';
import DoctorsIntro from '../sections/doctors/DoctorsIntro';
import DoctorsDirectory from '../sections/doctors/DoctorsDirectory';
import DoctorsHelp from '../sections/doctors/DoctorsHelp';
import DoctorsCTA from '../sections/doctors/DoctorsCTA';

export default function DoctorsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-800 overflow-x-hidden">
      <Navbar />
      <main>
        <DoctorsHero />
        <DoctorsIntro />
        <DoctorsDirectory />
        <DoctorsHelp />
        <DoctorsCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}