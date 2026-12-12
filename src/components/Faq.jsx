import { ChevronDown, CalendarDays, Home } from 'lucide-react';
import './Faq.css';

const FAQS = [
  {
    q: '¿Qué días atiendes?',
    a: 'De lunes a viernes, de 10:00 a 19:00. Escríbeme por WhatsApp y coordinamos.',
  },
  {
    q: '¿Vas a domicilio?',
    a: 'Sí, los lunes y miércoles. Para otros días coordinamos por WhatsApp.',
  },
  {
    q: '¿Cuánto demora una reparación?',
    a: 'Depende del estado del equipo. Después del diagnóstico te digo cuánto tiempo va a tomar, antes de empezar el trabajo.',
  },
  {
    q: '¿El diagnóstico tiene costo?',
    a: 'La revisión general no se cobra. Solo tiene costo el testeo de placa madre.',
  },
  {
    q: '¿Los trabajos tienen garantía?',
    a: 'Según el trabajo, la garantía es de 7 días. Antes de empezar te confirmo si aplica y qué cubre.',
  },
];

export default function Faq() {
  return (
    <section id="preguntas" className="faq">
      <div className="faq__separator" />
      <div className="container faq__inner">
        <div className="faq__intro">
          <span className="section-eyebrow">// preguntas-frecuentes</span>
          <h2 className="section-title">Antes de escribirme</h2>
          <p className="section-subtitle">
            Lo que más me preguntan sobre el servicio de reparación y mantención.
          </p>
          <ul className="faq__schedule">
            <li><CalendarDays size={16} /> Lunes a viernes, de 10:00 a 19:00</li>
            <li><Home size={16} /> A domicilio: lunes y miércoles</li>
          </ul>
        </div>

        <div className="faq__list">
          {FAQS.map(({ q, a }) => (
            <details key={q} className="faq__item">
              <summary className="faq__question">
                <h3>{q}</h3>
                <ChevronDown size={18} className="faq__chevron" aria-hidden="true" />
              </summary>
              <p className="faq__answer">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
