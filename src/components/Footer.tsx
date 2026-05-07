export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="text-sm">
            <p>© 2026 Dr. Alfredo Renato Metzger Filho — Todos os direitos reservados.</p>
            <p className="mt-1 text-white/80">CRM-RS 39343 · RQE 44522</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end text-sm font-semibold">
            <li>
              <a
                href="https://www.instagram.com/dr.alfredo.metzger/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://humanaortopedia.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Humana Ortopedia
              </a>
            </li>
            <li>
              <a
                href="http://lattes.cnpq.br/0681383464724828"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Lattes
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
