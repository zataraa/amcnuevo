import { BrowserRouter, Routes, Route } from './router';
import { LanguageProvider } from './context/LanguageContext';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DepartmentsPage from './pages/DepartmentsPage';
import ServicesPage from './pages/ServicesPage';
import DoctorsPage from './pages/DoctorsPage';
import ContactPage from './pages/ContactPage';
import OurFacilitiesPage from './pages/OurFacilitiesPage';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter basename={import.meta.env.VITE_BASE_PATH ?? '/'}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/medical-specialties" element={<DepartmentsPage />} />
          <Route path="/Medical-Specialties" element={<DepartmentsPage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/our-facilities" element={<OurFacilitiesPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
