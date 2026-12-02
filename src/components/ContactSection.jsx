import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, Send, CheckCircle2, Mail, AlertCircle } from 'lucide-react';
import { publicService } from '../services/publicService';
import { useSiteData } from '../hooks/useSiteData';

export default function ContactSection() {
  const { data } = useSiteData();
  const seo = data.seo || {};
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: preselectedService ? `Enquiry: ${preselectedService}` : '',
    serviceInterest: preselectedService,
    message: '',
  });

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({
        ...prev,
        serviceInterest: preselectedService,
        subject: `Enquiry: ${preselectedService}`,
      }));
    }
  }, [preselectedService]);

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const phoneDisplay = seo.phone || '+91 7052657987';
  const whatsappClean = (seo.whatsappNumber || '917052657987').replace(/\D/g, '');
  const address =
    seo.address ||
    '37 Raghubar Enclave, Chandan Picnic Spot, Indira Nagar, Lucknow – 226015, Uttar Pradesh, India.';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', text: '' });
    try {
      const res = await publicService.submitEnquiry(form);
      setStatus({ type: 'success', text: res.message });
      setForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        serviceInterest: '',
        message: '',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Unable to submit enquiry. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24 bg-[#07070b] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-2">
            CONNECT WITH DUS GLOBAL MUSIC
          </h2>
          <p className="text-zinc-400 mt-3">
            Reach out for studio bookings, production collaborations, artist management, or label enquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Official Business Info + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-3xl p-7 space-y-6">
              <div>
                <p className="font-display text-2xl font-bold text-white">DUS Global Music</p>
                <p className="text-xs uppercase tracking-widest text-violet-400 mt-1">
                  Music Label & Music Production Company
                </p>
              </div>

              <div className="space-y-4 text-sm text-zinc-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Studio & Office Address
                    </p>
                    <p className="mt-1 leading-relaxed text-white">{address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Phone
                    </p>
                    <p className="mt-1 text-white font-medium">{phoneDisplay}</p>
                  </div>
                </div>

                {seo.publicEmail && (
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${seo.publicEmail}`}
                        className="mt-1 inline-block text-white hover:text-violet-300 transition"
                      >
                        {seo.publicEmail}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold shadow-glow transition"
                >
                  <Phone className="w-4 h-4" />
                  Click to Call
                </a>
                <a
                  href={`https://wa.me/${whatsappClean}?text=${encodeURIComponent(
                    'Hello DUS Global Music, I would like to enquire about your music label and production services.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-emerald-200 hover:text-white text-sm font-semibold transition"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>

            {/* Google Maps Location Section */}
            <div className="glass-card rounded-3xl overflow-hidden border border-white/10">
              <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between text-xs text-zinc-400">
                <span>Indira Nagar, Lucknow – 226015</span>
                <a
                  href="https://maps.google.com/?q=37+Raghubar+Enclave+Chandan+Picnic+Spot+Indira+Nagar+Lucknow+226015"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-400 hover:text-violet-300 font-medium"
                >
                  Open in Google Maps
                </a>
              </div>
              <iframe
                title="DUS Global Music Lucknow Location Map"
                src="https://www.google.com/maps?q=Indira+Nagar,+Lucknow,+Uttar+Pradesh+226015&output=embed"
                className="w-full h-56 border-0 grayscale contrast-125 opacity-90"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-7 sm:p-9">
            <h3 className="font-display text-2xl font-bold text-white mb-2">
              Send an Enquiry
            </h3>
            <p className="text-sm text-zinc-400 mb-6">
              Submissions are saved directly for the DUS Global Music team.
            </p>

            {status.text && (
              <div
                className={`mb-6 p-4 rounded-2xl border flex items-start gap-3 text-sm ${
                  status.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                    : 'bg-red-500/10 border-red-500/30 text-red-200'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white placeholder-zinc-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white placeholder-zinc-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 ..."
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white placeholder-zinc-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Service Interest
                  </label>
                  <select
                    value={form.serviceInterest}
                    onChange={(e) => setForm({ ...form, serviceInterest: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0c0c14] border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
                  >
                    <option value="">General Enquiry</option>
                    <option value="Music Distribution">Music Distribution</option>
                    <option value="Artist Management">Artist Management</option>
                    <option value="Music Production">Music Production</option>
                    <option value="Music Promotion">Music Promotion</option>
                    <option value="Recording and Mixing">Recording and Mixing</option>
                    <option value="Video Production">Video Production</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="How can we collaborate?"
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white placeholder-zinc-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your project, timeline, or studio goals..."
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white placeholder-zinc-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-semibold text-sm shadow-glow disabled:opacity-60 transition"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Sending...' : 'Send Enquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
