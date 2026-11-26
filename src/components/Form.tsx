import { useState } from 'react';
import { X } from 'lucide-react';
import type { ReactNode, FormEvent } from 'react';
export function Modal({ title, onClose, onSubmit, children, submitLabel = 'Save' }: { title: string; onClose: () => void; onSubmit: () => void; children: ReactNode; submitLabel?: string }) {
  const submit = (event: FormEvent) => { event.preventDefault(); onSubmit(); };
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/35 p-4" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}><form onSubmit={submit} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"><div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-semibold">{title}</h2><button type="button" className="rounded-lg p-2 text-muted hover:bg-cream" onClick={onClose} aria-label="Close"><X size={18}/></button></div><div className="space-y-4">{children}</div><div className="mt-7 flex justify-end gap-3"><button type="button" onClick={onClose} className="btn-secondary">Cancel</button><button type="submit" className="btn-primary">{submitLabel}</button></div></form></div>;
}
export function Field({ label, value, onChange, type = 'text', required = false, min, step, placeholder }: { label: string; value: string | number; onChange: (value: string) => void; type?: string; required?: boolean; min?: number; step?: number; placeholder?: string }) {
 return <label className="block text-sm font-medium text-ink">{label}<input className="field mt-1.5" type={type} value={value} onChange={e => onChange(e.target.value)} required={required} min={min} step={step} placeholder={placeholder}/></label>;
}
export function SelectField({ label, value, onChange, options, required = false }: { label: string; value: string; onChange: (value: string) => void; options: { label: string; value: string }[]; required?: boolean }) {
 return <label className="block text-sm font-medium text-ink">{label}<select className="field mt-1.5" value={value} onChange={e => onChange(e.target.value)} required={required}>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>;
}
export function TextAreaField({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string }) {
 return <label className="block text-sm font-medium text-ink">{label}<textarea className="field mt-1.5 min-h-24 resize-y" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}/></label>;
}
export function useDialog<T>(initial: T) { const [open, setOpen] = useState(false); const [value, setValue] = useState(initial); return { open, setOpen, value, setValue }; }
