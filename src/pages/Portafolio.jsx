import { Link } from 'react-router-dom'

function Portafolio() {
  const demos = [
    { titulo: 'Barbería NovaCut', desc: 'Página para barbería moderna. Servicios, precios y contacto directo por WhatsApp.', ruta: '/demo/barberia', tema: 'barberia', emoji: '💈', tags: ['Barbería', 'Servicios', 'WhatsApp'] },
    { titulo: 'Clínica SaludPlus', desc: 'Página para clínica médica. Especialidades, horarios y citas por WhatsApp.', ruta: '/demo/clinica', tema: 'clinica', emoji: '🏥', tags: ['Salud', 'Citas', 'WhatsApp'] },
    { titulo: 'Taller MotorFix', desc: 'Página para taller mecánico. Servicios, cotización y contacto para emergencias.', ruta: '/demo/taller', tema: 'taller', emoji: '🔧', tags: ['Automotriz', 'Cotización', 'WhatsApp'] },
  ]

  return (
    <section className="section">
      <div className="text-center">
        <span className="section-label">Portafolio</span>
        <h2 className="section-title">Demos que convierten</h2>
        <p className="section-sub" style={{ margin: '0 auto' }}>
          Cada demo está diseñado para convertir visitantes en clientes. El contacto por WhatsApp es placeholder por ahora.
        </p>
      </div>
      <div className="cards-grid">
        {demos.map((d, i) => (
          <Link key={i} to={d.ruta} className={`portfolio-card fade-in fade-in-${i + 1}`}>
            <div className={`portfolio-preview ${d.tema}`}>{d.emoji}</div>
            <div className="portfolio-body">
              <h3>{d.titulo}</h3>
              <p>{d.desc}</p>
              <div>{d.tags.map((t, j) => <span key={j} className="tag">{t}</span>)}</div>
              <div className="mt-16">
                <span className="btn btn-outline" style={{ padding: '9px 18px', fontSize: '0.82rem' }}>Ver demo →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Portafolio
