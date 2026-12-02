import { useEffect, useState } from 'react';
import { CheckCircle2, Plus, Trash2, Save } from 'lucide-react';
import { adminService } from '../services/adminService';
import { useSiteData } from '../hooks/useSiteData';
import ImagePickerField from './ImagePickerField';

export default function AdminSeoPage() {
  const { refresh } = useSiteData();
  const [form, setForm] = useState({
    siteTitle: '',
    metaDescription: '',
    keywords: '',
    ogImage: '',
    publicEmail: '',
    phone: '',
    whatsappNumber: '',
    address: '',
    aboutOverview: '',
    aboutVision: '',
    aboutMission: '',
    aboutCommitment: '',
    heroSlides: [],
  });
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    adminService.getSeo().then((data) => {
      if (data) setForm((prev) => ({ ...prev, ...data }));
    });
  }, []);

  const updateSlide = (idx, field, value) => {
    const slides = [...(form.heroSlides || [])];
    slides[idx] = { ...slides[idx], [field]: value };
    setForm({ ...form, heroSlides: slides });
  };

  const addSlide = () => {
    setForm({
      ...form,
      heroSlides: [
        ...(form.heroSlides || []),
        {
          title: 'YOUR MUSIC. OUR WORLD.',
          subtitle: 'Discover the Sound. Create Your Legacy.',
          caption: 'DUS Global Music',
          image: '/images/hero-1.webp',
          ctaLabel: 'Explore Music',
          ctaLink: '/releases',
        },
      ],
    });
  };

  const removeSlide = (idx) => {
    setForm({
      ...form,
      heroSlides: (form.heroSlides || []).filter((_, i) => i !== idx),
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    try {
      await adminService.updateSeo(form);
      setSavedMsg('SEO, Contact, About & Hero settings saved.');
      refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-display text-3xl font-bold text-white">SEO & Site Settings</h1>
        <p className="text-sm text-zinc-400">
          Update meta tags, configurable public contact email, Lucknow address, Hero slides, and About Us copy without touching code.
        </p>
      </div>

      {savedMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center gap-2 text-sm text-emerald-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>{savedMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-white">Search & Social SEO</h2>
          <div>
            <label className="block text-xs text-zinc-300 mb-1">Global Site Title</label>
            <input
              value={form.siteTitle}
              onChange={(e) => setForm({ ...form, siteTitle: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-300 mb-1">Meta Description</label>
            <textarea
              rows={2}
              value={form.metaDescription}
              onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-300 mb-1">SEO Keywords</label>
            <input
              value={form.keywords}
              onChange={(e) => setForm({ ...form, keywords: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
            />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-white">Business Contact Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-zinc-300 mb-1">
                Public Contact Email (Optional — leave blank if unset)
              </label>
              <input
                type="email"
                value={form.publicEmail || ''}
                onChange={(e) => setForm({ ...form, publicEmail: e.target.value })}
                placeholder="Configure official email here"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-300 mb-1">Phone Number</label>
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs text-zinc-300 mb-1">Address</label>
            <input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
            />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white">Homepage Hero Slides</h2>
            <button
              type="button"
              onClick={addSlide}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-violet-600/30 text-xs font-semibold text-violet-200"
            >
              <Plus className="w-3.5 h-3.5" /> Add Slide
            </button>
          </div>

          <div className="space-y-4">
            {(form.heroSlides || []).map((slide, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-violet-300">Slide #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => removeSlide(idx)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <input
                  value={slide.title}
                  onChange={(e) => updateSlide(idx, 'title', e.target.value)}
                  placeholder="Headline"
                  className="w-full px-3 py-2 rounded-lg bg-black/50 border border-white/10 text-sm text-white"
                />
                <input
                  value={slide.subtitle}
                  onChange={(e) => updateSlide(idx, 'subtitle', e.target.value)}
                  placeholder="Subtitle"
                  className="w-full px-3 py-2 rounded-lg bg-black/50 border border-white/10 text-sm text-white"
                />
                <ImagePickerField
                  label="Hero Artist Photograph"
                  value={slide.image}
                  onChange={(url) => updateSlide(idx, 'image', url)}
                  category="hero"
                />
                <ImagePickerField
                  label="Ambient Stage Backdrop Image"
                  value={slide.backdropImage || ''}
                  onChange={(url) => updateSlide(idx, 'backdropImage', url)}
                  category="hero"
                />
                <input
                  value={slide.visualCreditNote || ''}
                  onChange={(e) => updateSlide(idx, 'visualCreditNote', e.target.value)}
                  placeholder="Internal image rights / license metadata (not shown in hero UI)"
                  className="w-full px-3 py-2 rounded-lg bg-black/50 border border-white/10 text-xs text-zinc-300"
                />
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm font-semibold shadow-glow"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save All Settings'}
        </button>
      </form>
    </div>
  );
}
