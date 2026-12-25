import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesAndBenefits from './components/ServicesAndBenefits';
import ProjectsAndProcess from './components/ProjectsAndProcess';
import TrustAndEnvironment from './components/TrustAndEnvironment';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesAndBenefits />
        <ProjectsAndProcess />
        <TrustAndEnvironment />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
