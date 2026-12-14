import { useEffect } from 'react';
import { X } from 'lucide-react';
export default function InsightDialog({ open, onClose, title, description, category = 'metric' }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-[#050b18]/75 p-4 backdrop-blur-md" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="insight-title" className={`insight-dialog insight-${category} relative w-full max-w-lg rounded-2xl border border-white/10 bg-[#111a30] p-6 shadow-[0_28px_90px_rgba(0,0,0,.55)] sm:p-8`}>
        <div className="mb-5 flex items-start justify-between gap-4"><span className="text-[10px] font-bold uppercase tracking-[.22em] text-accent-300">Stratos Nova · Details</span><button type="button" onClick={onClose} aria-label="Close details" className="rounded-full border border-white/10 p-2 text-white/60 transition hover:bg-white/10 hover:text-white"><X size={17}/></button></div>
        <h2 id="insight-title" className="font-display text-2xl font-bold tracking-tight text-white">{title}</h2>
        <p className="mt-3 text-sm leading-7 text-white/60">{description}</p>
        <div className="mt-7 flex justify-end"><button type="button" onClick={onClose} className="btn-primary !px-5 !py-2.5 text-sm">Close</button></div>
      </section>
    </div>
  );
}
