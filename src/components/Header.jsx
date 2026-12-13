import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { whatsappLink } from '../config';
import './Header.css';

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#paginas-web', label: 'Páginas web' },
  { href: '#chacinpos', label: 'ChacinPOS' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#contacto', label: 'Contacto' },
];

const DIAGNOSTICO_LINK = whatsappLink('Hola, vengo desde la página de ChacinPC y quiero pedir un diagnóstico para mi equipo');

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#top" className="header__brand">
          <img src="/logo-96.webp" alt="" width="40" height="40" className="header__logo" />
          <span className="header__brand-name">Chacin<span>PC</span></span>
        </a>
        <nav className="header__nav header__nav--desktop">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="header__link">{link.label}</a>
          ))}
          <a href={DIAGNOSTICO_LINK} target="_blank" rel="noopener noreferrer" className="header__cta">Pedir diagnóstico</a>
        </nav>
        <button
          className="header__toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="menu-movil"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav id="menu-movil" className="header__nav header__nav--mobile">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="header__link" onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href={DIAGNOSTICO_LINK} target="_blank" rel="noopener noreferrer" className="header__cta" onClick={() => setOpen(false)}>Pedir diagnóstico</a>
        </nav>
      )}
    </header>
  );
}
