import { useEffect, useState } from 'react';
import { Upload, Trash2, Copy, Check, Loader2 } from 'lucide-react';
import { adminService } from '../services/adminService';
import { resolveMediaUrl } from '../services/api';

export default function AdminMediaPage() {
  const [assets, setAssets] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState('');

  const load = () => adminService.listMedia().then(setAssets);
  useEffect(() => {
    load();
  }, []);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      fd.append('category', 'library');
      await adminService.uploadMedia(fd);
      await load();
    } finally {
      setUploading(false);
    }
  };

  const handleCopy = (id, url) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 1800);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this uploaded image?')) return;
    await adminService.deleteMedia(id);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Media Library</h1>
          <p className="text-sm text-zinc-400">
            Upload images (automatically converted to optimized WebP) for Hero slides, Artists, and Releases.
          </p>
        </div>

        <label className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white shadow-glow">
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          <span>{uploading ? 'Optimizing & Uploading...' : 'Upload Image'}</span>
          <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
        </label>
      </div>

      {assets.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center text-sm text-zinc-400">
          No custom images uploaded yet. Upload your first artist photo, album cover, or hero banner above.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {assets.map((asset) => (
            <div key={asset._id} className="glass-card rounded-2xl overflow-hidden flex flex-col">
              <img
                src={resolveMediaUrl(asset.url)}
                alt={asset.altText || asset.filename}
                className="h-44 w-full object-cover"
              />
              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-white truncate">
                    {asset.originalName || asset.filename}
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    {asset.provider} • {(asset.size / 1024).toFixed(1)} KB
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(asset._id, asset.url)}
                    className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-zinc-200"
                  >
                    {copiedId === asset._id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy URL
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(asset._id)}
                    className="p-2 rounded-xl bg-red-600/15 hover:bg-red-600/30 text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
