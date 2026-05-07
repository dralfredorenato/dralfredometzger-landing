export default function About() {
  return (
    <section
      id="sobre"
      aria-label="Sobre o Dr. Alfredo Metzger"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-primary)] tracking-tight">
          Sobre o Dr. Alfredo
        </h2>
        <div className="mt-8 space-y-6 text-base sm:text-lg text-[var(--color-text)]">
          <p>
            Cuidar da dor vai muito além de tratar o corpo. Envolve escutar o que ela quer
            dizer, compreender sua origem e transformar sofrimento em movimento. Sou
            ortopedista e traumatologista com interesse particular em tratamento da dor — e
            construí um modelo de atendimento que une ciência, empatia e tempo de qualidade.
          </p>
          <p>
            Minha missão é devolver qualidade de vida a cada pessoa que me procura, seja no
            consultório ou no conforto da própria casa. Acredito que a dor é sempre uma
            mensagem do corpo, e que cada paciente traz uma história única que precisa ser
            compreendida por completo.
          </p>
        </div>
      </div>
    </section>
  );
}
