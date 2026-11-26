import type { AppData } from '../types/models';
export function PageHeader({ title, description }: { title: string; description: string }) { return <div className="mb-7"><h1 className="text-2xl font-semibold text-ink">{title}</h1><p className="mt-1.5 text-sm text-muted">{description}</p></div>; }
export function Button({ children, onClick, variant = 'primary' }: { children: import('react').ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary' }) { return <button onClick={onClick} className={variant === 'primary' ? 'btn-primary' : 'btn-secondary'}>{children}</button>; }
