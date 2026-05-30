import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="app">
      <header className="site-header">
        <span className="brand">48 Volts</span>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="social-icons">
          {/* slots para íconos de redes — se llenan en módulos futuros */}
          <span className="icon-slot" />
          <span className="icon-slot" />
          <span className="icon-slot" />
        </div>
      </footer>
    </div>
  )
}
