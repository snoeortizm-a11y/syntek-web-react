import { Link } from 'react-router-dom'

function Precios() {
  const planes = [
    {
      nombre: 'Básico', precio: '1,200', nota: 'Pago único', featured: false,
      features: ['Landing page de 1 sección', 'Diseño responsive', 'Botón de WhatsApp', 'Entrega en 3-5 días', 'Dominio por 1 año'],
    },
    {
      nombre: 'Pro', precio: '2,000', nota: 'Pago único · Más popular', featured: true,
      features: ['Hasta 5 secciones', 'Diseño responsive premium', 'WhatsApp + CTA integrado', 'Catálogo o menú digital', 'Entrega en 5-7 días', 'Dominio + hosting 1 año', '1 mes de soporte'],
    },
    {
      nombre: 'Premium', precio: '3,000+', nota: 'Pago único + mantenimiento', featured: false,
      features: ['Sitio multi-página a medida', 'Diseño responsive custom', 'Reservas/citas por WhatsApp', 'Catálogo con categorías', 'SEO básico', 'Dominio + hosting 1 año', '3 meses de mantenimiento', 'Soporte prioritario'],
    },
  ]

  return (
    <section className="section">
      <div className="text-center">
        <span className="section-label">Precios</span>
        <h2 className="section-title">Planes claros, sin sorpresas</h2>
        <p className="section-sub" style={{ margin: '0 auto' }}>
          Precios en Quetzales (GTQ). Elige el plan que mejor se adapte a tu negocio.
        </p>
      </div>

      <div className="pricing-grid">
        {planes.map((p, i) => (
          <div key={i} className={`price-card ${p.featured ? 'featured' : ''}`}>
            {p.featured && <div className="price-popular">Más popular</div>}
            <div className="price-name">{p.nombre}</div>
            <div className="price-amount"><span className="q">Q</span>{p.precio}</div>
            <div className="price-note">{p.nota}</div>
            <div className="price-features">
              {p.features.map((f, j) => (
                <div key={j} className="price-feat">
                  <div className="price-check">✓</div>
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <Link to="/contacto" className={`btn ${p.featured ? 'btn-primary' : 'btn-secondary'} full-btn`}>
              {p.featured ? 'Elegir plan Pro' : 'Consultar'}
            </Link>
          </div>
        ))}
      </div>

      <div className="text-center mt-44">
        <p className="section-sub" style={{ margin: '0 auto' }}>¿Necesitas algo diferente? Armamos un plan a tu medida.</p>
        <Link to="/contacto" className="btn btn-outline mt-24">Contactar →</Link>
      </div>
    </section>
  )
}

export default Precios
