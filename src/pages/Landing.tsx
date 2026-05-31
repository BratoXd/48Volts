import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { PageSection } from '../components/PageSection'

export default function Landing() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <Container>
          <div className="hero-content">
            <p className="hero-eyebrow">Ciudad de México</p>
            <h1 className="hero-wordmark">48 Volts</h1>
            <p className="hero-tagline">
              Grabaciones en vivo. Sin filtros, sin playback, sin mentiras.
            </p>
            <Button as="link" href="/agendar" variant="primary" size="lg">
              Agenda tu sesión
            </Button>
          </div>
        </Container>
      </section>

      {/* El formato */}
      <PageSection id="formato">
        <Container>
          <div className="section-header">
            <h2>El formato</h2>
          </div>
          <div className="placeholder-block">
            <p>Copy del formato — próximamente.</p>
          </div>
        </Container>
      </PageSection>

      {/* Sesiones */}
      <PageSection id="sesiones" className="page-section--alt">
        <Container>
          <div className="section-header">
            <h2>Sesiones</h2>
          </div>
          <div className="sessions-grid">
            <div className="placeholder-card">
              <div className="placeholder-card__thumb" />
              <p className="placeholder-card__label">Sesión 01 — próximamente</p>
            </div>
            <div className="placeholder-card">
              <div className="placeholder-card__thumb" />
              <p className="placeholder-card__label">Sesión 02 — próximamente</p>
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
            <p>Bandas confirmadas — próximamente.</p>
          </div>
        </Container>
      </PageSection>
    </>
  )
}
