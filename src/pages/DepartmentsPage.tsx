import Navbar from '../components/Navbar';
import Footer from '../sections/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import DepartmentsHero from '../sections/departments/DepartmentsHero';
import DepartmentsSpecialties from '../sections/departments/DepartmentsSpecialties';
import DepartmentsIntegrated from '../sections/departments/DepartmentsIntegrated';
import DepartmentsCTA from '../sections/departments/DepartmentsCTA';

export default function DepartmentsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-800 overflow-x-hidden">
      <Navbar />
      <main>
        <DepartmentsHero />
        <DepartmentsSpecialties />
        <DepartmentsIntegrated />
        <DepartmentsCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
