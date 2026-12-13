import { Smartphone, MessageCircle, Globe, Search, ArrowRight, ExternalLink, BadgeCheck } from 'lucide-react';
import { whatsappLink } from '../config';
import './WebServices.css';

const INCLUDES = [
  { icon: Smartphone, title: 'Diseño adaptado a celular', desc: 'Se ve y funciona bien en teléfono, tablet y computador.' },
  { icon: MessageCircle, title: 'WhatsApp y redes', desc: 'Tus clientes te escriben o hacen su pedido con un toque.' },
  { icon: Globe, title: 'Dominio y hosting', desc: 'Configuro tu dominio y dejo la página publicada.' },
  { icon: Search, title: 'Alta en Google', desc: 'SEO básico y ayuda con tu Perfil de Empresa en Google.' },
];

const STEPS = [
  { title: 'Conversamos', desc: 'Me cuentas por WhatsApp qué vende tu negocio y qué necesitas en la página.' },
  { title: 'Propuesta', desc: 'Te envío una propuesta con lo que incluye, el precio y el plazo según tu proyecto.' },
  { title: 'Desarrollo', desc: 'Construyo la página y la revisamos juntos antes de publicarla.' },
  { title: 'Publicación', desc: 'La publico con tu dominio y la doy de alta en Google.' },
];

const EXAMPLES = [
  {
    name: 'Callejeros Burger',
    rubro: 'Restaurante / hamburguesería',
    desc: 'Menú interactivo, combos, galería y reservas. Animaciones suaves y diseño 100% adaptado a celular.',
    url: 'https://callejeros-burger.vercel.app',
  },
  {
    name: 'La Sabrosa',
    rubro: 'Delivery de comida',
    desc: 'Tienda con pedidos, seguimiento en mapa, chat con el repartidor y panel de administración.',
    url: 'https://la-sabrosa.vercel.app',
  },
];

const QUOTE_LINK = whatsappLink('Hola, quiero cotizar una página web para mi negocio');

export default function WebServices() {
  return (
    <section id="paginas-web" className="web">
      <div className="web__separator" />
      <div className="container">
        <div className="web__intro">
          <span className="section-eyebrow">// páginas web para negocios</span>
          <h2 className="section-title">Tu negocio en internet,<br />listo para recibir clientes</h2>
          <p className="section-subtitle">
            Hago páginas web a medida para negocios de Concón, Viña del Mar y Quintero:
            rápidas, fáciles de usar en el celular y conectadas a tu WhatsApp.
          </p>
        </div>

        {/* Trabajo real para un cliente */}
        <article className="web__case">
          <div className="web__case-head">
            <span className="web__case-badge"><BadgeCheck size={15} aria-hidden="true" /> Cliente real</span>
            <h3 className="web__case-title">Landing page para una carnicería en Concón</h3>
          </div>
          <p className="web__case-desc">
            Página para mostrar los productos y recibir pedidos directo por WhatsApp,
            con diseño oscuro y adaptada al celular.
          </p>
          <ul className="web__case-tags" aria-label="Tecnologías">
            <li>React</li><li>Vite</li><li>Tailwind CSS</li><li>Pedidos por WhatsApp</li>
          </ul>
        </article>

        <div className="web__grid">
          {/* Qué incluye */}
          <div className="web__block">
            <h3 className="web__block-title">Qué incluye tu página</h3>
            <ul className="web__includes">
              {INCLUDES.map(({ icon: Icon, title, desc }) => (
                <li key={title} className="web__include">
                  <div className="web__include-icon"><Icon size={19} aria-hidden="true" /></div>
                  <div>
                    <h4>{title}</h4>
                    <p>{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Cómo trabajo */}
          <div className="web__block">
            <h3 className="web__block-title">Cómo trabajo</h3>
            <ol className="web__steps">
              {STEPS.map(({ title, desc }, i) => (
                <li key={title} className="web__step">
                  <span className="web__step-num" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h4>{title}</h4>
                    <p>{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Ejemplos por rubro */}
        <h3 className="web__examples-title">Así se vería la página de tu negocio</h3>
        <div className="web__examples">
          {EXAMPLES.map((ex) => (
            <a key={ex.name} href={ex.url} target="_blank" rel="noopener noreferrer" className="web__example">
              <span className="web__example-rubro">{ex.rubro}</span>
              <h4 className="web__example-name">{ex.name} <ExternalLink size={15} aria-hidden="true" /></h4>
              <p className="web__example-desc">{ex.desc}</p>
              <span className="web__example-note">Proyecto de demostración · ver en vivo</span>
            </a>
          ))}
        </div>

        <div className="web__cta">
          <p>Precios desde <strong>$120.000</strong>. El plazo depende del proyecto y te lo indico en la propuesta.</p>
          <a href={QUOTE_LINK} target="_blank" rel="noopener noreferrer" className="web__cta-btn">
            Cotizar mi página <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
