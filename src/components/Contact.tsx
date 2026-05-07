import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section
      id="contato"
      aria-label="Contato e localização"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-primary)] tracking-tight">
            Contato
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--color-accent)]">
            Atendimento privado em Porto Alegre. Agende sua consulta pelo WhatsApp.
          </p>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <span
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] shrink-0"
                aria-hidden="true"
              >
                <MapPin size={22} />
              </span>
              <div>
                <p className="font-semibold text-[var(--color-text)]">MEDPLEX NORTE — KLINIK</p>
                <p className="text-[var(--color-accent)]">
                  Rua Gomes Jardim, 201, Sala 505 — Santana — Porto Alegre/RS
                </p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <span
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] shrink-0"
                aria-hidden="true"
              >
                <Phone size={22} />
              </span>
              <div>
                <p className="font-semibold text-[var(--color-text)]">WhatsApp</p>
                <a
                  href="https://wa.me/5551920004467"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-primary)] hover:underline"
                >
                  (51) 92000-4467
                </a>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <span
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] shrink-0"
                aria-hidden="true"
              >
                <Mail size={22} />
              </span>
              <div>
                <p className="font-semibold text-[var(--color-text)]">E-mail</p>
                <a
                  href="mailto:contato@dralfredometzger.med.br"
                  className="text-[var(--color-primary)] hover:underline break-all"
                >
                  contato@dralfredometzger.med.br
                </a>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <span
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] shrink-0"
                aria-hidden="true"
              >
                <Clock size={22} />
              </span>
              <div>
                <p className="font-semibold text-[var(--color-text)]">Horário</p>
                <p className="text-[var(--color-accent)]">Seg a Sex 8h–18h · Sáb 8h–12h</p>
              </div>
            </li>

            <li className="pt-2">
              <a
                href="https://wa.me/5551920004467"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[var(--color-primary)] text-white font-semibold hover:bg-[var(--color-primary-dark)] transition-colors"
              >
                Agendar Consulta
              </a>
            </li>
          </ul>

          <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200/60 aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
            <iframe
              title="Localização do consultório no MedPlex Norte"
              src="https://maps.google.com/maps?q=-30.0277,-51.1794&t=&z=16&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
