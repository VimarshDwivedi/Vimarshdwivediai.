import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ExperienceSection from '../components/ExperienceSection';
import ProjectsSection from '../components/ProjectsSection';
import SkillsSection from '../components/SkillsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const Index = () => {
  console.log('Index component is rendering...');
  
  try {
    return (
      <div className="min-h-screen" style={{ backgroundColor: '#1a1a2e', color: '#ffffff' }}>
        <Navigation />
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('Error rendering Index:', error);
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#1a1a2e', color: '#ffffff' }}>
        <h1>Portfolio Loading...</h1>
      </div>
    );
  }
};

export default Index;
