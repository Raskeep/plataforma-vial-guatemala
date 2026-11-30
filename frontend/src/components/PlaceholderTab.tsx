import type { ReactNode } from 'react';

interface PlaceholderTabProps {
  title: string;
  description: string;
  icon: ReactNode;
}

export function PlaceholderTab({ title, description, icon }: PlaceholderTabProps) {
  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-700">
        {icon}
      </div>
      <span className="mt-4 inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
        Próximamente en Fase 2
      </span>
      <h2 className="mt-3 text-xl font-bold text-slate-900">{title}</h2>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
    </section>
  );
}

