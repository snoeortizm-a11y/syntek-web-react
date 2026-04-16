import { Link } from 'react-router-dom'

function Home() {
  const beneficios = [
    { icon: '⚡', titulo: 'Entrega Rápida', desc: 'Tu página lista en días, no meses. Procesos ágiles para que empieces a vender lo antes posible.' },
    { icon: '💬', titulo: 'WhatsApp Listo', desc: 'Integración directa con WhatsApp para que tus clientes te contacten con un solo clic.' },
    { icon: '✦', titulo: 'Diseño Moderno', desc: 'Interfaces limpias, profesionales y responsive. Tu negocio se verá como las grandes marcas.' },
  ]

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">Estudio Digital — Guatemala</div>
          <h1><span>SynTek</span></h1>
          <p className="hero-tagline">Sincronizamos tu negocio con el mundo digital.</p>
          <p className="hero-sub">Páginas web profesionales con enfoque en resultados.</p>
          <div className="hero-buttons">
            <Link to="/portafolio" className="btn btn-primary">Ver demos →</Link>
            <Link to="/precios" className="btn btn-secondary">Ver planes</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="text-center">
          <span className="section-label">¿Por qué SynTek?</span>
          <h2 className="section-title">Lo que nos diferencia</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            No somos una agencia genérica. Somos un estudio enfocado en resultados reales para negocios locales.
          </p>
        </div>
        <div className="cards-grid">
          {beneficios.map((b, i) => (
            <div key={i} className={`card fade-in fade-in-${i + 1}`}>
              <div className="card-icon">{b.icon}</div>
              <h3>{b.titulo}</h3>
              <p>{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section text-center">
        <span className="section-label">¿Listo para empezar?</span>
        <h2 className="section-title">Tu negocio merece una web profesional</h2>
        <p className="section-sub" style={{ margin: '0 auto 28px' }}>
          Mira nuestros demos y elige el plan que mejor se adapte.
        </p>
        <div className="flex-center">
          <Link to="/contacto" className="btn btn-primary">Contáctanos</Link>
          <Link to="/portafolio" className="btn btn-secondary">Ver portafolio</Link>
        </div>
      </section>
    </>
  )
}

export default Home
