import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../config';
import './WhatsAppFloat.css';

// Botón fijo de WhatsApp. Aparece al bajar (cuando el botón del hero ya no se ve).
export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={whatsappLink('Hola, vengo desde la página de ChacinPC y quiero más información')}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-float${visible ? ' wa-float--visible' : ''}`}
      aria-label="Escribir por WhatsApp"
      data-seccion="boton-flotante"
      tabIndex={visible ? 0 : -1}
    >
      <MessageCircle size={26} aria-hidden="true" />
      <span className="wa-float__label">WhatsApp</span>
    </a>
  );
}
