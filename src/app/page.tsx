import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import PortfolioGallery from '@/components/PortfolioGallery';
import InteractiveFooter from '@/components/InteractiveFooter';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <PortfolioGallery />
      <InteractiveFooter />
    </main>
  );
}
