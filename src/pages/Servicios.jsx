function Servicios() {
  const servicios = [
    { icon: '🚀', titulo: 'Landing Page', desc: 'Página diseñada para convertir visitantes en clientes. Ideal para promociones o captar leads.', tags: ['Conversión', '1-3 días'] },
    { icon: '📋', titulo: 'Menú / Catálogo', desc: 'Catálogo digital de productos o servicios. Perfecto para restaurantes, tiendas y salones.', tags: ['Productos', 'Actualizable'] },
    { icon: '📅', titulo: 'Reservas / Citas', desc: 'Sistema de contacto para agendar citas por WhatsApp. Tus clientes eligen horario y te escriben.', tags: ['WhatsApp', 'Sin backend'] },
    { icon: '🔧', titulo: 'Mantenimiento', desc: 'Actualizaciones, correcciones y mejoras continuas. Tu web siempre al día sin preocuparte.', tags: ['Mensual', 'Soporte'] },
  ]

  return (
    <section className="section">
      <div className="text-center">
        <span className="section-label">Nuestros servicios</span>
        <h2 className="section-title">Soluciones web para tu negocio</h2>
        <p className="section-sub" style={{ margin: '0 auto' }}>
          Cada servicio está diseñado para ayudar a negocios locales a tener presencia digital sin complicaciones.
        </p>
      </div>
      <div className="cards-grid">
        {servicios.map((s, i) => (
          <div key={i} className={`card fade-in fade-in-${(i % 3) + 1}`}>
            <div className="card-icon">{s.icon}</div>
            <h3>{s.titulo}</h3>
            <p>{s.desc}</p>
            <div className="mt-12">
              {s.tags.map((t, j) => <span key={j} className="tag">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Servicios
