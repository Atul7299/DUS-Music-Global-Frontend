import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Globe2,
  Users,
  Sliders,
  Megaphone,
  Mic2,
  Film,
  ArrowUpRight,
  Disc3,
  CheckCircle2,
} from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';

const ICON_MAP = {
  Globe2,
  Users,
  Sliders,
  Megaphone,
  Mic2,
  Film,
  Disc3,
};

export default function ServicesSection() {
  const { data } = useSiteData();
  const services = data.services || [];

  return (
    <section id="services" className="relative py-20 sm:py-24 bg-[#090910] border-t border-white/5">
      <div className="absolute right-0 top-20 w-[420px] h-[420px] rounded-full bg-fuchsia-600/10 blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
            End-to-End Label Capabilities
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-2">
            OUR SERVICES
          </h2>
          <p className="text-zinc-400 mt-3 text-base sm:text-lg">
            From your first studio vocal take to worldwide streaming distribution and visual production — built to scale independent and label releases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const IconComp = ICON_MAP[service.icon] || Disc3;
            const targetUrl =
              service.slug === 'music-distribution'
                ? '/distribute'
                : `/contact?service=${encodeURIComponent(service.title)}`;

            return (
              <motion.div
                key={service._id || service.slug || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-card glass-card-hover rounded-3xl p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600/30 to-fuchsia-600/20 border border-violet-400/30 flex items-center justify-center text-violet-300">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="text-sm text-zinc-300 mt-2 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  {service.deliverables?.length > 0 && (
                    <ul className="space-y-2 pt-2">
                      {service.deliverables.slice(0, 3).map((d, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-zinc-400">
                          <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-4 border-t border-white/10">
                  <Link
                    to={targetUrl}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-white transition group"
                  >
                    Enquire Now
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
