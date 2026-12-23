import SEO from '../components/SEO';
import HeroSlider from '../components/HeroSlider';
import TrendingShorts from '../components/TrendingShorts';
import LatestReleases from '../components/LatestReleases';
import FeaturedArtists from '../components/FeaturedArtists';
import ServicesSection from '../components/ServicesSection';
import MusicVideosSection from '../components/MusicVideosSection';
import AboutSection from '../components/AboutSection';
import ContactSection from '../components/ContactSection';

export default function HomePage() {
  return (
    <>
      <SEO pageKey="home" />
      <HeroSlider />
      <TrendingShorts />
      <LatestReleases limit={6} showViewAll />
      <FeaturedArtists limit={4} showViewAll />
      <ServicesSection />
      <MusicVideosSection showViewAll />
      <AboutSection />
      <ContactSection />
    </>
  );
}
