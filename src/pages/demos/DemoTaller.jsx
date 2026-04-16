import { Link } from 'react-router-dom'
import { useEffect } from 'react'

function DemoTaller() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const servicios = [
    { icon: '🔧', nombre: 'Servicio Mayor', precio: 'Desde Q800', desc: 'Cambio de aceite, filtros, bujías y revisión completa.' },
    { icon: '🛞', nombre: 'Frenos', precio: 'Desde Q350', desc: 'Revisión, cambio de pastillas y discos de freno.' },
    { icon: '⚙️', nombre: 'Transmisión', precio: 'Cotizar', desc: 'Reparación y mantenimiento de caja automática y manual.' },
    { icon: '❄️', nombre: 'Aire Acondicionado', precio: 'Desde Q250', desc: 'Recarga de gas, diagnóstico y reparación del sistema A/C.' },
    { icon: '🔋', nombre: 'Sistema Eléctrico', precio: 'Desde Q200', desc: 'Diagnóstico computarizado, alternador, batería y cableado.' },
    { icon: '🚗', nombre: 'Diagnóstico General', precio: 'Q150', desc: 'Escaneo computarizado completo y reporte detallado.' },
  ]

  return (
    <div className="demo-page theme-taller">
      <div className="demo-nav">
        <h2>🔧 MotorFix</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="demo-badge">DEMO</span>
          <a href="#wa-taller" className="btn btn-wa" style={{ padding: '7px 16px', fontSize: '0.82rem', background: '#f97316' }}>Cotizar</a>
        </div>
      </div>

      <div className="demo-hero">
        <h1>Taller <span style={{ color: '#f97316' }}>MotorFix</span></h1>
        <p>Expertos en mecánica automotriz. Tu vehículo en las mejores manos.</p>
        <div className="flex-center">
          <a href="#wa-taller" className="btn btn-wa" style={{ background: '#f97316' }}>💬 Cotizar por WhatsApp</a>
          <a href="#servicios-t" className="btn btn-secondary">Ver servicios</a>
        </div>
      </div>

      <div className="demo-section" id="servicios-t">
        <h2 className="demo-section-title">Servicios</h2>
        <div className="cards-grid">
          {servicios.map((s, i) => (
            <div key={i} className="card">
              <div className="card-icon">{s.icon}</div>
              <h3>{s.nombre}</h3>
              <p>{s.desc}</p>
              <p style={{ color: '#f97316', fontWeight: 700, fontSize: '1.05rem', marginTop: '10px' }}>{s.precio}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="demo-section">
        <h2 className="demo-section-title">Encuéntranos</h2>
        <div className="demo-info-grid">
          <div className="demo-info-item"><h4>📍 Ubicación</h4><p>Zona 12, Ciudad de Guatemala (demo)</p></div>
          <div className="demo-info-item"><h4>⏰ Horario</h4><p>Lun - Sáb: 7:00 - 18:00</p></div>
          <div className="demo-info-item"><h4>📞 Emergencias</h4><p>+502 XXXX-XXXX (placeholder)</p></div>
        </div>
      </div>

      <div className="demo-section text-center" id="wa-taller">
        <h2 className="demo-section-title">¿Necesitas cotización?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '22px' }}>Escríbenos por WhatsApp con los detalles de tu vehículo.</p>
        <a href="#wa-taller" className="btn btn-wa" style={{ background: '#f97316' }}>💬 Cotizar por WhatsApp (placeholder)</a>
      </div>

      <div className="demo-footer">
        <p>Demo creado por <Link to="/">SynTek</Link>. ¿Quieres una web para tu taller? <Link to="/contacto">Contáctanos</Link></p>
        <div className="mt-12"><Link to="/portafolio" style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>← Volver al portafolio</Link></div>
      </div>
    </div>
  )
}

export default DemoTaller
