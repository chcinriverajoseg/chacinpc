import { useState, useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import './Gallery.css';
import BeforeAfter from './BeforeAfter';

// thumb: miniatura de 400 px para la grilla · src: versión grande para el visor
// w/h: tamaño de la miniatura (reserva el espacio y evita saltos de layout)
const ITEMS = [
  { type: 'img', n: 1, w: 400, h: 537, label: 'Procesador limpio, listo para pasta térmica nueva' },
  { type: 'img', n: 2, w: 400, h: 529, label: 'Ventilador de laptop Huawei — limpieza' },
  { type: 'img', n: 3, w: 400, h: 302, label: 'Conector del ventilador — revisión' },
  { type: 'img', n: 4, w: 400, h: 286, label: 'Placa madre Dell — diagnóstico' },
  { type: 'img', n: 6, w: 400, h: 291, label: 'Laptop abierta — disco duro y batería' },
  { type: 'img', n: 7, w: 400, h: 527, label: 'Pasta térmica reseca sobre el procesador' },
  { type: 'img', n: 9, w: 400, h: 287, label: 'Prueba de encendido con la placa expuesta' },
  { type: 'img', n: 10, w: 400, h: 517, label: 'Laptop desarmada — mantención completa' },
  { type: 'img', n: 11, w: 400, h: 352, label: 'Laptop Dell desarmada — revisión de placa' },
  { type: 'img', n: 12, w: 400, h: 299, label: 'Cables del ventilador — reconexión' },
  { type: 'video', src: '/trabajos/video1.mp4', poster: '/trabajos/video1-poster.webp', label: 'Proceso de reparación' },
  { type: 'video', src: '/trabajos/video2.mp4', poster: '/trabajos/video2-poster.webp', label: 'Diagnóstico de hardware sin errores' },
].map((item) =>
  item.type === 'img'
    ? { ...item, thumb: `/trabajos/thumbs/trabajo${item.n}.webp`, src: `/trabajos/trabajo${item.n}.webp` }
    : item
);

function GalleryItem({ item, onOpen, wide = false }) {
  return (
    <div
      className="gallery__item"
      onClick={() => onOpen(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen(item))}
      aria-label={`Ampliar: ${item.label}`}
    >
      {item.type === 'video' ? (
        <video
          src={item.src}
          poster={item.poster}
          preload="none"
          muted loop playsInline
          className="gallery__media"
          onMouseEnter={(e) => e.target.play()}
          onMouseLeave={(e) => { e.target.pause(); e.target.currentTime = 0; }}
        />
      ) : (
        <img
          src={item.thumb}
          srcSet={`${item.thumb} 400w, ${item.src} 1080w`}
          sizes={wide ? '(max-width: 600px) 50vw, 560px' : '(max-width: 600px) 50vw, 280px'}
          alt={item.label}
          width={item.w}
          height={item.h}
          loading="lazy"
          decoding="async"
          className="gallery__media"
        />
      )}
      <div className="gallery__overlay"><ZoomIn size={22} /><span>{item.label}</span></div>
      {item.type === 'video' && <span className="gallery__video-badge">▶ video</span>}
    </div>
  );
}

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  const closeLightbox = () => setLightbox(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => e.key === 'Escape' && setLightbox(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <section id="galeria" className="gallery">
      <div className="gallery__separator" />
      <div className="container">
        <span className="section-eyebrow">// trabajos reales</span>
        <h2 className="section-title">Galería de reparaciones</h2>
        <p className="section-subtitle" style={{ marginBottom: '40px', maxWidth: '540px' }}>
          Equipos reales intervenidos. Dell, Huawei, Asus, PS4 y más — diagnóstico,
          limpieza, cambio de pasta térmica y reparación de hardware.
        </p>

        <div className="gallery__grid">
          {/* Los dos primeros: el grande (2×2) y el ancho (2×1) */}
          {ITEMS.slice(0, 2).map((item) => (
            <GalleryItem key={item.label} item={item} onOpen={setLightbox} wide />
          ))}

          {/* Antes / después del cargador MacBook */}
          <div className="gallery__item" style={{ gridColumn: 'span 2', aspectRatio: 'unset' }}>
            <BeforeAfter
              antes="/trabajos/macbook-cargador-antes.webp"
              despues="/trabajos/macbook-cargador-despues1.webp"
              altAntes="Cable del cargador MacBook pelado, antes de la reparación"
              altDespues="Cargador MacBook reparado, cargando el equipo"
              label="Reparación cargador MacBook"
            />
          </div>

          {/* Resto (antes empezaba en 1 y repetía la segunda foto) */}
          {ITEMS.slice(2).map((item) => (
            <GalleryItem key={item.label} item={item} onOpen={setLightbox} />
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="lightbox" onClick={closeLightbox} role="dialog" aria-modal="true" aria-label={lightbox.label}>
          <button className="lightbox__close" onClick={closeLightbox} aria-label="Cerrar" autoFocus>
            <X size={24} />
          </button>
          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            {lightbox.type === 'video' ? (
              <video
                src={lightbox.src}
                poster={lightbox.poster}
                muted autoPlay loop playsInline controls
                className="lightbox__media"
              />
            ) : (
              <img src={lightbox.src} alt={lightbox.label} className="lightbox__media" />
            )}
            <p className="lightbox__label">{lightbox.label}</p>
          </div>
        </div>
      )}
    </section>
  );
}
