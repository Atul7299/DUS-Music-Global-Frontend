import { useState } from 'react';
import { Disc3, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { publicService } from '../services/publicService';

const INITIAL_FORM = {
  artistName: '',
  email: '',
  phone: '',
  songName: '',
  musicLanguage: 'Hindi',
  genre: 'Pop / Regional Fusion',
  demoLink: '',
  message: '',
};

export default function DistributionForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', text: '' });
    try {
      const res = await publicService.submitDistribution(form);
      setStatus({ type: 'success', text: res.message });
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Unable to submit distribution request.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="glass-card rounded-3xl p-7 sm:p-10 border border-violet-500/30 shadow-glow">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-11 h-11 rounded-2xl bg-violet-600/25 border border-violet-400/40 flex items-center justify-center text-violet-300">
          <Disc3 className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-display text-2xl font-bold text-white">
            Music Distribution Enquiry
          </h3>
          <p className="text-xs text-zinc-400">
            Submit your track or demo for global release review with DUS Global Music.
          </p>
        </div>
      </div>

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
              Artist Name *
            </label>
            <input
              type="text"
              required
              value={form.artistName}
              onChange={(e) => setForm({ ...form, artistName: e.target.value })}
              placeholder="Stage / Artist Name"
              className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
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
              placeholder="artist@domain.com"
              className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Phone / WhatsApp *
            </label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 ..."
              className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Song Name *
            </label>
            <input
              type="text"
              required
              value={form.songName}
              onChange={(e) => setForm({ ...form, songName: e.target.value })}
              placeholder="Track / Single Title"
              className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Music Language *
            </label>
            <select
              required
              value={form.musicLanguage}
              onChange={(e) => setForm({ ...form, musicLanguage: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-[#0c0c14] border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
            >
              <option value="Hindi">Hindi</option>
              <option value="Bhojpuri">Bhojpuri</option>
              <option value="Punjabi">Punjabi</option>
              <option value="Awadhi">Awadhi</option>
              <option value="Urdu">Urdu</option>
              <option value="English">English</option>
              <option value="Instrumental / Other">Instrumental / Other</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Genre *
            </label>
            <input
              type="text"
              required
              value={form.genre}
              onChange={(e) => setForm({ ...form, genre: e.target.value })}
              placeholder="e.g. Bhojpuri Pop, Hip-Hop, Devotional, Indie"
              className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            YouTube / Private Demo Link *
          </label>
          <input
            type="url"
            required
            value={form.demoLink}
            onChange={(e) => setForm({ ...form, demoLink: e.target.value })}
            placeholder="https://youtube.com/... or Google Drive / SoundCloud link"
            className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Message & Release Notes
          </label>
          <textarea
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Share target release date, collaborators, or production requirements..."
            className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-semibold text-sm shadow-glow disabled:opacity-60 transition"
        >
          <Send className="w-4 h-4" />
          {submitting ? 'Submitting Demo...' : 'Submit Distribution Request'}
        </button>
      </form>
    </div>
  );
}
