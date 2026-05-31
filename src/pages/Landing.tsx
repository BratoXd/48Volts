import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { PageSection } from '../components/PageSection'

export default function Landing() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <Container>
          <div className="hero-content">
            <h1 className="hero-wordmark">48 Volts</h1>
            <p className="hero-tagline">
              Una toma. Sin filtros, sin playback, sin mentiras.
            </p>
            <Link to="/agendar" className="cta-btn">
              Agenda tu sesión
            </Link>
          </div>
        </Container>
      </section>

      {/* Sesiones */}
      <PageSection id="sesiones" className="page-section--alt">
        <Container>
          <div className="section-header">
            <h2>Sesiones</h2>
          </div>
          <div className="sessions-grid">
            <div className="placeholder-card">
              <div className="placeholder-card__thumb" />
              <p className="placeholder-card__label">Broken System — próximamente</p>
            </div>
            <div className="placeholder-card">
              <div className="placeholder-card__thumb" />
              <p className="placeholder-card__label">Morfy Band — próximamente</p>
            </div>
          </div>
        </Container>
      </PageSection>

      {/* Próximos lanzamientos */}
      <PageSection id="lanzamientos">
        <Container>
          <div className="section-header">
            <h2>Próximos lanzamientos</h2>
          </div>
          <div className="placeholder-block">
            <p>Amuntuna — próximamente.</p>
          </div>
        </Container>
      </PageSection>
    </>
  )
}
