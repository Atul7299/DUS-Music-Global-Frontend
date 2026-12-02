import { Link } from 'react-router-dom';
import { MapPin, Phone, ArrowUpRight, ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useSiteData } from '../hooks/useSiteData';

export default function Footer() {
  const { data } = useSiteData();
  const seo = data.seo || {};

  return (
    <footer className="relative bg-[#050509] border-t border-violet-500/20 overflow-hidden">
      <div className="absolute inset-0 bg-radial-violet opacity-40 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo variant="white" className="h-12 w-auto" />
            </Link>
            <div>
              <p className="font-display text-lg font-bold tracking-wider text-white">
                YOUR MUSIC. OUR WORLD.
              </p>
              <p className="text-sm text-violet-300 mt-1">
                Discover. Create. Distribute. Grow.
              </p>
            </div>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              DUS Global Music is an independent music label and production house committed to crafting world-class audio, visual storytelling, and global digital distribution.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-300">
              <li>
                <Link to="/releases" className="hover:text-violet-300 transition">
                  Latest Music Releases
                </Link>
              </li>
              <li>
                <Link to="/shorts" className="hover:text-violet-300 transition">
                  Trending Music Shorts
                </Link>
              </li>
              <li>
                <Link to="/bhakti-sagar" className="hover:text-violet-300 transition">
                  DUS Bhakti Sagar
                </Link>
              </li>
              <li>
                <Link to="/videos" className="hover:text-violet-300 transition">
                  Music Video Gallery
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-violet-300 transition">
                  Production & Label Services
                </Link>
              </li>
              <li>
                <Link to="/distribute" className="hover:text-violet-300 transition">
                  Music Distribution Enquiry
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
              Headquarters
            </h3>
            <div className="space-y-3 text-sm text-zinc-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-violet-400 shrink-0 mt-1" />
                <p className="leading-relaxed">
                  {seo.address ||
                    '37 Raghubar Enclave, Chandan Picnic Spot, Indira Nagar, Lucknow – 226015, Uttar Pradesh, India.'}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-violet-400 shrink-0" />
                <a href="tel:+917052657987" className="hover:text-white transition">
                  {seo.phone || '+91 7052657987'}
                </a>
              </div>
              {seo.publicEmail && (
                <div className="text-sm text-zinc-300">
                  <a href={`mailto:${seo.publicEmail}`} className="hover:text-violet-300 transition">
                    {seo.publicEmail}
                  </a>
                </div>
              )}
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-violet-300 hover:text-white transition"
                >
                  Open Contact & Map <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} DUS Global Music. All rights reserved. Sample showcase items are clearly labeled and replaceable via Admin.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/about" className="hover:text-zinc-300 transition">
              About Us
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-violet-300 transition"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Label Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
