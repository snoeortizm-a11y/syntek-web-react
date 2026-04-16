import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer" id="whatsapp">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>Syn<span>Tek</span></h3>
          <p>Sincronizamos tu negocio con el mundo digital. Páginas web profesionales para negocios locales en Guatemala.</p>
          <a href="#whatsapp" className="footer-wa">💬 WhatsApp (placeholder)</a>
        </div>
        <div className="footer-col">
          <h4>Navegación</h4>
          <Link to="/">Inicio</Link>
          <Link to="/servicios">Servicios</Link>
          <Link to="/precios">Precios</Link>
          <Link to="/portafolio">Portafolio</Link>
          <Link to="/contacto">Contacto</Link>
        </div>
        <div className="footer-col">
          <h4>Demos</h4>
          <Link to="/demo/barberia">Barbería NovaCut</Link>
          <Link to="/demo/clinica">Clínica SaludPlus</Link>
          <Link to="/demo/taller">Taller MotorFix</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 SynTek — Estudio Digital. Guatemala.</span>
        <span>Proyecto académico — UMG</span>
      </div>
    </footer>
  )
}

export default Footer
