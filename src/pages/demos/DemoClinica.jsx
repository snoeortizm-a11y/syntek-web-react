import { Link } from 'react-router-dom'
import { useEffect } from 'react'

function DemoClinica() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const especialidades = [
    { icon: '🩺', nombre: 'Medicina General', desc: 'Consultas generales, chequeos preventivos y seguimiento integral.' },
    { icon: '🦷', nombre: 'Odontología', desc: 'Limpieza, extracciones, ortodoncia y estética dental.' },
    { icon: '👁️', nombre: 'Oftalmología', desc: 'Exámenes de vista, diagnóstico y tratamiento ocular.' },
    { icon: '🧒', nombre: 'Pediatría', desc: 'Atención especializada para bebés, niños y adolescentes.' },
    { icon: '🧠', nombre: 'Psicología', desc: 'Terapia individual, manejo de estrés y bienestar emocional.' },
    { icon: '💪', nombre: 'Fisioterapia', desc: 'Rehabilitación física, terapia deportiva y recuperación.' },
  ]

  return (
    <div className="demo-page theme-clinica">
      <div className="demo-nav">
        <h2>🏥 SaludPlus</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="demo-badge">DEMO</span>
          <a href="#wa-clinica" className="btn btn-wa" style={{ padding: '7px 16px', fontSize: '0.82rem' }}>Agendar</a>
        </div>
      </div>

      <div className="demo-hero">
        <h1>Clínica <span style={{ color: '#38bdf8' }}>SaludPlus</span></h1>
        <p>Tu salud es nuestra prioridad. Atención profesional para toda la familia.</p>
        <div className="flex-center">
          <a href="#wa-clinica" className="btn btn-wa">💬 Agendar por WhatsApp</a>
          <a href="#especialidades" className="btn btn-secondary">Ver especialidades</a>
        </div>
      </div>

      <div className="demo-section" id="especialidades">
        <h2 className="demo-section-title">Especialidades</h2>
        <div className="cards-grid">
          {especialidades.map((e, i) => (
            <div key={i} className="card">
              <div className="card-icon">{e.icon}</div>
              <h3>{e.nombre}</h3>
              <p>{e.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="demo-section">
        <h2 className="demo-section-title">Información</h2>
        <div className="demo-info-grid">
          <div className="demo-info-item"><h4>📍 Ubicación</h4><p>Zona 14, Ciudad de Guatemala (demo)</p></div>
          <div className="demo-info-item"><h4>⏰ Horario</h4><p>Lun - Vie: 8:00 - 17:00 · Sáb: 8:00 - 12:00</p></div>
          <div className="demo-info-item"><h4>📞 Contacto</h4><p>+502 XXXX-XXXX (placeholder)</p></div>
        </div>
      </div>

      <div className="demo-section text-center" id="wa-clinica">
        <h2 className="demo-section-title">Agenda tu cita hoy</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '22px' }}>Escríbenos por WhatsApp y te asignamos cita.</p>
        <a href="#wa-clinica" className="btn btn-wa">💬 Agendar por WhatsApp (placeholder)</a>
      </div>

      <div className="demo-footer">
        <p>Demo creado por <Link to="/">SynTek</Link>. ¿Quieres una web para tu clínica? <Link to="/contacto">Contáctanos</Link></p>
        <div className="mt-12"><Link to="/portafolio" style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>← Volver al portafolio</Link></div>
      </div>
    </div>
  )
}

export default DemoClinica
