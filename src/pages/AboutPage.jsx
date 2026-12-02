import SEO from '../components/SEO';
import AboutSection from '../components/AboutSection';
import ContactSection from '../components/ContactSection';

export default function AboutPage() {
  return (
    <div className="pt-20 min-h-screen bg-[#07070b]">
      <SEO
        title="About DUS Global Music | Vision, Mission & Studio"
        description="Learn about DUS Global Music in Indira Nagar, Lucknow — our vision, mission, and commitment to independent and regional artists."
      />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
