export default function Hero() {
  return (
    <section
      aria-label="Apresentação"
      className="relative bg-[var(--color-bg-soft)] pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-24 lg:pb-32"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-primary)] tracking-tight">
            Dr. Alfredo Metzger — Ortopedista da Dor em Porto Alegre
          </h1>
          <p className="mt-4 text-sm sm:text-base font-semibold text-[var(--color-accent)]">
            CRM-RS 39343 · RQE 44522 · Ortopedia, Traumatologia e Medicina da Dor
          </p>
          <p className="mt-6 italic text-lg sm:text-xl text-[var(--color-text)] border-l-4 border-[var(--color-primary)] pl-4">
            Não existe dor pequena. Existe alguém precisando ser ouvido.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="https://wa.me/5551920004467"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[var(--color-primary)] text-white font-semibold hover:bg-[var(--color-primary-dark)] transition-colors"
            >
              Agendar Consulta
            </a>
            <a
              href="https://humanaortopedia.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-semibold hover:bg-[var(--color-primary)] hover:text-white transition-colors"
            >
              Conhecer a Humana Ortopedia
            </a>
          </div>
        </div>

        <div className="order-first lg:order-last flex justify-center">
          <div
            role="presentation"
            aria-hidden="true"
            className="aspect-[4/5] w-full max-w-sm rounded-2xl bg-gradient-to-br from-[var(--color-primary)] via-[var(--color-primary-dark)] to-slate-700 shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
