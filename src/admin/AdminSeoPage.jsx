import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Save,
  Search,
  Globe,
  Share2,
  FileCode2,
  Building2,
  Copy,
  Download,
  Upload,
  RotateCcw,
  Sparkles,
  Check,
} from 'lucide-react';
import { adminService } from '../services/adminService';
import { useSiteData } from '../hooks/useSiteData';
import { DEFAULT_SEO_EXTENDED } from '../services/localStore';
import { resolveMediaUrl } from '../services/api';
import ImagePickerField from './ImagePickerField';

const TABS = [
  { id: 'search', label: 'Search & Meta SEO', icon: Search },
  { id: 'pages', label: 'Page-Wise SEO', icon: Globe },
  { id: 'social', label: 'Social & Schema', icon: Share2 },
  { id: 'technical', label: 'Verification & Sitemap', icon: FileCode2 },
  { id: 'site', label: 'Contact, About & Hero', icon: Building2 },
];

const PAGE_SEO_LIST = [
  { key: 'home', path: '/', label: 'Home Page' },
  { key: 'releases', path: '/releases', label: 'Music Releases & Albums' },
  { key: 'artists', path: '/artists', label: 'Artists Roster' },
  { key: 'bhaktiSagar', path: '/bhakti-sagar', label: 'DUS Bhakti Sagar' },
  { key: 'shorts', path: '/shorts', label: 'Trending Music Shorts' },
  { key: 'videos', path: '/videos', label: 'Music Videos Gallery' },
  { key: 'services', path: '/services', label: 'Services' },
  { key: 'distribute', path: '/distribute', label: 'Music Distribution' },
  { key: 'about', path: '/about', label: 'About Us' },
  { key: 'contact', path: '/contact', label: 'Contact Us' },
];

const SUGGESTED_KEYWORDS = [
  'DUS STUDIOS LTD',
  'music label Lucknow',
  'Bhojpuri music label',
  'Hindi songs 2026',
  'music distribution India',
  'recording studio Lucknow',
  'DUS Bhakti Sagar',
  'artist management India',
];

function extractMetaContentIfPasted(val) {
  const trimmed = String(val || '').trim();
  const match = trimmed.match(/content=["']([^"']+)["']/i);
  return match ? match[1] : trimmed;
}

