import SEO from '../components/SEO';
import AboutSection from '../components/AboutSection';
import ContactSection from '../components/ContactSection';

export default function AboutPage() {
  return (
    <div className="pt-20 min-h-screen bg-[#07070b]">
      <SEO
        pageKey="about"
        title="About DUS STUDIOS LTD | Vision, Mission & Studio"
        description="Learn about DUS STUDIOS LTD in Indira Nagar, Lucknow — our vision, mission, and commitment to independent and regional artists."
      />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
