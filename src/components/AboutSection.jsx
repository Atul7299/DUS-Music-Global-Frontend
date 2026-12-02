import { motion } from 'framer-motion';
import { Compass, Target, ShieldCheck, Sparkles, Radio } from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';

const WHY_CHOOSE_US = [
  {
    title: 'Artist-First Transparent Ethos',
    description:
      'Clear release agreements, direct A&R collaboration, and honest communication at every stage of production.',
  },
  {
    title: 'Regional Soul, Global Polish',
    description:
      'Rooted in Lucknow’s cultural richness — elevating Bhojpuri, Hindi, folk-fusion, hip-hop, and indie music with international sound engineering.',
  },
  {
    title: 'Unified Studio & Distribution Pipeline',
    description:
      'Recording, mixing, music video direction, and global DSP distribution under one cohesive creative roof.',
  },
  {
    title: 'Dedicated Release Campaigns',
    description:
      'Tailored short-form video rollouts, YouTube optimization, and targeted audience growth strategies.',
  },
];

export default function AboutSection() {
  const { data } = useSiteData();
  const seo = data.seo || {};

  const overview =
    seo.aboutOverview ||
    'DUS Global Music is a modern music label and music production company based in Indira Nagar, Lucknow. Built for independent voices, regional storytellers, and visionary composers, we unite studio craft with worldwide digital distribution.';

  const vision =
    seo.aboutVision ||
    'To empower authentic artists from Uttar Pradesh, across India, and around the world to command international stages while retaining creative integrity.';

  const mission =
    seo.aboutMission ||
    'Discover. Create. Distribute. Grow. We pair modern recording, mixing, visual direction, and transparent distribution workflows so every release connects with listeners everywhere.';

  const commitment =
    seo.aboutCommitment ||
    'We are committed to high-integrity production standards, fair artist collaborations, and nurturing original music without artificial hype or gatekeeping.';

  return (
    <section id="about" className="relative py-20 sm:py-24 bg-[#090910] border-t border-white/5 overflow-hidden">
      <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-violet-700/15 blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
              <Radio className="w-3.5 h-3.5" />
              About DUS Global Music
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              CRAFTING SOUND. BUILDING CAREERS.
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">{overview}</p>
            <div className="p-5 rounded-2xl glass-card border-l-4 border-l-violet-500">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-300 mb-1.5">
                Music Industry Commitment
              </p>
              <p className="text-sm text-zinc-300 leading-relaxed">{commitment}</p>
            </div>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="glass-card rounded-3xl p-7 space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-violet-600/25 border border-violet-400/30 flex items-center justify-center text-violet-300">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-white">Our Vision</h3>
              <p className="text-sm text-zinc-300 leading-relaxed">{vision}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.08 }}
              className="glass-card rounded-3xl p-7 space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-fuchsia-600/25 border border-fuchsia-400/30 flex items-center justify-center text-fuchsia-300">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-white">Our Mission</h3>
              <p className="text-sm text-zinc-300 leading-relaxed">{mission}</p>
            </motion.div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <h3 className="font-display text-2xl font-bold text-white">Why Choose DUS Global Music</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-6 space-y-2.5">
                <ShieldCheck className="w-5 h-5 text-violet-400" />
                <h4 className="font-display text-base font-bold text-white">{item.title}</h4>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
