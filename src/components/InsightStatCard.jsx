import { useState } from 'react';
import InsightDialog from './InsightDialog';
export default function InsightStatCard({ label, value, icon: Icon, description, category = 'metric' }) {
  const [open, setOpen] = useState(false);
  return <>
    <button type="button" onClick={() => setOpen(true)} aria-label={'View details for ' + label} className="card group w-full text-left transition duration-300 hover:-translate-y-1 hover:border-accent-400/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400">
      {Icon && <Icon size={18} className="mb-3 text-accent-400 transition-transform duration-300 group-hover:scale-110"/>}
      <div className="font-display text-2xl font-bold">{value ?? '—'}</div><div className="mt-1 flex items-center justify-between gap-2 text-xs text-white/45"><span>{label}</span><span className="text-accent-300 opacity-0 transition-opacity group-hover:opacity-100">Details ↗</span></div>
    </button>
    <InsightDialog open={open} onClose={() => setOpen(false)} title={label} description={description || ('This ' + label.toLowerCase() + ' figure reflects the current records available in your Stratos Nova workspace.')} category={category}/>
  </>;
}
