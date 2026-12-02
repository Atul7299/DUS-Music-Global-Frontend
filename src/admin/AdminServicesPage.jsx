import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { adminService } from '../services/adminService';
import { useSiteData } from '../hooks/useSiteData';

const EMPTY_SERVICE = {
  title: '',
  shortDescription: '',
  fullDescription: '',
  deliverables: [],
  icon: 'Disc3',
  order: 1,
  isActive: true,
};

export default function AdminServicesPage() {
  const { refresh } = useSiteData();
  const [services, setServices] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_SERVICE);
  const [deliverablesText, setDeliverablesText] = useState('');

  const load = () => adminService.list('services').then(setServices);
  useEffect(() => {
    load();
  }, []);

  const openModal = (item = null) => {
    setForm(item ? { ...EMPTY_SERVICE, ...item } : EMPTY_SERVICE);
    setDeliverablesText((item?.deliverables || []).join('\n'));
    setEditing(item?._id || 'new');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      deliverables: deliverablesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    if (editing === 'new') {
      await adminService.create('services', payload);
    } else {
      await adminService.update('services', editing, payload);
    }
    setEditing(null);
    await load();
    refresh();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    await adminService.remove('services', id);
    await load();
    refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Manage Services</h1>
          <p className="text-sm text-zinc-400">
            Edit service offerings displayed on the homepage and services page.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openModal()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white"
        >
          <Plus className="w-4 h-4" /> Add Service
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s) => (
          <div key={s._id} className="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[11px] text-violet-400 font-semibold uppercase">
                Order #{s.order} • Icon: {s.icon}
              </span>
              <h3 className="font-display text-xl font-bold text-white mt-1">{s.title}</h3>
              <p className="text-xs text-zinc-300 mt-2 leading-relaxed">{s.shortDescription}</p>
            </div>
            <div className="flex items-center gap-2 pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => openModal(s)}
                className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs inline-flex items-center justify-center gap-1"
              >
                <Pencil className="w-3.5 h-3.5" /> Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(s._id)}
                className="px-3 py-2 rounded-xl bg-red-600/15 text-red-300"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl max-w-lg w-full p-6 space-y-4 border border-violet-500/30">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-white">
                {editing === 'new' ? 'Add Service' : 'Edit Service'}
              </h2>
              <button type="button" onClick={() => setEditing(null)} className="text-zinc-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Service Title *"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
              />
              <textarea
                rows={3}
                required
                value={form.shortDescription}
                onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                placeholder="Short Description *"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
              />
              <textarea
                rows={3}
                value={deliverablesText}
                onChange={(e) => setDeliverablesText(e.target.value)}
                placeholder="Key deliverables (one per line)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs text-white"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={form.icon}
                  onChange={(e) => setForm({ ...form, icon: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl bg-[#0c0c14] border border-white/10 text-sm text-white"
                >
                  <option value="Globe2">Globe2</option>
                  <option value="Users">Users</option>
                  <option value="Sliders">Sliders</option>
                  <option value="Megaphone">Megaphone</option>
                  <option value="Mic2">Mic2</option>
                  <option value="Film">Film</option>
                  <option value="Disc3">Disc3</option>
                </select>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                  placeholder="Order"
                  className="px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-4 py-2 rounded-full bg-white/5 text-xs text-zinc-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-6 py-2 rounded-full bg-violet-600 text-xs font-semibold text-white"
                >
                  <Check className="w-4 h-4" /> Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
