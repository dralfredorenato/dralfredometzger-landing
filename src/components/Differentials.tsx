import { Clock, Ear, Stethoscope, UserCheck, MessageCircleHeart, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Item = { icon: LucideIcon; title: string };

const items: Item[] = [
  { icon: Clock, title: 'Consulta de 45–60 minutos' },
  { icon: Ear, title: 'Escuta ativa e linguagem clara' },
  { icon: Stethoscope, title: 'Diagnóstico com imagem e raciocínio aprofundado' },
  { icon: UserCheck, title: 'Tratamento individualizado' },
  { icon: MessageCircleHeart, title: 'Acompanhamento digital pós-consulta' },
  { icon: ShieldCheck, title: 'Ambiente acolhedor e seguro' },
];

export default function Differentials() {
  return (
    <section
      id="diferenciais"
      aria-label="Diferenciais do atendimento"
      className="bg-[var(--color-bg-soft)] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-primary)] tracking-tight">
          Diferenciais
        </h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title }) => (
            <li
              key={title}
              className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-slate-200/60"
            >
              <span
                className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] shrink-0"
                aria-hidden="true"
              >
                <Icon size={24} />
              </span>
              <h3 className="text-base lg:text-lg font-semibold text-[var(--color-text)] pt-2">
                {title}
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
