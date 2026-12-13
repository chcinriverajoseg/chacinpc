import { Wallet, Calculator, Users, Store, BarChart3, MonitorSmartphone, ArrowRight, Check } from 'lucide-react';
import { whatsappLink } from '../config';
import './ChacinPos.css';

const FEATURES = [
  { icon: Wallet, title: 'Pagos mixtos', desc: 'Cobra una misma venta con más de un medio de pago.' },
  { icon: Calculator, title: 'Cierre de caja con arqueo', desc: 'Cuadra la caja al final del turno y detecta diferencias.' },
  { icon: Users, title: 'Usuarios con roles', desc: 'Permisos distintos para administrador, cajero y bodega.' },
  { icon: Store, title: 'Varias sucursales', desc: 'Cada venta queda asociada a la sucursal donde se hizo.' },
  { icon: BarChart3, title: 'Reportes de ventas', desc: 'Revisa cuánto vendes y qué se mueve más.' },
  { icon: MonitorSmartphone, title: 'Se instala como app', desc: 'Funciona en el navegador y se instala en el computador o la tablet.' },
];

const DEMO_LINK = whatsappLink('Hola, quiero ver una demo de ChacinPOS para mi negocio');

export default function ChacinPos() {
  return (
    <section id="chacinpos" className="pos">
      <div className="pos__separator" />
      <div className="container">
        <div className="pos__intro">
          <span className="section-eyebrow">// software para tu negocio</span>
          <h2 className="section-title">ChacinPOS: punto de venta<br />para comercios chilenos</h2>
          <p className="section-subtitle">
            Sistema de punto de venta que desarrollé para minimarkets, carnicerías y
            comercios de barrio. Vende, cobra y cuadra la caja desde el computador o la tablet.
          </p>
        </div>

        <div className="pos__layout">
          <ul className="pos__features">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <li key={title} className="pos__feature">
                <div className="pos__feature-icon"><Icon size={20} aria-hidden="true" /></div>
                <div>
                  <h3 className="pos__feature-title">{title}</h3>
                  <p className="pos__feature-desc">{desc}</p>
                </div>
              </li>
            ))}
          </ul>

          <aside className="pos__plan" aria-label="Precio de ChacinPOS">
            <span className="pos__plan-badge">Primer mes gratis · primeros 10 negocios</span>
            <p className="pos__plan-from">Planes desde</p>
            <p className="pos__plan-price">$9.990 <span>+ IVA / mes</span></p>
            <ul className="pos__plan-list">
              <li><Check size={16} aria-hidden="true" /> <strong>Básico:</strong> $9.990 + IVA / mes</li>
              <li><Check size={16} aria-hidden="true" /> <strong>Pro:</strong> $14.990 + IVA / mes</li>
            </ul>
            <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="pos__plan-cta">
              Pedir una demo <ArrowRight size={16} aria-hidden="true" />
            </a>
            <p className="pos__plan-note">Te muestro el sistema funcionando y vemos qué plan te conviene.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