export default function AdminSeoPage() {
  const { data: siteData, refresh } = useSiteData();
  const [activeTab, setActiveTab] = useState('search');
  const [form, setForm] = useState(DEFAULT_SEO_EXTENDED);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  useEffect(() => {
    adminService.getSeo().then((data) => {
      if (data) {
        setForm((prev) => ({
          ...prev,
          ...data,
          socialProfiles: { ...prev.socialProfiles, ...(data.socialProfiles || {}) },
          pageSeo: { ...prev.pageSeo, ...(data.pageSeo || {}) },
        }));
      }
    });
  }, []);

  const runtimeOrigin =
    typeof window !== 'undefined' ? window.location.origin : 'https://dusstudios.com';
  const liveOrigin = (form.canonicalBaseUrl || '').trim().replace(/\/+$/, '') || runtimeOrigin;

  const seoAudit = useMemo(() => {
    const titleLen = (form.siteTitle || '').trim().length;
    const descLen = (form.metaDescription || '').trim().length;
    const keywordsCount = (form.keywords || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean).length;

    const checks = [
      {
        label: 'Site Title (30–65 chars ideal)',
        ok: titleLen >= 25 && titleLen <= 70,
        detail: `${titleLen} chars`,
      },
      {
        label: 'Meta Description (110–165 chars ideal)',
        ok: descLen >= 100 && descLen <= 175,
        detail: `${descLen} chars`,
      },
      {
        label: 'Focus Keywords Added (3+)',
        ok: keywordsCount >= 3,
        detail: `${keywordsCount} keywords`,
      },
      {
        label: 'Open Graph Share Image Set',
        ok: Boolean((form.ogImage || '').trim()),
        detail: form.ogImage ? 'Configured' : 'Missing',
      },
      {
        label: 'Canonical Domain Configured',
        ok: Boolean((form.canonicalBaseUrl || '').trim()),
        detail: form.canonicalBaseUrl ? form.canonicalBaseUrl : 'Using current origin',
      },
      {
        label: 'Search Indexing Allowed',
        ok: !(form.robots || '').includes('noindex'),
        detail: form.robots || 'index, follow',
      },
      {
        label: 'JSON-LD Structured Data Enabled',
        ok: form.enableSchema !== false,
        detail: form.enableSchema !== false ? form.schemaType || 'MusicGroup' : 'Disabled',
      },
      {
        label: 'Google Verification / Analytics',
        ok: Boolean((form.googleSiteVerification || '').trim() || (form.gaMeasurementId || '').trim()),
        detail:
          form.googleSiteVerification || form.gaMeasurementId ? 'Configured' : 'Optional — add ID',
      },
    ];
    const passed = checks.filter((c) => c.ok).length;
    const score = Math.round((passed / checks.length) * 100);
    return { checks, score, passed, total: checks.length };
  }, [form]);

  const generatedSitemap = useMemo(() => {
    const staticPaths = [
      { path: '/', freq: 'daily', priority: '1.0' },
      { path: '/releases', freq: 'daily', priority: '0.9' },
      { path: '/bhakti-sagar', freq: 'weekly', priority: '0.9' },
      { path: '/artists', freq: 'weekly', priority: '0.9' },
      { path: '/shorts', freq: 'weekly', priority: '0.8' },
      { path: '/videos', freq: 'weekly', priority: '0.8' },
      { path: '/services', freq: 'monthly', priority: '0.8' },
      { path: '/about', freq: 'monthly', priority: '0.7' },
      { path: '/distribute', freq: 'monthly', priority: '0.9' },
      { path: '/contact', freq: 'monthly', priority: '0.8' },
    ];
    const artistPaths = (siteData.artists || [])
      .filter((a) => a.slug)
      .map((a) => ({ path: `/artists/${a.slug}`, freq: 'weekly', priority: '0.8' }));

    const allUrls = [...staticPaths, ...artistPaths]
      .map(
        (u) =>
          `  <url>\n    <loc>${liveOrigin}${u.path}</loc>\n    <changefreq>${u.freq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls}\n</urlset>`;
  }, [liveOrigin, siteData.artists]);

  const generatedRobots = useMemo(() => {
    if ((form.customRobotsTxt || '').trim()) return form.customRobotsTxt;
    return `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${liveOrigin}/sitemap.xml`;
  }, [form.customRobotsTxt, liveOrigin]);

  const updatePageSeo = (pageKey, field, value) => {
    setForm((prev) => ({
      ...prev,
      pageSeo: {
        ...(prev.pageSeo || {}),
        [pageKey]: {
          ...((prev.pageSeo && prev.pageSeo[pageKey]) || {}),
          [field]: value,
        },
      },
    }));
  };

  const addKeyword = (kw) => {
    const current = (form.keywords || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (!current.some((c) => c.toLowerCase() === kw.toLowerCase())) {
      setForm({ ...form, keywords: [...current, kw].join(', ') });
    }
  };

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
          subtitle: 'Discover. Create. Distribute. Grow.',
          caption: 'DUS STUDIOS LTD',
          image: '/images/hero-artist-pawan.webp',
          backdropImage: '/images/hero-sonu-1.webp',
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
    setErrorMsg('');
    try {
      await adminService.updateSeo(form);
      setSavedMsg('All SEO & Website Settings saved and applied live!');
      refresh();
    } catch (err) {
      setErrorMsg(err.message || 'Could not save SEO settings.');
    } finally {
      setSaving(false);
    }
  };

  const copyText = (key, text) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  const downloadFile = (filename, content, mime = 'text/plain') => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportBackup = () => {
    const backup = adminService.exportBackup();
    downloadFile(
      `dus-studios-backup-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(backup, null, 2),
      'application/json'
    );
  };

  const handleImportBackup = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    setSavedMsg('');
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const merged = adminService.importBackup(parsed);
      setForm((prev) => ({ ...prev, ...(merged.seo || {}) }));
      refresh();
      setSavedMsg('Backup imported successfully! Songs, SEO, and catalog restored.');
    } catch (err) {
      setErrorMsg(err.message || 'Invalid backup JSON file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleResetDefaults = () => {
    if (!window.confirm('Reset all local SEO & catalog edits back to original site defaults?')) {
      return;
    }
    const defaults = adminService.resetToDefaults();
    setForm(defaults.seo);
    refresh();
    setSavedMsg('Reset to default site catalog and SEO settings.');
  };

  const titleLen = (form.siteTitle || '').trim().length;
  const descLen = (form.metaDescription || '').trim().length;

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">SEO Control Center</h1>
          <p className="text-sm text-zinc-400 mt-1">
            Manage Google meta tags, page-wise SEO, Open Graph social cards, Schema.org JSON-LD, Search Console verification, sitemap.xml & site settings.
          </p>
        </div>
        <div className="glass-card rounded-2xl px-4 py-2.5 border border-violet-500/30 flex items-center gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-zinc-400">SEO Readiness</p>
            <p className="font-display text-xl font-black text-white">
              {seoAudit.score}%{' '}
              <span className="text-xs font-normal text-zinc-400">
                ({seoAudit.passed}/{seoAudit.total})
              </span>
            </p>
          </div>
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              seoAudit.score >= 75
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'bg-amber-500/20 text-amber-300'
            }`}
          >
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* SEO Health Checklist Summary */}
      <div className="glass-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {seoAudit.checks.map((item) => (
          <div
            key={item.label}
            className="flex items-start gap-2 p-2.5 rounded-xl bg-black/35 border border-white/5"
          >
            {item.ok ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            )}
            <div className="min-w-0">
              <p className="text-xs font-medium text-white truncate">{item.label}</p>
              <p className="text-[11px] text-zinc-400 truncate">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      {savedMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center gap-2 text-sm text-emerald-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{savedMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-500/15 border border-red-500/30 flex items-center gap-2 text-sm text-red-200">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition ${
              activeTab === t.id
                ? 'bg-violet-600 text-white shadow-glow'
                : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            <t.icon className="w-3.5 h-3.5" />
            {t.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* TAB 1: SEARCH & META SEO */}
        {activeTab === 'search' && (
          <div className="space-y-6">
            {/* Live Google SERP Preview */}
            <div className="glass-card rounded-2xl p-6 space-y-3 border border-violet-500/20">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                Live Google Search Preview
              </p>
              <div className="p-4 rounded-xl bg-white text-zinc-900 space-y-1">
                <p className="text-xs text-zinc-600 truncate">
                  {liveOrigin} ›
                </p>
                <p className="text-lg font-medium text-[#1a0dab] leading-snug line-clamp-1">
                  {form.siteTitle || 'DUS STUDIOS LTD — YOUR MUSIC. OUR WORLD.'}
                </p>
                <p className="text-xs text-[#4d5156] leading-relaxed line-clamp-2">
                  {form.metaDescription ||
                    'DUS STUDIOS LTD is a premier music label and music production company in Lucknow, India.'}
                </p>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-white">Global Search Meta Tags</h2>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs text-zinc-300">Global Site Title (Meta Title)</label>
                  <span
                    className={`text-[11px] ${
                      titleLen >= 30 && titleLen <= 65 ? 'text-emerald-400' : 'text-amber-400'
                    }`}
                  >
                    {titleLen} / 60 chars
                  </span>
                </div>
                <input
                  value={form.siteTitle || ''}
                  onChange={(e) => setForm({ ...form, siteTitle: e.target.value })}
                  placeholder="DUS STUDIOS LTD — YOUR MUSIC. OUR WORLD."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs text-zinc-300">Global Meta Description</label>
                  <span
                    className={`text-[11px] ${
                      descLen >= 110 && descLen <= 165 ? 'text-emerald-400' : 'text-amber-400'
                    }`}
                  >
                    {descLen} / 160 chars
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={form.metaDescription || ''}
                  onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                  placeholder="Describe your music label, studio, distribution & regional artists for Google search..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs text-zinc-300 mb-1">
                  SEO Focus Keywords (comma-separated)
                </label>
                <textarea
                  rows={2}
                  value={form.keywords || ''}
                  onChange={(e) => setForm({ ...form, keywords: e.target.value })}
                  placeholder="DUS STUDIOS LTD, music label Lucknow, Bhojpuri songs, music distribution..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {SUGGESTED_KEYWORDS.map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => addKeyword(kw)}
                      className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-violet-600/30 border border-white/10 text-[11px] text-zinc-300 transition"
                    >
                      + {kw}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs text-zinc-300">Canonical Live Domain URL</label>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, canonicalBaseUrl: runtimeOrigin })}
                      className="text-[11px] text-violet-400 hover:underline"
                    >
                      Use Current URL
                    </button>
                  </div>
                  <input
                    type="url"
                    value={form.canonicalBaseUrl || ''}
                    onChange={(e) => setForm({ ...form, canonicalBaseUrl: e.target.value })}
                    placeholder={runtimeOrigin}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-zinc-300 mb-1">
                    Search Engine Robots Directive
                  </label>
                  <select
                    value={form.robots || 'index, follow'}
                    onChange={(e) => setForm({ ...form, robots: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0c0c14] border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
                  >
                    <option value="index, follow">index, follow (Recommended — Google Indexes Site)</option>
                    <option value="index, nofollow">index, nofollow</option>
                    <option value="noindex, follow">noindex, follow</option>
                    <option value="noindex, nofollow">noindex, nofollow (Hide from Google)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Author / Publisher</label>
                  <input
                    value={form.author || ''}
                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                    placeholder="DUS STUDIOS LTD"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Site Language</label>
                  <select
                    value={form.language || 'en-IN'}
                    onChange={(e) => setForm({ ...form, language: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0c0c14] border border-white/10 text-sm text-white"
                  >
                    <option value="en-IN">English (India) — en-IN</option>
                    <option value="hi-IN">Hindi (India) — hi-IN</option>
                    <option value="en">English (Global) — en</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">OG Locale</label>
                  <input
                    value={form.locale || 'en_IN'}
                    onChange={(e) => setForm({ ...form, locale: e.target.value })}
                    placeholder="en_IN"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PAGE-WISE SEO */}
        {activeTab === 'pages' && (
          <div className="space-y-4">
            <div className="glass-card rounded-2xl p-5 border border-violet-500/20">
              <p className="text-xs text-zinc-300">
                Customize unique SEO Title, Description, Keywords & Social Image for each page URL. Leave any field empty to use the page&apos;s default SEO.
              </p>
            </div>
            {PAGE_SEO_LIST.map((pg) => {
              const entry = (form.pageSeo && form.pageSeo[pg.key]) || {};
              return (
                <div key={pg.key} className="glass-card rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base font-bold text-white">{pg.label}</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-[11px] text-violet-300 font-mono">
                      {pg.path}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      value={entry.title || ''}
                      onChange={(e) => updatePageSeo(pg.key, 'title', e.target.value)}
                      placeholder={`Custom SEO Title for ${pg.label}`}
                      className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
                    />
                    <input
                      value={entry.keywords || ''}
                      onChange={(e) => updatePageSeo(pg.key, 'keywords', e.target.value)}
                      placeholder="Page-specific keywords (comma-separated)"
                      className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={entry.description || ''}
                    onChange={(e) => updatePageSeo(pg.key, 'description', e.target.value)}
                    placeholder={`Custom Meta Description for ${pg.label} (140-160 chars recommended)`}
                    className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
                  />
                  <ImagePickerField
                    label="Custom Social Share Image (optional)"
                    value={entry.ogImage || ''}
                    onChange={(url) => updatePageSeo(pg.key, 'ogImage', url)}
                    category="seo"
                  />
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 3: SOCIAL CARDS & SCHEMA */}
        {activeTab === 'social' && (
          <div className="space-y-6">
            {/* Live Social Share Card Preview */}
            <div className="glass-card rounded-2xl p-6 space-y-3 border border-violet-500/20">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                WhatsApp / Facebook / X Social Preview
              </p>
              <div className="max-w-md rounded-2xl overflow-hidden border border-white/15 bg-[#12121b]">
                {(form.ogImage || '/dus-studios-logo.png') && (
                  <img
                    src={resolveMediaUrl(form.ogImage || '/dus-studios-logo.png')}
                    alt="Social Share Preview"
                    className="w-full h-44 object-cover bg-black"
                  />
                )}
                <div className="p-4 space-y-1">
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                    {liveOrigin.replace(/^https?:\/\//, '')}
                  </p>
                  <p className="font-display font-bold text-white text-sm line-clamp-1">
                    {form.ogTitle || form.siteTitle || 'DUS STUDIOS LTD — YOUR MUSIC. OUR WORLD.'}
                  </p>
                  <p className="text-xs text-zinc-400 line-clamp-2">
                    {form.ogDescription || form.metaDescription}
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-white">Open Graph & Twitter / X Tags</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">
                    OG Title (defaults to Site Title)
                  </label>
                  <input
                    value={form.ogTitle || ''}
                    onChange={(e) => setForm({ ...form, ogTitle: e.target.value })}
                    placeholder={form.siteTitle}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">OG Site Name</label>
                  <input
                    value={form.ogSiteName || ''}
                    onChange={(e) => setForm({ ...form, ogSiteName: e.target.value })}
                    placeholder="DUS STUDIOS LTD"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-zinc-300 mb-1">
                  OG Description (defaults to Meta Description)
                </label>
                <textarea
                  rows={2}
                  value={form.ogDescription || ''}
                  onChange={(e) => setForm({ ...form, ogDescription: e.target.value })}
                  placeholder={form.metaDescription}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
              </div>

              <ImagePickerField
                label="Default OG / Social Share Image (1200x630 recommended)"
                value={form.ogImage || ''}
                onChange={(url) => setForm({ ...form, ogImage: url })}
                category="seo"
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">OG Type</label>
                  <select
                    value={form.ogType || 'website'}
                    onChange={(e) => setForm({ ...form, ogType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0c0c14] border border-white/10 text-sm text-white"
                  >
                    <option value="website">website</option>
                    <option value="music.song">music.song</option>
                    <option value="music.album">music.album</option>
                    <option value="profile">profile</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Twitter / X Card</label>
                  <select
                    value={form.twitterCard || 'summary_large_image'}
                    onChange={(e) => setForm({ ...form, twitterCard: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0c0c14] border border-white/10 text-sm text-white"
                  >
                    <option value="summary_large_image">summary_large_image</option>
                    <option value="summary">summary</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Twitter / X Handle</label>
                  <input
                    value={form.twitterHandle || ''}
                    onChange={(e) => setForm({ ...form, twitterHandle: e.target.value })}
                    placeholder="@dusstudiosltd"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    Schema.org Structured Data (JSON-LD)
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Helps Google show rich Music Label & Song results in search.
                  </p>
                </div>
                <label className="flex items-center gap-2 text-xs text-zinc-200">
                  <input
                    type="checkbox"
                    checked={form.enableSchema !== false}
                    onChange={(e) => setForm({ ...form, enableSchema: e.target.checked })}
                  />
                  Enable JSON-LD Schema
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Schema Type</label>
                  <select
                    value={form.schemaType || 'MusicGroup'}
                    onChange={(e) => setForm({ ...form, schemaType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0c0c14] border border-white/10 text-sm text-white"
                  >
                    <option value="MusicGroup">MusicGroup (Music Label / Artist)</option>
                    <option value="Organization">Organization</option>
                    <option value="LocalBusiness">LocalBusiness (Recording Studio)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Founding Year</label>
                  <input
                    value={form.schemaFoundingYear || ''}
                    onChange={(e) => setForm({ ...form, schemaFoundingYear: e.target.value })}
                    placeholder="2024"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-zinc-300 mb-2">
                  Official Social Profile Links (Schema sameAs)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { key: 'youtube', label: 'YouTube Channel URL' },
                    { key: 'instagram', label: 'Instagram Profile URL' },
                    { key: 'spotify', label: 'Spotify Label / Artist URL' },
                    { key: 'facebook', label: 'Facebook Page URL' },
                    { key: 'x', label: 'X (Twitter) Profile URL' },
                  ].map((s) => (
                    <input
                      key={s.key}
                      type="url"
                      value={(form.socialProfiles && form.socialProfiles[s.key]) || ''}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          socialProfiles: {
                            ...(form.socialProfiles || {}),
                            [s.key]: e.target.value,
                          },
                        })
                      }
                      placeholder={s.label}
                      className="px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: VERIFICATION, SITEMAP & BACKUP */}
        {activeTab === 'technical' && (
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-white">
                Search Engine Verification & Analytics
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">
                    Google Search Console Verification Code
                  </label>
                  <input
                    value={form.googleSiteVerification || ''}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        googleSiteVerification: extractMetaContentIfPasted(e.target.value),
                      })
                    }
                    placeholder="Paste code or full <meta> tag"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">
                    Bing Webmaster Verification Code
                  </label>
                  <input
                    value={form.bingVerification || ''}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        bingVerification: extractMetaContentIfPasted(e.target.value),
                      })
                    }
                    placeholder="Bing msvalidate.01 code"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-zinc-300 mb-1">
                  Google Analytics 4 (GA4) Measurement ID
                </label>
                <input
                  value={form.gaMeasurementId || ''}
                  onChange={(e) => setForm({ ...form, gaMeasurementId: e.target.value })}
                  placeholder="G-XXXXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
              </div>
            </div>

            {/* Dynamic Sitemap.xml Generator */}
            <div className="glass-card rounded-2xl p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    Dynamic sitemap.xml Generator
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Auto-generated for {liveOrigin} with all routes & artist slugs.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => copyText('sitemap', generatedSitemap)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-xs text-zinc-200"
                  >
                    {copiedKey === 'sitemap' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy XML
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadFile('sitemap.xml', generatedSitemap, 'application/xml')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-violet-600/30 hover:bg-violet-600/50 text-xs text-violet-100"
                  >
                    <Download className="w-3.5 h-3.5" /> Download sitemap.xml
                  </button>
                </div>
              </div>
              <pre className="p-3.5 rounded-xl bg-black/60 border border-white/10 text-[11px] text-zinc-300 overflow-x-auto max-h-52">
                {generatedSitemap}
              </pre>
            </div>

            {/* Robots.txt Generator */}
            <div className="glass-card rounded-2xl p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">robots.txt Content</h2>
                  <p className="text-xs text-zinc-400">
                    Allows search crawlers on public pages and blocks /admin indexing.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => copyText('robots', generatedRobots)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-xs text-zinc-200"
                  >
                    {copiedKey === 'robots' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadFile('robots.txt', generatedRobots)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-violet-600/30 hover:bg-violet-600/50 text-xs text-violet-100"
                  >
                    <Download className="w-3.5 h-3.5" /> Download robots.txt
                  </button>
                </div>
              </div>
              <textarea
                rows={4}
                value={generatedRobots}
                onChange={(e) => setForm({ ...form, customRobotsTxt: e.target.value })}
                className="w-full p-3.5 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-zinc-200"
              />
            </div>

            {/* Export / Import Backup */}
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  Site Data Backup & Restore
                </h2>
                <p className="text-xs text-zinc-400">
                  Export your added songs, SEO settings, artists, and media as JSON or restore them on another device.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleExportBackup}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-violet-600/30 hover:bg-violet-600/50 text-xs font-semibold text-white"
                >
                  <Download className="w-4 h-4" /> Export Full Backup (JSON)
                </button>
                <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-zinc-200">
                  <Upload className="w-4 h-4" /> Import Backup (JSON)
                  <input
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportBackup}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={handleResetDefaults}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-red-600/15 hover:bg-red-600/30 text-xs font-semibold text-red-300"
                >
                  <RotateCcw className="w-4 h-4" /> Reset to Defaults
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: CONTACT, ABOUT & HERO */}
        {activeTab === 'site' && (
          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-white">Business Contact Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">
                    Public Contact Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={form.publicEmail || ''}
                    onChange={(e) => setForm({ ...form, publicEmail: e.target.value })}
                    placeholder="dusstudiosltd@gmail.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Phone Number</label>
                  <input
                    value={form.phone || ''}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">
                    WhatsApp Number (digits with country code)
                  </label>
                  <input
                    value={form.whatsappNumber || ''}
                    onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                    placeholder="917052657987"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-300 mb-1">Address</label>
                  <input
                    value={form.address || ''}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-white">About Us Copy</h2>
              {[
                { key: 'aboutOverview', label: 'Company Overview' },
                { key: 'aboutVision', label: 'Vision' },
                { key: 'aboutMission', label: 'Mission' },
                { key: 'aboutCommitment', label: 'Commitment' },
              ].map((item) => (
                <div key={item.key}>
                  <label className="block text-xs text-zinc-300 mb-1">{item.label}</label>
                  <textarea
                    rows={2}
                    value={form[item.key] || ''}
                    onChange={(e) => setForm({ ...form, [item.key]: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                  />
                </div>
              ))}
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
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3"
                  >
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
                      value={slide.title || ''}
                      onChange={(e) => updateSlide(idx, 'title', e.target.value)}
                      placeholder="Headline"
                      className="w-full px-3 py-2 rounded-lg bg-black/50 border border-white/10 text-sm text-white"
                    />
                    <input
                      value={slide.subtitle || ''}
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
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="sticky bottom-4 z-20 flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#0c0c14]/95 backdrop-blur-md border border-violet-500/30 shadow-glow">
          <p className="text-xs text-zinc-400 hidden sm:block">
            Changes apply immediately across the website once saved.
          </p>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white text-sm font-semibold shadow-glow disabled:opacity-60 transition ml-auto"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save All SEO & Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
