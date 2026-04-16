import { Link } from 'react-router-dom'
import { useEffect } from 'react'

function DemoBarberia() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const servicios = [
    { icon: '✂️', nombre: 'Corte Clásico', precio: 'Q50', desc: 'Corte tradicional con acabado profesional.' },
    { icon: '🪒', nombre: 'Afeitado Premium', precio: 'Q40', desc: 'Afeitado con navaja, toalla caliente y bálsamo.' },
    { icon: '✂️', nombre: 'Corte + Barba', precio: 'Q80', desc: 'Combo: corte a tu estilo y perfilado de barba.' },
    { icon: '💈', nombre: 'Diseño de Barba', precio: 'Q45', desc: 'Perfilado, delineado y diseño personalizado.' },
    { icon: '🧴', nombre: 'Tratamiento Capilar', precio: 'Q60', desc: 'Hidratación profunda para el cabello.' },
    { icon: '⭐', nombre: 'Paquete VIP', precio: 'Q120', desc: 'Corte + barba + tratamiento + bebida cortesía.' },
  ]

  return (
    <div className="demo-page theme-barberia">
      <div className="demo-nav">
        <h2>💈 NovaCut</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="demo-badge">DEMO</span>
          <a href="#wa-barberia" className="btn btn-wa" style={{ padding: '7px 16px', fontSize: '0.82rem' }}>Reservar</a>
        </div>
      </div>

      <div className="demo-hero">
        <h1>Barbería <span style={{ color: '#c9a96e' }}>NovaCut</span></h1>
        <p>Tu estilo, nuestra pasión. Cortes profesionales en un ambiente moderno.</p>
        <div className="flex-center">
          <a href="#wa-barberia" className="btn btn-wa">💬 Reservar por WhatsApp</a>
          <a href="#servicios-b" className="btn btn-secondary">Ver servicios</a>
        </div>
      </div>

      <div className="demo-section" id="servicios-b">
        <h2 className="demo-section-title">Nuestros Servicios</h2>
        <div className="cards-grid">
          {servicios.map((s, i) => (
            <div key={i} className="card">
              <div className="card-icon">{s.icon}</div>
              <h3>{s.nombre}</h3>
              <p>{s.desc}</p>
              <p style={{ color: '#c9a96e', fontWeight: 700, fontSize: '1.15rem', marginTop: '10px' }}>{s.precio}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="demo-section">
        <h2 className="demo-section-title">Visítanos</h2>
        <div className="demo-info-grid">
          <div className="demo-info-item"><h4>📍 Ubicación</h4><p>Zona 10, Ciudad de Guatemala (demo)</p></div>
          <div className="demo-info-item"><h4>⏰ Horario</h4><p>Lun - Sáb: 9:00 - 19:00</p></div>
          <div className="demo-info-item"><h4>📞 Contacto</h4><p>+502 XXXX-XXXX (placeholder)</p></div>
        </div>
      </div>

      <div className="demo-section text-center" id="wa-barberia">
        <h2 className="demo-section-title">¿Listo para tu corte?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '22px' }}>Agenda tu cita por WhatsApp y llega sin esperar.</p>
        <a href="#wa-barberia" className="btn btn-wa">💬 Reservar por WhatsApp (placeholder)</a>
      </div>

      <div className="demo-footer">
        <p>Demo creado por <Link to="/">SynTek</Link>. ¿Quieres una web así? <Link to="/contacto">Contáctanos</Link></p>
        <div className="mt-12"><Link to="/portafolio" style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>← Volver al portafolio</Link></div>
      </div>
    </div>
  )
}

export default DemoBarberia
