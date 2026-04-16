import { useState } from 'react'

function Contacto() {
  const [form, setForm] = useState({ nombre: '', negocio: '', mensaje: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Datos (demo):', form)
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section className="section">
      <div className="text-center">
        <span className="section-label">Contacto</span>
        <h2 className="section-title">Hablemos de tu proyecto</h2>
        <p className="section-sub" style={{ margin: '0 auto' }}>
          Cuéntanos sobre tu negocio y te damos una propuesta personalizada.
        </p>
      </div>

      <div className="contact-grid">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Tu nombre</label>
            <input type="text" name="nombre" className="form-input" placeholder="Ej: Carlos López" value={form.nombre} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Nombre de tu negocio</label>
            <input type="text" name="negocio" className="form-input" placeholder="Ej: Barbería NovaCut" value={form.negocio} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">¿Qué necesitas?</label>
            <textarea name="mensaje" className="form-textarea" placeholder="Tipo de página, presupuesto aproximado, fecha ideal..." value={form.mensaje} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-primary full-btn">
            {sent ? '✓ Enviado (demo)' : 'Enviar (demo)'}
          </button>
          {sent && <p style={{ color: '#22c55e', textAlign: 'center', marginTop: '14px', fontSize: '0.88rem' }}>¡Mensaje recibido! (demo, no se envió realmente)</p>}
        </form>

        <div>
          <div className="info-card">
            <h3>Información de contacto</h3>
            <div className="info-item">
              <div className="info-icon">💬</div>
              <div><strong style={{ display: 'block', color: 'var(--text-primary)', fontSize: '0.88rem' }}>WhatsApp</strong>+502 XXXX-XXXX (placeholder)</div>
            </div>
            <div className="info-item">
              <div className="info-icon">📧</div>
              <div><strong style={{ display: 'block', color: 'var(--text-primary)', fontSize: '0.88rem' }}>Email</strong>contacto@syntek.gt (placeholder)</div>
            </div>
            <div className="info-item">
              <div className="info-icon">📍</div>
              <div><strong style={{ display: 'block', color: 'var(--text-primary)', fontSize: '0.88rem' }}>Ubicación</strong>Ciudad de Guatemala</div>
            </div>
            <div className="info-item">
              <div className="info-icon">⏰</div>
              <div><strong style={{ display: 'block', color: 'var(--text-primary)', fontSize: '0.88rem' }}>Horario</strong>Lun - Vie, 9:00 - 18:00</div>
            </div>
          </div>
          <a href="#whatsapp" className="btn btn-wa full-btn mt-24">💬 Escribir por WhatsApp</a>
        </div>
      </div>
    </section>
  )
}

export default Contacto
