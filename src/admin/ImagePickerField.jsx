import { useState } from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { adminService } from '../services/adminService';
import { resolveMediaUrl } from '../services/api';

export default function ImagePickerField({ label, value, onChange, category = 'general' }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('category', category);
      const asset = await adminService.uploadMedia(formData);
      onChange(asset.url);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-zinc-300">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/... or https://..."
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 focus:border-violet-500 focus:outline-none text-sm text-white"
        />
        <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-violet-600/25 hover:bg-violet-600/40 border border-violet-400/40 text-xs font-semibold text-violet-200 transition shrink-0">
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          <span>{uploading ? 'Uploading' : 'Upload'}</span>
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
        </label>
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
      {value && (
        <img
          src={resolveMediaUrl(value)}
          alt="Preview"
          className="h-16 w-24 object-cover rounded-lg border border-white/10 mt-1"
        />
      )}
    </div>
  );
}
