const treatments = [
  {
    title: 'Dor em Pacientes Neurodivergentes',
    body: 'Atendimento adaptado a pessoas com TDAH, TEA e PAS, com linguagem acessível e estratégias que respeitam o ritmo e o perfil de cada paciente.',
  },
  {
    title: 'Neuromodulação com tDCS',
    body: 'Estimulação cerebral não invasiva que regula a atividade neural e melhora foco, humor e controle da dor. Segura, indolor e aplicada com supervisão médica.',
  },
  {
    title: 'Medicina Canabinoide',
    body: 'Uso médico responsável de compostos da Cannabis para dor crônica, ansiedade e distúrbios do sono. Consultas seguras, individualizadas e baseadas em evidências.',
  },
];

export default function FeaturedTreatments() {
  return (
    <section
      id="tratamentos"
      aria-label="Tratamentos em destaque"
      className="bg-[var(--color-bg-soft)] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-primary)] tracking-tight">
            Tratamentos em Destaque
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--color-accent)]">
            Abordagens diferenciadas para casos que exigem mais do que uma rotina ortopédica.
          </p>
        </header>

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {treatments.map((t) => (
            <li
              key={t.title}
              className="flex flex-col bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg lg:text-xl font-bold text-[var(--color-primary)]">
                {t.title}
              </h3>
              <p className="mt-3 flex-1 text-base text-[var(--color-text)]">{t.body}</p>
              <a
                href="https://wa.me/5551920004467"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-dark)] transition-colors"
              >
                Agendar Consulta
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
