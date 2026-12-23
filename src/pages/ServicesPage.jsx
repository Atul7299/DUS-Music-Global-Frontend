import SEO from '../components/SEO';
import ServicesSection from '../components/ServicesSection';
import DistributionForm from '../components/DistributionForm';

export default function ServicesPage() {
  return (
    <div className="pt-20 min-h-screen bg-[#07070b]">
      <SEO
        pageKey="services"
        title="Music Label & Production Services | DUS STUDIOS LTD"
        description="Music distribution, artist management, music production, promotion, recording & mixing, and video production by DUS STUDIOS LTD."
      />
      <ServicesSection />
      <section className="py-16 bg-[#07070b] border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <DistributionForm />
        </div>
      </section>
    </div>
  );
}
