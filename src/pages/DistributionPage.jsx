import { CheckCircle2, Globe2, ShieldCheck, Zap } from 'lucide-react';
import SEO from '../components/SEO';
import DistributionForm from '../components/DistributionForm';

export default function DistributionPage() {
  return (
    <div className="pt-28 pb-20 min-h-screen bg-[#07070b]">
      <SEO
        pageKey="distribute"
        title="Join Our Label & Music Distribution | DUS STUDIOS LTD"
        description="Submit your track for worldwide digital music distribution and A&R review with DUS STUDIOS LTD."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
            Join Our Label • Global Distribution
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white leading-tight">
            RELEASE YOUR SOUND TO THE WORLD.
          </h1>
          <p className="text-zinc-300 leading-relaxed">
            Whether you are an independent vocalist, Bhojpuri or Hindi hitmaker, composer, or producer, submit your track to DUS STUDIOS LTD for global DSP distribution, YouTube Content ID, and label production partnerships.
          </p>

          <div className="space-y-4 pt-2">
            {[
              {
                icon: Globe2,
                title: 'Global Streaming Delivery',
                text: 'Deliver seamlessly to Spotify, Apple Music, YouTube Music, JioSaavn, Gaana, Amazon Music, and short-form reels.',
              },
              {
                icon: ShieldCheck,
                title: 'Rights & Metadata Precision',
                text: 'Clean ISRC/UPC assignment, YouTube Content ID claiming, and transparent release coordination.',
              },
              {
                icon: Zap,
                title: 'Creative & Visual Support',
                text: 'Upgrade your release with studio mixing, vertical shorts, and music video production in Lucknow.',
              },
            ].map((item, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-5 flex items-start gap-4">
                <item.icon className="w-5 h-5 text-violet-400 shrink-0 mt-1" />
                <div>
                  <h3 className="font-display font-bold text-white text-base">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-400 pt-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Every submission is reviewed directly by our Lucknow A&R desk.</span>
          </div>
        </div>

        <div className="lg:col-span-7">
          <DistributionForm />
        </div>
      </div>
    </div>
  );
}
