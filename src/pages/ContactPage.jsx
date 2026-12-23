import SEO from '../components/SEO';
import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  return (
    <div className="pt-20 min-h-screen bg-[#07070b]">
      <SEO
        pageKey="contact"
        title="Contact DUS STUDIOS LTD | Lucknow Studio & Enquiries"
        description="Contact DUS STUDIOS LTD at 37 Raghubar Enclave, Indira Nagar, Lucknow or call +91 7052657987."
      />
      <ContactSection />
    </div>
  );
}
