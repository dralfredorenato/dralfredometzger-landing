import { Check } from 'lucide-react';

const services = [
  'Avaliação ortopédica completa e análise funcional detalhada',
  'Tratamento de dor aguda, subaguda e crônica',
  'Infiltrações e bloqueios guiados por ultrassom',
  'Terapias regenerativas: PRP, ácido hialurônico, proloterapia',
  'Terapia por ondas de choque',
  'Controle da artrose e reabilitação não cirúrgica',
  'Atendimento domiciliar premium para pacientes com mobilidade reduzida',
  'Integração com fisioterapeutas, psicólogos e outros profissionais',
];

export default function MoreServices() {
  return (
    <section
      aria-label="Outros serviços"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-primary)] tracking-tight">
          Outros Serviços
        </h2>
        <ul className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-2">
          {services.map((service) => (
            <li key={service} className="flex items-start gap-3">
              <span
                className="mt-1 inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 shrink-0"
                aria-hidden="true"
              >
                <Check size={16} strokeWidth={3} />
              </span>
              <span className="text-base text-[var(--color-text)]">{service}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
