import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#tratamentos', label: 'Tratamentos' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#contato', label: 'Contato' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-200/60">
      <nav
        aria-label="Navegação principal"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        <a
          href="#"
          className="font-bold text-[var(--color-primary)] text-lg tracking-tight"
          aria-label="Página inicial - Dr. Alfredo Metzger"
        >
          Dr. Alfredo Metzger
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-semibold text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://wa.me/5551920004467"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 rounded-full bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-dark)] transition-colors"
            >
              Agendar Consulta
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="md:hidden p-2 -mr-2 text-[var(--color-text)]"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-slate-200/60 bg-white">
          <ul className="px-4 py-4 flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block px-3 py-3 rounded-md text-base font-semibold text-[var(--color-text)] hover:bg-slate-50 hover:text-[var(--color-primary)] transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="https://wa.me/5551920004467"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-4 py-3 rounded-full bg-[var(--color-primary)] text-white text-base font-semibold hover:bg-[var(--color-primary-dark)] transition-colors"
                onClick={() => setOpen(false)}
              >
                Agendar Consulta
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
